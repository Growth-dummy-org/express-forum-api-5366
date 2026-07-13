// Node/Express + TypeScript forum API (build variant 2)

export interface Forum {
  id: number
  name: string
  notes?: string
}

const items: Forum[] = []
let seq = 0

export function all(): Forum[] {
  return items
}

export function add(name: string): Forum {
  const item: Forum = { id: ++seq, name }
  items.push(item)
  return item
}
