import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '../views/HomePage.vue';
import InfoPage from '../views/InfoPage.vue';
import ContactPage from '../views/ContactPage.vue';
import HomeComponent from '../components/HomeComponent.vue';
import Product1 from '@/views/product1.vue';
import Product2 from '@/views/product2.vue';
import Product3 from '@/views/product3.vue';
import Product4 from '@/views/product4.vue';
import ShopComponent1 from '@/components/ShopComponent1.vue';
import ShopComponent2 from '@/components/ShopComponent2.vue';
import ShopComponent3 from '@/components/ShopComponent3.vue';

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
    // ไม่มี RegisterPage จริง ให้ redirect ไปหน้า Home ชั่วคราว
    redirect: '/home'
  },
  {
    path: '/login',
    name: 'Login',
    // ใช้ LoginView.vue แทน IoginComponent
    component: () => import('@/views/LoginView.vue')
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
  path: '/product6',
  name: 'Product6',
  component: () => import('@/views/product6.vue')
},
{
  path: '/product7',
  name: 'Product7',
  component: () => import('@/views/product7.vue')
},
{
  path: '/product8',
  name: 'Product8',
  component: () => import('@/views/product8.vue')
},
{
  path: '/product9',
  name: 'Product9',
  component: () => import('@/views/product9.vue')
},
{
  path: '/product10',
  name: 'Product10',
  component: () => import('@/views/product10.vue')
},
{
  path: '/product11',
  name: 'Product11',
  component: () => import('@/views/product11.vue')
},
{
    path: '/product12',
    name: 'Product12',
    component: () => import('@/views/product12.vue'),
},
  {
    path: '/product13',
    name: 'Product13',
    component: () => import('@/views/product13.vue'),
  },
  {
    path: '/product14',
    name: 'Product14',
    component: () => import('@/views/product14.vue'),
  },
  {
    path: '/product15',
    name: 'Product15',
    component: () => import('@/views/product15.vue'),
  },
{
  path: '/product16',
  name: 'Product16',
  component: () => import('@/views/product16.vue'),
},
{
  path: '/product17',
  name: 'Product17',
  component: () => import('@/views/product17.vue'),
},
{
  path: '/product18',
  name: 'Product18',
  component: () => import('@/views/product18.vue'),
},
{
  path: '/product18',
  name: 'Product18',
  component: () => import('@/views/product18.vue'),
},
{
  path: '/product19',
  name: 'Product19',
  component: () => import('@/views/product19.vue'),
},
{
  path: '/product20',
  name: 'Product20',
  component: () => import('@/views/product20.vue'),
},
{
  path: '/product21',
  name: 'Product21',
  component: () => import('@/views/product21.vue'),
},
{
  path: '/product22',
  name: 'Product22',
  component: () => import('@/views/product22.vue'),
},
{
  path: '/product23',
  name: 'Product23',
  component: () => import('@/views/product23.vue'),
},
{
  path: '/product24',
  name: 'Product24',
  component: () => import('@/views/product24.vue'),
},
{
  path: '/product25',
  name: 'Product25',
  component: () => import('@/views/product25.vue'),
},
{
  path: '/product26',
  name: 'Product26',
  component: () => import('@/views/product26.vue'),
},
{
  path: '/product27',
  name: 'Product27',
  component: () => import('@/views/product27.vue'),
},
{
  path: '/product28',
  name: 'Product28',
  component: () => import('@/views/product28.vue'),
},
{
  path: '/product29',
  name: 'Product29',
  component: () => import('@/views/product29.vue'),
},
{
  path: '/product30',
  name: 'Product30',
  component: () => import('@/views/product30.vue'),
},
{
  path: '/product31',
  name: 'Product31',
  component: () => import('@/views/product31.vue'),
},
{
  path: '/product32',
  name: 'Product32',
  component: () => import('@/views/product32.vue'),
},
{
  path: '/product33',
  name: 'Product33',
  component: () => import('@/views/product33.vue'),
},
{
  path: '/product34',
  name: 'Product34',
  component: () => import('@/views/product34.vue'),
},
{
  path: '/product35',
  name: 'Product35',
  component: () => import('@/views/product35.vue'),
},
{
  path: '/product36',
  name: 'Product36',
  component: () => import('@/views/product36.vue'),
},
{
  path: '/product37',
  name: 'Product37',
  component: () => import('@/views/product37.vue'),
},
{
  path: '/product38',
  name: 'Product38',
  component: () => import('@/views/product38.vue'),
},
{
  path: '/product39',
  name: 'Product39',
  component: () => import('@/views/product39.vue'),
},
{
  path: '/product40',
  name: 'Product40',
  component: () => import('@/views/product40.vue'),
},
{
  path: '/product41',
  name: 'Product41',
  component: () => import('@/views/product41.vue'),
},
{
  path: '/shopcomponent1',
  name: 'ShopComponent1',
  component: () => import('@/components/ShopComponent1.vue')
},
{
  path: '/shop88',
  name: 'ShopComponent2',
  component: () => import('@/components/ShopComponent2.vue')
},
{
  path: '/shopMobile',
  name: 'ShopComponent3',
  component: () => import('@/components/ShopComponent3.vue')
},
{
  path: '/shoplaptop',
  name: 'ShopComponent4',
  component: () => import('@/components/ShopComponent4.vue')
},
{
  path: '/shopIT',
  name: 'ShopComponent5',
  component: () => import('@/components/ShopComponent5.vue')
},
{
  path: '/cart',
  name: 'CartPage',
  component: () => import('@/views/CartPage.vue')
},
{
  path: '/profile',
  name: 'ProfilePage',
  component: () => import('@/views/ProfilePage.vue')
}
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;