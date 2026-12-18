const { supabase } = require("../../../lib/supabase");
const { corsHeaders } = require("../../../lib/reservations");

module.exports = async (req, res) => {
  corsHeaders(res);
  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }

  const { id } = req.query;

  if (!id) {
    return res.status(400).json({ message: "ID do lancamento nao informado." });
  }

  try {
    if (req.method === "DELETE") {
      const { error } = await supabase
        .from("transactions")
        .delete()
        .eq("id", id);

      if (error) {
        return res
          .status(500)
          .json({ message: "Erro ao excluir lancamento." });
      }

      return res.status(200).json({ ok: true });
    }

    return res.status(405).json({ message: "Metodo nao permitido." });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
};
