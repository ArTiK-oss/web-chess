import type { Piece, Board } from '../helpers'

type StartCoords = {
	startRow: number
	startCell: number
}

type EndCoords = {
	endRow: number
	endCell: number
}

type PathCheckers = {
	hasHorizontalPiece: boolean
	hasVerticalPiece: boolean
	hasDiagonalSlicePiece: boolean
}

export function canMovePiece(
	board: Board,
	{ startRow, startCell }: StartCoords,
	{ endRow, endCell }: EndCoords,
): PathCheckers {
	let hasHorizontalPiece: boolean = false
	let hasVerticalPiece: boolean = false
	let hasDiagonalSlicePiece: boolean = false
	let horizontalSlice: (Piece | null)[]
	let verticalSlice: (Piece | null)[][]
	let diagonalSlice: (Piece | null)[][]

	if (Math.abs(startRow - endRow) === Math.abs(startCell - endCell)) {
		const cellStep = startCell < endCell ? 1 : -1

		if (startRow > endRow) {
			diagonalSlice = board.slice(endRow + 1, startRow).reverse()
		} else {
			diagonalSlice = board.slice(startRow + 1, endRow)
		}

		const diagonalArr: (Piece | null)[] = []
		let currentCellStep: number = startCell

		diagonalSlice.forEach(row => {
			currentCellStep += cellStep
			row.forEach((cell, cellIndex) => {
				if (cellIndex === currentCellStep) {
					diagonalArr.push(cell)
				}
			})
		})

		hasDiagonalSlicePiece = diagonalArr.some(
			cell => typeof cell === 'object' && cell !== null,
		)
	}

	if (startRow === endRow) {
		if (startCell < endCell) {
			horizontalSlice = board[startRow].slice(startCell + 1, endCell)
		} else {
			horizontalSlice = board[startRow].slice(endCell + 1, startCell)
		}

		hasHorizontalPiece = horizontalSlice.some(
			cell => typeof cell === 'object' && cell !== null,
		)
	}

	if (startCell === endCell) {
		if (startRow > endRow) {
			verticalSlice = board.slice(endRow + 1, startRow)
			verticalSlice = verticalSlice.map(row => {
				return row.filter((_, cellIndex) => {
					if (cellIndex === startCell) {
						return true
					}
					return false
				})
			})
		} else {
			verticalSlice = board.slice(startRow + 1, endRow)
			verticalSlice = verticalSlice.map(row => {
				return row.filter((_, cellIndex) => {
					if (cellIndex === startCell) {
						return true
					}
					return false
				})
			})
		}

		hasVerticalPiece = verticalSlice.some(row => {
			const checkRow = row.find(
				cell => typeof cell === 'object' && cell !== null,
			)
			if (checkRow) {
				return true
			}
			return false
		})
	}

	return { hasHorizontalPiece, hasVerticalPiece, hasDiagonalSlicePiece }
}
