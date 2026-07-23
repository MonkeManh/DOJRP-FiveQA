import { getDb } from './db'

export interface CreateCallInput {
	location: string
	municipality: string
	municipalityType: string
	building: string
	floor: string
	aptUnit: string
	crossStreets: string
	locName: string
	description: string
	notes: string
	callerNumber: string
	callerName: string
	isLocalCaller: boolean
	isCallTransfer: boolean
	isReferral: boolean
	isSavedLocation: boolean
	savedLocationId: string | null
	locationType: string | null
	service: 'Police' | 'Fire' | 'EMS'
}

// Run numbers are YY-000001, sequential per year, resetting to 000001 when
// the year rolls over. The next sequence is computed inside the INSERT's
// SELECT so it's resolved atomically by SQLite rather than read-then-write
// from JS, which would race under concurrent inserts.
export async function createCall(input: CreateCallInput): Promise<string> {
	const db = await getDb()
	const year = new Date().getFullYear() % 100
	const {
		service,
		location,
		locName,
		municipality,
		municipalityType,
		...rest
	} = input
	const data = JSON.stringify(rest)

	const result = await db.execute(
		`INSERT INTO calls (run_number, year, sequence, status, service, location, loc_name, municipality, municipality_type, data, uploaded)
		 SELECT
		 	printf('%02d-%06d', $1, COALESCE((SELECT MAX(sequence) FROM calls WHERE year = $1), 0) + 1),
		 	$1,
		 	COALESCE((SELECT MAX(sequence) FROM calls WHERE year = $1), 0) + 1,
		 	'active', $2, $3, $4, $5, $6, $7, 0`,
		[year, service, location, locName, municipality, municipalityType, data]
	)

	const rows = await db.select<{ run_number: string }[]>(
		'SELECT run_number FROM calls WHERE id = $1',
		[result.lastInsertId]
	)
	return rows[0].run_number
}
