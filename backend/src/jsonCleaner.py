import json

# Function to split the "city_state" field into city, state, and zip code.
def split_city_state(city_state):
    # Expected format: "City, ST ZIP"
    parts = city_state.split(',')
    if len(parts) == 2:
        city = parts[0].strip()
        state_zip = parts[1].strip()
        state_zip_parts = state_zip.split()
        if len(state_zip_parts) == 2:
            state, zip_code = state_zip_parts
        else:
            state = state_zip_parts[0]
            zip_code = ""
    else:
        city = city_state.strip()
        state = ""
        zip_code = ""
    return city, state, zip_code

# Load the original JSON file.
with open("food_bank_unclean.json", "r") as f:
    data = json.load(f)

cleaned_data = []
for entry in data:
    # Remove the original city_state field and get its value.
    city_state_value = entry.pop("city_state", "")
    city, state, zip_code = split_city_state(city_state_value)
    # Add the new fields.
    entry["city"] = city
    entry["state"] = state
    entry["zip"] = zip_code
    cleaned_data.append(entry)

# Rewrite the JSON file with the cleaned data.
with open("food_banks.json", "w") as f:
    json.dump(cleaned_data, f, indent=4)

print("File 'food_banks.json' has been updated with cleaned data.")
