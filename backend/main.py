from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/favicon.ico')
def favicon():
    return '', 204

# For the purpose of this assignment, we will use a single large state.
# In a real application, this data would come from a database.
states_data = {
    "Uttar Pradesh": [
        "Agra", "Aligarh", "Allahabad", "Ambedkar Nagar", "Amethi", "Amroha",
        "Auraiya", "Azamgarh", "Baghpat", "Bahraich", "Ballia", "Balrampur",
        "Banda", "Barabanki", "Bareilly", "Basti", "Bhadohi", "Bijnor",
        "Budaun", "Bulandshahr", "Chandauli", "Chitrakoot", "Deoria", "Etah",
        "Etawah", "Faizabad", "Farrukhabad", "Fatehpur", "Firozabad",
        "Gautam Buddha Nagar", "Ghaziabad", "Ghazipur", "Gonda", "Gorakhpur",
        "Hamirpur", "Hapur", "Hardoi", "Hathras", "Jalaun", "Jaunpur", "Jhansi",
        "Kannauj", "Kanpur Dehat", "Kanpur Nagar", "Kasganj", "Kaushambi",
        "Kheri", "Kushinagar", "Lalitpur", "Lucknow", "Maharajganj", "Mahoba",
        "Mainpuri", "Mathura", "Mau", "Meerut", "Mirzapur", "Moradabad",
        "Muzaffarnagar", "Pilibhit", "Pratapgarh", "Raebareli", "Rampur",
        "Saharanpur", "Sambhal", "Sant Kabir Nagar", "Shahjahanpur", "Shamli",
        "Shravasti", "Siddharthnagar", "Sitapur", "Sonbhadra", "Sultanpur",
        "Unnao", "Varanasi"
    ]
}

@app.route('/api/states', methods=['GET'])
def get_states():
    return jsonify(list(states_data.keys()))

@app.route('/api/districts/<state>', methods=['GET'])
def get_districts(state):
    districts = states_data.get(state, [])
    return jsonify(districts)

import random

# Mock data generation for demonstration
def generate_mock_data(district):
    return {
        'district': district,
        'total_job_cards_issued': random.randint(50000, 200000),
        'total_workers': random.randint(80000, 300000),
        'total_mustor_rolls_filled': random.randint(100000, 500000),
        'total_expenditure_in_lakhs': round(random.uniform(1000, 10000), 2),
        'average_days_of_employment_provided': random.randint(40, 90)
    }

@app.route('/api/data/<state>/<district>', methods=['GET'])
def get_mgnrega_data(state, district):
    # In a real application, you would fetch this data from your database,
    # which is populated by a script that downloads and processes data from data.gov.in
    if state in states_data and district in states_data[state]:
        mock_data = generate_mock_data(district)
        return jsonify(mock_data)
    else:
        return jsonify({'error': 'Data not found for the selected district'}), 404

if __name__ == '__main__':
    app.run(debug=True)
