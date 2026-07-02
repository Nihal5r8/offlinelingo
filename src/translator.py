import torch
from transformers import AutoTokenizer, AutoModelForSeq2SeqLM

from src.config import TRANSLATION_MODEL
from src.languages import LANGUAGES


class Translator:
    """
    Offline translator using Meta's NLLB-200 model.
    """

    def __init__(self):

        self.device = "cuda" if torch.cuda.is_available() else "cpu"

        print("Loading NLLB Translation Model...")

        self.tokenizer = AutoTokenizer.from_pretrained(
            TRANSLATION_MODEL
        )

        self.model = AutoModelForSeq2SeqLM.from_pretrained(
            TRANSLATION_MODEL
        ).to(self.device)

        print(f"NLLB loaded successfully on {self.device.upper()}!\n")

    def translate(self, text: str, source: str, target: str) -> str:
        """
        Translate text between supported languages.

        Parameters
        ----------
        text : str
            Input sentence.
        source : str
            Source language (e.g. "English")
        target : str
            Target language (e.g. "Telugu")

        Returns
        -------
        str
            Translated sentence.
        """

        if source not in LANGUAGES:
            raise ValueError(f"Unsupported source language: {source}")

        if target not in LANGUAGES:
            raise ValueError(f"Unsupported target language: {target}")

        source_code = LANGUAGES[source]["nllb"]
        target_code = LANGUAGES[target]["nllb"]

        self.tokenizer.src_lang = source_code

        encoded = self.tokenizer(
            text,
            return_tensors="pt"
        ).to(self.device)

        generated_tokens = self.model.generate(
            **encoded,
            forced_bos_token_id=self.tokenizer.convert_tokens_to_ids(target_code),
            max_new_tokens=256
        )

        translation = self.tokenizer.batch_decode(
            generated_tokens,
            skip_special_tokens=True
        )[0]

        return translation.strip()