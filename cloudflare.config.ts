import { bindings, defineConfig } from 'cf/config';
import * as entrypoint from '@astrojs/cloudflare/entrypoints/server' with { type: 'cf-worker' };

export default defineConfig({
	worker: {
		name: 'newlife-emlak-web',
		compatibilityDate: '2026-12-17',
		compatibilityFlags: ['global_fetch_strictly_public'],
		entrypoint,
		env: {
			ASSETS: bindings.assets(),
			// Backend Worker'a doğrudan (ağ üzerinden geçmeden) bağlantı. Önce backend deploy edilmeli.
			API: bindings.worker({ worker: 'newlife-emlak-api' }),
		},
		observability: {
			enabled: true,
		},
	},
});
