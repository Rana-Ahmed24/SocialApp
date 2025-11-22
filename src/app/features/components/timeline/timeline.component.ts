import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { CreatePostComponent } from '../../../shared/components/create-post/create-post.component';
import { SPostComponent } from '../../../shared/components/s-post/s-post.component';
import { PostsService } from '../../../core/services/posts.service';
import { Allposts } from '../../../shared/components/s-post/models/allposts.interface';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';

@Component({
  selector: 'app-timeline',
  imports: [CreatePostComponent, InfiniteScrollModule, SPostComponent],
  templateUrl: './timeline.component.html',
  styleUrl: './timeline.component.css',
})
export class TimelineComponent implements OnInit {
  private readonly postsService = inject(PostsService);
  loading: boolean = false;
  page: number = 1;

  allPosts: WritableSignal<Allposts[]> = signal([]);
  ngOnInit() {
    this.getAllPosts();
  }

  getAllPosts() {
    this.loading = true;
    this.postsService.getAllPosts().subscribe({
      next: (res) => {
        this.allPosts.set(res.posts);
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching posts:', err);
        this.loading = false;
      },
    });
  }
}
