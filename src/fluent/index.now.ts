//Add your Fluent APIs here and in other now.ts files under src/fluent


// Example: Defining a table in index.now.ts
import { Table, StringColumn, DateColumn } from '@servicenow/sdk/core'

export const x_1800781_safety_hello_world_to_do = Table({
    name: 'x_1800781_safety_hello_world_to_do',
    label: 'To-do Items',
    extends: 'task',
    schema: {
      deadline: DateColumn({ label: 'Deadline' }),
      task: StringColumn({ label: 'Task', maxLength: 120 })
    }
  })