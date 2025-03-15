import psycopg2
from psycopg2 import Error
import json

db_config = {
    'host': 'charityseek.c5ecmwi66ixs.us-east-2.rds.amazonaws.com',    # Adjust if necessary
    'database': 'charityseek',
    'user': 'postgres',
    'password': 'charityseekpwd',
}
"""
CREATE TABLE volunteer(
	id int, 
	link text, 
	title text, 
	date text, 
	hours text, 
	positions text, 
	age_limit text, 
	cause text, 
	day_abbr text, 
	day int, 
	month int, 
	year int, 
	weekday_num int, 
	start_hour int, 
	start_minute int, 
	end_hour int, 
	end_minute int, 
	timezone text, 
	duration_minutes int, 
	positions_remaining int, 
	age_category text, 
	min_age int, 
	event_name text, 
	location text, 
	image text
)

"""


def json_to_postgres_volunteer():
    json_file_path = "volunteer_opportunities_with_details_processed.json"  # Adjust the file path if needed
    try:
        # Establish a PostgreSQL connection using psycopg2
        # Port by default is 5432
        connection = psycopg2.connect(
            host=db_config['host'],
            # database=db_config['database'],
            user=db_config['user'],
            password=db_config['password']
        )
        cursor = connection.cursor()

        with open(json_file_path, mode="r", encoding="utf-8") as json_file:
            reader = json.load(json_file)
            temp_id = 1000 #offset to ensure we don't collide with other pks
            for row in reader:
                conversion_dict = {"Children & Youth" : "youth", "environment": "Environment", "Conservation" : "environment", "Sustainability" : "environment", "Health" : "health", "Food Insecurity": "hunger", "Community" : "community", "Civic Engagement" : "community"}
                input_cause = "general"
                if row.get("causes"):
                    for cause in row.get("causes"):
                        if cause in conversion_dict.keys():
                            input_cause = conversion_dict[cause]
                            break
                
                day_abbr = row.get("date_parsed")["day_abbr"]
                day = row.get("date_parsed")["day"]
                month = row.get("date_parsed")["month"]
                year = row.get("date_parsed")["year"]
                weekday_num = row.get("date_parsed")["weekday_num"]

                start_hour = row.get("hours_parsed")["start_hour"]
                start_minute = row.get("hours_parsed")["start_minute"]
                end_hour = row.get("hours_parsed")["end_hour"]
                end_minute = row.get("hours_parsed")["end_minute"]
                timezone = row.get("hours_parsed")["timezone"]

                age_category = row.get("age_limit_parsed")['age_category']
                min_age = row.get("age_limit_parsed")['min_age']

                event_name = row.get("title_parsed")['event_name']
                location = row.get("title_parsed")['location']


                cursor.execute("""
                    INSERT INTO volunteer 
                    (id, link, title, date, hours, positions, age_limit, cause, day_abbr, day, month, year, weekday_num, start_hour, start_minute, end_hour, end_minute, timezone, duration_minutes, positions_remaining, age_category, min_age, event_name, location, image)
                    VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                """, (
                    temp_id,
                    row.get("link"),
                    row.get("title"), #filterable 1: boolean hasAttribute
                    row.get("date"), #5 sortable
                    row.get("hours"), #2 sortable
                    row.get("positions"), #3 sortable
                    row.get("age_limit"), #4 filterable
                    input_cause,
                    day_abbr,
                    day,
                    month,
                    year,
                    weekday_num,
                    start_hour,
                    start_minute,
                    end_hour,
                    end_minute,
                    timezone,
                    row.get("duration_minutes"),
                    row.get("positions_remaining"),
                    age_category,
                    min_age,
                    event_name,
                    location,
                    row.get("image")
                ))
                temp_id+=1
        connection.commit()
        cursor.close()
        connection.close()
        return {"status": "JSON data imported successfully"}
    except Exception as e:
        return {"error": str(e)}

if __name__ == "__main__":
    result = json_to_postgres_volunteer()
    print(result)

