import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-webinar-card-upcoming',
  imports: [CommonModule, FormsModule],
  templateUrl: './webinar-card-upcoming.component.html',
  styleUrl: './webinar-card-upcoming.component.css'
})
export class WebinarCardUpcomingComponent {
@Input() webinar: any;
}
