package com.contactapp.server.repository;

import com.contactapp.server.entity.Contact;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.transaction.annotation.Transactional;
import java.util.Optional;

public interface ContactRepository extends JpaRepository<Contact, Integer> {
    Page<Contact> findAllByUserId(Integer userId, Pageable pageable);
    Optional<Contact> findByIdAndUserId(Integer id, Integer userId);

    @Transactional
    void deleteAllByUserId(Integer userId);
}