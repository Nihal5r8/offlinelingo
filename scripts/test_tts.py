from src.tts import Speaker
from src.config import AUDIO


speaker = Speaker()

output = speaker.speak(
    text = "ਹਾਂਜੀ, ਕਿਵੇਂ ਹੋ? ਤੁਸੀਂ ਕਿੱਥੋਂ ਦੇ ਹੋ, ਅਤੇ ਤੁਹਾਡੀ ਮਾਤ ਭਾਸ਼ਾ ਕੀ ਹੈ?",
    language = "Punjabi",
    output_path=AUDIO / "tts_test.wav"
)

print(f"Audio saved to: {output}")