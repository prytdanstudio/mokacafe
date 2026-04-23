import { Coffee, Croissant, UserRoundSearch, Wifi } from 'lucide-react'

export const languages = ['EN', 'PL']

export const galleryImages = [
  {
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
    alt: 'Coffee cup on a wooden table',
  },
  {
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
    alt: 'Barista pouring milk into coffee',
  },
  {
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80',
    alt: 'Pastries on a cafe counter',
  },
  {
    image: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=900&q=80',
    alt: 'Cafe interior with warm lighting',
  },
  {
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80',
    alt: 'Dessert plate and coffee on a cafe table',
  },
  {
    image: 'https://images.unsplash.com/photo-1481833761820-0509d3217039?auto=format&fit=crop&w=900&q=80',
    alt: 'Friends enjoying coffee in a cafe',
  },
]

export const translations = {
  EN: {
    nav: {
      about: 'Story',
      menu: 'Menu',
      space: 'Why Visit',
      gallery: 'Gallery',
      reviews: 'Testimonials',
      contact: 'Contact',
      reserve: 'Book a Table',
      home: 'Home',
    },
    hero: {
      eyebrow: 'Boutique cafe in Gdansk',
      title: 'Specialty coffee, handcrafted desserts, and a space worth staying in',
      description:
        'A premium neighborhood cafe in Gdansk designed for slow mornings, creative meetings, and evening conversations.',
      primary: 'View Menu',
      secondary: 'Book a Table',
      trust: 'Specialty coffee • Fresh pastries • Cozy interior',
      cardTitle: 'Today at Moka Studio',
      cardText: 'Single-origin espresso, warm pistachio pastries, and golden-hour tables waiting by the window.',
    },
    story: {
      eyebrow: 'Our Story',
      title: 'A calm corner for coffee rituals, brunch dates, and beautifully unhurried time',
      description:
        'Moka Studio Cafe was imagined as the kind of neighborhood place people return to for both taste and atmosphere. We pair carefully sourced beans, seasonal desserts, and a softly designed interior to create a setting that feels refined, warm, and genuinely lived in.',
      stats: [
        ['Roasted with care', 'Specialty beans from trusted European roasters'],
        ['Baked daily', 'Fresh pastries and plated desserts every morning'],
        ['Designed to linger', 'Editorial interiors made for work, talks, and slow brunches'],
      ],
    },
    menu: {
      eyebrow: 'Menu Highlights',
      title: 'A concise menu built around quality, comfort, and little signatures',
      items: [
        ['Flat White', 'Velvety milk, balanced espresso, smooth finish', '18 zl'],
        ['Pour Over', 'Seasonal single-origin with floral notes', '20 zl'],
        ['Pistachio Croissant', 'Buttery layers filled with pistachio cream', '21 zl'],
        ['Tiramisu', 'Light mascarpone, espresso soak, cocoa finish', '24 zl'],
        ['Seasonal Matcha', 'Ceremonial matcha with vanilla cloud foam', '22 zl'],
        ['Breakfast Set', 'Sourdough, eggs, whipped butter, seasonal salad', '38 zl'],
      ],
    },
    values: {
      eyebrow: 'Why Visit Us',
      title: 'Everything is designed to make the hour feel better',
      items: [
        ['Specialty coffee', 'Dialed-in espresso, rotating beans, and baristas who care about every cup.', Coffee],
        ['Handmade desserts', 'Small-batch pastries and plated sweets made with elegant restraint.', Croissant],
        ['Thoughtful interior', 'Warm textures, soft light, and seating that feels considered rather than crowded.', Wifi],
        ['Ideal for meetings', 'A calm atmosphere for laptop hours, quiet catchups, and creative conversations.', UserRoundSearch],
      ],
    },
    gallery: {
      eyebrow: 'Gallery',
      title: 'Soft light, warm ceramics, and details that make people stay longer',
    },
    testimonials: {
      eyebrow: 'Testimonials',
      title: 'Guests come for the coffee and stay for the atmosphere',
      items: [
        ['Marta K.', 'The kind of cafe that instantly slows your day down. Beautiful desserts, excellent coffee, and a space that feels genuinely premium.'],
        ['Daniel R.', 'I booked a meeting here and ended up staying for brunch. Everything from the espresso to the interior styling felt thoughtful.'],
        ['Olivia S.', 'Moka Studio Cafe has that rare mix of elegance and comfort. It is polished enough for a client meeting and cozy enough for a Sunday morning.'],
      ],
    },
    reservation: {
      title: 'Reserve your table and enjoy a slower moment',
      description:
        'Planning brunch, a quiet work session, or an evening catch-up? Save your favorite corner and let us prepare the table.',
      button: 'Book a Table',
      eyebrow: 'Moka Studio Moments',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Visit Moka Studio Cafe in the heart of Gdansk',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      hoursLabel: 'Opening Hours',
      addressLabel: 'Address',
      hours: 'Monday-Saturday: 08:00-16:00',
    },
    footer: {
      brand: 'Premium coffee moments at Moka Studio Cafe in Gdansk.',
      rights: 'All rights reserved.',
      explore: 'Navigate',
      contact: 'Contact',
    },
    menuPage: {
      heroTitle: 'Our Menu',
      heroSubtitle:
        'A curated selection of specialty coffee, signature drinks, breakfast plates, and handcrafted desserts.',
      book: 'Book a Table',
      download: 'Download PDF Menu',
      eyebrow: 'Editorial Menu',
      recommendation: {
        eyebrow: "Barista's Recommendation",
        title: 'Espresso Tonic with orange zest and a warm pistachio croissant',
        description:
          'A bright, sparkling pairing that moves from citrus and crema into buttery sweetness. It is the order we recommend for a slow afternoon reset.',
      },
      sections: [
        {
          title: 'Coffee',
          description: 'Daily brewed classics and slow coffee made with rotating specialty beans.',
          items: [
            ['Espresso', 'Short, syrupy, and balanced with dark chocolate notes', '12 zl'],
            ['Flat White', 'Velvety milk with a sweet espresso base', '18 zl'],
            ['Pour Over', 'Single-origin filter with floral clarity', '20 zl'],
            ['Cappuccino', 'Silky foam and a warm hazelnut finish', '17 zl'],
          ],
        },
        {
          title: 'Signature Drinks',
          description: 'Moka Studio originals designed for seasonality and gentle surprise.',
          items: [
            ['Espresso Tonic', 'Sparkling tonic, espresso, orange zest', '21 zl'],
            ['Seasonal Matcha', 'Ceremonial matcha with vanilla cloud foam', '22 zl'],
            ['Honey Cinnamon Latte', 'Espresso, steamed milk, raw honey, cinnamon', '20 zl'],
            ['Cold Brew Spritz', 'Cold brew, tonic, grapefruit peel', '23 zl'],
          ],
        },
        {
          title: 'Breakfast',
          description: 'Elegant plates for slow mornings and all-day brunch meetings.',
          items: [
            ['Breakfast Set', 'Sourdough, eggs, whipped butter, seasonal salad', '38 zl'],
            ['Avocado Toast', 'Sourdough, citrus labneh, seeds, herbs', '31 zl'],
            ['French Toast', 'Brioche, vanilla creme fraiche, roasted fruit', '34 zl'],
            ['Shakshuka', 'Baked eggs, tomato sauce, feta, grilled bread', '36 zl'],
          ],
        },
        {
          title: 'Desserts',
          description: 'House-made pastries and plated desserts with restrained sweetness.',
          items: [
            ['Pistachio Croissant', 'Buttery layers filled with pistachio cream', '21 zl'],
            ['Tiramisu', 'Light mascarpone, espresso soak, cocoa finish', '24 zl'],
            ['Cheesecake', 'Baked vanilla cheesecake with berry compote', '23 zl'],
            ['Canele', 'Caramelized shell with a custardy center', '14 zl'],
          ],
        },
        {
          title: 'Seasonal Specials',
          description: 'Rotating comforts inspired by weather, markets, and mood.',
          items: [
            ['Brown Butter Pumpkin Cake', 'Spiced cake with whipped mascarpone', '25 zl'],
            ['Rosemary Citrus Fizz', 'House citrus syrup, rosemary, sparkling water', '18 zl'],
            ['Affogato', 'Vanilla gelato with double espresso', '19 zl'],
            ['Spring Burrata Toast', 'Herbs, tomato confit, sourdough', '37 zl'],
          ],
        },
      ],
      ctaTitle: 'Reserve your table and enjoy a slower moment',
      ctaButton: 'Book a Table',
    },
  },
  PL: {
    nav: {
      about: 'Historia',
      menu: 'Menu',
      space: 'Dlaczego my',
      gallery: 'Galeria',
      reviews: 'Opinie',
      contact: 'Kontakt',
      reserve: 'Zarezerwuj stolik',
      home: 'Start',
    },
    hero: {
      eyebrow: 'Butikowa kawiarnia w Gdansku',
      title: 'Kawa specialty, autorskie desery i miejsce, w ktorym chce sie zostac',
      description:
        'Wyjatkowa kawiarnia w Gdansku stworzona z mysla o spokojnych porankach, kreatywnych spotkaniach i dlugich rozmowach przy kawie.',
      primary: 'Zobacz menu',
      secondary: 'Zarezerwuj stolik',
      trust: 'Kawa specialty • Swieze wypieki • Przytulne wnetrze',
      cardTitle: 'Dzis w Moka Studio',
      cardText: 'Single-origin espresso, cieple wypieki pistacjowe i stoliki w zlotym swietle przy oknie.',
    },
    story: {
      eyebrow: 'Nasza Historia',
      title: 'Spokojny adres na kawowe rytualy, brunche i pieknie niespieszny czas',
      description:
        'Moka Studio Cafe powstala jako sasiedzka kawiarnia, do ktorej wraca sie zarowno dla smaku, jak i atmosfery. Laczymy starannie wybrane ziarna, sezonowe desery i dopracowane wnetrze, aby stworzyc miejsce eleganckie, cieple i autentyczne.',
      stats: [
        ['Wypalane z uwaga', 'Ziarna specialty od zaufanych europejskich palarni'],
        ['Wypiekane codziennie', 'Swieze ciasta, croissanty i autorskie desery od rana'],
        ['Stworzone do zostania', 'Edytorialowe wnetrze do pracy, rozmow i powolnych brunchy'],
      ],
    },
    menu: {
      eyebrow: 'Wybrane Pozycje',
      title: 'Krotkie menu oparte na jakosci, komforcie i naszych ulubionych smakach',
      items: [
        ['Flat White', 'Aksamitne mleko, zbalansowane espresso, gladkie wykonczenie', '18 zl'],
        ['Pour Over', 'Sezonowe single-origin o kwiatowych nutach', '20 zl'],
        ['Croissant pistacjowy', 'Maslane warstwy z kremem pistacjowym', '21 zl'],
        ['Tiramisu', 'Lekki mascarpone, nasaczenie espresso, kakao', '24 zl'],
        ['Sezonowa matcha', 'Ceremonialna matcha z waniliowa pianka', '22 zl'],
        ['Zestaw sniadaniowy', 'Chleb na zakwasie, jajka, ubite maslo i sezonowa salata', '38 zl'],
      ],
    },
    values: {
      eyebrow: 'Dlaczego Warto',
      title: 'Wszystko jest zaprojektowane tak, by ta godzina smakowala lepiej',
      items: [
        ['Kawa specialty', 'Dopracowane espresso, rotacyjne ziarna i barisci dbajacy o kazda filizanke.', Coffee],
        ['Rzemieslnicze desery', 'Male partie wypiekow i eleganckie slodkosci tworzone na miejscu.', Croissant],
        ['Dopracowane wnetrze', 'Cieple tekstury, miekkie swiatlo i miejsca, ktore nie sa przypadkowe.', Wifi],
        ['Idealne na spotkania', 'Spokojna atmosfera do pracy, cichych rozmow i kreatywnych spotkan.', UserRoundSearch],
      ],
    },
    gallery: {
      eyebrow: 'Galeria',
      title: 'Miekkie swiatlo, ciepla ceramika i detale, przez ktore chce sie zostac dluzej',
    },
    testimonials: {
      eyebrow: 'Opinie',
      title: 'Goscie przychodza po kawe, a zostaja dla atmosfery',
      items: [
        ['Marta K.', 'To ten typ kawiarni, ktory od razu spowalnia dzien. Pieknie podane desery, swietna kawa i naprawde premium klimat.'],
        ['Daniel R.', 'Umowilem tu spotkanie i zostalem na brunch. Od espresso po wystroj wszystko wydaje sie przemyslane.'],
        ['Olivia S.', 'Moka Studio Cafe ma rzadkie polaczenie elegancji i komfortu. Sprawdza sie i na spotkanie z klientem, i na leniwy niedzielny poranek.'],
      ],
    },
    reservation: {
      title: 'Zarezerwuj stolik i zwolnij na chwile',
      description:
        'Planujesz brunch, spokojna prace albo wieczorne spotkanie? Zostaw dla siebie ulubiony stolik, a my zadbamy o reszte.',
      button: 'Zarezerwuj stolik',
      eyebrow: 'Momenty Moka Studio',
    },
    contact: {
      eyebrow: 'Kontakt',
      title: 'Odwiedz Moka Studio Cafe w sercu Gdanska',
      phoneLabel: 'Telefon',
      emailLabel: 'E-mail',
      hoursLabel: 'Godziny otwarcia',
      addressLabel: 'Adres',
      hours: 'Poniedzialek-Sobota: 08:00-16:00',
    },
    footer: {
      brand: 'Premium chwile przy kawie w Moka Studio Cafe w Gdansku.',
      rights: 'Wszelkie prawa zastrzezone.',
      explore: 'Nawigacja',
      contact: 'Kontakt',
    },
    menuPage: {
      heroTitle: 'Nasze Menu',
      heroSubtitle:
        'Starannie wybrane specialty coffee, autorskie napoje, sniadania i recznie przygotowane desery.',
      book: 'Zarezerwuj stolik',
      download: 'Pobierz menu PDF',
      eyebrow: 'Menu Moka Studio',
      recommendation: {
        eyebrow: 'Rekomendacja baristy',
        title: 'Espresso tonic z pomarancza i cieply croissant pistacjowy',
        description:
          'Swieze, musujace polaczenie z cytrusowym akcentem, ktore przechodzi w maslana slodycz wypieku. To zestaw, ktory najczesciej polecamy na spokojne popoludnie.',
      },
      sections: [
        {
          title: 'Kawa',
          description: 'Codzienne klasyki i alternatywy na rotacyjnych ziarnach specialty.',
          items: [
            ['Espresso', 'Krotkie, esencjonalne i zbalansowane z nutami gorzkiej czekolady', '12 zl'],
            ['Flat White', 'Aksamitne mleko i slodka baza espresso', '18 zl'],
            ['Pour Over', 'Single-origin o kwiatowej klarownosci', '20 zl'],
            ['Cappuccino', 'Jedwabista pianka i cieply orzechowy finisz', '17 zl'],
          ],
        },
        {
          title: 'Napoje autorskie',
          description: 'Oryginalne propozycje Moka Studio budowane wokol sezonu i detalu.',
          items: [
            ['Espresso Tonic', 'Tonic, espresso i skorka pomaranczy', '21 zl'],
            ['Sezonowa matcha', 'Ceremonialna matcha z waniliowa pianka', '22 zl'],
            ['Latte miodowo-cynamonowe', 'Espresso, spienione mleko, miod i cynamon', '20 zl'],
            ['Cold Brew Spritz', 'Cold brew, tonic i skorka grejpfruta', '23 zl'],
          ],
        },
        {
          title: 'Sniadania',
          description: 'Dopracowane talerze na powolne poranki i brunchowe spotkania.',
          items: [
            ['Zestaw sniadaniowy', 'Chleb na zakwasie, jajka, ubite maslo i sezonowa salata', '38 zl'],
            ['Avocado Toast', 'Zakwas, labneh cytrusowy, ziarna i ziola', '31 zl'],
            ['French Toast', 'Brioche, waniliowe creme fraiche i pieczone owoce', '34 zl'],
            ['Szakszuka', 'Pieczone jajka, sos pomidorowy, feta i grillowane pieczywo', '36 zl'],
          ],
        },
        {
          title: 'Desery',
          description: 'Wypieki i autorskie slodkosci o wywazonej slodyczy.',
          items: [
            ['Croissant pistacjowy', 'Maslane warstwy z kremem pistacjowym', '21 zl'],
            ['Tiramisu', 'Lekki mascarpone, nasaczenie espresso i kakao', '24 zl'],
            ['Sernik', 'Pieczony waniliowy sernik z sosem z owocow', '23 zl'],
            ['Canele', 'Karmelizowana skorupka i kremowe wnetrze', '14 zl'],
          ],
        },
        {
          title: 'Sezonowe propozycje',
          description: 'Rotacyjne comfort food inspirowane pogoda, rynkiem i nastrojem.',
          items: [
            ['Ciasto dyniowe z palonym maslem', 'Korzenne ciasto z ubitym mascarpone', '25 zl'],
            ['Rozmarynowy citrus fizz', 'Cytrusowy syrop, rozmaryn i gazowana woda', '18 zl'],
            ['Affogato', 'Lody waniliowe z podwojnym espresso', '19 zl'],
            ['Wiosenny toast z burrata', 'Ziola, konfitowane pomidory i zakwas', '37 zl'],
          ],
        },
      ],
      ctaTitle: 'Zarezerwuj stolik i zwolnij na chwile',
      ctaButton: 'Zarezerwuj stolik',
    },
  },
}
