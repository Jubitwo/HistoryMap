/* =====================================================================
   HISTORYMAP – Einstellungen für Lehrkräfte
   ---------------------------------------------------------------------
   pin: verschlüsselter Lehrkraft-PIN (Standard-PIN: 2026).
        Neuen PIN festlegen: Im Spiel Menü ☰ → Für Lehrkräfte → „PIN ändern“.
        Dort erscheint eine neue Zeile – hier einfügen und hochladen.
   ton: Ton beim ersten Start an (true) oder aus (false).
   freigabe: null = alle Level. Oder z. B. { level:[9,10,11], modus:"reihe" }
             (modus "offen" = alle sofort spielbar). Gilt für ALLE Geräte.
             Für einzelne Klassen besser den Klassen-Link aus dem
             Lehrkräfte-Bereich verwenden.
   ===================================================================== */
HM.einstellungen = {
  pin: "2e4bd98c",
  ton: false,
  freigabe: null
};
