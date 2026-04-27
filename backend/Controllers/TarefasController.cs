using GerenciadorTarefas.API.Data;
using GerenciadorTarefas.API.DTOs;
using GerenciadorTarefas.API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GerenciadorTarefas.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TarefasController : ControllerBase
{
    private readonly AppDbContext _context;

    public TarefasController(AppDbContext context)
    {
        _context = context;
    }

    // GET: api/tarefas
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Tarefa>>> GetTarefas()
    {
        return await _context.Tarefas
            .OrderByDescending(t => t.DataCriacao)
            .ToListAsync();
    }

    // GET: api/tarefas/5
    [HttpGet("{id}")]
    public async Task<ActionResult<Tarefa>> GetTarefa(int id)
    {
        var tarefa = await _context.Tarefas.FindAsync(id);

        if (tarefa == null)
            return NotFound(new { message = $"Tarefa com ID {id} não encontrada." });

        return tarefa;
    }

    // POST: api/tarefas
    [HttpPost]
    public async Task<ActionResult<Tarefa>> CreateTarefa(TarefaCreateDto dto)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var tarefa = new Tarefa
        {
            Titulo = dto.Titulo,
            Descricao = dto.Descricao,
            Status = dto.Status,
            DataCriacao = DateTime.UtcNow
        };

        _context.Tarefas.Add(tarefa);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetTarefa), new { id = tarefa.Id }, tarefa);
    }

    // PUT: api/tarefas/5
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateTarefa(int id, TarefaUpdateDto dto)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var tarefa = await _context.Tarefas.FindAsync(id);

        if (tarefa == null)
            return NotFound(new { message = $"Tarefa com ID {id} não encontrada." });

        tarefa.Titulo = dto.Titulo;
        tarefa.Descricao = dto.Descricao;
        tarefa.Status = dto.Status;

        await _context.SaveChangesAsync();

        return NoContent();
    }

    // DELETE: api/tarefas/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteTarefa(int id)
    {
        var tarefa = await _context.Tarefas.FindAsync(id);

        if (tarefa == null)
            return NotFound(new { message = $"Tarefa com ID {id} não encontrada." });

        _context.Tarefas.Remove(tarefa);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}
