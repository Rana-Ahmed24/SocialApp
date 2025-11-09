import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreatecommentsComponent } from './createcomments.component';

describe('CreatecommentsComponent', () => {
  let component: CreatecommentsComponent;
  let fixture: ComponentFixture<CreatecommentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreatecommentsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreatecommentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
