import psycopg2
from psycopg2 import Error
import json

db_config = {
    'host': 'charityseek.c5ecmwi66ixs.us-east-2.rds.amazonaws.com',    # Adjust if necessary
    'database': 'charityseek',
    'user': 'postgres',
    'password': 'charityseekpwd',
}

def json_to_postgres_foodbank():
    """
    Read data from a CSV file and insert each row into the 'nonprofits' PostgreSQL table.
    The CSV file should have the following columns:
    Agency Name, Alias, Location Address, Location City, Location State, Location Zip,
    Website, Main Phone, Vendor Code, Location 1
    """
    json_file_path = "food_banks.json"  # Adjust the file path if needed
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
            temp_id = 2000 #offset to ensure we don't collide with other pks
            for row in reader:
                cursor.execute("""
                    INSERT INTO foodbank 
                    (id, title, distance_from_UT, street, page, city, state, zip)
                    VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
                """, (
                    temp_id,
                    row.get("title"),
                    row.get("distance_from_UT"), #filterable 1: boolean hasAttribute
                    row.get("street"), #5 sortable
                    row.get("page"), #2 sortable
                    row.get("city"), #3 sortable
                    row.get("state"), #4 filterable
                    row.get("zip")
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

