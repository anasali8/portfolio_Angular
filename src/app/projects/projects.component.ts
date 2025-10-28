import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {

  projects = [
    {
      title: 'E-commerce Application',
      description: 'A full-featured e-commerce platform with product catalog, shopping cart, and secure checkout. Implements user authentication, order management, and admin dashboard.',
      tech: ['PHP', 'MySQL', 'HTML', 'CSS'],
      image: 'assets/images/projects/ecommerce.png',
      url: 'https://github.com/anasali8'
    },
    {
      title: 'POS & Inventory System',
      description: 'Modern Point-of-Sale desktop application with real-time inventory tracking, sales analytics, and comprehensive reporting. Features barcode scanning and receipt printing.',
      tech: ['C#', '.NET', 'SQL Server', 'Crystal Reports'],
      image: 'assets/images/projects/ecommerce.png',
      url: 'https://github.com/anasali8'
    },
    {
      title: 'Clinic Management System',
      description: 'Comprehensive healthcare management solution for clinics. Handles patient records, appointment scheduling, billing, and medical history tracking.',
      tech: ['C#', 'ASP.NET', 'Entity Framework', 'SQL Server'],
      image: 'assets/images/projects/ecommerce.png',
      url: 'https://github.com/anasali8'
    },
    
  ];

}
