import React from "react";

export default function PolitiqueConfidentialite() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Politique de confidentialité</h1>
      <p className="mb-2">
        Nous collectons uniquement les informations nécessaires pour répondre à vos demandes via notre formulaire de contact.
      </p>
      <p className="mb-2">
        Vos données (nom, email, message) sont traitées de manière confidentielle et ne seront jamais partagées avec des tiers sans votre consentement.
      </p>
      <p className="mb-2">
        Vous pouvez demander à tout moment la modification ou la suppression de vos données en nous contactant à <a href="mailto:rouyclement@gmail.com" className="underline">rouyclement@gmail.com</a>.
      </p>
    </div>
  );
}
