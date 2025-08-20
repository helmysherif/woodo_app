import { Injectable } from '@angular/core';
import { Carpenter, ClientIdea } from '../models/carpenter.model';
import { Set } from '../models/set.model';
@Injectable({
  providedIn: 'root',
})
export class HomeService {
  private sliderImages: string[] = [
    'images/chair1.png',
    'images/chair2.png',
    'images/chair3.png',
    'images/chair4.png',
    'images/chair5.png',
    'images/chair6.png',
  ];
  private carpenters: Carpenter[] = [
    {
      id: 1,
      englishName: 'John Doe',
      arabicName: 'جون دو',
      rating: 4,
      image: 'images/carpenter1.svg',
      arabicDesc:
        'نجّار ماهر وشغوف يتمتع بخبرة عملية طويلة في صناعة الأثاث والأعمال الخشبية عالية الجودة. معروف بالدقة والإبداع والحرص على رضا العملاء. كل مشروع يعكس حرفية فائقة، سواء كان كرسيًا مخصصًا، أو خزانة بتفاصيل دقيقة، أو أعمال خشبية داخلية متكاملة. ثقة تُبنى على التميز... وصُنع من الخشب.',
      englishDesc:
        "A skilled and passionate carpenter with years of hands-on experience in crafting high-quality furniture and woodwork. Known for precision, creativity, and commitment to customer satisfaction. Every project is a reflection of fine craftsmanship, whether it's a custom chair, a detailed cabinet, or full interior woodwork.Trust in excellence, built from wood.",
    },
    {
      id: 2,
      englishName: 'Jane Smith',
      arabicName: 'جين سميث',
      rating: 4,
      image: 'images/carpenter2.svg',
      arabicDesc:
        'نجّار ماهر وشغوف يتمتع بخبرة عملية طويلة في صناعة الأثاث والأعمال الخشبية عالية الجودة. معروف بالدقة والإبداع والحرص على رضا العملاء. كل مشروع يعكس حرفية فائقة، سواء كان كرسيًا مخصصًا، أو خزانة بتفاصيل دقيقة، أو أعمال خشبية داخلية متكاملة. ثقة تُبنى على التميز... وصُنع من الخشب.',
      englishDesc:
        "A skilled and passionate carpenter with years of hands-on experience in crafting high-quality furniture and woodwork. Known for precision, creativity, and commitment to customer satisfaction. Every project is a reflection of fine craftsmanship, whether it's a custom chair, a detailed cabinet, or full interior woodwork. Trust in excellence, built from wood.",
    },
    {
      id: 3,
      englishName: 'Ahmed Ali',
      arabicName: 'أحمد علي',
      rating: 3,
      image: 'images/carpenter3.svg',
      arabicDesc:
        'نجّار ماهر وشغوف يتمتع بخبرة عملية طويلة في صناعة الأثاث والأعمال الخشبية عالية الجودة. معروف بالدقة والإبداع والحرص على رضا العملاء. كل مشروع يعكس حرفية فائقة، سواء كان كرسيًا مخصصًا، أو خزانة بتفاصيل دقيقة، أو أعمال خشبية داخلية متكاملة. ثقة تُبنى على التميز... وصُنع من الخشب.',
      englishDesc:
        "A skilled and passionate carpenter with years of hands-on experience in crafting high-quality furniture and woodwork. Known for precision, creativity, and commitment to customer satisfaction. Every project is a reflection of fine craftsmanship, whether it's a custom chair, a detailed cabinet, or full interior woodwork. Trust in excellence, built from wood.",
    },
    {
      id: 4,
      englishName: 'Fatima Zahra',
      arabicName: 'فاطمة الزهراء',
      rating: 1,
      image: 'images/carpenter4.svg',
      arabicDesc:
        'نجّار ماهر وشغوف يتمتع بخبرة عملية طويلة في صناعة الأثاث والأعمال الخشبية عالية الجودة. معروف بالدقة والإبداع والحرص على رضا العملاء. كل مشروع يعكس حرفية فائقة، سواء كان كرسيًا مخصصًا، أو خزانة بتفاصيل دقيقة، أو أعمال خشبية داخلية متكاملة. ثقة تُبنى على التميز... وصُنع من الخشب.',
      englishDesc:
        "A skilled and passionate carpenter with years of hands-on experience in crafting high-quality furniture and woodwork. Known for precision, creativity, and commitment to customer satisfaction. Every project is a reflection of fine craftsmanship, whether it's a custom chair, a detailed cabinet, or full interior woodwork. Trust in excellence, built from wood.",
    },
  ];
  private modernSets: Set[] = [
    {
      id: 1,
      arabicName: 'كرسي لومينا',
      englishName: 'Lumina Chair',
      price: 520,
      image: 'images/img3.png',
      englishDesc:
        'A minimalist chair with a sleek metal frame and premium cushioning — perfect for modern interiors.',
      arabicDesc:
        'كرسي بتصميم بسيط وهيكل معدني أنيق مع وسادة مريحة — مثالي للديكورات الحديثة.',
      rating: 4.6,
      isFavorite: false,
    },
    {
      id: 2,
      arabicName: 'طقم فيوجن العصري',
      englishName: 'Fusion Living Set',
      price: 680,
      image: 'images/img4.png',
      englishDesc:
        'A contemporary set blending bold lines with soft textures, designed for stylish urban living.',
      arabicDesc:
        'طقم عصري يجمع بين الخطوط الجريئة والأنسجة الناعمة، مصمم لحياة المدينة العصرية.',
      rating: 4.4,
      isFavorite: false,
    },
    {
      id: 3,
      arabicName: 'طقم إليغانس الفاخر',
      englishName: 'Elegance Luxe Set',
      price: 740,
      image: 'images/img5.png',
      englishDesc:
        'A luxurious set with velvet upholstery and gold accents — a true statement of elegance.',
      arabicDesc: 'طقم فاخر بتنجيد مخملي ولمسات ذهبية — يعكس الرقي والفخامة.',
      rating: 2,
      isFavorite: false,
    },
    {
      id: 4,
      arabicName: 'طقم كومفورت الاسترخائي',
      englishName: 'Comfort Lounge Set',
      price: 570,
      image: 'images/img6.png',
      englishDesc:
        'Designed for pure relaxation, this lounge set offers plush seating and a timeless look.',
      arabicDesc:
        'مصمم للاسترخاء التام، يتميز هذا الطقم بمقاعد مريحة ومظهر كلاسيكي أنيق.',
      rating: 3.5,
      isFavorite: false,
    },
  ];
  private modernProducts: Set[] = [
    {
      id: 1,
      arabicName: 'كرسي بذراعين برتقالي أنيق',
      englishName: 'Elegant Orange Armchair',
      price: 199.0,
      image: 'images/img7.png',
      englishDesc:
        'A vibrant and modern armchair upholstered in bright orange fabric, featuring button-tufted backrest and mid-century wooden legs. Ideal for adding a pop of color and comfort to any living space.',
      arabicDesc:
        'كرسي بذراعين عصري منجد بقماش برتقالي زاهي، يتميز بمسند ظهر مزخرف بأزرار وأرجل خشبية بتصميم منتصف القرن. مثالي لإضافة لمسة من الحيوية والراحة إلى أي مساحة معيشة.',
      rating: 4.2,
      isFavorite: false,
    },
    {
      id: 2,
      arabicName: 'أريكة بثلاثة مقاعد مع وسائد زخرفية',
      englishName: 'Three-Seater Sofa with Decorative Pillows',
      price: 199.0,
      image: 'images/img8.png',
      englishDesc:
        'A soft beige three-seater sofa that combines classic comfort with modern design. Comes with multi-patterned throw pillows, perfect for cozy living rooms.',
      arabicDesc:
        'أريكة بثلاثة مقاعد بلون بيج ناعم تجمع بين الراحة الكلاسيكية والتصميم العصري. مزودة بوسائد زخرفية متعددة النقوش، مثالية لغرف المعيشة الدافئة.',
      rating: 4.2,
      isFavorite: false,
    },
    {
      id: 3,
      arabicName: 'سرير مودرن بإطار معدني وخشبي',
      englishName: 'Modern Bed with Metal and Wood Frame',
      price: 199.0,
      image: 'images/img9.png',
      englishDesc:
        'A sleek and minimalist bed featuring a durable wooden frame and a cushioned headboard. Designed for comfort and elegance, ideal for modern bedrooms.',
      arabicDesc:
        'سرير أنيق وبسيط يتميز بإطار خشبي متين ولوح رأس مبطن. مصمم للراحة والأناقة، مثالي لغرف النوم العصرية.',
      rating: 4.2,
      isFavorite: false,
    },
    {
      id: 4,
      arabicName: 'أريكة خشبية بأرجل منخفضة ووسائد',
      englishName: 'Wooden Sofa with Low Legs and Cushions',
      price: 199.0,
      image: 'images/img10.png',
      englishDesc:
        'A stylish wooden sofa with a minimalist frame and plush cushions in neutral tones. Great for Scandinavian-inspired interiors.',
      arabicDesc:
        'أريكة خشبية أنيقة بإطار بسيط ووسائد فاخرة بألوان حيادية. مثالية للديكورات الداخلية المستوحاة من الطراز الإسكندنافي.',
      rating: 4.2,
      isFavorite: false,
    },
    {
      id: 5,
      arabicName: 'كرسي خشبي بذراعين ومسند قماشي',
      englishName: 'Wooden Armchair with Fabric Seat',
      price: 199.0,
      image: 'images/img11.png',
      englishDesc:
        'A mid-century modern wooden armchair with a comfortable fabric seat and backrest. Adds a retro yet refined touch to your home.',
      arabicDesc:
        'كرسي بذراعين بتصميم منتصف القرن مصنوع من الخشب مع مقعد ومسند قماشي مريح. يضفي لمسة كلاسيكية أنيقة إلى منزلك.',
      rating: 4.2,
      isFavorite: false,
    },
    {
      id: 6,
      arabicName: 'أريكة زاوية رمادية مع طاولة قهوة',
      englishName: 'Gray Sectional Sofa with Coffee Table',
      price: 199.0,
      image: 'images/img12.png',
      englishDesc:
        'A spacious L-shaped sectional sofa in gray fabric paired with a modern white coffee table. Ideal for large living areas and entertaining guests.',
      arabicDesc:
        'أريكة زاوية واسعة على شكل حرف L بقماش رمادي، مع طاولة قهوة بيضاء عصرية. مثالية للمساحات الكبيرة واستضافة الضيوف.',
      rating: 4.2,
      isFavorite: false,
    },
    {
      id: 7,
      arabicName: 'طاولة جانبية صغيرة بتصميم عملي',
      englishName: 'Compact Side Table with Storage',
      price: 199.0,
      image: 'images/img13.png',
      englishDesc:
        'A compact and stylish side table featuring a small drawer and shelf, ideal for storing books, plants, or decorative items in any corner of your home.',
      arabicDesc:
        'طاولة جانبية صغيرة وأنيقة تحتوي على درج ورف، مثالية لتخزين الكتب أو النباتات أو العناصر الزخرفية في أي زاوية من المنزل.',
      rating: 4.2,
      isFavorite: false,
    },
    {
      id: 8,
      arabicName: 'أريكة خضراء فاخرة بثلاثة مقاعد',
      englishName: 'Luxury Green Three-Seater Sofa',
      price: 199.0,
      image: 'images/img14.png',
      englishDesc:
        'A bold green three-seater sofa designed to stand out. Features plush cushions and sleek armrests for the ultimate comfort in a contemporary setting.',
      arabicDesc:
        'أريكة بثلاثة مقاعد باللون الأخضر الجريء مصممة لتلفت الأنظار. مزودة بوسائد فاخرة ومسندات أنيقة لتوفير أقصى درجات الراحة في بيئة عصرية.',
      rating: 4.2,
      isFavorite: false,
    },
  ];
  private clientsIdeas: ClientIdea[] = [
    {
      id: 1,
      name: 'Assem Ahmed',
      description:
        'كانت تجربتي رائعة للغاية. قام الفريق بتجديد غرفة المعيشة بطريقة أنيقة وعصرية تعكس ذوقي تمامًا.',
      image: 'images/img15.png',
      rating: 5,
    },
    {
      id: 2,
      name: 'Assem Ahmed',
      description:
        'تصميم غرفة النوم فاق توقعاتي. التفاصيل الدقيقة والأسلوب العصري جعل الغرفة تبدو مذهلة ومريحة.',
      image: 'images/img16.png',
      rating: 4,
    },
    {
      id: 3,
      name: 'Assem Ahmed',
      description:
        'تجربة ممتازة من البداية حتى النهاية. التصميم أنيق وبسيط وأضفى على المكان إحساسًا بالراحة والذوق الرفيع.',
      image: 'images/img16.png',
      rating: 4,
    },
  ];
  getSliderImages(): string[] {
    return this.sliderImages;
  }
  getCarpenters(): Carpenter[] {
    return this.carpenters;
  }
  getModernSets(): Set[] {
    return this.modernSets;
  }
  getModernProducts(): Set[] {
    return this.modernProducts;
  }
  getClientsIdeas(): ClientIdea[] {
    return this.clientsIdeas;
  }
  constructor() {}
}
