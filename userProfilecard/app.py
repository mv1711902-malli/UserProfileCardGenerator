
from flask import Flask, render_template, request, jsonify
from urllib.parse import urlparse

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/generate-profile", methods=["POST"])
def generate_profile():

    # Receive data from frontend
    data = request.get_json()

    if not data:
        return jsonify({"error": "No data received"}), 400

    name = data.get("name", "").strip()
    bio = data.get("bio", "").strip()
    image_url = data.get("image_url", "").strip()

    # Validate inputs
    if not name or not bio or not image_url:
        return jsonify({
            "error": "Please fill in all fields"
        }), 400

    # Validate image URL
    parsed_url = urlparse(image_url)

    if parsed_url.scheme not in ["http", "https"] or not parsed_url.netloc:
        return jsonify({
            "error": "Please enter a valid image URL"
        }), 400

    # Create profile card data
    profile = {
        "name": name,
        "bio": bio,
        "image_url": image_url
    }

    # Return response to frontend
    return jsonify({
        "message": "Profile created successfully!",
        "profile": profile
    })


if __name__ == "__main__":
    app.run(debug=True)
