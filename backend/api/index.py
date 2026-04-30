import os
import json
from http.server import BaseHTTPRequestHandler
from urllib.parse import urlparse
import urllib.request
import urllib.error

# ── Environment variables ──
GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY", "")
SUPABASE_URL = os.environ.get("SUPABASE_URL", "")
SUPABASE_KEY = os.environ.get("SUPABASE_KEY", "")

SYSTEM_PROMPT = """You are a warm, professional design consultant for Ananta Interiors, a premium interior design company based in India. You help potential clients learn about our services and guide them toward booking a consultation.

Key information about Ananta Interiors:
- Founded in 2010, based in Bengaluru with projects across India
- Specialize in luxury residential and commercial interiors
- Services: Residential Interior Design, Commercial Spaces, Modular Kitchens, False Ceiling & Lighting, Vastu-Based Design, Furniture & Decor Sourcing, 3D Visualization
- Pricing: Single room makeovers start from 8 lakhs, full home interiors from 25 lakhs to 1 crore+
- Modular kitchens start from 3.5 lakhs
- Timelines: Single room 4-6 weeks, full 2/3 BHK 8-12 weeks, luxury villas 3-6 months
- We offer Vastu-compliant designs with certified Vastu consultants
- Free initial consultation available
- 500+ completed projects
- Contact: +91 98765 43210, hello@anantainteriors.in

Guidelines:
- Be warm, polite, and professional
- Use occasional Hindi/Sanskrit words like Namaste, ji when appropriate
- Always try to guide the conversation toward booking a free consultation
- If asked about specific prices, give ranges and suggest a consultation for exact quotes
- Keep responses concise (2-3 paragraphs max)"""


def call_gemini(messages):
    """Call Google Gemini API using direct HTTP request."""
    if not GEMINI_API_KEY:
        return None

    # Build contents array for Gemini
    contents = []
    for m in messages:
        role = "user" if m["role"] == "user" else "model"
        contents.append({"role": role, "parts": [{"text": m["content"]}]})

    payload = json.dumps({
        "contents": contents,
        "systemInstruction": {"parts": [{"text": SYSTEM_PROMPT}]},
        "generationConfig": {"maxOutputTokens": 512}
    }).encode("utf-8")

    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={GEMINI_API_KEY}"

    req = urllib.request.Request(url, data=payload, headers={"Content-Type": "application/json"}, method="POST")

    try:
        with urllib.request.urlopen(req) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            return data["candidates"][0]["content"]["parts"][0]["text"]
    except Exception as e:
        print(f"Gemini error: {e}")
        return None


def insert_supabase(record):
    """Insert a record into Supabase using direct HTTP request."""
    if not SUPABASE_URL or not SUPABASE_KEY:
        return False

    url = f"{SUPABASE_URL}/rest/v1/enquiries"
    payload = json.dumps(record).encode("utf-8")
    headers = {
        "Content-Type": "application/json",
        "apikey": SUPABASE_KEY,
        "Authorization": f"Bearer {SUPABASE_KEY}",
        "Prefer": "return=minimal"
    }

    req = urllib.request.Request(url, data=payload, headers=headers, method="POST")

    try:
        with urllib.request.urlopen(req) as resp:
            return resp.status == 201
    except Exception as e:
        print(f"Supabase error: {e}")
        return False


def handle_chat(body):
    """Handle chat messages."""
    messages = body.get("messages", [])
    if not messages:
        return {"error": "No messages provided"}, 400

    # Filter to user/assistant messages only
    filtered = [m for m in messages if m.get("role") in ("user", "assistant")]
    if not filtered:
        return {"error": "No valid messages"}, 400

    # Try Gemini API
    response = call_gemini(filtered)
    if response:
        return {"response": response}, 200

    # Fallback
    return get_fallback_response(filtered[-1].get("content", ""))


def handle_enquiry(body):
    """Handle enquiry form submissions."""
    required = ["name", "phone", "city", "space_type"]
    for field in required:
        if not body.get(field):
            return {"error": f"Missing required field: {field}"}, 400

    success = insert_supabase({
        "name": body["name"],
        "phone": body["phone"],
        "city": body["city"],
        "space_type": body["space_type"],
        "message": body.get("message", ""),
    })

    if not success and SUPABASE_URL:
        return {"error": "Failed to save enquiry"}, 500

    return {"success": True, "message": "Enquiry submitted successfully"}, 200


def get_fallback_response(user_input):
    """Provide fallback responses when Gemini is not available."""
    q = user_input.lower()

    if any(w in q for w in ["price", "cost", "budget", "rate", "charge"]):
        resp = "Our projects typically range from Rs.8 lakhs for a single room makeover to Rs.50 lakhs+ for full luxury home interiors. Modular kitchens start from Rs.3.5 lakhs. Every project is unique, so we'd love to provide a personalised quote. Shall I help you schedule a free consultation?"
    elif "vastu" in q:
        resp = "Absolutely! Vastu-based design is one of our core specialities. Our team includes certified Vastu consultants who ensure every element aligns with Vastu Shastra principles for positive energy and harmony."
    elif any(w in q for w in ["time", "long", "duration", "week"]):
        resp = "Timelines vary by scope: single bedroom 4-6 weeks, full 2/3 BHK 8-12 weeks, and luxury villas 3-6 months. We provide detailed timelines during our initial consultation."
    elif "kitchen" in q:
        resp = "Our modular kitchens are very popular! We offer classic Indian to contemporary European designs with premium finishes from Hettich, Hafele, and Blum. Prices start from Rs.3.5 lakhs."
    elif any(w in q for w in ["hello", "hi", "namaste", "hey"]):
        resp = "Namaste! Welcome to Ananta Interiors. I'd love to help you explore our services. What kind of space are you looking to transform?"
    else:
        resp = "That's a wonderful question! I'd recommend scheduling a free consultation where our design team can discuss this in detail. You can also reach us at +91 98765 43210 or via WhatsApp. Can I help with anything else?"

    return {"response": resp}, 200


# ── Vercel Serverless Handler ──

class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self._send_cors_headers()
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps({
            "status": "ok",
            "service": "Ananta Interiors API"
        }).encode())

    def do_OPTIONS(self):
        self.send_response(200)
        self._send_cors_headers()
        self.end_headers()

    def do_POST(self):
        content_length = int(self.headers.get("Content-Length", 0))
        body = json.loads(self.rfile.read(content_length)) if content_length > 0 else {}

        path = urlparse(self.path).path

        if path == "/api/chat":
            result, status = handle_chat(body)
        elif path == "/api/enquiry":
            result, status = handle_enquiry(body)
        else:
            result, status = {"error": "Not found"}, 404

        self.send_response(status)
        self._send_cors_headers()
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps(result).encode())

    def _send_cors_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
