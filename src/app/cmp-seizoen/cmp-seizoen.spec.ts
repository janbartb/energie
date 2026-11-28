import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CmpSeizoen } from './cmp-seizoen';

describe('CmpSeizoen', () => {
  let component: CmpSeizoen;
  let fixture: ComponentFixture<CmpSeizoen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CmpSeizoen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CmpSeizoen);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
