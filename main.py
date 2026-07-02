from src.pipeline import OfflineLingoPipeline


def main():

    # =====================================
    # Configuration
    # =====================================

    SOURCE_LANGUAGE = "Punjabi"
    TARGET_LANGUAGE = "English"

    # True  -> Whisper automatically detects the language
    # False -> Whisper uses SOURCE_LANGUAGE directly
    AUTO_DETECT = False

    # =====================================

    pipeline = OfflineLingoPipeline()

    pipeline.run(
        source_lang=SOURCE_LANGUAGE,
        target_lang=TARGET_LANGUAGE,
        auto_detect=AUTO_DETECT,
    )


if __name__ == "__main__":
    main()