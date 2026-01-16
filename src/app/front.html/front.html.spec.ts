import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrontHtml } from './front.html';

describe('FrontHtml', () => {
  let component: FrontHtml;
  let fixture: ComponentFixture<FrontHtml>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FrontHtml]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FrontHtml);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
