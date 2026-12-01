package com.dengueshield.service;

import java.util.Map;

public interface IHotspotService {
    Map<String, Object> getAllHotspots();
    Map<String, Object> createHotspot(Map<String, Object> payload);
    Map<String, Object> updateHotspot(String id, Map<String, Object> payload);
    Map<String, Object> deleteHotspot(String id);
}
