import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NieuwSeizoenDialog } from './nieuw-seizoen-dialog';

describe('NieuwSeizoenDialog', () => {
  let component: NieuwSeizoenDialog;
  let fixture: ComponentFixture<NieuwSeizoenDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NieuwSeizoenDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NieuwSeizoenDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
