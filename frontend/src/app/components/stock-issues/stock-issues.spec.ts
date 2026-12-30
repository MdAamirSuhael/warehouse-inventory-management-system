import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StockIssues } from './stock-issues';

describe('StockIssues', () => {
  let component: StockIssues;
  let fixture: ComponentFixture<StockIssues>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StockIssues],
    }).compileComponents();

    fixture = TestBed.createComponent(StockIssues);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
