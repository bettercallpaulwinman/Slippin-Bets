// Collegamento al tuo database Supabase (sincronizzazione tra telefono e PC).
// Incolla qui i due valori che trovi in Supabase: Project Settings -> API (o "Connect").
// La chiave "anon" / "publishable" è fatta per stare in una pagina web: i dati sono protetti
// dalle regole di sicurezza create con schema.sql (ogni utente vede solo i propri).
window.BETTER_CONFIG = {
  supabaseUrl: 'https://kvcqxqmvgrvlgblymxjh.supabase.co',   // es. 'https://kvcqxqmvgrvlgblymxjh.supabase.co'
  supabaseKey: 'sb_publishable_fLHYl_GtSlC_OVD1o5PbDQ_eQ5nesDD'    // es. 'eyJhbGciOi...' oppure 'sb_publishable_...'
};
