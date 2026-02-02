import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task, TASK_STATUS, TASK_PRIORITY } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.scss']
})
export class TasksComponent implements OnInit {
  tasks: Task[] = [];
  newTask: Partial<Task> = {
    title: '',
    description: '',
    status: 'todo',
    priority: 'medium',
    assignee: '',
    dueDate: new Date(),
    tags: []
  };
  
  isAddingTask = false;
  tagInput = '';
  selectedTask: Task | null = null;
  
  filters = {
    search: '',
    priority: '',
    assignee: '',
    status: '',
    tag: ''
  };

  statuses = Object.entries(TASK_STATUS).map(([key, value]) => ({
    key: key as Task['status'],
    value
  }));

  priorities = Object.entries(TASK_PRIORITY).map(([key, value]) => ({
    key: key as Task['priority'],
    value
  }));

  assignees: string[] = [];
  allTags: string[] = [];

  constructor(public taskService: TaskService) { }

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.tasks = this.taskService.getTasks();
    this.assignees = [...new Set(this.tasks.map(task => task.assignee))];
    this.allTags = [...new Set(this.tasks.flatMap(task => task.tags))];
  }

  get filteredTasks(): Task[] {
    let filtered = this.tasks;
    
    if (this.filters.search) {
      const search = this.filters.search.toLowerCase();
      filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(search) ||
        task.description.toLowerCase().includes(search) ||
        task.assignee.toLowerCase().includes(search)
      );
    }
    
    if (this.filters.priority) {
      filtered = filtered.filter(task => task.priority === this.filters.priority);
    }
    
    if (this.filters.assignee) {
      filtered = filtered.filter(task => task.assignee === this.filters.assignee);
    }
    
    if (this.filters.status) {
      filtered = filtered.filter(task => task.status === this.filters.status);
    }
    
    if (this.filters.tag) {
      filtered = filtered.filter(task => task.tags.includes(this.filters.tag));
    }
    
    return filtered;
  }

  getTasksByStatus(status: Task['status']): Task[] {
    return this.filteredTasks.filter(task => task.status === status);
  }

  addTask(): void {
    if (this.newTask.title && this.newTask.assignee) {
      const taskToAdd: Omit<Task, 'id'> = {
        title: this.newTask.title!,
        description: this.newTask.description || '',
        status: this.newTask.status || 'todo',
        priority: this.newTask.priority || 'medium',
        assignee: this.newTask.assignee!,
        dueDate: this.newTask.dueDate || new Date(),
        tags: this.newTask.tags || []
      };
      
      this.taskService.addTask(taskToAdd);
      this.loadTasks();
      this.resetNewTask();
      this.isAddingTask = false;
    }
  }

  editTask(task: Task): void {
    this.selectedTask = { ...task };
  }

  updateTask(): void {
    if (this.selectedTask) {
      this.taskService.updateTask(this.selectedTask.id, this.selectedTask);
      this.loadTasks();
      this.selectedTask = null;
    }
  }

  deleteTask(taskId: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette tâche?')) {
      this.taskService.deleteTask(taskId);
      this.loadTasks();
    }
  }

  updateTaskStatus(taskId: number, newStatus: Task['status']): void {
    this.taskService.updateTask(taskId, { status: newStatus });
    this.loadTasks();
  }

  addTag(): void {
    if (this.tagInput.trim()) {
      if (!this.newTask.tags) {
        this.newTask.tags = [];
      }
      this.newTask.tags.push(this.tagInput.trim());
      this.tagInput = '';
    }
  }

  removeTag(tag: string): void {
    if (this.newTask.tags) {
      this.newTask.tags = this.newTask.tags.filter(t => t !== tag);
    }
  }

  resetFilters(): void {
    this.filters = {
      search: '',
      priority: '',
      assignee: '',
      status: '',
      tag: ''
    };
  }

  private resetNewTask(): void {
    this.newTask = {
      title: '',
      description: '',
      status: 'todo',
      priority: 'medium',
      assignee: '',
      dueDate: new Date(),
      tags: []
    };
    this.tagInput = '';
  }

  onDragStart(event: DragEvent, task: Task): void {
    event.dataTransfer?.setData('taskId', task.id.toString());
  }

  onDrop(event: DragEvent, newStatus: Task['status']): void {
    event.preventDefault();
    const taskId = event.dataTransfer?.getData('taskId');
    if (taskId) {
      this.updateTaskStatus(parseInt(taskId), newStatus);
    }
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
  }

  getStats() {
    return this.taskService.getStats();
  }
}