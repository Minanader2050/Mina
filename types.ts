
export enum Gender {
  MALE = 'Male',
  FEMALE = 'Female',
  UNISEX = 'Unisex'
}

export enum Language {
  ARABIC = 'Arabic/English Mix',
  ENGLISH = 'English'
}

export enum Mode {
  STYLIST = 'Stylist Mode',
  DESIGNER = 'Designer Mode'
}

export enum FashionStyle {
  CASUAL = 'Casual',
  STREETWEAR = 'Streetwear',
  FORMAL = 'Formal',
  LUXURY = 'Luxury',
  AVANT_GARDE = 'Avant-garde'
}

export interface AnalysisResult {
  imageAnalysis: string;
  styleSuggestions: string[];
  outfitComponents: {
    clothing: string[];
    footwear: string;
    accessories: string[];
  };
  colorPalette: {
    hex: string;
    name: string;
  }[];
  designNotes?: string;
}

export const translations = {
  [Language.ENGLISH]: {
    labels: { gender: 'Target Gender', language: 'Language', mode: 'Operation Mode', transformation: 'Transformation Style', refine: 'Correct or Refine Design' },
    genders: { [Gender.MALE]: 'Male', [Gender.FEMALE]: 'Female', [Gender.UNISEX]: 'Unisex' },
    modes: { [Mode.STYLIST]: 'Stylist', [Mode.DESIGNER]: 'Designer' },
    styles: {
      [FashionStyle.CASUAL]: 'Casual',
      [FashionStyle.STREETWEAR]: 'Streetwear',
      [FashionStyle.FORMAL]: 'Formal',
      [FashionStyle.LUXURY]: 'Luxury',
      [FashionStyle.AVANT_GARDE]: 'Avant-garde'
    },
    buttons: { camera: 'CAMERA', upload: 'UPLOAD', analyze: 'ANALYZE STYLE', create: 'CREATE DESIGN', refineBtn: 'UPDATE DESIGN', download: 'DOWNLOAD' },
    placeholders: { inputTitle: 'Input Your Style', inputDesc: 'Capture garments or art to start.', refineHint: 'Tell me what to change (e.g. darker color, different pants...)' },
    status: { vibe: 'Analyzing the Vibe...', masterpiece: 'Generating Masterpiece...' }
  },
  [Language.ARABIC]: {
    labels: { gender: 'الجنس المستهدف', language: 'اللغة', mode: 'وضع التشغيل', transformation: 'ستايل التحويل', refine: 'كلم الذكاء الاصطناعي لو التصميم محتاج تعديل' },
    genders: { [Gender.MALE]: 'رجالي', [Gender.FEMALE]: 'حريمي', [Gender.UNISEX]: 'للجنسين' },
    modes: { [Mode.STYLIST]: 'ستايليست', [Mode.DESIGNER]: 'مصمم' },
    styles: {
      [FashionStyle.CASUAL]: 'كاجوال',
      [FashionStyle.STREETWEAR]: 'ستريت وير',
      [FashionStyle.FORMAL]: 'رسمي',
      [FashionStyle.LUXURY]: 'فخم',
      [FashionStyle.AVANT_GARDE]: 'مبتكر'
    },
    buttons: { camera: 'كاميرا', upload: 'رفع صورة', analyze: 'تحليل التنسيق', create: 'ابتكار تصميم', refineBtn: 'تعديل التصميم', download: 'تحميل الصورة' },
    placeholders: { inputTitle: 'ابدأ رحلة الأناقة', inputDesc: 'صور أي حاجة بتلهمك واحنا هنحولها لموضة.', refineHint: 'قولي إيه اللي مش عاجبك؟ (مثلاً: غير اللون، خليه أطول...)' },
    status: { vibe: 'بنشوف الـ Vibe بتاع الصورة...', masterpiece: 'بنرسم لك طقم جديد...' }
  }
};
