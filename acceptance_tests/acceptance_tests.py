import unittest
import time
from selenium import webdriver
from selenium.webdriver.common.by import By

class AcceptanceTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        # Setup Chrome WebDriver (make sure ChromeDriver is in your PATH)
        options = webdriver.ChromeOptions()
        options.add_argument("--headless")  # remove if you want to see the browser window
        cls.driver = webdriver.Chrome(options=options)
        cls.driver.implicitly_wait(10)
        # Update base_url to your running site (e.g., "http://localhost:3000")
        cls.base_url = "https://charityseek.me"

    @classmethod
    def tearDownClass(cls):
        cls.driver.quit()

    def test_1_navbar_brand_visible(self):
        self.driver.get(self.base_url)
        brand = self.driver.find_element(By.LINK_TEXT, "CharitySeek")
        self.assertTrue(brand.is_displayed(), "Navbar brand 'CharitySeek' should be visible.")

    def test_2_dropdown_appears_on_click(self):
        self.driver.get(self.base_url)
        menu_button = self.driver.find_element(By.CSS_SELECTOR, "button.btn.btn-dark")
        menu_button.click()
        dropdown = self.driver.find_element(By.CSS_SELECTOR, ".dropdown-menu")
        self.assertTrue(dropdown.is_displayed(), "Dropdown menu should be displayed after clicking the menu button.")

    def test_3_home_link_navigation(self):
        self.driver.get(self.base_url)
        menu_button = self.driver.find_element(By.CSS_SELECTOR, "button.btn.btn-dark")
        menu_button.click()
        home_link = self.driver.find_element(By.LINK_TEXT, "Home")
        home_link.click()
        time.sleep(1)
        # Check for an element or URL that confirms home page; adjust as needed.
        self.assertIn("charityseek.me", self.driver.current_url, "Should be on the home page.")

    def test_4_nonprofits_link_navigation(self):
        self.driver.get(self.base_url)
        menu_button = self.driver.find_element(By.CSS_SELECTOR, "button.btn.btn-dark")
        menu_button.click()
        nonprofits_link = self.driver.find_element(By.LINK_TEXT, "Nonprofits")
        nonprofits_link.click()
        time.sleep(1)
        self.assertIn("/nonprofit", self.driver.current_url, "URL should contain '/nonprofit' after clicking Nonprofits.")

    def test_5_volunteer_link_navigation(self):
        self.driver.get(self.base_url)
        menu_button = self.driver.find_element(By.CSS_SELECTOR, "button.btn.btn-dark")
        menu_button.click()
        volunteer_link = self.driver.find_element(By.LINK_TEXT, "Volunteer Opportunities")
        volunteer_link.click()
        time.sleep(1)
        self.assertIn("/volunteer", self.driver.current_url, "URL should contain '/volunteer' after clicking Volunteer Opportunities.")

    def test_6_foodbank_link_navigation(self):
        self.driver.get(self.base_url)
        menu_button = self.driver.find_element(By.CSS_SELECTOR, "button.btn.btn-dark")
        menu_button.click()
        foodbank_link = self.driver.find_element(By.LINK_TEXT, "Food Banks")
        foodbank_link.click()
        time.sleep(1)
        self.assertIn("/foodbank", self.driver.current_url, "URL should contain '/foodbank' after clicking Food Banks Groups.")

    def test_7_about_link_navigation(self):
        self.driver.get(self.base_url)
        menu_button = self.driver.find_element(By.CSS_SELECTOR, "button.btn.btn-dark")
        menu_button.click()
        about_link = self.driver.find_element(By.LINK_TEXT, "About")
        about_link.click()
        time.sleep(1)
        self.assertIn("/about", self.driver.current_url, "URL should contain '/about' after clicking About.")

    def test_8_dropdown_closes_on_click_outside(self):
        self.driver.get(self.base_url)
        menu_button = self.driver.find_element(By.CSS_SELECTOR, "button.btn.btn-dark")
        menu_button.click()
        # Click outside the dropdown (e.g., on the body)
        self.driver.find_element(By.TAG_NAME, "body").click()
        time.sleep(1)
        dropdowns = self.driver.find_elements(By.CSS_SELECTOR, ".dropdown-menu")
        # If a dropdown exists, it should not be displayed
        if dropdowns:
            self.assertFalse(dropdowns[0].is_displayed(), "Dropdown should close when clicking outside.")

    def test_9_dropdown_not_visible_without_click(self):
        self.driver.get(self.base_url)
        dropdowns = self.driver.find_elements(By.CSS_SELECTOR, ".dropdown-menu")
        if dropdowns:
            self.assertFalse(dropdowns[0].is_displayed(), "Dropdown should not be visible without clicking the menu button.")

    def test_10_dropdown_closes_after_link_click(self):
        self.driver.get(self.base_url)
        menu_button = self.driver.find_element(By.CSS_SELECTOR, "button.btn.btn-dark")
        menu_button.click()
        home_link = self.driver.find_element(By.LINK_TEXT, "Home")
        home_link.click()
        time.sleep(1)
        dropdowns = self.driver.find_elements(By.CSS_SELECTOR, ".dropdown-menu")
        if dropdowns:
            self.assertFalse(dropdowns[0].is_displayed(), "Dropdown should close after a link is clicked.")

if __name__ == "__main__":
    unittest.main()
