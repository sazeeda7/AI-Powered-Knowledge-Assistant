# AI-Powered Knowledge Assistant

A full-stack intelligent document management and Q&A system built with Angular frontend and Spring Boot backend, featuring Retrieval-Augmented Generation (RAG) for context-aware AI responses.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Java](https://img.shields.io/badge/Java-17-orange.svg)
![Angular](https://img.shields.io/badge/Angular-18-red.svg)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.0-brightgreen.svg)

## 🌟 Features

### 📄 Document Management
- **Multi-format Support**: Upload PDF, DOC, DOCX, and TXT files
- **Drag-and-drop Interface**: Intuitive file upload experience
- **File Validation**: Automatic type and size validation
- **Document Tracking**: Database-powered document management
- **Secure Storage**: Safe file handling and storage

### 🤖 AI-Powered Q&A
- **Intelligent Responses**: Context-aware answers using RAG
- **Semantic Search**: Advanced retrieval using vector embeddings
- **Chat Interface**: Modern, responsive chat UI
- **Conversation History**: Persistent chat sessions
- **Real-time Feedback**: Typing indicators and status updates

### 🏗️ Architecture
- **Microservices Ready**: Separated frontend and backend
- **RESTful APIs**: Clean API design
- **CORS Enabled**: Seamless frontend-backend communication
- **Docker Support**: Containerized deployment
- **Scalable Design**: Built for growth

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v18 or higher)
- **Java 17** or higher
- **Maven 3.6** or higher
- **OpenAI API Key** (for AI functionality)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/sazeeda7/AI-Powered-Knowledge-Assistant.git
cd AI-Powered-Knowledge-Assistant
```

2. **Start the Backend**
```bash
cd backend
mvn spring-boot:run
```
The backend will start on `http://localhost:8080`

3. **Start the Frontend**
```bash
cd frontend
npm install
npm start
```
The frontend will be available at `http://localhost:4200`

### Docker Deployment

```bash
# Build and start both services
docker-compose up --build
```

## 📁 Project Structure

```
AI-Powered-Knowledge-Assistant/
├── backend/                    # Spring Boot Backend
│   ├── src/main/java/
│   │   └── com/knowledge/assistant/
│   │       ├── config/        # CORS & configuration
│   │       ├── controller/    # REST API controllers
│   │       ├── model/        # Entity models
│   │       ├── repository/    # Data repositories
│   │       └── service/      # Business logic
│   ├── src/main/resources/
│   │   └── application.properties
│   ├── pom.xml
│   └── README.md
├── frontend/                  # Angular Frontend
│   ├── src/app/
│   │   ├── components/       # UI components
│   │   │   ├── chat-interface/
│   │   │   ├── document-upload/
│   │   │   └── navigation/
│   │   ├── services/         # API services
│   │   └── app.config.ts
│   ├── Dockerfile
│   ├── docker-compose.yml
│   └── README.md
└── README.md                 # This file
```

## 🔧 Configuration

### Backend Configuration

Edit `backend/src/main/resources/application.properties`:

```properties
# Server
server.port=8080

# OpenAI API
spring.ai.openai.api-key=your-openai-api-key-here
spring.ai.openai.chat.options.model=gpt-3.5-turbo

# Database
spring.datasource.url=jdbc:h2:mem:knowledge_db
spring.h2.console.enabled=true

# File Upload
spring.servlet.multipart.max-file-size=10MB
app.upload.dir=./uploads

# CORS
cors.allowed-origins=http://localhost:4200
```

### Frontend Configuration

Edit `frontend/src/app/services/knowledge-api.service.ts`:

```typescript
private apiUrl = 'http://localhost:8080/api'; // Backend URL
```

## 📡 API Endpoints

### Health Check
- `GET /api/health` - Service health status

### Document Management
- `POST /api/documents/upload` - Upload document
- `GET /api/documents` - List all documents
- `GET /api/documents/{id}` - Get specific document
- `DELETE /api/documents/{id}` - Delete document

### Chat/Q&A
- `POST /api/chat/ask` - Ask a question
- `GET /api/chat/history` - Get chat history
- `DELETE /api/chat/history` - Clear chat history

## 🎯 Usage

### 1. Upload Documents
- Navigate to the "Upload Documents" page
- Drag and drop files or click to browse
- Supported formats: PDF, DOC, DOCX, TXT
- Maximum file size: 10MB

### 2. Ask Questions
- Navigate to the "Chat Interface" page
- Type your question in the chat input
- Receive context-aware AI responses
- View conversation history

### 3. Manage Documents
- View all uploaded documents
- Delete unwanted documents
- Track upload status and processing

## 🛠️ Technologies

### Frontend
- **Angular 18** - Modern web framework
- **TypeScript** - Type-safe JavaScript
- **RxJS** - Reactive programming
- **HttpClient** - API communication
- **CSS3** - Modern styling

### Backend
- **Spring Boot 3.2** - Java framework
- **Spring AI** - AI integration
- **Spring Data JPA** - Database access
- **H2 Database** - In-memory database
- **Maven** - Build tool
- **Apache POI** - Document processing

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration
- **Git** - Version control

## 🔐 Security Features

- **CORS Configuration** - Controlled cross-origin requests
- **File Type Validation** - Prevents malicious uploads
- **File Size Limits** - Prevents DoS attacks
- **Input Validation** - Protects against injection
- **Error Handling** - Graceful failure management

## 📊 Database

### H2 Console
- **URL**: `http://localhost:8080/h2-console`
- **JDBC URL**: `jdbc:h2:mem:knowledge_db`
- **Username**: `sa`
- **Password**: `password`

### Tables
- `documents` - Stores uploaded document metadata
- `chat_messages` - Stores conversation history

## 🧪 Testing

### Backend Tests
```bash
cd backend
mvn test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 🚢 Deployment

### Manual Deployment

1. **Build Backend**
```bash
cd backend
mvn clean package
java -jar target/knowledge-assistant-backend-1.0.0.jar
```

2. **Build Frontend**
```bash
cd frontend
npm run build
```

3. **Deploy** - Use your preferred hosting service

### Docker Deployment
```bash
docker-compose up -d
```

### Environment Variables
```bash
export OPENAI_API_KEY=your-key
export WEAVIATE_URI=http://localhost:8080
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 Development Roadmap

- [ ] Full RAG implementation with vector database
- [ ] User authentication and authorization
- [ ] Advanced document processing
- [ ] Multi-language support
- [ ] Real-time collaboration features
- [ ] Advanced analytics dashboard
- [ ] Mobile application
- [ ] API rate limiting
- [ ] Caching layer
- [ ] Advanced search filters

## 🐛 Troubleshooting

### Backend Issues
- **Port already in use**: Change `server.port` in `application.properties`
- **Database errors**: Check H2 console connection settings
- **API key issues**: Verify OpenAI API key is valid

### Frontend Issues
- **CORS errors**: Verify backend CORS configuration
- **Build failures**: Clear `.angular` cache and rebuild
- **Connection errors**: Ensure backend is running on port 8080

### Common Solutions
```bash
# Clear Angular cache
rm -rf .angular

# Rebuild backend
mvn clean install

# Reset database
# Delete H2 files and restart backend
```

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Authors

- **Sazeeda** - Initial work

## 🙏 Acknowledgments

- Spring AI team for the excellent framework
- Angular team for the amazing framework
- OpenAI for GPT API
- The open-source community

## 📞 Support

For support, email sazeeda@example.com or open an issue in the repository.

## 🔗 Links

- [Frontend Documentation](./frontend/README.md)
- [Backend Documentation](./backend/README.md)
- [Spring AI Documentation](https://spring.io/projects/spring-ai)
- [Angular Documentation](https://angular.dev)

---

**Built with ❤️ using Angular, Spring Boot, and AI**
