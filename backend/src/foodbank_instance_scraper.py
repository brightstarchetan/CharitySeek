import json
import time
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

def scrape_detail_page(driver, url):
    # Load the detail page
    driver.get(url)
    wait = WebDriverWait(driver, 30)
    
    # Wait until at least one <p> tag is present (adjust if you need a more specific locator)
    wait.until(EC.presence_of_element_located((By.TAG_NAME, "p")))
    
    # Grab all <p> elements and combine their text into one string
    p_elems = driver.find_elements(By.TAG_NAME, "p")
    p_text = " ".join([elem.text.strip() for elem in p_elems if elem.text.strip()])
    
    # Return a dictionary with the info you want to add
    # (Adjust the key name to whatever makes sense in your final JSON.)
    return {
        "description": p_text
    }

def main():
    # Load the JSON file with event links
    with open("food_banks.json", "r", encoding="utf-8") as f:
        events = json.load(f)
    
    # Set up the browser
    driver = webdriver.Chrome()
    driver.maximize_window()
    
    updated_events = []
    
    for event in events:
        url = event["link"]
        print(f"Scraping details from {url}...")
        try:
            detail_data = scrape_detail_page(driver, url)
            # Update the event record with the new 'description' field
            event.update(detail_data)
        except Exception as e:
            print(f"Error scraping {url}: {e}")
        updated_events.append(event)
        
        # Optional pause between requests
        time.sleep(1)
    
    driver.quit()
    
    # Save the updated data
    with open("foodbanks_with_details.json", "w", encoding="utf-8") as f:
        json.dump(updated_events, f, indent=2, ensure_ascii=False)
    
    print(f"Scraped details for {len(updated_events)} events.")

if __name__ == "__main__":
    main()
