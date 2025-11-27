import { Injectable, inject } from '@angular/core';
import { TranslationService } from './translation.service';

// Define a type for the recommendation structure.
export interface ServiceRecommendation {
  recommended_package: string;
  reasoning: string;
}

@Injectable({
  providedIn: 'root'
})
export class GeminiService {
  private translationService = inject(TranslationService);
  private apiKey = ""; // API Key is missing, falling back to Mock Mode

  constructor() {
    console.warn('GeminiService running in MOCK MODE (No API Key provided).');
  }

  restartChat(): void {
    console.log('Chat restarted (Mock Mode)');
  }

  async getBotResponse(message: string): Promise<string> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const lang = this.translationService.language();
    const isAr = lang === 'ar';

    // Simple Keyword Matching for Mock Responses
    const msg = message.toLowerCase();

    if (msg.includes('price') || msg.includes('cost') || msg.includes('سعر') || msg.includes('تكلفة')) {
      return isAr 
        ? 'أسعارنا تنافسية جداً! تبدأ باقات الويب من 999 درهم (خصم 50%)، وباقات التسويق من 1299 درهم شهرياً. هل تود معرفة تفاصيل باقة معينة؟'
        : 'Our prices are very competitive! Web packages start at 999 AED (50% OFF), and marketing starts at 1299 AED/month. Would you like details on a specific package?';
    }

    if (msg.includes('web') || msg.includes('site') || msg.includes('ويب') || msg.includes('موقع')) {
      return isAr
        ? 'نقدم 4 باقات لتطوير المواقع: Starter (تعريفي)، Business (شركات)، Premium (متجر إلكتروني)، و Landing Page. أي نوع يناسب مشروعك؟'
        : 'We offer 4 web development packages: Starter (Informational), Business (Corporate), Premium (E-commerce), and Landing Page. Which one suits your project?';
    }

    if (msg.includes('market') || msg.includes('seo') || msg.includes('تسويق') || msg.includes('إعلان')) {
      return isAr
        ? 'باقات التسويق الرقمي لدينا شاملة (SEO، إدارة حسابات، وإعلانات ممولة) لضمان نمو نشاطك. تبدأ من 1299 درهم شهرياً.'
        : 'Our Digital Marketing packages are comprehensive (SEO, Social Media, PPC) to ensure your growth. Starting from 1299 AED/month.';
    }

    return isAr
      ? 'أهلاً بك في باندا بلس! أنا هنا لمساعدتك في اختيار الباقة المناسبة لمشروعك الرقمي. كيف يمكنني خدمتك اليوم؟'
      : 'Welcome to Panda Plus! I am here to help you choose the right package for your digital project. How can I assist you today?';
  }
  
  async getServiceRecommendation(answers: { [key: string]: string }, language: 'en' | 'ar'): Promise<ServiceRecommendation> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const isAr = language === 'ar';

    // Mock Logic based on simple rules
    let recommended = isAr ? 'باقة الأعمال (Business)' : 'Business Package';
    let reason = isAr 
      ? 'بناءً على إجاباتك، يبدو أنك تحتاج لموقع متكامل يعكس احترافية عملك ويدعم النمو المستقبلي.'
      : 'Based on your answers, you seem to need a professional, scalable website that establishes a strong online presence.';

    if (answers['goal']?.includes('sell') || answers['goal']?.includes('store') || answers['features']?.includes('payment')) {
      recommended = isAr ? 'الباقة الماسية (Premium - متجر إلكتروني)' : 'Premium Package (E-commerce)';
      reason = isAr
        ? 'بما أنك تخطط لبيع منتجات أونلاين، فإن الباقة الماسية هي الخيار الأمثل لأنها توفر متجراً إلكترونياً متكاملاً مع بوابة دفع.'
        : 'Since you plan to sell products online, the Premium Package is the perfect choice as it includes a full e-commerce solution and payment gateway.';
    } else if (answers['budget'] === 'low' || answers['goal']?.includes('simple')) {
      recommended = isAr ? 'باقة البداية (Starter)' : 'Starter Package';
      reason = isAr
        ? 'بما أنك تبحث عن تواجد بسيط وبتكلفة معقولة، فإن باقة البداية توفر لك الأساسيات بجودة عالية.'
        : 'Since you are looking for a simple, cost-effective presence, the Starter Package covers all the essentials with high quality.';
    }

    return {
      recommended_package: recommended,
      reasoning: reason
    };
  }
}
