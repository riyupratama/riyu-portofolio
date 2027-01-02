// Fictional scan folders used to illustrate both independent tools.
export const folders = ['Batch A', 'Batch B']

export const scans = [
  [0, 'DOC-001.pdf', 16, 842],
  [0, 'DOC-002.pdf', 8, 451],
  [0, 'DOC-003.pdf', 24, 1250],
  [0, 'DOC-004.pdf', 18, 837],
  [1, 'DOC-005.pdf', 12, 567],
  [1, 'DOC-006.pdf', 35, 1830],
  [1, 'DOC-007.pdf', 21, 1040],
].map(([index, name, pages, sizeKB]) => ({
  folder: folders[index], name, pages, sizeKB,
  path: 'D:\\Scans\\' + folders[index] + '\\' + name,
}))

export const countPages = files => files.reduce((sum, file) => sum + file.pages, 0)
