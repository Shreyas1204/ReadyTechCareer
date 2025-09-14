// src/app/api/chat/route.ts
import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { firestore } from '@/lib/firebase-admin'; // Corrected import path
import { GoogleGenerativeAI } from '@google/generative-ai';
import type { QueryDocumentSnapshot } from 'firebase-admin/firestore';

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY!);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export async function GET() {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const chatsRef = firestore.collection('chats');
    const snapshot = await chatsRef.where('userId', '==', userId).orderBy('createdAt').get();

    if (snapshot.empty) {
      return NextResponse.json([]);
    }

    // --- THIS IS THE FIX ---
    const chats = snapshot.docs.map((doc: QueryDocumentSnapshot) => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        // Convert the Firestore Timestamp to a JSON-safe string
        createdAt: data.createdAt.toDate().toISOString(),
      };
    });
    // --- END OF FIX ---

    return NextResponse.json(chats);
  } catch (error) {
    console.error("Error fetching chats:", error);
    return NextResponse.json({ error: 'Failed to fetch chats' }, { status: 500 });
  }
}

// ... your POST function remains the same
export async function POST(request: Request) {
  // ... (no changes needed here)
}