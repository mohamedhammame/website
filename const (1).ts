import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { CheckCircle, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export default function Quote() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "",
    description: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const serviceTypes = [
    "Installation électrique complète",
    "Maintenance et dépannage",
    "Tableaux électriques",
    "Solutions énergie intelligente",
    "Autre",
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.serviceType || !formData.description) {
      toast.error("Veuillez remplir tous les champs");
      return;
    }
    toast.success("Demande de devis envoyée avec succès!");
    setSubmitted(true);
    setFormData({ name: "", email: "", phone: "", serviceType: "", description: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <FloatingCTA />

      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Demander un Devis</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Remplissez le formulaire ci-dessous pour recevoir un devis gratuit et sans engagement
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Form */}
            <div className="md:col-span-2">
              {submitted ? (
                <div className="p-12 bg-card border border-primary rounded-lg text-center">
                  <CheckCircle className="w-16 h-16 text-primary mx-auto mb-6" />
                  <h2 className="text-3xl font-bold mb-4">Merci !</h2>
                  <p className="text-muted-foreground mb-6">
                    Votre demande de devis a été reçue avec succès. Notre équipe vous contactera dans les 24 heures pour discuter de vos besoins et vous proposer un devis détaillé.
                  </p>
                  <a href="/">
                    <Button className="bg-primary hover:bg-primary/90 text-foreground">
                      Retour à l'accueil
                    </Button>
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Nom Complet *</label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Votre nom"
                      className="bg-card border-border"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email *</label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="votre@email.com"
                      className="bg-card border-border"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Téléphone *</label>
                    <Input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="06 XX XX XX XX"
                      className="bg-card border-border"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Type de Service *</label>
                    <select
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleChange}
                      className="w-full px-4 py-2 bg-card border border-border rounded-lg text-foreground focus:outline-none focus:border-primary"
                      required
                    >
                      <option value="">Sélectionnez un service</option>
                      {serviceTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Description du Projet *</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Décrivez votre projet en détail..."
                      rows={6}
                      className="w-full px-4 py-2 bg-card border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary"
                      required
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-foreground gap-2">
                    Envoyer la demande de devis
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <div>
              <div className="p-8 bg-card border border-border rounded-lg sticky top-24">
                <h3 className="text-2xl font-bold mb-6">Pourquoi nous ?</h3>

                <div className="space-y-4">
                  {[
                    "Devis gratuit et sans engagement",
                    "Réponse dans les 24 heures",
                    "Équipe d'experts qualifiés",
                    "Travail garanti et assuré",
                    "Respect des normes de sécurité",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                      <span className="text-muted-foreground">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-8 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-4">
                    Besoin de parler à quelqu'un maintenant ?
                  </p>
                  <Button variant="outline" className="w-full" onClick={() => window.location.href = 'tel:+212663708108'}>
                    Appeler: 06 63 70 81 08
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 md:py-24 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Notre Processus</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: 1, title: "Demande", desc: "Remplissez le formulaire de devis" },
              { step: 2, title: "Analyse", desc: "Notre équipe examine votre projet" },
              { step: 3, title: "Devis", desc: "Nous vous envoyons un devis détaillé" },
              { step: 4, title: "Intervention", desc: "Nous réalisons votre projet" },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-12 h-12 bg-primary text-foreground rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
