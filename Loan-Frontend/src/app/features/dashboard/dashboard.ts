import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { CustomerService } from '../../core/services/customer.service';
import { LoanApplicationService } from '../../core/services/loan-application.service';
import { ProductService } from '../../core/services/product.service';
import { ServicingService } from '../../core/services/servicing.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
  stats = { customers: 0, applications: 0, products: 0, accounts: 0 };
  recentApplications: any[] = [];
  loading = false;

  quickLinks = [
    { label: 'New Customer',     icon: 'fa-user-plus',            route: '/customers',         color: '#6366f1' },
    { label: 'Apply for Loan',   icon: 'fa-file-invoice',         route: '/loan-applications', color: '#0ea5e9' },
    { label: 'Manage Products',  icon: 'fa-box-open',             route: '/products',          color: '#10b981' },
    { label: 'View Collections', icon: 'fa-triangle-exclamation', route: '/collections',       color: '#f59e0b' },
  ];

  constructor(
    private customerSvc: CustomerService,
    private loanAppSvc: LoanApplicationService,
    private productSvc: ProductService,
    private servicingSvc: ServicingService,
    public auth: AuthService
  ) {}

  ngOnInit() {
    this.loading = true;
    forkJoin({
      customers:    this.customerSvc.list(0, 1).pipe(catchError(() => of(null))),
      applications: this.loanAppSvc.list(0, 5).pipe(catchError(() => of(null))),
      products:     this.productSvc.list(0, 1).pipe(catchError(() => of(null))),
      accounts:     this.servicingSvc.listAccounts(0, 1).pipe(catchError(() => of(null))),
    }).subscribe({
      next: r => {
        this.stats.customers    = r.customers?.data?.totalElements ?? 0;
        this.stats.applications = r.applications?.data?.totalElements ?? 0;
        this.stats.products     = r.products?.data?.totalElements ?? 0;
        this.stats.accounts     = r.accounts?.data?.totalElements ?? 0;
        this.recentApplications = r.applications?.data?.content ?? [];
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  getStatusClass(status: string): string {
    const map: Record<string, string> = {
      APPROVED: 'badge-success', REJECTED: 'badge-danger',
      PENDING: 'badge-warning', UNDER_REVIEW: 'badge-info', DISBURSED: 'badge-secondary'
    };
    return map[status] ?? 'badge-secondary';
  }
}
