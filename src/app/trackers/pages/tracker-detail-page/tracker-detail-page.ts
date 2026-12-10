import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TrackerService } from '../../services/tracker.service';
import { Tracker } from '../../models/trackers';
import { finalize } from 'rxjs';
import { NgClass } from '@angular/common';

@Component({
  imports: [NgClass, RouterLink],
  selector: 'app-tracker-detail-page',
  styleUrl: './tracker-detail-page.css',
  templateUrl: './tracker-detail-page.html',
})
export class TrackerDetailPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly trackerService = inject(TrackerService);

  tracker = signal<Tracker | null>(null);
  isLoading = signal(true);
  errorMessage = signal('');
  private trackerId = '';

  ngOnInit(): void{
    this.trackerId = this.route.snapshot.paramMap.get('id') ?? '';
    if(!this.trackerId){
      this.errorMessage.set("The tracker ID is missing from this address.");
      this.isLoading.set(false);
      return;
    }
    this.loadTracker();
  }
  loadTracker(): void{
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.trackerService.getTracker(this.trackerId).pipe(finalize(()=>this.isLoading.set(false))).subscribe({
      next:(tracker) => this.tracker.set(tracker),
      error:(error: unknown) => this.errorMessage.set(this.getErrorMessage(error)),

    });
  }
  private getErrorMessage(error:unknown):string{
  if(error instanceof HttpErrorResponse){
    if(error.status === 404){
      return 'The API could not find a tracker with this ID';
    }
    return 'The tracker requested failed (HTTP' + error.status +').';
    }
    return 'The Tracker could not be loaded. Please try again.';
  }
}
