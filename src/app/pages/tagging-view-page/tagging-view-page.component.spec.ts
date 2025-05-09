import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaggingViewPageComponent } from './tagging-view-page.component';

describe('TaggingViewPageComponent', () => {
  let component: TaggingViewPageComponent;
  let fixture: ComponentFixture<TaggingViewPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaggingViewPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaggingViewPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
