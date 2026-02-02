import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { SearchComponent } from './search.component';
import { SearchService } from './search.service';

describe('SearchComponent', () => {
  let component: SearchComponent;
  let fixture: ComponentFixture<SearchComponent>;

  beforeEach(async () => {
    const searchServiceMock = {
      loading: () => false,
      pageResults: () => [],
      currentPage: () => 1,
      searchQuery: () => '',
      totalResults: () => 0,
      init: () => undefined,
      openAddToCollectionDialog: () => undefined,
      onPageChange: () => undefined,
      applySearch: () => undefined,
    };

    await TestBed.configureTestingModule({
      imports: [SearchComponent],
      providers: [
        { provide: SearchService, useValue: searchServiceMock },
        {
          provide: ActivatedRoute,
          useValue: { queryParamMap: of(convertToParamMap({ q: 'test' })) },
        },
        provideRouter([])
      ],
    })
      .overrideComponent(SearchComponent, {
        remove: { providers: [SearchService] },
      })
      .compileComponents();

    fixture = TestBed.createComponent(SearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
