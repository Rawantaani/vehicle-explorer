import { Component, OnInit } from '@angular/core';
import { VehicleService, VehicleMake, VehicleType, VehicleModel } from '../app/services/vehicle.service';
import { MatDatepicker } from '@angular/material/datepicker';
import { ViewChild } from '@angular/core';
import { FormControl } from '@angular/forms';
import  { Moment } from 'moment';
import * as moment from 'moment';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { MAT_MOMENT_DATE_ADAPTER_OPTIONS, MomentDateAdapter } from '@angular/material-moment-adapter';

export const YEAR_ONLY_FORMAT = {
  parse: { dateInput: 'YYYY' },
  display: {
    dateInput: 'YYYY',       
    monthYearLabel: 'YYYY',
    dateA11yLabel: 'YYYY',
    monthYearA11yLabel: 'YYYY',
  },
};

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
   providers: [                                          
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE, MAT_MOMENT_DATE_ADAPTER_OPTIONS]
    },
    { provide: MAT_DATE_FORMATS, useValue: YEAR_ONLY_FORMAT },
  ],
})


export class AppComponent implements OnInit {
  makes: VehicleMake[] = [];
  vehicleTypes: VehicleType[] = [];
  models: VehicleModel[] = [];
  year: number = 2020;
  selectedMakeId: number = 0;
  selectedType: string = '';
  isLoading = false;

  years: number[] = [2024, 2023, 2022, 2021, 2020, 2019, 2018, 2015];

  constructor(private vehicleService: VehicleService) {}
@ViewChild('picker') picker!: MatDatepicker<Date>;

openPicker() {
  this.picker.open();
}

  ngOnInit(): void {
    this.isLoading = true;
    this.vehicleService.getMakes().subscribe(
      res => { this.makes = res.Results || []; this.isLoading = false; },
      err => { console.error(err); this.isLoading = false; }
    );
  }

onMakeChange(makeId: string | number) {
  this.selectedMakeId = Number(makeId); 
  this.vehicleTypes = [];
  this.models = [];
  this.selectedType = '';

  if (!this.selectedMakeId) return;

  this.isLoading = true;
  this.vehicleService.getTypes(this.selectedMakeId).subscribe(
    res => { this.vehicleTypes = res.Results || []; this.isLoading = false; },
    err => { console.error(err); this.isLoading = false; }
  );
}

  searched = false;

loadModels() {
  if (!this.selectedMakeId || !this.year) return;
  this.isLoading = true;
  this.searched = false;
  this.vehicleService.getModels(this.selectedMakeId, this.year).subscribe({
    next: (res) => {
      this.models = res.Results || [];
      this.isLoading = false;
      this.searched = true;
    },
    error: (err) => {
      console.error(err);
      this.isLoading = false;
      this.searched = true;
    }
  });
}
selectedYear: string = '';

chosenYearHandler(normalizedYear: Moment, datepicker: MatDatepicker<Moment>) {
  this.year = normalizedYear.year();
  this.selectedYear = String(this.year);
  datepicker.close();
}
}