
import time
import numpy as np
import pandas as pd
import sounddevice as sd
import RPi.GPIO as GPIO

from model_loader import load_model
from rf_audio_features import (
    SAMPLE_RATE,
    WINDOW_SAMPLES,
    HOP_SAMPLES,
    FEATURES,
    extract_features,
)
from api_client import send_detection


# ================= CONFIGURATION =================

MIC_DEVICE = 1
CONFIDENCE_THRESHOLD = 0.60
PROCESS_INTERVAL = 1.0
MIN_AUDIO_SAMPLES = int(0.25 * SAMPLE_RATE)

# Raspberry Pi 3 BCM GPIO pins
RED_LED = 17
YELLOW_LED = 22
GREEN_LED = 27


# ================= LED INITIALIZATION =================

GPIO.setmode(GPIO.BCM)
GPIO.setwarnings(False)

GPIO.setup(RED_LED, GPIO.OUT)
GPIO.setup(YELLOW_LED, GPIO.OUT)
GPIO.setup(GREEN_LED, GPIO.OUT)


def all_leds_off():
    GPIO.output(RED_LED, GPIO.LOW)
    GPIO.output(YELLOW_LED, GPIO.LOW)
    GPIO.output(GREEN_LED, GPIO.LOW)


def update_led(predicted_class, confidence):
    all_leds_off()

    # Only indicate predictions meeting the confidence threshold
    if confidence < CONFIDENCE_THRESHOLD * 100:
        return

    if predicted_class == "ambulance":
        GPIO.output(RED_LED, GPIO.HIGH)
        print("HIGH RISK - RED LED ON")

    elif predicted_class == "car":
        GPIO.output(YELLOW_LED, GPIO.HIGH)
        print("MEDIUM RISK - YELLOW LED ON")

    elif predicted_class in ["motorcycle", "background"]:
        GPIO.output(GREEN_LED, GPIO.HIGH)
        print("LOW RISK - GREEN LED ON")

    else:
        all_leds_off()


# ================= LOAD MODEL =================

print("Starting Acoustic-AI live detection...")

model = load_model()
classes = list(model.classes_)

print("Available classes:", classes)


# ================= AUDIO BUFFER =================

buffer = np.empty(0, dtype=np.float32)

last_sent_class = None
last_sent_time = 0


# ================= PREDICTION =================

def predict_window(audio_window):
    features = extract_features(audio_window)

    feature_df = pd.DataFrame(
        [[features[name] for name in FEATURES]],
        columns=FEATURES
    )

    probabilities = model.predict_proba(feature_df)[0]

    return probabilities


# ================= LIVE AUDIO =================

def audio_callback(indata, frames, time_info, status):
    global buffer

    if status:
        print("Audio status:", status)

    buffer = np.concatenate(
        (buffer, indata[:, 0].astype(np.float32))
    )


# ================= MAIN LOOP =================

def main():

    global buffer
    global last_sent_class
    global last_sent_time

    print("\nMicrophone started.")
    print("LED indicators initialized.")
    print("Press CTRL+C to stop.\n")

    all_leds_off()

    with sd.InputStream(
        device=MIC_DEVICE,
        samplerate=SAMPLE_RATE,
        channels=1,
        dtype="float32",
        callback=audio_callback,
        blocksize=HOP_SAMPLES
    ):

        try:
            while True:

                if len(buffer) < WINDOW_SAMPLES:
                    time.sleep(0.05)
                    continue

                # Take latest audio window
                audio_window = buffer[-WINDOW_SAMPLES:].copy()

                # Keep overlapping audio
                buffer = buffer[-HOP_SAMPLES:]

                probabilities = predict_window(audio_window)

                predicted_index = int(
                    np.argmax(probabilities)
                )

                predicted_class = str(
                    classes[predicted_index]
                ).lower()

                confidence = float(
                    probabilities[predicted_index] * 100
                )

                print(
                    f"Prediction: {predicted_class} | "
                    f"Confidence: {confidence:.2f}%"
                )

                # UPDATE PHYSICAL LED INDICATORS
                update_led(predicted_class, confidence)

                current_time = time.time()

                # Avoid repeated backend transmissions
                should_send = (
                    predicted_class != last_sent_class
                    or current_time - last_sent_time >= 5
                )

                if (
                    confidence >= CONFIDENCE_THRESHOLD * 100
                    and should_send
                ):

                    try:
                        result = send_detection(
                            predicted_class,
                            confidence
                        )

                        print(
                            "Backend response:",
                            result.get("message")
                        )

                        last_sent_class = predicted_class
                        last_sent_time = current_time

                    except Exception as error:
                        print(
                            "Backend transmission failed:",
                            error
                        )

                time.sleep(PROCESS_INTERVAL)

        except KeyboardInterrupt:
            print("\nStopping Acoustic-AI...")

        finally:
            all_leds_off()
            print("All LEDs turned OFF.")


if __name__ == "__main__":
    try:
        main()

    finally:
        GPIO.cleanup()
        print("GPIO resources released.")
