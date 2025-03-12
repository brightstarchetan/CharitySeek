from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.support.wait import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import json
import time

def scrape_list_page_with_selenium(driver, page_url):
    driver.get(page_url)
    
    # Increase wait time to 30 seconds for slower-loading pages
    wait = WebDriverWait(driver, 30)
    try:
        wait.until(
            EC.presence_of_element_located((By.CSS_SELECTOR, "div#event-list.list-view div.items"))
        )
    except Exception as e:
        # Take a screenshot for debugging
        driver.save_screenshot("error_screenshot.png")
        print("Error encountered:", e)
        raise e

    # Continue with scraping as before...
    link_elems = driver.find_elements(By.CSS_SELECTOR, "div#event-list.list-view div.items a.item-link.event-list-mobile")
    
    events_on_page = []
    for link in link_elems:
        detail_url = link.get_attribute("href")
        title = link.get_attribute("title")
        try:
            date_text = link.find_element(By.CSS_SELECTOR, ".dates .datedk").text.strip()
        except:
            date_text = ""
        try:
            hours_text = link.find_element(By.CSS_SELECTOR, ".dates .date").text.strip()
        except:
            hours_text = ""
        
        events_on_page.append({
            "link": detail_url,
            "title": title,
            "date": date_text,
            "hours": hours_text
        })
    
    return events_on_page


def main():
    base_url = "https://www.givepulse.com/city/austin"
    
    # Set up headless Chrome
    options = Options()
    #options.add_argument("--headless")
    driver = webdriver.Chrome(options=options)
    
    all_events = []
    total_pages = 10  # for example, if you know there are 5 pages

    try:
        for page in range(1, total_pages + 1):
            # For page 1, use the base URL; for others, append the query parameter.
            if page == 1:
                url = base_url
            else:
                url = f"{base_url}?Event_page={page}"
            
            events_this_page = scrape_list_page_with_selenium(driver, url)
            all_events.extend(events_this_page)
            
            # Optionally, add a delay between requests if needed
            time.sleep(2)
            
    finally:
        driver.quit()
    
    with open("volunteer_opportunities.json", "w", encoding="utf-8") as f:
        json.dump(all_events, f, indent=2, ensure_ascii=False)
    
    print(f"Scraped {len(all_events)} opportunities and saved to volunteer_opportunities.json")


if __name__ == "__main__":
    main()
