import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'

test('The dashboard has one complete component and identifies its sample data', () => {
    const dashboard = readFileSync(new URL('../src/Pages/Dashboard.tsx', import.meta.url), 'utf8')
    assert.equal(dashboard.indexOf('export default Dashboard;'), dashboard.lastIndexOf('export default Dashboard;'))
    assert.match(dashboard, /\};\s+export default Dashboard;\s*$/)
    assert.match(dashboard, /preview uses sample notes, events, and tasks/)
    assert.doesNotMatch(dashboard, /StudySession\.list|Note\.list|loadDashboardData/)
})
