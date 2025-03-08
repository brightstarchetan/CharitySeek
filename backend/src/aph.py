import mysql.connector
from mysql.connector import Error

db_config = {
    'host': 'localhost',
    'database': 'temp_name',
    'user': 'temp',
    'password': 'temp',
}

class wrapper:
    def csv_to_mySQL():
        try: 
            connection = mysql.connector.connect(**db_config)
            if connection.isConnected():
                cursor = connection.cursor()
                with open('APH.csv', mode='r') as file:
                    csv_reader = csv.DictReader(file)
                    insert_new = """
                        INSERT INTO aph (
                            Agency_Name,
                            Alias,
                            Location_Address,
                            Location_City,
                            Location_State,
                            Location_Zip,
                            Website,
                            Main_Phone,
                            Vendor_Code,
                        ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                        """
                    for row in csv_reader:
                        full_address = ", ".join(part for part in [
                            row.get('Location_Address', ''),
                            row.get('Location_State', ''),
                            row.get('Location_Zip', '')
                        ] if part)
                        cursor.execute(insert_new, row['Agency_Name'], row['Alias'], full_address, row['Website'], row['Main_Phone'])
        except Exception as e: 
            print("Error!")
        finally:
            if(connection and connection.is_connected()):
                cursor.close()
                connection.close()
                print("Closed connection")

if __name__ == "__main__":
    csv_to_mySQL()







    