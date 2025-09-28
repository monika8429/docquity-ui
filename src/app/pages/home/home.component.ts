import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SectionTitleComponent } from '../../components/section-title/section-title.component';
import { WebinarCardComponent } from '../../components/webinar-card/webinar-card.component';
import { WebinarCardUpcomingComponent } from '../../components/webinar-card-upcoming/webinar-card-upcoming.component';

@Component({
  selector: 'app-home',
  imports: [FormsModule,CommonModule,SectionTitleComponent,WebinarCardComponent, WebinarCardUpcomingComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})

export class HomeComponent {
 webinars = [
    {
      thumbnail: 'assets/icons/fram1.svg',
      isLive: true,
      duration: '24:50',
      credits: '2 Credits',
      title: 'Controversies in Bipolar 1 Disorder (BP-1): Implications for Asthma',
      organization: 'PGDI Indonesia',
      orgLogo: 'assets/icons/grp.png',
      keyHighlights: 'Manage chronic and complex diseases',
      isExpiring: false,
      audienceCount: 200
    },
    {
      thumbnail: 'assets/icons/fram2.jpg',
      isLive: true,
      duration: '24:50',
      credits: '1.5 Credits (Expiring in 23h 30m)',
      title: 'Virus is like any other respiratory virus that causes common',
      organization: 'GSK',
      orgLogo: 'assets/icons/image.png',
      keyHighlights: 'Manage chronic and complex diseases',
      isExpiring: true,
      audienceCount: 200
    },
    {
      thumbnail: 'assets/icons/fram3.png',
      isLive: true,
      duration: '24:50',
      credits: `2 Credits`,
      title: 'Virus is like any other respiratory virus that causes common',
      organization: 'Bayer',
      orgLogo: 'assets/icons/download.png',
      keyHighlights: 'Manage chronic and complex diseases',
      isExpiring: false,
      audienceCount: 200
    }
  ];

  // upcomingWebinars = [...this.webinars];

upcomingWebinars = [
  {
    thumbnail: 'assets/icons/framgrp1.png',
    title: 'Asthma from Pediatric Allergy Perspective',
    credits: '1.5 Credits',
    organization: 'PDGI Indonesia',
    orgLogo: 'assets/icons/grp.png',
    keyHighlights: 'Manage chronic and complex diseases',
    goesLiveOn: 'Oct 5, 2025 at 7:00 PM',
    expiryInDays: 20
  },
   {
    thumbnail: 'assets/icons/framgrp2.png',
    title: 'Asthma from Pediatric Allergy Perspective',
    credits: '1.5 Credits',
    organization: 'PDGI Indonesia',
    orgLogo: 'assets/icons/grp.png',
    keyHighlights: 'Manage chronic and complex diseases',
    goesLiveOn: 'Oct 5, 2025 at 7:00 PM',
    expiryInDays: 20
  },
   {
    thumbnail: 'assets/icons/framgrp3.png',
    title: 'Asthma from Pediatric Allergy Perspective',
    credits: '1.5 Credits',
    organization: 'PDGI Indonesia',
    orgLogo: 'assets/icons/grp.png',
    keyHighlights: 'Manage chronic and complex diseases',
    goesLiveOn: 'Oct 5, 2025 at 7:00 PM',
    expiryInDays: 20
  },

];



}
