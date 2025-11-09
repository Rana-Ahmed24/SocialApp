import { Userdata } from './../../../core/models/userdata.interface';
import {
  Component,
  ElementRef,
  inject,
  OnInit,
  signal,
  viewChild,
  WritableSignal,
} from '@angular/core';
import { initFlowbite, Modal } from 'flowbite';
import { UserdataService } from '../../../core/services/userdata.service';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { PostsService } from '../../../core/services/posts.service';

@Component({
  selector: 'app-create-post',
  imports: [ReactiveFormsModule],
  templateUrl: './create-post.component.html',
  styleUrl: './create-post.component.css',
})
export class CreatePostComponent implements OnInit {
  private readonly userdataService = inject(UserdataService);
  private readonly postService = inject(PostsService);

  saveFile: WritableSignal<File | string> = signal('');
  errMsg: WritableSignal<string> = signal('');
  modal = viewChild<ElementRef>('myModal');

  content: FormControl = new FormControl('', [Validators.required, Validators.maxLength(500)]);

  Userdata: WritableSignal<Userdata> = signal({} as Userdata);
  formdata: FormData = new FormData();
  ngOnInit(): void {
    initFlowbite();
    this.getUserData();
  }

  getUserData() {
    this.userdataService.getUserData().subscribe({
      next: (res: any) => {
        if (res.message && res.user) {
          this.Userdata.set(res);
        } else {
          console.error('Data structure is invalid');
        }
      },

      error: (error) => {
        console.error('Error fetching user data:', error);
      },
    });
  }

  changeImage(e: Event): void {
    const input = e.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.saveFile.set(input.files[0]);
    }
  }

  onSubmit(e: Event): void {
    e.preventDefault();
    if (this.content.valid) {
      this.formdata.append('body', this.content.value);
      if (this.saveFile()) {
        this.formdata.append('image', this.saveFile());
      }
    }
    this.postService.createPost(this.formdata).subscribe({
      next: (res) => {
        if (res.message === 'success') {
          //close modal
          new Modal(this.modal()?.nativeElement).hide();
          //getpostsfunction
          this.postService.getAllPosts();
        }
        this.content.reset();
        this.saveFile.set('');
        this.errMsg.set('');
      },
      error: (error) => {
        this.errMsg.set(error.error);
      },
    });
  }
}
