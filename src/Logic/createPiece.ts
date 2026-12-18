import type { Piece, Coord, Board } from '../helpers'
export function createPiece(initialBoard: Board, piece: Piece, coord: Coord): Board {
	const board = initialBoard.map((row, rowIndex) =>
		rowIndex === coord.row
			? row.map((cell, colIndex) => (colIndex === coord.col ? piece : cell))
			: row,
	)

	return board
}
