from flask import Flask, request, jsonify
from flask_cors import CORS
from textblob import TextBlob

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return "SpellSense AI Backend Running 🚀"

@app.route("/check", methods=["POST"])
def check_spelling():

    data = request.json
    text = data.get("text")

    corrected_text = str(TextBlob(text).correct())

    return jsonify({
        "original": text,
        "corrected": corrected_text
    })

if __name__ == "__main__":
    app.run(debug=True)