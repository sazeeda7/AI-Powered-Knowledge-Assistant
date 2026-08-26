# AI-Powered Knowledge Assistant - Frontend

Angular + TypeScript frontend for the AI-Powered Knowledge Assistant application. This frontend provides a user interface for document upload and AI-powered question answering using RAG (Retrieval-Augmented Generation).

## Features

- **Document Upload Interface**: Upload PDF, Word, or text files to build your knowledge base
- **Chat Interface**: Interactive Q&A interface powered by AI and RAG
- **Responsive Design**: Mobile-friendly UI with modern styling
- **Real-time Communication**: Seamless integration with Spring Boot backend
- **Type Safety**: Built with TypeScript for enhanced development experience

## Technologies

- **Angular 18**: Modern web framework with standalone components
- **TypeScript**: Type-safe JavaScript for better code quality
- **RxJS**: Reactive programming for async operations
- **HttpClient**: Angular's HTTP client for API communication
- **CSS3**: Modern styling with responsive design
- **Docker**: Containerized deployment

## Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)
- Angular CLI (installed globally or via npx)

## Getting Started

### Installation

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

### Development

1. **Start the development server:**
   ```bash
   npm start
   ```
   The application will be available at `http://localhost:4200`

2. **Build for development:**
   ```bash
   npm run build:dev
   ```

3. **Watch mode for development:**
   ```bash
   npm run watch
   ```

### Production Build

1. **Build for production:**
   ```bash
   npm run build
   ```
   The optimized build will be in the `dist/` directory.

### Docker Deployment

1. **Build and run with Docker Compose:**
   ```bash
   docker-compose up --build
   ```
   The application will be available at `http://localhost:80`

2. **Build Docker image:**
   ```bash
   docker build -t knowledge-assistant-frontend .
   ```

3. **Run Docker container:**
   ```bash
   docker run -p 80:80 knowledge-assistant-frontend
   ```

## Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── chat-interface/          # Q&A chat component
│   │   │   ├── document-upload/          # Document upload component
│   │   │   └── navigation/              # Navigation bar component
│   │   ├── services/
│   │   │   └── knowledge-api.service.ts # API communication service
│   │   ├── app.component.ts             # Root component
│   │   ├── app.config.ts                # Application configuration
│   │   └── app.routes.ts                # Routing configuration
│   ├── index.html                       # HTML entry point
│   └── main.ts                          # Application bootstrap
├── Dockerfile                           # Docker configuration
├── docker-compose.yml                   # Docker Compose configuration
├── nginx.conf                           # Nginx configuration
└── package.json                         # Dependencies and scripts
```

## Configuration

### API Configuration

Update the API base URL in `src/app/services/knowledge-api.service.ts`:

```typescript
private apiUrl = 'http://localhost:8080/api'; // Change to your backend URL
```

### Environment Configuration

For different environments, you can create environment files:

- `src/environments/environment.ts` - Development
- `src/environments/environment.prod.ts` - Production

## Components

### Document Upload Component

Located at `src/app/components/document-upload/`

- Handles file selection and upload
- Supports PDF, DOC, DOCX, and TXT files
- Provides upload progress and status feedback
- File size formatting and validation

### Chat Interface Component

Located at `src/app/components/chat-interface/`

- Real-time chat interface for Q&A
- Message history management
- Loading states and typing indicators
- Suggested questions for new users
- Responsive design for mobile devices

### Navigation Component

Located at `src/app/components/navigation/`

- Top navigation bar
- Active route highlighting
- Responsive mobile menu
- Branding and links

## API Integration

The frontend communicates with the Spring Boot backend via REST API:

### Document Upload
- `POST /api/documents/upload` - Upload document
- `GET /api/documents` - Get all documents
- `DELETE /api/documents/{id}` - Delete document

### Chat Functionality
- `POST /api/chat/ask` - Ask a question
- `GET /api/chat/history` - Get chat history
- `DELETE /api/chat/history` - Clear chat history

## Styling

The application uses:
- CSS custom properties for theming
- Responsive design with media queries
- Modern card-based UI
- Smooth animations and transitions
- Accessible color contrasts

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Tips

1. **Code Style**: Follow Angular style guide
2. **Type Safety**: Leverage TypeScript features
3. **Component Structure**: Use standalone components
4. **Reactive Programming**: Use RxJS for async operations
5. **Error Handling**: Implement proper error handling in services

## Troubleshooting

### Port Already in Use
If port 4200 is already in use:
```bash
npm start -- --port 4300
```

### Build Errors
Clear the Angular cache:
```bash
rm -rf .angular
npm start
```

### Docker Issues
Rebuild the Docker image:
```bash
docker-compose down
docker-compose build --no-cache
docker-compose up
```

## Future Enhancements

- [ ] User authentication and authorization
- [ ] Document management dashboard
- [ ] Advanced search functionality
- [ ] Export chat history
- [ ] Multi-language support
- [ ] Dark mode theme
- [ ] File preview functionality
- [ ] Batch document upload

## License

This project is part of the AI-Powered Knowledge Assistant system.

## Contact

For issues or questions about the frontend, please contact the development team.
