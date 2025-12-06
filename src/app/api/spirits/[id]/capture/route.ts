import { NextRequest, NextResponse } from 'next/server';

export async function POST(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> }
) {
	const { id } = await params;

	// 30% chance of failure
	const shouldFail = Math.random() < 0.3;

	if (shouldFail) {
		return NextResponse.json(
			{
				success: false,
				message: 'The spirit escaped! It sensed your presence.',
			},
			{ status: 500 }
		);
	}

	// Find and update the spirit
	const spiritIndex = global.spiritsStore?.findIndex((s) => s.id === id);

	if (spiritIndex === undefined || spiritIndex === -1) {
		return NextResponse.json(
			{
				success: false,
				message: 'Spirit not found',
			},
			{ status: 404 }
		);
	}

	// Update status to captured
	global.spiritsStore![spiritIndex] = {
		...global.spiritsStore![spiritIndex],
		status: 'Captured',
	};

	return NextResponse.json({
		success: true,
		spirit: global.spiritsStore![spiritIndex],
	});
}