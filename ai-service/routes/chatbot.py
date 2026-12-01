from flask import Blueprint, request, jsonify
import re
from deep_translator import GoogleTranslator

chatbot_bp = Blueprint('chatbot', __name__)

# Rule-based knowledge base
KNOWLEDGE_BASE = {
    "symptoms": [
        "Common symptoms of Dengue include:",
        "- Sudden high fever (up to 104°F/40°C)",
        "- Severe headaches",
        "- Pain behind the eyes",
        "- Severe joint and muscle pain",
        "- Fatigue and nausea",
        "- Skin rash (appearing 2-5 days after fever)"
    ],
    "medicine": [
        "For Dengue fever:",
        "- DO NOT take Aspirin, Ibuprofen, or Naproxen as they increase bleeding risk.",
        "- Take Paracetamol/Acetaminophen to control fever and relieve pain.",
        "- Rest as much as possible.",
        "- Drink plenty of fluids (water, coconut water, oral rehydration solutions).",
        "Please consult a doctor immediately if symptoms worsen."
    ],
    "prevention": [
        "To prevent Dengue:",
        "1. Eliminate standing water around your home (empty pots, tires, buckets).",
        "2. Apply mosquito repellent containing DEET, Picaridin, or IR3535.",
        "3. Wear long-sleeved shirts and long pants.",
        "4. Use mosquito nets if sleeping during the day.",
        "5. Ensure window and door screens are secure."
    ],
    "emergency": [
        "EMERGENCY CONTACTS:",
        "National Health Helpline: 104",
        "Ambulance: 108",
        "Dengue Control Room: 1-800-111-222",
        "Seek IMMEDIATE medical care if you experience: severe abdominal pain, persistent vomiting, bleeding gums, or blood in vomit."
    ],
    "hospital": [
        "To find nearby hospitals, please use the 'Risk Map' or 'Dashboard' section of the application where verified government and private clinics are listed based on your ward."
    ],
    "schemes": [
        "Government Schemes for Dengue:",
        "- Free testing at all government Primary Health Centres (PHCs).",
        "- Free treatment in government hospitals under state health insurance schemes.",
        "- Subsidized fogging services requested through this DengueShield portal."
    ],
    "greeting": [
        "Hello! I am the DengueShield AI Assistant. I can help you with information about Dengue symptoms, medicines, prevention, emergency contacts, or government schemes. What would you like to know?"
    ]
}

def analyze_intent(message):
    message = message.lower()
    
    if any(word in message for word in ["hi", "hello", "hey", "start"]):
        return "greeting"
    elif any(word in message for word in ["symptom", "sign", "fever", "pain", "headache"]):
        return "symptoms"
    elif any(word in message for word in ["medicine", "pill", "tablet", "treatment", "cure", "paracetamol"]):
        return "medicine"
    elif any(word in message for word in ["prevent", "stop", "mosquito", "repellent", "water"]):
        return "prevention"
    elif any(word in message for word in ["emergency", "urgent", "help", "number", "call"]):
        return "emergency"
    elif any(word in message for word in ["hospital", "clinic", "doctor", "where"]):
        return "hospital"
    elif any(word in message for word in ["scheme", "government", "free", "policy"]):
        return "schemes"
    
    return "unknown"

@chatbot_bp.route('/chatbot', methods=['POST'])
def chatbot_reply():
    try:
        data = request.json
        message = data.get('message', '')
        language = data.get('language', 'en')
        
        if not message:
            return jsonify({"success": False, "message": "Message is required"}), 400
            
        # Optional: Translate user message to English before parsing intent
        if language != 'en':
            try:
                english_msg = GoogleTranslator(source=language, target='en').translate(message)
                message = english_msg
            except Exception as e:
                print(f"Translation Error (Input): {e}")

        intent = analyze_intent(message)
        
        if intent == "unknown":
            reply = "I'm not quite sure about that. I can provide information on Dengue symptoms, medicines, prevention, nearby hospitals, emergency contacts, and government schemes. Could you please rephrase your question?"
        else:
            reply = "\n".join(KNOWLEDGE_BASE[intent])
            
        # Translate reply to the requested language
        if language != 'en':
            try:
                reply = GoogleTranslator(source='en', target=language).translate(reply)
            except Exception as e:
                print(f"Translation Error (Output): {e}")
                # Fallback to English if translation fails
                pass
            
        return jsonify({
            "success": True,
            "reply": reply,
            "intent": intent
        })
        
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500
