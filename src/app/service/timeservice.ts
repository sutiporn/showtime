import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Timeservice {
  apiTimes = 'http://localhost:53258/api';
  constructor(private http: HttpClient) { }
  httpOptions = {
    headers: new HttpHeaders({
      'content-type': 'application/json'
    })
  }
   getTimebyDate(date:any)
  {
   return  this.http.get(this.apiTimes+'/TimeScan/'+date,this.httpOptions);
  }
  downloadPDF(date:any)
  {
    return this.http.get(this.apiTimes+"/TimeScan/report/"+date,{responseType: 'blob'});
  }
}
