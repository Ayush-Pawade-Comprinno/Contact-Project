package com.contactapp.server.service;

import com.contactapp.server.dto.ContactDTO;
import com.contactapp.server.entity.Contact;
import com.contactapp.server.entity.User;
import com.contactapp.server.repository.ContactRepository;
import com.contactapp.server.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ContactService {

    private final ContactRepository contactRepository;
    private final UserRepository userRepository;

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
    }

    public Page<Contact> getContacts(Pageable pageable) {
        return contactRepository.findAllByUserId(getCurrentUser().getId(), pageable);
    }

    public Contact getContact(Integer id) {
        return contactRepository.findByIdAndUserId(id, getCurrentUser().getId())
                .orElseThrow(() -> new RuntimeException("Contact not found"));
    }

    public void createContact(ContactDTO request) {
        var contact = Contact.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .phoneNumber(request.getPhoneNumber())
                .address(request.getAddress())
                .description(request.getDescription())
                .user(getCurrentUser())
                .build();
        contactRepository.save(contact);
    }

    public void updateContact(Integer id, ContactDTO request) {
        var contact = getContact(id);
        contact.setFirstName(request.getFirstName());
        contact.setLastName(request.getLastName());
        contact.setEmail(request.getEmail());
        contact.setPhoneNumber(request.getPhoneNumber());
        contact.setAddress(request.getAddress());
        contact.setDescription(request.getDescription());
        contactRepository.save(contact);
    }

    public void deleteContact(Integer id) {
        var contact = getContact(id);
        contactRepository.delete(contact);
    }

    public void deleteAllContacts() {
        contactRepository.deleteAllByUserId(getCurrentUser().getId());
    }
}