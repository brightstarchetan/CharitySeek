import json
import re

# Function to split the "city_state" field into city, state, and zip code.
def clean_distance(distance):
    cleaned_distance = re.sub(r'[^0-9.]', '', distance)  # Remove non-numeric characters except decimal
    return float(cleaned_distance) if cleaned_distance else None


# Load the original JSON file.
with open("foodbanks_with_details.json", "r") as f:
    data = json.load(f)

cleaned_data = []
for entry in data:
    # Clean the distance field
    distance_value = entry.get("distance_from_ut", "")
    entry["distance_from_ut"] = clean_distance(distance_value)
    cleaned_data.append(entry)

# Rewrite the JSON file with the cleaned data.
with open("foodbanks_with_details.json", "w") as f:
    json.dump(cleaned_data, f, indent=4)

print("File 'food_banks.json' has been updated with cleaned data.")
