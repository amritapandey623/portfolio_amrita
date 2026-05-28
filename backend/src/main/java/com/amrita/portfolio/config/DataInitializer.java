package com.amrita.portfolio.config;

import com.amrita.portfolio.model.About;
import com.amrita.portfolio.model.Project;
import com.amrita.portfolio.model.Skill;
import com.amrita.portfolio.repository.AboutRepository;
import com.amrita.portfolio.repository.ProjectRepository;
import com.amrita.portfolio.repository.SkillRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class DataInitializer {

    private static final String LEGACY_CHATBOT_GITHUB = "https://github.com/amritapandey623/Chatbot.git";

    private final ProjectRepository projectRepository;
    private final SkillRepository skillRepository;
    private final AboutRepository aboutRepository;

    public DataInitializer(
            ProjectRepository projectRepository,
            SkillRepository skillRepository,
            AboutRepository aboutRepository) {
        this.projectRepository = projectRepository;
        this.skillRepository = skillRepository;
        this.aboutRepository = aboutRepository;
    }

    @Bean
    CommandLineRunner seedPortfolioData() {
        return args -> {
            syncAbout();
            syncSkills();
            syncProjects();
        };
    }

    private void syncAbout() {
        String bio = """
                B.Tech Computer Science & Engineering student at KIPM College Of Engineering
                and Technology (CGPA 8.5) with strong software engineering and algorithmic
                skills. Quick learner with foundations in data structures, algorithms,
                operating systems, and DBMS. Skilled in C/C++, Java, Spring Boot, HTML, CSS,
                React, MySQL, and MongoDB — passionate about full-stack development with Java.

                Junior Java Developer at Yuva Intern: built scalable Java applications using
                OOP, improved reliability through debugging and code reviews, and applied
                clean coding standards for maintainability.
                """.stripIndent();
        aboutRepository.findFirstByOrderByIdAsc()
                .map(existing -> {
                    existing.setBio(bio);
                    existing.setResumeLink("");
                    return aboutRepository.save(existing);
                })
                .orElseGet(() -> {
                    About about = new About();
                    about.setBio(bio);
                    about.setResumeLink("");
                    return aboutRepository.save(about);
                });
    }

    private void syncSkills() {
        skillRepository.deleteAll();
        skillRepository.saveAll(List.of(
                skill("Java & Spring Boot", 90),
                skill("React.js & JavaScript", 86),
                skill("HTML, CSS & Tailwind", 84),
                skill("REST APIs · MySQL · MongoDB", 85),
                skill("Data Structures & Algorithms", 87),
                skill("Git & GitHub · VS Code · IntelliJ", 82)));
    }

    private void syncProjects() {
        upsertProject(
                "Chatbot",
                "Conversational chatbot project focused on clean interactions and quick replies.",
                List.of("Java", "Spring Boot"),
                LEGACY_CHATBOT_GITHUB,
                "",
                "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&q=80");
        upsertProject(
                "Ai Auto-Category And Tag Generator",
                "Tool to automatically generate categories and tags from content to speed up publishing workflows.",
                List.of("AI", "NLP"),
                "https://github.com/amritapandey623/Ai-Auto-Category-And-Tag-Generator.git",
                "",
                "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=1200&q=80");
        upsertProject(
                "Shree Divine Aarti",
                "A devotional app experience for reading and exploring aarti content with a simple, calm UI.",
                List.of("Java", "Android"),
                "https://github.com/amritapandey623/Shree.git",
                "",
                "https://images.unsplash.com/photo-1501084291732-13b1ba8f0ebc?w=1200&q=80");

        upsertProject(
                "Netflix Clone",
                "Streaming-inspired landing experience built with semantic HTML and CSS — "
                        + "hero layout, rows, gradients, and responsive sections modeled after Netflix.",
                List.of("HTML", "CSS"),
                "https://github.com/amritapandey623/netflix-clone.git",
                "",
                "https://images.unsplash.com/photo-1574267432553-e6231a5a8105?w=1200&q=80");
        upsertProject(
                "Password Generator",
                "Create React App utility to generate strong passwords with customizable length "
                        + "and character options — focused on clarity and safe defaults.",
                List.of("React", "JavaScript", "CSS"),
                "https://github.com/amritapandey623/Password-Generator.git",
                "",
                "https://images.unsplash.com/photo-1614064641938-3bbee52945c7?w=1200&q=80");
        upsertProject(
                "Weather App",
                "Simple weather application using Spring Boot — backend APIs and a clean UI "
                        + "for checking conditions and forecasts.",
                List.of("Spring Boot", "Java", "HTML", "CSS"),
                "https://github.com/amritapandey623/WeatherApp.git",
                "",
                "https://images.unsplash.com/photo-1504608524841-42fe6f032a4a?w=1200&q=80");
    }

    private void upsertProject(
            String title,
            String description,
            List<String> techStack,
            String githubLink,
            String liveLink,
            String image) {
        projectRepository
                .findByGithubLink(githubLink)
                .map(existing -> {
                    existing.setTitle(title);
                    existing.setDescription(description);
                    existing.setTechStack(techStack);
                    existing.setGithubLink(githubLink);
                    existing.setLiveLink(liveLink);
                    existing.setImage(image);
                    return projectRepository.save(existing);
                })
                .orElseGet(() -> {
                    Project p = new Project();
                    p.setTitle(title);
                    p.setDescription(description);
                    p.setTechStack(techStack);
                    p.setGithubLink(githubLink);
                    p.setLiveLink(liveLink);
                    p.setImage(image);
                    return projectRepository.save(p);
                });
    }

    private static Skill skill(String name, int level) {
        Skill s = new Skill();
        s.setName(name);
        s.setLevel(level);
        return s;
    }
}
