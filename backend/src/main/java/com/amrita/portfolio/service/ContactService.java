package com.amrita.portfolio.service;

import com.amrita.portfolio.dto.ContactRequest;
import com.amrita.portfolio.model.ContactMessage;
import com.amrita.portfolio.repository.ContactRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;

@Service
public class ContactService {

    private final ContactRepository contactRepository;
    private final ContactNotificationService contactNotificationService;

    public ContactService(
            ContactRepository contactRepository,
            ContactNotificationService contactNotificationService) {
        this.contactRepository = contactRepository;
        this.contactNotificationService = contactNotificationService;
    }

    public ContactMessage save(ContactRequest request) {
        ContactMessage message = new ContactMessage();
        message.setName(request.name().trim());
        message.setEmail(request.email().trim());
        message.setMessage(request.message().trim());
        message.setCreatedAt(Instant.now());
        ContactMessage saved = contactRepository.save(message);
        contactNotificationService.sendNewContactNotification(saved);
        return saved;
    }
}
