import assert from 'node:assert/strict'
import test from 'node:test'
import {auditImports, staticImports} from '../scripts/audit-imports.mjs'

test('The source audit reads static import clauses without executing the modules', () => {
    const imports = staticImports(`
import "./style.css";
import type {
    Thing,
} from './types';
// import './ignore';
import React from "react";
const later = import('./not-a-static-import');
`)
    assert.deepEqual(imports.map(item => item.specifier), ['./style.css','./types','react'])
})

test('The source audit separates missing, case-mismatched, alias and package imports', () => {
    const files = new Map([
        ['src/App.tsx', `import './parts/card';
import './missing';
import '@/lib/helper';
import './leaf';
import React from 'react';
import { Tab } from '@radix-ui/react-tabs';
import x from 'no-such-package/subpath';`],
        ['src/Parts/card.tsx',''], ['src/leaf/index.ts',''], ['src/lib/helper.ts','']
    ])
    const manifest = { dependencies: {react:'18', '@radix-ui/react-tabs':'1'} }
    const issues = auditImports(files, manifest, {})
    assert.deepEqual(issues.map(issue => issue.kind), ['path-case','missing-local','unconfigured-alias','undeclared-package'])
    assert.equal(issues[0].actual, 'src/Parts/card.tsx')
    assert.equal(auditImports(files, manifest, {compilerOptions:{paths:{'@/*':['src/*']}}}).length, 3)
})
