package com.knowledge.assistant.service;

import com.knowledge.assistant.model.ChatMessage;
import com.knowledge.assistant.repository.ChatMessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class ChatService {

    @Autowired
    private ChatMessageRepository chatMessageRepository;

    @Value("${spring.ai.openai.api-key}")
    private String openaiApiKey;

    // For now, we'll implement a basic version without full RAG
    // This can be enhanced with proper Spring AI integration later
    public String processQuestion(String question) {
        // Save user message
        ChatMessage userMessage = new ChatMessage(question, "user");
        chatMessageRepository.save(userMessage);

        // Generate response (placeholder - replace with actual AI/RAG implementation)
        String response = generateResponse(question);

        // Save assistant message
        ChatMessage assistantMessage = new ChatMessage(response, "assistant");
        assistantMessage.setContext("Basic response context");
        chatMessageRepository.save(assistantMessage);

        return response;
    }

    private String generateResponse(String question) {
        // This is a placeholder implementation
        // In a real implementation, this would use Spring AI with RAG
        
        if (question.toLowerCase().contains("hello") || question.toLowerCase().contains("hi")) {
            return "Hello! I'm your AI Knowledge Assistant. How can I help you today?";
        }
        
        if (question.toLowerCase().contains("what can you do")) {
            return "I can help you find information from your uploaded documents. Upload some documents first, then ask me questions about their content. I use advanced AI to provide accurate, context-aware answers.";
        }
        
        if (question.toLowerCase().contains("document") || question.toLowerCase().contains("upload")) {
            return "You can upload documents using the Upload Documents page. I support PDF, DOC, DOCX, and TXT files. Once uploaded, I'll process them and you can ask questions about their content.";
        }
        
        // Default response indicating the need for document upload
        return "I'd be happy to help with that! However, I need you to upload some documents first so I can provide context-aware answers. Please use the Upload Documents page to add your knowledge base, then ask your question again.";
    }

    public List<ChatMessage> getChatHistory() {
        return chatMessageRepository.findTop20ByOrderByTimestampDesc();
    }

    public void clearChatHistory() {
        chatMessageRepository.deleteAll();
    }

    public Map<String, Object> askQuestion(String question) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            String answer = processQuestion(question);
            response.put("success", true);
            response.put("answer", answer);
            response.put("timestamp", java.time.LocalDateTime.now().toString());
        } catch (Exception e) {
            response.put("success", false);
            response.put("error", "Error processing question: " + e.getMessage());
        }
        
        return response;
    }
}
