from flask import Flask, jsonify, request
import requests
import os
from flask_cors import CORS

app = Flask(__name__)
CORS(app)


# THREAT ALERTS FROM CERT-IN
@app.route('/api/threat-alerts')
def threat_alerts():
    rss_url = "CERT IN Threat Alerts RSS Feed URL"
    res = requests.get(rss_url)
    return jsonify({"status": "success", "data": res.text})


# HIBP - CHECK EMAIL BREACH
@app.route('/api/hibp/breachedaccount/<email>')
def hibp_breach(email):
    url = f"https://haveibeenpwned.com/api/v3/breachedaccount/{email}"
    headers = {
    "hibp-api-key": "YOUR_HIBP_API_KEY",
    "User-Agent": "cyberbot"
}
    response = requests.get(url, headers=headers)
    return jsonify(response.json())


# ABUSEIPDB - CHECK IP REPUTATION
@app.route('/api/abuseipdb/<ip>')
def abuseipdb(ip):
    url = "https://api.abuseipdb.com/api/v2/check"
    querystring = {
        "ipAddress": ip,
        "maxAgeInDays": "90"
    }
    headers = {
    "Key": "",
    "Accept": "application/json"
}
    response = requests.get(url, headers=headers, params=querystring)
    return jsonify(response.json())


# SHODAN - IP INFORMATION
@app.route('/api/shodan/<ip>')
def shodan_info(ip):
    api_key = os.getenv("SHODAN_API_KEY")
    response = requests.get(url)
    return jsonify(response.json())


# VIRUSTOTAL - URL SCANNER
@app.route('/api/virustotal/urlscan', methods=['POST'])
def virustotal_url():
    url_to_check = request.json.get("url")
    headers = {
    "x-apikey": ""
}

    data = {"url": url_to_check}
    scan_url = "https://www.virustotal.com/api/v3/urls"
    response = requests.post(scan_url, headers=headers, data=data)
    return jsonify(response.json())

if __name__ == '__main__':
    app.run(debug=True)
