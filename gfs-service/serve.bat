@echo off
set PYTHONUTF8=1
set PYTHONIOENCODING=utf-8
%~dp0.venv\Scripts\python.exe -m uvicorn app.main:app --port 8000 --reload
