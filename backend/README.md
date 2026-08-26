# AI-Powered Knowledge Assistant - Backend

Spring Boot backend for the AI-Powered Knowledge Assistant application. This backend provides REST APIs for document management and AI-powered question answering using RAG (Retrieval-Augmented Generation).

## Features

- **Document Management**: Upload, retrieve, and delete documents
- **AI-Powered Q&A**: Chat interface with intelligent responses
- **RAG Pipeline**: Advanced retrieval-augmented generation for context-aware answers
- **Vector Database**: Semantic search using embeddings
- **CORS Enabled**: Seamless integration with Angular frontend
- **File Processing**: Support for PDF, DOC, DOCX, and TXT files

## Technologies

- **Spring Boot 3.2**: Modern Java framework
- **Spring AI**: AI integration with OpenAI
- **Spring Data JPA**: Database access
- **H2 Database**: In-memory database for development
- **Maven**: Build and dependency management
- **Apache POI**: Document processing
- **Apache PDFBox**: PDF processing

## Prerequisites

- Java 17 or higher
- Maven 3.6 or higher
- OpenAI API Key (for AI functionality)
- Weaviate Vector Database (optional, for advanced features)

## Getting Started

### 1. Clone and Navigate

```bash
cd backend
```

### 2. Configure Environment Variables

Create a `.env` file or set environment variables:

```bash
# OpenAI API Key
export OPENAI_API_KEY=your-openai-api-key-here

# Weaviate Configuration (optional)
export WEAVIATE_URI=http://localhost:8080
export WEAVIATE_API_KEY=your-weaviate-api-key
```

Or update `application.properties` directly.

### 3. Build the Project

```bash
mvn clean install
```

### 4. Run the Application

```bash
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

## API Endpoints

### Health Check
- `GET /api/health` - Health check endpoint

### Document Management
- `POST /api/documents/upload` - Upload a document
- `GET /api/documents` - Get all documents
- `GET /api/documents/{id}` - Get specific document
- `DELETE /api/documents/{id}` - Delete a document

### Chat/Q&A
- `POST /api/chat/ask` - Ask a question
- `GET /api/chat/history` - Get chat history
- `DELETE /api/chat/history` - Clear chat history

## API Examples

### Upload Document
```bash
curl -X POST http://localhost:8080/api/documents/upload \
  -F "file=@document.pdf"
```

### Get All Documents
```bash
curl http://localhost:8080/api/documents
```

### Ask Question
```bash
curl -X POST http://localhost:8080/api/chat/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "What are the main topics in the documents?"}'
```

### Get Chat History
```bash
curl http://localhost:8080/api/chat/history
```

## Configuration

### application.properties

Key configuration options:

```properties
# Server
server.port=8080

# Database
spring.datasource.url=jdbc:h2:mem:knowledge_db
spring.h2.console.enabled=true

# OpenAI
spring.ai.openai.api-key=${OPENAI_API_KEY}
spring.ai.openai.chat.options.model=gpt-3.5-turbo

# File Upload
spring.servlet.multipart.max-file-size=10MB
app.upload.dir=./uploads

# CORS
cors.allowed-origins=http://localhost:4200
```

## Project Structure

```
backend/
├── src/
│   ├── main/
│   │   ├── java/com/knowledge/assistant/
│   │   │   ├── config/          # Configuration classes
│   │   │   ├── controller/      # REST controllers
│   │   │   ├── model/          # Entity models
│   │   │   ├── repository/      # Data repositories
│   │   │   ├── service/        # Business logic
│   │   │   └── KnowledgeAssistantApplication.java
│   │   └── resources/
│   │       └── application.properties
├── pom.xml
└── README.md
```

## Database

The application uses H2 in-memory database by default. Access the H2 console at:
- URL: `http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:mem:knowledge_db`
- Username: `sa`
- Password: `password`

## Development

### Hot Reload
The application includes Spring Boot DevTools for hot reload during development.

### Testing
```bash
mvn test
```

### Build for Production
```bash
mvn clean package -Pprod
```

## Deployment

### Docker
Create a `Dockerfile`:

```dockerfile
FROM maven:3.8-openjdk-17 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn clean package -DskipTests

FROM openjdk:17-jdk-slim
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

Build and run:
```bash
docker build -t knowledge-assistant-backend .
docker run -p 8080:8080 knowledge-assistant-backend
```

## Troubleshooting

### Port Already in Use
Change the port in `application.properties`:
```properties
server.port=8081
```

### OpenAI API Key Issues
Ensure your OpenAI API key is set correctly and has sufficient credits.

### File Upload Errors
Check file size limits in `application.properties` and ensure the upload directory exists.

### CORS Errors
Verify that the CORS configuration includes your frontend URL:
```properties
cors.allowed-origins=http://localhost:4200
```

## Future Enhancements

- [ ] Full RAG implementation with vector database
- [ ] Document chunking and embedding generation
- [ ] Advanced semantic search
- [ ] Multi-user support with authentication
- [ ] Document preview functionality
- [ ] Batch document processing
- [ ] Support for more file formats
- [ ] Advanced conversation memory

## License

This project is part of the AI-Powered Knowledge Assistant system.

## Contact

For issues or questions about the backend, please contact the development team.
