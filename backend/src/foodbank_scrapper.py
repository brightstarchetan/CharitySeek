from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
import time
import json

url = "https://www.centraltexasfoodbank.org/food-assistance/get-food-now"

# 1. Configure Chrome to run headless
chrome_options = Options()
chrome_options.add_argument("--headless")
chrome_options.add_argument("--no-sandbox")
chrome_options.add_argument("--disable-dev-shm-usage")

# 2. Initialize the driver
driver = webdriver.Chrome(options=chrome_options)

try:
    # 3. Go to the main page
    driver.get(url)
    
    # 4. Wait a bit for JavaScript to finish
    time.sleep(3)  # Adjust if needed

    # 5. Now look for elements that link to individual agency “location/...” pages
    #    In Selenium 4, we can do:
    links = driver.find_elements(By.XPATH, "//a[contains(@href, '/location/')]")

    # 6. Gather unique links
    charity_links = []
    for link_elem in links:
        href = link_elem.get_attribute("href")
        if href not in charity_links:
            charity_links.append(href)

    print("Found {} charity links on the main page:".format(len(charity_links)))
    for link in charity_links:
        print(link)

    # 7. (Optional) Visit each page & scrape details
    scraped_data = []
    for idx, link in enumerate(charity_links, start=1):
        print(f"Scraping {idx}/{len(charity_links)}: {link}")
        driver.get(link)
        time.sleep(2)  # wait for the page’s JS to load

        # Extract data from the fully rendered detail page
        # e.g., h1 for name
        try:
            name_elem = driver.find_element(By.TAG_NAME, "h1")
            name = name_elem.text.strip()
        except:
            name = "N/A"

        # Address in the <p> with class 'address' or etc.
        try:
            address_elem = driver.find_element(By.CSS_SELECTOR, "p.address")
            address = address_elem.text.strip()
        except:
            address = "N/A"

        # Phone from a <a href="tel:...">
        try:
            phone_elem = driver.find_element(By.XPATH, "//a[starts-with(@href, 'tel:')]")
            phone = phone_elem.text.strip()
        except:
            phone = "N/A"

        # Website from the div.field-name-field-website
        try:
            website_div = driver.find_element(By.CSS_SELECTOR, "div.field-name-field-website a")
            website = website_div.get_attribute("href")
        except:
            website = "N/A"

        # Hours from div.field-name-field-hours-text
        try:
            hours_div = driver.find_element(By.CSS_SELECTOR, "div.field-name-field-hours-text")
            hours = hours_div.text.strip()
        except:
            hours = "N/A"

        record = {
            "name": name,
            "address": address,
            "phone": phone,
            "website": website,
            "hours": hours,
            "url": link
        }
        scraped_data.append(record)

    # 8. Write data to JSON
    with open("food_banks.json", "w", encoding="utf-8") as f:
        json.dump(scraped_data, f, indent=2)

finally:
    driver.quit()
