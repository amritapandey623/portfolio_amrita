package com.amrita.portfolio.service;

import com.amrita.portfolio.model.About;
import com.amrita.portfolio.repository.AboutRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AboutService {

    private final AboutRepository aboutRepository;

    public AboutService(AboutRepository aboutRepository) {
        this.aboutRepository = aboutRepository;
    }

    public Optional<About> findFirst() {
        return aboutRepository.findAll().stream().findFirst();
    }
}
