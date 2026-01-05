import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SharedService {

  constructor(private http:HttpClient) {
    
   }

    // getAllData
   getUsers() {
    return this.http.get<any[]>("http://localhost:3000/users");
  }

  //postData
  postdata(data:any){
    return this.http.post("http://localhost:3000/users", data)
  }

}
