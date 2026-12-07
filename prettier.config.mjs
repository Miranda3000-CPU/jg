/** @type {import("prettier").Config} */
export default {
	plugins: ['prettier-plugin-astro'],
	overrides: [{ files: '*.astro', options: { parser: 'astro' } }],
	printWidth: 120,
	tabWidth: 2,
	// O código existente do projeto usa tabs no frontmatter e nos scripts;
	// manter tabs evita um diff gigante só de formatação.
	useTabs: true,
	semi: true,
	singleQuote: true,
	quoteProps: 'as-needed',
	trailingComma: 'all',
	bracketSpacing: true,
	arrowParens: 'always',
	endOfLine: 'lf',
};
