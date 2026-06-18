import { NextResponse } from 'next/server';

import { getOrCreateGuestUserId } from '@/helpers/guestUser';
import {
  addSearchHistory,
  listSearchHistory,
  removeSearchHistory,
} from '@/repositories/searchHistoryRepository';

export async function GET() {
  const userId = await getOrCreateGuestUserId();
  const history = await listSearchHistory(userId);

  return NextResponse.json({ ok: true, data: history });
}

export async function POST(request: Request) {
  const userId = await getOrCreateGuestUserId();
  const body = (await request.json()) as { search_term?: string };
  const searchTerm = body.search_term?.trim();

  if (!searchTerm) {
    return NextResponse.json(
      { ok: false, data: null, reason: 'invalid_search_term' },
      { status: 400 }
    );
  }

  try {
    const entry = await addSearchHistory(userId, searchTerm);

    return NextResponse.json({ ok: true, data: entry }, { status: 201 });
  } catch {
    return NextResponse.json(
      { ok: false, data: null, reason: 'invalid_search_term' },
      { status: 400 }
    );
  }
}

export async function DELETE(request: Request) {
  const userId = await getOrCreateGuestUserId();
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json(
      { ok: false, data: null, reason: 'missing_id' },
      { status: 400 }
    );
  }

  const removed = await removeSearchHistory(userId, id);

  if (!removed) {
    return NextResponse.json(
      { ok: false, data: null, reason: 'not_found' },
      { status: 404 }
    );
  }

  return NextResponse.json({ ok: true, data: null });
}
