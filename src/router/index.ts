import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '../views/HomePage.vue';
import InfoPage from '../views/InfoPage.vue';
import ContactPage from '../views/ContactPage.vue';
import RegisterPage from '../views/RegisterPage.vue';
import HomeComponent from '../components/HomeComponent.vue';
import Product1 from '@/views/product1.vue';
import Product2 from '@/views/product2.vue';
import Product3 from '@/views/product3.vue';
import Product4 from '@/views/product4.vue';
import TopupComponent from '@/components/TopupComponent.vue';
import ShopComponent from '@/components/ShopComponent.vue';
import CartComponent from '@/components/CartComponent.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomePage
  },
  {
    path: '/home',
    name: 'HomeComponent',
    component: HomeComponent
  },
  {
    path: '/info',
    name: 'Info',
    component: InfoPage
  },
  {
    path: '/contact',
    name: 'Contact',
    component: ContactPage
  },
  {
    path: '/register',
    name: 'Register',
    component: RegisterPage
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/IoginPage.vue') // แก้ชื่อไฟล์ให้ตรงกับที่ถูกต้อง (IoginPage.vue)
  },
  {
  path: '/reset-password',
  name: 'ResetPassword',
  component: () => import('@/views/ResetPasswordPage.vue')
},
{
  path: '/profile',
  name: 'Profile',
  component: () => import('@/views/Profile.vue')
},
{
  path: '/product1',
  name: 'Product1',
  component: Product1
},
{
  path: '/product2',
  name: 'Product2',
  component: Product2
},
{
  path: '/product3',
  name: 'Product3',
  component: Product3
},
{
  path: '/product4',
  name: 'Product4',
  component: Product4
},
{
  path: '/product5',
  name: 'Product5',
  component: () => import('@/views/product5.vue')
},
{
  path: '/topup',
  name: 'Topup',
  component: TopupComponent
},
{
  path: '/shop',
  name: 'ShopComponent',
  component: () => import('@/components/ShopComponent.vue')
},
{
  path: '/cart',
  name: 'CartPage',
  component: () => import('@/views/CartPage.vue')
}
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;