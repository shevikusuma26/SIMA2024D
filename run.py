import os
import sys
from flask import Flask, send_from_directory
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Serve static files (HTML, CSS, JS)
@app.route('/')
def serve_index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory('.', path)

# Serve assets folder
@app.route('/assets/<path:path>')
def serve_assets(path):
    return send_from_directory('assets', path)

if __name__ == '__main__':
    print("=" * 50)
    print("SIMA 2024D Web Server Starting...")
    print("Server will run on: http://localhost:8000")
    print("=" * 50)
    app.run(debug=True, port=8000, host='0.0.0.0')