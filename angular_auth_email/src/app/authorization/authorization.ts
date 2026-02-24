import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-authorization',
  standalone: true,
imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './authorization.html',
  styleUrls: ['./authorization.css']
})
export class AuthorizationComponent implements OnInit {

  private authService = inject(AuthService);

  roles: string[] = [];
  selectedRole = '';
  originalRole = '';
  permissions: string[] = [];

  message = '';
  error = '';
  loading = false;
  pageLoading = false;

  ngOnInit(): void {
    this.loadAuthorization();
  }

  loadAuthorization(): void {

    this.pageLoading = true;
    this.error = '';

    this.authService.getAuthorization().subscribe({
      next: (res: any) => {

        this.roles = res?.roles || [];
        this.selectedRole = res?.currentRole || '';
        this.originalRole = res?.currentRole || '';
        this.permissions = res?.permissions || [];

        this.pageLoading = false;
      },
      error: () => {
        this.pageLoading = false;
        this.error = 'Failed to load authorization data';
      }
    });
  }

  updateRole(): void {

    if (this.selectedRole === this.originalRole) return;

    this.loading = true;
    this.message = '';
    this.error = '';

    this.authService.updateRole(this.selectedRole).subscribe({
      next: (res: any) => {

        this.loading = false;

        this.originalRole = res.currentRole;
        this.permissions = res.permissions;

        this.message = res.message;
      },
      error: () => {
        this.loading = false;
        this.error = "Failed to update role";
      }
    });
  }
}
