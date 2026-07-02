from pathlib import Path

from transformers import AutoTokenizer, VitsModel

from src.languages import LANGUAGES
from src.config import TTS_MODELS


def download_model(language: str, tts_code: str):

    model_name = f"facebook/mms-tts-{tts_code}"
    save_path = TTS_MODELS / "base" / tts_code

    # Skip if already downloaded
    if save_path.exists():
        print(f"✓ {language} already downloaded.")
        return

    print(f"\nDownloading {language} ({model_name})...")

    tokenizer = AutoTokenizer.from_pretrained(model_name)
    model = VitsModel.from_pretrained(model_name)

    save_path.mkdir(
        parents=True,
        exist_ok=True
    )

    tokenizer.save_pretrained(save_path)
    model.save_pretrained(save_path)

    print(f"Saved to: {save_path.resolve()}")


def main():

    print("=" * 60)
    print("Downloading MMS-TTS Models")
    print("=" * 60)

    for language, info in LANGUAGES.items():

        tts_code = info.get("tts")

        # Skip languages without TTS support
        if tts_code is None:
            print(f"Skipping {language} (No MMS-TTS available)")
            continue

        try:
            download_model(language, tts_code)

        except Exception as e:
            print(f"✗ Failed to download {language}")
            print(e)

    print("\n" + "=" * 60)
    print("All available MMS-TTS models processed.")
    print("=" * 60)


if __name__ == "__main__":
    main()