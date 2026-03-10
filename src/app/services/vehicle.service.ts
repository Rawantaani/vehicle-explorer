import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface VehicleMake { Make_ID: number; Make_Name: string; }
export interface VehicleType { VehicleTypeName: string; }
export interface VehicleModel { Model_Name: string; }

@Injectable({
  providedIn: 'root'
})
export class VehicleService {
  constructor(private http: HttpClient) {}

  getMakes(): Observable<any> {
    return this.http.get('https://vpic.nhtsa.dot.gov/api/vehicles/getallmakes?format=json');
  }





  
  getTypes(makeId: number): Observable<any> {
    return this.http.get(`https://vpic.nhtsa.dot.gov/api/vehicles/GetVehicleTypesForMakeId/${makeId}?format=json`);
  }

  getModels(makeId: number, year: number): Observable<any> {
    return this.http.get(`https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMakeIdYear/makeId/${makeId}/modelyear/${year}?format=json`);
  }
}