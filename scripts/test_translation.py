from src.translator import Translator


def main():

    SOURCE_LANGUAGE = "Punjabi"
    TARGET_LANGUAGE = "English"

    text = (
        "ਹਾਂਜੀ, ਕਿਵੇਂ ਹੋ? ਤੁਸੀਂ ਕਿੱਥੋਂ ਦੇ ਹੋ, ਅਤੇ ਤੁਹਾਡੀ ਮਾਤ ਭਾਸ਼ਾ ਕੀ ਹੈ?"
    )

    translator = Translator()

    translated = translator.translate(
        text=text,
        source=SOURCE_LANGUAGE,
        target=TARGET_LANGUAGE,
    )

    print("=" * 60)
    print(f"{SOURCE_LANGUAGE}:")
    print(text)

    print(f"\n{TARGET_LANGUAGE}:")
    print(translated)
    print("=" * 60)


if __name__ == "__main__":
    main()