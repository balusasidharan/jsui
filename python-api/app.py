from flask import Flask, jsonify
from flask_cors import CORS
import csv
import os

app = Flask(__name__)
CORS(app)

def read_csv_data():
    data = []
    csv_file_path = os.path.join(os.path.dirname(__file__), 'data.csv')
    
    try:
        with open(csv_file_path, 'r', newline='', encoding='utf-8') as csvfile:
            reader = csv.DictReader(csvfile)
            for row in reader:
                data.append({
                    'name': row['name'],
                    'age': int(row['age']),
                    'address': row['address']
                })
    except FileNotFoundError:
        return {"error": "CSV file not found"}
    except Exception as e:
        return {"error": f"Error reading CSV file: {str(e)}"}
    
    return data

@app.route('/api/people', methods=['GET'])
def get_people():
    data = read_csv_data()
    if isinstance(data, dict) and "error" in data:
        return jsonify(data), 500
    return jsonify(data)

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy"})

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=4141)