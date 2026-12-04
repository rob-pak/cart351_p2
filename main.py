from datetime import date
from flask import Flask, render_template, request
from flask_pymongo import PyMongo
import os
from dotenv import load_dotenv
import certifi


load_dotenv()
db_user = os.getenv('MONGODB_USERNAME')
db_pass = os.getenv('MONGODB_PASSWORD')
db_name = os.getenv("DATABASE_NAME")
print(db_name)

uri = os.getenv("MONGODB_URI")
uri = uri + f"/{db_name}?retryWrites=true&w=majority"
print(uri)

app = Flask(__name__)
app.config["MONGO_URI"] = uri

mongo = PyMongo(app, tlsCAFile=certifi.where())

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/insertRecording", methods = ["POST"])
def insertRecording():
    post_data = request.get_json()
    today = date.today().isoformat()
    return "OK", 200

@app.route("/view", methods=["GET"])
def viewRecordings():
    return render_template("view.html")

app.run(debug=True)
