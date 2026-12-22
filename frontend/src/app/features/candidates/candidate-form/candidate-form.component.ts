
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { ActivatedRoute, Router } from '@angular/router';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import {
  CandidateService,
  CandidatePayload,
  Skill
} from '../../../core/services/candidate.service';

import { SkillService } from '../../../core/services/skill.service';

@Component({
  selector: 'app-candidate-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: './candidate-form.component.html',
  styleUrl: './candidate-form.component.scss'
})
export class CandidateFormComponent implements OnInit {

  skills: Skill[] = [];
  candidateId?: number;
  saving = false;

  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private skillsApi: SkillService,
    private candidates: CandidateService,
    private route: ActivatedRoute,
    public router: Router,
    private snack: MatSnackBar
  ) {

    this.form = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.minLength(10)]],
      experience: [0, [Validators.required, Validators.min(0)]],
      currentCompany: [''],
      status: ['ACTIVE', Validators.required],
      skillIds: this.fb.control<number[]>([], Validators.required)
    });

  }

  ngOnInit() {

    // Load available skills
    this.skillsApi.getAll().subscribe({
      next: result => {
        this.skills = result.data;
      },
      error: () => {
        this.snack.open('Could not load skills', 'Close');
      }
    });

    // Check whether this is edit mode
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (id) {

      this.candidateId = id;

      this.candidates.getById(id).subscribe({

        next: ({ data }) => {

          this.form.patchValue({
            ...data,
            skillIds: data.skills.map(s => s.id),
            experience: Number(data.experience),
            currentCompany: data.currentCompany || ''
          });

        },

        error: () => {
          this.snack.open('Candidate not found', 'Close');
        }

      });

    }

  }

  save() {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();

    const payload: CandidatePayload = {
      ...value,

      firstName: value.firstName!,
      lastName: value.lastName!,
      email: value.email!,
      phone: value.phone!,

      experience: Number(value.experience),

      currentCompany: value.currentCompany || null,

      status: value.status as CandidatePayload['status'],

      skillIds: value.skillIds || []
    };

    this.saving = true;

    const request = this.candidateId
      ? this.candidates.update(this.candidateId, payload)
      : this.candidates.create(payload);

    request.subscribe({

      next: () => {

        this.saving = false;

        this.snack.open('Candidate saved', 'Close', {
          duration: 2500
        });

        this.router.navigate(['/candidates']);

      },

      error: err => {

        this.saving = false;

        this.snack.open(
          err.error?.message || 'Save failed',
          'Close',
          { duration: 3500 }
        );

      }

    });

  }

}
