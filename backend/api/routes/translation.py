from fastapi import APIRouter, HTTPException
import logging
import traceback

from backend.api.schemas import TranslationRequest, TranslationResponse, RecordResponse
from backend.services.pipeline_service import pipeline_service
from src.languages import SUPPORTED_TRANSLATION_LANGUAGES

logger = logging.getLogger("offlinelingo.api.translation")
router = APIRouter()

@router.post("/record", response_model=RecordResponse)
def record_audio():
    """
    Triggers microphone recording and saves the input audio.
    """
    try:
        audio_path = pipeline_service.record_audio()
        return RecordResponse(audio_path=audio_path)
    except Exception as e:
        logger.error(f"Recording failed: {str(e)}")
        logger.debug(traceback.format_exc())
        raise HTTPException(status_code=500, detail="Microphone unavailable or recording failed.")


@router.post("/translate", response_model=TranslationResponse)
def translate_audio(request: TranslationRequest):
    """
    Executes the STT -> MT -> TTS pipeline on the recorded audio.
    """
    if request.source_language not in SUPPORTED_TRANSLATION_LANGUAGES:
        raise HTTPException(status_code=400, detail=f"Invalid source language: {request.source_language}")
    
    if request.target_language not in SUPPORTED_TRANSLATION_LANGUAGES:
        raise HTTPException(status_code=400, detail=f"Invalid target language: {request.target_language}")

    # Use default input audio path. In future iterations, we could support uploading audio files.
    from src.config import RECORDINGS
    audio_path = str((RECORDINGS / "input.wav").resolve())

    try:
        # Check if the file actually exists
        import os
        if not os.path.exists(audio_path):
            raise FileNotFoundError(f"Input audio not found at {audio_path}. Please call /record first.")

        result = pipeline_service.translate_audio(
            audio_path=audio_path,
            source_lang=request.source_language,
            target_lang=request.target_language,
            auto_detect=(request.mode.lower() == "automatic")
        )
        return TranslationResponse(**result)
    except FileNotFoundError as e:
        logger.error(str(e))
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        logger.error(f"Translation pipeline failed: {str(e)}")
        logger.debug(traceback.format_exc())
        raise HTTPException(status_code=500, detail="Internal pipeline error.")

from fastapi.responses import FileResponse
from src.config import AUDIO
import os

@router.get("/audio/{filename}")
def get_audio(filename: str):
    """
    Serves generated audio files from the outputs directory.
    """
    file_path = AUDIO / filename
    if not file_path.exists():
        raise HTTPException(status_code=404, detail="Audio file not found.")
    return FileResponse(file_path, media_type="audio/wav")
