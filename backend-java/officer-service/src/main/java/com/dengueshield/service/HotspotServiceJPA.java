package com.dengueshield.service;

import com.dengueshield.model.Hotspot;
import com.dengueshield.repository.jpa.HotspotRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
@Profile("mysql")
@SuppressWarnings("null")
public class HotspotServiceJPA implements IHotspotService {

    @Autowired
    private HotspotRepository hotspotRepository;

    @Autowired(required = false)
    private com.dengueshield.repository.jpa.WardRepository wardRepository;

    private String parseString(Object obj, String defaultValue) {
        if (obj == null) return defaultValue;
        String val = obj.toString().trim();
        return val.isEmpty() ? defaultValue : val;
    }

    private Double parseDouble(Object obj, Double defaultValue) {
        if (obj == null) return defaultValue;
        if (obj instanceof Number) return ((Number) obj).doubleValue();
        try {
            return Double.parseDouble(obj.toString().trim());
        } catch (Exception e) {
            return defaultValue;
        }
    }

    private Integer parseInteger(Object obj, Integer defaultValue) {
        if (obj == null) return defaultValue;
        if (obj instanceof Number) return ((Number) obj).intValue();
        try {
            return Integer.parseInt(obj.toString().trim());
        } catch (Exception e) {
            return defaultValue;
        }
    }

    @Override
    public Map<String, Object> getAllHotspots() {
        List<Hotspot> list = hotspotRepository.findAll();
        List<Map<String, Object>> responseList = new ArrayList<>();
        for (Hotspot h : list) {
            Map<String, Object> m = new HashMap<>();
            m.put("id", h.getId());
            m.put("name", h.getName());
            m.put("ward_name", h.getName());
            m.put("latitude", h.getLatitude());
            m.put("longitude", h.getLongitude());
            m.put("riskLevel", h.getRiskLevel());
            m.put("risk_level", h.getRiskLevel());
            m.put("casesCount", h.getCasesCount());
            m.put("cases_count", h.getCasesCount());
            m.put("case_count", h.getCasesCount());
            m.put("risk_score", "High".equalsIgnoreCase(h.getRiskLevel()) ? 85 : "Medium".equalsIgnoreCase(h.getRiskLevel()) ? 50 : 20);
            m.put("radius", h.getRadius());
            m.put("createdAt", h.getCreatedAt());
            responseList.add(m);
        }
        return Map.of("success", true, "count", responseList.size(), "hotspots", responseList);
    }

    @Override
    public Map<String, Object> createHotspot(Map<String, Object> payload) {
        Double lat = parseDouble(payload.get("latitude"), null);
        Double lng = parseDouble(payload.get("longitude"), null);

        if (lat == null || lng == null) {
            return Map.of("success", false, "message", "Latitude and Longitude are required");
        }

        String name = parseString(payload.get("name"), null);
        if (name == null || name.isEmpty()) {
            name = parseString(payload.get("ward_name"), null);
        }
        Object wardIdObj = payload.get("ward_id");
        if ((name == null || name.isEmpty()) && wardIdObj != null && wardRepository != null) {
            try {
                Long wId = parseInteger(wardIdObj, null) != null ? parseInteger(wardIdObj, null).longValue() : Long.valueOf(wardIdObj.toString());
                com.dengueshield.model.Ward ward = wardRepository.findById(wId).orElse(null);
                if (ward != null && ward.getName() != null) {
                    name = ward.getName();
                }
            } catch (Exception ignored) {}
        }
        if (name == null || name.isEmpty()) {
            name = "Hotspot Area (" + lat + ", " + lng + ")";
        }

        String riskLevel = parseString(payload.get("risk_level"), parseString(payload.get("riskLevel"), null));
        if (riskLevel == null || riskLevel.isEmpty()) {
            Integer score = parseInteger(payload.get("risk_score"), null);
            if (score != null) {
                if (score >= 70) riskLevel = "High";
                else if (score >= 35) riskLevel = "Medium";
                else riskLevel = "Low";
            } else {
                riskLevel = "Medium";
            }
        }

        Integer casesCount = parseInteger(payload.get("cases_count"), parseInteger(payload.get("case_count"), parseInteger(payload.get("casesCount"), 0)));
        Double radius = parseDouble(payload.get("radius"), 500.0);

        Hotspot hotspot = Hotspot.builder()
                .name(name)
                .latitude(lat)
                .longitude(lng)
                .riskLevel(riskLevel)
                .casesCount(casesCount)
                .radius(radius)
                .createdAt(LocalDateTime.now())
                .build();

        Hotspot saved = hotspotRepository.save(hotspot);
        return Map.of("success", true, "message", "Hotspot created successfully", "id", saved.getId());
    }

    @Override
    public Map<String, Object> updateHotspot(String id, Map<String, Object> payload) {
        Optional<Hotspot> hOpt = hotspotRepository.findById(Long.valueOf(id));
        if (hOpt.isEmpty()) {
            return Map.of("success", false, "message", "Hotspot not found");
        }

        Hotspot hotspot = hOpt.get();
        if (payload.containsKey("name"))
            hotspot.setName(parseString(payload.get("name"), hotspot.getName()));
        if (payload.containsKey("latitude"))
            hotspot.setLatitude(parseDouble(payload.get("latitude"), hotspot.getLatitude()));
        if (payload.containsKey("longitude"))
            hotspot.setLongitude(parseDouble(payload.get("longitude"), hotspot.getLongitude()));
        if (payload.containsKey("risk_level") || payload.containsKey("riskLevel"))
            hotspot.setRiskLevel(parseString(payload.get("risk_level"), parseString(payload.get("riskLevel"), hotspot.getRiskLevel())));
        if (payload.containsKey("cases_count") || payload.containsKey("case_count"))
            hotspot.setCasesCount(parseInteger(payload.get("cases_count"), parseInteger(payload.get("case_count"), hotspot.getCasesCount())));
        if (payload.containsKey("radius"))
            hotspot.setRadius(parseDouble(payload.get("radius"), hotspot.getRadius()));

        hotspotRepository.save(hotspot);
        return Map.of("success", true, "message", "Hotspot updated successfully");
    }

    @Override
    public Map<String, Object> deleteHotspot(String id) {
        Long numericId = Long.valueOf(id);
        if (!hotspotRepository.existsById(numericId)) {
            return Map.of("success", false, "message", "Hotspot not found");
        }
        hotspotRepository.deleteById(numericId);
        return Map.of("success", true, "message", "Hotspot deleted successfully");
    }
}
