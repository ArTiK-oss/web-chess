export const PIECES = {
	PAWN: 'pawn',
	ROOK: 'rook',
	KNIGHT: 'knight',
	BISHOP: 'bishop',
	QUEEN: 'queen',
	KING: 'king',
} as const

export const COLORS = {
	WHITE: 'white',
	BLACK: 'black',
} as const


export type Board = (Piece | null)[][]
export type Row = (Piece | null)[]
export type Coord = {
  row: number
  col: number
}

export type PieceType = (typeof PIECES)[keyof typeof PIECES]
export type PieceColor = (typeof COLORS)[keyof typeof COLORS]
export interface Piece {
  type: PieceType
  color: PieceColor
  coord?: Coord
}
export interface coordAttacks {
	color: PieceColor
	coord: Coord[]
}

export interface AttackCoordsStore {
	whiteAttackCoords: Coord[]
	blackAttackCoords: Coord[]
	set(newArr: Coord[], color: PieceColor): void
	get(color: PieceColor): Coord[]
}
