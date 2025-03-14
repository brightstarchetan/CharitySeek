import json
import time
import re

from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.support.wait import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

def scrape_images_for_events(driver, page_url):
    """
    Scrapes only the image information from the listing page.
    Returns a list of dicts with 'link' and 'image' keys.
    """
    driver.get(page_url)
    
    wait = WebDriverWait(driver, 30)
    wait.until(EC.presence_of_element_located(
        (By.CSS_SELECTOR, "div#event-list.list-view div.items"))
    )
    
    # Locate all anchor elements in the list
    link_elems = driver.find_elements(By.CSS_SELECTOR, "div#event-list.list-view div.items a.item-link.event-list-mobile")
    
    events_on_page = []
    for link in link_elems:
        detail_url = link.get_attribute("href")

        # Attempt to get the background image style
        # (Adjust the CSS selector if your structure is different)
        try:
            image_style = link.find_element(By.CSS_SELECTOR, ".thumbnail-img").get_attribute("style")
            # Parse out the actual URL from the style string, e.g. 'background-image: url(...)'
            match = re.search(r'url\(([^)]+)\)', image_style)
            if match:
                image_url = match.group(1).strip('"').strip("'")
            else:
                image_url = None
        except:
            image_url = None
        
        events_on_page.append({
            "link": detail_url,
            "image": image_url
        })
    
    return events_on_page

def main():
    # Load existing JSON data
    with open("volunteer_opportunities_with_details_processed.json", "r", encoding="utf-8") as f:
        existing_data = json.load(f)
    
    # Create a quick lookup from link -> current record
    # so we can merge new "image" data by matching on link
    existing_data_by_link = { item["link"]: item for item in existing_data }
    
    base_url = "https://www.givepulse.com/city/austin"
    total_pages = 10  # or however many pages you need to re-scrape

    options = Options()
    # options.add_argument("--headless")  # if you want to run headless
    driver = webdriver.Chrome(options=options)
    
    try:
        for page in range(1, total_pages + 1):
            # For page 1, we use the base URL; for others, append ?Event_page=page
            if page == 1:
                url = base_url
            else:
                url = f"{base_url}?Event_page={page}"
            
            new_images = scrape_images_for_events(driver, url)
            
            # Merge newly found "image" URL with our existing_data
            for record in new_images:
                link = record["link"]
                image_url = record["image"]
                
                if link in existing_data_by_link and image_url is not None:
                    existing_data_by_link[link]["image"] = image_url
            
            time.sleep(2)  # optional delay
    finally:
        driver.quit()

    # Convert dictionary back to a list
    updated_data = list(existing_data_by_link.values())

    # Write the updated JSON with new "image" fields
    with open("volunteer_opportunities_with_details_processed.json", "w", encoding="utf-8") as f:
        json.dump(updated_data, f, indent=2, ensure_ascii=False)
    
    print("Done. Updated volunteer_opportunities_with_details_processed.json with any new 'image' URLs.")

if __name__ == "__main__":
    main()
