import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Coffee } from '../models/coffee.interface';

@Injectable({
  providedIn: 'root'
})
export class CoffeeService {
  private apiUrl = 'https://api.sampleapis.com/coffee/hot';

  constructor(private http: HttpClient) {}

  getHotCoffees(): Observable<Coffee[]> {
    return this.http.get<Coffee[]>(this.apiUrl);
  }
}

