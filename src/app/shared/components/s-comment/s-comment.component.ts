import { Component, input, InputSignal, signal, WritableSignal } from '@angular/core';
import { Comment } from '../s-post/models/allposts.interface';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-s-comment',
  imports: [DatePipe],
  templateUrl: './s-comment.component.html',
  styleUrl: './s-comment.component.css',
})
export class SCommentComponent {
  comment: InputSignal<Comment> = input.required();
}
