import mysql.connector
from mysql.connector import Error
import csv

db_config = {
    'host': 'localhost',
    'database': 'temp_name',
    'user': 'temp',
    'password': 'temp',
}

def csv_to_mySQL_nonProfits():
    """
    Read data from a CSV file and insert each row into the 'nonprofits' MySQL table.
    The CSV file should have the following columns:
    Agency Name, Alias, Location Address, Location City, Location State, Location Zip,
    Website, Main Phone, Vendor Code, Location 1
    """
    csv_file_path = "nonprofits.csv"  # Adjust the file path if needed
    try:
        with open(csv_file_path, mode="r", encoding="utf-8") as csvfile:
            reader = csv.DictReader(csvfile)
            cur = mysql.connection.cursor()  # Assuming `mysql` is already defined
            for row in reader:
                cur.execute("""
                    INSERT INTO nonprofits 
                    (agency_name, alias, location_address, location_city, location_state, location_zip, website, main_phone, vendor_code, location_details)
                    VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                """, (
                    row.get("Agency Name"),
                    row.get("Alias"),
                    row.get("Location Address"),
                    row.get("Location City"),
                    row.get("Location State"),
                    row.get("Location Zip"),
                    row.get("Website"),
                    row.get("Main Phone"),
                    row.get("Vendor Code"),
                    row.get("Location 1")
                ))
            mysql.connection.commit()
            cur.close()
        return {"status": "CSV data imported successfully"}
    except Exception as e:
        return {"error": str(e)}
