# TODO-list (Flask API practice)

A simple and elegant TODO list application with a Flask backend and modern web frontend.

🤖 **Test:** https://wc9wlffk-5000.asse.devtunnels.ms/

## Features

- ✅ Create, read, update, and delete tasks
- 🎨 Clean and responsive user interface
- 💾 Persistent data storage using JSON
- ⚡ Fast and lightweight API
- 🔄 Real-time task management

## Project Structure

```
TODO-list/
├── main.py                 # Main application entry point
├── pyproject.toml         # Project configuration and dependencies
├── README.md              # Project documentation
├── api/
│   └── flask_api.py       # Flask API backend
├── data/
│   └── todos.json         # Task data storage
└── frontend/
    ├── static/
    │   ├── app.js         # Frontend JavaScript logic
    │   └── style.css      # Application styling
    └── templates/
        └── index.html     # Main HTML template
```

## Technologies

- **Backend**: Flask (Python)
- **Frontend**: HTML5, CSS3, JavaScript
- **Data Storage**: JSON
- **Package Manager**: uv

## Installation

1. Clone or download the repository
2. Install dependencies:
   ```bash
   uv sync
   ```

## Usage

Start the application:
```bash
uv run main.py
```

The application will be available at `http://localhost:5000`

### Features in the Web Interface

- **Add Task**: Enter a task and press Enter to add it to your list
- **View Tasks**: See all your active tasks displayed on the page
- **Complete Task**: Mark tasks as done
- **Delete Task**: Remove tasks from your list

## Architecture

### Backend (Flask)
- Handles API requests for task operations
- Manages data persistence with JSON storage
- RESTful endpoints for CRUD operations

### Frontend
- Interactive web interface built with vanilla JavaScript
- Communicates with backend API
- Real-time updates without page refresh

## API Endpoints

The Flask API provides endpoints for managing tasks:
- `GET /api/tasks` - Retrieve all tasks
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/<id>` - Update a task
- `DELETE /api/tasks/<id>` - Delete a task

## Data Storage

Tasks are stored in `data/todos.json` in the following format:
```json
[
  {
    "id": 1,
    "title": "Task name",
    "completed": false
  }
]
```

## Development

To modify the application:

1. **Backend changes**: Edit `api/flask_api.py`
2. **Frontend styling**: Modify `frontend/static/style.css`
3. **Frontend logic**: Update `frontend/static/app.js`
4. **HTML template**: Change `frontend/templates/index.html`

## License

This project is open source and available for personal use.
