import { useState, useEffect } from 'react';

type Language = 'en' | 'bn' | 'es' | 'ar';

const translations = {
  en: {
    'Authentic Bengali biryani - order now for family gatherings!': 'Authentic Bengali biryani - order now for family gatherings!',
    'জোসের Carne Asada Tacos - fresh from the grill!': 'Jose\'s Carne Asada Tacos - fresh from the grill!',
    'হালাল কাবাবের এই তISTERI quantity authentic - পরিবারের জন্য এখনই.commander!': 'হালাল কাবাবের এই তISTERI quantity authentic - পরিবারের জন্য এখনই.commander!',
    // Add more as needed
  },
  bn: {
    'Authentic Bengali biryani - order now for family gatherings!': 'বাংলা biryani true taste - পরিবারের জন্য এখনই.commander!',
    'জোসের Carne Asada Tacos - fresh from the grill!': 'জোসের Carne Asada Tacos - fresh from the grill!',
    'হালাল কাবাবের এই তISTERI quantity authentic - পরিবারের জন্য এখনই.commander!': 'হালাল কাবাবের এই তISTERI quantity authentic - পরিবারের জন্য এখনই.commander!',
  },
  es: {
    'Authentic Bengali biryani - order now for family gatherings!': 'Biryani auténtico bangladesí - ¡pide ahora para reuniones familiares!',
    'Jose\'s Carne Asada Tacos - fresh from the grill!': 'Tacos de carne asada de José - ¡frescos de la parrilla!',
  },
  ar: {
    'Authentic Bengali biryani - order now for family gatherings!': 'بيرياني البنغالية الأصيل - اطلب الآن لعائلتك!',
    'Jose\'s Carne Asada Tacos - fresh from the grill!': 'تاكو اللحم المشوي لجوزيه - طازج من الشواء!',
  },
};

export const LanguageSwitcher: React.FC = () => {
  const [language, setLanguage] = useState<'en' | 'bn' | 'es' | 'ar'>('en');

  useEffect(() => {
    // Check for saved preference or system language
    const saved = localStorage.getItem('homechef-language');
    if (saved) {
      setLanguage(saved as Language);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('homechef-language', language);
  }, [language]);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLanguage(e.target.value as Language);
  };

  return (
    <div className="relative">
      <select
        value={language}
        onChange={handleChange}
        className="rounded-md border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        aria-label="Select language"
      >
        <option value="en">English</option>
        <option value="bn">Bangla</option>
        <option value="es">Español</option>
        <option value="ar">العربية</option>
      </select>
    </div>
  );
};