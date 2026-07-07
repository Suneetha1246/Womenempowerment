import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StephelpComponent } from './stephelp.component';

describe('StephelpComponent', () => {
  let component: StephelpComponent;
  let fixture: ComponentFixture<StephelpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StephelpComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(StephelpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
