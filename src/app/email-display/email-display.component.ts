import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-email-display',
  templateUrl: './email-display.component.html',
  styleUrls: ['./email-display.component.css']
})
export class EmailDisplayComponent implements OnInit {
  [x: string]: any;
  formData: any;
  receivedData: any;



  constructor(private router:Router ) { }

  ngOnInit(): void {
    const navigation= this.router.getCurrentNavigation();
    this.receivedData=navigation?.extras?.state?.['formData'];
  }

}
