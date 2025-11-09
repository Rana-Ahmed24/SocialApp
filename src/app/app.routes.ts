import { Routes } from '@angular/router';
import { MainLayoutComponent } from './core/layouts/main-layout/main-layout.component';
import { TimelineComponent } from './features/components/timeline/timeline.component';
import { ProfileComponent } from './features/components/profile/profile.component';
import { DetailsComponent } from './features/components/details/details.component';
import { ChangeComponent } from './features/components/auth/change/change.component';
import { AuthLayoutComponent } from './core/layouts/auth-layout/auth-layout.component';
import { LoginComponent } from './features/components/auth/login/login.component';
import { RegisterComponent } from './features/components/auth/register/register.component';
import { NotfoundComponent } from './features/components/notfound/notfound.component';
import { authguardGuard } from './core/guards/authguard-guard';
import { isLoggedGuard } from './core/guards/is-logged-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'timeline',
    pathMatch: 'full',
  },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authguardGuard],
    children: [
      {
        path: 'timeline',
        component: TimelineComponent,
        title: 'Timeline Page',
      },
      {
        path: 'profile/:id',
        component: ProfileComponent,
        title: 'Profile Page',
      },
      {
        path: 'details/:id',
        component: DetailsComponent,
        title: 'Details Page',
      },
      {
        path: 'change',
        component: ChangeComponent,
        title: 'Change Password Page',
      },
    ],
  },
  {
    path: '',
    component: AuthLayoutComponent,
    canActivate: [isLoggedGuard],
    children: [
      {
        path: 'login',
        component: LoginComponent,
        title: 'Login Page',
      },
      {
        path: 'register',
        component: RegisterComponent,
        title: 'Register Page',
      },
    ],
  },
  {
    path: '**',
    component: NotfoundComponent,
    title: 'Not Found Page',
  },
];
