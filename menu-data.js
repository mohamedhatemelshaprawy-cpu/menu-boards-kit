/* ==========================================================================
   menu-data.js — محتوى المنيو (كل النصوص والأسعار هنا فقط)
   لتغيير المنيو: عدّل هذا الملف ولا تلمس باقي الملفات.
   ========================================================================== */

window.MENU_DATA = {
  /* ---------------------------------------------------------------- قالب 1 */
  noir: {
    brand: {
      ar: "قهوة النخبة",
      en: "Elite Coffee",
      taglineAr: "تحميص خاص · حلويات طازجة",
      taglineEn: "Single origin roasts · fresh bakes",
      footerAr: "الأسعار بالريال السعودي · شامل ضريبة القيمة المضافة",
      footerEn: "Prices in SAR · VAT included"
    },
    categories: [
      {
        titleAr: "القهوة الساخنة",
        titleEn: "Hot Coffee",
        items: [
          { ar: "إسبريسو", en: "Espresso", descAr: "شوت مزدوج من تحميصة الإسبريسو", descEn: "Double shot, house espresso roast", price: "12" },
          { ar: "قهوة سعودية", en: "Saudi Coffee", descAr: "بالهيل والزعفران، تُقدَّم مع التمر", descEn: "Cardamom & saffron, served with dates", price: "15" },
          { ar: "لاتيه", en: "Latte", descAr: "إسبريسو مع حليب مبخّر حريري", descEn: "Espresso with silky steamed milk", price: "18" },
          { ar: "كابتشينو", en: "Cappuccino", descAr: "رغوة حليب كثيفة", descEn: "Thick milk foam, cocoa dust", price: "18" },
          { ar: "فلات وايت", en: "Flat White", descAr: "قهوة أوضح مع حليب قليل", descEn: "More coffee, less milk", price: "20" }
        ]
      },
      {
        titleAr: "المشروبات الباردة",
        titleEn: "Cold Drinks",
        items: [
          { ar: "آيس لاتيه", en: "Iced Latte", descAr: "مثلج مع حليب بارد", descEn: "Over ice with cold milk", price: "20" },
          { ar: "كولد برو", en: "Cold Brew", descAr: "تنقيط بارد 18 ساعة", descEn: "18-hour slow drip", price: "22" },
          { ar: "موهيتو", en: "Mojito", descAr: "ليمون ونعناع طازج", descEn: "Fresh lime & mint", price: "18" },
          { ar: "ليمون بالنعناع", en: "Lemon Mint", descAr: "عصير طازج", descEn: "Freshly squeezed", price: "16" }
        ]
      },
      {
        titleAr: "الحلويات",
        titleEn: "Desserts",
        items: [
          { ar: "تشيز كيك", en: "Cheesecake", descAr: "بصوص التوت الطازج", descEn: "With fresh berry coulis", price: "24" },
          { ar: "براوني", en: "Brownie", descAr: "شوكولاتة داكنة ساخنة", descEn: "Warm dark chocolate", price: "22" },
          { ar: "كرواسون", en: "Croissant", descAr: "زبدة فرنسية", descEn: "French butter", price: "14" },
          { ar: "كوكيز", en: "Cookies", descAr: "شوكولاتة وملح البحر", descEn: "Chocolate & sea salt", price: "12" }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------- قالب 2 */
  sage: {
    brand: {
      ar: "عصائر الحقل",
      en: "Field Juices",
      taglineAr: "عصائر طازجة · سموذي · وجبات خفيفة",
      taglineEn: "Fresh juices · smoothies · light bites",
      footerAr: "الأسعار بالريال السعودي · شامل ضريبة القيمة المضافة",
      footerEn: "Prices in SAR · VAT included"
    },
    categories: [
      {
        titleAr: "عصائر طازجة",
        titleEn: "Fresh Juices",
        items: [
          { ar: "برتقال", en: "Orange", descAr: "معصور عند الطلب", descEn: "Squeezed to order", price: "14" },
          { ar: "مانجو", en: "Mango", descAr: "مانجو هندي طازج", descEn: "Fresh Indian mango", price: "18" },
          { ar: "رمان", en: "Pomegranate", descAr: "بدون سكر مضاف", descEn: "No added sugar", price: "20" },
          { ar: "ليمون نعناع", en: "Lemon Mint", descAr: "منعش ومثلج", descEn: "Iced & refreshing", price: "15" }
        ]
      },
      {
        titleAr: "سموذي",
        titleEn: "Smoothies",
        items: [
          { ar: "جرين سموذي", en: "Green Smoothie", descAr: "سبانخ، تفاح، زنجبيل", descEn: "Spinach, apple, ginger", price: "22" },
          { ar: "بيري سموذي", en: "Berry Smoothie", descAr: "توت مشكل وزبادي", descEn: "Mixed berries & yoghurt", price: "24" },
          { ar: "تمر وحليب", en: "Date & Milk", descAr: "تمر سكري وحليب بارد", descEn: "Sukkari dates, cold milk", price: "20" }
        ]
      },
      {
        titleAr: "وجبات خفيفة",
        titleEn: "Light Bites",
        items: [
          { ar: "أفوكادو توست", en: "Avocado Toast", descAr: "خبز حبة كاملة، بيض مسلوق", descEn: "Wholegrain, poached egg", price: "26" },
          { ar: "حلومي مشوي", en: "Grilled Halloumi", descAr: "مع زعتر وطماطم", descEn: "Zaatar & tomato", price: "24" },
          { ar: "سلطة كينوا", en: "Quinoa Salad", descAr: "خضار موسمية وصوص ليمون", descEn: "Seasonal veg, lemon dressing", price: "28" }
        ]
      }
    ]
  }
};
