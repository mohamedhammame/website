import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export default function Portfolio() {
  const projects = [
    {
      title: "Installation Électrique Résidentielle",
      category: "Résidentiel",
      description: "Rénovation complète d'une villa avec installation électrique aux normes",
      image: "https://private-us-east-1.manuscdn.com/sessionFile/4eTVnU4pOhsFdCckdnHkgi/sandbox/BF3T2RmInvhKswhzbL5wpE-img-1_1771877023000_na1fn_aGVyby1lbGVjdHJpY2FsLXdvcms.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80",
    },
    {
      title: "Système Électrique Commercial",
      category: "Commercial",
      description: "Installation complète pour immeuble de bureaux avec distribution optimisée",
      image: "https://private-us-east-1.manuscdn.com/sessionFile/4eTVnU4pOhsFdCckdnHkgi/sandbox/BF3T2RmInvhKswhzbL5wpE-img-4_1771877025000_na1fn_cG9ydGZvbGlvLWNvbW1lcmNpYWwtcHJvamVjdA.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80",
    },
    {
      title: "Modernisation de Tableau Électrique",
      category: "Maintenance",
      description: "Mise à jour d'un ancien tableau avec équipements de sécurité modernes",
      image: "https://private-us-east-1.manuscdn.com/sessionFile/4eTVnU4pOhsFdCckdnHkgi/sandbox/BF3T2RmInvhKswhzbL5wpE-img-2_1771877020000_na1fn_c2VydmljZXMtZWxlY3RyaWNhbC1pbnN0YWxsYXRpb24.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80",
    },
    {
      title: "Système Énergie Intelligente",
      category: "Innovation",
      description: "Installation de système de gestion d'énergie et conversion LED complète",
      image: "https://private-us-east-1.manuscdn.com/sessionFile/4eTVnU4pOhsFdCckdnHkgi/sandbox/BF3T2RmInvhKswhzbL5wpE-img-3_1771877022000_na1fn_c2VydmljZXMtc21hcnQtZW5lcmd5.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <FloatingCTA />

      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Nos Projets</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Découvrez nos réalisations et projets complétés avec succès
          </p>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className="group relative overflow-hidden rounded-lg border border-border hover:border-primary transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-64 md:h-80 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                </div>

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <div className="inline-block w-fit mb-3">
                    <span className="px-3 py-1 bg-primary/20 text-primary text-xs font-semibold rounded-full">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                  <Link href="/contact">
                    <a className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium text-sm">
                      En savoir plus
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-primary/20 to-secondary/20 border-y border-border">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Prêt pour votre projet ?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Contactez-nous pour discuter de vos besoins électriques spécifiques.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-foreground">
                Demander un devis
              </Button>
            </Link>
            <Button size="lg" variant="outline" onClick={() => window.location.href = 'tel:+212663708108'}>
              Appeler: 06 63 70 81 08
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
