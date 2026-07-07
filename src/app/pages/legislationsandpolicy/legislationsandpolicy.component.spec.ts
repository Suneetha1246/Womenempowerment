import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LegislationsandpolicyComponent } from './legislationsandpolicy.component';

describe('LegislationsandpolicyComponent', () => {
  let component: LegislationsandpolicyComponent;
  let fixture: ComponentFixture<LegislationsandpolicyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LegislationsandpolicyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LegislationsandpolicyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
