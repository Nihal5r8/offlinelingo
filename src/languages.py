"""
Central registry for all languages supported by OfflineLingo.
"""

LANGUAGES = {

    "English": {
        "whisper": "en",
        "nllb": "eng_Latn",
        "tts": "eng",
    },

    "Hindi": {
        "whisper": "hi",
        "nllb": "hin_Deva",
        "tts": "hin",
    },

    "Telugu": {
        "whisper": "te",
        "nllb": "tel_Telu",
        "tts": "tel",
    },

    "Tamil": {
        "whisper": "ta",
        "nllb": "tam_Taml",
        "tts": "tam",
    },

    "Kannada": {
        "whisper": "kn",
        "nllb": "kan_Knda",
        "tts": "kan",
    },

    "Malayalam": {
        "whisper": "ml",
        "nllb": "mal_Mlym",
        "tts": "mal",
    },

    "Marathi": {
        "whisper": "mr",
        "nllb": "mar_Deva",
        "tts": "mar",
    },

    "Gujarati": {
        "whisper": "gu",
        "nllb": "guj_Gujr",
        "tts": "guj",
    },

    "Punjabi": {
        "whisper": "pa",
        "nllb": "pan_Guru",
        "tts": "pan",
    },

    "Bengali": {
        "whisper": "bn",
        "nllb": "ben_Beng",
        "tts": "ben",
    },

    "Odia": {
        "whisper": "or",
        "nllb": "ory_Orya",
        "tts": "ory",
    },

    "Assamese": {
        "whisper": "as",
        "nllb": "asm_Beng",
        "tts": "asm",
    },

}


# ==========================================================
# Convenience Lists
# ==========================================================

SUPPORTED_TRANSLATION_LANGUAGES = list(LANGUAGES.keys())

SUPPORTED_TTS_LANGUAGES = [
    language
    for language, info in LANGUAGES.items()
    if info["tts"] is not None
]


# ==========================================================
# Helper Functions
# ==========================================================

def get_whisper_code(language: str) -> str:
    """
    Return the Whisper language code.
    """
    return LANGUAGES[language]["whisper"]


def get_nllb_code(language: str) -> str:
    """
    Return the NLLB language code.
    """
    return LANGUAGES[language]["nllb"]


def get_tts_code(language: str) -> str | None:
    """
    Return the MMS-TTS language code.
    Returns None if TTS is unavailable.
    """
    return LANGUAGES[language]["tts"]