import cloudflare from '@cloudflare/oxlint-config';
import { defineConfig } from 'oxlint';

// Added by sync_hooks --setup (ak-scripts) on 2026-12-15. Rules marked "baseline" had findings when
// oxlint arrived, so they run as warnings and the edit hook flags only new problems. A lint pass fixes a
// rule's findings and deletes its line, or turns the rule off with the reason beside it.
const baseline = {
	'no-undef': 'warn', // baseline: 472 findings
	'no-unused-vars': 'warn', // baseline: 153 findings
	'curly': 'warn', // baseline: 79 findings
	'unicorn/catch-error-name': 'warn', // baseline: 38 findings
	'no-var': 'warn', // baseline: 35 findings
	'typescript/no-require-imports': 'warn', // baseline: 34 findings
	'no-throw-literal': 'warn', // baseline: 23 findings
	'unicorn/prefer-optional-catch-binding': 'warn', // baseline: 20 findings
	'prefer-const': 'warn', // baseline: 15 findings
	'eqeqeq': 'warn', // baseline: 12 findings
	'no-console': 'warn', // baseline: 10 findings
	'unicorn/numeric-separators-style': 'warn', // baseline: 10 findings
	'typescript/array-type': 'warn', // baseline: 7 findings
	'@nkzw/no-instanceof': 'warn', // baseline: 5 findings
	'no-useless-catch': 'warn', // baseline: 4 findings
	'typescript/no-explicit-any': 'warn', // baseline: 4 findings
	'no-redeclare': 'warn', // baseline: 3 findings
	'no-unreachable': 'warn', // baseline: 3 findings
	'prefer-arrow-callback': 'warn', // baseline: 3 findings
	'object-shorthand': 'warn', // baseline: 2 findings
	'prefer-object-has-own': 'warn', // baseline: 2 findings
	'no-unused-labels': 'warn', // baseline: 1 findings
	'preserve-caught-error': 'warn', // baseline: 1 findings
	'typescript/no-unsafe-function-type': 'warn', // baseline: 1 findings
	'unicorn/prefer-set-has': 'warn', // baseline: 1 findings
	'unicorn/prefer-string-replace-all': 'warn', // baseline: 1 findings
	'unicorn/prefer-string-slice': 'warn', // baseline: 1 findings
} as const;

export default defineConfig({
	extends: [cloudflare],
	env: cloudflare.env,
	ignorePatterns: [...cloudflare.ignorePatterns, 'dist/**', 'build/**', 'coverage/**', 'tmp/**', '**/*.min.js'],
	// baseline: type-aware rules start off. tsgolint rejects the repo's config: jsconfig.json: Invalid tsconfig. Argument for '--module' option must be: 'commonjs', 'es6', 'es2015', 'es2020', 'es2022', 'esnext', 'node16', 'node18', 'node20', 'nodenext', 'preserve'.
	// Fix that config, then set typeAware: true, typeCheck: true.
	options: { typeAware: false },
	rules: baseline,
	// The preset's overrides set some rules again for some files (TypeScript files), and an override beats
	// top-level rules. A last override for every file keeps the baseline in force there too.
	overrides: [{ files: ['**/*'], rules: baseline }],
});
