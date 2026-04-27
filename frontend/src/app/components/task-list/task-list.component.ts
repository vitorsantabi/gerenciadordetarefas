import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { TarefaService } from '../../services/tarefa.service';
import { Tarefa } from '../../models/tarefa.model';
import { TaskCardComponent } from '../task-card/task-card.component';

type FilterStatus = 'Todas' | 'Pendente' | 'Concluída';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, RouterModule, TaskCardComponent],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {
  tarefas: Tarefa[] = [];
  filteredTarefas: Tarefa[] = [];
  activeFilter: FilterStatus = 'Todas';
  loading = false;
  error: string | null = null;
  successMessage: string | null = null;

  readonly filters: FilterStatus[] = ['Todas', 'Pendente', 'Concluída'];

  constructor(
    private tarefaService: TarefaService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadTarefas();
    const success = this.route.snapshot.queryParamMap.get('success');
    if (success) {
      this.showSuccess(success);
      this.router.navigate([], { queryParams: {}, replaceUrl: true });
    }
  }

  loadTarefas(): void {
    this.loading = true;
    this.error = null;
    this.tarefaService.getAll().subscribe({
      next: (data) => {
        this.tarefas = data;
        this.applyFilter();
        this.loading = false;
      },
      error: () => {
        this.error = 'Não foi possível carregar as tarefas. Verifique se a API está rodando em http://localhost:5000.';
        this.loading = false;
      }
    });
  }

  setFilter(filter: FilterStatus): void {
    this.activeFilter = filter;
    this.applyFilter();
  }

  applyFilter(): void {
    this.filteredTarefas = this.activeFilter === 'Todas'
      ? [...this.tarefas]
      : this.tarefas.filter(t => t.status === this.activeFilter);
  }

  get countPendente(): number {
    return this.tarefas.filter(t => t.status === 'Pendente').length;
  }

  get countConcluida(): number {
    return this.tarefas.filter(t => t.status === 'Concluída').length;
  }

  onDelete(id: number): void {
    if (!confirm('Tem certeza que deseja excluir esta tarefa?')) return;
    this.tarefaService.delete(id).subscribe({
      next: () => {
        this.tarefas = this.tarefas.filter(t => t.id !== id);
        this.applyFilter();
        this.showSuccess('Tarefa excluída com sucesso!');
      },
      error: () => {
        this.error = 'Erro ao excluir a tarefa.';
        setTimeout(() => this.error = null, 4000);
      }
    });
  }

  private showSuccess(msg: string): void {
    this.successMessage = msg;
    setTimeout(() => this.successMessage = null, 4000);
  }
}
