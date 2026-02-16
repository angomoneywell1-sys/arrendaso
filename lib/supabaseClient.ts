import { createClient } from '@supabase/supabase-js'

// URL do Supabase
const supabaseUrl = 'https://obkzghhgaqitkcczlzhn.supabase.co'

// Chave pública
const supabaseAnonKey = 'sb_publishable_NMxPyh-kcuLOivrEURBdhQ_IZsssANm'

// Criando o cliente
export const supabase = createClient(supabaseUrl, supabaseAnonKey)
