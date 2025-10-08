import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';
import { Task } from '../task.interface';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-task-detail',
  templateUrl: './task-detail.component.html',
  styleUrl: './task-detail.component.scss'
})
export class TaskDetailComponent {
  //child gets data from parent
  @Input() detail?:Task | undefined;
  
  clicked: boolean = false;
  id?:number;
  title?:string;
  description?:string;
  dueDate?:Date;
  status?: string;
  priority?:string;
  // child send data to parent
  @Output() passTask = new EventEmitter<Task>();

   ngOnInit() {
    if (this.detail) {
       this.id = this.detail.id;
       this.title = this.detail.title;
       this.description = this.detail.description;
       this.dueDate = this.detail.dueDate;
       this.status = this.detail.status;
       this.priority = this.detail.priority;
      
    }
  }
  
   edit(){
    
    this.clicked = true;

   }

   save(){
    if (this.id && this.title && this.description && this.dueDate && this.status && this.priority) {
      const task = {
        id : this.id, 
        title:  this.title, 
        description: this.description ,
        dueDate: this.dueDate,
        status:  this.status,
        priority: this.priority, 
        
       }

       this.passTask.emit(task);
       //The save button should also hide the input fields to edit the properties
       this.clicked = false;

    } else {
      window.alert("Invalid input");
    }
     
     
   }



}
