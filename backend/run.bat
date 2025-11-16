@echo off
REM Run script for backend on Windows

REM Activate virtual environment if it exists
if exist venv\Scripts\activate.bat (
    call venv\Scripts\activate.bat
)

REM Run the FastAPI server
uvicorn main:app --host 0.0.0.0 --port 8000 --reload

