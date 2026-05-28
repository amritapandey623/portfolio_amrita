package com.amrita.portfolio.repository;

import com.amrita.portfolio.model.About;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

public interface AboutRepository extends MongoRepository<About, String> {

    Optional<About> findFirstByOrderByIdAsc();
}
