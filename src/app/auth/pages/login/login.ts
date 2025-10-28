import { Component } from '@angular/core';
import { NzInputModule } from 'ng-zorro-antd/input';
import { FormsModule } from '@angular/forms';
import {AuthService} from '../../services/auth.service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [NzInputModule,FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email:string = '';
  password:string = '';
  loading:boolean = false;

  constructor(private authService: AuthService,private router: Router) {
  }

  submit(){
    console.log(this.email);
    console.log(this.password);
    this.authService.login({email:this.email,password:this.password}).subscribe(
      {
        next: (res) => {
          console.log("login success");
          console.log(res);
          localStorage.setItem('token',res.access_token);
          this.router.navigate(['/home']);
        },
        error: (err) => {
          console.log("Login failed : ",err);
        },
        complete: () => {
          this.loading = false;
        }
      }
    )
  }
}
