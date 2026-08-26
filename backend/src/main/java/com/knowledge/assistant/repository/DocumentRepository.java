package com.knowledge.assistant.repository;

import com.knowledge.assistant.model.Document;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DocumentRepository extends JpaRepository<Document, Long> {
    
    Optional<Document> findByFilename(String filename);
    
    List<Document> findByProcessedTrue();
    
    List<Document> findByOrderByUploadDateDesc();
    
    boolean existsByFilename(String filename);
}
