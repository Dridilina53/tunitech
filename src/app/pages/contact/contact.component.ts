import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ContactInfo {
  icon: string;
  title: string;
  content: string;
  link?: string;
}

interface FAQ {
  question: string;
  answer: string;
  isOpen: boolean;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  contactForm = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    company: '',
    message: '',
    service: 'general'
  };

  services = [
    { value: 'general', label: 'Question générale' },
    { value: 'support', label: 'Support technique' },
    { value: 'sales', label: 'Demande commerciale' },
    { value: 'partnership', label: 'Partenariat' },
    { value: 'demo', label: 'Demande de démo' }
  ];

  contactInfo: ContactInfo[] = [
    {
      icon: 'bi-geo-alt',
      title: 'Notre Adresse',
      content: 'Centre Urbain Nord, 1082 Tunis, Tunisia',
      link: 'https://maps.google.com/?q=Centre+Urbain+Nord+Tunis'
    },
    {
      icon: 'bi-telephone',
      title: 'Téléphone',
      content: '+216 70 123 456',
      link: 'tel:+21670123456'
    },
    {
      icon: 'bi-envelope',
      title: 'Email',
      content: 'contact@tunitech.tn',
      link: 'mailto:contact@tunitech.tn'
    },
    {
      icon: 'bi-clock',
      title: 'Heures d\'ouverture',
      content: 'Lundi - Vendredi: 8h00 - 18h00\nSamedi: 9h00 - 13h00'
    }
  ];

  faqs: FAQ[] = [
    {
      question: 'Quels sont les tarifs de vos services?',
      answer: 'Nos tarifs varient selon le projet. Contactez-nous pour un devis personnalisé basé sur vos besoins spécifiques.',
      isOpen: false
    },
    {
      question: 'Proposez-vous des démonstrations gratuites?',
      answer: 'Oui, nous offrons une démonstration gratuite de 30 minutes pour présenter notre plateforme.',
      isOpen: false
    },
    {
      question: 'Quel est le délai de réponse pour le support?',
      answer: 'Notre équipe support répond généralement dans les 24 heures ouvrables.',
      isOpen: false
    },
    {
      question: 'Puis-je essayer gratuitement la plateforme?',
      answer: 'Oui, nous offrons un essai gratuit de 14 jours sans carte de crédit requise.',
      isOpen: false
    }
  ];

  submitted = false;
  isLoading = false;

  onSubmit(): void {
    if (this.isFormValid()) {
      this.isLoading = true;
      
      // Simulation d'envoi de formulaire
      setTimeout(() => {
        console.log('Formulaire soumis:', this.contactForm);
        this.submitted = true;
        this.isLoading = false;
        
        // Réinitialiser après 5 secondes
        setTimeout(() => {
          this.submitted = false;
          this.resetForm();
        }, 5000);
      }, 1500);
    }
  }

  toggleFAQ(index: number): void {
    this.faqs[index].isOpen = !this.faqs[index].isOpen;
  }

  isFormValid(): boolean {
    return !!(
      this.contactForm.name &&
      this.contactForm.email &&
      this.contactForm.message &&
      this.contactForm.subject
    );
  }

  resetForm(): void {
    this.contactForm = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      company: '',
      message: '',
      service: 'general'
    };
  }

  // Getters pour les stats
  get responseTime(): string {
    return '24h';
  }

  get satisfactionRate(): string {
    return '98%';
  }

  get supportHours(): string {
    return '8h-18h';
  }
}
