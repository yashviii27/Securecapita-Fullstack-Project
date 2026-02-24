import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvoicesLayout } from './invoices-layout';

describe('InvoicesLayout', () => {
  let component: InvoicesLayout;
  let fixture: ComponentFixture<InvoicesLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InvoicesLayout]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InvoicesLayout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
