const fs = require("fs");
fs.readFileSync(".env", "utf8").split(/\r?\n/).forEach((line) => {
  const i = line.indexOf("=");
  if (i > 0 && !line.startsWith("#")) {
    process.env[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^['"]|['"]$/g, "");
  }
});
const { supabase } = require("../lib/supabase");

(async () => {
  const { data, error } = await supabase.from("transactions").select("*").limit(3);
  if (error) {
    console.log("TABELA AUSENTE OU ERRO:", error.message);
    process.exit(1);
  }
  console.log("Tabela transactions OK. Linhas:", JSON.stringify(data));
  process.exit(0);
})();
