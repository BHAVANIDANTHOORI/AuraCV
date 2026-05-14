import os
from flask import Flask, render_template, request, jsonify, session, redirect, url_for
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = Flask(__name__)
app.secret_key = os.getenv("SECRET_KEY", "dev_secret_key")

# Placeholder for Supabase client
# from services.supabase_client import supabase

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/login")
def login():
    return render_template("login.html")

@app.route("/dashboard")
def dashboard():
    return render_template("dashboard.html")

@app.route("/builder")
def builder():
    return render_template("builder.html")

@app.route("/analyzer")
def analyzer():
    return render_template("analyzer.html")

@app.route("/cover_letter")
def cover_letter():
    return render_template("cover_letter.html")

@app.route("/settings")
def settings():
    return render_template("settings.html")

@app.route("/privacy")
def privacy():
    return render_template("privacy.html")

@app.route("/terms")
def terms():
    return render_template("terms.html")

@app.route("/contact")
def contact():
    return render_template("contact.html")

@app.route("/faq")
def faq():
    return render_template("faq.html")

@app.route("/help")
def help_center():
    return render_template("help.html")

@app.route("/templates_gallery")
def templates_gallery():
    return render_template("templates_page.html")

@app.errorhandler(404)
def page_not_found(e):
    return render_template('404.html'), 404

@app.errorhandler(500)
def internal_server_error(e):
    return render_template('500.html'), 500

if __name__ == "__main__":
    app.run(debug=True, port=5000)
