import { Routes } from '@angular/router';
import { DocumentUploadComponent } from './components/document-upload/document-upload.component';
import { ChatInterfaceComponent } from './components/chat-interface/chat-interface.component';

export const routes: Routes = [
  { path: '', redirectTo: '/upload', pathMatch: 'full' },
  { path: 'upload', component: DocumentUploadComponent },
  { path: 'chat', component: ChatInterfaceComponent },
  { path: '**', redirectTo: '/upload' }
];
