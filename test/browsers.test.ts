import { describe, expect, it } from 'vitest'
import { tasklistHas } from '../src/browsers.js'

describe('tasklistHas', () => {
  it('finds the image in tasklist CSV rows', () => {
    const output = '"msedge.exe","20380","Console","1","215,972 K"\r\n"msedge.exe","20412","Console","1","9,560 K"\r\n'
    expect(tasklistHas(output, 'msedge.exe')).toBe(true)
  })

  it('ignores case, as Windows does', () => {
    expect(tasklistHas('"MSEDGE.EXE","20380","Console","1","215,972 K"\r\n', 'msedge.exe')).toBe(true)
  })

  it('reads the no-match notice as not running, in any language', () => {
    expect(tasklistHas('INFO: No tasks are running which match the specified criteria.\r\n', 'msedge.exe')).toBe(false)
    expect(tasklistHas('INFORMATIONS : aucune tâche en service ne correspond aux critères spécifiés.\r\n', 'msedge.exe')).toBe(false)
  })

  it('does not mistake another image that starts with the same name', () => {
    expect(tasklistHas('"msedge.exe.bak","1","Console","1","1 K"\r\n', 'msedge.exe')).toBe(false)
    expect(tasklistHas('"msedgewebview2.exe","1","Console","1","1 K"\r\n', 'msedge.exe')).toBe(false)
  })
})
