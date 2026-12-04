import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Recipes } from './recipes/recipes';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Login } from './login/login';
import { Register } from './register/register';
import { Profile } from './profile/profile';
import { Collection } from './collection/collection';

export const routes: Routes = [
    // http://localhost:4200/   -Home
    {
        path: "", component: Home, title: "Home"
    },
    // http://localhost:4200/recipes   - Recipes
    {
        path: "recipes", component: Recipes, title: "All Recipes"
    },
    // http://localhost:4200/about   - About 
    {
        path: "about", component: About, title: "About"
    },
    // http://localhost:4200/contact   - Contact
    {
        path: "contact", component: Contact, title: "Contact"
    },
    // http://localhost:4200/login   - Login
    {
        path: "login", component: Login, title: "Login"
    },
    // http://localhost:4200/register   - Register
    {
        path: "register", component: Register, title: "Register"
    },
    // http://localhost:4200/profile   - Profile
    {
        path: "profile", component: Profile, title: "Profile"
    },
    // http://localhost:4200/recipes   - Recipes
    {
        path: "recipes", component: Recipes, title: "Recipes"
    },
    // http://localhost:4200/collection   - Collection
    {
        path: "collection", component: Collection, title: "Collection"
    }

];


