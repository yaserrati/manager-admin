import { Routes } from '@angular/router';
import { LoginComponent } from './components/auth/login/login.component';
import { HomeComponent } from './components/home/home.component';
import { AppLayoutComponent } from './layout/app-layout/app-layout.component';
import { DefaultLayoutComponent } from './layout/default-layout/default-layout.component';
import { DashboardComponent } from './components/dashboard/dashboard/dashboard.component';
import { CategoriesComponent } from './components/home/categories/categories.component';
import { ProductsComponent } from './components/home/products/products.component';

export const routes: Routes = [
    {
      path: '',
      component: DefaultLayoutComponent,
      children: [
        {
          path: 'login',
          component: LoginComponent,
        },
        {
          path: 'home',
          component: HomeComponent,
        },
      ]
    },
    {
      path: 'admin',
      component: AppLayoutComponent,
      //canActivate: [AngularFireAuthGuard],
      children: [
        {
          path: 'dashboard',
          component: DashboardComponent,
        },
        {
          path: 'categories',
          component: CategoriesComponent,
        },
        {
          path: 'products',
          component: ProductsComponent,
        },
      ],
    },
    { path: "**", redirectTo: "/home" },
  ];
