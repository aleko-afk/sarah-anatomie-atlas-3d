
/**
 * Anatomisches Wörterbuch für Sarahs Anatomie-Lernapp.
 * Deutsche und lateinische Bezeichnungen.
 */

export interface AnatomyTerm {
  de: string;
  la: string;
  aliases?: string[];
}

export const TERMS_DE: Record<string, AnatomyTerm> = {
  // Organe
  "heart": { de: "Herz", la: "Cor" },
  "brain": { de: "Gehirn", la: "Encephalon" },
  "spinal cord": { de: "Rückenmark", la: "Medulla spinalis" },
  "liver": { de: "Leber", la: "Hepar" },
  "stomach": { de: "Magen", la: "Gaster" },
  "spleen": { de: "Milz", la: "Splen" },
  "pancreas": { de: "Bauchspeicheldrüse", la: "Pancreas" },
  "kidney": { de: "Niere", la: "Ren" },
  "lungs": { de: "Lunge", la: "Pulmo" },
  "urinary bladder": { de: "Harnblase", la: "Vesica urinaria" },
  "trachea": { de: "Luftröhre", la: "Trachea" },
  "esophagus": { de: "Speiseröhre", la: "Oesophagus" },
  "diaphragm": { de: "Zwerchfell", la: "Diaphragma" },
  "thyroid gland": { de: "Schilddrüse", la: "Glandula thyroidea" },
  "thymus": { de: "Thymusdrüse", la: "Thymus" },
  "lymph node": { de: "Lymphknoten", la: "Nodus lymphoideus" },
  "skin": { de: "Haut", la: "Cutis" },

  // Weibliche Anatomie
  "uterus": { de: "Gebärmutter", la: "Uterus" },
  "ovary": { de: "Eierstock", la: "Ovarium" },
  "fallopian tube": { de: "Eileiter", la: "Tuba uterina" },
  "vagina": { de: "Scheide", la: "Vagina" },
  "cervix": { de: "Gebärmutterhals", la: "Cervix uteri" },
  "mammary gland": { de: "Milchdrüse", la: "Glandula mammaria" },
  "placenta": { de: "Plazenta", la: "Placenta" },
  "umbilical cord": { de: "Nabelschnur", la: "Funiculus umbilicalis" },

  // Skelett und Knochen
  "skeleton": { de: "Skelett", la: "Systema skeletale" },
  "muscles": { de: "Muskulatur", la: "Systema musculare" },
  "rib": { de: "Rippe", la: "Costa" },
  "sternum": { de: "Brustbein", la: "Sternum" },
  "clavicle": { de: "Schlüsselbein", la: "Clavicula" },
  "scapula": { de: "Schulterblatt", la: "Scapula" },
  "humerus": { de: "Oberarmknochen", la: "Humerus" },
  "radius": { de: "Speiche", la: "Radius" },
  "ulna": { de: "Elle", la: "Ulna" },
  "vertebra": { de: "Wirbel", la: "Vertebra" },
  "vertebral column": { de: "Wirbelsäule", la: "Columna vertebralis" },
  "sacrum": { de: "Kreuzbein", la: "Os sacrum" },
  "coccyx": { de: "Steißbein", la: "Os coccygis" },
  "pelvis": { de: "Becken", la: "Pelvis" },
  "ilium": { de: "Darmbein", la: "Os ilium" },
  "ischium": { de: "Sitzbein", la: "Os ischii" },
  "pubis": { de: "Schambein", la: "Os pubis" },
  "femur": { de: "Oberschenkelknochen", la: "Femur" },
  "patella": { de: "Kniescheibe", la: "Patella" },
  "tibia": { de: "Schienbein", la: "Tibia" },
  "fibula": { de: "Wadenbein", la: "Fibula" },
  "calcaneus": { de: "Fersenbein", la: "Calcaneus" },
  "talus": { de: "Sprungbein", la: "Talus" },

  // Schädel
  "frontal bone": { de: "Stirnbein", la: "Os frontale" },
  "parietal bone": { de: "Scheitelbein", la: "Os parietale" },
  "temporal bone": { de: "Schläfenbein", la: "Os temporale" },
  "occipital bone": { de: "Hinterhauptbein", la: "Os occipitale" },
  "sphenoid bone": { de: "Keilbein", la: "Os sphenoidale" },
  "ethmoid": { de: "Siebbein", la: "Os ethmoidale" },
  "maxilla": { de: "Oberkiefer", la: "Maxilla" },
  "mandible": { de: "Unterkiefer", la: "Mandibula" },
  "zygomatic bone": { de: "Jochbein", la: "Os zygomaticum" },
  "nasal bone": { de: "Nasenbein", la: "Os nasale" },
  "hyoid bone": { de: "Zungenbein", la: "Os hyoideum" },

  // Muskeln
  "gluteus maximus": { de: "Großer Gesäßmuskel", la: "Musculus gluteus maximus" },
  "gluteus medius": { de: "Mittlerer Gesäßmuskel", la: "Musculus gluteus medius" },
  "gluteus minimus": { de: "Kleiner Gesäßmuskel", la: "Musculus gluteus minimus" },
  "rectus femoris": { de: "Gerader Oberschenkelmuskel", la: "Musculus rectus femoris" },
  "sartorius": { de: "Schneidermuskel", la: "Musculus sartorius" },
  "gastrocnemius medial": { de: "Innerer Zwillingswadenmuskel", la: "Musculus gastrocnemius, caput mediale" },
  "gastrocnemius lateral": { de: "Äußerer Zwillingswadenmuskel", la: "Musculus gastrocnemius, caput laterale" },
  "soleus": { de: "Schollenmuskel", la: "Musculus soleus" },
  "tibialis anterior": { de: "Vorderer Schienbeinmuskel", la: "Musculus tibialis anterior" },
  "biceps femoris long": { de: "Langer Kopf des zweiköpfigen Oberschenkelmuskels", la: "Musculus biceps femoris, caput longum" },
  "biceps femoris short": { de: "Kurzer Kopf des zweiköpfigen Oberschenkelmuskels", la: "Musculus biceps femoris, caput breve" },

  // Blutgefäße
  "aorta": { de: "Hauptschlagader", la: "Aorta" },
  "ascending aorta": { de: "Aufsteigende Hauptschlagader", la: "Aorta ascendens" },
  "descending aorta": { de: "Absteigende Hauptschlagader", la: "Aorta descendens" },
  "superior vena cava": { de: "Obere Hohlvene", la: "Vena cava superior" },
  "inferior vena cava": { de: "Untere Hohlvene", la: "Vena cava inferior" },
  "pulmonary trunk": { de: "Lungenstamm", la: "Truncus pulmonalis" },
  "hepatic portal vein": { de: "Pfortader", la: "Vena portae hepatis" },

  // Sinnesorgane und weitere Strukturen
  "eye": { de: "Auge", la: "Oculus" },
  "retina": { de: "Netzhaut", la: "Retina" },
  "cornea": { de: "Hornhaut", la: "Cornea" },
  "lens": { de: "Linse", la: "Lens crystallina" },
  "iris": { de: "Regenbogenhaut", la: "Iris" },
  "pupil": { de: "Pupille", la: "Pupilla" },
  "optic nerve": { de: "Sehnerv", la: "Nervus opticus" },
  "tongue": { de: "Zunge", la: "Lingua" },
  "larynx": { de: "Kehlkopf", la: "Larynx" },
  "bronchi": { de: "Bronchien", la: "Bronchi" },
  "small intestine": { de: "Dünndarm", la: "Intestinum tenue" },
  "large intestine": { de: "Dickdarm", la: "Intestinum crassum" },
  "duodenum": { de: "Zwölffingerdarm", la: "Duodenum" },
  "jejunum": { de: "Leerdarm", la: "Jejunum" },
  "ileum": { de: "Krummdarm", la: "Ileum" },
  "colon": { de: "Grimmdarm", la: "Colon" },
  "rectum": { de: "Mastdarm", la: "Rectum" },
  "gallbladder": { de: "Gallenblase", la: "Vesica biliaris" },
  "ureter": { de: "Harnleiter", la: "Ureter" }
};

/**
 * Sucht einen anatomischen Begriff.
 */
export function getGermanTerm(sourceName: string): AnatomyTerm | undefined {
  const key = sourceName.toLowerCase().trim();
  return TERMS_DE[key];
}

/**
 * Deutsche Bezeichnung.
 * Unbekannte Begriffe werden nicht englisch ausgegeben.
 */
export function getGermanName(sourceName: string): string {
  return getGermanTerm(sourceName)?.de ?? "Deutsche Bezeichnung folgt";
}

/**
 * Lateinische Bezeichnung.
 */
export function getLatinName(sourceName: string): string {
  return getGermanTerm(sourceName)?.la ?? "Lateinische Bezeichnung folgt";
}

/**
 * Deutsche und lateinische Suchbegriffe.
 */
export function getSearchNames(sourceName: string): string[] {
  const term = getGermanTerm(sourceName);

  if (!term) return [];

  return [
    term.de,
    term.la,
    ...(term.aliases ?? [])
  ].filter(Boolean);
}
