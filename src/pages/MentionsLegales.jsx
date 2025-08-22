import React from "react";

export default function MentionsLegales() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Mentions légales</h1>
      <p className="mb-2">
        Éditeur : Renovys<br />
        Adresse : Montpellier, France<br />
        Contact : rouyclement@gmail.com
      </p>
      <h2 className="text-2xl mt-4 mb-2">Hébergement</h2>
      <p>
        Site hébergé par GitLab Pages.
      </p>
      <h2 className="text-2xl mt-4 mb-2">Responsabilité</h2>
      <p>
        Renovys ne peut être tenu responsable de l'utilisation des informations présentes sur ce site.
      </p>
    </div>
  );
}
