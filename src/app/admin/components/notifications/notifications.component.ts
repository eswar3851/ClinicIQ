import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../../core/services/data.service';
import { Notification } from '../../../core/interfaces/notification.interface';

@Component({
  selector: 'app-admin-notifications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notifications.component.html'
})
export class NotificationsComponent implements OnInit {
  notifications: Notification[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.loadNotifications();
  }

  loadNotifications(): void {
    this.dataService.getNotifications('admin').subscribe(notifications => {
      this.notifications = notifications;
    });
  }

  markAsRead(id: string): void {
    this.dataService.markNotificationAsRead(id).subscribe(() => {
      this.loadNotifications();
    });
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleString();
  }
}

