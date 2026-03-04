import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DotnetService {

  constructor(private HttpClient: HttpClient) { }

  getSaluti = () : Observable<object> => this.HttpClient.get('http://localhost:8050/api/saluti');
}
