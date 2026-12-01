package com.dengueshield.service;

import java.util.Map;

public interface IAnalyticsService {
    Map<String, Object> getDashboardStats();
    Map<String, Object> getRiskDistribution();
    Map<String, Object> getMonthlyCases();
    Map<String, Object> getAIAnalytics();
}
