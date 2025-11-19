import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GeminiApiService } from '../service/gemini-api.service';

@Component({
  selector: 'app-email-writer',
  templateUrl: './email-writer.component.html',
  styleUrls: ['./email-writer.component.css']
})
export class EmailWriterComponent implements OnInit {
  [x: string]: any;





  emailType: any[] = [
  'Formal',
  'Informal',
  'Apology',
  'Business',
  'Job Application',
  'Reminder'
];

tonePreferences: any[] = [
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

formData: { emailType: string; purpose: string; tone: string; details: string } = {
  emailType: '',
  purpose: '',
  tone: '',
  details: ''
};
   





  constructor(private router:Router,  private api: GeminiApiService) { }

  ngOnInit(): void {
  }

  submit() {
  if (this.formData.emailType && this.formData.purpose && this.formData.tone != '' && this.formData.details != '') {
    this.router.navigate(['result'], { state: { formData: this.formData } });
  } else {
    alert("Please fill all required fields!");
  }
}


}
