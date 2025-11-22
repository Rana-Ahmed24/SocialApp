import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  private readonly httpClient = inject(HttpClient);

  createPost(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + 'posts', data);
  }

  getAllPosts(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + 'posts?limit=50');
  }

  getUserPosts(userId: string | null): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `users/${userId}/posts?limit=2`);
  }

  getSinglePost(postId: string | null): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `posts/${postId}`);
  }

  updatePost(postId: string | null, data: object): Observable<any> {
    return this.httpClient.put(environment.baseUrl + `posts/${postId}`, data);
  }

  deletePost(postId: string | null): Observable<any> {
    return this.httpClient.delete(environment.baseUrl + `posts/${postId}`);
  }
}
