import type { Board, Coord, Piece, coordAttacks , PieceColor } from '../../helpers'


const getRayAttacks = (
	rayCells: Coord[],
	board: Board,
	attackerColor: PieceColor,
): Coord[] => {
	const firstPieceIndex = rayCells.findIndex(({ row, col }) => {
		const piece = board[row][col]
		if (!piece) return false
		const isEnemyKing = piece.type === 'king' && piece.color !== attackerColor
		return !isEnemyKing
	})

	return firstPieceIndex === -1
		? rayCells
		: rayCells.slice(0, firstPieceIndex + 1)
}


const getBishopCoords = (coord: Coord, board: Board, piece: Piece): Coord[] => {
	const coordBoard = board
		.flatMap((row, rowIndex) =>
			row.map((_, colIndex) => ({ row: rowIndex, col: colIndex })),
		)
		.filter(
			({ row, col }) =>
				row !== coord.row &&
				Math.abs(coord.row - row) === Math.abs(coord.col - col),
		)

	const topLeftCoordBoard = coordBoard
		.filter(({ row, col }) => row < coord.row && col < coord.col)
		.reverse()
	const topRightCoordBoard = coordBoard
		.filter(({ row, col }) => row < coord.row && col > coord.col)
		.reverse()
	const bottomLeftCoordBoard = coordBoard.filter(
		({ row, col }) => row > coord.row && col < coord.col,
	)
	const bottomRightCoordBoard = coordBoard.filter(
		({ row, col }) => row > coord.row && col > coord.col,
	)

	return [
		...getRayAttacks(topLeftCoordBoard, board, piece.color),
		...getRayAttacks(topRightCoordBoard, board, piece.color),
		...getRayAttacks(bottomLeftCoordBoard, board, piece.color),
		...getRayAttacks(bottomRightCoordBoard, board, piece.color),
	]
}


const getRookCoords = (coord: Coord, board: Board, piece:Piece): Coord[] => {
	const leftCells: Coord[] = []
	const rightCells: Coord[] = []
	const topCells: Coord[] = []
	const bottomCells: Coord[] = []

	for (let col = coord.col - 1; col >= 0; col--) {
		leftCells.push({ row: coord.row, col })
	}
	for (let col = coord.col + 1; col < 8; col++) {
		rightCells.push({ row: coord.row, col })
	}
	for (let row = coord.row - 1; row >= 0; row--) {
		topCells.push({ row, col: coord.col })
	}
	for (let row = coord.row + 1; row < 8; row++) {
		bottomCells.push({ row, col: coord.col })
	}
	return [
		...getRayAttacks(leftCells, board, piece.color),
		...getRayAttacks(rightCells, board, piece.color),
		...getRayAttacks(topCells, board, piece.color),
		...getRayAttacks(bottomCells, board, piece.color),
	]
}


function getSinglePieceAttacks(
	piece: Piece,
	coord: Coord,
	board: Board,
): coordAttacks | null {
	if (!coord) return null

	if (piece.type === 'pawn') {
		const isTopBorder = coord.row === 0
		const isBottomBorder = coord.row === board.length - 1
		const isLeftBorder = coord.col === 0
		const isRightBorder = coord.col === board[0].length - 1
		if (piece.color === 'white') {
			if (isTopBorder) {
				return {
					color: piece.color,
					coord: [],
				}
			}
			if (isLeftBorder) {
				return {
					color: piece.color,
					coord: [{ row: coord.row - 1, col: coord.col + 1 }],
				}
			}
			if (isRightBorder) {
				return {
					color: piece.color,
					coord: [{ row: coord.row - 1, col: coord.col - 1 }],
				}
			}
			return {
				color: piece.color,
				coord: [
					{ row: coord.row - 1, col: coord.col - 1 },
					{ row: coord.row - 1, col: coord.col + 1 },
				],
			}
		}
		if (piece.color === 'black') {
			if (isBottomBorder) {
				return {
					color: piece.color,
					coord: [],
				}
			}
			if (isRightBorder) {
				return {
					color: piece.color,
					coord: [{ row: coord.row + 1, col: coord.col - 1 }],
				}
			}
			if (isLeftBorder) {
				return {
					color: piece.color,
					coord: [{ row: coord.row + 1, col: coord.col + 1 }],
				}
			}
			return {
				color: piece.color,
				coord: [
					{ row: coord.row + 1, col: coord.col - 1 },
					{ row: coord.row + 1, col: coord.col + 1 },
				],
			}
		}
	}
	if (piece.type === 'rook') {
		return {
			color: piece.color,
			coord: getRookCoords(coord, board, piece),
		}
	}
	if (piece.type === 'bishop') {
		return {
			color: piece.color,
			coord: getBishopCoords(coord , board , piece),
		}
	}
	if (piece.type === 'queen') {
		return {
			color: piece.color,
			coord: [...getRookCoords(coord, board , piece), ...getBishopCoords(coord, board , piece)],
		}
	}

	return null
}





export function getAllAttackCoords(board: Board): (coordAttacks | null)[] {
	return board.flatMap((row, rowIndex) =>
		row.flatMap((cell, colIndex) => {
			if (!cell) {
				return null
			}
			return getSinglePieceAttacks(
				cell,
				{ row: rowIndex, col: colIndex },
				board,
			)
		}),
	)
}
