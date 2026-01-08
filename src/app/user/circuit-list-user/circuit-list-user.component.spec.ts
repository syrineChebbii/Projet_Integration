import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CircuitListUserComponent } from './circuit-list-user.component';

describe('CircuitListUserComponent', () => {
  let component: CircuitListUserComponent;
  let fixture: ComponentFixture<CircuitListUserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CircuitListUserComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CircuitListUserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
