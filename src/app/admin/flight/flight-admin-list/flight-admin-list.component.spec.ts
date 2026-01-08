import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlightAdminListComponent } from './flight-admin-list.component';

describe('FlightAdminListComponent', () => {
  let component: FlightAdminListComponent;
  let fixture: ComponentFixture<FlightAdminListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlightAdminListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FlightAdminListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
