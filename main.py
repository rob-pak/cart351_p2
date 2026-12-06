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

@app.route("/insertSubmission", methods = ["POST"])
def insertSubmission():
    # insert a single recording into the db, save it with the server's date
    post_data = request.get_json()
    data = post_data.get("data")
    today = date.today().isoformat()
    recording = {"date": today, "data": data}
    result = mongo.db.submissions.insert_one(recording)
    return "OK", 200

@app.route("/view")
def viewSubmissions():
    return render_template("view.html")

@app.route("/getSubmissions")
def getSubmissions():
    # get all submissions (recordings) from today
    today = date.today().isoformat()
    results = mongo.db.submissions.find({
        "date": today
    });
    return list(results)

@app.route("/getPrompt")
def getPrompt():
    # get today's prompt
    today = date.today().isoformat()
    result = mongo.db.prompts.find_one({
        "date": today
    });
    print(result)
    if result is None:
        return "No prompt for today", 404
    return result

# @app.route('/insertMany')
# def insertMany():
#     data = [
#         {"date": "2026-12-04",
#          "prompt": "Record what winter sounds like."},
#         {"date": "2026-12-05",
#          "prompt": "Record happiness."},
#         {"date": "2026-12-06",
#          "prompt": "Record the sound of morning."},
#         {"date": "2026-12-07",
#          "prompt": "Record boredom."},
#         {"date": "2026-12-08",
#          "prompt": "How does the weather make you feel today?"},
#         {"date": "2026-12-09",
#          "prompt": "Record surprise."},
#         {"date": "2026-12-10",
#          "prompt": "Beatbox your feelings away."},
#         {"date": "2026-12-11",
#          "prompt": "Record the sound of home."},
#         {"date": "2026-12-12",
#          "prompt": "Record relief."},
#         {"date": "2026-12-13",
#          "prompt": "Record something that sounds like a colour."},
#         {"date": "2026-12-14",
#          "prompt": "Record the sound of being tired."},
#         {"date": "2026-12-15",
#          "prompt": "Record a celebration."},
#         {"date": "2026-12-16",
#          "prompt": "Record the sound of waiting."},
#         {"date": "2026-12-17",
#          "prompt": "Record the end of something."},
#     ]
#     try:
#         # insert many works :)
#         result = mongo.db.prompts.insert_many(data)
#         return "OK"
#     except Exception as e:
#         print(e)
#     return "OK"

app.run(debug=True)
