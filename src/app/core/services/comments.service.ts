import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class CommentsService {
  private readonly httpClient = inject(HttpClient);

  createComment(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + 'comments', data);
  }

  getPostComment(postId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `posts/${postId}/comments`);
  }
}
