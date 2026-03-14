from http.server import BaseHTTPRequestHandler
from urllib.parse import parse_qs
import json
from _db import supabase

class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.send_header('Content-type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.end_headers()
        
        response = {
            "message": "Welcome to Alurtech API",
            "status": "online",
            "version": "1.0.0"
        }
        
        self.wfile.write(json.dumps(response).encode())
        return