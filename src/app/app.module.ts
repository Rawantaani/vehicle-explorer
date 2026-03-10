import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MAT_DATE_FORMATS, MatNativeDateModule } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
export const YEAR_FORMATS = {
  parse:   { dateInput: 'YYYY' },
  display: {
    dateInput:          'YYYY',
    monthYearLabel:     'YYYY',
    dateA11yLabel:      'YYYY',
    monthYearA11yLabel: 'YYYY'
  }
};
@NgModule({
  declarations: [
    AppComponent
  ],
 imports: [
    BrowserModule,
    AppRoutingModule,
   FormsModule,
   HttpClientModule,
  ReactiveFormsModule,
 BrowserAnimationsModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatInputModule,
  ],
providers: [
    { provide: MAT_DATE_FORMATS, useValue: YEAR_FORMATS },
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
