from flask import Flask, jsonify
from flask_cors import CORS
from flask_restful import Resource, Api
import requests
import psycopg2
from flask_sqlalchemy import SQLAlchemy

db_config = {
    'host': 'charityseek.c5ecmwi66ixs.us-east-2.rds.amazonaws.com',    # Adjust if necessary
    'database': 'charityseek',
    'user': 'postgres',
    'password': 'charityseekpwd',
}




EVERY_ORG_API_URL = "https://partners.every.org/v0.2/browse/health"
EVERY_ORG_API_KEY = 'pk_live_872ce5faee7e7480cbae19428ede3856'

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": ["https://main.d16mjo4y9tyj7s.amplifyapp.com", "https://charityseek.me/", "*"]}})

# Configure database URI
app.config['SQLALCHEMY_DATABASE_URI'] = "postgresql://postgres:charityseekpwd@charityseek.c5ecmwi66ixs.us-east-2.rds.amazonaws.com:5432/postgres"
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
# app.config['SERVER_NAME'] = 'https://main.d16mjo4y9tyj7s.amplifyapp.com/'

CORS(app)
api = Api(app)
db = SQLAlchemy(app)

@app.route('/testing')
def fetch_every_org_nonprofits():
    """Fetch nonprofits from Every.org API."""
    params = {"apiKey": EVERY_ORG_API_KEY, "take": 100}
    try:
        response = requests.get(EVERY_ORG_API_URL, params=params)
        if response.status_code == 200:
            return response.json().get("nonprofits", [])
        else:
            return {"error": f"Failed to fetch data. Status code: {response.status_code}"}
    except requests.exceptions.RequestException as e:
        return {"error": str(e)}

# def add_nonprofit_to_db():
#     nonprofits = fetch_every_org_nonprofits() 

@app.route('/everynonprofit')
def add_nonprofit_to_db():
    """Fetch data from API and insert into the database"""
    nonprofits = fetch_every_org_nonprofits()

    if 'error' in nonprofits:
        return {"error": "Failed to fetch data from API."}

    added_count = 0

    for nonprofit in nonprofits:
        # Check for duplicates based on EIN or Name
        if not nonprofit.get("ein"):
            continue
        
        existing_entry = Nonprofits.query.filter_by(ein=nonprofit.get("ein")).first()

        if not existing_entry:
            new_nonprofit = Nonprofits(
                id=added_count,
                ein=nonprofit.get("ein"),
                name=nonprofit.get("name"),
                description=nonprofit.get("description"),
                profile_url=nonprofit.get("profileUrl"),
                logo_url=nonprofit.get("logoUrl"),
                cover_image_url=nonprofit.get("coverImageUrl"),
                slug=nonprofit.get("slug"),
                location=nonprofit.get("location"),
                website_url=nonprofit.get("websiteUrl")
            )
            
            db.session.add(new_nonprofit)
            added_count += 1

    try:
        db.session.commit()
        return {"message": f"{added_count} new nonprofits successfully added."}
    except Exception as e:
        db.session.rollback()
        return {"error": f"Data insertion failed: {str(e)}"}

class Nonprofits(db.Model):
    __tablename__ = "everynonprofit"
    id = db.Column(db.Integer, primary_key=True)
    ein = db.Column(db.String(15), nullable=True)
    name = db.Column(db.String(255), nullable=False)
    description = db.Column(db.Text, nullable=True)
    profile_url = db.Column(db.String(500), nullable=True)
    logo_url = db.Column(db.String(500), nullable=True)
    cover_image_url = db.Column(db.String(500), nullable=True)
    slug = db.Column(db.String(100), nullable=True)
    location = db.Column(db.String(255), nullable=True)
    website_url = db.Column(db.String(500), nullable=True)    

    def serialize(self):
        return {
            "id": self.id,
            "name": self.name,
            "description": self.description,
            "ein": self.ein,
            "profile_url": self.profile_url,
            "logo_url": self.logo_url,
            "cover_image_url": self.cover_image_url,
            "slug": self.slug,
            "location": self.location,
            "website_url": self.website_url,
        }

    

# Website URL, location, description, name, cause, Image URL
@app.get('/api/nonprofits')
def get_nonprofits():
    connection = psycopg2.connect(
        host=db_config['host'],
        # database=db_config['database'],
        user=db_config['user'],
        password=db_config['password']
    )
        
    cursor = connection.cursor()
    cursor.execute('SELECT * FROM everynonprofit;')
    nonprofits = cursor.fetchall()
    cursor.close()
    connection.close()

    return jsonify ({"nonprofits:": nonprofits})

@app.get('/api/nonprofits/<int:id>')
def get_nonprofits_with_id(id):
    connection = psycopg2.connect(
        host=db_config['host'],
        # database=db_config['database'],
        user=db_config['user'],
        password=db_config['password']
    )
        
    cursor = connection.cursor()
    cursor.execute('SELECT * FROM everynonprofit WHERE id = (%s);', (id,))
    nonprofits = cursor.fetchall()
    cursor.close()
    connection.close()

    return jsonify ({"nonprofits:": nonprofits})

@app.get('/api/foodbank')
def get_foodbank():
    connection = psycopg2.connect(
        host=db_config['host'],
        # database=db_config['database'],
        user=db_config['user'],
        password=db_config['password']
    )
        
    cursor = connection.cursor()
    cursor.execute('SELECT * FROM foodbank;')
    nonprofits = cursor.fetchall()
    cursor.close()
    connection.close()

    return jsonify ({"foodbank:": nonprofits})

@app.get('/api/foodbank/<int:id>')
def get_foodbank_with_id(id):
    connection = psycopg2.connect(
        host=db_config['host'],
        # database=db_config['database'],
        user=db_config['user'],
        password=db_config['password']
    )
        
    cursor = connection.cursor()
    cursor.execute('SELECT * FROM foodbank WHERE id = (%s);', (id,))
    foodbank = cursor.fetchall()
    cursor.close()
    connection.close()

    return jsonify ({"foodbank:": foodbank})

@app.get('/api/volunteer')
def get_volunteer():
    connection = psycopg2.connect(
        host=db_config['host'],
        # database=db_config['database'],
        user=db_config['user'],
        password=db_config['password']
    )
        
    cursor = connection.cursor()
    cursor.execute('SELECT * FROM volunteer;')
    volunteer = cursor.fetchall()
    cursor.close()
    connection.close()

    return jsonify ({"volunteer:": volunteer})

@app.get('/api/volunteer/<int:id>')
def get_volunteer_with_id(id):
    connection = psycopg2.connect(
        host=db_config['host'],
        # database=db_config['database'],
        user=db_config['user'],
        password=db_config['password']
    )
        
    cursor = connection.cursor()
    cursor.execute('SELECT * FROM volunteer WHERE id = (%s);', (id,))
    volunteer = cursor.fetchall()
    cursor.close()
    connection.close()

    return jsonify ({"volunteer:": volunteer})


# Define Models
# class APHNonprofits(db.Model):  # Fixed typo here
#     __tablename__ = "nonprofits"

#     agency_name = db.Column(db.Text, nullable=False) 
#     alias = db.Column(db.Text, nullable=True)
#     location_address = db.Column(db.Text, nullable=False)
#     location_city = db.Column(db.Text, nullable=False)
#     location_state = db.Column(db.Text, nullable=False)
#     location_zip = db.Column(db.Text, nullable=False)
#     website = db.Column(db.Text, nullable=True)
#     main_phone = db.Column(db.Text, nullable=True)
#     vendor_code = db.Column(db.Text, nullable=True)
#     location_1 = db.Column(db.Text, nullable=True)

#     def __repr__(self):
#         return f"<Nonprofit {self.agency_name}>"

#     def serialize(self):
#         return {
#             "agency_name": self.agency_name,
#             "alias": self.alias,
#             "location_address": self.location_address,
#             "location_city": self.location_city,
#             "location_state": self.location_state,
#             "location_zip": self.location_zip,
#             "website": self.website,
#             "main_phone": self.main_phone,
#             "vendor_code": self.vendor_code,
#             "location_1": self.location_1
#         }


class FoodBanks(db.Model):
    __tablename__ = "food_banks"

    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(255), nullable=False)
    distance_from_UT = db.Column(db.String(50), nullable=False)
    street = db.Column(db.String(255), nullable=False)
    page = db.Column(db.Integer, nullable=False)
    city = db.Column(db.String(100), nullable=False)
    state = db.Column(db.String(10), nullable=False)
    zip = db.Column(db.String(10), nullable=False)

    def __repr__(self):
        return f"<FoodBank {self.title}>"

    def serialize(self):
        return {
            "id": self.id,
            "title": self.title,
            "distance_from_UT": self.distance_from_UT,
            "street": self.street,
            "page": self.page,
            "city": self.city,
            "state": self.state,
            "zip": self.zip
        }



class NonprofitList(Resource):
    def get(self):
        nonprofits = APHNonprofits.query.all()  # Fixed incorrect model reference
        nonprofit_data = [n.serialize() for n in nonprofits]
        every_org_data = fetch_every_org_nonprofits()

        return jsonify({
            "nonprofits": nonprofit_data,
            "every_org": every_org_data
        })



if __name__ == '__main__':
    with app.app_context():
        db.create_all()  # Ensure tables are created
    
    # # api.add_resource(NonprofitList, '/api/nonprofits')
    # result = add_nonprofit_to_db()
    # print(result) # Checking if this is working or correct

    app.run(host='0.0.0.0', port=5000, debug=True)
