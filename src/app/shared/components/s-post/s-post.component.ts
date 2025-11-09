import {
  Component,
  inject,
  input,
  InputSignal,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { Allposts, Comment } from './models/allposts.interface';
import { DatePipe } from '@angular/common';
import { SCommentComponent } from '../s-comment/s-comment.component';
import { CreatecommentsComponent } from './components/createcomments/createcomments.component';
import { CommentsService } from '../../../core/services/comments.service';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PostsService } from '../../../core/services/posts.service';

@Component({
  selector: 'app-s-post',
  imports: [DatePipe, SCommentComponent, ReactiveFormsModule, RouterLink],
  templateUrl: './s-post.component.html',
  styleUrl: './s-post.component.css',
})
export class SPostComponent implements OnInit {
  post: InputSignal<Allposts> = input({} as Allposts);
  private readonly CommentsService = inject(CommentsService);
  private readonly postsService = inject(PostsService);

  commentContent: FormControl = new FormControl('', Validators.required);

  commentPost: WritableSignal<Comment[]> = signal([]);

  ngOnInit(): void {
    this.commentPost.set(this.post().comments);
    this.getUserPosts();
  }

  onSubmit(e: Event): void {
    e.preventDefault();
    if (this.commentContent.valid) {
      const commentData = {
        content: this.commentContent.value,
        post: this.post().id,
      };
      this.CommentsService.createComment(commentData).subscribe({
        next: (response) => {
          this.commentPost.set(response.comments.reverse());
          this.commentContent.reset();
        },
        error: (error) => {
          console.error('Error creating comment', error);
        },
      });
    }
  }

  getUserPosts(): void {
    this.postsService.getUserPosts(this.post().user._id).subscribe({
      next: (response) => {
        console.log(response);
      },
      error: (error) => {
        console.error('Error fetching user posts', error);
      },
    });
  }
}
