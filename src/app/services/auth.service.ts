import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient) { }

  // apiUrl = 'http://localhost:5000'
  apiUrl = 'http://32.236.173.68:5000/get'
  getUserDetails() {
    return this.http.get(`${this.apiUrl}/get`)
  }
  updateUserDetails(user: any) {
    return this.http.put(`${this.apiUrl}/update/${user._id}`, user)
  }
  deleteUserDetails(user: any) {
    return this.http.delete(`${this.apiUrl}/delete/${user._id}`)
  }
}
