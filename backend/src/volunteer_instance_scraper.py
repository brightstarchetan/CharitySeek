import json
import time
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

def scrape_detail_page(driver, url):
    # Load the detail page for an event
    driver.get(url)
    wait = WebDriverWait(driver, 30)
    
    # Wait until one of the detail containers is present
    wait.until(EC.presence_of_element_located((By.CSS_SELECTOR, "div.table-line.detail-view-container")))
    
    positions = ""
    age_limit = ""
    causes = []
    
    # Find all detail containers (each row of details)
    containers = driver.find_elements(By.CSS_SELECTOR, "div.table-line.detail-view-container")
    for container in containers:
        try:
            title_elem = container.find_element(By.CSS_SELECTOR, "div.detail-view-title")
            content_elem = container.find_element(By.CSS_SELECTOR, "div.detail-view-content")
            title_text = title_elem.text.strip()
            if title_text == "Positions":
                positions = content_elem.text.strip()
            elif title_text == "Age Limit":
                age_limit = content_elem.text.strip()
            elif title_text == "Causes":
                # For causes, get the text from all <a> tags inside the content element
                cause_links = content_elem.find_elements(By.TAG_NAME, "a")
                causes = [link.text.strip() for link in cause_links]
        except Exception as e:
            print(f"Error processing a container on {url}: {e}")
    return {
        "positions": positions,
        "age_limit": age_limit,
        "causes": causes
    }

def main():
    # Load the JSON file with event links and basic info
    with open("volunteer_opportunities.json", "r", encoding="utf-8") as f:
        events = json.load(f)
    
    # Set up Chrome without headless mode so you can see the browser
    driver = webdriver.Chrome()
    driver.maximize_window()
    
    updated_events = []
    
    for event in events:
        url = event["link"]
        print(f"Scraping details from {url}...")
        try:
            detail_data = scrape_detail_page(driver, url)
            # Update the event record with the additional detail fields
            event.update(detail_data)
        except Exception as e:
            print(f"Error scraping {url}: {e}")
        updated_events.append(event)
        # Optional pause between requests
        time.sleep(1)
    
    driver.quit()
    
    # Save the updated data to a new JSON file
    with open("volunteer_opportunities_with_details.json", "w", encoding="utf-8") as f:
        json.dump(updated_events, f, indent=2, ensure_ascii=False)
    
    print(f"Scraped details for {len(updated_events)} events.")

if __name__ == "__main__":
    main()
