import type { TourStep } from './study';

export type FemaleStudyStep = TourStep & { arabicTitle: string; arabicNote: string };

export const femaleStudySteps: Partial<Record<string, Partial<Record<number, FemaleStudyStep>>>> = {
  'salivary-glands': {
    0: {concept:'Submandibular gland (right)', note:'The right submandibular gland lies near the angle of the mandible and contributes much of the saliva produced at rest.', arabicTitle:'الغدة تحت الفك السفلي اليمنى', arabicNote:'تقع قرب زاوية الفك السفلي وتساهم بجزء كبير من إفراز اللعاب في حالة الراحة.'},
    1: {concept:'Submandibular gland (left)', note:'Compare the left gland with its partner on the right.', arabicTitle:'الغدة تحت الفك السفلي اليسرى', arabicNote:'قارن موضع الغدة اليسرى بنظيرتها اليمنى.'},
    2: {concept:'Sublingual gland (right)', note:'The sublingual gland lies under the tongue in the floor of the mouth.', arabicTitle:'الغدة تحت اللسان اليمنى', arabicNote:'تقع الغدة تحت اللسان في أرضية الفم.'},
    3: {concept:'Sublingual gland (left)', note:'This gland usually drains through several small ducts into the floor of the mouth.', arabicTitle:'الغدة تحت اللسان اليسرى', arabicNote:'تفرز الغدة اللعاب عادةً عبر عدة قنوات صغيرة تفتح في أرضية الفم.'},
  },
  airway: {
    3: {concept:'Lungs (right)', note:'The right lung has three lobes: superior, middle, and inferior.', arabicTitle:'الرئة اليمنى', arabicNote:'تتألف من ثلاثة فصوص: علوي وأوسط وسفلي.'},
    4: {concept:'Left lungs (left)', note:'The left lung has two lobes. Compare its shape with the right lung and look for the space occupied by the heart.', arabicTitle:'الرئة اليسرى', arabicNote:'تتألف من فصين. قارن شكلها بالرئة اليمنى ولاحظ الحيز الذي يشغله القلب.'},
  },
  'digestive-tract': {
    0: {concept:'Duodenum', note:'The duodenum is the first part of the small intestine and receives stomach contents, bile, and pancreatic secretions.', arabicTitle:'الاثنا عشر', arabicNote:'أول أجزاء الأمعاء الدقيقة. يستقبل محتويات المعدة والصفراء وإفرازات البنكرياس.'},
    1: {concept:'Ileum', note:'The ileum is the last part of the small intestine. It empties into the cecum.', arabicTitle:'اللفائفي', arabicNote:'آخر أجزاء الأمعاء الدقيقة، ويصب في الأعور.'},
    4: {concept:'Colon', note:'The colon absorbs water and electrolytes and helps form stool.', arabicTitle:'القولون', arabicNote:'يمتص الماء والشوارد ويساهم في تكوين البراز.'},
  },
  'brain-landmarks': {
    0: {concept:'Brain hemisphere (right)', note:'The right cerebral hemisphere is one of the two halves of the cerebrum.', arabicTitle:'نصف الكرة المخية الأيمن', arabicNote:'نصف الكرة المخية الأيمن أحد نصفي المخ.'},
    1: {concept:'Corpus callosum (right)', note:'This model divides the corpus callosum into sides. The structure connects the two cerebral hemispheres.', arabicTitle:'الجسم الثفني، الجزء الأيمن', arabicNote:'يقسّم النموذج الجسم الثفني إلى جانبين. يربط هذا التركيب بين نصفي الكرة المخية.'},
    2: {concept:'Lateral hemisphere of cerebellum (right)', note:'This region is part of the cerebellum, which helps coordinate movement and balance.', arabicTitle:'الجزء الوحشي من نصف المخيخ الأيمن', arabicNote:'يساهم المخيخ في تنسيق الحركة والحفاظ على التوازن.'},
    3: {concept:'Basilar part of pons (right)', note:'The pons is part of the brainstem between the midbrain and medulla. This step shows part of its right side.', arabicTitle:'الجزء القاعدي الأيمن من الجسر', arabicNote:'الجسر جزء من جذع الدماغ يقع بين الدماغ المتوسط والنخاع المستطيل. تعرض الخطوة جزءًا من جانبه الأيمن.'},
  },
  'skeleton-overview': {
    0: {concept:'BORROWED:skull', note:'This view shows the skull and face fitted from the male reference. The skull protects the brain and supports the sensory organs.', arabicTitle:'الجمجمة والوجه، من نموذج الذكر', arabicNote:'يعرض هذا المشهد الجمجمة والوجه من نموذج الذكر بعد مواءمتهما. تحمي الجمجمة الدماغ وتدعم أعضاء الحس.'},
    2: {concept:'BORROWED:ribs', note:'These ribs and costal cartilages come from the male reference. They form part of the thoracic cage.', arabicTitle:'الأضلاع والغضاريف الضلعية، من نموذج الذكر', arabicNote:'هذه الأضلاع والغضاريف مأخوذة من نموذج الذكر. وهي جزء من القفص الصدري.'},
    3: {concept:'Pelvis', note:'The bony pelvis links the trunk and lower limbs. Each hip socket articulates with the head of a femur.', arabicTitle:'الحوض', arabicNote:'يصل الحوض العظمي الجذع بالطرفين السفليين. يتمفصل كل حُقّ مع رأس عظم الفخذ.'},
    4: {concept:'Femur (right)', note:'The right femur extends from the hip joint to the knee.', arabicTitle:'عظم الفخذ الأيمن', arabicNote:'يمتد عظم الفخذ الأيمن بين مفصلي الورك والركبة.'},
  },
};
