// The Moxie web app is a prebuilt page kept in moxie/. Copy it as is, so it stays at /moxie/.
import { cpSync } from 'node:fs';

cpSync('moxie', 'dist/moxie', { recursive: true });
