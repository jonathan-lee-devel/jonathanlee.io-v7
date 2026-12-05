import { Component } from '@angular/core';
import {
  BulletList,
  ContactFooter,
  Hero,
  NavItem,
  PageSection,
  ProjectEntry,
  SiteHeader,
  SkillRow,
  TimelineEntry,
} from '../components';
import {
  contactLinks,
  education,
  profile,
  projects,
  roles,
  skillGroups,
} from '../data/portfolio';

@Component({
  selector: 'app-landing-page',
  imports: [
    BulletList,
    ContactFooter,
    Hero,
    PageSection,
    ProjectEntry,
    SiteHeader,
    SkillRow,
    TimelineEntry,
  ],
  templateUrl: './landing-page.html',
})
export class LandingPage {
  protected readonly profile = profile;
  protected readonly contactLinks = contactLinks;
  protected readonly roles = roles;
  protected readonly skillGroups = skillGroups;
  protected readonly projects = projects;
  protected readonly education = education;

  protected readonly nav: readonly NavItem[] = [
    { label: 'Experience', fragment: 'experience' },
    { label: 'Skills', fragment: 'skills' },
    { label: 'Projects', fragment: 'projects' },
    { label: 'Education', fragment: 'education' },
  ];
}
