import { 
  Component, 
  signal, 
  OnInit,
  inject,
  OnChanges, 
  SimpleChanges, 
  Input, 
  Output, 
  EventEmitter } 
  from '@angular/core';
import {  NgClass } from '@angular/common';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import {finalize} from 'rxjs';
import {Tracker, TrackerInput} from '../../models/trackers';
import { TrackerService } from '../../services/tracker.service';
import { FormGroup, ReactiveFormsModule, FormControl, Validators } from '@angular/forms';



@Component({
  selector: 'app-tracker-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  styleUrl: './tracker-form.css',
  templateUrl: './tracker-form.html',
})

export class TrackerForm implements OnChanges{
    private readonly trackerService = inject(TrackerService);

    @Input() trackerToEdit: Tracker | null = null;
    @Output() trackerSaved = new EventEmitter<void>();
    @Output() editCancelled = new EventEmitter<void>();

    isSaving = signal(false);
    errorMessage = signal('');
    successMessage = signal('');

    trackerForm = new FormGroup({
      title: new FormControl('', {
        nonNullable: true,
        validators:[Validators.required],
      }),
      category: new FormControl('', {
        nonNullable: true,
        validators:[Validators.required],
      }),
      genre: new FormControl('', {
        nonNullable: true,
        validators:[Validators.required],
      }),
      wordcount: new FormControl(0, {
        nonNullable: true,
        validators:[Validators.required, Validators.min(0)],
      }),
       
      description: new FormControl('', {
        nonNullable: true,
        validators:[Validators.required],
      }),
      

      address: new FormControl('', {
        nonNullable: true,
       
      }),

      submittedto: new FormControl('', {
        nonNullable: true,
       
      }),
      accepted: new FormControl(true, {
        nonNullable: true,
       
      }),
              
    });
    ngOnChanges(changes: SimpleChanges): void {
      if(!changes['trackerToEdit']){
        return;
      }
      this.errorMessage.set('');

      if(this.trackerToEdit){
        this.successMessage.set('');
        this.trackerForm.setValue({
          title:this.trackerToEdit.title,
          category:this.trackerToEdit.category,
          genre:this.trackerToEdit.genre,
          wordcount:this.trackerToEdit.wordcount,
          description:this.trackerToEdit.description,
          submittedto:this.trackerToEdit.submittedto,
          address:this.trackerToEdit.address?? '',
          accepted:this.trackerToEdit.accepted ?? true,
        })
      }else{
        this.resetForm();
      }
    }
    saveTracker() : void{
      if (this.trackerForm.invalid){
        this.trackerForm.markAllAsTouched();
        return;
      }
      this.errorMessage.set('');
      this.successMessage.set('');
      this.isSaving.set(true);
      const values = this.trackerForm.getRawValue();
      const trackerInput:TrackerInput = {
        title:values.title.trim(),
          category:values.category.trim(),
          genre:values.genre.trim(),
          wordcount:values.wordcount,
          description:values.description.trim(),
          submittedto:values.submittedto.trim(),
          address:values.address.trim(),
          accepted:values.accepted,
      }

      const trackerBeingEdited = this.trackerToEdit;
      const saveRequest = trackerBeingEdited 
      ? this.trackerService.updateTracker(trackerBeingEdited._id, trackerInput) 
      : this.trackerService.createTracker(trackerInput)
      saveRequest.pipe(finalize(()=> this.isSaving.set(false))).subscribe({
        next:()=>{
          this.successMessage
          .set(trackerBeingEdited ? 'Tracker updated successfully.' :'Tracker added successfully' );
          if(!trackerBeingEdited){
            this.resetForm();
          }
          this.trackerSaved.emit();
        },
        error:(error:unknown)=>{
          this.errorMessage.set(this.getErrorMessage(error))
        }
      });
    }
    cancelEdit(): void{
      this.errorMessage.set('');
      this.successMessage.set('');
      this.editCancelled.emit();

    }
     clearMessage(): void{
      this.errorMessage.set('');
      this.successMessage.set('');
      

    }
    private resetForm(): void{
  this.trackerForm.reset({
    title:"",
    category:'',
    genre:'',
    wordcount:0,
    description:'',
    submittedto:'',
    address:'',
    accepted: true,
    });
  }
  private getErrorMessage(error:unknown) : string{
    if(error instanceof HttpErrorResponse){
      const apiMessage: unknown = error.error?.message;
      if(typeof apiMessage === 'string'){
        return apiMessage;
    }
    return `The save request failed (HTTP ${error.status}). Check the tracker details and API.;`
  }
  return 'The tracker could not be saved. Please try again.'
  }
}