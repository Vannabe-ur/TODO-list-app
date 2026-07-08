from flask import Flask, jsonify, request, abort, render_template
import json
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

app = Flask(__name__,
            template_folder=str(BASE_DIR / "frontend" / "templates"),
            static_folder=str(BASE_DIR / "frontend" / "static")
            )

DATA_FILE = BASE_DIR / "data" / "todos.json"

def load_todos():
    if not DATA_FILE.exists():
        return []
    with open(DATA_FILE, "r", encoding="utf-8") as f:
        return json.load(f)

def save_todos(todos):
    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(todos, f, indent=2)

def find_todo(todos, todo_id):
    return next((t for t in todos if t["id"] == todo_id), None)

def next_id(todos):
    return max((t["id"] for t in todos), default=0) + 1

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/todos", methods=["GET"])
def get_todos():
    return jsonify(load_todos())


@app.route("/todos/<int:todo_id>", methods=["GET"])
def get_todo(todo_id):
    todos = load_todos()
    todo = find_todo(todos, todo_id)
    if not todo:
        abort(404, description="Todo not found")
    return jsonify(todo)


@app.route("/todos", methods=["POST"])
def create_todo():
    data = request.get_json(silent=True)
    if not data or "task" not in data:
        abort(400, description="'task' field is required")

    todos = load_todos()
    todo = {"id": next_id(todos), "task": data["task"], "done": False}
    todos.append(todo)
    save_todos(todos)
    return jsonify(todo), 201


@app.route("/todos/<int:todo_id>", methods=["PUT"])
def update_todo(todo_id):
    todos = load_todos()
    todo = find_todo(todos, todo_id)
    if not todo:
        abort(404, description="Todo not found")

    data = request.get_json(silent=True) or {}
    todo["task"] = data.get("task", todo["task"])
    todo["done"] = data.get("done", todo["done"])
    save_todos(todos)
    return jsonify(todo)


@app.route("/todos/<int:todo_id>", methods=["DELETE"])
def delete_todo(todo_id):
    todos = load_todos()
    todo = find_todo(todos, todo_id)
    if not todo:
        abort(404, description="Todo not found")

    todos = [t for t in todos if t["id"] != todo_id]
    save_todos(todos)
    return "", 204


@app.errorhandler(404)
def not_found(e):
    return jsonify({"error": str(e.description)}), 404


@app.errorhandler(400)
def bad_request(e):
    return jsonify({"error": str(e.description)}), 400