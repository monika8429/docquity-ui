import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WebinarCardUpcomingComponent } from './webinar-card-upcoming.component';

describe('WebinarCardUpcomingComponent', () => {
  let component: WebinarCardUpcomingComponent;
  let fixture: ComponentFixture<WebinarCardUpcomingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WebinarCardUpcomingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WebinarCardUpcomingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
