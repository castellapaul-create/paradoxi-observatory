import { createFileRoute, redirect } from "@tanstack/react-router";

// Inscriptions fermées : l'ancienne page d'abonnement renvoie vers l'accueil.
export const Route = createFileRoute("/abonnement")({
  beforeLoad: () => {
    throw redirect({ to: "/", statusCode: 301 });
  },
});
