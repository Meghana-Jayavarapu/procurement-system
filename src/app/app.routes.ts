import { Routes } from '@angular/router';

import { PurchaseOrderForm } from './components/purchase-order-form/purchase-order-form';

import { PurchaseOrderTracking } from './components/purchase-order-tracking/purchase-order-tracking';

export const routes: Routes = [

  {
    path: '',
    component: PurchaseOrderForm
  },

  {
    path: 'tracking',
    component: PurchaseOrderTracking
  }

];