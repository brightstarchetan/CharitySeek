import psycopg2
from psycopg2 import Error
import csv

db_config = {
    'host': 'charityseek.c5ecmwi66ixs.us-east-2.rds.amazonaws.com',    # Adjust if necessary
    'database': 'charityseek',
    'user': 'postgres',
    'password': 'charityseekpwd',
}

#gonna be unused for now, will try to integrate the data next phase
def csv_to_postgresql_nonprofits():
    """
    Read data from a CSV file and insert each row into the 'nonprofits' PostgreSQL table.
    The CSV file should have the following columns:
    Agency Name, Alias, Location Address, Location City, Location State, Location Zip,
    Website, Main Phone, Vendor Code, Location 1
    """
    csv_file_path = "APH.csv"  # Adjust the file path if needed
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

        with open(csv_file_path, mode="r", encoding="utf-8") as csvfile:
            reader = csv.DictReader(csvfile)
            id = 3000 # temp offset
            for row in reader:
                cursor.execute("""
                    INSERT INTO nonprofits 
                    (id, agency_name, alias, location_address, location_city, location_state, location_zip, website, main_phone, vendor_code, location_details)
                    VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                """, (
                    id,
                    row.get("Agency Name"),
                    row.get("Alias"), #filterable 1: boolean hasAttribute
                    row.get("Location Address"), #5
                    row.get("Location City"), #2
                    row.get("Location State"), #3
                    row.get("Location Zip"), #4
                    row.get("Website"),
                    row.get("Main Phone"),
                    row.get("Vendor Code"),
                    row.get("Location 1")
                ))
                id += 1
        connection.commit()
        cursor.close()
        connection.close()
        return {"status": "CSV data imported successfully"}
    except Exception as e:
        return {"error": str(e)}

if __name__ == "__main__":
    result = csv_to_postgresql_nonprofits()
    print(result)
