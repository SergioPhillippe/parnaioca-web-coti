import { NextRequest, NextResponse } from 'next/server';

// BFF - Backend for Frontend

export async function POST(request: NextRequest) {
  const data = await request.json()

  if (data.email == 'teste@teste.com') {
    return NextResponse.json({
      success: true,
      token: 'token',
      message: 'Usuário autenticado com sucesso'
    });
  }


  return NextResponse.json({
    success: false,
    message: 'Usuário não autenticado '
  });
}