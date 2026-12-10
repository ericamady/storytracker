import { Component, signal, inject, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { TrackerList } from '../../components/tracker-list/tracker-list';
import { Tracker } from '../../models/trackers';
import { TrackerService } from '../../services/tracker.service';
import { finalize } from 'rxjs';


@Component({
  imports: [TrackerList],
  standalone: true,
  selector: 'app-tracker-list-page',
  styleUrl: './tracker-list-page.css',
  templateUrl: './tracker-list-page.html',
})
export class TrackerListPage implements OnInit{
  private readonly trackerService =  inject(TrackerService);
  tracker = signal<Tracker[]>([]);
  isLoading = signal(false);
  errorMessage = signal('');
 deleteErrorMessage = signal('');
 successMessage = signal('');
 deletingId = signal<string | null>(null);
 private trackerId ='';
 ngOnInit(): void{
  this.loadTracker();
 }
 loadTracker(): void{
  this.isLoading.set(true);
  this.errorMessage.set('');
  this.trackerService
  .getTrackers()
  .pipe(finalize(()=>this.isLoading.set(false)))
  .subscribe({
    next: (tracker)=> this.tracker.set(tracker),
    error: (error: unknown)=> this.errorMessage.set(this.getErrorMessage(error)),
  });
 }

deleteTracker(tracker: Tracker): void{
  const confirmed = window.confirm('Delete"'+tracker.title + '"? this cannot be undone.');
  if(!confirmed){
    return;
  }
  this.deletingId.set(tracker._id);
  this.deleteErrorMessage.set('');
  this.successMessage.set('');

  this.trackerService
  .deleteTracker(tracker._id)
  .pipe(finalize(()=>this.deletingId.set(null)))
  .subscribe({
    next:()=>{
      this.loadTracker();
      this.successMessage.set('"' + tracker.title + '"was deleted.');
    },
    error: (error:unknown) => this.deleteErrorMessage.set(this.getErrorMessage(error)),
  });
}

 private getErrorMessage(error: unknown):string{
  if(error instanceof HttpErrorResponse){
    const apiMessage: unknown = error.error?.message;
    if(typeof apiMessage === 'string'){
      return apiMessage;
    }
    return 'The request failed(HTTP ' + error.status + '). Check the API and try again';
  }
  return 'The request could not be completed. Please try again';
 }
}
