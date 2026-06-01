// Clears Next.js draft mode and redirects home. Pair with /api/preview/enter.

import { draftMode } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const draft = await draftMode();
  draft.disable();
  return NextResponse.redirect(new URL('/', req.url));
}
