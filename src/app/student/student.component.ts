import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';    // for *ngIf, built-in pipes
import { FormsModule } from '@angular/forms';      // for [(ngModel)]

@Component({
  selector: 'app-student',
  standalone: true,               // ← mark as standalone
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './student.component.html',
  styleUrls: ['./student.css']
})
export class StudentComponent {
  student = {
    name: 'Siva Murthy',
    course: 'Angular Basics',
    age: 21,
    fees: 1500,
    joiningDate: new Date(),
    isActive: true
  };

  toggleStatus() {
    this.student.isActive = !this.student.isActive;
  }
}
