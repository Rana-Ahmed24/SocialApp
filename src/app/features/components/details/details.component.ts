import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PostsService } from '../../../core/services/posts.service';
import { Allposts } from '../../../shared/components/s-post/models/allposts.interface';
import { SPostComponent } from '../../../shared/components/s-post/s-post.component';

@Component({
  selector: 'app-details',
  imports: [SPostComponent],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css',
})
export class DetailsComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly postsService = inject(PostsService);

  postId: WritableSignal<string | null> = signal(null);
  post: WritableSignal<Allposts> = signal({} as Allposts);

  ngOnInit(): void {
    this.getPostId();
    this.getSinglePost();
  }

  getPostId(): void {
    this.activatedRoute.paramMap.subscribe({
      next: (params) => {
        this.postId.set(params.get('id'));
      },
    });
  }

  getSinglePost(): void {
    this.postsService.getSinglePost(this.postId()).subscribe({
      next: (res) => {
        console.log(res);
        if (res.message === 'success') {
          this.post.set(res.post);
        }
      },
    });
  }
}
