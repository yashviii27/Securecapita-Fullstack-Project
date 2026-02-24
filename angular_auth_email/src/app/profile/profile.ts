import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class ProfileComponent implements OnInit {

  private authService = inject(AuthService);

  loading = false;

  user: any = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    jobTitle: '',
    bio: '',
    photo: ''
  };

  photoUrl: string = 'assets/default-user.png';

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    this.loading = true;

    this.authService.getProfile().subscribe({
      next: (res: any) => {
        this.user = res;

        // ✅ Set photo URL ONLY ONCE
        if (res.photo) {
          this.photoUrl = res.photo;
        } else {
          this.photoUrl = 'assets/default-user.png';
        }

        this.loading = false;
      },
      error: (err) => {
        console.error('Profile Load Error:', err);
        this.loading = false;
      }
    });
  }

  updateProfile(): void {
    const payload = {
      phone: this.user.phone,
      address: this.user.address,
      jobTitle: this.user.jobTitle,
      bio: this.user.bio
    };

    this.authService.updateProfile(payload).subscribe({
      next: () => {
        alert('Profile updated successfully');
        this.loadProfile();
      },
      error: (err) => {
        console.error('Update Error:', err);
        alert('Update failed');
      }
    });
  }

  onPhotoSelected(event: any): void {
    const file = event.target.files[0];
    if (!file) return;

    this.authService.uploadPhoto(file).subscribe({
      next: () => {
        alert('Photo uploaded successfully');
        this.loadProfile();
      },
      error: (err) => {
        console.error('Photo Upload Error:', err);
        alert('Upload failed');
      }
    });
  }

  removePhoto(): void {

  if (!confirm("Are you sure you want to remove your profile photo?")) {
    return;
  }

  this.authService.removePhoto().subscribe({
    next: () => {
      alert("Photo removed successfully");
      this.photoUrl = 'assets/default-user.png';
      this.user.photo = null;
    },
    error: (err) => {
      console.error("Remove photo error:", err);
      alert("Failed to remove photo");
    }
  });
}
}