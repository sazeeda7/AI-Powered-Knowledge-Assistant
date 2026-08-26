package com.knowledge.assistant.repository;

import com.knowledge.assistant.model.ChatMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ChatMessageRepository extends JpaRepository<ChatMessage, Long> {
    
    List<ChatMessage> findByOrderByTimestampAsc();
    
    List<ChatMessage> findTop20ByOrderByTimestampDesc();
}
