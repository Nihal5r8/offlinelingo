from pathlib import Path

import soundfile as sf
import torch
from transformers import AutoTokenizer, VitsModel

from src.config import TTS_MODELS, DEVICE
from src.languages import LANGUAGES


class Speaker:
    """
    Offline Text-to-Speech using Meta MMS-TTS.
    """

    def __init__(self):

        self.device = DEVICE

        self.model = None
        self.tokenizer = None
        self.current_language = None

    def load_language(self, language: str):
        """
        Loads the MMS-TTS model for the requested language.
        """

        if language not in LANGUAGES:
            raise ValueError(f"Unsupported language: {language}")

        language_code = LANGUAGES[language]["tts"]

        if language_code is None:
            raise ValueError(
                f"No TTS model available for '{language}'."
            )

        if self.current_language == language:
            return

        model_path = TTS_MODELS / "base" / language_code

        print(f"Loading MMS-TTS ({language})...")

        self.tokenizer = AutoTokenizer.from_pretrained(
            model_path
        )

        self.model = VitsModel.from_pretrained(
            model_path
        ).to(self.device)

        self.current_language = language

        print("MMS-TTS Loaded Successfully!\n")

    def speak(
        self,
        text: str,
        language: str,
        output_path
    ):
        """
        Convert text into speech.

        Parameters
        ----------
        text : str
            Text to synthesize.

        language : str
            Language name (e.g. Telugu, Hindi).

        output_path : Path | str
            Destination audio file.

        Returns
        -------
        Path
            Path to generated audio.
        """

        self.load_language(language)

        output_path = Path(output_path)

        output_path.parent.mkdir(
            parents=True,
            exist_ok=True
        )

        inputs = self.tokenizer(
            text,
            return_tensors="pt"
        ).to(self.device)

        with torch.no_grad():
            waveform = self.model(**inputs).waveform

        sf.write(
            output_path,
            waveform.cpu().numpy().squeeze(),
            self.model.config.sampling_rate
        )

        return output_path