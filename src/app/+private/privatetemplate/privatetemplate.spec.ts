import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Privatetemplate } from './privatetemplate';

describe('Privatetemplate', () => {
  let component: Privatetemplate;
  let fixture: ComponentFixture<Privatetemplate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Privatetemplate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Privatetemplate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
