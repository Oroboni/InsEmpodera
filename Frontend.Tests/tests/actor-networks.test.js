import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';
import { dispatchReady, runPublicScript } from './helpers/project.js';

// Marcação real dos modais (Views/Atores/_RedesModais.cshtml), sem as linhas Razor do início.
function modaisDasRedes() {
  const arquivo = readFileSync(resolve(__dirname, '../../Views/Atores/_RedesModais.cshtml'), 'utf8');
  return arquivo.slice(arquivo.indexOf('<div class="modal-overlay')).replace(/@\*[\s\S]*?\*@/g, '');
}

function montar(redes = []) {
  const dados = {
    atores: [
      { id: 1, nome: 'Ana Souza', comunidadeId: 10 },
      { id: 2, nome: 'Bruno Lima', comunidadeId: 10 }
    ],
    comunidades: [{ id: 10, nome: 'Vila' }],
    redes
  };
  document.body.innerHTML = `
    <button type="button" data-rede-abrir="Primaria"><span data-rede-contador="Primaria" hidden></span></button>
    <button type="button" data-rede-abrir="Subjetiva"><span data-rede-contador="Subjetiva" hidden></span></button>
    <div data-redes-campos></div>
    <script type="application/json" id="redes-dados">${JSON.stringify(dados)}</script>
    ${modaisDasRedes()}`;
  runPublicScript('atores-redes.js');
  dispatchReady();
}

const enviados = () => [...document.querySelectorAll('[data-redes-campos] input')]
  .reduce((acc, input) => {
    const m = input.name.match(/^VinculosRede\[(\d+)\]\.(\w+)$/);
    if (m) (acc[m[1]] ??= {})[m[2]] = input.value;
    return acc;
  }, []);

function abrirEscolhaSubjetiva() {
  document.querySelector('[data-rede-abrir="Subjetiva"]').click();
  document.getElementById('redesBtnAdicionar').click();
}

describe('Rede Subjetiva a partir da Rede Primária', () => {
  beforeEach(() => { document.body.innerHTML = ''; });

  it('sem Rede Primária, avisa e não permite adicionar', () => {
    montar();
    abrirEscolhaSubjetiva();

    expect(document.getElementById('modalRedeEscolha').classList.contains('active')).toBe(true);
    expect(document.querySelectorAll('.redes-escolha-item')).toHaveLength(0);
    expect(document.getElementById('redesEscolhaVazio').hidden).toBe(false);
    expect(document.getElementById('redesEscolhaSalvar').disabled).toBe(true);
  });

  it('clicando nos nomes, adiciona com o tipo de relação da Rede Primária', () => {
    montar([
      { tipoRede: 'Primaria', atorId: 1, nome: 'Ana Souza', tipoRelacao: 'Família' },
      { tipoRede: 'Primaria', atorId: 2, nome: 'Bruno Lima', tipoRelacao: 'Trabalho' }
    ]);
    abrirEscolhaSubjetiva();

    const itens = document.querySelectorAll('.redes-escolha-item');
    expect([...itens].map(i => i.textContent)).toEqual([expect.stringContaining('Ana Souza'), expect.stringContaining('Bruno Lima')]);
    itens[1].click();
    expect(itens[1].getAttribute('aria-pressed')).toBe('true');
    document.getElementById('redesEscolhaSalvar').click();

    expect(enviados().filter(v => v.TipoRede === 'Subjetiva'))
      .toEqual([{ TipoRede: 'Subjetiva', AtorId: '2', Nome: 'Bruno Lima', TipoRelacao: 'Trabalho' }]);
    // Quem já está na Subjetiva não aparece de novo para escolha.
    abrirEscolhaSubjetiva();
    expect([...document.querySelectorAll('.redes-escolha-item')].map(i => i.textContent))
      .toEqual([expect.stringContaining('Ana Souza')]);
  });

  it('remover da Rede Primária tira a pessoa também da Subjetiva', () => {
    montar([
      { tipoRede: 'Primaria', atorId: 1, nome: 'Ana Souza', tipoRelacao: 'Família' },
      { tipoRede: 'Subjetiva', atorId: 1, nome: 'Ana Souza', tipoRelacao: 'Família' }
    ]);
    document.querySelector('[data-rede-abrir="Primaria"]').click();
    document.querySelector('#redesTabelaCorpo .redes-remover').click();

    expect(enviados()).toEqual([]);
  });
});
