import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchMoviesListComponent } from './search-movies-list.component';

describe('SearchMoviesListComponent', () => {
  let component: SearchMoviesListComponent;
  let fixture: ComponentFixture<SearchMoviesListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchMoviesListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchMoviesListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
