import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { PostsService } from '../../../core/services/posts.service';
import { ActivatedRoute } from '@angular/router';
import { Allposts } from '../../../shared/components/s-post/models/allposts.interface';
import { SPostComponent } from '../../../shared/components/s-post/s-post.component';

@Component({
  selector: 'app-profile',
  imports: [SPostComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})
export class ProfileComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly postsService = inject(PostsService);

  postId: WritableSignal<string | null> = signal(null);
  allPosts: WritableSignal<Allposts[]> = signal([]);

  ngOnInit(): void {
    this.getPostId();
    this.getAllPostsByUser();
  }

  getPostId(): void {
    this.activatedRoute.paramMap.subscribe({
      next: (params) => {
        this.postId.set(params.get('id'));
      },
    });
  }

  getAllPostsByUser(): void {
    this.postsService.getUserPosts(this.postId()).subscribe({
      next: (res) => {
        if (res.message === 'success') {
          this.allPosts.set(res.posts);
        }
      },
    });
  }
}
