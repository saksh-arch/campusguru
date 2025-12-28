from flask import Flask, request, jsonify
from flask_cors import CORS

from nlp_utils import preprocess
from rag import get_rag_response
from fallback import fallback_answer

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return "Campus Guru Backend is Running"

@app.route("/api/chat", methods=["POST"])
def chat():
    data = request.get_json()
    query = preprocess(data.get("message", ""))

    response = get_rag_response(query)
    if response is None:
        response = fallback_answer(query)

    return jsonify({"response": response})

if __name__ == "__main__":
    app.run(debug=True)
