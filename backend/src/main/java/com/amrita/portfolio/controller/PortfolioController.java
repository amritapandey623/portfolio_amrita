package com.amrita.portfolio.controller;

import com.amrita.portfolio.dto.ContactRequest;
import com.amrita.portfolio.model.About;
import com.amrita.portfolio.model.ContactMessage;
import com.amrita.portfolio.model.Project;
import com.amrita.portfolio.model.Skill;
import com.amrita.portfolio.service.AboutService;
import com.amrita.portfolio.service.ContactService;
import com.amrita.portfolio.service.ProjectService;
import com.amrita.portfolio.service.SkillService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class PortfolioController {

    private final ProjectService projectService;
    private final SkillService skillService;
    private final AboutService aboutService;
    private final ContactService contactService;

    public PortfolioController(
            ProjectService projectService,
            SkillService skillService,
            AboutService aboutService,
            ContactService contactService) {
        this.projectService = projectService;
        this.skillService = skillService;
        this.aboutService = aboutService;
        this.contactService = contactService;
    }

    @GetMapping("/projects")
    public List<Project> listProjects() {
        return projectService.findAll();
    }

    @GetMapping("/skills")
    public List<Skill> listSkills() {
        return skillService.findAll();
    }

    @GetMapping("/about")
    public ResponseEntity<About> getAbout() {
        return aboutService.findFirst()
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.ok(fallbackAbout()));
    }

    @PostMapping("/contact")
    public ResponseEntity<ContactMessage> submitContact(@Valid @RequestBody ContactRequest body) {
        ContactMessage saved = contactService.save(body);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    private static About fallbackAbout() {
        About about = new About();
        about.setBio("Full-stack developer crafting polished web experiences with React and Spring Boot.");
        about.setResumeLink("");
        return about;
    }
}
