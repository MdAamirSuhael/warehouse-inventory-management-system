import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StockBalance } from './stock-balance';

describe('StockBalance', () => {
  let component: StockBalance;
  let fixture: ComponentFixture<StockBalance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StockBalance],
    }).compileComponents();

    fixture = TestBed.createComponent(StockBalance);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
