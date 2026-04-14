export interface Product {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  images: string[];
  specs: string[];
  fullDescription: string;
}

export const PRODUCT_CATEGORIES = [
  "Equipos Rational",
  "Detergentes",
  "Accesorios",
  "Refacciones"
];

export const PRODUCTS: Product[] = [
  {
    id: "icombi-pro-xs",
    title: "iCombi Pro XS",
    category: "Equipos Rational",
    description: "El estándar de oro en hornos combinados. Inteligencia artificial para resultados perfectos en espacios reducidos.",
    fullDescription: "Una obra maestra de ingeniería que redefine la eficiencia en la cocina profesional. El iCombi Pro XS no es solo un horno, es un asistente inteligente capaz de percibir, aprender y adaptarse a cada técnica culinaria con una precisión absoluta.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA9YVlViezYiVs1lnRfwMR3jxKYGO1Pe2dcB4CbjLOvIwv5psMTqTfcvuZewrlP6ESKa_r_kQ4MNVXMYAOi7xNy9brv22MB4UJHMzV8vJRjd52ybShol1DT0-t2yTWYaP-7o1dDT7h3Tv5jYI7fQCkTpK7wdjr40i6tUwCYK7Y76BKcHJqwKmR5IMNY417zBLtt-MFMm8suBVeaXikT_7fR85GD7lDDINDeoi9Vo8ouDEuaW-G-Zg2waAYE-EVPT8qeGxrftjwX",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA9YVlViezYiVs1lnRfwMR3jxKYGO1Pe2dcB4CbjLOvIwv5psMTqTfcvuZewrlP6ESKa_r_kQ4MNVXMYAOi7xNy9brv22MB4UJHMzV8vJRjd52ybShol1DT0-t2yTWYaP-7o1dDT7h3Tv5jYI7fQCkTpK7wdjr40i6tUwCYK7Y76BKcHJqwKmR5IMNY417zBLtt-MFMm8suBVeaXikT_7fR85GD7lDDINDeoi9Vo8ouDEuaW-G-Zg2waAYE-EVPT8qeGxrftjwX",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAcLKbOUn93vrxzNJaHR4Quml_7BJO1x5_NhABZEiO9xgXLJwOfSaLnTy8I9bZwIej-5XkjqF6nNJcd8imsZb5HWYPHUCMMC4fR_8sDtot_Y4UN7DK6899n6KADjAEwnydAMOKQFws5oCfY82upUYb4yL2_JRu6brvpN2Phq1XT6ejvsoXqF-a_KJ_55Yi0uUtwR13dH0giRUQdWr3Fjt5Bo3GLlBQYfJSgh-IyG74bw9UkT-v2NYBYOIO17xiuu1wRWtPhaf3e",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDHZtrpiHjfnZP4gVRU4Yq3AAYMMR0ttCyIu3afrUpvbYTAM8iGIpscBHZ-8KKS2mjnHn3oLwif61hAm5ogp61M96_aVxgNo_u4ZN3PD3UOHppMY_FPjP4bPIBmyFLEggsYtAG2TkLsRFB6BKHtGRQHgXrZhP6gt8g-vl7PjhplpubYeSf_vQljcl_xXDz3Lq5LdFCIRqaQj4eCZXDT4Gdj14u3FnOZXf1gq-ZO6Toir_gGDAVouMnea4lqzkGV2domAUj__0Lk",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBu8xmIVdiVWNURe0s_VZjF3fo3o3Nn99sB3fVCdMBNVroRHYai_fOehhzhHTKtx24zxm-2vGxMtvqnMnUg4Eh7z415jp59tIbYBrLQPiLdR7JvCQuDZzoVu8p0v15TuSrZBuJubLzaDYe2afEK19MMMrndkFSSekgHNqt3vUCEiwXRc4f461FCcOch7WjFMPO9A0RVK3HdbgntlRZwROjKjeYmEPo9y5BqZd8QM8SInhx3zaLJWnvLyj4VvARVIYHutoTxEBOY"
    ],
    specs: [
      "Capacidad: 6 × 2/3 GN",
      "Potencia: 5.7 kW",
      "Conexión: 3 NAC 400 V",
      "Dimensiones: 655 x 567 x 621 mm",
      "Inteligencia iDensityControl",
      "Sistema iCareSystem XS"
    ]
  },
  {
    id: "charola-granitemail",
    title: "Charola GranitEmail",
    category: "Accesorios",
    description: "Diseñada para una conductividad térmica óptima y durabilidad extrema en procesos de horneado intensivos.",
    fullDescription: "Accesorio de alto rendimiento para hornos combinados. Su recubrimiento especializado asegura una cocción uniforme y una limpieza sin esfuerzo.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAcLKbOUn93vrxzNJaHR4Quml_7BJO1x5_NhABZEiO9xgXLJwOfSaLnTy8I9bZwIej-5XkjqF6nNJcd8imsZb5HWYPHUCMMC4fR_8sDtot_Y4UN7DK6899n6KADjAEwnydAMOKQFws5oCfY82upUYb4yL2_JRu6brvpN2Phq1XT6ejvsoXqF-a_KJ_55Yi0uUtwR13dH0giRUQdWr3Fjt5Bo3GLlBQYfJSgh-IyG74bw9UkT-v2NYBYOIO17xiuu1wRWtPhaf3e",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAcLKbOUn93vrxzNJaHR4Quml_7BJO1x5_NhABZEiO9xgXLJwOfSaLnTy8I9bZwIej-5XkjqF6nNJcd8imsZb5HWYPHUCMMC4fR_8sDtot_Y4UN7DK6899n6KADjAEwnydAMOKQFws5oCfY82upUYb4yL2_JRu6brvpN2Phq1XT6ejvsoXqF-a_KJ_55Yi0uUtwR13dH0giRUQdWr3Fjt5Bo3GLlBQYfJSgh-IyG74bw9UkT-v2NYBYOIO17xiuu1wRWtPhaf3e",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDHZtrpiHjfnZP4gVRU4Yq3AAYMMR0ttCyIu3afrUpvbYTAM8iGIpscBHZ-8KKS2mjnHn3oLwif61hAm5ogp61M96_aVxgNo_u4ZN3PD3UOHppMY_FPjP4bPIBmyFLEggsYtAG2TkLsRFB6BKHtGRQHgXrZhP6gt8g-vl7PjhplpubYeSf_vQljcl_xXDz3Lq5LdFCIRqaQj4eCZXDT4Gdj14u3FnOZXf1gq-ZO6Toir_gGDAVouMnea4lqzkGV2domAUj__0Lk"
    ],
    specs: ["Material: Aluminio con GranitEmail", "Dimensiones: 2/3 GN", "Resistencia térmica: Hasta 300°C"]
  },
  {
    id: "active-green-cleaner",
    title: "Active Green Cleaner",
    category: "Detergentes",
    description: "Pastillas de limpieza altamente eficaces y libres de fosfatos. Protege su inversión y el medio ambiente.",
    fullDescription: "Fórmula ecológica diseñada específicamente para iCombi Pro. Máxima limpieza con el mínimo impacto ambiental.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuACfgHGWy3uXjbf-1w5GtdHJnKR3ZgJVAOZtjR5uPgvKztD2ahhosywjAZvW2bxSV7ajiCOUBqelFexGGHSLLyyI_1uOdlJVRqDhhprUF4S2SEIs4Ho6VgNTCU3Y43upfauJLrB6JKPgSOgEQJKMeuUC71Igu2F3Bg1E2tK4Ag5dqeBftZelIEcdwG_xkauKkBnfQoEFuyjmzaLzuyq6cLWinAarDE_Zop7ieV0hoJKDjn-Y5xFIfYbgWg9C7DqOEuspqIfYCGX",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuACfgHGWy3uXjbf-1w5GtdHJnKR3ZgJVAOZtjR5uPgvKztD2ahhosywjAZvW2bxSV7ajiCOUBqelFexGGHSLLyyI_1uOdlJVRqDhhprUF4S2SEIs4Ho6VgNTCU3Y43upfauJLrB6JKPgSOgEQJKMeuUC71Igu2F3Bg1E2tK4Ag5dqeBftZelIEcdwG_xkauKkBnfQoEFuyjmzaLzuyq6cLWinAarDE_Zop7ieV0hoJKDjn-Y5xFIfYbgWg9C7DqOEuspqIfYCGX",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBu8xmIVdiVWNURe0s_VZjF3fo3o3Nn99sB3fVCdMBNVroRHYai_fOehhzhHTKtx24zxm-2vGxMtvqnMnUg4Eh7z415jp59tIbYBrLQPiLdR7JvCQuDZzoVu8p0v15TuSrZBuJubLzaDYe2afEK19MMMrndkFSSekgHNqt3vUCEiwXRc4f461FCcOch7WjFMPO9A0RVK3HdbgntlRZwROjKjeYmEPo9y5BqZd8QM8SInhx3zaLJWnvLyj4VvARVIYHutoTxEBOY"
    ],
    specs: ["Libre de fosfatos", "Específico para Rational", "Contenido: 150 piezas"]
  },
  {
    id: "sonda-temperatura",
    title: "Sonda de Temperatura",
    category: "Refacciones",
    description: "Sensor de precisión de 6 puntos para una cocción exacta al núcleo. Refacción original garantizada.",
    fullDescription: "Sonda de reemplazo original. Garantiza que sus preparaciones alcancen siempre el punto óptimo de cocción.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDHZtrpiHjfnZP4gVRU4Yq3AAYMMR0ttCyIu3afrUpvbYTAM8iGIpscBHZ-8KKS2mjnHn3oLwif61hAm5ogp61M96_aVxgNo_u4ZN3PD3UOHppMY_FPjP4bPIBmyFLEggsYtAG2TkLsRFB6BKHtGRQHgXrZhP6gt8g-vl7PjhplpubYeSf_vQljcl_xXDz3Lq5LdFCIRqaQj4eCZXDT4Gdj14u3FnOZXf1gq-ZO6Toir_gGDAVouMnea4lqzkGV2domAUj__0Lk",
    images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuDHZtrpiHjfnZP4gVRU4Yq3AAYMMR0ttCyIu3afrUpvbYTAM8iGIpscBHZ-8KKS2mjnHn3oLwif61hAm5ogp61M96_aVxgNo_u4ZN3PD3UOHppMY_FPjP4bPIBmyFLEggsYtAG2TkLsRFB6BKHtGRQHgXrZhP6gt8g-vl7PjhplpubYeSf_vQljcl_xXDz3Lq5LdFCIRqaQj4eCZXDT4Gdj14u3FnOZXf1gq-ZO6Toir_gGDAVouMnea4lqzkGV2domAUj__0Lk"],
    specs: ["Puntos de medición: 6", "Compatibilidad: iCombi Pro", "Precisión: +/- 0.5°C"]
  },
  {
    id: "combi-duo-kit",
    title: "Combi-Duo Kit",
    category: "Accesorios",
    description: "Kit de apilado para maximizar su capacidad de producción utilizando la misma superficie de suelo.",
    fullDescription: "Solución de optimización de espacio. Permite montar dos hornos Rational uno sobre otro sin perder ergonomía.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBu8xmIVdiVWNURe0s_VZjF3fo3o3Nn99sB3fVCdMBNVroRHYai_fOehhzhHTKtx24zxm-2vGxMtvqnMnUg4Eh7z415jp59tIbYBrLQPiLdR7JvCQuDZzoVu8p0v15TuSrZBuJubLzaDYe2afEK19MMMrndkFSSekgHNqt3vUCEiwXRc4f461FCcOch7WjFMPO9A0RVK3HdbgntlRZwROjKjeYmEPo9y5BqZd8QM8SInhx3zaLJWnvLyj4VvARVIYHutoTxEBOY",
    images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuBu8xmIVdiVWNURe0s_VZjF3fo3o3Nn99sB3fVCdMBNVroRHYai_fOehhzhHTKtx24zxm-2vGxMtvqnMnUg4Eh7z415jp59tIbYBrLQPiLdR7JvCQuDZzoVu8p0v15TuSrZBuJubLzaDYe2afEK19MMMrndkFSSekgHNqt3vUCEiwXRc4f461FCcOch7WjFMPO9A0RVK3HdbgntlRZwROjKjeYmEPo9y5BqZd8QM8SInhx3zaLJWnvLyj4VvARVIYHutoTxEBOY"],
    specs: ["Configuración: Apilado vertical", "Material: Acero inoxidable", "Incluye: Kit de instalación"]
  },
  {
    id: "ivario-pro-2-s",
    title: "iVario Pro 2-S",
    category: "Equipos Rational",
    description: "Versatilidad sin límites: hierve, fríe y cocina a presión en un solo equipo inteligente de alto rendimiento.",
    fullDescription: "La revolución de la cocción por contacto. Reemplaza casi todos los equipos de cocina convencionales en un espacio mínimo.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCUckd9ZRn1QvCWOYBAnR2hTrEQYCEbt_hMBtbcuc_f7zwSikvJ1AWWz6qyeVhKeZuRQMK8wA9ksgdjYpWi3ScJtswV8oEbGO-k04WqHPa1C_QOP21falT3Qd3nzcBc-_E6y35vs2rVPc2y4rUP8fXqfAPlShdxubFUYCUa17iCBswviSrEd9Hv1w_9kTu_ZVIuDiBc5OM7QwgteodkkzwCr-DBpqweqwhnzYLtCPAPIggu2WxoOPC1DNDVbSY2YIuEzLVuzKZ",
    images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuCCUckd9ZRn1QvCWOYBAnR2hTrEQYCEbt_hMBtbcuc_f7zwSikvJ1AWWz6qyeVhKeZuRQMK8wA9ksgdjYpWi3ScJtswV8oEbGO-k04WqHPa1C_QOP21falT3Qd3nzcBc-_E6y35vs2rVPc2y4rUP8fXqfAPlShdxubFUYCUa17iCBswviSrEd9Hv1w_9kTu_ZVIuDiBc5OM7QwgteodkkzwCr-DBpqweqwhnzYLtCPAPIggu2WxoOPC1DNDVbSY2YIuEzLVuzKZ"],
    specs: ["Capacidad: 2 cubas de 25L", "Funciones: Hervir, freír, confitar", "Control: Pantalla táctil iVarioBoost"]
  }
];
