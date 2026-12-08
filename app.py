from flask import Flask, jsonify, request, render_template
from jobfeed.feed import load, search
app = Flask(__name__)
@app.route("/")
def home():
    return render_template("index.html")
@app.route("/jobs", methods=["GET"])
def get_jobs():
    jobs = load("data/jobs.json")

    city = request.args.get("city")
    q = request.args.get("q")

    results = search(
        jobs,
        city=city,
        role_contains=q
    )

    return jsonify(results)
if __name__ == "__main__":
    app.run(debug=False)