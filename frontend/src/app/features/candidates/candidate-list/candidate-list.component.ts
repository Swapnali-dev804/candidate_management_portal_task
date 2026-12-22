
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';

import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { Candidate, CandidateService, Skill } from '../../../core/services/candidate.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-candidate-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ReactiveFormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatToolbarModule,
    MatIconModule,
    MatSnackBarModule
  ],
  templateUrl: './candidate-list.component.html',
  styleUrl: './candidate-list.component.scss'
})
export class CandidateListComponent implements OnInit {

  displayedColumns = [
    'name',
    'email',
    'experience',
    'skills',
    'status',
    'actions'
  ];

  candidates: Candidate[] = [];

  totalItems = 0;
  page = 0;
  pageSize = 10;
  loading = false;

  search = new FormControl('');
  status = new FormControl('');

  constructor(
    private service: CandidateService,
    private auth: AuthService,
    private router: Router,
    private snack: MatSnackBar
  ) {}

  ngOnInit() {

    this.load();

    this.search.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged()
      )
      .subscribe(() => {
        this.page = 0;
        this.load();
      });

    this.status.valueChanges.subscribe(() => {
      this.page = 0;
      this.load();
    });

  }

  load() {

    this.loading = true;

    this.service.getCandidates({
      page: this.page + 1,
      limit: this.pageSize,
      search: this.search.value || undefined,
      status: this.status.value || undefined
    }).subscribe({

      next: result => {
        this.candidates = result.data;
        this.totalItems = result.pagination.totalItems;
        this.loading = false;
      },

      error: () => {
        this.loading = false;
        this.snack.open(
          'Could not load candidates',
          'Close',
          { duration: 3000 }
        );
      }

    });

  }

  pageChanged(event: PageEvent) {
    this.page = event.pageIndex;
    this.pageSize = event.pageSize;
    this.load();
  }

  remove(candidate: Candidate) {

    if (!confirm(`Delete ${candidate.firstName} ${candidate.lastName}?`)) {
      return;
    }

    this.service.delete(candidate.id).subscribe({

      next: () => {
        this.snack.open('Candidate deleted', 'Close', {
          duration: 2500
        });
        this.load();
      },

      error: err => {
        this.snack.open(
          err.error?.message || 'Delete failed',
          'Close',
          { duration: 3000 }
        );
      }

    });

  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  get authName() {
    return this.auth.getUser()?.name || '';
  }

  get isAdmin() {
    return this.auth.getUser()?.role === 'ADMIN';
  }

  // Convert candidate skills into comma-separated text
  getSkillNames(skills: Skill[] | undefined): string {
    return skills?.map(skill => skill.name).join(', ') || '-';
  }

}
