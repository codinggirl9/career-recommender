# Career Recommender

Local development notes

Backend (Python/FastAPI):
- Create & activate venv:

```powershell
python -m venv venv
& .\venv\Scripts\Activate.ps1
```

- Install dependencies (we installed these interactively):

```powershell
pip install fastapi uvicorn[standard] pymongo passlib[bcrypt] python-jose sentence-transformers spacy numpy pydantic pdfplumber python-docx
python -m spacy download en_core_web_sm
```

- Optional: run MongoDB locally via Docker Compose (from `backend/`):

```powershell
cd backend
docker compose up -d
```

- Run backend (in project root):

```powershell
& .\venv\Scripts\Activate.ps1
cd backend
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

- Notes: If no MongoDB is available, the app falls back to an in-memory stub (development only).
Set `MONGO_URI` environment variable to point to a real MongoDB (Atlas or local) to use persistent storage.

Windows Docker install (quick):

```powershell
# Install Docker Desktop via winget (requires admin)
winget install --id Docker.DockerDesktop -e
# After install, log in and enable WSL2 backend as prompted, then restart your shell.
```

Switch backend to persistent MongoDB (after starting docker compose):

```powershell
# from project root
cd backend
# start local mongo
docker compose up -d
# set env for this PowerShell session and start backend
$env:MONGO_URI = 'mongodb://localhost:27017'
& ..\venv\Scripts\Activate.ps1
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

If you prefer a one-shot helper script, see `backend/scripts/start-local-mongo.ps1`.

Frontend (Vite/React):

```powershell
cd frontend-vite
npm install
npm run dev
# open http://localhost:5173/
```

Repository changes made:
- `backend/app/database.py`: try Atlas → local → in-memory fallback + optional seeding
- `backend/config.py`: read env vars for `MONGO_URI` and secrets
- `backend/docker-compose.yml`: docker-compose to start a local MongoDB
- `frontend-vite/tailwind.config.js` and `src/index.css`: fixed Tailwind CSS usage for local dev

