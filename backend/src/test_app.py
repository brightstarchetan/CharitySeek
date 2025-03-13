import unittest
import json
from app import app  # Ensure that app.py defines and exposes the Flask app

class TestAppEndpoints(unittest.TestCase):
    def setUp(self):
        # Create a test client using the Flask application configured for testing
        self.client = app.test_client()
        app.testing = True

    def test_testing_endpoint(self):
        response = self.client.get('/testing')
        self.assertEqual(response.status_code, 200)
        # Check that the response is JSON (or a list, depending on your implementation)
        try:
            data = response.get_json()
        except Exception as e:
            data = None
        self.assertIsNotNone(data, "Response should be JSON from /testing")

    def test_everynonprofit_endpoint(self):
        response = self.client.get('/everynonprofit')
        self.assertEqual(response.status_code, 200)
        data = response.get_json()
        self.assertIsNotNone(data, "Response should be JSON from /everynonprofit")

    def test_get_nonprofits_endpoint(self):
        response = self.client.get('/api/nonprofits')
        self.assertEqual(response.status_code, 200)
        data = response.get_json()
        self.assertIsNotNone(data, "Response should be JSON from /api/nonprofits")

    def test_get_nonprofits_with_id(self):
        # You may need to adjust the ID (here we use 1) depending on your data.
        response = self.client.get('/api/nonprofits/1')
        self.assertEqual(response.status_code, 200)
        data = response.get_json()
        self.assertIsNotNone(data, "Response should be JSON from /api/nonprofits/<id>")

    def test_get_foodbank_endpoint(self):
        response = self.client.get('/api/foodbank')
        self.assertEqual(response.status_code, 200)
        data = response.get_json()
        self.assertIsNotNone(data, "Response should be JSON from /api/foodbank")

    def test_get_foodbank_with_id(self):
        # Using 2000 as an example primary key offset for foodbank entries
        response = self.client.get('/api/foodbank/2000')
        self.assertEqual(response.status_code, 200)
        data = response.get_json()
        self.assertIsNotNone(data, "Response should be JSON from /api/foodbank/<id>")

    def test_get_volunteer_endpoint(self):
        response = self.client.get('/api/volunteer')
        self.assertEqual(response.status_code, 200)
        data = response.get_json()
        self.assertIsNotNone(data, "Response should be JSON from /api/volunteer")

    def test_get_volunteer_with_id(self):
        # Using 1000 as an example primary key offset for volunteer entries
        response = self.client.get('/api/volunteer/1000')
        self.assertEqual(response.status_code, 200)
        data = response.get_json()
        self.assertIsNotNone(data, "Response should be JSON from /api/volunteer/<id>")

    # Extra tests to reach 10 tests:
    def test_nonprofits_data_format(self):
        response = self.client.get('/api/nonprofits')
        data = response.get_json()
        # For example, check that the JSON is a dictionary with a key "nonprofits:" (as defined in your code)
        self.assertIn("nonprofits:", data, "Response JSON should contain the key 'nonprofits:'")

    def test_foodbank_data_format(self):
        response = self.client.get('/api/foodbank')
        data = response.get_json()
        # Check that the response JSON contains a key "foodbank:" (as defined in your code)
        self.assertIn("foodbank:", data, "Response JSON should contain the key 'foodbank:'")

if __name__ == '__main__':
    unittest.main()
