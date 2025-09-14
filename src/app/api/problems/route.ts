import { NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const { userId } = await auth();
    const user = await currentUser();

    if (!userId || user?.publicMetadata?.role !== 'admin') {
      return new NextResponse('Unauthorized', { status: 403 });
    }

    const body = await request.json();
    const { 
      title, description, difficulty, testCases,
      defaultCodePython, harnessPython,
      defaultCodeJava, harnessJava,
      defaultCodeC, harnessC 
    } = body;

    // You can add more robust validation here
    if (!title || !description || !difficulty || !testCases) {
      return new NextResponse('Missing required fields', { status: 400 });
    }

    const newProblem = await prisma.problem.create({
      data: {
        title,
        description,
        difficulty,
        defaultCodePython,
        harnessPython,
        defaultCodeJava,
        harnessJava,
        defaultCodeC,
        harnessC,
        testCases: {
          create: testCases.map((tc: { input: string; output: string }) => ({
            input: tc.input,
            output: tc.output,
          })),
        },
      },
      include: {
        testCases: true
      }
    });

    return NextResponse.json(newProblem);
  } catch (error) {
    console.error('[PROBLEMS_POST]', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}

// GET function to fetch all problems
export async function GET() {
    try {
      const problems = await prisma.problem.findMany({
        select: { id: true, title: true, difficulty: true },
        orderBy: { createdAt: 'asc' },
      });
      return NextResponse.json(problems);
    } catch (error) {
      console.error('[PROBLEMS_GET]', error);
      return new NextResponse('Internal Server Error', { status: 500 });
    }
}