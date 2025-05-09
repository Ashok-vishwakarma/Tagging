import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaggingChangeComponent } from './tagging-change.component';

describe('TaggingChangeComponent', () => {
  let component: TaggingChangeComponent;
  let fixture: ComponentFixture<TaggingChangeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaggingChangeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaggingChangeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
