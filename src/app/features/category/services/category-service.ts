import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { AddCategoryRequest } from '../models/category.model';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private http = inject(HttpClient);
  private apiBaseUrl = 'https://localhost:7235';

  addCategoryStatus = signal<'idle' | 'loading' | 'success' | 'error'>('idle'); 
  // Signal to track the status of adding a category, default is 'idle'

  addCategory(category: AddCategoryRequest) {
    this.addCategoryStatus.set('loading'); // Set status to 'loading' when the request starts
    this.http.post<void>(`${this.apiBaseUrl}/api/categories`, category)
    .subscribe({
      next: () => {
        this.addCategoryStatus.set('success'); // Set status to 'success' on successful completion
        console.log('Category added successfully');
      },
      error: (error) => {
        console.error('Error adding category:', error);
      }
    });
  }
}
