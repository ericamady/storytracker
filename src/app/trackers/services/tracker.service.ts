import{Injectable, inject} from '@angular/core';
import{HttpClient} from '@angular/common/http';
import{map, Observable, observable} from 'rxjs';
import { Tracker, TrackerInput, TrackersApiResponse, TrackerInputApiResponse } from '../models/trackers';

const TRACKERS_API_URL = '/api/v1/trackers';
@Injectable({providedIn: 'root'})

export class TrackerService{
    private readonly http = inject(HttpClient);

    getTrackers(): Observable<Tracker[]>{
        return this.http.get<TrackersApiResponse>(TRACKERS_API_URL)
        .pipe(map((response) => response.data.trackers));
    }
    getTracker(id:string): Observable<Tracker>{
        return this.http
        .get<TrackerInputApiResponse>(`${TRACKERS_API_URL}/${id}`)
        .pipe(map((response) => response.data.tracker));
    }

    createTracker(trackerInput: TrackerInput):Observable<Tracker>{
        return this.http
        .post<TrackerInputApiResponse>(TRACKERS_API_URL, trackerInput)
        .pipe(map((response) => response.data.tracker));
  }

   updateTracker(id: string, trackerInput: TrackerInput):Observable<Tracker>{
        return this.http
        .patch<TrackerInputApiResponse>(`${TRACKERS_API_URL}/${id}`,
        trackerInput)
         .pipe(map((response) => response.data.tracker));
  }
 
  deleteTracker(id: string):Observable<void>{
        return this.http
        .delete<void>(`${TRACKERS_API_URL}/${id}`);
  }
}