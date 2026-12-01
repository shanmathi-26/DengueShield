package com.dengueshield.controller;

import com.dengueshield.model.mongo.DistrictDoc;
import com.dengueshield.model.mongo.WardDoc;
import com.dengueshield.repository.mongo.DistrictDocRepository;
import com.dengueshield.repository.mongo.WardDocRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Profile;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@Profile("mongodb")
@RequestMapping("/api/wards")
@SuppressWarnings("null")
public class WardControllerMongo {

    @Autowired
    private WardDocRepository wardRepository;

    @Autowired
    private DistrictDocRepository districtRepository;

    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllWards() {
        List<WardDoc> list = wardRepository.findAll();
        return ResponseEntity.ok(Map.of("success", true, "count", list.size(), "wards", list));
    }

    @GetMapping("/districts")
    public ResponseEntity<Map<String, Object>> getAllDistricts() {
        List<DistrictDoc> list = districtRepository.findAll();
        return ResponseEntity.ok(Map.of("success", true, "count", list.size(), "districts", list));
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> createWard(@RequestBody Map<String, Object> payload) {
        WardDoc ward = WardDoc.builder()
                .name(getString(payload, "name"))
                .city(getString(payload, "city"))
                .population(getInteger(payload, "population"))
                .latitude(getDouble(payload, "latitude"))
                .longitude(getDouble(payload, "longitude"))
                .districtId(resolveDistrictId(payload))
                .build();
        WardDoc saved = wardRepository.save(ward);
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("success", true, "message", "Ward created successfully", "id", saved.getId()));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Map<String, Object>> updateWard(@PathVariable String id, @RequestBody Map<String, Object> payload) {
        Optional<WardDoc> wardOpt = wardRepository.findById(id);
        if (wardOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("success", false, "message", "Ward not found"));
        }

        WardDoc ward = wardOpt.get();
        if (payload.containsKey("name")) ward.setName(getString(payload, "name"));
        if (payload.containsKey("city")) ward.setCity(getString(payload, "city"));
        if (payload.containsKey("population")) ward.setPopulation(getInteger(payload, "population"));
        if (payload.containsKey("latitude")) ward.setLatitude(getDouble(payload, "latitude"));
        if (payload.containsKey("longitude")) ward.setLongitude(getDouble(payload, "longitude"));
        if (payload.containsKey("district_id")) {
            ward.setDistrictId(resolveDistrictId(payload));
        }
        
        wardRepository.save(ward);
        return ResponseEntity.ok(Map.of("success", true, "message", "Ward updated successfully"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteWard(@PathVariable String id) {
        if (!wardRepository.existsById(id)) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("success", false, "message", "Ward not found"));
        }
        wardRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("success", true, "message", "Ward deleted successfully"));
    }

    private String getString(Map<String, Object> payload, String key) {
        Object value = payload.get(key);
        return value == null ? null : String.valueOf(value);
    }

    private Integer getInteger(Map<String, Object> payload, String key) {
        Object value = payload.get(key);
        if (value instanceof Number number) {
            return number.intValue();
        }
        if (value instanceof String text && !text.isBlank()) {
            return Integer.valueOf(text);
        }
        return null;
    }

    private Double getDouble(Map<String, Object> payload, String key) {
        Object value = payload.get(key);
        if (value instanceof Number number) {
            return number.doubleValue();
        }
        if (value instanceof String text && !text.isBlank()) {
            return Double.valueOf(text);
        }
        return null;
    }

    private String resolveDistrictId(Map<String, Object> payload) {
        Object districtValue = payload.get("district_id");
        if (districtValue instanceof Number number) {
            return String.valueOf(number.longValue());
        }
        if (districtValue instanceof String text && !text.isBlank()) {
            return text;
        }
        List<DistrictDoc> districts = districtRepository.findAll();
        return districts.isEmpty() ? null : districts.get(0).getId();
    }
}
