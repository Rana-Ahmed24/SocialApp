import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { CreatePostComponent } from '../../../shared/components/create-post/create-post.component';
import { SPostComponent } from '../../../shared/components/s-post/s-post.component';
import { PostsService } from '../../../core/services/posts.service';
import { Allposts } from '../../../shared/components/s-post/models/allposts.interface';

@Component({
  selector: 'app-timeline',
  imports: [CreatePostComponent, SPostComponent],
  templateUrl: './timeline.component.html',
  styleUrl: './timeline.component.css',
})
export class TimelineComponent implements OnInit {
  private readonly postsService = inject(PostsService);

  allPosts: WritableSignal<Allposts[]> = signal([]);
  ngOnInit() {
    this.getAllPosts();
  }

  getAllPosts() {
    this.postsService.getAllPosts().subscribe({
      next: (res) => {
        this.allPosts.set(res.posts);
      },
      error: (err) => {
        console.error('Error fetching posts:', err);
      },
    });
  }
}
