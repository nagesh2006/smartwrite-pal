import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GeminiApiService } from '../service/gemini-api.service';
@Component({
  selector: 'app-email-display',
  templateUrl: './email-display.component.html',
  styleUrls: ['./email-display.component.css']
})
export class EmailDisplayComponent implements OnInit {
  
  receivedData:any = [];
  apiresult:any;


  



  constructor(
    private router:Router, 
    private api:GeminiApiService 
  ) { }

  ngOnInit(): void {
    const navigation= this.router.getCurrentNavigation();
    this.receivedData=navigation?.extras?.state?.['formData'];

    

    console.log(this.receivedData);

    if(this.receivedData){
      this.api.load(this.receivedData).subscribe((result:any)=>{
        console.log(result);
        this.apiresult=result;
      });
  }
}

}
