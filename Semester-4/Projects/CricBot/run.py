import subprocess
import sys
import time
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

def run_all_commands():
    # Start Rasa server
    rasa_process = subprocess.Popen(
        ["rasa", "run", "--enable-api", "--cors", "*", "--debug"],
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE
    )
    print("✅ Rasa server started")

    # Start Rasa actions server
    actions_process = subprocess.Popen(
        ["rasa", "run", "actions"],
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE
    )
    print("✅ Rasa actions server started")

    # Start frontend (npm start)
    frontend_process = subprocess.Popen(
        ["npm", "start"],
        cwd=os.path.join(BASE_DIR, "frontend"),
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE
    )
    print("✅ Frontend server started")

    # Start Flask script
    flask_process = subprocess.Popen(
        [sys.executable, os.path.join(BASE_DIR, "cricinfo", "Flask_Connect.py")],
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE
    )
    print("✅ Flask script started")

    # Keep the script running so subprocesses don’t terminate
    try:
        while True:
            time.sleep(5)
    except KeyboardInterrupt:
        print("Stopping all processes...")
        rasa_process.terminate()
        actions_process.terminate()
        frontend_process.terminate()
        flask_process.terminate()

if __name__ == "__main__":
    run_all_commands()
