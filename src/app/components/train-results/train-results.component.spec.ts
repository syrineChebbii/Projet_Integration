import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainResultsComponent } from './train-results.component';

describe('TrainResultsComponent', () => {
  let component: TrainResultsComponent;
  let fixture: ComponentFixture<TrainResultsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrainResultsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrainResultsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
