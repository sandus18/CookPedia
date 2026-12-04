import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing-module';
import { Dashboard } from './dashboard/dashboard';
import { UserList } from './user-list/user-list';
import { RecipeList } from './recipe-list/recipe-list';
import { FeedbackList } from './feedback-list/feedback-list';
import { ManageRecipe } from './manage-recipe/manage-recipe';
import { AdminHeader } from './admin-header/admin-header';
import { AdminSidebar } from './admin-sidebar/admin-sidebar';
import { DownloadList } from './download-list/download-list';

@NgModule({
  declarations: [
    Dashboard,
    UserList,
    RecipeList,
    FeedbackList,
    ManageRecipe,
    AdminHeader,
    AdminSidebar,
    DownloadList,
  ],
  imports: [CommonModule, AdminRoutingModule],
})
export class AdminModule {}
