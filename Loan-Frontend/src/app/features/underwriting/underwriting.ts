import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UnderwritingService } from '../../core/services/underwriting.service';
import { UnderwritingDecisionRequest, UnderwritingDecisionResponse, CreditScoreRequest, CreditScoreResponse } from '../../core/models/models';

@Component({
  selector: 'app-underwriting',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './underwriting.html',
  styleUrl: './underwriting.css'
})
export class UnderwritingComponent implements OnInit {
  decisions: UnderwritingDecisionResponse[] = [];
  creditScores: CreditScoreResponse[] = [];
  activeTab = 'decisions';
  showDecisionModal = false; showScoreModal = false;
  saving = false; error = ''; success = '';
  searchAppId = '';

  decisionForm: UnderwritingDecisionRequest = this.emptyDecision();
  scoreForm: CreditScoreRequest = this.emptyScore();

  decisionTypes = ['APPROVE', 'REJECT', 'CONDITIONAL'];

  constructor(private svc: UnderwritingService) {}
  ngOnInit() {}

  searchDecisions() {
    if (!this.searchAppId) return;
    this.svc.getDecisionsByApplication(+this.searchAppId).subscribe({
      next: r => { this.decisions = r.data ?? []; },
      error: () => { this.decisions = []; }
    });
  }

  searchScores() {
    if (!this.searchAppId) return;
    this.svc.getCreditScoreByCustomer(+this.searchAppId).subscribe({
      next: r => { this.creditScores = r.data ?? []; },
      error: () => { this.creditScores = []; }
    });
  }

  saveDecision() {
    this.saving = true; this.error = '';
    this.svc.recordDecision(this.decisionForm).subscribe({
      next: () => { this.showDecisionModal = false; this.saving = false; this.success = 'Decision recorded!'; setTimeout(() => this.success = '', 3000); },
      error: e => { this.error = e.error?.message || 'Failed.'; this.saving = false; }
    });
  }

  saveScore() {
    this.saving = true; this.error = '';
    this.svc.createCreditScore(this.scoreForm).subscribe({
      next: () => { this.showScoreModal = false; this.saving = false; this.success = 'Credit score saved!'; setTimeout(() => this.success = '', 3000); },
      error: e => { this.error = e.error?.message || 'Failed.'; this.saving = false; }
    });
  }

  getDecisionClass(t: string) {
    const m: Record<string, string> = { APPROVE: 'badge-success', REJECT: 'badge-danger', CONDITIONAL: 'badge-warning' };
    return m[t] ?? 'badge-secondary';
  }

  emptyDecision(): UnderwritingDecisionRequest {
    return { applicationId: 0, decision: 'APPROVE', remarks: '' };
  }
  emptyScore(): CreditScoreRequest {
    return { applicationId: 0, scoreValue: 0, reportRef: '' };
  }
}
