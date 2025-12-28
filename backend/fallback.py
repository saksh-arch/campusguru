def fallback_answer(query):
    query = query.lower()

    if "hi" in query or "hello" in query:
        return "Hello! I am Campus Guru. Ask me about departments, admissions, exams, or facilities."

    if "cse" in query:
        return "The CSE department focuses on AI, ML, data science, and software engineering."

    if "civil" in query:
        return "The Civil department focuses on construction, structures, and infrastructure."

    if "mechanical" in query:
        return "The Mechanical department focuses on manufacturing, design, and thermal engineering."

    if "admission" in query:
        return "Admissions are conducted through entrance exams and merit-based selection."

    if "exam" in query:
        return "Examinations are conducted semester-wise with internal and external assessments."

    if "hostel" in query or "facility" in query:
        return "The campus provides hostel, library, sports facilities, and canteen."

    return "I can help you with departments, admissions, exams, and campus facilities. Please ask a specific question."
