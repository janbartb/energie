import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CmpVoorschotten } from './cmp-voorschotten';

describe('CmpVoorschotten', () => {
  let component: CmpVoorschotten;
  let fixture: ComponentFixture<CmpVoorschotten>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CmpVoorschotten]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CmpVoorschotten);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
