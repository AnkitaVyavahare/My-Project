import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OneHtml } from './one.html';

describe('OneHtml', () => {
  let component: OneHtml;
  let fixture: ComponentFixture<OneHtml>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OneHtml]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OneHtml);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
