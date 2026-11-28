import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CmpVoorschot } from './cmp-voorschot';

describe('CmpVoorschot', () => {
  let component: CmpVoorschot;
  let fixture: ComponentFixture<CmpVoorschot>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CmpVoorschot]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CmpVoorschot);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
