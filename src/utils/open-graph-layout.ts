interface GridPosition {
  column: number;
  row: number;
}

const layouts: Record<number, GridPosition[]> = {
  1: [{ column: 4, row: 2 }],
  2: [
    { column: 2, row: 3 },
    { column: 5, row: 1 },
  ],
  3: [
    { column: 1, row: 4 },
    { column: 3, row: 2 },
    { column: 6, row: 1 },
  ],
  4: [
    { column: 1, row: 4 },
    { column: 2, row: 2 },
    { column: 4, row: 0 },
    { column: 6, row: 1 },
  ],
  5: [
    { column: 1, row: 4 },
    { column: 2, row: 2 },
    { column: 3, row: 3 },
    { column: 4, row: 0 },
    { column: 6, row: 1 },
  ],
};

export function logoGridPositions(count: number): GridPosition[] {
  if (count === 0) return [];
  const positions = [...layouts[Math.min(count, 5)]];
  const extras = [
    { column: 5, row: 3 },
    { column: 5, row: 4 },
    { column: 6, row: 3 },
    { column: 4, row: 4 },
  ];
  const add = (position: GridPosition) => {
    if (
      positions.length < count &&
      !positions.some(
        (current) =>
          current.column === position.column && current.row === position.row,
      )
    )
      positions.push(position);
  };
  extras.forEach(add);
  for (let row = 0; positions.length < count; row++) {
    for (let column = 1; column <= 6; column++) add({ column, row });
  }
  return positions;
}
