import { Injectable } from '@angular/core';
import { Task, TASK_STATUS, TASK_PRIORITY } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasks: Task[] = [
    {
      id: 1,
      title: 'Design Landing Page Client',
      description: 'Créer le design moderne et responsive de la landing page pour le client XYZ avec animations',
      status: 'inprogress',
      priority: 'high',
      assignee: 'Ahmed Ben Ali',
      dueDate: new Date('2024-01-25'),
      tags: ['design', 'web', 'ui/ux']
    },
    {
      id: 2,
      title: 'Stratégie Réseaux Sociaux',
      description: 'Élaborer la stratégie de contenu pour les réseaux sociaux du premier trimestre 2024',
      status: 'todo',
      priority: 'medium',
      assignee: 'Fatma Khaled',
      dueDate: new Date('2024-01-20'),
      tags: ['social', 'content', 'planning']
    },
    {
      id: 3,
      title: 'Campagne Facebook Ads Q1',
      description: 'Créer, lancer et monitorer la campagne publicitaire Facebook pour le nouveau produit',
      status: 'review',
      priority: 'urgent',
      assignee: 'Mohamed Salah',
      dueDate: new Date('2024-01-18'),
      tags: ['ads', 'facebook', 'marketing']
    },
    {
      id: 4,
      title: 'Audit SEO Complet',
      description: 'Réaliser un audit SEO approfondi du site web client et fournir un rapport détaillé',
      status: 'completed',
      priority: 'medium',
      assignee: 'Salma Trabelsi',
      dueDate: new Date('2024-01-15'),
      tags: ['seo', 'analytics', 'report']
    },
    {
      id: 5,
      title: 'Newsletter Mensuelle',
      description: 'Créer et envoyer la newsletter mensuelle aux 50K abonnés avec suivi des performances',
      status: 'todo',
      priority: 'low',
      assignee: 'Youssef Amri',
      dueDate: new Date('2024-01-30'),
      tags: ['email', 'newsletter', 'campaign']
    },
    {
      id: 6,
      title: 'Refonte Logo Marque',
      description: 'Redesign du logo principal et création de la charte graphique associée',
      status: 'inprogress',
      priority: 'high',
      assignee: 'Ahmed Ben Ali',
      dueDate: new Date('2024-01-22'),
      tags: ['branding', 'design', 'logo']
    },
    {
      id: 7,
      title: 'Analyse Concurrentielle',
      description: 'Analyse approfondie des stratégies marketing des 5 principaux concurrents',
      status: 'todo',
      priority: 'medium',
      assignee: 'Fatma Khaled',
      dueDate: new Date('2024-01-28'),
      tags: ['research', 'competition', 'analysis']
    },
    {
      id: 8,
      title: 'Présentation Client',
      description: 'Préparer la présentation des résultats trimestriels pour la réunion client',
      status: 'completed',
      priority: 'high',
      assignee: 'Mohamed Salah',
      dueDate: new Date('2024-01-10'),
      tags: ['presentation', 'client', 'report']
    }
  ];

  constructor() { }

  // Récupérer toutes les tâches
  getTasks(): Task[] {
    return this.tasks;
  }

  // Récupérer les tâches par statut
  getTasksByStatus(status: Task['status']): Task[] {
    return this.tasks.filter(task => task.status === status);
  }

  // Obtenir le label d'un statut
  getTaskStatusLabel(status: Task['status']): string {
    return TASK_STATUS[status];
  }

  // Obtenir le label d'une priorité
  getTaskPriorityLabel(priority: Task['priority']): string {
    return TASK_PRIORITY[priority];
  }

  // Ajouter une nouvelle tâche
  addTask(task: Omit<Task, 'id'>): void {
    const newId = this.tasks.length > 0 ? Math.max(...this.tasks.map(t => t.id)) + 1 : 1;
    this.tasks.push({ ...task, id: newId });
  }

  // Mettre à jour une tâche
  updateTask(id: number, updates: Partial<Task>): void {
    const index = this.tasks.findIndex(task => task.id === id);
    if (index !== -1) {
      this.tasks[index] = { ...this.tasks[index], ...updates };
    }
  }

  // Supprimer une tâche
  deleteTask(id: number): void {
    this.tasks = this.tasks.filter(task => task.id !== id);
  }

  // Obtenir la couleur d'un statut
  getStatusColor(status: Task['status']): string {
    const colors = {
      todo: 'bg-secondary',
      inprogress: 'bg-primary',
      review: 'bg-warning',
      completed: 'bg-success'
    };
    return colors[status];
  }

  // Obtenir la couleur d'une priorité
  getPriorityColor(priority: Task['priority']): string {
    const colors = {
      low: 'bg-info',
      medium: 'bg-success',
      high: 'bg-warning',
      urgent: 'bg-danger'
    };
    return colors[priority];
  }

  // Obtenir les statistiques
  getStats() {
    const total = this.tasks.length;
    const completed = this.getTasksByStatus('completed').length;
    const inProgress = this.getTasksByStatus('inprogress').length;
    const urgent = this.tasks.filter(t => t.priority === 'urgent').length;
    
    return {
      total,
      completed,
      inProgress,
      urgent,
      completionRate: total > 0 ? Math.round((completed / total) * 100) : 0
    };
  }

  // Rechercher des tâches
  searchTasks(query: string): Task[] {
    if (!query.trim()) return this.tasks;
    
    const lowerQuery = query.toLowerCase();
    return this.tasks.filter(task =>
      task.title.toLowerCase().includes(lowerQuery) ||
      task.description.toLowerCase().includes(lowerQuery) ||
      task.assignee.toLowerCase().includes(lowerQuery) ||
      task.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
    );
  }
}