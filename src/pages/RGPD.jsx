import React from "react";

export default function RGPD() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">RGPD</h1>
      <p className="mb-2">
        Conformément au Règlement Général sur la Protection des Données (RGPD), nous collectons uniquement les données nécessaires pour traiter vos demandes.
      </p>
      <p className="mb-2">
        Ces données sont stockées de manière sécurisée et ne sont jamais partagées avec des tiers sans votre consentement explicite.
      </p>
      <p>
        Vous avez le droit de demander à tout moment la modification ou la suppression de vos données personnelles via <a href="mailto:rouyclement@gmail.com" className="underline">rouyclement@gmail.com</a>.
      </p>
    </div>
  );
}
