package com.dengueshield.service;

import java.util.Map;

public interface IAuthService {
    Map<String, Object> register(String name, String email, String password, String phone, String address, Long wardId);
    Map<String, Object> login(String email, String password);
    default Map<String, Object> login(String email, String password, String employeeId) {
        return login(email, password);
    }
    Map<String, Object> getDemoAccounts();
    Map<String, Object> forgotPassword(String email);
    Map<String, Object> resetPassword(String token, String newPassword);
    default Map<String, Object> resetPassword(String token, String newPassword, String confirmPassword) {
        return resetPassword(token, newPassword);
    }
}
