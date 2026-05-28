package com.amrita.portfolio.service;

import com.amrita.portfolio.model.ContactMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
public class ContactNotificationService {

    private static final Logger log = LoggerFactory.getLogger(ContactNotificationService.class);

    private final JavaMailSender mailSender;

    @Value("${portfolio.mail.enabled:false}")
    private boolean mailEnabled;

    @Value("${portfolio.mail.notify-to:}")
    private String notifyTo;

    @Value("${spring.mail.username:}")
    private String fromAddress;

    public ContactNotificationService(@Autowired(required = false) JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    @Async
    public void sendNewContactNotification(ContactMessage saved) {
        if (!mailEnabled || notifyTo == null || notifyTo.isBlank()) {
            return;
        }
        if (mailSender == null) {
            log.warn("Contact email skipped: portfolio.mail.enabled=true but mail is not configured (set spring.mail.*)");
            return;
        }
        if (fromAddress == null || fromAddress.isBlank()) {
            log.warn("Contact email skipped: spring.mail.username is not set");
            return;
        }
        try {
            SimpleMailMessage email = new SimpleMailMessage();
            email.setFrom(fromAddress);
            email.setTo(notifyTo);
            email.setSubject("[Portfolio] Message from " + saved.getName());
            email.setText(buildBody(saved));
            mailSender.send(email);
        } catch (Exception e) {
            log.error("Failed to send contact notification email", e);
        }
    }

    private static String buildBody(ContactMessage saved) {
        StringBuilder sb = new StringBuilder();
        sb.append("You have a new portfolio contact form submission.\n\n");
        sb.append("Name: ").append(saved.getName()).append('\n');
        sb.append("Email: ").append(saved.getEmail()).append('\n');
        sb.append("Time: ").append(saved.getCreatedAt()).append('\n');
        if (saved.getId() != null) {
            sb.append("Record id: ").append(saved.getId()).append('\n');
        }
        sb.append("\n---\n\n");
        sb.append(saved.getMessage());
        return sb.toString();
    }
}
