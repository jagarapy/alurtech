from http.server import BaseHTTPRequestHandler
from urllib.parse import parse_qs
import json
from _db import supabase

class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        # Set CORS headers
        self.send_response(200)
        self.send_header('Content-type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.end_headers()
        
        try:
            # Ambil semua artikel dari Supabase
            response = supabase.table('articles').select('*').order('created_at', desc=True).execute()
            
            result = {
                "success": True,
                "data": response.data
            }
        except Exception as e:
            result = {
                "success": False,
                "error": str(e)
            }
        
        self.wfile.write(json.dumps(result).encode())
        return
    
    def do_POST(self):
        # Handle POST request (nanti buat admin)
        self.send_response(405)
        self.send_header('Content-type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.end_headers()
        
        response = {"error": "Method not allowed"}
        self.wfile.write(json.dumps(response).encode())
        return
    
    def do_OPTIONS(self):
        # Handle CORS preflight
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()
        return