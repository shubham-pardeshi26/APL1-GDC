"""Google Cloud Text-to-Speech wrapper."""
from __future__ import annotations

from google.cloud import texttospeech

from .personality_engine import Personality

_AUDIO_ENCODING = texttospeech.AudioEncoding.MP3


def synthesize(text: str, personality: Personality) -> bytes:
    client = texttospeech.TextToSpeechClient()
    voice_cfg = personality["voice"]
    synthesis_input = texttospeech.SynthesisInput(text=text)
    voice = texttospeech.VoiceSelectionParams(
        language_code=voice_cfg["languageCode"],
        name=voice_cfg["name"],
    )
    audio_config = texttospeech.AudioConfig(audio_encoding=_AUDIO_ENCODING)
    response = client.synthesize_speech(
        input=synthesis_input, voice=voice, audio_config=audio_config
    )
    return response.audio_content
