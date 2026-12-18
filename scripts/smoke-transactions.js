const fs = require("fs");
fs.readFileSync(".env", "utf8").split(/\r?\n/).forEach((line) => {
  const i = line.indexOf("=");
  if (i > 0 && !line.startsWith("#")) {
    process.env[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^['"]|['"]$/g, "");
  }
});
const { supabase } = require("../lib/supabase");

(async () => {
  // 1. POST (mesma operacao do endpoint)
  const { data: created, error: insertError } = await supabase
    .from("transactions")
    .insert({ date: "2026-12-18", description: "Teste automatico", type: "despesa", value: 10.5 })
    .select()
    .single();

  if (insertError) {
    console.log("ERRO NO INSERT:", insertError.message);
    process.exit(1);
  }
  console.log("INSERT OK:", JSON.stringify(created));

  // 2. GET (listagem)
  const { data: list, error: listError } = await supabase.from("transactions").select("*").order("date", { ascending: false });
  if (listError) {
    console.log("ERRO NO SELECT:", listError.message);
    process.exit(1);
  }
  console.log("SELECT OK. Total de linhas:", list.length);

  // 3. DELETE (limpa o teste)
  const { error: deleteError } = await supabase.from("transactions").delete().eq("id", created.id);
  if (deleteError) {
    console.log("ERRO NO DELETE:", deleteError.message);
    process.exit(1);
  }
  console.log("DELETE OK (linha de teste removida)");
  process.exit(0);
})();
