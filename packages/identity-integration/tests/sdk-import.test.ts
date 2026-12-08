import assert                from 'node:assert/strict'
import test                  from 'node:test'

import { KratosAdminClient } from '../src/sdk/index.js'
import { KratosClient }      from '../src/sdk/index.js'

test('loads both clients under ESM without a browser global', () => {
  assert.ok(new KratosClient({ basePath: 'http://localhost:4433' }) instanceof KratosClient)
  assert.ok(
    new KratosAdminClient({ basePath: 'http://localhost:4434' }) instanceof KratosAdminClient
  )
})
