
import { Category, CategoryId, Product } from './types';

export const CATEGORIES: Category[] = [
  { 
    id: CategoryId.VEGETABLES, 
    name: 'سوق الخضار', 
    icon: 'carrot', 
    color: 'bg-green-100 text-green-700',
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80'
  },
  { 
    id: CategoryId.FRUITS, 
    name: 'فكهاني', 
    icon: 'apple', 
    color: 'bg-red-100 text-red-700',
    image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=800&q=80'
  },
  { 
    id: CategoryId.MEAT, 
    name: 'جزارة ولحوم', 
    icon: 'beef', 
    color: 'bg-rose-100 text-rose-700',
    image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=800&q=80'
  },
  { 
    id: CategoryId.BAKERY, 
    name: 'المخبز', 
    icon: 'croissant', 
    color: 'bg-yellow-100 text-yellow-700',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80'
  },
  { 
    id: CategoryId.DAIRY, 
    name: 'ألبان وبقالة', 
    icon: 'milk', 
    color: 'bg-blue-100 text-blue-700',
    image: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&w=800&q=80'
  },
  { 
    id: CategoryId.HOME, 
    name: 'مستلزمات البيت', 
    icon: 'home', 
    color: 'bg-purple-100 text-purple-700',
    image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=800&q=80'
  },
];

export const PRODUCTS: Product[] = [
  // Vegetables
  { id: 1, name: 'طماطم بلدي', price: 15, unit: 'كيلو', category: CategoryId.VEGETABLES, image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800', description: 'طماطم حمراء طازجة من المزرعة', stock: 50 },
  { id: 2, name: 'خيار صوب', price: 20, unit: 'كيلو', category: CategoryId.VEGETABLES, image: 'https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&w=800', description: 'خيار طازج ومقرمش', stock: 40 },
  { id: 3, name: 'بطاطس تحمير', price: 25, unit: 'كيلو', category: CategoryId.VEGETABLES, image: 'https://images.unsplash.com/photo-1518977676641-8f26fdd65ee0?auto=format&fit=crop&w=800', description: 'بطاطس مثالية للقلي والطبخ', stock: 100 },
  { id: 31, name: 'بصل أحمر', price: 18, unit: 'كيلو', category: CategoryId.VEGETABLES, image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=800', description: 'بصل أحمر صعيدي للخزين', stock: 80 },
  
  // Fruits
  { id: 4, name: 'برتقال عصير', price: 12, unit: 'كيلو', category: CategoryId.FRUITS, image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=800', description: 'برتقال مليء بالعصير وفيتامين سي', stock: 60 },
  { id: 5, name: 'موز فاخر', price: 30, unit: 'كيلو', category: CategoryId.FRUITS, image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=800', description: 'موز حلو المذاق عالي الجودة', stock: 30 },
  { id: 51, name: 'تفاح أحمر', price: 55, unit: 'كيلو', category: CategoryId.FRUITS, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=800', description: 'تفاح سكري مستورد', stock: 25 },
  
  // Bakery
  { id: 6, name: 'عيش بلدي طازج', price: 5, unit: '5 أرغفة', category: CategoryId.BAKERY, image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=800', description: 'خبز بلدي مخبوز يومياً', stock: 200 },
  { id: 7, name: 'فينو هش', price: 10, unit: 'كيس', category: CategoryId.BAKERY, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800', description: 'فينو طازج للمدارس والسندوتشات', stock: 150 },

  // Meat
  { id: 8, name: 'لحم بقري بلدي', price: 400, unit: 'كيلو', category: CategoryId.MEAT, image: 'https://images.unsplash.com/photo-1603048297172-c92544798d5e?auto=format&fit=crop&w=800', description: 'قطع لحم حمراء ممتازة بدون دهون', stock: 10 },
  { id: 9, name: 'دجاج كامل', price: 120, unit: 'دجاجة', category: CategoryId.MEAT, image: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=800', description: 'دجاج طازج منظف ومغلف', stock: 15 },

  // Dairy
  { id: 10, name: 'حليب كامل الدسم', price: 45, unit: 'لتر', category: CategoryId.DAIRY, image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=800', description: 'حليب طبيعي 100% من المزرعة', stock: 20 },
  { id: 11, name: 'جبنة بيضاء', price: 110, unit: 'كيلو', category: CategoryId.DAIRY, image: 'https://images.unsplash.com/photo-1589881133595-a3c085cb7f1e?auto=format&fit=crop&w=800', description: 'جبنة ملح خفيف صحية', stock: 35 },
  { id: 111, name: 'بيض أحمر', price: 160, unit: 'كرتونة', category: CategoryId.DAIRY, image: 'https://images.unsplash.com/photo-1590412200988-a436970781fa?auto=format&fit=crop&w=800', description: 'بيض مزارع طازج', stock: 50 },

  // Home
  { id: 12, name: 'مسحوق غسيل', price: 85, unit: 'عبوة', category: CategoryId.HOME, image: 'https://images.unsplash.com/photo-1585837575652-2c906e957752?auto=format&fit=crop&w=800', description: 'ينظف البقع الصعبة ويحافظ على الألوان', stock: 100 },
];
