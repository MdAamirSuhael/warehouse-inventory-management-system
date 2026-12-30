import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StockReceipts } from './stock-receipts';

describe('StockReceipts', () => {
  let component: StockReceipts;
  let fixture: ComponentFixture<StockReceipts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StockReceipts],
    }).compileComponents();

    fixture = TestBed.createComponent(StockReceipts);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
