from pathlib import Path
import torch

# =====================================
# Project Root
# =====================================

ROOT = Path(__file__).resolve().parent.parent

# =====================================
# Models
# =====================================

WHISPER_MODEL = ROOT / "models" / "stt"
TRANSLATION_MODEL = ROOT / "models" / "translation" / "base"
TTS_MODELS = ROOT / "models" / "tts"

# =====================================
# Outputs
# =====================================

OUTPUTS = ROOT / "outputs"
RECORDINGS = OUTPUTS / "recordings"
TRANSCRIPTS = OUTPUTS / "transcripts"
AUDIO = OUTPUTS / "audio"
# =====================================
# Audio
# =====================================

SAMPLE_RATE = 16000
RECORD_DURATION = 10  # seconds

# =====================================
# Device
# =====================================

DEVICE = "cuda" if torch.cuda.is_available() else "cpu"