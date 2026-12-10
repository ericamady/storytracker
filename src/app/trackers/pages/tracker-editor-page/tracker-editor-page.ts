import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { TrackerService } from '../../services/tracker.service';
import { Tracker } from '../../models/trackers';
import { finalize } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { TrackerForm } from '../../components/tracker-form/tracker-form';

@Component({
  imports: [TrackerForm, RouterLink],
  selector: 'app-tracker-editor-page',
  styleUrl: './tracker-editor-page.css',
  templateUrl: './tracker-editor-page.html',
})

export class TrackerEditorPage implements OnInit{
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly trackerService = inject(TrackerService);

  trackertoEdit= signal<Tracker | null>(null);
  isLoading = signal(false);
  errorMessage = signal('');
  private trackerId ='';
  ngOnInit(): void {
    this.trackerId = this.route.snapshot.paramMap.get('id')?? '';
    if(this.trackerId){
      this.loadTracker();
    }
  }
  loadTracker(): void{
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.trackerService
    .getTracker(this.trackerId)
    .pipe(finalize(() => this.isLoading.set(false)))
    .subscribe({
      next: (tracker) => this.trackertoEdit.set(tracker),
      error:(error: unknown) => this.errorMessage.set(this.getErrorMessage(error)),
    });
  }
  onTrackerSaved(): void{
    this.router.navigate(['/trackers'])
  }
  onEditCancelled():void{
    if(this.trackerId){
      this.router.navigate(['/trackers', this.trackerId]);
      return;
    }
    this.router.navigate(['/trackers']);
  }
  private getErrorMessage(error:unknown):string{
    if(error instanceof HttpErrorResponse){
      if(error.status === 404){
        return 'The API could not find a tracker with this ID';
      }
      return 'The tracker requested failed (HTTP ' + error.status + ').';
    }
    return 'The tracker could not be loaded. Please try again';
  }
}
