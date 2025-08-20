import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DepartmentsSliderComponent } from './departments-slider.component';

describe('DepartmentsSliderComponent', () => {
  let component: DepartmentsSliderComponent;
  let fixture: ComponentFixture<DepartmentsSliderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DepartmentsSliderComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DepartmentsSliderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
