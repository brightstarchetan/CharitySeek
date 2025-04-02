from flask import Flask, jsonify, request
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

EVERY_ORG_API_URL = "https://partners.every.org/v0.2/search/"
EVERY_ORG_API_SPECIFIC_URL = "https://partners.every.org/v0.2/nonprofit/"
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

def fetch_every_org_nonprofits(category):
    """Fetch nonprofits from Every.org API."""
    #will figure out why increase take causes abort
    updated_param = {'food-security' : 'food-security', 
                    'environment': 'climate,conservation,environment,wildlife',
                    'culture':'culture,humans,libraries,museums', 
                    'health': 'disease,health,mental-health,womens-health,autism', 
                    'youth':'youth,parks',
                    'immigrants':'immigrants,dance,housing,legal,votingrights,dogs,freepress,adoption,poverty,veterans,water,women-led,racial-justice,black-led,aapi-led,islam,judaism,religion,buddhism,christianity,cats,seniors'}
    params = {"apiKey": EVERY_ORG_API_KEY, "take": 50, "causes" : updated_param[category]}
    try:
        url = EVERY_ORG_API_URL + "Texas"
        response = requests.get(url, params=params)
        if response.status_code == 200:
            return response.json().get("nonprofits", [])
        else:
            return {"error": f"Failed to fetch data. Status code: {response.status_code}"}
    except requests.exceptions.RequestException as e:
        return {"error": str(e)}

def fetch_every_org_by_ein(ein):
    """Fetch nonprofits from Every.org API."""
    params = {"apiKey": EVERY_ORG_API_KEY}
    try:
        url = EVERY_ORG_API_SPECIFIC_URL + ein
        response = requests.get(url, params=params)
        if response.status_code == 200:
            return response.json().get("data").get("nonprofit")
        else:
            return {"error": f"Failed to fetch data. Status code: {response.status_code}"}
    except requests.exceptions.RequestException as e:
        return {"error": str(e)}
    

"""
CREATE TABLE everynonprofit (
    id int,
    every_id text,
    name text,
    primary_slug text,
    ein text,
    is_disbursable boolean,
    description text,
    description_long text,
    location_address text,
    ntee_code text,
    logo_cloudinary_id text,
    cover_image_cloudinary_url text,
    logo_url text,
    profile_url text,
    website_url text, 
    cause text
)
"""

@app.route('/add')
def add_nonprofit_to_db():
    """Fetch data from API and insert into the database"""
    categories = ["hunger", "environment", "community", "health", "youth", "general"]
    nonprofit_categories = ['food-security', 'environment', 'culture', 'health', 'youth', 'immigrants']
    added_count = 36
    for index, category in enumerate(categories): 

        nonprofits = fetch_every_org_nonprofits(nonprofit_categories[index])

        if 'error' in nonprofits:
            return {"error": "Failed to fetch data from API." + category + str(index)}

        for nonprofit in nonprofits:
            # Check for duplicates based on EIN or Name
            if not nonprofit.get("ein") or not nonprofit.get("logoUrl"):
                continue
            
            existing_entry = Nonprofits.query.filter_by(ein=nonprofit.get("ein")).first()

            if not existing_entry:
                detailed_nonprofit = fetch_every_org_by_ein(nonprofit.get("ein"))
                
                if 'error' in detailed_nonprofit:
                    return {"error": "Failed to fetch fetailed data from API." + category + str(index)}
                
                new_nonprofit = Nonprofits(
                    id = added_count,
                    every_id = detailed_nonprofit.get("id"),
                    name = detailed_nonprofit.get("name"),
                    primary_slug = detailed_nonprofit.get("primarySlug"),
                    ein = detailed_nonprofit.get("ein"),
                    is_disbursable = True,
                    description = detailed_nonprofit.get("description"),
                    description_long = detailed_nonprofit.get("descriptionLong"),
                    location_address = detailed_nonprofit.get("locationAddress"),
                    ntee_code = detailed_nonprofit.get("nteeCode"),
                    logo_cloudinary_id = detailed_nonprofit.get("logoCloudinaryId"),
                    cover_image_cloudinary_url = detailed_nonprofit.get("coverImageCloudinaryId"),
                    logo_url = detailed_nonprofit.get("logoUrl"),
                    profile_url = detailed_nonprofit.get("profileUrl"),
                    website_url = detailed_nonprofit.get("websiteUrl"),   
                    cause = category
                )

                
                
                db.session.add(new_nonprofit)
                added_count += 1

    try:
        db.session.commit()
        return {"message": f"{added_count} new nonprofits successfully added."}
    except Exception as e:
        db.session.rollback()
        return {"error": f"Data insertion failed: {str(e)}"}
    
@app.route('/test')
def test_endpoint():
    try:
        response = requests.get("https://api.charityseek.me/api/volunteer")
        if response.status_code != 200 or not response:
            return {"error": "volunteer api can't be accessed"}
        
        response = requests.get("https://api.charityseek.me/api/nonprofits")
        if response.status_code != 200 or not response:
            return {"error": "nonprofit api can't be accessed"}
        
        response = requests.get("https://api.charityseek.me/api/foodbank")
        if response.status_code != 200 or not response:
            return {"error": "foodbank api can't be accessed"}
        
        return {"message": "api is healthy!"}
    except requests.exceptions.RequestException as e:
        return {"error": str(e)}

class Nonprofits(db.Model):
    __tablename__ = "everynonprofit"
    id = db.Column(db.Integer, primary_key=True)
    every_id = db.Column(db.String, nullable=True)
    name = db.Column(db.String(255), nullable=False)
    primary_slug = db.Column(db.String(500), nullable=True)
    ein = db.Column(db.String(15), nullable=True)
    is_disbursable = db.Column(db.Boolean, nullable=True)
    description = db.Column(db.Text, nullable=True)
    description_long = db.Column(db.Text, nullable=True)
    location_address = db.Column(db.Text, nullable=True)
    ntee_code = db.Column(db.Text, nullable=True)
    logo_cloudinary_id = db.Column(db.Text, nullable=True)
    cover_image_cloudinary_url = db.Column(db.String(500), nullable=True)
    logo_url = db.Column(db.String(500), nullable=True)
    profile_url = db.Column(db.String(500), nullable=True)
    website_url = db.Column(db.String(500), nullable=True)   
    cause = db.Column(db.String(500), nullable=False) 

    def serialize(self):
        return {
            "id" : self.id,
            "every_id" : self.every_id,
            "name" : self.name,
            "primary_slug" : self.primary_slug,
            "ein" : self.ein,
            "is_disbursable" : self.is_disbursable,
            "description" : self.description,
            "description_long" : self.description_long,
            "location_address" : self.location_address,
            "ntee_code" : self.ntee_code,
            "logo_cloudinary_id" : self.logo_cloudinary_id,
            "cover_image_cloudinary_url" : self.cover_image_cloudinary_url,
            "logo_url" : self.logo_url,
            "profile_url" : self.profile_url,
            "website_url" : self.website_url,
            "cause" : self.cause 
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

@app.route('/api/join-nonprofit/')
def get_volunteer_related_to_nonprofit():
    cause = request.args.get('cause')
    if not cause:
        return {"error": "fake input"}
    connection = psycopg2.connect(
        host=db_config['host'],
        # database=db_config['database'],
        user=db_config['user'],
        password=db_config['password']
    )
        
    cursor = connection.cursor()
    cursor.execute('SELECT * FROM volunteer WHERE cause ILIKE %s;', (cause,))
    related_volunteering = cursor.fetchall()

    cursor.execute('SELECT * FROM foodbank;')
    related_foodbank = cursor.fetchall()

    if not related_volunteering:
        cursor.execute('SELECT * FROM volunteer WHERE cause ILIKE %s;', ("general",))
        related_volunteering = cursor.fetchall()
    cursor.close()
    connection.close()


    return jsonify ({"related_volunteer:": related_volunteering, "related_foodbank": related_foodbank})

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

@app.route('/api/join-foodbank/')
def get_related_to_food_bank():
    connection = psycopg2.connect(
        host=db_config['host'],
        # database=db_config['database'],
        user=db_config['user'],
        password=db_config['password']
    )
        
    cursor = connection.cursor()
    cursor.execute('SELECT * FROM volunteer WHERE cause ILIKE %s;', ("hunger",))

    related_volunteering = cursor.fetchall()

    cursor.execute('SELECT * FROM everynonprofit WHERE cause ILIKE %s;', ("hunger",))
    related_nonprofit = cursor.fetchall()

    if not related_volunteering:
        cursor.execute('SELECT * FROM volunteer WHERE cause ILIKE %s;', ("general",))

        related_volunteering = cursor.fetchall()
    if not related_nonprofit:
        cursor.execute('SELECT * FROM everynonprofit WHERE cause ILIKE %s;', ("general",))
        related_nonprofit = cursor.fetchall()

    cursor.close()
    connection.close()

    return jsonify ({"related_volunteer:": related_volunteering, "related_nonprofit":related_nonprofit})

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

@app.route('/api/join-volunteer/')
def get_nonprofit_related_to_volunteer():
    cause = request.args.get('cause')
    if not cause:
        return {"error": "fake input"}
    connection = psycopg2.connect(
        host=db_config['host'],
        # database=db_config['database'],
        user=db_config['user'],
        password=db_config['password']
    )
        
    cursor = connection.cursor()
    cursor.execute('SELECT * FROM everynonprofit WHERE cause ILIKE %s', (cause,))
    related_nonprofit = cursor.fetchall()

    related_foodbank = cursor.execute('SELECT * FROM foodbank')
    if not related_nonprofit:
        cursor.execute('SELECT * FROM everynonprofit WHERE cause ILIKE %s', ("general",))
        related_nonprofit = cursor.fetchall()
    cursor.close()
    connection.close()

    return jsonify ({"related_nonprofit:": related_nonprofit, "related_foodbank": related_foodbank})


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
    __tablename__ = "foodbank"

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
    
    add_nonprofit_to_db()

    app.run(host='0.0.0.0', port=5000, debug=True)
