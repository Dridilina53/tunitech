import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface TeamMember {
  name: string;
  role: string;
  department: string;
  description: string;
  skills: string[];
  experience: string;
  imageColor: string;
  social: {
    linkedin?: string;
    email?: string;
    github?: string;
  };
}

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './team.component.html',
  styleUrls: ['./team.component.scss']
})
export class TeamComponent {
  teamMembers: TeamMember[] = [
    {
      name: 'Ahmed Ben Ali',
      role: 'Directeur Marketing',
      department: 'Direction',
      description: 'Expert en stratégies marketing digital avec plus de 10 ans d\'expérience dans le secteur. Passionné par l\'innovation et le growth hacking.',
      skills: ['Stratégie', 'Growth Hacking', 'Analyse de marché', 'Leadership'],
      experience: '15 ans',
      imageColor: '#2A4B8C',
      social: {
        linkedin: '#',
        email: 'ahmed@tuniteck.tn'
      }
    },
    {
      name: 'Fatma Khaled',
      role: 'Chef de Projet Senior',
      department: 'Gestion de Projet',
      description: 'Spécialiste en gestion de projets marketing et coordination d\'équipe. Certifiée PMP avec une expertise en méthodologie agile.',
      skills: ['Gestion de projet', 'Agile/Scrum', 'Planification', 'Ressources'],
      experience: '8 ans',
      imageColor: '#FF6B35',
      social: {
        linkedin: '#',
        email: 'fatma@tuniteck.tn',
        github: '#'
      }
    },
    {
      name: 'Mohamed Salah',
      role: 'Développeur Full Stack',
      department: 'Technologie',
      description: 'Développeur passionné par les technologies web modernes. Expert en Angular, Node.js et architecture cloud.',
      skills: ['Angular', 'Node.js', 'TypeScript', 'AWS', 'API Design'],
      experience: '6 ans',
      imageColor: '#00C9B1',
      social: {
        linkedin: '#',
        email: 'mohamed@tuniteck.tn',
        github: '#'
      }
    },
    {
      name: 'Salma Trabelsi',
      role: 'Designer UI/UX Senior',
      department: 'Design',
      description: 'Designer créative avec un œil pour le design centré sur l\'utilisateur. Expert en Figma, Adobe Creative Suite et design system.',
      skills: ['UI/UX Design', 'Figma', 'Prototypage', 'Design System', 'Research'],
      experience: '7 ans',
      imageColor: '#9C27B0',
      social: {
        linkedin: '#',
        email: 'salma@tuniteck.tn'
      }
    },
    {
      name: 'Youssef Amri',
      role: 'Expert SEO & Analytics',
      department: 'Marketing Digital',
      description: 'Spécialiste en optimisation pour les moteurs de recherche et analyse de données. Passionné par les données et les performances.',
      skills: ['SEO', 'Google Analytics', 'Data Analysis', 'SEM', 'Reporting'],
      experience: '5 ans',
      imageColor: '#FF9800',
      social: {
        linkedin: '#',
        email: 'youssef@tuniteck.tn'
      }
    },
    {
      name: 'Lina Ben Amor',
      role: 'Responsable Social Media',
      department: 'Marketing Digital',
      description: 'Créatrice de contenu et stratège en médias sociaux. Expert en community management et campagnes virales.',
      skills: ['Social Media', 'Content Creation', 'Community Mgmt', 'Influencers'],
      experience: '4 ans',
      imageColor: '#E91E63',
      social: {
        linkedin: '#',
        email: 'lina@tuniteck.tn'
      }
    }
  ];

  departments = [
    { name: 'Direction', count: 1, color: '#2A4B8C' },
    { name: 'Gestion de Projet', count: 1, color: '#FF6B35' },
    { name: 'Technologie', count: 1, color: '#00C9B1' },
    { name: 'Design', count: 1, color: '#9C27B0' },
    { name: 'Marketing Digital', count: 2, color: '#FF9800' }
  ];

  stats = {
    totalMembers: 6,
    avgExperience: '7.5 ans',
    completedProjects: 150,
    clientSatisfaction: '98%'
  };
  getMemberInitials(name: string): string {
    if (!name) return '';
    return name.split(' ').map(n => n[0]).join('');
}
}