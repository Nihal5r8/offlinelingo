from faster_whisper import WhisperModel
from pathlib import Path
import time

MODEL_DIR = Path("models/whisper")

print("Loading Whisper model...")

start = time.time()

model = WhisperModel(
    "large-v3-turbo",
    device="cuda",
    compute_type="int8_float16",
    download_root=str(MODEL_DIR)
)

print(f"Loaded in {time.time() - start:.2f} seconds")
print("\nGPU Model Loaded Successfully!")