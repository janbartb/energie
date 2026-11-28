import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeizoenMaandDialog } from './seizoen-maand-dialog';

describe('SeizoenMaandDialog', () => {
  let component: SeizoenMaandDialog;
  let fixture: ComponentFixture<SeizoenMaandDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SeizoenMaandDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeizoenMaandDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
