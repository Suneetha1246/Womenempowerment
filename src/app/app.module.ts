import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './sharepage/navbar/navbar.component';
import { FooterComponent } from './sharepage/footer/footer.component';
import { AboutusComponent } from './pages/aboutus/aboutus.component';
import { LegislationsandpolicyComponent } from './pages/legislationsandpolicy/legislationsandpolicy.component';
import { StepComponent } from './pages/step/step.component';
import { NgosComponent } from './pages/ngos/ngos.component';
import { AdminComponent } from './pages/admin/admin.component';
import { ContactusComponent } from './pages/contactus/contactus.component';
import { HomeComponent } from './pages/home/home.component';
import { HeaderComponent } from './sharepage/header/header.component';
import { NgoComponent } from './pages/ngo/ngo.component';
import { TraineesComponent } from './pages/trainees/trainees.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { CriteriaComponent } from './pages/criteria/criteria.component';
import { OrganisationsComponent } from './pages/organisations/organisations.component';
import { FundingnormsComponent } from './pages/fundingnorms/fundingnorms.component';
import { RegisterComponent } from './pages/register/register.component';
import { StatusComponent } from './pages/status/status.component';
import { FaqComponent } from './pages/faq/faq.component';
import { LoginComponent } from './pages/login/login.component';
import { GuidelinesComponent } from './guidelines/guidelines.component';
import { TrainingsectorsComponent } from './trainingsectors/trainingsectors.component';
import { TrainingprogrammesComponent } from './trainingprogrammes/trainingprogrammes.component';
import { NgoinfoComponent } from './ngoinfo/ngoinfo.component';
import { StepregistrationComponent } from './stepregistration/stepregistration.component';
import { StephelpComponent } from './stephelp/stephelp.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    AboutusComponent,
    LegislationsandpolicyComponent,
    StepComponent,
    NgosComponent,
    AdminComponent,
    FaqComponent,
    ContactusComponent,
    HomeComponent,
    HeaderComponent,
    NgoComponent,
    TraineesComponent,
    DashboardComponent,
    CriteriaComponent,
    OrganisationsComponent,
    FundingnormsComponent,
    RegisterComponent,
    StatusComponent,
    LoginComponent,
    GuidelinesComponent,
    TrainingsectorsComponent,
    TrainingprogrammesComponent,
    NgoinfoComponent,
    StepregistrationComponent,
    StephelpComponent,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
