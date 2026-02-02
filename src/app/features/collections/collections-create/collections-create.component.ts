import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { LocalStorageService } from '../../../core/services/local-storage.service';
import { UserCollection } from '../../../core/models';

@Component({
  selector: 'app-collections-create',
  imports: [
    // Angular
    CommonModule,
    ReactiveFormsModule,

    // Material
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './collections-create.component.html',
  styleUrl: './collections-create.component.scss'
})
export class CollectionsCreateComponent {

  /**
   * Reactive form for creating a new collection.
   */
  form: FormGroup;

  /**
   * Getter for the title form control.
   */
  get title() {
    return this.form.get('title');
  }

  /**
   * Getter for the description form control.
   */
  get description() {
    return this.form.get('description');
  }

  /**
   * @param fb FormBuilder instance for creating the reactive form.
   * @param router Router instance for navigation.
   */
  constructor(
    private storageService: LocalStorageService,
    private fb: FormBuilder,
    private router: Router
  ) {
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(50)]],
      description: ['', [Validators.required, Validators.maxLength(250)]]
    });
  }

  /**
   * Handler for the cancel button. Navigates back to the collections list.
   */
  onCancel(): void {
    this.router.navigate(['/collections']);
  }

  /**
   * Handler for the form submission. 
   * Saves the new collection and navigates back to the collections list.
   */
  onSubmit(): void {
    this.storageService.saveCollection(this.form.value);
    this.router.navigate(['/collections']);
  }
}
