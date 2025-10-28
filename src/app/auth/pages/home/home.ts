import { Component } from '@angular/core';
import {BlogService} from '../../services/blog/blog.service';
import {CommonModule} from '@angular/common';
import {TruncatePipe} from '../../../pipes/truncate.pipe';
import {Router} from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  constructor(private blogService: BlogService,private router: Router) {
  }

  blogs: any[] = [];

  ngOnInit(): void {
    this.loadBlogs();
  }

  goToBlog(id: string) {
    this.router.navigate(['/blog', id]);
  }

  loadBlogs(): void {
    this.blogService.getAll().subscribe({
      next: (data) => {
        this.blogs = data;
        console.log('Tüm bloglar:', this.blogs);
      },
      error: (err) => {
        console.error('Blogları alırken hata:', err);
      }
    });
  }


}
