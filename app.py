from flask import Flask, jsonify, request

app = Flask(__name__)

# In-memory skills store: list of { "name": str, "logo": str | None }
skills = []


@app.route("/resume/skill", methods=["GET"])
def get_skills():
    return jsonify(skills), 200


@app.route("/resume/skill", methods=["POST"])
def add_skill():
    data = request.get_json()
    if not data or not data.get("name"):
        return jsonify({"error": "name is required"}), 400
    skill = {"name": data["name"], "logo": data.get("logo")}
    skills.append(skill)
    return jsonify(skill), 201


@app.route("/resume/skill", methods=["PUT"])
def update_skill():
    data = request.get_json()
    if data is None:
        return jsonify({"error": "request body is required"}), 400

    index = data.get("index")
    if index is None:
        return jsonify({"error": "index is required"}), 400
    if not isinstance(index, int) or index < 0 or index >= len(skills):
        return jsonify({"error": "index out of range"}), 404
    if not data.get("name"):
        return jsonify({"error": "name is required"}), 400

    skills[index] = {"name": data["name"], "logo": data.get("logo")}
    return jsonify(skills[index]), 200


if __name__ == "__main__":
    app.run(debug=True)
