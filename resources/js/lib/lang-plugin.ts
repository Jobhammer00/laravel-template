import { execFileSync } from 'node:child_process';
import type { Plugin } from 'vite';

const ID = 'virtual:lang';

// B242: lang/nl/*.php as one object for trans(). PHP reads its own files, so nested arrays and escapes stay exact;
// PHP is already needed at build time for Wayfinder.
export function lang(): Plugin {
    return {
        name: 'r14-lang',
        resolveId: (id) => (id === ID ? `\0${ID}` : null),
        load(id) {
            if (id !== `\0${ID}`) {
                return null;
            }

            const json = execFileSync('php', [
                '-r',
                '$o = []; foreach (glob("lang/nl/*.php") as $f) { $o[basename($f, ".php")] = require $f; } echo json_encode($o, JSON_THROW_ON_ERROR);',
            ]).toString();

            return `export default ${json};`;
        },
        configureServer(server) {
            server.watcher.add('lang/nl');
            server.watcher.on('change', (file) => {
                if (file.includes('/lang/nl/')) {
                    const mod = server.moduleGraph.getModuleById(`\0${ID}`);

                    if (mod) {
                        void server.reloadModule(mod);
                    }
                }
            });
        },
    };
}
