# CricBot: IPL Statistics Chatbot

A conversational assistant that answers **IPL cricket statistics** questions in natural language, such as
*"most wickets in IPL"*, *"CSK record at Chepauk"* or *"fastest to 50 wickets"*.

## Architecture
```
React frontend (Firebase Auth) ──► Rasa server (NLU: DIET classifier) ──► Rasa action server (actions/actions.py)
        │                                                                  │
        └──► Flask fallback API (cricinfo/Flask_Connect.py)                └──► Firebase Firestore (IPL 2008–2024 data)
```

| Path | Purpose |
|---|---|
| `data/nlu.yml`, `data/stories.yml`, `data/rules.yml` | Training data: intents, conversation stories, rules |
| `domain.yml` | Intents, slots, responses and about 60 custom actions (batting, bowling, wicket-keeping, team and venue records) |
| `config.yml` | NLU pipeline: WhitespaceTokenizer, CountVectors, **DIETClassifier**, FallbackClassifier |
| `actions/actions.py` | `FirebaseAction` subclasses that query Firestore |
| `firebase_uploader.py` | Uploads stats datasets to Firestore |
| `cricinfo/Flask_Connect.py` | Flask `/getAns` endpoint that serves as a fallback for free-text queries |
| `frontend/src/` | React chat UI: login, message list, tables, typing indicator |
| `run.py` | Starts the Rasa server, action server, frontend and Flask API together |
| `tests/test_stories.yml` | Rasa conversation tests |
| `docs/` | Project poster and the IEEE LaTeX paper template |

## Setup
1. **Python (3.8–3.10 for Rasa 3):**
   ```bash
   python -m venv venv && source venv/bin/activate
   pip install rasa rasa-sdk firebase-admin flask flask-cors
   rasa train
   ```
2. **Firebase credentials** (not committed):
   - Admin SDK: download a service-account key and either save it as `frontend/src/firebase/serviceAccountKey.json`
     or set `FIREBASE_SERVICE_ACCOUNT=/path/to/key.json`.
   - Web app: copy `frontend/.env.example` to `frontend/.env` and fill in your Firebase web config.
3. **Frontend:** the original `package.json` was not part of the backup. Create a React app (CRA/Vite), copy `frontend/src`
   into it, and `npm install axios firebase`.
4. **Run everything:** `python run.py`

Original repository: [sharatrk07/CricBot](https://github.com/sharatrk07/CricBot)
