import { Injectable } from '@angular/core';

export interface AppNotification {
  id: number;
  icon: string;
  color: string;
  text: string;
  time: string;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private counter = 0;
  private _notifications: AppNotification[] = [];

  get notifications(): AppNotification[] { return this._notifications; }
  get count(): number { return this._notifications.length; }

  push(text: string, icon = 'fa-circle-check', color = '#10b981') {
    this._notifications.unshift({
      id: ++this.counter,
      icon,
      color,
      text,
      time: 'Just now'
    });
  }

  dismiss(id: number) {
    this._notifications = this._notifications.filter(n => n.id !== id);
  }

  markAllRead() {
    this._notifications = [];
  }
}
