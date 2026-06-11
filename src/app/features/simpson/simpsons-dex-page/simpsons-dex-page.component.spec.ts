import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SimpsonsDexPageComponent } from './simpsons-dex-page.component';

describe('SimpsonsDexPageComponent', () => {
  let component: SimpsonsDexPageComponent;
  let fixture: ComponentFixture<SimpsonsDexPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SimpsonsDexPageComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SimpsonsDexPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
