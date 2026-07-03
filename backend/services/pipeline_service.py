import time
import logging
from pathlib import Path
from typing import Dict, Any

from src.config import RECORDINGS, AUDIO
from src.languages import get_whisper_code
from src.recorder import Recorder
from src.stt import SpeechRecognizer
from src.translator import Translator
from src.tts import Speaker

logger = logging.getLogger("offlinelingo.pipeline")

class PipelineService:
    """
    Service layer that orchestrates the existing OfflineLingo components.
    This maintains the integrity of the original CLI pipeline while adding
    API-specific measurements and error handling.
    """
    _instance = None

    def __new__(cls):
        # Singleton pattern to ensure models are only loaded into memory once.
        if cls._instance is None:
            logger.info("Initializing PipelineService Singleton...")
            cls._instance = super(PipelineService, cls).__new__(cls)
            cls._instance._initialized = False
        return cls._instance

    def __init__(self):
        if not self._initialized:
            logger.info("Loading heavy AI models into memory. This may take a moment...")
            
            # Load the components defined in the original pipeline
            start_load = time.time()
            self.recorder = Recorder()
            self.recognizer = SpeechRecognizer()
            self.translator = Translator()
            self.speaker = Speaker()
            
            logger.info(f"Models loaded successfully in {time.time() - start_load:.2f} seconds.")
            self._initialized = True

    def get_loaded_models(self) -> list:
        # Based on the classes instantiated above
        return ["faster-whisper", "nllb", "mms-tts"]

    def record_audio(self) -> str:
        """Triggers the microphone recording and returns the file path."""
        logger.info("Starting microphone recording...")
        audio_path = RECORDINGS / "input.wav"
        self.recorder.record(audio_path)
        logger.info(f"Recording saved to {audio_path}")
        return str(audio_path.resolve())

    def translate_audio(
        self, 
        audio_path: str, 
        source_lang: str, 
        target_lang: str, 
        auto_detect: bool = False
    ) -> Dict[str, Any]:
        """
        Runs the full translation pipeline on a given audio file, measuring stage timings.
        """
        logger.info(f"Starting translation pipeline: {source_lang} -> {target_lang} (Auto Detect: {auto_detect})")
        
        pipeline_start = time.time()
        stage_timings = {}
        path_obj = Path(audio_path)

        # -----------------------------------------
        # Step 1: Speech-to-Text
        # -----------------------------------------
        logger.info("Stage: Speech-to-Text")
        stt_start = time.time()
        
        if auto_detect:
            stt_result = self.recognizer.transcribe(path_obj)
        else:
            stt_result = self.recognizer.transcribe(
                path_obj,
                language=get_whisper_code(source_lang)
            )
            
        stage_timings["stt"] = round(time.time() - stt_start, 3)
        original_text = stt_result["text"]
        detected_language = stt_result["language"]
        confidence = stt_result["confidence"]

        logger.debug(f"Recognized Text: {original_text} (Lang: {detected_language}, Conf: {confidence})")

        # -----------------------------------------
        # Step 2: Machine Translation
        # -----------------------------------------
        logger.info("Stage: Translation")
        trans_start = time.time()
        
        translated_text = self.translator.translate(
            text=original_text,
            source=source_lang,
            target=target_lang,
        )
        
        stage_timings["translation"] = round(time.time() - trans_start, 3)
        logger.debug(f"Translated Text: {translated_text}")

        # -----------------------------------------
        # Step 3: Text-to-Speech
        # -----------------------------------------
        logger.info("Stage: Text-to-Speech")
        tts_start = time.time()
        
        output_audio_path = AUDIO / "translated.wav"
        output_audio = self.speaker.speak(
            text=translated_text,
            language=target_lang,
            output_path=output_audio_path,
        )
        
        stage_timings["tts"] = round(time.time() - tts_start, 3)
        logger.debug(f"Audio generated at {output_audio.resolve()}")

        # -----------------------------------------
        # Completion
        # -----------------------------------------
        total_time = round(time.time() - pipeline_start, 3)
        logger.info(f"Pipeline completed in {total_time}s")

        return {
            "recognized_text": original_text,
            "detected_language": detected_language,
            "confidence": confidence,
            "translated_text": translated_text,
            "generated_audio_path": str(output_audio.resolve()),
            "processing_time": total_time,
            "stage_timings": stage_timings
        }

# Global singleton instance
pipeline_service = PipelineService()
