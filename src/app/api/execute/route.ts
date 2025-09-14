import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import prisma from '@/lib/prisma';

const languageToJudge0Id = (lang: string): number => {
  switch (lang.toLowerCase()) {
    case 'python': return 92;
    case 'java': return 62;
    case 'c': return 50;
    default: return 0;
  }
};

export async function POST(request: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const body = await request.json();
    const { code, language, problemId } = body;

    if (!code || !language || !problemId) {
      return new NextResponse('Missing required fields', { status: 400 });
    }
    
    const problem = await prisma.problem.findUnique({
      where: { id: problemId },
      include: { testCases: true },
    });

    if (!problem || !problem.testCases.length) {
      return new NextResponse('Problem or test cases not found', { status: 404 });
    }

    let harness = '';
    switch (language) {
      case 'python': harness = problem.harnessPython; break;
      case 'java': harness = problem.harnessJava; break;
      case 'c': harness = problem.harnessC; break;
      default: return new NextResponse('Unsupported language', { status: 400 });
    }

    if (!harness) {
      return new NextResponse('Harness for the selected language not found', { status: 400 });
    }
    
    const sourceCodeWithHarness = harness.replace('// USER_CODE_HERE', code);

    for (const testCase of problem.testCases) {
      const apiURL = `https://${process.env.JUDGE0_API_HOST}/submissions?base64_encoded=true&wait=true`;
      const requestBody = {
        source_code: Buffer.from(sourceCodeWithHarness).toString('base64'),
        language_id: languageToJudge0Id(language),
        stdin: Buffer.from(testCase.input).toString('base64'),
        expected_output: Buffer.from(testCase.output).toString('base64'),
      };

      const response = await fetch(apiURL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-RapidAPI-Key': process.env.JUDGE0_API_KEY!,
          'X-RapidAPI-Host': process.env.JUDGE0_API_HOST!,
        },
        body: JSON.stringify(requestBody),
      });
      
      if (!response.ok) {
        const errorBody = await response.json();
        console.error("Judge0 API Error Body:", errorBody);
        throw new Error(`Judge0 API error: ${JSON.stringify(errorBody)}`);
      }

      const result = await response.json();
      const status = result.status.description;

      if (status !== 'Accepted') {
        await prisma.submission.create({ data: { userId, problemId, code, language, status } });
        return NextResponse.json({ status, stdout: result.stdout, stderr: result.stderr, expected_output: testCase.output });
      }
    }

    await prisma.submission.create({ data: { userId, problemId, code, language, status: 'Accepted' } });
    return NextResponse.json({ status: 'Accepted' });

  } catch (error) {
    console.error('[EXECUTE_POST]', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}