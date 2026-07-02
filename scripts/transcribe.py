from pathlib import Path

import sounddevice as sd
from scipy.io.wavfile import write

from src.stt import SpeechRecognizer
from src.config import RECORDINGS

# =====================================
# Configuration
# =====================================

SAMPLE_RATE = 16000
DURATION = 10  # seconds

OUTPUT_AUDIO = RECORDINGS / "input.wav"

# =====================================
# Record Audio
# =====================================

print(f"\nRecording for {DURATION} seconds...")
print("Speak now!\n")

recording = sd.rec(
    int(DURATION * SAMPLE_RATE),
    samplerate=SAMPLE_RATE,
    channels=1,
    dtype="int16"
)

sd.wait()

OUTPUT_AUDIO.parent.mkdir(parents=True, exist_ok=True)

write(
    str(OUTPUT_AUDIO),
    SAMPLE_RATE,
    recording
)

print(f"Recording saved to:\n{OUTPUT_AUDIO.resolve()}\n")

# =====================================
# Speech Recognition
# =====================================

recognizer = SpeechRecognizer()

result = recognizer.transcribe(str(OUTPUT_AUDIO))

print("=" * 60)
print(f"Detected Language : {result['language']}")
print(f"Confidence        : {result['confidence']:.2f}")
print("=" * 60)
print(result["text"])
print("=" * 60)