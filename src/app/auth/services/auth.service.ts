import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Injectable} from '@angular/core';

interface LoginRequest {
  email: string;
  password: string;
}

interface LoginResponse {
  access_token: string;
  user:any;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl:string= "http://localhost:3001/api/v1/auth/login";
  constructor(private http: HttpClient) {}
  login(data: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(this.apiUrl, data);
  }
}
