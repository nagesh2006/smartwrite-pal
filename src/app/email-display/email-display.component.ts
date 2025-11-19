import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GeminiApiService } from '../service/gemini-api.service';

@Component({
  selector: 'app-email-display',
  templateUrl: './email-display.component.html',
  styleUrls: ['./email-display.component.css']
})
export class EmailDisplayComponent implements OnInit {
  formData: any;
  receivedData: any;
  apiresult: any;
  email: any;

  constructor(private router: Router, private api: GeminiApiService) { }

  ngOnInit(): void {
    // First try to get the navigation extras (available right after router.navigate)
    const navigation = this.router.getCurrentNavigation();

    // router.getCurrentNavigation()?.extras?.state is only available during the navigation lifecycle.
    // When the user refreshes or opens the URL directly, that value will be undefined.
    // The browser history.state holds the state object for the current history entry as a fallback.
    this.receivedData = navigation?.extras?.state?.['formData'] ?? (history.state && (history.state as any).formData) ?? null;

    console.log('receivedData:', this.receivedData);

    if (this.receivedData) {
      // If receivedData exists, call the API.
      this.api.load(this.receivedData).subscribe((result: any) => {
        console.log('api result:', result);
        this.apiresult = result;
      }, (err: any) => {
        console.error('API error:', err);
      });
    } else {
      // No navigation state found. Possible causes:
      // - The user navigated directly to /result (no state provided)
      // - The form submit used a different key when passing state
      // You can redirect back to the writer or handle this case as needed.
      console.warn('No form data found in navigation state.');
      // this.router.navigate(['/']);
    }
  }

}

