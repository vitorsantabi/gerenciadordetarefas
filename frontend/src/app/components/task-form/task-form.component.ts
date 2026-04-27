import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { TarefaService } from '../../services/tarefa.service';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent implements OnInit {
  form!: FormGroup;
  isEditing = false;
  tarefaId: number | null = null;
  loading = false;
  submitting = false;
  error: string | null = null;
  successMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private tarefaService: TarefaService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      titulo:   ['', [Validators.required, Validators.maxLength(200)]],
      descricao: [''],
      status:   ['Pendente', Validators.required]
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditing = true;
      this.tarefaId = +id;
      this.loadTarefa(this.tarefaId);
    }
  }

  loadTarefa(id: number): void {
    this.loading = true;
    this.tarefaService.getById(id).subscribe({
      next: (tarefa) => {
        this.form.patchValue({
          titulo: tarefa.titulo,
          descricao: tarefa.descricao,
          status: tarefa.status
        });
        this.loading = false;
      },
      error: () => {
        this.error = 'Tarefa não encontrada.';
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting = true;
    this.error = null;
    const payload = this.form.value;

    if (this.isEditing && this.tarefaId !== null) {
      this.tarefaService.update(this.tarefaId, payload).subscribe({
        next: () => {
          this.submitting = false;
          this.router.navigate(['/tarefas'], {
            queryParams: { success: 'Tarefa atualizada com sucesso!' }
          });
        },
        error: () => {
          this.error = 'Erro ao atualizar a tarefa.';
          this.submitting = false;
        }
      });
    } else {
      this.tarefaService.create(payload).subscribe({
        next: () => {
          this.submitting = false;
          this.router.navigate(['/tarefas'], {
            queryParams: { success: 'Tarefa criada com sucesso!' }
          });
        },
        error: () => {
          this.error = 'Erro ao criar a tarefa.';
          this.submitting = false;
        }
      });
    }
  }

  isFieldInvalid(field: string): boolean {
    const ctrl = this.form.get(field);
    return !!(ctrl && ctrl.invalid && ctrl.touched);
  }
}
