from pathlib import Path

import sounddevice as sd
from scipy.io.wavfile import write

from src.config import SAMPLE_RATE, RECORD_DURATION


class Recorder:
    """
    Records audio from the microphone.
    """

    def __init__(
        self,
        sample_rate: int = SAMPLE_RATE,
        duration: int = RECORD_DURATION,
    ):
        self.sample_rate = sample_rate
        self.duration = duration

    def record(self, output_path: Path) -> Path:

        output_path = Path(output_path)

        output_path.parent.mkdir(
            parents=True,
            exist_ok=True
        )

        print(f"\nRecording for {self.duration} seconds...")
        print("Speak now!\n")

        recording = sd.rec(
            int(self.duration * self.sample_rate),
            samplerate=self.sample_rate,
            channels=1,
            dtype="int16"
        )

        sd.wait()

        write(
            str(output_path),
            self.sample_rate,
            recording
        )

        print(f"Recording saved to:\n{output_path.resolve()}")

        return output_path