from src.config import RECORDINGS, AUDIO
from src.languages import get_whisper_code
from src.recorder import Recorder
from src.stt import SpeechRecognizer
from src.translator import Translator
from src.tts import Speaker


class OfflineLingoPipeline:
    """
    Complete OfflineLingo pipeline.

    Microphone
        ↓
    Speech Recognition (Whisper)
        ↓
    Machine Translation (NLLB)
        ↓
    Text-to-Speech (MMS)
    """

    def __init__(self):

        self.recorder = Recorder()
        self.recognizer = SpeechRecognizer()
        self.translator = Translator()
        self.speaker = Speaker()

    def run(
        self,
        source_lang: str = "English",
        target_lang: str = "Telugu",
        auto_detect: bool = True,
    ):

        print("=" * 60)
        print("OfflineLingo")
        print("=" * 60)

        # -----------------------------------------
        # Step 1: Record Audio
        # -----------------------------------------

        audio_path = RECORDINGS / "input.wav"

        self.recorder.record(audio_path)

        # -----------------------------------------
        # Step 2: Speech-to-Text
        # -----------------------------------------

        print("\nTranscribing...\n")

        if auto_detect:

            print("Mode: Auto Language Detection")

            stt_result = self.recognizer.transcribe(
                audio_path
            )

        else:

            print(f"Mode: Manual ({source_lang})")

            stt_result = self.recognizer.transcribe(
                audio_path,
                language=get_whisper_code(source_lang)
            )

        original_text = stt_result["text"]

        print(f"\nDetected Language : {stt_result['language']}")
        print(f"Confidence        : {stt_result['confidence']:.2f}")

        print("\nTranscript:")
        print(original_text)

        # -----------------------------------------
        # Step 3: Translation
        # -----------------------------------------

        print("\nTranslating...\n")

        translated_text = self.translator.translate(
            text=original_text,
            source=source_lang,
            target=target_lang,
        )

        print(translated_text)

        # -----------------------------------------
        # Step 4: Text-to-Speech
        # -----------------------------------------

        print("\nGenerating speech...\n")

        output_audio = self.speaker.speak(
            text=translated_text,
            language=target_lang,
            output_path=AUDIO / "translated.wav",
        )

        print(f"Audio saved to:\n{output_audio.resolve()}")

        print("\nDone!")

        return {
            "detected_language": stt_result["language"],
            "confidence": stt_result["confidence"],
            "original_text": original_text,
            "translated_text": translated_text,
            "audio_path": output_audio,
        }