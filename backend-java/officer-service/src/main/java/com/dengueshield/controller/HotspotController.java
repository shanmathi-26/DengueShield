package com.dengueshield.controller;

import com.dengueshield.service.IHotspotService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/hotspots")
public class HotspotController {

    @Autowired
    private IHotspotService hotspotService;

    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllHotspots() {
        Map<String, Object> result = hotspotService.getAllHotspots();
        return ResponseEntity.ok(result);
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> createHotspot(@RequestBody Map<String, Object> payload) {
        Map<String, Object> result = hotspotService.createHotspot(payload);
        return ResponseEntity.ok(result);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Map<String, Object>> updateHotspot(@PathVariable String id, @RequestBody Map<String, Object> payload) {
        Map<String, Object> result = hotspotService.updateHotspot(id, payload);
        return ResponseEntity.ok(result);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteHotspot(@PathVariable String id) {
        Map<String, Object> result = hotspotService.deleteHotspot(id);
        return ResponseEntity.ok(result);
    }
}
