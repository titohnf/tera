import { wajibAdmin } from '@/lib/wajib-admin'
import { createAdminClient } from '@/lib/supabase/server-admin'
import LabaSiapTka from '@/components/admin/finance/LabaSiapTka'
import { parseFinancePeriod } from '@/lib/finance/laba-rugi'
import { hitungLabaSiapTka, muatLabaSiapTka } from '@/lib/finance/laba-siaptka'

export const metadata = { title: 'Laba Rugi SiapTKA' }

export default async function LabaSiapTkaPage({ searchParams }: { searchParams: Promise<{ month?: string }> }) {
  await wajibAdmin()
  const periode = parseFinancePeriod((await searchParams).month)
  const { bayar, biaya } = await muatLabaSiapTka(createAdminClient())
  return <LabaSiapTka d={hitungLabaSiapTka(bayar, biaya ?? [], periode)} periode={periode} biayaSiap={biaya !== null} />
}
