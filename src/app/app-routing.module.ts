import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { EmailWriterComponent } from './email-writer/email-writer.component';
import { EmailDisplayComponent } from './email-display/email-display.component';


const routes: Routes = [
  {
    path: '', component:  EmailWriterComponent

  }
  ,
  {
    path: 'result', component: EmailDisplayComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
