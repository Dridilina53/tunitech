export interface Task {
  id: number;
  title: string;
  description: string;
  status: 'todo' | 'inprogress' | 'review' | 'completed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  assignee: string;
  dueDate: Date;
  tags: string[];
}

export const TASK_STATUS = {
  todo: 'À faire',
  inprogress: 'En cours',
  review: 'En révision',
  completed: 'Terminé'
};

export const TASK_PRIORITY = {
  low: 'Basse',
  medium: 'Moyenne',
  high: 'Haute',
  urgent: 'Urgente'
};