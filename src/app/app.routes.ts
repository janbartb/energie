import { Routes } from '@angular/router';
import { Home } from './home/home';
import { CmpVoorschotten } from './cmp-voorschotten/cmp-voorschotten';
import { CmpSeizoen } from './cmp-seizoen/cmp-seizoen';

export const routes: Routes = [
    { path: 'seizoen/:jaar', component: CmpSeizoen },
    { path: 'voorschot', component: CmpVoorschotten },
    { path: 'home', component: Home },
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: '**', redirectTo: 'home', pathMatch: 'full' }
];
