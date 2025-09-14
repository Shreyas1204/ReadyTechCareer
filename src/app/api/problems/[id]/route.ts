import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const problem = await prisma.problem.findUnique({
      where: { id: params.id },
      select: {
        id: true,
        title: true,
        description: true,
        difficulty: true,
        testCases: true,
        defaultCodePython: true,
        defaultCodeJava: true,
        defaultCodeC: true,
      },
    });

    if (!problem) {
      return new NextResponse('Problem not found', { status: 404 });
    }

    return NextResponse.json(problem);
  } catch (error) {
    console.error('[PROBLEM_GET]', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}