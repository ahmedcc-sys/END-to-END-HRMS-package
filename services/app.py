from flask import Flask, jsonify
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)

@app.route('/health')
def health():
    return jsonify({"status": "python service online"})

@app.route('/payroll/calculate')
def calculate_payroll():
    # Placeholder for payroll logic
    return jsonify({"message": "Payroll calculation endpoint"})

if __name__ == '__main__':
    app.run(port=5001, debug=True)
