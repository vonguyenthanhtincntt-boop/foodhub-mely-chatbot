"""
Script khoi chay dong thoi Backend va Frontend trong 1 Terminal duy nhat.
Cach dung: python run.py
Nhan Ctrl + C de dung tat ca cung luc.
"""

import os
import sys
import time
import subprocess
import threading
import webbrowser

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
BACKEND_DIR = os.path.join(ROOT_DIR, "backend")
FRONTEND_DIR = os.path.join(ROOT_DIR, "frontend")


def stream_output(process, prefix, color_code):
    """Doc va in log cua tung tien trinh kem tien to mau sac."""
    reset_code = "\033[0m"
    try:
        for line in iter(process.stdout.readline, b""):
            try:
                decoded_line = line.decode("utf-8", errors="replace").rstrip()
                print(f"{color_code}[{prefix}]{reset_code} {decoded_line}")
            except Exception:
                pass
    except Exception:
        pass


def check_ollama():
    """Kiem tra xem Ollama da chay chua."""
    try:
        import urllib.request
        req = urllib.request.Request("http://127.0.0.1:11434/api/tags", method="GET")
        with urllib.request.urlopen(req, timeout=2) as response:
            if response.status == 200:
                print("\033[92m[OLLAMA] Dich vu AI Ollama da san sang hoat dong.\033[0m")
                return True
    except Exception:
        pass

    print("\033[93m[OLLAMA] Canh bao: Ollama chua chay. Vui long mo Ollama de Chatbot hoat dong!\033[0m")
    # Thu khoi dong Ollama app tren Windows
    ollama_path = os.path.expandvars(r"%LOCALAPPDATA%\Programs\Ollama\ollama app.exe")
    if os.path.exists(ollama_path):
        try:
            subprocess.Popen([ollama_path], shell=False)
            print("\033[92m[OLLAMA] Dang khoi dong Ollama app...\033[0m")
        except Exception:
            pass
    return False


def main():
    print("=" * 60)
    print("      FOODHUB DELIVERY & CHATBOT MELY - UNIFIED RUNNER")
    print("=" * 60)

    # 1. Kiem tra Ollama
    check_ollama()

    # 2. Khoi dong Backend (FastAPI - Port 8000)
    print("\n\033[94m[SYSTEM] Dang khoi dong Backend tai http://127.0.0.1:8000 ...\033[0m")
    backend_cmd = [sys.executable, "-m", "uvicorn", "server:app", "--reload", "--port", "8000"]
    backend_proc = subprocess.Popen(
        backend_cmd,
        cwd=BACKEND_DIR,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        bufsize=1,
    )

    # 3. Khoi dong Frontend (Next.js - Port 3000)
    print("\033[94m[SYSTEM] Dang khoi dong Frontend tai http://localhost:3000 ...\033[0m")
    npm_cmd = "npm.cmd" if sys.platform == "win32" else "npm"
    frontend_cmd = [npm_cmd, "run", "dev"]
    frontend_proc = subprocess.Popen(
        frontend_cmd,
        cwd=FRONTEND_DIR,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        bufsize=1,
    )

    # Luong doc log cho Backend (mau xanh duong)
    t_back = threading.Thread(
        target=stream_output,
        args=(backend_proc, "BACKEND", "\033[96m"),
        daemon=True,
    )
    t_back.start()

    # Luong doc log cho Frontend (mau xanh la)
    t_front = threading.Thread(
        target=stream_output,
        args=(frontend_proc, "FRONTEND", "\033[92m"),
        daemon=True,
    )
    t_front.start()

    # 4. Mo trinh duyet sau 3 giay
    def open_browser():
        time.sleep(3)
        print("\n\033[95m[SYSTEM] Dang mo ung dung tren trinh duyet: http://localhost:3000\033[0m")
        webbrowser.open("http://localhost:3000")

    threading.Thread(target=open_browser, daemon=True).start()

    print("\n\033[93m>>> Nhan Ctrl + C bat ky luc nao de dung ca 2 server. <<<\033[0m\n")

    try:
        while True:
            time.sleep(1)
            if backend_proc.poll() is not None:
                print("\033[91m[BACKEND] Tien trinh Backend da dung dot ngot.\033[0m")
                break
            if frontend_proc.poll() is not None:
                print("\033[91m[FRONTEND] Tien trinh Frontend da dung dot ngot.\033[0m")
                break
    except KeyboardInterrupt:
        print("\n\033[93m[SYSTEM] Dang dung tat ca server...\033[0m")
    finally:
        # Dong tien trinh con
        try:
            backend_proc.terminate()
        except Exception:
            pass
        try:
            frontend_proc.terminate()
        except Exception:
            pass
        print("\033[92m[SYSTEM] Da tat thanh cong toan bo he thong.\033[0m")


if __name__ == "__main__":
    main()
