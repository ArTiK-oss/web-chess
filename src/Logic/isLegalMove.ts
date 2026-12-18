import type { Board, Piece } from '../helpers'

export function isLegalMove(
	boardDraft: Board,
	piece: Piece,
	movedPiece: Piece,
): boolean {
	if (piece.coord === undefined || movedPiece.coord === undefined) return false

	if (piece.type === 'pawn') {
		const isWhite = piece.color === 'white'
		const isFirstStep = isWhite ? piece.coord.row === 6 : piece.coord.row === 1
		const isStepForward = isWhite
			? isFirstStep
				? piece.coord.row - movedPiece.coord.row <= 2 &&
					piece.coord.row - movedPiece.coord.row >= 1
				: piece.coord.row - movedPiece.coord.row === 1
			: isFirstStep
				? piece.coord.row - movedPiece.coord.row >= -2 &&
					piece.coord.row - movedPiece.coord.row <= -1
				: piece.coord.row - movedPiece.coord.row === -1

		const isMove =
			piece.coord.col === movedPiece.coord.col &&
			isStepForward &&
			!(boardDraft[movedPiece.coord.row][movedPiece.coord.col] !== null)

		const isKilling =
			piece.coord.col !== movedPiece.coord.col &&
			boardDraft[movedPiece.coord.row][movedPiece.coord.col] !== null &&
			Math.abs(piece.coord.col - movedPiece.coord.col) === 1 &&
			isStepForward
		if (isMove) {
			return true
		}
		if (isKilling) {
			return true
		}
	}
	if (piece.type === 'rook') {
		if (
			(piece.coord.col === movedPiece.coord.col &&
				piece.coord.row !== movedPiece.coord.row) ||
			(piece.coord.row === movedPiece.coord.row &&
				piece.coord.col !== movedPiece.coord.col)
		)
			return true
	}
	if (piece.type === 'bishop') {
		if (
			Math.abs(piece.coord.row - movedPiece.coord.row) ===
			Math.abs(piece.coord.col - movedPiece.coord.col)
		) {
			return true
		}
	}
	if (piece.type === 'queen') {
		if (
			(piece.coord.col === movedPiece.coord.col &&
				piece.coord.row !== movedPiece.coord.row) ||
			(piece.coord.row === movedPiece.coord.row &&
				piece.coord.col !== movedPiece.coord.col) ||
			Math.abs(piece.coord.row - movedPiece.coord.row) ===
				Math.abs(piece.coord.col - movedPiece.coord.col)
		) {
			return true
		}
	}
	if (piece.type === 'knight') {
		if (
			(Math.abs(piece.coord.row - movedPiece.coord.row) === 2 &&
				Math.abs(piece.coord.col - movedPiece.coord.col) === 1) ||
			(Math.abs(piece.coord.row - movedPiece.coord.row) === 1 &&
				Math.abs(piece.coord.col - movedPiece.coord.col) === 2)
		) {
			return true
		}
	}
	if (piece.type === 'king') {
		if (
			(Math.abs(piece.coord.row - movedPiece.coord.row) === 1 ||
				Math.abs(piece.coord.row - movedPiece.coord.row) === 0) &&
			(Math.abs(piece.coord.col - movedPiece.coord.col) === 1 ||
				Math.abs(piece.coord.col - movedPiece.coord.col) === 0)
		)
			return true
	}

	return false
}
