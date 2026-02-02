import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { SearchValidatorDirective } from './search-validator.directive';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-search-input',
  imports: [
    // Angular
    CommonModule,
    ReactiveFormsModule,

    // Material
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,

    // Validator
    SearchValidatorDirective
],
  templateUrl: './search-input.component.html',
  styleUrl: './search-input.component.scss'
})
export class SearchInputComponent implements OnInit {

  /**
   * Signal output for search events
   */
  onSearch = output<string>();

  /** Getter for easy access to the search form control. */
  get searchControl(): FormControl {
    return this.form.get('search') as FormControl;
  }

  /** Form group for the search input. */
  form: FormGroup = new FormGroup({
    search: new FormControl('', { nonNullable: true })
  });

  /**
   * @param destroyRef The DestroyRef for managing component destruction.
   * @param route The ActivatedRoute to access route parameters.
   */
  constructor(
    private destroyRef: DestroyRef,
    private route: ActivatedRoute,
  ) { }

  /**
   * Initializes the component.
   */  
  ngOnInit(): void {
    this.subscribeToQueryParams();
  }

  /**
   * Loads the search query from the URL and sets it in the form control.
   * @param query The search query.
   */
  loadQueryFromUrl(query: string): void {
    this.searchControl.setValue(query);
  }

  /**
   * Emits the current search value when the search button is clicked.
   */
  onSearchClick(): void {
    this.onSearch.emit(this.searchControl.value);
  }

  /**
   * Subscribes to query params and updates the form value.
   */
  private subscribeToQueryParams(): void {
    this.route.queryParamMap
      .pipe(
        map((params) => params.get('q') || ''),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((query) => this.loadQueryFromUrl(query));
  }
}
