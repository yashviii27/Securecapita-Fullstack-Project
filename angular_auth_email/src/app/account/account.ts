import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AccountService } from '../services/account.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [
  CommonModule,
  FormsModule,
  RouterModule
],
  templateUrl: './account.html',
  styleUrls: ['./account.css']
})
export class AccountComponent implements OnInit {

  private accountService = inject(AccountService);

  account: any = {};
  loading = false;

  ngOnInit(): void {
    this.loadAccount();
  }

  loadAccount() {
    this.accountService.getAccount()
      .subscribe(res => {
        this.account = res;
      });
  }

  updateSettings() {
    this.loading = true;

    const data = {
      enabled: this.account.enabled,
      accountNonLocked: this.account.accountNonLocked
    };

    this.accountService.updateAccount(data)
      .subscribe(() => {
        alert('Account updated successfully');
        this.loading = false;
      });
  }
}
