import { readdir, readdirSync, statSync } from 'node:fs';
import util from 'node:util';
import path from 'node:path';
import child_process from 'node:child_process';
const execAsync = util.promisify(child_process.exec);

const __dirname = import.meta.dirname;
const wd = __dirname;

function readdirSyncOnlyDir(dir) {
    return readdirSync(dir)
        .filter(it => statSync(path.join(dir, it)).isDirectory());
}

function readdirSyncOnlyFiles(dir) {
    return readdirSync(dir)
        .filter(it => statSync(path.join(dir, it)).isFile());
}

const sectionsDir = path.join(wd, "..", "sections");
for (const siteName of readdirSyncOnlyDir(sectionsDir)) {
    console.log(`--- # ${siteName}`);
    const siteDir = path.join(sectionsDir, siteName);
    for (const ownerName of readdirSyncOnlyDir(siteDir)) {
        console.log(`--- ## ${ownerName}`);
        const ownerDir = path.join(siteDir, ownerName);
        for (const repoName of readdirSyncOnlyDir(ownerDir)) {
            console.log(`--- ### ${repoName}`);
            const repoDir = path.join(ownerDir, repoName);
            const kindNames = readdirSyncOnlyDir(repoDir);
            for (const trName of kindNames.filter(it => it.startsWith("tr"))) {
                console.log(`--- #### testrunner: ${trName}`);
                const trDir = path.join(repoDir, trName);
                await runTr(trDir);
            }
        }
    }
}

async function runTr(trDir) {
    console.log("--- yarn");
    await execAsync("yarn", { cwd: trDir });

    for (const tab of readdirSyncOnlyFiles(trDir)
        .map(it => {
            if (false) { }
            else if (it.endsWith(".run.js")) {
                return { command: `node ${it}`, };
            }
            else if (it.endsWith(".run.ts")) {
                return { command: `yarn run -s ts-node ${it}`, };
            }
            else {
                return null;
            }
        })
        .filter(it => it)
    ) {
        console.log(`--- ${tab.command}`);
        await execAsync(`${tab.command}`, { cwd: trDir });
    }
}
