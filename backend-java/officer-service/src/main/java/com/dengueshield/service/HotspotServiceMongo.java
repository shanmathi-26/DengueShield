package com.dengueshield.service;

import com.dengueshield.model.mongo.HotspotDoc;
import com.dengueshield.repository.mongo.HotspotDocRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
@Profile("mongodb")
@SuppressWarnings("null")
public class HotspotServiceMongo implements IHotspotService {

    @Autowired
    private HotspotDocRepository hotspotRepository;

    @Override
    public Map<String, Object> getAllHotspots() {
        List<HotspotDoc> list = hotspotRepository.findAll();
        return Map.of("success", true, "count", list.size(), "hotspots", list);
    }

    @Override
    public Map<String, Object> createHotspot(Map<String, Object> payload) {
        HotspotDoc hotspot = HotspotDoc.builder()
                .name((String) payload.get("name"))
                .latitude(((Number) payload.get("latitude")).doubleValue())
                .longitude(((Number) payload.get("longitude")).doubleValue())
                .riskLevel((String) payload.getOrDefault("risk_level", "Medium"))
                .casesCount(payload.get("cases_count") != null ? ((Number) payload.get("cases_count")).intValue() : 0)
                .radius(payload.get("radius") != null ? ((Number) payload.get("radius")).doubleValue() : 500.0)
                .createdAt(LocalDateTime.now())
                .build();
        HotspotDoc saved = hotspotRepository.save(hotspot);
        return Map.of("success", true, "message", "Hotspot created successfully", "id", saved.getId());
    }

    @Override
    public Map<String, Object> updateHotspot(String id, Map<String, Object> payload) {
        Optional<HotspotDoc> hOpt = hotspotRepository.findById(id);
        if (hOpt.isEmpty()) {
            return Map.of("success", false, "message", "Hotspot not found");
        }

        HotspotDoc hotspot = hOpt.get();
        if (payload.containsKey("name"))
            hotspot.setName((String) payload.get("name"));
        if (payload.containsKey("latitude"))
            hotspot.setLatitude(((Number) payload.get("latitude")).doubleValue());
        if (payload.containsKey("longitude"))
            hotspot.setLongitude(((Number) payload.get("longitude")).doubleValue());
        if (payload.containsKey("risk_level"))
            hotspot.setRiskLevel((String) payload.get("risk_level"));
        if (payload.containsKey("cases_count"))
            hotspot.setCasesCount(((Number) payload.get("cases_count")).intValue());
        if (payload.containsKey("radius"))
            hotspot.setRadius(((Number) payload.get("radius")).doubleValue());

        hotspotRepository.save(hotspot);
        return Map.of("success", true, "message", "Hotspot updated successfully");
    }

    @Override
    public Map<String, Object> deleteHotspot(String id) {
        if (!hotspotRepository.existsById(id)) {
            return Map.of("success", false, "message", "Hotspot not found");
        }
        hotspotRepository.deleteById(id);
        return Map.of("success", true, "message", "Hotspot deleted successfully");
    }
}
