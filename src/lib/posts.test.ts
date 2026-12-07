import { describe, expect, it } from 'vitest';

import { AUTHORS, DATE_RE, SLUG_RE, buildMarkdown, parseMarkdown, slugify, toDateInputValue, todayISO } from './posts';

describe('slugify', () => {
	it('remove acentos, minúsculas e troca separadores por hífen', () => {
		expect(slugify('VidiSave no Android: baixe, organize e assista offline')).toBe(
			'vidisave-no-android-baixe-organize-e-assista-offline',
		);
	});

	it('remove hífens nas pontas e limita a 80 caracteres', () => {
		expect(slugify('--- Olá Mundo ---')).toBe('ola-mundo');
		expect(slugify('a'.repeat(100)).length).toBeLessThanOrEqual(80);
	});

	it('gera slugs válidos pelo SLUG_RE', () => {
		expect(SLUG_RE.test(slugify('FortiClient VPN no Linux'))).toBe(true);
		expect(SLUG_RE.test('Slug Inválido')).toBe(false);
	});
});

describe('todayISO', () => {
	it('retorna uma data válida no formato AAAA-MM-DD', () => {
		expect(DATE_RE.test(todayISO())).toBe(true);
	});
});

describe('buildMarkdown / parseMarkdown', () => {
	it('faz round-trip de título, descrição, data, autor e corpo', () => {
		const fields = {
			title: 'Post de teste',
			description: 'Descrição de teste',
			pubDate: '2026-12-06',
			author: 'Jeiel Miranda' as const,
			content: 'Conteúdo do post.\n\nSegunda linha.',
		};
		const markdown = buildMarkdown(fields);
		const { frontmatter, body } = parseMarkdown(markdown);

		expect(frontmatter.title).toBe(fields.title);
		expect(frontmatter.description).toBe(fields.description);
		expect(frontmatter.pubDate).toBe(fields.pubDate);
		expect(frontmatter.author).toBe(fields.author);
		expect(body).toBe(fields.content);
	});

	it('inclui updatedDate e heroImage apenas quando informados', () => {
		const markdown = buildMarkdown({
			title: 'Com extras',
			description: 'd',
			pubDate: '2026-12-06',
			updatedDate: '2026-12-07',
			heroImage: '/images/exemplo.png',
			author: 'Giovanna Miranda',
			content: 'corpo',
		});
		expect(markdown).toContain("updatedDate: '2026-12-07'");
		expect(markdown).toContain('heroImage: "/images/exemplo.png"');
	});

	it('parseMarkdown retorna corpo integral quando não há frontmatter', () => {
		const { frontmatter, body } = parseMarkdown('só corpo');
		expect(frontmatter).toEqual({});
		expect(body).toBe('só corpo');
	});
});

describe('toDateInputValue', () => {
	it('normaliza para AAAA-MM-DD e rejeita valores inválidos', () => {
		expect(toDateInputValue('2026-12-06T10:00:00.000Z')).toBe('2026-12-06');
		expect(toDateInputValue('')).toBe('');
		expect(toDateInputValue('não é data')).toBe('');
		expect(toDateInputValue(undefined)).toBe('');
	});
});

describe('AUTHORS', () => {
	it('contém apenas os autores permitidos pelo schema do blog', () => {
		expect(AUTHORS).toEqual(['Jeiel Miranda', 'Giovanna Miranda', 'Jeiel Miranda & Giovanna Miranda']);
	});
});
