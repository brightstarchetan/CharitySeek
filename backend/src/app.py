from flask import Flask
from flask_cors import CORS
from flask_restful import Resource, Api
from models import Nonprofit  # your SQLAlchemy model

app = Flask(__name__)
CORS(app)
api = Api(app)

class NonprofitList(Resource):
    def get(self):
        nonprofits = Nonprofit.query.all()
        # Assuming each model has a serialize method to return JSON-friendly dict
        return [n.serialize() for n in nonprofits]

api.add_resource(NonprofitList, '/api/nonprofits')

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)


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
