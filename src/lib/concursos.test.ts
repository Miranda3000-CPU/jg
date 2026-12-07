import { afterEach, describe, expect, it, vi } from 'vitest';

import { UF_NAMES, UFS, fetchConcursos } from './concursos';

function paginaConcursos(linhas: string, titulo = 'Concursos PA'): string {
	return `<html><body><h1>${titulo}</h1><h2>Edital aberto</h2><table>${linhas}</table></body></html>`;
}

function linha(orgao: string, vagas: string, href = 'https://example.com/edital'): string {
	return `<tr><td><a href="${href}" title="${orgao}">${orgao}</a></td><td>${vagas}</td></tr>`;
}

function mockFetch(html: string, ok = true, status = 200) {
	return vi.fn().mockResolvedValue({
		ok,
		status,
		text: () => Promise.resolve(html),
	});
}

afterEach(() => {
	vi.unstubAllGlobals();
	vi.restoreAllMocks();
});

describe('UFS / UF_NAMES', () => {
	it('lista nacional + 27 UFs', () => {
		expect(UFS).toHaveLength(28);
		expect(UFS[0]).toBe('nacional');
		expect(UFS).toContain('pa');
	});

	it('nomeia o Pará corretamente', () => {
		expect(UF_NAMES.pa).toBe('Pará');
		expect(UF_NAMES.nacional).toBe('Nacional');
	});
});

describe('fetchConcursos', () => {
	it('extrai órgão, título, vagas e total da tabela da origem', async () => {
		const fetchMock = mockFetch(paginaConcursos(linha('Órgão A', '10 vagas') + linha('Órgão B', 'Várias vagas')));
		vi.stubGlobal('fetch', fetchMock);

		const resultado = await fetchConcursos('pa');

		expect(resultado.uf).toBe('pa');
		expect(resultado.titulo).toBe('Concursos PA');
		expect(resultado.total).toBe(2);
		expect(resultado.concursos[0]).toEqual({
			orgao: 'Órgão A',
			titulo: 'Órgão A',
			url: 'https://example.com/edital',
			vagas: '10 vagas',
		});
		expect(resultado.concursos[1]?.vagas).toBe('Várias vagas');
		expect(resultado.fonte).toBe('https://concursosnobrasil.com/concursos/pa');
	});

	it('usa o cache de 1 hora e não refaz o fetch para a mesma UF', async () => {
		const fetchMock = mockFetch(paginaConcursos(linha('Órgão C', '5 vagas')));
		vi.stubGlobal('fetch', fetchMock);

		await fetchConcursos('pb');
		await fetchConcursos('pb');

		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it('na rota nacional, lê apenas a seção nacional', async () => {
		const html =
			`<html><body><div id="nacional"><h1>Nacional</h1><table>` +
			linha('Órgão Nacional', '3 vagas') +
			`</table></div><div id="centro-oeste"><table>` +
			linha('Órgão Centro-Oeste', '99 vagas') +
			'</table></div></body></html>';
		vi.stubGlobal('fetch', mockFetch(html));

		const resultado = await fetchConcursos('nacional');

		expect(resultado.total).toBe(1);
		expect(resultado.concursos[0]?.orgao).toBe('Órgão Nacional');
	});

	it('lança erro quando a origem responde com status de erro', async () => {
		vi.stubGlobal('fetch', mockFetch('erro', false, 500));

		await expect(fetchConcursos('rj')).rejects.toThrow('Origem respondeu 500');
	});
});
