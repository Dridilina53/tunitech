import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  features = [
    {
      icon: 'bi-kanban',
      title: 'Tableaux Kanban',
      description: 'Visualisez l\'avancement de vos projets avec des tableaux Kanban personnalisables.',
      color: 'primary'
    },
    {
      icon: 'bi-calendar-check',
      title: 'Planification Intelligente',
      description: 'Planifiez vos tâches marketing avec des échéances et rappels automatisés.',
      color: 'secondary'
    },
    {
      icon: 'bi-bar-chart',
      title: 'Analytique Avancée',
      description: 'Analysez la performance de votre équipe avec des rapports détaillés en temps réel.',
      color: 'accent'
    },
    {
      icon: 'bi-people',
      title: 'Collaboration',
      description: 'Travaillez en équipe avec des commentaires, mentions et partage de fichiers.',
      color: 'primary'
    },
    {
      icon: 'bi-bell',
      title: 'Notifications',
      description: 'Restez informé avec des notifications en temps réel sur toutes vos tâches.',
      color: 'secondary'
    },
    {
      icon: 'bi-shield-check',
      title: 'Sécurité',
      description: 'Vos données sont sécurisées avec chiffrement de bout en bout et sauvegardes automatiques.',
      color: 'accent'
    }
  ];

  testimonials = [
    {
      name: 'Karim Bouchama',
      role: 'Directeur Marketing, DigitalTech',
      content: 'Cette plateforme a révolutionné notre façon de gérer les projets. Gain de temps: 40%.',
      rating: 5
    },
    {
      name: 'Sarah Mezghani',
      role: 'Chef de Projet, CreativAgency',
      content: 'L\'outil parfait pour les agences. Interface intuitive et fonctionnalités complètes.',
      rating: 5
    },
    {
      name: 'Omar Chaouch',
      role: 'Founder, MarketBoost',
      content: 'La collaboration entre équipes n\'a jamais été aussi fluide. Recommandé à 100%.',
      rating: 4
    }];
    getInitials(name: string): string {
      if (!name) return '';
      return name.split(' ').map(n => n[0]).join('');}
    getStarsArray(rating: number): any[] {
      return Array(5).fill(0).map((_, i) => i < rating);
    }
  
}
