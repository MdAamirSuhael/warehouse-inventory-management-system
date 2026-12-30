
import { Routes } from '@angular/router';

import { Dashboard } from './components/dashboard/dashboard';
import { Items } from './components/items/items';
import { Warehouses } from './components/warehouses/warehouses';
import { StockReceipts } from './components/stock-receipts/stock-receipts';
import { StockIssues } from './components/stock-issues/stock-issues';
import { StockTransfers } from './components/stock-transfers/stock-transfers';
import { StockBalance } from './components/stock-balance/stock-balance';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'dashboard', component: Dashboard },
  { path: 'items', component: Items },
  { path: 'warehouses', component: Warehouses },
  { path: 'stock-receipts', component: StockReceipts },
  { path: 'stock-issues', component: StockIssues },
  { path: 'stock-transfers', component: StockTransfers },
  { path: 'stock-balance', component: StockBalance },
  { path: '**', redirectTo: '' }
];
