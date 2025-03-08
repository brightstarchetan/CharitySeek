from flask import Flask, jsonify
from flask_cors import CORS
from flask_restful import Resource, Api
# from models import Nonprofit  # your SQLAlchemy model
import requests
from aph import wrapper

app = Flask(__name__)
CORS(app)
api = Api(app)

EVERY_ORG_API_URL = "https://partners.every.org/v0.2/search/pets"
EVERY_ORG_API_KEY='pk_live_872ce5faee7e7480cbae19428ede3856'

def fetch_every_org_nonprofits():
    """Fetch nonprofits related to pets from Every.org API."""
    params = {"apiKey": EVERY_ORG_API_KEY}  # Add API key as query parameter
    try:
        response = requests.get(EVERY_ORG_API_URL, params=params)  # Pass parameters as a query string
        if response.status_code == 200:
            data = response.json()  # Get the JSON response
            nonprofits = data.get("nonprofits", [])  # Extract the 'nonprofits' list
            return nonprofits
        else:
            return {"error": f"Failed to fetch data. Status code: {response.status_code}"}
    except requests.exceptions.RequestException as e:
        return {"error": str(e)}
    
@app.route('/')
def home():
    nonprofits = fetch_every_org_nonprofits()
    aph = wrapper.csv_to_mySQL()
    return jsonify({"nonprofits": nonprofits,
                    "aph": aph})

class NonprofitList(Resource):
    def get(self):
        nonprofits = Nonprofit.query.all()
        # Assuming each model has a serialize method to return JSON-friendly dict
        nonprofit_data = [n.serialize() for n in nonprofits]
    
        every_org_data = fetch_every_org_nonprofits()

        return jsonify({
            "nonprofits": nonprofit_data, 
            "every_org": every_org_data
        })

api.add_resource(NonprofitList, '/api/nonprofits')

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)


"""
example of what we might to put in sql alchemy model


class Nonprofit(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100))
    mission = db.Column(db.String(255))
    created_at = db.Column(db.DateTime)

    def serialize(self):
        return {
            'id': self.id,
            'name': self.name,
            'mission': self.mission,
            # Convert datetime objects to ISO format strings
            'created_at': self.created_at.isoformat() if self.created_at else None
        }
"""
