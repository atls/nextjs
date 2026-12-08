import assert          from 'node:assert/strict'
import test            from 'node:test'

import { ValuesStore } from '../src/providers/values.store.js'

test('notifies listeners for the changed field until they unsubscribe', () => {
  const values = new ValuesStore()
  const observed: Array<string> = []
  const listener = (value: string): void => {
    observed.push(value)
  }

  values.on('identifier', listener)
  values.setValue('password', 'other')
  values.setValue('identifier', 'first')
  values.off('identifier', listener)
  values.setValue('identifier', 'second')

  assert.deepEqual(observed, ['first'])
  assert.equal(values.getValue('identifier'), 'second')
})
