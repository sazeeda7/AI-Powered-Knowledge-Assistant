import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KnowledgeApiService } from '../../services/knowledge-api.service';

@Component({
  selector: 'app-document-upload',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './document-upload.component.html',
  styleUrls: ['./document-upload.component.css']
})
export class DocumentUploadComponent {
  selectedFile: File | null = null;
  isUploading = false;
  uploadMessage = '';
  uploadSuccess = false;
  backendConnected = false;
  checkingConnection = false;

  constructor(private knowledgeApiService: KnowledgeApiService) {
    this.checkBackendConnection();
  }

  checkBackendConnection(): void {
    this.checkingConnection = true;
    this.uploadMessage = '';
    this.knowledgeApiService.testConnection().subscribe({
      next: (response) => {
        // Consider it connected if we get any response (even 404 means server is there)
        this.backendConnected = true;
        this.checkingConnection = false;
      },
      error: (error) => {
        // If we get an error response, the server is still running
        if (error.status && error.status > 0) {
          this.backendConnected = true;
        } else {
          this.backendConnected = false;
          this.uploadMessage = 'Warning: Backend server not detected. Please ensure Spring Boot backend is running on http://localhost:8080';
          this.uploadSuccess = false;
        }
        this.checkingConnection = false;
      }
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      this.uploadMessage = '';
      this.uploadSuccess = false;
    }
  }

  onUpload(): void {
    if (!this.selectedFile) {
      this.uploadMessage = 'Please select a file first.';
      this.uploadSuccess = false;
      return;
    }

    this.isUploading = true;
    this.uploadMessage = 'Uploading document...';
    this.uploadSuccess = false;

    this.knowledgeApiService.uploadDocument(this.selectedFile).subscribe({
      next: (response) => {
        this.isUploading = false;
        this.uploadMessage = 'Document uploaded successfully!';
        this.uploadSuccess = true;
        this.selectedFile = null;
        // Reset file input
        const fileInput = document.getElementById('fileInput') as HTMLInputElement;
        if (fileInput) {
          fileInput.value = '';
        }
      },
      error: (error) => {
        this.isUploading = false;
        console.error('Upload error:', error);
        
        let errorMessage = 'Error uploading document: ';
        if (error.status === 0) {
          errorMessage += 'Cannot connect to backend server. Please ensure the Spring Boot backend is running on http://localhost:8080';
        } else if (error.status === 404) {
          errorMessage += 'Upload endpoint not found. Please check backend API configuration.';
        } else if (error.status === 415) {
          errorMessage += 'Unsupported file type. Please upload PDF, DOC, DOCX, or TXT files.';
        } else if (error.status === 413) {
          errorMessage += 'File too large. Please upload a smaller file.';
        } else {
          errorMessage += error.message || `Server error (${error.status})`;
        }
        
        this.uploadMessage = errorMessage;
        this.uploadSuccess = false;
      }
    });
  }

  onCancel(): void {
    this.selectedFile = null;
    this.uploadMessage = '';
    this.uploadSuccess = false;
    const fileInput = document.getElementById('fileInput') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  }

  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  }
}
