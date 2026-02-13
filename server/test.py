import requests
from faker import Faker
import random

fake = Faker()
categories_list = ["Technology", "Health", "Travel", "Finance", "Food", "Education", "Lifestyle", "Science", "Sports", "Art"]
urll = "http://127.0.0.1:8000/api/login/"  # check your API docs
data = {
    "username": "majdi",
    "password": "Majdi@316"
}

responses = requests.post(urll, json=data)
tokens = responses.json()
access_token = tokens["access"]
articles = []
for _ in range(25):
    article = {
        "title": fake.sentence(nb_words=5),
        "content": fake.paragraph(nb_sentences=4),
        "author_name": fake.name(),
        "categories": random.sample(categories_list, k=random.randint(1, 3))
    }
    articles.append(article)

url = "http://127.0.0.1:8000/api/article/create/"  # your API endpoint
headers = {
    "Authorization": f"Bearer {access_token}",
    "Content-Type": "application/json"
}

for article in articles:
    response = requests.post(url, json=article, headers=headers)
    if response.status_code in [200, 201]:
        print(f"Posted: {article['title']}")
    else:
        print(f"Failed: {article['title']} | Status: {response.status_code}")
        print(response.text)

user1 = {
    "username":"test3",
    "email":"test3@gmail.com",
    "password":"Majdi@316",
}

user2 = {
    "username":"test4",
    "email":"test4@gmail.com",
    "password":"Majdi@316",
}

def post_new_user(user):
    response = requests.post("http://127.0.0.1:8000/api/register/",json=user)
    print("response from add a new user" + str(response.status_code))

post_new_user(user1)
post_new_user(user2)