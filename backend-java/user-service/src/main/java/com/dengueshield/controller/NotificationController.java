package com.dengueshield.controller;

import com.dengueshield.model.Notification;
import com.dengueshield.repository.jpa.NotificationRepository;
import io.jsonwebtoken.Claims;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Profile;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@Profile("mysql")
@RequestMapping("/api/notifications")
@SuppressWarnings("null")
public class NotificationController {

    @Autowired
    private NotificationRepository notificationRepository;

    @GetMapping
    public ResponseEntity<Map<String, Object>> getNotifications(@AuthenticationPrincipal Claims claims) {
        if (claims == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("success", false, "message", "Unauthorized"));
        }
        Long userId = ((Number) claims.get("id")).longValue();
        List<Notification> notifications = notificationRepository.findByUserIdOrderByCreatedAtDesc(userId);
        return ResponseEntity.ok(Map.of("success", true, "notifications", notifications));
    }

    @PutMapping("/read-all")
    public ResponseEntity<Map<String, Object>> markAllAsRead(@AuthenticationPrincipal Claims claims) {
        if (claims == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("success", false, "message", "Unauthorized"));
        }
        Long userId = ((Number) claims.get("id")).longValue();
        List<Notification> unread = notificationRepository.findByUserIdAndIsRead(userId, 0);
        for (Notification n : unread) {
            n.setIsRead(1);
        }
        notificationRepository.saveAll(unread);
        return ResponseEntity.ok(Map.of("success", true, "message", "All notifications marked as read"));
    }

    // Support PUT /api/notifications/read/{id}
    @PutMapping("/read/{id}")
    public ResponseEntity<Map<String, Object>> markAsReadPathReadId(@AuthenticationPrincipal Claims claims, @PathVariable Long id) {
        return markSingleAsRead(claims, id);
    }

    // Support PUT /api/notifications/{id}/read
    @PutMapping("/{id}/read")
    public ResponseEntity<Map<String, Object>> markAsReadPathIdRead(@AuthenticationPrincipal Claims claims, @PathVariable Long id) {
        return markSingleAsRead(claims, id);
    }

    private ResponseEntity<Map<String, Object>> markSingleAsRead(Claims claims, Long id) {
        if (claims == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("success", false, "message", "Unauthorized"));
        }
        Long userId = ((Number) claims.get("id")).longValue();
        Optional<Notification> opt = notificationRepository.findById(id);
        if (opt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("success", false, "message", "Notification not found"));
        }
        Notification n = opt.get();
        if (!n.getUserId().equals(userId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of("success", false, "message", "Access denied"));
        }
        n.setIsRead(1);
        notificationRepository.save(n);
        return ResponseEntity.ok(Map.of("success", true, "message", "Notification marked as read"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteNotification(@AuthenticationPrincipal Claims claims, @PathVariable Long id) {
        if (claims == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("success", false, "message", "Unauthorized"));
        }
        Long userId = ((Number) claims.get("id")).longValue();
        Optional<Notification> opt = notificationRepository.findById(id);
        if (opt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("success", false, "message", "Notification not found"));
        }
        Notification n = opt.get();
        if (!n.getUserId().equals(userId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of("success", false, "message", "Access denied"));
        }
        notificationRepository.delete(n);
        return ResponseEntity.ok(Map.of("success", true, "message", "Notification deleted successfully"));
    }
}
