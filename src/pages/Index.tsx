import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-3xl text-center space-y-8 animate-in fade-in duration-1000">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-r from-foreground to-accent bg-clip-text text-transparent">
          Votre Nom
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
          Développeur créatif & Designer passionné par la création d'expériences numériques uniques
        </p>
        <div className="pt-4">
          <Button variant="hero" size="lg" className="text-base">
            Voir mes projets
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Index;
