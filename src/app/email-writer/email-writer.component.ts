import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-email-writer',
  templateUrl: './email-writer.component.html',
  styleUrls: ['./email-writer.component.css']
})
export class EmailWriterComponent implements OnInit {





  emailTypes: string[] = [
  'Formal',
  'Informal',
  'Apology',
  'Business',
  'Job Application',
  'Reminder'
];

tonePreferences: string[] = [
  'Polite',
  'Friendly',
  'Strict',
  'Appreciative'
];

purposeContexts: string[] = [
  'Meeting Request',
  'Follow-up',
  'Thank You',
  'Complaint',
  'Introduction'
];
  detailsOptions: string[] = [
  'Include specific dates',
  'Mention previous correspondence',
  'Highlight key points',
  'Add a call to action',
  'Keep it concise'
];

formData = {
  emailType: '',
  purpose: '',
  tone: '',
  details: ''
};
   





  constructor() { }

  ngOnInit(): void {
  }

}
