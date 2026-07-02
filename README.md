# OfflineLingo

An offline multilingual speech translation system built using open-source AI models.

OfflineLingo converts spoken audio into text, translates it into another language, and generates natural speech completely offline.

---

## Features

- 🎤 Offline Speech-to-Text using Faster-Whisper
- 🌍 Offline Translation using Meta NLLB-200
- 🔊 Offline Text-to-Speech using Meta MMS-TTS
- 🇮🇳 Supports multiple Indian languages
- ⚡ GPU acceleration using CUDA
- 🖥️ Runs completely offline after models are downloaded

---

## Supported Languages

| Language | Speech Recognition | Translation | Text-to-Speech |
|-----------|:-----------------:|:-----------:|:--------------:|
| English | ✅ | ✅ | ✅ |
| Hindi | ✅ | ✅ | ✅ |
| Telugu | ✅ | ✅ | ✅ |
| Tamil | ✅ | ✅ | ✅ |
| Kannada | ✅ | ✅ | ✅ |
| Malayalam | ✅ | ✅ | ✅ |
| Marathi | ✅ | ✅ | ✅ |
| Gujarati | ✅ | ✅ | ✅ |
| Punjabi | ⚠️ Experimental | ✅ | ✅ |
| Bengali | ✅ | ✅ | ✅ |
| Odia | ✅ | ✅ | ✅ |
| Assamese | ✅ | ✅ | ✅ |

> **Note:** Punjabi speech recognition is currently experimental. Translation and TTS work correctly.

---

# Project Structure

```
OfflineLingo/

│
├── models/
│   ├── stt/
│   ├── translation/
│   └── tts/
│
├── outputs/
│   ├── audio/
│   ├── recordings/
│   └── transcripts/
│
├── scripts/
│   ├── download_nllb.py
│   ├── download_mms.py
│   ├── test_translation.py
│   ├── test_tts.py
│
├── src/
│   ├── config.py
│   ├── languages.py
│   ├── pipeline.py
│   ├── recorder.py
│   ├── stt.py
│   ├── translator.py
│   └── tts.py
│
├── main.py
├── requirements.txt
└── README.md
```

---

# Requirements

- Python 3.11+
- NVIDIA GPU (recommended)
- CUDA 12+
- Windows / Linux

The project also runs on CPU but will be significantly slower.

---

# Installation

## 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/OfflineLingo.git

cd OfflineLingo
```

---

## 2. Create a Virtual Environment

Windows

```bash
python -m venv .venv
```

Activate

```bash
.venv\Scripts\activate
```

Linux/macOS

```bash
python3 -m venv .venv

source .venv/bin/activate
```

---

## 3. Install Dependencies

```bash
pip install -r requirements.txt
```

---

# Download Models

The repository does **not** include pretrained models because of their size.

Download them using the provided scripts.

## Translation Model

```bash
python -m scripts.download_nllb
```

---

## Text-to-Speech Models

```bash
python -m scripts.download_mms
```

---

## Whisper

Whisper downloads automatically the first time you run the project.

---

# Running the Project

Open

```
main.py
```

Choose the languages

```python
SOURCE_LANGUAGE = "English"

TARGET_LANGUAGE = "Hindi"
```

Run

```bash
python -m main
```

The pipeline performs

```
Microphone

↓

Speech Recognition

↓

Translation

↓

Speech Synthesis
```

Generated files are stored inside

```
outputs/
```

---

# Running Individual Components

## Translation

```bash
python -m scripts.test_translation
```

---

## Text-to-Speech

```bash
python -m scripts.test_tts
```

---

# Configuration

Most project settings are stored in

```
src/config.py
```

including

- model locations
- output folders
- recording duration
- sample rate
- device configuration

---

# Current Status

## Completed

- Offline Speech Recognition
- Offline Translation
- Offline Text-to-Speech
- Modular architecture
- Multi-language support
- Live microphone recording

---

## In Progress

- Functional testing across all supported languages
- Benchmark evaluation

---

## Planned

- Fine-tune NLLB for Indian languages
- Evaluate Whisper accuracy
- Fine-tune Whisper (if required)
- Desktop GUI
- Mobile deployment
- Research paper publication

---

# Contributing

Contributions are welcome.

If you would like to contribute:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Open a Pull Request

---

# License

This project is intended for research and educational purposes.

---

# Acknowledgements

This project uses the following open-source models:

- Meta NLLB-200
- Meta MMS-TTS
- Faster-Whisper
- Hugging Face Transformers
- PyTorch

---

# Author

**Nihal Yerra**

OfflineLingo