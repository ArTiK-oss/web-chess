import { PIECES, COLORS, type Board } from '../../helpers'
// { type: PIECES.ROOK, color: COLORS.BLACK },
// { type: PIECES.KNIGHT, color: COLORS.BLACK },
// { type: PIECES.BISHOP, color: COLORS.BLACK },
// { type: PIECES.QUEEN, color: COLORS.BLACK },
// { type: PIECES.KING, color: COLORS.BLACK },
// { type: PIECES.BISHOP, color: COLORS.BLACK },
// { type: PIECES.KNIGHT, color: COLORS.BLACK },
// { type: PIECES.ROOK, color: COLORS.BLACK },
//{ type: PIECES.PAWN, color: COLORS.BLACK }
const BOARDS = [
	{
		id: 0,
		board: [
			[
				{ type: PIECES.ROOK, color: COLORS.BLACK },
				{ type: PIECES.KNIGHT, color: COLORS.BLACK },
				{ type: PIECES.BISHOP, color: COLORS.BLACK },
				{ type: PIECES.QUEEN, color: COLORS.BLACK },
				{ type: PIECES.KING, color: COLORS.BLACK },
				{ type: PIECES.BISHOP, color: COLORS.BLACK },
				{ type: PIECES.KNIGHT, color: COLORS.BLACK },
				{ type: PIECES.ROOK, color: COLORS.BLACK },
			],
			[
				{ type: PIECES.PAWN, color: COLORS.BLACK },
				{ type: PIECES.PAWN, color: COLORS.BLACK },
				{ type: PIECES.PAWN, color: COLORS.BLACK },
				{ type: PIECES.PAWN, color: COLORS.BLACK },
				{ type: PIECES.PAWN, color: COLORS.BLACK },
				{ type: PIECES.PAWN, color: COLORS.BLACK },
				{ type: PIECES.PAWN, color: COLORS.BLACK },
				{ type: PIECES.PAWN, color: COLORS.BLACK },
			],
			[null, null, null, null, null, null, null, null],
			[null, null, null, null, null, null, null, null],
			[null, null, null, null, null, null, null, null],
			[null, null, null, null, null, null, null, null],
			[
				{ type: PIECES.PAWN, color: COLORS.WHITE },
				{ type: PIECES.PAWN, color: COLORS.WHITE },
				{ type: PIECES.PAWN, color: COLORS.WHITE },
				{ type: PIECES.PAWN, color: COLORS.WHITE },
				{ type: PIECES.PAWN, color: COLORS.WHITE },
				{ type: PIECES.PAWN, color: COLORS.WHITE },
				{ type: PIECES.PAWN, color: COLORS.WHITE },
				{ type: PIECES.PAWN, color: COLORS.WHITE },
			],

			[
				{ type: PIECES.ROOK, color: COLORS.WHITE },
				{ type: PIECES.KNIGHT, color: COLORS.WHITE },
				{ type: PIECES.BISHOP, color: COLORS.WHITE },
				{ type: PIECES.QUEEN, color: COLORS.WHITE },
				{ type: PIECES.KING, color: COLORS.WHITE },
				{ type: PIECES.BISHOP, color: COLORS.WHITE },
				{ type: PIECES.KNIGHT, color: COLORS.WHITE },
				{ type: PIECES.ROOK, color: COLORS.WHITE },
			],
		],
	},
	{
		id: 1,
		board: [
			[
				{ type: PIECES.QUEEN, color: COLORS.BLACK },
				{ type: PIECES.BISHOP, color: COLORS.BLACK },
				null,
				{ type: PIECES.KING, color: COLORS.WHITE },
				{ type: PIECES.KING, color: COLORS.BLACK },
				null,
				null,
				null,
			],
			[null, null, null, null, null, null, null, null],
			[null, null, null, null, null, null, null, null],
			[null, null, null, null, null, null, null, null],
			[null, null, null, null, null, null, null, null],
			[null, null, null, null, null, null, null, null],
			[null, null, null, null, null, null, null, null],
			[null, null, null, null, null, null, null, null],
		],
	},
]

export function getInitialBoard(id: number): Board {
	return BOARDS[id].board
}
