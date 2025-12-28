import os
import numpy as np
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity

# Load embedding model
model = SentenceTransformer("all-MiniLM-L6-v2")

# Correct data path
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_PATH = os.path.join(BASE_DIR, "data", "college_data.txt")

def load_data():
    with open(DATA_PATH, "r", encoding="utf-8") as f:
        return f.readlines()

# Load documents and embeddings once
documents = load_data()
doc_embeddings = model.encode(documents)

def get_rag_response(query):
    # Ignore very small / useless queries
    if not query or len(query.strip()) < 3:
        return None

    query_embedding = model.encode([query])
    similarity = cosine_similarity(query_embedding, doc_embeddings)
    index = np.argmax(similarity)

    # Threshold tuned for small dataset
    if similarity[0][index] < 0.25:
        return None

    return documents[index].strip()
