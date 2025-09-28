import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-webinar-card',
  imports: [FormsModule,CommonModule],
  templateUrl: './webinar-card.component.html',
  styleUrl: './webinar-card.component.css'
})
export class WebinarCardComponent {
@Input() webinar: any;
}
