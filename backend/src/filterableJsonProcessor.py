import json
import re
from datetime import datetime

# --- Helper Functions ---

def parse_date(date_str):
    """
    Parses a date string in the format "Tue, Mar 11, 2025" and returns a dictionary with:
      - day_abbr: abbreviated weekday (e.g. Tue)
      - day: integer day (11)
      - month: integer month (3)
      - year: integer year (2025)
      - weekday_num: integer weekday (0=Monday, 6=Sunday)
    """
    try:
        dt = datetime.strptime(date_str, "%a, %b %d, %Y")
        return {
            "day_abbr": dt.strftime("%a"),
            "day": dt.day,
            "month": dt.month,
            "year": dt.year,
            "weekday_num": dt.weekday()
        }
    except Exception as e:
        return {
            "day_abbr": None,
            "day": None,
            "month": None,
            "year": None,
            "weekday_num": None
        }

def parse_hours(hours_str):
    """
    Parses an hours string in the format "8:00am - 10:00am (CT)" and returns a dictionary with:
      - start_hour: integer hour (24-hour format)
      - start_minute: integer minute
      - end_hour: integer hour (24-hour format)
      - end_minute: integer minute
      - timezone: extracted timezone string (e.g. "CT")
      
    If hours_str is empty or cannot be parsed, returns None for all fields.
    """
    pattern = r"(\d{1,2}:\d{2}(?:am|pm))\s*-\s*(\d{1,2}:\d{2}(?:am|pm))(?:\s*\(([^)]+)\))?"
    match = re.search(pattern, hours_str, re.IGNORECASE)
    
    if not match:
        return {
            "start_hour": None,
            "start_minute": None,
            "end_hour": None,
            "end_minute": None,
            "timezone": None
        }
    
    start_str, end_str, tz = match.groups()
    start_dt = datetime.strptime(start_str.lower(), "%I:%M%p")
    end_dt = datetime.strptime(end_str.lower(), "%I:%M%p")
    
    return {
        "start_hour": start_dt.hour,
        "start_minute": start_dt.minute,
        "end_hour": end_dt.hour,
        "end_minute": end_dt.minute,
        "timezone": tz if tz else None
    }

def parse_positions(positions_str):
    """
    Parses the positions field.
    If positions_str contains a number, extracts it as an integer.
    Otherwise, if it indicates 'No spots remaining', returns 0.
    Otherwise, returns None.
    """
    match = re.search(r"(\d+)", positions_str)
    if match:
        return int(match.group(1))
    if "no spots" in positions_str.lower():
        return 0
    return None

def parse_age_limit(age_str):
    """
    Parses the age_limit field.
    Returns a dictionary with:
      - age_category: a label such as "All Ages", "Family Friendly", or "Restricted"
      - min_age: numeric value if applicable, else None.
    """
    if not age_str or age_str.strip() == "":
        return {"age_category": "Not Specified", "min_age": None}
    age_str_lower = age_str.lower()
    if "all ages" in age_str_lower:
        return {"age_category": "All Ages", "min_age": None}
    if "family friendly" in age_str_lower:
        return {"age_category": "Family Friendly", "min_age": None}
    match = re.search(r"(\d+)", age_str)
    if match:
        return {"age_category": "Restricted", "min_age": int(match.group(1))}
    return {"age_category": age_str, "min_age": None}

def compute_duration(hours_info):
    """
    Computes the duration (in minutes) from the parsed hours.
    Returns duration in minutes if possible; otherwise, returns None.
    """
    if (hours_info["start_hour"] is None or hours_info["end_hour"] is None or
        hours_info["start_minute"] is None or hours_info["end_minute"] is None):
        return None
    start_total = hours_info["start_hour"] * 60 + hours_info["start_minute"]
    end_total = hours_info["end_hour"] * 60 + hours_info["end_minute"]
    duration = end_total - start_total
    return duration if duration >= 0 else None

def parse_title(title_str):
    """
    Parses the title to separate the event name and location.
    If the title contains ", @", splits it into event name and location.
    Returns a dictionary with:
      - event_name
      - location
    """
    pattern = r"^(.*),\s*@\s*(.*)$"
    match = re.search(pattern, title_str)
    if match:
        event_name, location = match.groups()
        return {"event_name": event_name.strip(), "location": location.strip()}
    return {"event_name": title_str, "location": None}

def process_record(record):
    """
    Processes a single record from the raw JSON.
    Adds parsed date details, parsed hours details, cleaned positions,
    parsed age limit, computed duration, splits the title into event name and location,
    and processes the optional image field.
    Leaves other fields unchanged.
    """
    new_record = record.copy()
    
    # Process date
    date_info = parse_date(record.get("date", ""))
    new_record["date_parsed"] = date_info
    
    # Process hours
    hours_info = parse_hours(record.get("hours", ""))
    new_record["hours_parsed"] = hours_info
    
    # Compute duration (in minutes) if possible
    new_record["duration_minutes"] = compute_duration(hours_info)
    
    # Process positions (extract number)
    new_record["positions_remaining"] = parse_positions(record.get("positions", ""))
    
    # Process age_limit field
    new_record["age_limit_parsed"] = parse_age_limit(record.get("age_limit", ""))
    
    # Process title into event name and location
    new_record["title_parsed"] = parse_title(record.get("title", ""))
    
    # Process optional image field:
    if "image" in record and record["image"]:
        new_record["has_image"] = True
        new_record["image_link"] = record["image"]
    else:
        new_record["has_image"] = False
        new_record["image_link"] = None

    return new_record

def clean_json(raw_filename, processed_filename):
    """
    Reads the raw JSON file, processes each record, and writes the processed data to a new file.
    """
    with open(raw_filename, "r", encoding="utf-8") as infile:
        data = json.load(infile)
    
    cleaned_data = [process_record(record) for record in data]
    
    with open(processed_filename, "w", encoding="utf-8") as outfile:
        json.dump(cleaned_data, outfile, indent=2)
    
    print(f"Processed {len(cleaned_data)} records. Clean data written to {processed_filename}.")

# --- Main execution ---
if __name__ == "__main__":
    raw_file = "volunteer_opportunities_with_details_raw.json"
    processed_file = "volunteer_opportunities_with_details_processed.json"
    clean_json(raw_file, processed_file)
