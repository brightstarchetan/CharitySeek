import json

def add_has_image_field(record):
    """
    Adds a boolean field 'has_image' to the record.
    It is True if 'image_link' exists and is non-null and non-empty, otherwise False.
    """
    image_link = record.get("image_link")
    record["has_image"] = bool(image_link and str(image_link).strip())
    return record

def process_final(input_filename, output_filename):
    """
    Reads the processed JSON file, adds the 'has_image' field to each record,
    and writes the final output JSON.
    """
    with open(input_filename, "r", encoding="utf-8") as infile:
        data = json.load(infile)
    
    final_data = [add_has_image_field(record) for record in data]
    
    with open(output_filename, "w", encoding="utf-8") as outfile:
        json.dump(final_data, outfile, indent=2)
    
    print(f"Processed {len(final_data)} records. Final output written to {output_filename}.")

if __name__ == "__main__":
    input_file = "foodbanks_with_details_processed.json"
    output_file = "foodbanks_with_details_processed_final.json"
    process_final(input_file, output_file)
