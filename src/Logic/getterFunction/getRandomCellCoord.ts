import type { Coord } from './../../helpers'

export const getRandomCellCoord = (): Coord => {
	return {
		row: Math.floor(Math.random() * 8),
		col: Math.floor(Math.random() * 8),
	}
}
