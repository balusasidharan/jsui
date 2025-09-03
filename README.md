# JavaScript/HTML + Python API Project

A web application that displays people data (name, age, address) from a CSV file through a Python Flask API.

## Project Structure

```
jsui/
├── python-api/
│   ├── app.py           # Flask API server
│   ├── data.csv         # Sample data file
│   └── requirements.txt # Python dependencies
└── web-frontend/
    ├── index.html       # Main HTML file
    ├── styles.css       # Styling
    └── script.js        # JavaScript logic
```

## Setup & Running

### 1. Python API Setup

#### Option A: Using setup script (recommended)
```bash
cd python-api
./setup.sh
python app.py
```

#### Option B: Manual setup
```bash
cd python-api
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py
```

The API will run on `http://localhost:4141`

### 2. Web Frontend Setup

```bash
cd web-frontend
# Open index.html in your browser or use a local server
python -m http.server 8000  # Optional: serve with Python
```

If using Python server, open `http://localhost:8000`

## API Endpoints

- `GET /api/people` - Returns JSON array of people data
- `GET /api/health` - Health check endpoint

## Features

- Responsive grid layout for displaying people cards
- Error handling for API connectivity issues
- Loading states and user feedback
- Cross-origin resource sharing (CORS) enabled
- HTML escaping for security