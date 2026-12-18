const crypto = require("crypto");
const { supabase } = require("../lib/supabase");
const {
  sanitizeTransaction,
  corsHeaders,
  handleOptions,
} = require("../lib/reservations");

module.exports = async (req, res) => {
  corsHeaders(res);
  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }

  try {
    if (req.method === "GET") {
      const { data, error } = await supabase
        .from("transactions")
        .select("*")
        .order("date", { ascending: false });

      if (error) {
        return res.status(500).json({ message: "Erro ao buscar lancamentos." });
      }

      return res.status(200).json(data || []);
    }

    if (req.method === "POST") {
      const input = sanitizeTransaction(req.body || {});

      const { data, error } = await supabase
        .from("transactions")
        .insert({
          ...input,
          createdAt: new Date().toISOString(),
        })
        .select()
        .single();

      if (error) {
        return res
          .status(500)
          .json({ message: "Erro ao salvar lancamento: " + error.message });
      }

      return res.status(201).json(data);
    }

    return res.status(405).json({ message: "Metodo nao permitido." });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
};
