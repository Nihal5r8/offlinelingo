from transformers import AutoTokenizer, AutoModelForSeq2SeqLM
from pathlib import Path

MODEL_NAME = "facebook/nllb-200-distilled-600M"
SAVE_PATH = Path("models/translation/base")

print("Downloading tokenizer...")

tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)

print("Downloading model...")

model = AutoModelForSeq2SeqLM.from_pretrained(
    MODEL_NAME,
    torch_dtype="auto"
)

print("Saving tokenizer...")

tokenizer.save_pretrained(SAVE_PATH)

print("Saving model...")

model.save_pretrained(SAVE_PATH)

print("\n✅ NLLB downloaded successfully!")
print(f"Saved to: {SAVE_PATH.resolve()}")