import { NextResponse } from 'next/server';
import { supabasePublico } from '@/lib/supabase';

// "Despertador" de Supabase.
// El plan gratis de Supabase pausa el proyecto si pasa varios días sin uso,
// y mientras está pausado NO corre la tarea de los lunes que crea las
// corridas de los domingos. Vercel llama a esta ruta una vez al día
// (ver vercel.json) y hace una lectura mínima para que el proyecto
// cuente como activo. Solo lee: no cambia nada en la base.
// Cuando el proyecto pase al plan Pro, esto ya no hace falta.

export const dynamic = 'force-dynamic';

export async function GET() {
  const sb = supabasePublico();
  if (!sb) {
    return NextResponse.json({ ok: false, motivo: 'Supabase no configurado' }, { status: 500 });
  }
  const { error } = await sb.from('corridas').select('id').limit(1);
  if (error) {
    return NextResponse.json({ ok: false, motivo: error.message }, { status: 500 });
  }
  return NextResponse.json({ ok: true, hora: new Date().toISOString() });
}
