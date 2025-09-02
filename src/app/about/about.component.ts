
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,           
  imports: [CommonModule, RouterLink], 
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  title = 'my-typescript-app';
  name = "Rieci Angel L. Estimada";

  titleOne = "Personal Information:".toUpperCase();

  titleTwo = "Education:".toUpperCase();

  titleThree = "Awards & Recognition:".toUpperCase();

  titleFour = "Skills & Talents:".toUpperCase();

  age = 19;

  dateOfBirth = "June 25, 2006";

  placeOfBirth = "Tayug Pangasinan";

  contact = "09052321131";

  baguioAddress = "Camia st. Sunnyside Fairview";

  college = "August 2024 - Present<br>Bachelor of Science in Computer Science<br>University of Baguio<br>Baguio City";

  highschool = "March 2024<br>Wesleyan University Colleges<br>Maria Aurora";

  elementary = "March 2016<br>Debucao Elementary School<br>Maria Aurora";

  champion = "Sports<br>Provincial Meet<br>November 2014<br>Baler , Aurora";

  skillsTalents = "- Playing Badminton, Playing Volleyball, Playing Guitar"
}
