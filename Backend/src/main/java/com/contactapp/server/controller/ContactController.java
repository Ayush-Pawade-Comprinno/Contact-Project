package com.contactapp.server.controller;

import com.contactapp.server.dto.ContactDTO;
import com.contactapp.server.entity.Contact;
import com.contactapp.server.service.ContactService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/contacts")
@RequiredArgsConstructor
public class ContactController {

    private final ContactService service;

    @GetMapping
    public ResponseEntity<Page<Contact>> getAllContacts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        return ResponseEntity.ok(service.getContacts(PageRequest.of(page, size, Sort.by("id").descending())));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Contact> getContact(@PathVariable Integer id) {
        return ResponseEntity.ok(service.getContact(id));
    }

    @PostMapping
    public ResponseEntity<Void> addContact(@Valid @RequestBody ContactDTO contactDTO) {
        service.createContact(contactDTO);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping
    public ResponseEntity<Void> deleteAllContacts() {
        service.deleteAllContacts();
        return ResponseEntity.ok().build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<Void> updateContact(
            @PathVariable Integer id,
            @Valid @RequestBody ContactDTO contactDTO
    ) {
        service.updateContact(id, contactDTO);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteContact(@PathVariable Integer id) {
        service.deleteContact(id);
        return ResponseEntity.ok().build();
    }
}