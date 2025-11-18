import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { EmailWriterComponent } from './email-writer/email-writer.component';
import { EmailDisplayComponent } from './email-display/email-display.component';

@NgModule({
  declarations: [
    AppComponent,
    EmailWriterComponent,
    EmailDisplayComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
