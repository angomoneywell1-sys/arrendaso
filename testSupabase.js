import { createClient } from '@supabase/supabase-js'

// Seus dados do Supabase
const supabaseUrl = 'https://obkzghhgaqitkcczlzhn.supabase.co'
const supabaseAnonKey = 'sb_publishable_NMxPyh-kcuLOivrEURBdhQ_IZsssANm'

const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function testar() {
  // Insere um cliente de teste
  const { data, error } = await supabase
    .from('clientes')
    .insert([{ nome: 'Teste Terminal', telefone: '900000000' }])

  if (error) console.log('Erro:', error)
  else console.log('Sucesso:', data)
}

testar()
