from flask import Blueprint, request, jsonify
import math

route_bp = Blueprint('route_optimization', __name__)

def distance(lat1, lon1, lat2, lon2):
    # Haversine formula
    R = 6371.0 # Earth radius in km
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    
    a = math.sin(dlat / 2)**2 + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dlon / 2)**2
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    
    return R * c

@route_bp.route('/optimize-route', methods=['POST'])
def optimize_route():
    try:
        data = request.json
        start_location = data.get('start_location') # {lat, lng}
        waypoints = data.get('waypoints', []) # [{id, lat, lng, priority}]
        
        if not start_location or not waypoints:
            return jsonify({"success": False, "message": "Start location and waypoints required"}), 400
            
        # Separate high priority from standard
        high_priority = [w for w in waypoints if w.get('priority') == 'High']
        standard = [w for w in waypoints if w.get('priority') != 'High']
        
        # Nearest neighbour algorithm
        optimized_route = []
        current_loc = start_location
        total_distance = 0
        
        # Always route High priority first
        for group in [high_priority, standard]:
            unvisited = group.copy()
            while unvisited:
                # Find nearest
                nearest = None
                min_dist = float('inf')
                
                for wp in unvisited:
                    d = distance(current_loc['lat'], current_loc['lng'], wp['lat'], wp['lng'])
                    if d < min_dist:
                        min_dist = d
                        nearest = wp
                
                optimized_route.append(nearest)
                total_distance += min_dist
                current_loc = nearest
                unvisited.remove(nearest)
                
        return jsonify({
            "success": True,
            "optimized_route": optimized_route,
            "total_distance_km": round(total_distance, 2)
        })
        
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500
