import { ResponsePlan } from '@/models/interfaces'

export const emsPlans: ResponsePlan[] = [
	{
		id: 0,
		incidentType: 'BLSC',
		name: 'Omega',
		units: [
			{
				name: 'BLS Amb',
				responseMode: 'Cold',
				priority: [1],
			},
		],
	},
	{
		id: 1,
		incidentType: 'BLSC',
		name: 'Alpha',
		units: [
			{
				name: 'BLS Amb',
				responseMode: 'Cold',
				priority: [1],
			},
		],
	},
	{
		id: 2,
		incidentType: 'BLSH',
		name: 'Bravo',
		units: [
			{
				name: 'BLS Amb',
				responseMode: 'Hot',
				priority: [1],
			},
		],
	},
	{
		id: 3,
		incidentType: 'ALSC',
		name: 'Charlie',
		units: [
			{
				name: 'BLS Amb',
				responseMode: 'Hot',
				priority: [2],
			},
			{
				name: 'ALS Amb',
				responseMode: 'Cold',
				priority: [1],
			},
			{
				name: 'FD First Responders',
				priority: [3],
			},
		],
	},
	{
		id: 4,
		incidentType: 'ALSH',
		name: 'Delta',
		units: [
			{
				name: 'BLS Amb',
				responseMode: 'Hot',
				priority: [2],
			},
			{
				name: 'ALS Amb',
				responseMode: 'Hot',
				priority: [1],
			},
			{
				name: 'FD First Responders',
				priority: [3],
			},
		],
	},
	{
		id: 5,
		incidentType: 'ECHO',
		name: 'Echo',
		units: [
			{
				name: 'BLS Amb',
				responseMode: 'Hot',
				priority: [2],
			},
			{
				name: 'ALS Amb',
				responseMode: 'Hot',
				priority: [1],
			},
			{
				name: 'FD First Responders',
				priority: [3],
			},
			{
				name: 'Police Patrol',
				priority: [4],
				notification: true,
			},
		],
	},
]
