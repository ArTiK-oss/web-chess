import { PIECES, COLORS , type Piece } from './../../helpers'

export const getRandomPiece = (
	pieces: typeof PIECES,
	color: typeof COLORS,
): Piece => {
	const piecesKeys = Object.keys(pieces) as Array<keyof typeof PIECES>
	const piecesLen = piecesKeys.length
	const randomPiecesLenKey = Math.floor(Math.random() * piecesLen)

	const colorsKeys = Object.keys(color) as Array<keyof typeof COLORS>
	const colorsLen = colorsKeys.length
	const randomColorsLenKey = Math.floor(Math.random() * colorsLen)

	return {
		type: pieces[piecesKeys[randomPiecesLenKey]],
		color: color[colorsKeys[randomColorsLenKey]],
	}
}
