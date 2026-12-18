import type { Board, PieceColor , Coord , Piece } from '../../helpers'



function getSinglePieceAttacks(piece:Piece , coord:Coord , board:Board) {
  
}

export function getAllAttackCoords(board: Board, color: PieceColor): Coord[] {
	return board.flatMap((row, rowIndex) =>
		row.flatMap((cell, colIndex) => {
			if (!cell || cell.color !== color) {
				return []
			}
			return getSinglePieceAttacks(
				cell,
				{ row: rowIndex, col: colIndex },
				board,
			)
		}),
	)
}
