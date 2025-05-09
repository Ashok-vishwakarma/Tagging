import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllTaggingListComponent } from './all-tagging-list.component';

describe('AllTaggingListComponent', () => {
  let component: AllTaggingListComponent;
  let fixture: ComponentFixture<AllTaggingListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllTaggingListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllTaggingListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
