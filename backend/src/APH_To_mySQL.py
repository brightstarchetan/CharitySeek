import mysql.connector
from mysql.connector import Error

db_config = {
    'host': 'localhost',
    'database': 'temp_name',
    'user': 'temp',
    'password': 'temp',
}

def csv_to_mySQL():
    