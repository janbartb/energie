import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CmpBedrag } from './cmp-bedrag';

describe('CmpBedrag', () => {
  let component: CmpBedrag;
  let fixture: ComponentFixture<CmpBedrag>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CmpBedrag]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CmpBedrag);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
