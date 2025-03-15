import json
import requests
import time
import urllib.parse
from tqdm import tqdm  # progress bar library

# Define the base URL for the geocoding service (Nominatim)
NOMINATIM_URL = "https://nominatim.openstreetmap.org/search"
# Use Yandex Static Maps service URL (free for low-volume use)
YANDEX_STATIC_MAP_URL = "https://static-maps.yandex.ru/1.x/"

# Define headers for the requests to be polite to the free service.
HEADERS = {"User-Agent": "FoodBankMapImageProcessor/1.0 (your-email@example.com)"}

def build_address(record):
    """Combine street, city, state, and zip into one address string."""
    components = [
        record.get("street", "").strip().rstrip(","),
        record.get("city", "").strip(),
        record.get("state", "").strip(),
        record.get("zip", "").strip()
    ]
    address = ", ".join([c for c in components if c])
    return address

def geocode_address(address):
    """
    Use Nominatim API to get latitude and longitude for an address.
    Returns a tuple (lat, lon) as strings if successful, otherwise (None, None).
    """
    params = {
        "q": address,
        "format": "json",
        "limit": 1
    }
    try:
        response = requests.get(NOMINATIM_URL, params=params, headers=HEADERS)
        response.raise_for_status()
        data = response.json()
        if data:
            lat = data[0].get("lat")
            lon = data[0].get("lon")
            return lat, lon
    except Exception as e:
        print(f"Error geocoding address '{address}': {e}")
    return None, None

def generate_static_map_link(lat, lon, zoom=12, size="400,300"):
    """
    Generate a static map URL using Yandex Static Maps.
    Yandex expects center coordinates as "lon,lat" and markers are added via the "pt" parameter.
    This version uses zoom=12 for a more zoomed-out view and sets language to English.
    Example URL:
      https://static-maps.yandex.ru/1.x/?ll=-97.733082,30.301470&size=400,300&z=12&l=map&lang=en_US&pt=-97.733082,30.301470,pm2rdm
    """
    params = {
        "ll": f"{lon},{lat}",
        "size": size,
        "z": zoom,
        "l": "map",
        "lang": "en_US",
        "pt": f"{lon},{lat},pm2rdm"
    }
    query = urllib.parse.urlencode(params)
    return f"{YANDEX_STATIC_MAP_URL}?{query}"

def process_record(record):
    """
    Processes a single record by copying all existing fields and adding an 'image_link'
    field based on the geocoded address.
    """
    new_record = record.copy()  # preserve all existing fields
    address = build_address(record)
    lat, lon = geocode_address(address)
    
    # To be polite with the API, add a short sleep between requests.
    time.sleep(1)
    
    if lat and lon:
        image_link = generate_static_map_link(lat, lon)
    else:
        image_link = None
    
    new_record["image_link"] = image_link
    return new_record

def process_foodbanks(raw_filename, processed_filename):
    """
    Reads the raw JSON file, processes only the first five records (adding image_link),
    and writes the new file with a progress bar.
    """
    with open(raw_filename, "r", encoding="utf-8") as infile:
        data = json.load(infile)
    
    # Process only the first 5 records
    sample_data = data[:5]
    
    processed_data = []
    for record in tqdm(sample_data, desc="Processing records", unit="record"):
        processed_data.append(process_record(record))
    
    with open(processed_filename, "w", encoding="utf-8") as outfile:
        json.dump(processed_data, outfile, indent=2)
    
    print(f"\nProcessed {len(processed_data)} records. Output written to {processed_filename}.")

if __name__ == "__main__":
    raw_file = "foodbanks_with_details.json"
    processed_file = "foodbanks_with_details_processed_test.json"
    process_foodbanks(raw_file, processed_file)
