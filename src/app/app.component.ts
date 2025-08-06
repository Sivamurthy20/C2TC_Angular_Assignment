import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; // ✅ Import this

import { StudentComponent } from './student/student.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, StudentComponent], // ✅ Add FormsModule and StudentComponent
  templateUrl: './app.component.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'student-dashboard';
}
