import { 
  Component, 
  Input, 
  Output, 
  EventEmitter } 
  from '@angular/core';
import {  NgClass } from '@angular/common';

import {Tracker} from '../../models/trackers';




@Component({
  selector: 'app-tracker-list',
  standalone: true,
  imports: [NgClass],
  styleUrl: './tracker-list.css',
  templateUrl: './tracker-list.html',
})

export class TrackerList {
    @Input() trackers:Tracker[] = [];
    @Input() isLoading = false;
    @Input() errorMessage = '';
    @Input() deletingId: string | null = null;
    
    @Output()refreshRequested = new EventEmitter<void>();
    @Output() editRequested = new EventEmitter<Tracker>(); 
    @Output() deleteRequested = new EventEmitter<Tracker>();

}  