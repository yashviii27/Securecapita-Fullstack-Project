import { Routes } from '@angular/router';

import { LoginComponent } from './login/login';
import { RegisterComponent } from './register/register';
import { DashboardComponent } from './dashboard/dashboard';
import { Verifyotp } from './verifyotp/verifyotp';
import { ForgotPasswordComponent } from './forgot-password/forgot-password';
import { ResetPasswordComponent } from './reset-password/reset-password';

import { ProfileComponent } from './profile/profile';
import { ChangePasswordComponent } from './change-password/change-password';
import { AuthorizationComponent } from './authorization/authorization';
import { AccountComponent } from './account/account';
import { AuthenticationComponent } from './authentication/authentication';

import { CustomersComponent } from './pages/customers/customers';
import { AddCustomerComponent } from './pages/add-customer/add-customer';
import { ViewCustomerComponent } from './pages/view-customer/view-customer'; // ✅ ADDED

import { InvoicesComponent } from './pages/invoices/invoices';
import { AddInvoiceComponent } from './pages/add-invoice/add-invoice';
import { InvoicesLayoutComponent } from './pages/invoices-layout/invoices-layout';
import { ViewInvoiceComponent } from './pages/view-invoice/view-invoice';

import { UserLayoutComponent } from './user-layout/user-layout';

import { authGuard } from './auth.guard';

export const routes: Routes = [

  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // ================= PUBLIC =================
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'verifyotp', component: Verifyotp },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  { path: 'reset-password', component: ResetPasswordComponent },

  // ================= DASHBOARD =================
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard]
  },

  // ================= CUSTOMERS =================
  {
    path: 'customers',
    component: CustomersComponent,
    canActivate: [authGuard]
  },
  {
    path: 'customers/new',
    component: AddCustomerComponent,
    canActivate: [authGuard]
  },
  {
    path: 'customers/view/:id',   // ✅ NEW ROUTE
    component: ViewCustomerComponent,
    canActivate: [authGuard]
  },

  // ================= INVOICES =================
  {
    path: 'invoices',
    component: InvoicesLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', component: InvoicesComponent },
      { path: 'new', component: AddInvoiceComponent },
       { path: 'view/:id', component: ViewInvoiceComponent } 
    ]
  },
{
  path: 'add-invoice',
  loadComponent: () =>
    import('./pages/add-invoice/add-invoice')
      .then(m => m.AddInvoiceComponent)
},
  

  // ================= PROFILE LAYOUT =================
  {
    path: '',
    component: UserLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: 'profile', component: ProfileComponent },
      { path: 'change-password', component: ChangePasswordComponent },
      { path: 'authorization', component: AuthorizationComponent },
      { path: 'account', component: AccountComponent },
      { path: 'authentication', component: AuthenticationComponent }
    ]
  }

];