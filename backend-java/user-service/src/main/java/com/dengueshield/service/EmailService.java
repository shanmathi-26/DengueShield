package com.dengueshield.service;

import jakarta.mail.internet.MimeMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailAuthenticationException;

import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.JavaMailSenderImpl;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private static final Logger logger = LoggerFactory.getLogger(EmailService.class);

    @Autowired(required = false)
    private JavaMailSender mailSender;

    @Value("${dengueshield.mail.from:}")
    private String configuredMailFrom;

    @jakarta.annotation.PostConstruct
    public void logMailConfigDiagnostics() {
        if (mailSender instanceof JavaMailSenderImpl impl) {
            boolean hostConfigured = impl.getHost() != null && !impl.getHost().trim().isEmpty();
            boolean usernameConfigured = impl.getUsername() != null && !impl.getUsername().trim().isEmpty();
            boolean passwordConfigured = impl.getPassword() != null && !impl.getPassword().trim().isEmpty();

            logger.info("=== DengueShield Email Configuration Diagnostics ===");
            logger.info("MAIL_HOST configured: {} ({}:{})", hostConfigured, impl.getHost(), impl.getPort());
            logger.info("MAIL_USERNAME configured: {}", usernameConfigured);
            logger.info("MAIL_PASSWORD configured: {}", passwordConfigured);
            logger.info("====================================================");
        } else {
            logger.warn("JavaMailSender bean is not configured or unavailable.");
        }
    }

    public boolean sendPasswordResetEmail(String recipientEmail, String resetLink) {
        logger.info("Initiating password reset email delivery to {}", recipientEmail);

        if (mailSender == null) {
            logger.warn("JavaMailSender is not configured. Password reset link for {}: {}", recipientEmail, resetLink);
            return false;
        }

        try {
            String fromAddress = configuredMailFrom;

            // If JavaMailSenderImpl is used, check for username default
            if (mailSender instanceof JavaMailSenderImpl impl) {
                String smtpUser = impl.getUsername();
                if ((fromAddress == null || fromAddress.trim().isEmpty() || "noreply@dengueshield.com".equalsIgnoreCase(fromAddress))
                        && smtpUser != null && !smtpUser.trim().isEmpty()) {
                    fromAddress = smtpUser.trim();
                }
            }

            if (fromAddress == null || fromAddress.trim().isEmpty()) {
                fromAddress = "noreply@dengueshield.com";
            }

            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setFrom(fromAddress);
            helper.setTo(recipientEmail);
            helper.setSubject("DengueShield - Password Reset Request");

            String htmlContent = "<div style=\"font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff;\">"
                    + "<div style=\"text-align: center; margin-bottom: 24px;\">"
                    + "<h1 style=\"color: #0f766e; margin: 0; font-size: 24px;\">DengueShield</h1>"
                    + "<p style=\"color: #64748b; font-size: 14px;\">Smart Vector Control & Outbreak Prevention System</p>"
                    + "</div>"
                    + "<hr style=\"border: none; border-top: 1px solid #e2e8f0; margin-bottom: 24px;\" />"
                    + "<h2 style=\"color: #1e293b; font-size: 18px;\">Password Reset Request</h2>"
                    + "<p style=\"color: #334155; line-height: 1.6;\">Hello,</p>"
                    + "<p style=\"color: #334155; line-height: 1.6;\">We received a request to reset the password for your DengueShield account. Click the button below to proceed with setting a new password:</p>"
                    + "<div style=\"text-align: center; margin: 30px 0;\">"
                    + "<a href=\"" + resetLink + "\" style=\"background-color: #0f766e; color: #ffffff; padding: 12px 28px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);\">Reset Password</a>"
                    + "</div>"
                    + "<p style=\"color: #64748b; font-size: 14px; line-height: 1.6;\">Or copy and paste this link into your browser:</p>"
                    + "<p style=\"word-break: break-all; color: #0284c7; font-size: 13px;\">" + resetLink + "</p>"
                    + "<div style=\"margin-top: 24px; padding: 12px; background-color: #f8fafc; border-left: 4px solid #0f766e; border-radius: 4px;\">"
                    + "<p style=\"color: #475569; font-size: 13px; margin: 0;\"><strong>Notice:</strong> This reset link will expire in <strong>30 minutes</strong> and can only be used once.</p>"
                    + "</div>"
                    + "<p style=\"color: #94a3b8; font-size: 13px; margin-top: 24px;\">If you did not request a password reset, please ignore this email. Your password will remain unchanged.</p>"
                    + "<hr style=\"border: none; border-top: 1px solid #e2e8f0; margin-top: 24px; margin-bottom: 16px;\" />"
                    + "<p style=\"color: #cbd5e1; font-size: 12px; text-align: center;\">&copy; DengueShield System. All rights reserved.</p>"
                    + "</div>";

            helper.setText(htmlContent, true);
            mailSender.send(message);
            logger.info("Password reset email successfully delivered to {}", recipientEmail);
            return true;
        } catch (MailAuthenticationException e) {
            logger.error("Failed to send password reset email to {}: SMTP Authentication failed. Please check MAIL_USERNAME and verify MAIL_PASSWORD is a valid Gmail App Password. Diagnostic message: {}", recipientEmail, e.getMessage());
            return false;
        } catch (Exception e) {
            logger.error("Failed to send password reset email to {}: Exception [{}] - {}", recipientEmail, e.getClass().getSimpleName(), e.getMessage());
            return false;
        }
    }
}
