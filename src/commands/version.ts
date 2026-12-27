// Copyright 2025 Google LLC
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     https://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

import {dirname} from 'path';
import {fileURLToPath} from 'url';
import {Command, CommanderError} from 'commander';
import {readPackageUpSync} from 'read-package-up';

const versionFlags = ['-v', '--version'];

/**
 * Retrieves the version of the clasp CLI from its package.json.
 * @returns {string} The version string, or 'unknown' if it cannot be determined.
 */
export function getVersion() {
  const __dirname = dirname(fileURLToPath(import.meta.url));
  const manifest = readPackageUpSync({cwd: __dirname});
  const version = manifest ? manifest.packageJson.version : 'unknown';
  return version;
}

export function makeRootCommand(exitOverride?: (err: CommanderError) => void) {
  const program = new Command();
  program.exitOverride(exitOverride);
  program.storeOptionsAsProperties(false);
  program.version(getVersion(), versionFlags.join(', '), 'output the current version');
  return program;
}

export function versionOnly(args: readonly string[]) {
  if (args.length !== 1 || !versionFlags.includes(args[0])) {
    return;
  }
  const program = makeRootCommand();
  return program.version() ? program : undefined;
}
