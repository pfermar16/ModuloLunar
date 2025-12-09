import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TablaVisor } from './tabla-visor';

describe('TablaVisor', () => {
  let component: TablaVisor;
  let fixture: ComponentFixture<TablaVisor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TablaVisor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TablaVisor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
