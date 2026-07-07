import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GuidelinesComponent } from './guidelines/guidelines.component';
import { NgoinfoComponent } from './ngoinfo/ngoinfo.component';
import { AboutusComponent } from './pages/aboutus/aboutus.component';
import { AdminComponent } from './pages/admin/admin.component';
import { ContactusComponent } from './pages/contactus/contactus.component';
import { CriteriaComponent } from './pages/criteria/criteria.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { FaqComponent } from './pages/faq/faq.component';
import { FundingnormsComponent } from './pages/fundingnorms/fundingnorms.component';
import { HomeComponent } from './pages/home/home.component';
import { LegislationsandpolicyComponent } from './pages/legislationsandpolicy/legislationsandpolicy.component';
import { LoginComponent } from './pages/login/login.component';
import { NgoComponent } from './pages/ngo/ngo.component';
import { NgosComponent } from './pages/ngos/ngos.component';
import { OrganisationsComponent } from './pages/organisations/organisations.component';
import { RegisterComponent } from './pages/register/register.component';
import { StatusComponent } from './pages/status/status.component';
import { StepComponent } from './pages/step/step.component';
import { TraineesComponent } from './pages/trainees/trainees.component';
import { StephelpComponent } from './stephelp/stephelp.component';
import { StepregistrationComponent } from './stepregistration/stepregistration.component';
import { TrainingprogrammesComponent } from './trainingprogrammes/trainingprogrammes.component';
import { TrainingsectorsComponent } from './trainingsectors/trainingsectors.component';
/* import { HomeComponent } from './pages/step/home.component'; */
const routes: Routes = [

  {path:'',component:HomeComponent},
  {path:'admin/aboutus', component:AboutusComponent},
  {path:'admin',component:AdminComponent},
  {path:'contactus',component:ContactusComponent},
  {path:'ngos/faq',component:FaqComponent},
  {path:'step/lnp',component:LegislationsandpolicyComponent},
  {path:'ngos',component:NgosComponent},
  {path:'step',component:StepComponent},
  {path:'admin/ngo',component:NgoComponent},
  {path:'admin/trainees',component:TraineesComponent},
  {path:'ngos/dashboard',component:DashboardComponent},
  {path:'ngos/criteria',component:CriteriaComponent},
  {path:'ngos/organisations',component:OrganisationsComponent},
  {path:'ngos/fundingnorms',component:FundingnormsComponent},
  {path:'ngos/register',component:RegisterComponent},
  {path:'ngos/status',component:StatusComponent},
  {path:'login',component:LoginComponent},
  {path:'step/guidelines',component:GuidelinesComponent},
  {path:'step/trainingsectors',component:TrainingsectorsComponent},
  {path:'step/trainingprogrammes',component:TrainingprogrammesComponent},
  {path:'step/ngoinfo',component:NgoinfoComponent},
  {path:'step/stepregistration',component:StepregistrationComponent},
  {path:'step/stephelp',component:StephelpComponent},

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
