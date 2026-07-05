import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const locale = searchParams.get('locale') || 'ar'

  const { data, error } = await supabase
    .from('testimonials')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  const mapped = (data || []).map((item) => ({
    name: locale === 'ar' ? item.name_ar : item.name_en,
    service: locale === 'ar' ? item.service_ar : item.service_en,
    text: locale === 'ar' ? item.text_ar : item.text_en,
    rating: item.rating,
    createdAt: item.created_at,
  }))

  return NextResponse.json(mapped)
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { nameAr, nameEn, serviceAr, serviceEn, textAr, textEn, rating } = body

    if (!nameAr || !textAr) {
      return NextResponse.json({ error: 'nameAr and textAr are required' }, { status: 400 })
    }

    const { data, error } = await supabase
      .from('testimonials')
      .insert({
        name_ar: nameAr || nameEn || '',
        name_en: nameEn || nameAr || '',
        service_ar: serviceAr || serviceEn || '',
        service_en: serviceEn || serviceAr || '',
        text_ar: textAr || textEn || '',
        text_en: textEn || textAr || '',
        rating: Math.min(5, Math.max(1, Math.round(rating || 5))),
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    const mapped = {
      nameAr: data.name_ar,
      nameEn: data.name_en,
      serviceAr: data.service_ar,
      serviceEn: data.service_en,
      textAr: data.text_ar,
      textEn: data.text_en,
      rating: data.rating,
      createdAt: data.created_at,
    }

    return NextResponse.json({ success: true, item: mapped })
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }
}
