import json
from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.support.wait import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time  # For delays during pagination

# Load existing scraped data
with open("foodbanks_with_details.json", "r", encoding="utf-8") as f:
    all_data = json.load(f)

# Selenium setup
url = "https://www.centraltexasfoodbank.org/food-assistance/get-food-now"

options = Options()
options.add_argument("--headless")
driver = webdriver.Chrome(options=options)

try:
    driver.get(url)

    # Wait for sidebar items to load
    wait = WebDriverWait(driver, 15)
    wait.until(EC.presence_of_element_located((By.CSS_SELECTOR, "ul.sidebar--list li.sidebar-item")))

    page_count = 1
    while True:
        print(f"Scraping page {page_count}...")

        # Locate all sidebar items on the current page
        sidebar_items = driver.find_elements(By.CSS_SELECTOR, "ul.sidebar--list li.sidebar-item")

        for record in all_data:
            for item in sidebar_items:
                try:
                    title = item.find_element(By.CSS_SELECTOR, "h2.sidebar-item__title").text.strip()
                except:
                    continue  # Skip if title not found

                # Match title from JSON data with scraped item
                if title == record['title']:
                    try:
                        amenities_element = item.find_element(By.CSS_SELECTOR, "div.sidebar-item__amenity")
                        record['amenities'] = amenities_element.text.strip()
                    except:
                        record['amenities'] = "No amenities listed"

        # Pagination Logic — Check if there's a NEXT button
        next_buttons = driver.find_elements(
            By.XPATH,
            "//div[@class='paginator__control ' and normalize-space(text())='NEXT']"
        )
        if not next_buttons:
            break  # Exit loop if no NEXT button found

        # Click NEXT and wait for the next set of items to load
        next_btn = next_buttons[0]
        if "paginator__control--disabled" in next_btn.get_attribute("class"):
            break  # Reached the last page

        next_btn.click()
        page_count += 1
        time.sleep(2)  # Short delay to ensure page stability

    # Save updated JSON
    with open("foodbanks_with_details.json", "w", encoding="utf-8") as f:
        json.dump(all_data, f, indent=2)

    print(f"Data successfully updated with 'Amenities' attribute! Scraped {page_count} pages.")

finally:
    driver.quit()
