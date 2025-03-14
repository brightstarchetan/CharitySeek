from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.support.wait import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time
import json

url = "https://www.centraltexasfoodbank.org/food-assistance/get-food-now"

options = Options()
options.add_argument("--headless")
driver = webdriver.Chrome(options=options)

try:
    driver.get(url)

    # Wait for the first list to appear
    wait = WebDriverWait(driver, 15)
    wait.until(EC.presence_of_element_located((By.CSS_SELECTOR, "ul.sidebar--list li.sidebar-item")))

    all_data = []
    page_count = 1

    while True:
        print(f"Scraping page {page_count}...")

        # Grab all sidebar items
        sidebar_items = driver.find_elements(By.CSS_SELECTOR, "ul.sidebar--list li.sidebar-item")

        # Extract the data you need from each item
        for item in sidebar_items:
            try:
                title = item.find_element(By.CSS_SELECTOR, "h2.sidebar-item__title").text.strip()
            except:
                title = ""

            #extract link
            try:
                link = item.find_element(
                    By.CSS_SELECTOR, 
                    "h2.sidebar-item__title a.sidebar-item__title-link"
                ).get_attribute("href")
            except:
                link = ""

            try:
                distance = item.find_element(By.CSS_SELECTOR, "div.sidebar-item__distance").text.strip()
            except:
                distance = ""

            try:
                street = item.find_element(By.CSS_SELECTOR, "h5.sidebar-item__address-street").text.strip()
            except:
                street = ""

            try:
                city_state = item.find_element(By.CSS_SELECTOR, "h5.sidebar-item__address-city-state").text.strip()
            except:
                city_state = ""

            record = {
                "title": title,
                "link": link,
                "distance": distance,
                "street": street,
                "city_state": city_state,
                "page": page_count
            }
            all_data.append(record)

        # Look for the NEXT button
        time.sleep(1)  # brief pause just to ensure the DOM is stable
        next_buttons = driver.find_elements(
            By.XPATH,
            "//div[@class='paginator__control ' and normalize-space(text())='NEXT']"
        )
        if not next_buttons:
            # No NEXT button found, so we're done
            break

        next_btn = next_buttons[0]
        # If there's a special “disabled” class, check for that
        if "paginator__control--disabled" in next_btn.get_attribute("class"):
            break

        # Otherwise, click NEXT to go to the next “page”
        next_btn.click()
        page_count += 1

        # Wait for new items to load
        wait.until(EC.presence_of_element_located(
            (By.CSS_SELECTOR, "ul.sidebar--list li.sidebar-item"))
        )
        time.sleep(1)

    print(f"Scraped {len(all_data)} items total, across {page_count} pages.")

    # Write all data to JSON
    with open("food_bank_unclean.json", "w", encoding="utf-8") as f:
        json.dump(all_data, f, indent=2)

finally:
    driver.quit()
