from faster_whisper import WhisperModel
from pathlib import Path

# Where the model will be stored
MODEL_DIR = Path("models/whisper")

MODEL_DIR.mkdir(parents=True, exist_ok=True)

print("Downloading Whisper Large-v3-Turbo...")

model = WhisperModel(
    "large-v3-turbo",
    device="cuda",
    compute_type="int8_float16",
    download_root=str(MODEL_DIR)
)

print("\n✅ Whisper downloaded successfully!")
print(f"Model location: {MODEL_DIR.resolve()}")