import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { CandidateListComponent } from './features/candidates/candidate-list/candidate-list.component';
import { CandidateFormComponent } from './features/candidates/candidate-form/candidate-form.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'candidates', component: CandidateListComponent, canActivate: [authGuard] },
  { path: 'candidates/new', component: CandidateFormComponent, canActivate: [authGuard] },
  { path: 'candidates/:id/edit', component: CandidateFormComponent, canActivate: [authGuard] },
  { path: '', redirectTo: 'candidates', pathMatch: 'full' },
  { path: '**', redirectTo: 'candidates' }
];
