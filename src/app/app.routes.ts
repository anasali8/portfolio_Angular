import { Routes } from '@angular/router';

import { AboutComponent } from './about/about.component';
import { ProjectsComponent } from './projects/projects.component';
import { ContactComponent } from './contact/contact.component';

export const routes: Routes = [
	{ path: 'about', component: AboutComponent, title: 'About - Anas Ali' },
	{ path: 'projects', component: ProjectsComponent, title: 'Projects - Anas Ali' },
	{ path: 'contact', component: ContactComponent, title: 'Contact - Anas Ali' },
	{ path: '', redirectTo: 'about', pathMatch: 'full' },
	{ path: '**', redirectTo: '' }
];
