import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthenticationService } from '../services/authentication.service';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-authentication',
  templateUrl: './authentication.html',
imports: [CommonModule, FormsModule, RouterModule],
styleUrls: ['./authentication.css']
})
export class AuthenticationComponent implements OnInit {

  private service = inject(AuthenticationService);

  settings: any = {};
  activities: any[] = [];
  loading = false;

  ngOnInit(): void {
    this.loadSettings();
  }

  loadSettings() {
    this.service.getSettings().subscribe((res: any) => {
      this.settings = res;

      if (this.settings.showActivityLogs) {
        this.loadActivities();
      }
    });
  }

  loadActivities() {
    this.service.getActivities().subscribe((res: any) => {
      if (res.success) {
        this.activities = res.data;
      } else {
        this.activities = [];
      }
    });
  }

  update() {
    this.loading = true;

    this.service.updateSettings({
      twoFactorEnabled: this.settings.twoFactorEnabled,
      showActivityLogs: this.settings.showActivityLogs
    }).subscribe(() => {

      this.loading = false;

      if (this.settings.showActivityLogs) {
        this.loadActivities();
      } else {
        this.activities = [];
      }

      alert("Settings updated");
    });
  }
}
