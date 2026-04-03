import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { LoanProductRequest, LoanProductResponse } from '../../core/models/models';
import { NotificationService } from '../../core/services/notification.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class ProductsComponent implements OnInit {
  products: LoanProductResponse[] = [];
  totalElements = 0; totalPages = 0; currentPage = 0; pageSize = 10;
  loading = false; showModal = false; editMode = false; saving = false;
  selectedId: number | null = null;
  error = ''; success = '';
  form: LoanProductRequest = this.emptyForm();

  constructor(private svc: ProductService, private notif: NotificationService, public auth: AuthService) {}
  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.svc.list(this.currentPage, this.pageSize).subscribe({
      next: r => { this.products = r.data?.content ?? []; this.totalElements = r.data?.totalElements ?? 0; this.totalPages = r.data?.totalPages ?? 0; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  openCreate() { this.form = this.emptyForm(); this.editMode = false; this.selectedId = null; this.showModal = true; this.error = ''; }

  openEdit(p: LoanProductResponse) {
    this.form = { name: p.name, interestRate: p.interestRate, minAmount: p.minAmount, maxAmount: p.maxAmount, minTenure: p.minTenure, maxTenure: p.maxTenure };
    this.editMode = true; this.selectedId = p.productId; this.showModal = true; this.error = '';
  }

  save() {
    this.saving = true; this.error = '';
    const obs = this.editMode ? this.svc.update(this.selectedId!, this.form) : this.svc.create(this.form);
    obs.subscribe({
      next: () => {
        const msg = this.editMode ? 'Product updated!' : 'Product created!';
        this.showModal = false; this.saving = false;
        this.success = msg;
        this.notif.push(msg, 'fa-box-open', '#10b981');
        this.load(); setTimeout(() => this.success = '', 3000);
      },
      error: e => { this.error = e.error?.message || 'Operation failed.'; this.saving = false; }
    });
  }

  deactivate(id: number) {
    if (!confirm('Delete this product?')) return;
    this.svc.deactivate(id).subscribe({
      next: () => {
        this.notif.push('Product deleted successfully', 'fa-trash', '#ef4444');
        this.load();
      },
      error: () => {}
    });
  }

  goPage(p: number) { this.currentPage = p; this.load(); }
  get pages() { return Array.from({ length: this.totalPages }, (_, i) => i); }
  getStatusClass(s: string) { return s === 'ACTIVE' ? 'badge-success' : 'badge-danger'; }

  private emptyForm(): LoanProductRequest {
    return { name: '', interestRate: 0, minAmount: 0, maxAmount: 0, minTenure: 6, maxTenure: 60 };
  }
}
