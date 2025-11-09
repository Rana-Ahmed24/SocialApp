import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { AuthService } from '../../../../../features/components/auth/services/auth.service';
import { UserdataService } from '../../../../services/userdata.service';
import { Userdata } from '../../../../models/userdata.interface';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly userdataService = inject(UserdataService);
  Userdata: WritableSignal<Userdata> = signal({} as Userdata);
  ngOnInit(): void {
    initFlowbite();
    this.getUserData();
  }

  signout() {
    this.authService.logout();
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
}
