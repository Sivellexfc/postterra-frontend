import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  constructor(private http: HttpClient) { }
  apiUrl:string = "http://localhost:3001/api/v1/blogs";

  createBlog(data: {title:string, content:any, authorId:string,drawingId?:string}):Observable<any>{
    return this.http.post<any>(this.apiUrl + "/new",data);
  }

  getAll():Observable<any>{
    return this.http.get<any>(this.apiUrl);
  }

  get(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/get/${id}`);
  }

}
