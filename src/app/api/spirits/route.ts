import { NextResponse } from 'next/server';
import { Spirit } from '@/entities/spirit';

// Mock data for spirits
const spirits: Spirit[] = [
  {
    id: '1',
    name: 'Kitsune',
    threatLevel: 'High',
    location: 'Shibuya District',
    status: 'Active',
  },
  {
    id: '2',
    name: 'Tengu',
    threatLevel: 'Critical',
    location: 'Mount Takao',
    status: 'Active',
  },
  {
    id: '3',
    name: 'Kappa',
    threatLevel: 'Medium',
    location: 'Sumida River',
    status: 'Active',
  },
  {
    id: '4',
    name: 'Yurei',
    threatLevel: 'Low',
    location: 'Aokigahara Forest',
    status: 'Active',
  },
  {
    id: '5',
    name: 'Oni',
    threatLevel: 'Critical',
    location: 'Shinjuku Station',
    status: 'Active',
  },
  {
    id: '6',
    name: 'Tanuki',
    threatLevel: 'Low',
    location: 'Ueno Park',
    status: 'Captured',
  },
  {
    id: '7',
    name: 'Nekomata',
    threatLevel: 'Medium',
    location: 'Akihabara',
    status: 'Active',
  },
  {
    id: '8',
    name: 'Jorōgumo',
    threatLevel: 'High',
    location: 'Tokyo Tower',
    status: 'Active',
  },
];

// Store spirits in global scope for persistence between requests
declare global {
  // eslint-disable-next-line no-var
  var spiritsStore: Spirit[] | undefined;
}

if (!global.spiritsStore) {
  global.spiritsStore = [...spirits];
}

export async function GET() {
  return NextResponse.json(global.spiritsStore);
}
