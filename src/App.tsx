import './styles/index.scss'
import { createPiece } from './Logic/createPiece'
import { canMovePiece } from './Logic/canMovePiece'
import { isLegalMove } from './Logic/isLegalMove'
import { PIECES, COLORS, type Coord, type Piece } from './helpers'
import { useEffect, useState, useMemo } from 'react'
import { getInitialBoard } from './Logic/getterFunction/getInitialBoard'
import { getRandomCellCoord } from './Logic/getterFunction/getRandomCellCoord'
import { getRandomPiece } from './Logic/getterFunction/getRandomPiece'
import { getAllAttackCoords } from './Logic/getterFunction/getAllAttackCoords'

function App() {
	const [errorCell, setErrorCell] = useState<null | Coord>(null)
	const [turn, setTurn] = useState<'white' | 'black'>('white')
	const [focusPiece, setFocusPiece] = useState<Piece | null>(null)
	const [initialBoard, setInitialBoard] = useState<(Piece | null)[][]>(
		getInitialBoard(1),
	)
	useEffect(() => {
		if (!setErrorCell) return
		const timer = setTimeout(() => {
			setErrorCell(null)
		}, 500)
		return () => clearTimeout(timer)
	}, [errorCell])
	const attackCoords = useMemo(() => {
		return getAllAttackCoords(initialBoard)
	}, [initialBoard])
	const validityClick = (validityCell: Piece | null, coord: Coord): void => {
		if (!validityCell) return

		const movedPiece: Piece = {
			...validityCell,
			coord: coord,
		}

		let boardDraft = initialBoard
		const startRow = validityCell?.coord?.row
		const endRow = movedPiece?.coord?.row
		const startCell = validityCell?.coord?.col
		const endCell = movedPiece?.coord?.col
		if (
			startRow === undefined ||
			startCell === undefined ||
			endCell === undefined ||
			endRow === undefined
		)
			return

		const checkers = canMovePiece(
			boardDraft,
			{ startRow, startCell },
			{ endRow, endCell },
		)

		if (
			!checkers.hasHorizontalPiece &&
			!checkers.hasVerticalPiece &&
			!checkers.hasDiagonalSlicePiece
		) {
			if (isLegalMove(boardDraft, validityCell, movedPiece)) {
				boardDraft = initialBoard.map((row, rowIndex) =>
					row.map((cell, cellIndex) => {
						if (
							rowIndex === validityCell?.coord?.row &&
							cellIndex === validityCell?.coord?.col
						) {
							return null
						}
						if (rowIndex === coord.row && cellIndex === coord.col) {
							return movedPiece
						}
						return cell
					}),
				)
				if (turn === 'white') setTurn('black')
				else {
					setTurn('white')
				}
			} else {
				setErrorCell(coord)
			}
		} else {
			setErrorCell(coord)
		}
		setInitialBoard(boardDraft)
		setFocusPiece(null)
	}
	const filteredAttackCoords = attackCoords.flatMap(obj =>
		obj === null ? [] : obj,
	)
	return (
		<>
			<button
				onClick={() => {
					setInitialBoard(preArr =>
						createPiece(
							preArr,
							getRandomPiece(PIECES, COLORS),
							getRandomCellCoord(),
						),
					)
				}}
			>
				createPiece
			</button>

			<div className='board'>
				{initialBoard.map((horizontal, horizontalIndx) => {
					return horizontal.map((cell, cellIndx) => {
						const isAttackedWhite = filteredAttackCoords.some(
							({ color, coord }) => {
								return (
									color === 'white' &&
									coord.some(({ row, col }) => {
										return row === horizontalIndx && col === cellIndx
									})
								)
							},
						)
						const isAttackedBlack = filteredAttackCoords.some(
							({ color, coord }) => {
								return (
									color === 'black' &&
									coord.some(({ row, col }) => {
										return row === horizontalIndx && col === cellIndx
									})
								)
							},
						)
						return (
							<div
								onMouseDown={() => {
									const currentCell = cell
									if (
										focusPiece?.color === cell?.color ||
										focusPiece === null
									) {
										if (turn === currentCell?.color || true) {
											if (cell)
												setFocusPiece({
													...cell,
													coord: { row: horizontalIndx, col: cellIndx },
												})

											return
										}
									}

									validityClick(focusPiece, {
										row: horizontalIndx,
										col: cellIndx,
									})
								}}
								key={cellIndx}
								className={`cell ${
									focusPiece &&
									focusPiece?.coord?.row === horizontalIndx &&
									focusPiece?.coord?.col === cellIndx
										? 'cell--selected'
										: ''
								} cell__${(horizontalIndx + cellIndx) % 2 === 0 ? 'white' : 'black'} ${
									errorCell &&
									errorCell.row === horizontalIndx &&
									errorCell.col === cellIndx
										? 'cell--error'
										: ''
								} ${filteredAttackCoords && isAttackedWhite ? 'cell--available-white' : ''}   
									${filteredAttackCoords && isAttackedBlack ? 'cell--available-black' : ''}
								
								
								
								`}
							>
								{cell ? (
									<img
										src={`../../public/${cell.type}-${cell.color}.png`}
										alt={`${cell.type}-${cell.color}`}
									/>
								) : (
									''
								)}
							</div>
						)
					})
				})}
			</div>
		</>
	)
}
export default App
