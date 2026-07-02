import time

import torch
from faster_whisper import WhisperModel

from src.config import WHISPER_MODEL


# Model size must match what was downloaded
WHISPER_SIZE = "large-v3-turbo"


class SpeechRecognizer:
    """
    Offline Speech-to-Text using Faster-Whisper.
    """

    def __init__(self):

        self.device = "cuda" if torch.cuda.is_available() else "cpu"

        compute_type = "float16" if self.device == "cuda" else "int8"

        print("Loading Whisper...")

        start = time.time()

        self.model = WhisperModel(
            WHISPER_SIZE,
            device=self.device,
            compute_type=compute_type,
            download_root=str(WHISPER_MODEL),
        )

        self.load_time = time.time() - start

        print(f"Loaded in {self.load_time:.2f}s\n")

    def transcribe(
        self,
        audio_path: str,
        language: str | None = None,
    ) -> dict:
        """
        Transcribe audio using Whisper.

        Parameters
        ----------
        audio_path : str
            Path to the audio file.

        language : str | None
            Whisper language code.
            If None, Whisper automatically detects the language.
            Example:
                "en", "hi", "te", "ta", "pa"
        """

        if language is None:

            segments, info = self.model.transcribe(
                audio_path
            )

        else:

            segments, info = self.model.transcribe(
                audio_path,
                language=language
            )

        text = " ".join(segment.text for segment in segments)

        return {
            "text": text.strip(),
            "language": info.language,
            "confidence": info.language_probability,
        }