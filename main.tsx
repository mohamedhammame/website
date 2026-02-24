import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { toast } from "sonner";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      toast.error("Veuillez remplir tous les champs");
      return;
    }
    toast.success("Message envoyé avec succès! Nous vous contacterons bientôt.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <FloatingCTA />

      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Nous Contacter</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Contactez-nous pour toute question ou demande de service
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Phone */}
            <div className="p-8 bg-card border border-border rounded-lg">
              <Phone className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">Téléphone</h3>
              <a href="tel:+212663708108" className="text-primary hover:text-primary/80 font-semibold">
                06 63 70 81 08
              </a>
              <p className="text-sm text-muted-foreground mt-2">Disponible du lundi au vendredi</p>
            </div>

            {/* Email */}
            <div className="p-8 bg-card border border-border rounded-lg">
              <Mail className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">Email</h3>
              <a href="mailto:contact@gns-elec.ma" className="text-primary hover:text-primary/80 font-semibold">
                contact@gns-elec.ma
              </a>
              <p className="text-sm text-muted-foreground mt-2">Réponse dans les 24h</p>
            </div>

            {/* Address */}
            <div className="p-8 bg-card border border-border rounded-lg">
              <MapPin className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">Adresse</h3>
              <p className="text-sm">
                2ème étage, App N°6<br />
                79 Av. Ibn Sina<br />
                10000 Rabat
              </p>
            </div>
          </div>

          {/* Contact Form and Hours */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Form */}
            <div className="md:col-span-2">
              <h2 className="text-3xl font-bold mb-8">Formulaire de Contact</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Nom</label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Votre nom"
                    className="bg-card border-border"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="votre@email.com"
                    className="bg-card border-border"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Téléphone</label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="06 XX XX XX XX"
                    className="bg-card border-border"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Décrivez votre demande..."
                    rows={5}
                    className="w-full px-4 py-2 bg-card border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-foreground">
                  Envoyer le message
                </Button>
              </form>
            </div>

            {/* Hours */}
            <div>
              <div className="p-8 bg-card border border-border rounded-lg h-full">
                <Clock className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-6">Horaires</h3>
                <div className="space-y-4">
                  <div>
                    <p className="font-semibold mb-1">Lundi - Vendredi</p>
                    <p className="text-muted-foreground">08:30 - 18:00</p>
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Samedi</p>
                    <p className="text-muted-foreground">Sur rendez-vous</p>
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Dimanche</p>
                    <p className="text-muted-foreground">Fermé</p>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-4">
                    Pour les urgences électriques, appelez-nous directement.
                  </p>
              <Button variant="outline" className="w-full" onClick={() => window.location.href = 'tel:+212663708108'}>
                Appeler maintenant
              </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 md:py-24 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Localisation</h2>
          <div className="w-full h-96 bg-muted rounded-lg overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3325.8921474620573!2d-6.173333!3d34.020882!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd84a8d3e3e3e3e3d%3A0x3e3e3e3e3e3e3e3e!2s79%20Av.%20Ibn%20Sina%2C%20Rabat%2010000!5e0!3m2!1sfr!2sma!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
