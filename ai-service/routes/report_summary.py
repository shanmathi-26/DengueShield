from flask import Blueprint, request, jsonify

report_bp = Blueprint('report_summary', __name__)

@report_bp.route('/generate-summary', methods=['POST'])
def generate_summary():
    try:
        data = request.json
        ward_data = data.get('ward_data', {})
        
        if not ward_data:
            return jsonify({"success": False, "message": "Ward data required"}), 400
            
        name = ward_data.get('name', 'Unknown Ward')
        total_complaints = ward_data.get('total_complaints', 0)
        unresolved = ward_data.get('unresolved_complaints', 0)
        breeding_spots = ward_data.get('breeding_spots_found', 0)
        risk_level = ward_data.get('risk_level', 'Low')
        
        # Rule-based natural language generation
        summary = f"{name} currently has a {risk_level} risk level for Dengue."
        
        if total_complaints > 0:
            summary += f" Over the last reporting period, {total_complaints} complaints were received,"
            if unresolved > 0:
                summary += f" of which {unresolved} are still unresolved."
            else:
                summary += " all of which have been resolved."
                
        if breeding_spots > 5:
            summary += f" There is high mosquito breeding activity with {breeding_spots} confirmed spots."
        elif breeding_spots > 0:
            summary += f" Inspections have confirmed {breeding_spots} breeding spots."
            
        # Recommendation logic
        if risk_level == "High" or breeding_spots > 5:
            action = "Immediate fogging and community clean-up drives are strongly recommended."
        elif risk_level == "Medium":
            action = "Targeted inspections in reported areas should be prioritized."
        else:
            action = "Continue standard monitoring procedures."
            
        full_report = f"{summary} {action}"
        
        return jsonify({
            "success": True,
            "ward_name": name,
            "summary": full_report
        })
        
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500
