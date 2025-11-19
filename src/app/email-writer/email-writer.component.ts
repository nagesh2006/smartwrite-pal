import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GeminiApiService } from '../service/gemini-api.service';


@Component({
  selector: 'app-email-writer',
  templateUrl: './email-writer.component.html',
  styleUrls: ['./email-writer.component.css']
})
export class EmailWriterComponent implements OnInit {
  
  response: any = [];
  apiresult: string = "";

  emailType: any[] = [
    'Formal','Informal','Apology','Business','Job Application','Reminder'
  ];

  tonePreferences: any[] = [
    'Polite','Friendly','Strict','Appreciative'
  ];

  purposeContexts: string[] = [
    'Meeting Request','Follow-up','Thank You','Complaint','Introduction'
  ];

  detailsOptions: string[] = [
    'Include specific dates','Mention previous correspondence',
    'Highlight key points','Add a call to action','Keep it concise'
  ];

  formData: any = {
    emailType: '',
    purpose: '',
    tone: '',
    details: ''
  };

  constructor(private router: Router, private api: GeminiApiService) {}

  ngOnInit(): void {}

      submit(){
  this.api.load(this.formData).subscribe((res: any) => {
    const text = res.candidates[0].content.parts[0].text;

    const parse = JSON.parse(text);

    this.response = {
     text: parse.title[0].text,
     Name: parse.title[0].Name
    };
    console.log(this.response);
  });
  }
}