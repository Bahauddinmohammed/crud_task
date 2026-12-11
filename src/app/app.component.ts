import { Component, OnInit } from '@angular/core';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'myApp';
  userDetails: any = []
  status!: boolean
  constructor(private authService: AuthService) { }
  ngOnInit(): void {
    this.getUser()
  }

  getUser() {
    this.authService.getUserDetails().subscribe({
      next: (res: any) => {
        console.log(res)
        this.userDetails = res.userDetails
      },
      error: (err) => {
        console.log(err)
      }
    })
  }

  updateUser(user: any) {
    user.isActive = !user.isActive
    this.authService.updateUserDetails(user).subscribe({
      next: (res: any) => {
        console.log(res)
        this.getUser()
      },
      error: (err) => {
        console.log(err)
      }
    })
  }

  deleteUser(user: any) {
    this.authService.deleteUserDetails(user).subscribe({
      next: (res: any) => {
        console.log(res)
        this.getUser()
      },
      error: (err) => {
        console.log(err)
      }
    })
  }
}
