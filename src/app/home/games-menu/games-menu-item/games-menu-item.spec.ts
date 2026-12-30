import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GamesMenuItem } from './games-menu-item';

describe('GamesMenuItem', () => {
  let component: GamesMenuItem;
  let fixture: ComponentFixture<GamesMenuItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GamesMenuItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GamesMenuItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
