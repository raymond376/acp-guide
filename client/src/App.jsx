import React from 'react';
import { Activity, Moon, Shield, AlertTriangle, ChevronDown, ChevronUp, Heart, Brain, Dumbbell, Target, CheckCircle, Clock, Zap, Sun, BookOpen, TrendingUp, Users, Calendar, Dna, Info, Apple, Leaf } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const ColonIcon = () => (
  <svg viewBox="0 0 64 64" className="w-9 h-9 md:w-10 md:h-10">
    <path d="M18 10 C10 10, 6 18, 6 26 C6 34, 10 38, 16 38 C22 38, 26 34, 26 26 C26 18, 22 14, 28 14 C34 14, 38 18, 38 26 C38 34, 34 38, 40 38 C46 38, 50 34, 50 26 C50 18, 46 14, 52 14 C58 14, 58 22, 58 30 C58 42, 50 50, 40 50 L24 50 C18 50, 14 54, 14 58" fill="none" stroke="#F09898" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18 10 C10 10, 6 18, 6 26 C6 34, 10 38, 16 38 C22 38, 26 34, 26 26 C26 18, 22 14, 28 14 C34 14, 38 18, 38 26 C38 34, 34 38, 40 38 C46 38, 50 34, 50 26 C50 18, 46 14, 52 14 C58 14, 58 22, 58 30 C58 42, 50 50, 40 50 L24 50 C18 50, 14 54, 14 58" fill="none" stroke="#C85050" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const StomachIcon = () => (
  <svg viewBox="0 0 64 64" className="w-9 h-9 md:w-10 md:h-10">
    <path d="M26 6 C26 6, 26 16, 26 18 C26 20, 22 22, 16 26 C8 32, 6 40, 10 48 C14 56, 24 58, 32 56 C40 54, 48 48, 48 38 C48 30, 42 26, 36 26 C30 26, 28 30, 30 36 C32 42, 38 44, 44 40" fill="#F09898" stroke="#C85050" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M26 6 L26 18" fill="none" stroke="#C85050" strokeWidth="4" strokeLinecap="round" />
    <path d="M15 34 C18 32, 23 32, 26 34" fill="none" stroke="#D88080" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
    <path d="M14 40 C17 38, 23 38, 26 40" fill="none" stroke="#D88080" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
    <path d="M16 46 C19 44, 24 44, 28 46" fill="none" stroke="#D88080" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
  </svg>
);

const LiverIcon = () => (
  <svg viewBox="0 0 64 64" className="w-9 h-9 md:w-10 md:h-10" fill="none">
    <path d="M12 28 C12 18, 20 12, 32 12 C44 12, 56 16, 56 28 C56 40, 48 52, 36 52 C28 52, 24 48, 24 44 L24 38 C24 34, 20 32, 16 34 C12 36, 12 34, 12 28Z" fill="#D97706" opacity="0.2" stroke="#D97706" strokeWidth="3" strokeLinejoin="round" />
    <path d="M32 12 L32 32" stroke="#D97706" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
    <path d="M24 44 C20 44, 16 40, 14 36" stroke="#D97706" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
  </svg>
);

const PancreasIcon = () => (
  <svg viewBox="0 0 64 64" className="w-9 h-9 md:w-10 md:h-10" fill="none">
    <path d="M8 32 C8 28, 12 26, 16 28 C20 30, 22 28, 24 28 L44 28 C48 28, 52 24, 56 24" stroke="#059669" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M8 32 C8 36, 12 38, 16 36 C20 34, 22 36, 24 36 L44 36 C48 36, 52 32, 56 32" stroke="#059669" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="16" cy="32" r="6" fill="#059669" opacity="0.15" stroke="#059669" strokeWidth="2" />
    <circle cx="36" cy="32" r="2" fill="#059669" opacity="0.3" />
    <circle cx="44" cy="31" r="1.5" fill="#059669" opacity="0.3" />
  </svg>
);

const OvarianIcon = () => (
  <svg viewBox="0 0 64 64" className="w-9 h-9 md:w-10 md:h-10" fill="none">
    <ellipse cx="18" cy="24" rx="10" ry="12" fill="#DB2777" opacity="0.15" stroke="#DB2777" strokeWidth="3" />
    <ellipse cx="46" cy="24" rx="10" ry="12" fill="#DB2777" opacity="0.15" stroke="#DB2777" strokeWidth="3" />
    <path d="M24 36 C26 42, 30 46, 32 50" stroke="#DB2777" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M40 36 C38 42, 34 46, 32 50" stroke="#DB2777" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M32 50 L32 58" stroke="#DB2777" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const CervicalIcon = () => (
  <svg viewBox="0 0 64 64" className="w-9 h-9 md:w-10 md:h-10" fill="none">
    <path d="M22 10 C22 10, 18 18, 18 24 C18 32, 24 36, 32 36 C40 36, 46 32, 46 24 C46 18, 42 10, 42 10" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18 24 C18 32, 24 36, 32 36 C40 36, 46 32, 46 24" fill="#EA580C" opacity="0.1" />
    <path d="M28 36 L28 44 C28 46, 26 48, 26 52" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
    <path d="M36 36 L36 44 C36 46, 38 48, 38 52" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
    <circle cx="32" cy="48" r="5" fill="#EA580C" opacity="0.2" stroke="#EA580C" strokeWidth="2.5" />
  </svg>
);

const EndometrialIcon = () => (
  <svg viewBox="0 0 64 64" className="w-9 h-9 md:w-10 md:h-10" fill="none">
    <path d="M20 14 C16 14, 12 18, 14 24 C16 30, 24 32, 32 32 C40 32, 48 30, 50 24 C52 18, 48 14, 44 14" stroke="#9333EA" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14 24 C16 30, 24 32, 32 32 C40 32, 48 30, 50 24" fill="#9333EA" opacity="0.1" />
    <path d="M32 32 L32 56" stroke="#9333EA" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M26 52 L38 52" stroke="#9333EA" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M20 14 L14 8" stroke="#9333EA" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M44 14 L50 8" stroke="#9333EA" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="12" cy="6" r="4" fill="#9333EA" opacity="0.15" stroke="#9333EA" strokeWidth="2" />
    <circle cx="52" cy="6" r="4" fill="#9333EA" opacity="0.15" stroke="#9333EA" strokeWidth="2" />
  </svg>
);

const LungIcon = () => (
  <svg viewBox="0 0 64 64" className="w-9 h-9 md:w-10 md:h-10" fill="none">
    <path d="M32 6 L32 32" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
    <path d="M32 14 L26 20" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M32 14 L38 20" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M32 22 L24 28" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
    <path d="M32 22 L40 28" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
    <path d="M26 20 C18 24, 10 30, 10 42 C10 52, 18 56, 24 56 C28 56, 30 54, 32 50" fill="#DC2626" opacity="0.12" stroke="#DC2626" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M38 20 C46 24, 54 30, 54 42 C54 52, 46 56, 40 56 C36 56, 34 54, 32 50" fill="#DC2626" opacity="0.12" stroke="#DC2626" strokeWidth="2.5" strokeLinejoin="round" />
  </svg>
);

const BrainIcon = () => (
  <svg viewBox="0 0 64 64" className="w-9 h-9 md:w-10 md:h-10" fill="none">
    <path d="M32 56 L32 48" stroke="#0891B2" strokeWidth="3" strokeLinecap="round" />
    <path d="M20 14 C12 16, 8 24, 10 32 C12 40, 18 46, 24 48 L32 48 L40 48 C46 46, 52 40, 54 32 C56 24, 52 16, 44 14" fill="#0891B2" opacity="0.12" stroke="#0891B2" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M32 12 C28 10, 22 12, 20 14" stroke="#0891B2" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M32 12 C36 10, 42 12, 44 14" stroke="#0891B2" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M32 14 L32 48" stroke="#0891B2" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
    <path d="M18 26 C22 24, 28 26, 32 24" stroke="#0891B2" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
    <path d="M32 24 C36 26, 42 24, 46 26" stroke="#0891B2" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
    <path d="M16 34 C20 32, 26 34, 32 33" stroke="#0891B2" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
    <path d="M32 33 C38 34, 44 32, 48 34" stroke="#0891B2" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
  </svg>
);

const CUSTOM_ICONS = { colon: ColonIcon, stomach: StomachIcon, liver: LiverIcon, pancreas: PancreasIcon, ovarian: OvarianIcon, cervical: CervicalIcon, endometrial: EndometrialIcon, lung: LungIcon, brain: BrainIcon };

const CANCER_TYPES = [
  { id: 'colon', name: 'Colon', fullName: 'Colon Cancer', icon: 'colon', accent: '#2563EB' },
  { id: 'git', name: 'Stomach', fullName: 'Stomach Cancer', icon: 'stomach', accent: '#7C3AED' },
  { id: 'lung', name: 'Lung', fullName: 'Lung Cancer', icon: 'lung', accent: '#DC2626' },
  { id: 'liver', name: 'Liver', fullName: 'Liver Cancer', icon: 'liver', accent: '#D97706' },
  { id: 'pancreatic', name: 'Pancreatic', fullName: 'Pancreatic Cancer', icon: 'pancreas', accent: '#059669' },
  { id: 'ovarian', name: 'Ovarian', fullName: 'Ovarian Cancer', icon: 'ovarian', accent: '#DB2777' },
  { id: 'cervical', name: 'Cervical', fullName: 'Cervical Cancer', icon: 'cervical', accent: '#EA580C' },
  { id: 'endometrial', name: 'Endometrial', fullName: 'Endometrial Cancer', icon: 'endometrial', accent: '#9333EA' },
  { id: 'brain', name: 'Brain', fullName: 'Brain Cancer', icon: 'brain', accent: '#0891B2' },
];

const RISK_COLORS = {
  critical: { bg: 'bg-red-50', border: 'border-red-400', text: 'text-red-700', badge: 'bg-red-600' },
  high: { bg: 'bg-orange-50', border: 'border-orange-400', text: 'text-orange-700', badge: 'bg-orange-500' },
  moderate: { bg: 'bg-yellow-50', border: 'border-yellow-400', text: 'text-yellow-700', badge: 'bg-yellow-500' },
  low: { bg: 'bg-green-50', border: 'border-green-400', text: 'text-green-700', badge: 'bg-green-500' },
  none: { bg: 'bg-gray-50', border: 'border-gray-300', text: 'text-gray-600', badge: 'bg-gray-400' },
  protective: { bg: 'bg-emerald-50', border: 'border-emerald-400', text: 'text-emerald-700', badge: 'bg-emerald-500' }
};

const CANCER_DATA = {
  colon: {
    exercise: { risk: 'critical', reduction: '40-50%', evidence: 'Strongest evidence among all cancers', data: 'Both aerobic exercise and strength training show remarkable protective effects. Studies show 40-50% risk reduction with regular physical activity. Strength training twice weekly reduces cancer death risk by 31%. Exercise speeds up intestinal transit time, reducing contact with carcinogens.', mechanisms: ['Increased intestinal motility (faster waste movement)', 'Enhanced immune function (2-fold increase in macrophage activity)', 'Improved insulin sensitivity', 'Reduced inflammation in colon tissue', 'Better weight management'], recommendation: '150+ min moderate aerobic + strength training 2x/week' },
    epidemiology: { rank: '1st', newCases: '4,007', cumRisk: '3.9%', oneInX: '~1 in 26', lifetimeMale: '1 in 23', lifetimeFemale: '1 in 34', survival5yr: '~61%', ageOnset: '30+ (rising sharply after 50)', medianAge: '~68 (M), ~65-68 (F)', stageAtDx: 'Stage II-III (~50% at III-IV)', keyNotes: 'Most common cancer for men aged 40-69. Screening via FIT and colonoscopy recommended from age 50.', source: 'Singapore Cancer Registry 2022, GLOBOCAN 2022' },
    sleep: { risk: 'moderate', data: 'Both short sleep (<6 hrs) and long sleep (>9 hrs) are associated with increased colorectal cancer risk. Sleep disorders like sleep apnea increase risk by 76%, insomnia by 54%.', impact: 'Sleep apnea: +76% risk. Insomnia: +54% risk. Short sleep linked to colorectal polyps.', mechanisms: ['Sleep disorders disrupt immune surveillance', 'Poor sleep increases systemic inflammation', 'Reduced melatonin affects cell growth regulation', 'Disrupted circadian rhythms affect digestive processes'] },
    age: { risk: 'high', data: 'Risk increases after 50. Most cases in ages 60-72. Median: 70 (men), 72 (women). Rising 1-2% annually in under-55s since mid-1990s.', source: 'ACS (2024)' },
    gender: { risk: 'moderate', data: 'More common in men, especially rectal cancer. Women more likely to have right-sided colon cancer post-menopause. Early-onset CRC (<40) more common in females.' },
    family: { risk: 'high', data: 'First-degree relative with CRC increases risk significantly. Higher risk if diagnosed before 50 or multiple relatives affected. ~30% of cases under 50 have family history. Lynch syndrome and FAP are key hereditary syndromes.' },
    medical: { risk: 'high', data: 'Type 2 diabetes increases risk 2-3x. Inflammatory bowel disease (Crohn\'s, ulcerative colitis) also increases risk. No significant link for hypertension/cholesterol alone.' },
    lifestyle: { risk: 'high', data: 'High red/processed meat increases risk; fiber, fruits, vegetables are protective. Obesity (BMI>24) increases risk. Smoking and moderate-heavy alcohol consumption increase risk.' },
    sexual: { risk: 'none', data: 'No direct established link between sexual health/habits and colorectal cancer.' },
    infection: { risk: 'low', data: 'Some evidence links Fusobacterium nucleatum and certain gut bacteria to colorectal cancer development. Streptococcus bovis bacteremia associated with increased risk. However, infections are not a primary driver compared to other cancers.' },
    exerciseGuide: {
      why: 'Colon cancer has the strongest exercise-prevention link of any cancer. Exercise speeds intestinal transit, reducing carcinogen contact with the colon lining, and releases prostaglandins that directly inhibit colon cancer cell growth.',
      bestTypes: ['Brisk walking - most studied for colon cancer prevention', 'Running/jogging - strongest risk reduction per minute', 'Cycling - effective aerobic option with lower joint impact', 'Swimming - full-body activity with anti-inflammatory benefits'],
      strengthFocus: 'Strength training releases myokines from muscles that directly kill colon cancer cells. Aim for 2 sessions/week targeting core and lower body.',
      weeklyPlan: [
        { day: 'Mon', activity: 'Brisk walk 30 min + core exercises 15 min', type: 'Aerobic + Strength' },
        { day: 'Tue', activity: 'Cycling or swimming 40 min', type: 'Aerobic' },
        { day: 'Wed', activity: 'Strength training 30 min (full body)', type: 'Strength' },
        { day: 'Thu', activity: 'Jog or brisk walk 35 min', type: 'Aerobic' },
        { day: 'Fri', activity: 'Swimming or group fitness 40 min', type: 'Aerobic' },
        { day: 'Sat', activity: 'Strength training 30 min + stretching', type: 'Strength + Flexibility' },
        { day: 'Sun', activity: 'Light walk, gardening, active recovery', type: 'Light Activity' }
      ],
      keyFact: 'Exercise causes a 2-fold increase in immune cells patrolling the colon and speeds intestinal transit by up to 2x.'
    },
    sleepGuide: {
      why: 'Sleep disorders are strongly linked to colorectal cancer. Sleep apnea increases risk by 76% and insomnia by 54%. Melatonin produced during sleep regulates cell growth in the colon lining.',
      specificRisks: [
        { stat: '+76%', label: 'Sleep Apnea', desc: 'Intermittent oxygen deprivation promotes tumor growth in colon tissue' },
        { stat: '+54%', label: 'Insomnia', desc: 'Chronic insomnia disrupts immune surveillance and increases colon inflammation' }
      ],
      keyMechanisms: ['Melatonin regulates cell growth and death cycles in colon epithelium', 'Sleep maintains circadian rhythms that control digestive processes', 'Deep sleep enables immune patrols that clear precancerous polyps', 'Poor sleep increases systemic inflammation that damages colon tissue'],
      keyFact: 'Both short sleep (<6 hrs) and long sleep (>9 hrs) are associated with increased colorectal polyp formation.'
    },
    exerciseMechanisms: [
      { title: 'Speeds Intestinal Transit', desc: 'Exercise increases gut motility up to 2x, reducing time carcinogens contact colon lining. Prostaglandin F2Î± released during exercise directly inhibits colon cancer cell growth.', keyFact: '2x faster intestinal transit = less carcinogen exposure' },
      { title: 'Colon Immune Boost', desc: 'Physical activity causes a 2-fold increase in macrophages and NK cells patrolling the colon specifically, enhancing local immune surveillance against precancerous polyps.', keyFact: '2-fold increase in colon-patrolling immune cells' },
      { title: 'Anti-Cancer Myokines', desc: 'Muscles release myokines (oncostatin M, irisin) during exercise that directly inhibit colon cancer cell growth and trigger cancer cell death (apoptosis).', keyFact: 'Myokines from exercise directly kill colon cancer cells in studies' },
      { title: 'Insulin & Inflammation Control', desc: 'Exercise reduces insulin by 20-25% and inflammation markers by 20-30%. Colon cancer cells are highly dependent on insulin for growth, making this pathway critical.', keyFact: 'Colon cancer cells consume glucose at 200x normal rate - exercise cuts their fuel' }
    ],
    sleepMechanisms: [
      { title: 'Melatonin & Colon Cells', desc: 'Melatonin regulates cell growth/death cycles in colon epithelium, preventing uncontrolled proliferation. It also acts as an antioxidant protecting colon DNA from damage.', keyFact: 'Melatonin directly regulates colon cell growth cycles' },
      { title: 'Circadian Digestive Rhythms', desc: 'The gut has its own circadian clock controlling digestion, absorption, and cell renewal. Sleep disruption throws off these rhythms, impairing normal colon cell turnover.', keyFact: 'The gut clock controls when colon cells divide and die' },
      { title: 'Overnight Immune Patrols', desc: 'During sleep, immune cells actively survey the colon for precancerous polyps and abnormal cells. Poor sleep reduces this overnight surveillance by up to 70%.', keyFact: 'One night of poor sleep reduces NK cell activity by 70%' }
    ],
    dietGuide: {
      overview: 'Colorectal cancer has the strongest dietary evidence of any cancer type. Approximately 43% of cases are estimated to be preventable through diet, physical activity, and healthy weight.',
      protective: [
        { factor: 'Wholegrains', evidence: 'Convincing', detail: '~90g/day reduces risk by 17%. Fibre from wholegrains promotes healthy gut microbiota and produces short-chain fatty acids (e.g., butyrate) that protect the colon lining.' },
        { factor: 'Dietary fibre', evidence: 'Convincing', detail: 'A 10g/day increase reduces risk by 10-12%. Fibre increases stool bulk, reduces transit time, and dilutes potential carcinogens in the bowel.' },
        { factor: 'Dairy products & calcium', evidence: 'Probable', detail: 'Milk consumption is associated with decreased risk. Calcium may bind bile acids and free fatty acids, reducing their proliferative effects on colon cells.' },
        { factor: 'Non-starchy vegetables', evidence: 'Limited-Suggestive', detail: 'Risk increases at intakes below 100g/day. Vegetables provide antioxidants, phytochemicals, and fibre.' },
        { factor: 'Fish (Omega-3)', evidence: 'Limited-Suggestive', detail: 'Omega-3 fatty acids may have anti-inflammatory effects that protect the colon lining.' },
        { factor: 'Coffee', evidence: 'Limited-Suggestive', detail: 'Emerging evidence suggests a protective association, particularly for colon cancer.' }
      ],
      risks: [
        { factor: 'Processed meat', evidence: 'Convincing', detail: 'IARC Group 1 carcinogen. N-nitroso compounds, haem iron, and polycyclic aromatic hydrocarbons from processing contribute to DNA damage.' },
        { factor: 'Red meat (>500g cooked/week)', evidence: 'Convincing', detail: 'Haem iron promotes endogenous formation of N-nitroso compounds that damage colon DNA.' },
        { factor: 'Alcohol (>=2 drinks/day)', evidence: 'Convincing', detail: 'Acetaldehyde, a metabolite of alcohol, is mutagenic and disrupts DNA repair. 7% increase per 10g/day of ethanol.' },
        { factor: 'Obesity/body fatness', evidence: 'Convincing', detail: 'Chronic low-grade inflammation, insulin resistance, and elevated growth factor signalling promote tumour development.' },
        { factor: 'High glycaemic load diets', evidence: 'Limited-Suggestive', detail: 'May promote insulin resistance and chronic hyperinsulinaemia, creating a tumour-friendly environment.' }
      ],
      keyMechanisms: [
        'Butyrate from fibre fermentation directly nourishes and protects colon cells, inhibiting cancer cell growth',
        'Haem iron from red meat catalyses formation of N-nitroso compounds - potent colon carcinogens',
        'Calcium binds bile acids in the colon, preventing them from damaging the colon lining',
        'Acetaldehyde from alcohol directly damages DNA and impairs DNA repair mechanisms in colon cells'
      ],
      sources: 'WCRF/AICR Third Expert Report (2018); CUP Colorectal Cancer Report 2017; Bradbury KE et al., Nat Commun 2025'
    }
  },
  git: {
    exercise: { risk: 'moderate', reduction: '20-30%', evidence: 'Moderate evidence', data: 'Regular physical activity reduces gastric cancer risk by 20-30%. Exercise helps reduce H. pylori-related inflammation and obesity, both major risk factors. Physical activity also reduces acid reflux risk.', mechanisms: ['Reduces obesity (major risk factor)', 'Lowers chronic inflammation', 'Improves digestive motility', 'Helps manage acid reflux'], recommendation: '150-300 min moderate aerobic exercise weekly' },
    epidemiology: { rank: '7th', newCases: '955', cumRisk: '0.87%', oneInX: '~1 in 115', lifetimeMale: '~1 in 50', lifetimeFemale: 'Lower in females', survival5yr: '~40%', ageOnset: '50-70 (Chinese males >50 at higher risk)', medianAge: '~65-70', stageAtDx: 'Stage III-IV (>60%)', keyNotes: 'Two-thirds diagnosed at advanced stage. H. pylori infection and salted/preserved food are key risk factors. GASTROClear blood test available for early detection.', source: 'Singapore Cancer Registry 2022, GLOBOCAN 2022' },
    sleep: { risk: 'moderate', data: 'Poor sleep increases GERD and acid reflux, which are risk factors for esophageal cancer. Night shift work disrupts melatonin production. Sleep deprivation increases gastric inflammation.', impact: 'Night shift workers have elevated risk. Poor sleep worsens acid reflux and GERD.', mechanisms: ['Increased GERD from sleep disruption', 'Reduced melatonin in gastric lining', 'Elevated gastric inflammation', 'Disrupted tissue repair'] },
    age: { risk: 'high', data: 'Gastric cancer median age 68; 59.6% in those >65. Esophageal cancer risk increases sharply after 50. Only 1.8% occur under age 34.' },
    gender: { risk: 'high', data: 'Gastric cancer 2x more common in men. Esophageal cancer 3-4x more common in men. Barrett\'s esophagus more prevalent in males.' },
    family: { risk: 'moderate', data: 'Positive family history increases risk 1.5-3x. Hereditary diffuse gastric cancer (CDH1 mutation) significant. E-cadherin mutations in some families.' },
    medical: { risk: 'high', data: 'H. pylori is the major cause of gastric cancer. GERD/Barrett\'s esophagus increases esophageal cancer risk. Diabetes increases gastric cancer risk.' },
    lifestyle: { risk: 'critical', data: 'Smoking is the most significant modifiable risk factor for esophageal cancer. Alcohol, especially combined with smoking, dramatically increases risk. High-salt preserved foods and smoked meats increase gastric risk.' },
    sexual: { risk: 'none', data: 'No direct established link.' },
    infection: { risk: 'critical', data: 'H. pylori is the single most important cause of gastric cancer, responsible for ~75% of cases worldwide. It causes chronic inflammation, atrophic gastritis, and intestinal metaplasia that progress to cancer over decades. Epstein-Barr virus (EBV) is associated with ~10% of gastric cancers. WHO classifies H. pylori as a Group 1 carcinogen.' },
    exerciseGuide: {
      why: 'Exercise reduces stomach cancer risk by 20-30% primarily by lowering H. pylori-related inflammation, managing obesity, and improving digestive motility. Physical activity also helps reduce acid reflux, a risk factor for esophageal cancer.',
      bestTypes: ['Brisk walking - gentle on the stomach, reduces reflux', 'Swimming - low-impact, reduces abdominal pressure', 'Cycling - effective aerobic without aggravating reflux', 'Yoga - reduces stress-related gastric inflammation'],
      strengthFocus: 'Focus on exercises that strengthen the core without increasing intra-abdominal pressure. Avoid heavy overhead lifts immediately after eating.',
      weeklyPlan: [
        { day: 'Mon', activity: 'Brisk walk 30 min + light core work 15 min', type: 'Aerobic + Strength' },
        { day: 'Tue', activity: 'Swimming or water aerobics 35 min', type: 'Aerobic' },
        { day: 'Wed', activity: 'Moderate strength training 25 min', type: 'Strength' },
        { day: 'Thu', activity: 'Cycling 30 min + yoga 15 min', type: 'Aerobic + Mind-Body' },
        { day: 'Fri', activity: 'Brisk walk 35 min', type: 'Aerobic' },
        { day: 'Sat', activity: 'Strength training 25 min + stretching', type: 'Strength + Flexibility' },
        { day: 'Sun', activity: 'Gentle yoga or gardening', type: 'Light Activity' }
      ],
      keyFact: 'Exercise reduces H. pylori-related gastric inflammation and lowers the risk of progression from gastritis to cancer.'
    },
    sleepGuide: {
      why: 'Poor sleep directly worsens GERD and acid reflux - major risk factors for esophageal and gastric cancer. Night shift work disrupts melatonin production, which has protective effects on the gastric lining.',
      specificRisks: [
        { stat: 'Elevated', label: 'Night Shift Workers', desc: 'Disrupted melatonin production reduces protection of gastric lining' },
        { stat: 'Worsened', label: 'GERD/Reflux', desc: 'Sleep deprivation increases acid production and relaxes the esophageal sphincter' }
      ],
      keyMechanisms: ['Melatonin protects the gastric lining from acid damage', 'Sleep deprivation increases gastric acid secretion', 'Poor sleep worsens GERD, accelerating Barrett\'s esophagus progression', 'Circadian disruption impairs gastric tissue repair overnight'],
      keyFact: 'Elevating the head of your bed 6-8 inches can reduce nighttime acid reflux, lowering esophageal cancer risk.'
    },
    exerciseMechanisms: [
      { title: 'Reduces H. pylori Inflammation', desc: 'Exercise lowers chronic inflammation caused by H. pylori infection, the primary cause of gastric cancer. Regular activity reduces inflammatory markers in gastric tissue.', keyFact: 'Exercise reduces H. pylori-related gastric inflammation significantly' },
      { title: 'Manages Acid Reflux', desc: 'Moderate exercise improves esophageal motility and reduces GERD symptoms. This is important since chronic acid reflux leads to Barrett\'s esophagus, a precursor to esophageal cancer.', keyFact: 'Regular moderate exercise reduces GERD episodes' },
      { title: 'Obesity Reduction', desc: 'Abdominal obesity increases intra-abdominal pressure and worsens reflux. Exercise reduces visceral fat, directly lowering both gastric and esophageal cancer risk.', keyFact: 'Visceral fat reduction directly lowers gastric cancer risk' },
      { title: 'Improved Digestive Motility', desc: 'Exercise enhances gastric emptying and overall digestive motility, reducing the time stomach contents contact the gastric and esophageal lining.', keyFact: 'Better gastric motility means less prolonged acid exposure' }
    ],
    sleepMechanisms: [
      { title: 'Melatonin Protects Gastric Lining', desc: 'Melatonin produced during sleep acts as a protective barrier for the stomach lining, reducing acid-related damage and inhibiting H. pylori-driven inflammation.', keyFact: 'Melatonin is a natural gastroprotective agent' },
      { title: 'Reduces Nighttime Acid', desc: 'Proper sleep timing and position regulate gastric acid secretion. Sleep deprivation increases acid production, worsening GERD and Barrett\'s esophagus progression.', keyFact: 'Sleep deprivation increases gastric acid secretion' },
      { title: 'Gastric Tissue Repair', desc: 'Deep sleep enables tissue repair in the stomach and esophageal lining. Chronic sleep loss impairs this repair, allowing H. pylori damage to accumulate.', keyFact: 'Overnight tissue repair is critical for damaged gastric lining' }
    ],
    dietGuide: {
      overview: 'H. pylori infection is the primary cause of non-cardia stomach cancer. Dietary factors - particularly salt and salt-preserved foods - are well-established risk modifiers. The global decline in stomach cancer is partly attributed to refrigeration replacing salt preservation.',
      protective: [
        { factor: 'Fruits (especially citrus)', evidence: 'Probable', detail: 'Vitamin C acts as an antioxidant in the stomach and may inhibit formation of N-nitroso compounds. Citrus fruits are particularly noted.' },
        { factor: 'Non-starchy vegetables', evidence: 'Limited-Suggestive', detail: 'Allium vegetables (garlic, onions) may be particularly protective against stomach cancer through anti-H. pylori and antioxidant effects.' },
        { factor: 'Mediterranean diet', evidence: 'Limited-Suggestive', detail: 'Adherence to Mediterranean dietary patterns may reduce stomach cancer risk through combined anti-inflammatory effects.' }
      ],
      risks: [
        { factor: 'Salt-preserved foods', evidence: 'Probable', detail: 'Salted/dried fish, pickled vegetables, and salt-preserved foods damage the gastric mucosa, promote H. pylori colonisation, and enhance dietary carcinogens. Strong evidence in East Asian populations.' },
        { factor: 'High salt intake', evidence: 'Probable', detail: '9% increased risk in those with strong preference for salty food. Salt damages the protective gastric lining. WHO recommends <5g salt/day.' },
        { factor: 'Processed meat', evidence: 'Limited-Suggestive', detail: 'N-nitroso compounds formed during processing are carcinogenic, especially in the acidic stomach environment.' },
        { factor: 'Alcohol (>=3 drinks/day)', evidence: 'Limited-Suggestive', detail: 'Heavy alcohol consumption irritates and damages the gastric mucosa, promoting chronic inflammation.' },
        { factor: 'Obesity (cardia cancer)', evidence: 'Probable', detail: 'Gastro-oesophageal reflux associated with obesity contributes to cancer at the gastric cardia (top of stomach).' }
      ],
      keyMechanisms: [
        'Salt directly damages the protective mucous lining of the stomach, exposing cells to carcinogens',
        'H. pylori colonisation is enhanced by high-salt conditions - salt creates a favourable environment for the bacterium',
        'Vitamin C from citrus fruits blocks formation of N-nitroso compounds (potent stomach carcinogens) in the acidic stomach',
        'Allium compounds from garlic and onions have direct antibacterial effects against H. pylori'
      ],
      sources: 'WCRF/AICR Third Expert Report (2018); CUP Stomach Cancer Report 2016; Tsugane S, Cancer Sci 2005'
    }
  },
  lung: {
    exercise: { risk: 'moderate', reduction: '20-30%', evidence: 'Moderate evidence', data: 'Exercise shows 20-30% risk reduction. While smoking is dominant, exercise provides additional protection through enhanced immune function and reduced inflammation.', mechanisms: ['Enhanced NK cell activity', 'Improved respiratory function', 'Reduced systemic inflammation', 'Better immune surveillance', 'Antioxidant defense boost'], recommendation: '150-300 min moderate aerobic exercise weekly' },
    epidemiology: { rank: '3rd', newCases: '2,940', cumRisk: '2.8%', oneInX: '~1 in 36', lifetimeMale: '1 in 30', lifetimeFemale: '1 in 53', survival5yr: '21.9% (M), 37.8% (F)', ageOnset: '50+ (peak 60-80)', medianAge: '~68-70', stageAtDx: 'Stage IV (~60%; 70.5% late-stage in female non-smokers)', keyNotes: 'Leading cause of cancer death in men. 60-80% of female lung cancers in Singapore occur in never-smokers. LDCT screening being considered.', source: 'Singapore Cancer Registry 2022, GLOBOCAN 2022' },
    sleep: { risk: 'high', data: 'Healthy sleep patterns show remarkable 78% reduction in lung cancer risk - the strongest protective effect among all cancers. Short sleep (<6 hrs) particularly increases risk.', impact: 'Healthy sleep: 78% LOWER risk. Night shift work increases risk through circadian disruption.', mechanisms: ['Melatonin has powerful anti-cancer effects on lung tissue', 'Enhanced immune surveillance during sleep', 'DNA repair in respiratory cells', 'Reduced oxidative stress'] },
    age: { risk: 'high', data: 'Highest rates in people 70+. Most diagnosed between late 60s and 80s.' },
    gender: { risk: 'moderate', data: 'Historically more common in men. Women may be more susceptible to tobacco carcinogens.' },
    family: { risk: 'moderate', data: 'Family history increases risk. Genetic factors play role but most cases are sporadic.' },
    medical: { risk: 'low', data: 'COPD increases risk. No strong direct link with diabetes, hypertension, or cholesterol specifically.' },
    lifestyle: { risk: 'critical', data: 'Smoking causes ~85% of cases. Secondhand smoke, radon, asbestos, air pollution all increase risk. Diet rich in fruits/vegetables may offer modest protection.' },
    sexual: { risk: 'none', data: 'No direct link.' },
    infection: { risk: 'low', data: 'Limited role. HIV infection modestly increases lung cancer risk. Some studies suggest HPV may be found in a small percentage of lung tumors, but the association is not well-established. Tuberculosis-related scarring may increase risk in affected areas of the lung.' },
    exerciseGuide: {
      why: 'While smoking is the dominant risk factor, exercise provides an additional 20-30% risk reduction through enhanced NK cell activity, improved respiratory function, and reduced systemic inflammation - even in smokers and former smokers.',
      bestTypes: ['Brisk walking - accessible, improves lung capacity gradually', 'Swimming - excellent for respiratory endurance', 'Cycling - builds cardiovascular and pulmonary fitness', 'Hiking - combines cardio with fresh air and deeper breathing'],
      strengthFocus: 'Respiratory muscle training combined with strength training improves oxygen uptake and enhances immune surveillance of lung tissue.',
      weeklyPlan: [
        { day: 'Mon', activity: 'Brisk walk 30 min + breathing exercises 10 min', type: 'Aerobic + Respiratory' },
        { day: 'Tue', activity: 'Swimming 35 min', type: 'Aerobic' },
        { day: 'Wed', activity: 'Strength training 30 min + deep breathing', type: 'Strength' },
        { day: 'Thu', activity: 'Cycling 35 min', type: 'Aerobic' },
        { day: 'Fri', activity: 'Brisk walk or hiking 40 min', type: 'Aerobic' },
        { day: 'Sat', activity: 'Strength training 25 min + yoga 20 min', type: 'Strength + Mind-Body' },
        { day: 'Sun', activity: 'Light outdoor walk, stretching', type: 'Light Activity' }
      ],
      keyFact: 'Exercise enhances NK cell activity 3-5x during activity, directly improving immune surveillance of lung tissue.'
    },
    sleepGuide: {
      why: 'Healthy sleep patterns show the most dramatic cancer risk reduction of any cancer type - 78% lower lung cancer risk. Melatonin has particularly powerful anti-cancer effects on lung tissue.',
      specificRisks: [
        { stat: '-78%', label: 'Healthy Sleep Pattern', desc: 'The strongest sleep-cancer protection found for any cancer type' },
        { stat: 'Elevated', label: 'Night Shift Work', desc: 'Circadian disruption reduces melatonin\'s powerful protective effect on lungs' }
      ],
      keyMechanisms: ['Melatonin has the strongest anti-cancer effect on lung tissue of any organ', 'Deep sleep enables DNA repair in respiratory epithelial cells', 'Sleep maintains NK cell activity critical for lung immune defense', 'Circadian disruption increases oxidative stress in lung tissue'],
      keyFact: 'Lung cancer shows the strongest sleep-protection link of any cancer - healthy sleep reduces risk by 78%.'
    },
    exerciseMechanisms: [
      { title: 'NK Cell Surge in Lungs', desc: 'Exercise increases NK cell activity 3-5x, with these cells specifically trafficking to lung tissue. NK cells are the primary defense against early lung cancer cells.', keyFact: 'NK cells surge 3-5x during exercise and patrol lung tissue' },
      { title: 'Respiratory Immune Enhancement', desc: 'Deeper breathing during exercise increases airflow and immune cell circulation through lung tissue. Exercise-induced adrenaline mobilizes immune cells to the respiratory tract.', keyFact: 'Exercise-induced deep breathing enhances lung immune patrols' },
      { title: 'Anti-Inflammatory Protection', desc: 'Exercise reduces systemic inflammation markers by 20-30%, which is critical since chronic lung inflammation (from smoking or pollution) drives cancer development.', keyFact: 'Reduces lung inflammation even in smokers and former smokers' },
      { title: 'Antioxidant Defense', desc: 'Regular exercise boosts the body\'s antioxidant defense systems, protecting lung cells from oxidative damage caused by smoking, pollution, and radon exposure.', keyFact: 'Exercise upregulates antioxidant enzymes in lung tissue' }
    ],
    sleepMechanisms: [
      { title: 'Melatonin\'s Lung Protection', desc: 'Melatonin has the strongest anti-cancer effect on lung tissue of any organ. It stops lung cancer cells from multiplying, triggers their death, and blocks their migration.', keyFact: 'Melatonin\'s anti-cancer effect is strongest in lung tissue' },
      { title: 'DNA Repair in Respiratory Cells', desc: 'Lung cells face constant oxidative damage. During deep sleep, DNA repair enzymes fix damage in respiratory epithelial cells before mutations can accumulate.', keyFact: 'Deep sleep is when most respiratory DNA repair occurs' },
      { title: 'Circadian Immune Rhythm', desc: 'The immune system\'s anti-cancer patrol of lung tissue follows a circadian rhythm that peaks during sleep. Disrupting this rhythm (e.g., night shifts) reduces lung cancer protection by 78%.', keyFact: 'Circadian disruption accounts for the dramatic 78% risk difference' }
    ],
    dietGuide: {
      overview: 'Smoking is by far the dominant risk factor (>90% of cases in men). Dietary associations are weaker and often confounded by smoking status. Notably, beta-carotene SUPPLEMENTS increase risk in smokers - a critical distinction from dietary carotenoids.',
      protective: [
        { factor: 'Carotenoid-rich foods (from diet, NOT supplements)', evidence: 'Limited-Suggestive', detail: 'Beta-carotene, lycopene, and other carotenoids from food sources (carrots, leafy greens, tomatoes) may reduce risk, particularly in never-smokers.' },
        { factor: 'Fruits (in current/former smokers)', evidence: 'Limited-Suggestive', detail: 'Fruit consumption shows protective effects particularly in current and former smokers.' },
        { factor: 'Isoflavone-rich foods (in never-smokers)', evidence: 'Limited-Suggestive', detail: 'Soy products rich in isoflavones may offer protection, particularly in never-smokers.' },
        { factor: 'Mediterranean diet pattern', evidence: 'Limited-Suggestive', detail: 'Research suggests adherence to Mediterranean dietary patterns may reduce lung cancer risk.' }
      ],
      risks: [
        { factor: 'High-dose beta-carotene SUPPLEMENTS (smokers)', evidence: 'Convincing', detail: 'ATBC and CARET trials showed 20-28% INCREASED lung cancer risk in smokers taking high-dose supplements (20-30mg/day). This is the opposite of dietary carotenoids - a critical safety warning.' },
        { factor: 'Arsenic in drinking water', evidence: 'Convincing', detail: 'Contaminated water supplies in parts of Asia and South America are a recognised cause of lung cancer.' },
        { factor: 'Red & processed meat', evidence: 'Limited-Suggestive', detail: 'Modest association, though residual confounding by smoking is likely.' },
        { factor: 'High retinol intake (in smokers)', evidence: 'Limited-Suggestive', detail: 'High dietary retinol (preformed vitamin A) may increase risk in smokers.' }
      ],
      keyMechanisms: [
        'Dietary carotenoids act as antioxidants protecting lung cells - but high-dose supplements become PRO-oxidant in the smoke-damaged lung environment',
        'Isoflavones from soy may modulate estrogen receptors in lung tissue (relevant since many female non-smoker lung cancers are hormone-influenced)',
        'Omega-3 fatty acids from the Mediterranean diet reduce chronic lung inflammation',
        'N-nitroso compounds from processed meat can reach lung tissue via the bloodstream'
      ],
      sources: 'WCRF/AICR Third Expert Report (2018); CUP Lung Cancer Report 2018; Heath AK et al., Int J Cancer 2023'
    }
  },
  liver: {
    exercise: { risk: 'moderate', reduction: '20-25%', evidence: 'Moderate evidence', data: 'Physical activity reduces liver cancer risk by 20-25%, primarily through weight management and metabolic improvements. Exercise reduces liver fat and inflammation.', mechanisms: ['Reduces liver fat (fatty liver disease)', 'Improves insulin sensitivity', 'Reduces chronic inflammation', 'Helps manage metabolic syndrome'], recommendation: '150+ min moderate exercise + strength training' },
    epidemiology: { rank: '5th', newCases: '1,442', cumRisk: '1.4%', oneInX: '~1 in 71', lifetimeMale: 'Higher in males (~3:1 M:F ratio)', lifetimeFemale: 'Lower in females', survival5yr: '~25% (M)', ageOnset: '50+ (peak 60-75)', medianAge: '~65-70', stageAtDx: 'Stage III-IV (majority)', keyNotes: 'Strongly associated with chronic Hepatitis B/C. Singapore\'s Hep B vaccination programme (since 1985) has reduced incidence in younger cohorts. Third leading cause of cancer death in men.', source: 'Singapore Cancer Registry 2022, GLOBOCAN 2022' },
    sleep: { risk: 'moderate', data: 'Sleep disorders linked to 47% higher liver cancer risk. Poor sleep exacerbates fatty liver disease and metabolic dysfunction, both key liver cancer risk factors.', impact: '47% higher risk with sleep disorders. Poor sleep worsens fatty liver disease.', mechanisms: ['Disrupted liver detoxification cycles', 'Worsened fatty liver disease', 'Impaired liver cell repair', 'Increased insulin resistance'] },
    age: { risk: 'high', data: 'Risk increases with age. Most common in 60s-70s. Chronic infections (Hep B/C) can cause earlier onset.' },
    gender: { risk: 'high', data: '3x more common in men than women. Gender differences in alcohol metabolism contribute.' },
    family: { risk: 'moderate', data: 'Family history of liver cancer increases risk. Hereditary hemochromatosis increases risk. Some genetic variations affect susceptibility.' },
    medical: { risk: 'critical', data: 'Hepatitis B and C are leading causes worldwide. Cirrhosis (any cause) dramatically increases risk. Diabetes and NAFLD both significantly increase risk.' },
    lifestyle: { risk: 'high', data: 'Heavy alcohol use is a major risk factor. Obesity and metabolic syndrome increase risk through NAFLD pathway. Aflatoxin exposure (contaminated foods) is significant in some regions.' },
    sexual: { risk: 'moderate', data: 'Hepatitis B and C can be sexually transmitted. Unsafe sexual practices that increase hepatitis risk indirectly increase liver cancer risk.' },
    infection: { risk: 'critical', data: 'Hepatitis B (HBV) and Hepatitis C (HCV) are the leading causes of liver cancer worldwide, responsible for ~80% of hepatocellular carcinoma cases. HBV is a Group 1 carcinogen - chronic carriers have 100x increased risk. HCV causes cancer through chronic inflammation and cirrhosis. Liver flukes (Opisthorchis, Clonorchis) cause cholangiocarcinoma in endemic regions.' },
    exerciseGuide: {
      why: 'Exercise reduces liver cancer risk by 20-25% primarily by reducing liver fat (NAFLD), improving insulin sensitivity, and managing metabolic syndrome - all major liver cancer drivers.',
      bestTypes: ['Brisk walking - reduces liver fat effectively with consistency', 'Cycling - effective for metabolic improvement', 'Swimming - full-body exercise without joint strain', 'Resistance training - critical for insulin sensitivity and liver fat reduction'],
      strengthFocus: 'Strength training is particularly important for liver cancer prevention as it significantly improves insulin sensitivity and helps reduce visceral fat that drives NAFLD.',
      weeklyPlan: [
        { day: 'Mon', activity: 'Brisk walk 30 min + resistance training 20 min', type: 'Aerobic + Strength' },
        { day: 'Tue', activity: 'Cycling 35 min', type: 'Aerobic' },
        { day: 'Wed', activity: 'Full-body strength training 30 min', type: 'Strength' },
        { day: 'Thu', activity: 'Swimming or water aerobics 35 min', type: 'Aerobic' },
        { day: 'Fri', activity: 'Brisk walk 30 min + core work 15 min', type: 'Aerobic + Strength' },
        { day: 'Sat', activity: 'Strength training 25 min + stretching', type: 'Strength + Flexibility' },
        { day: 'Sun', activity: 'Light walk, gardening, active recovery', type: 'Light Activity' }
      ],
      keyFact: 'Regular exercise can reduce liver fat content by 20-30% within 12 weeks, even without weight loss.'
    },
    sleepGuide: {
      why: 'Sleep disorders are linked to 47% higher liver cancer risk. The liver has its own circadian clock that governs detoxification cycles - sleep disruption impairs these critical processes and worsens fatty liver disease.',
      specificRisks: [
        { stat: '+47%', label: 'Sleep Disorders', desc: 'Disrupted liver detoxification cycles and worsened NAFLD progression' },
        { stat: 'Worsened', label: 'Fatty Liver Disease', desc: 'Poor sleep accelerates NAFLD progression toward cirrhosis and cancer' }
      ],
      keyMechanisms: ['The liver\'s detoxification cycles are governed by circadian rhythms during sleep', 'Poor sleep worsens insulin resistance, driving NAFLD progression', 'Sleep deprivation impairs liver cell repair and regeneration', 'Disrupted sleep increases hepatic inflammation and fibrosis'],
      keyFact: 'The liver performs most of its detoxification and regeneration during sleep - disrupted sleep impairs both processes.'
    },
    exerciseMechanisms: [
      { title: 'Liver Fat Reduction', desc: 'Exercise reduces hepatic fat content by 20-30% within 12 weeks, even without weight loss. NAFLD is a major pathway to liver cancer through inflammation and fibrosis.', keyFact: '20-30% liver fat reduction in 12 weeks of regular exercise' },
      { title: 'Insulin Sensitivity', desc: 'Exercise dramatically improves hepatic insulin sensitivity, reducing the metabolic stress on liver cells that drives NAFLD progression to cirrhosis and cancer.', keyFact: 'Improved insulin sensitivity reduces metabolic liver damage' },
      { title: 'Reduces Hepatic Inflammation', desc: 'Physical activity reduces liver-specific inflammatory markers (ALT, AST) and slows fibrosis progression, even in people with hepatitis B or C.', keyFact: 'Exercise reduces liver inflammation markers in hepatitis patients' },
      { title: 'Metabolic Syndrome Control', desc: 'Exercise addresses all components of metabolic syndrome (obesity, insulin resistance, dyslipidemia) that collectively drive NAFLD and liver cancer risk.', keyFact: 'Controls the full metabolic syndrome pathway to liver cancer' }
    ],
    sleepMechanisms: [
      { title: 'Liver Detox Cycles', desc: 'The liver\'s detoxification processes follow a strict circadian rhythm, peaking during sleep. Disrupted sleep impairs the liver\'s ability to process and eliminate toxins.', keyFact: 'Liver detoxification peaks during deep sleep hours' },
      { title: 'NAFLD Progression', desc: 'Poor sleep worsens insulin resistance and fat accumulation in the liver, accelerating NAFLD progression. Sleep disorders increase the risk of NAFLD becoming cirrhosis.', keyFact: 'Sleep disorders accelerate NAFLD toward cirrhosis' },
      { title: 'Hepatocyte Regeneration', desc: 'Liver cells regenerate primarily during sleep. Growth hormone released during deep sleep drives hepatocyte proliferation and repair of damaged liver tissue.', keyFact: 'Growth hormone during sleep drives liver cell regeneration' }
    ],
    dietGuide: {
      overview: 'Hepatitis B/C infection, cirrhosis, and aflatoxin exposure are the dominant causes. However, alcohol, obesity, and dietary contamination play significant roles. Coffee shows remarkably strong protective evidence.',
      protective: [
        { factor: 'Coffee', evidence: 'Probable', detail: 'No threshold identified - the more coffee consumed, the lower the risk. Mechanism may involve antioxidant and anti-inflammatory properties of coffee compounds.' },
        { factor: 'Fish (Omega-3)', evidence: 'Limited-Suggestive', detail: 'Omega-3 fatty acids may have anti-inflammatory and anti-proliferative effects in liver tissue.' },
        { factor: 'Fruits & vegetables', evidence: 'Limited-Suggestive', detail: 'Antioxidants and phytochemicals may help protect liver cells from oxidative damage.' },
        { factor: 'Wholegrains, legumes & nuts', evidence: 'Limited-Suggestive', detail: 'Emerging evidence from meta-analyses suggests inverse associations with liver cancer risk.' },
        { factor: 'Mediterranean diet', evidence: 'Limited-Suggestive', detail: 'Associated with reduced liver cancer risk in observational studies through multiple protective pathways.' }
      ],
      risks: [
        { factor: 'Aflatoxin-contaminated foods', evidence: 'Convincing', detail: 'Aflatoxins (from Aspergillus fungi) contaminate cereals, nuts, spices, and dried fruit in tropical climates. They damage DNA and synergise with hepatitis B to greatly increase risk.' },
        { factor: 'Alcohol (>=3 drinks/day)', evidence: 'Convincing', detail: 'Alcohol is metabolised by the liver; chronic intake leads to cirrhosis and promotes carcinogenesis through acetaldehyde production and oxidative stress.' },
        { factor: 'Obesity/body fatness', evidence: 'Convincing', detail: 'Excess body fat promotes non-alcoholic fatty liver disease (NAFLD), which can progress through fibrosis and cirrhosis to liver cancer.' },
        { factor: 'Sugar-sweetened beverages', evidence: 'Limited-Suggestive', detail: 'May contribute through obesity, insulin resistance, and NAFLD pathways.' }
      ],
      keyMechanisms: [
        'Aflatoxins cause a specific mutation in the p53 tumour suppressor gene - and synergise with hepatitis B to multiply risk dramatically',
        'Alcohol is converted to acetaldehyde by the liver, which directly damages hepatocyte DNA and promotes cirrhosis',
        'Coffee compounds (chlorogenic acid, kahweol, cafestol) reduce liver inflammation, fibrosis, and oxidative stress',
        'Excess fructose and sugar drive fat accumulation in the liver (NAFLD), the fastest-growing pathway to liver cancer'
      ],
      sources: 'WCRF/AICR Third Expert Report (2018); CUP Liver Cancer Report 2015; Li N et al., BMC Gastroenterol 2023'
    }
  },
  pancreatic: {
    exercise: { risk: 'moderate', reduction: '15-25%', evidence: 'Moderate evidence', data: 'Regular exercise reduces pancreatic cancer risk by 15-25%. Exercise primarily protects through improved insulin sensitivity and weight management, as diabetes and obesity are major risk factors.', mechanisms: ['Improved insulin sensitivity (key factor)', 'Better glucose regulation', 'Reduced chronic inflammation', 'Weight management', 'Reduced oxidative stress'], recommendation: '150-300 min moderate aerobic exercise + strength training' },
    epidemiology: { rank: '8th', newCases: '923', cumRisk: '0.91%', oneInX: '~1 in 110', lifetimeMale: 'Slightly higher in males', lifetimeFemale: 'Slightly lower in females', survival5yr: '~12% (M)', ageOnset: 'Rare before 45; most cases after 60', medianAge: '~70-72', stageAtDx: 'Stage III-IV (~70-80%)', keyNotes: 'Among the top 5 causes of cancer death in both men and women. Most cases diagnosed late due to absence of symptoms. Lowest 5-year survival among top 10 male cancers.', source: 'Singapore Cancer Registry 2022, GLOBOCAN 2022' },
    sleep: { risk: 'moderate', data: 'Poor sleep disrupts glucose metabolism and insulin regulation, both central to pancreatic cancer risk. Night shift work is associated with elevated pancreatic cancer risk.', impact: 'Sleep disruption worsens insulin resistance. Night shift increases risk.', mechanisms: ['Disrupted glucose metabolism', 'Impaired insulin regulation', 'Chronic inflammation from sleep loss', 'Disrupted circadian gene expression'] },
    age: { risk: 'high', data: 'Risk increases after 55. Average age at diagnosis 70. Rare under 40.' },
    gender: { risk: 'low', data: 'Slightly more common in men, possibly due to higher smoking and alcohol rates.' },
    family: { risk: 'high', data: 'Up to 10% of cases have genetic component. BRCA2, PALB2, CDKN2A mutations increase risk. Family pancreatic cancer syndrome significant.' },
    medical: { risk: 'critical', data: 'New-onset diabetes (within 3 years) may be early sign. Long-standing diabetes doubles risk. Chronic pancreatitis increases risk 2-5x. Obesity significant risk factor.' },
    lifestyle: { risk: 'high', data: 'Smoking increases risk 2x. Heavy alcohol causes chronic pancreatitis which increases risk. Obesity and high-fat diet increase risk. Red meat consumption linked.' },
    sexual: { risk: 'none', data: 'No direct link.' },
    infection: { risk: 'low', data: 'H. pylori infection may modestly increase pancreatic cancer risk. Hepatitis B has been associated with increased pancreatic cancer risk in some studies, possibly through chronic inflammation. However, infections are not a major driver of pancreatic cancer.' },
    exerciseGuide: {
      why: 'Exercise reduces pancreatic cancer risk by 15-25% primarily through improved insulin sensitivity and glucose regulation - critical since diabetes and insulin resistance are central to pancreatic cancer development.',
      bestTypes: ['Brisk walking - improves insulin sensitivity effectively', 'Cycling - sustained aerobic activity for glucose regulation', 'Swimming - full-body metabolic benefits', 'Interval training - highly effective for insulin sensitivity improvement'],
      strengthFocus: 'Strength training is essential for pancreatic cancer prevention as muscle mass directly improves insulin sensitivity and glucose uptake, reducing the metabolic burden on the pancreas.',
      weeklyPlan: [
        { day: 'Mon', activity: 'Brisk walk 30 min + bodyweight strength 15 min', type: 'Aerobic + Strength' },
        { day: 'Tue', activity: 'Cycling or swimming 35 min', type: 'Aerobic' },
        { day: 'Wed', activity: 'Strength training 30 min (focus on large muscles)', type: 'Strength' },
        { day: 'Thu', activity: 'Interval walking (alternate brisk/moderate) 30 min', type: 'Aerobic' },
        { day: 'Fri', activity: 'Swimming or group fitness 35 min', type: 'Aerobic' },
        { day: 'Sat', activity: 'Strength training 25 min + yoga 20 min', type: 'Strength + Mind-Body' },
        { day: 'Sun', activity: 'Light walk, stretching, active recovery', type: 'Light Activity' }
      ],
      keyFact: 'Exercise reduces fasting insulin by 20-25%, directly cutting the fuel supply that pancreatic cancer cells depend on.'
    },
    sleepGuide: {
      why: 'Poor sleep disrupts glucose metabolism and insulin regulation, both central to pancreatic cancer risk. The pancreas relies on circadian rhythms to regulate insulin secretion properly.',
      specificRisks: [
        { stat: 'Elevated', label: 'Night Shift Work', desc: 'Circadian disruption impairs pancreatic insulin regulation' },
        { stat: '+25-30%', label: 'Sleep Deprivation', desc: 'Increases insulin resistance within just one week of poor sleep' }
      ],
      keyMechanisms: ['Sleep regulates pancreatic beta-cell function and insulin secretion timing', 'Poor sleep increases insulin resistance by 25-30% in one week', 'Circadian disruption alters glucose metabolism pathways', 'Sleep loss promotes chronic inflammation in pancreatic tissue'],
      keyFact: 'The pancreas follows a strict circadian schedule for insulin production - disrupted sleep throws off this timing.'
    },
    exerciseMechanisms: [
      { title: 'Insulin Sensitivity (Key Factor)', desc: 'Exercise reduces fasting insulin by 20-25%, directly starving pancreatic cancer cells that are extremely insulin-dependent. Improved insulin sensitivity reduces the metabolic burden on the pancreas.', keyFact: '20-25% insulin reduction - cutting cancer cell fuel supply' },
      { title: 'Glucose Regulation', desc: 'Pancreatic cancer cells consume glucose at 200x the rate of normal cells. Exercise improves glucose uptake by muscles, reducing circulating blood sugar that feeds potential tumors.', keyFact: 'Cancer cells consume glucose at 200x normal rate - exercise diverts it' },
      { title: 'Reduces Pancreatic Inflammation', desc: 'Chronic pancreatitis increases cancer risk 2-5x. Exercise reduces inflammatory markers that drive pancreatic tissue damage and cancer progression.', keyFact: 'Exercise reduces chronic pancreatitis-driven cancer progression' },
      { title: 'Visceral Fat Reduction', desc: 'Abdominal obesity is a key risk factor. Exercise reduces visceral fat that releases inflammatory cytokines directly affecting the pancreas.', keyFact: 'Visceral fat releases inflammatory compounds that reach the pancreas directly' }
    ],
    sleepMechanisms: [
      { title: 'Pancreatic Clock Regulation', desc: 'The pancreas has its own circadian clock that controls insulin secretion timing. Sleep maintains this clock - disruption leads to metabolic dysfunction that increases cancer risk.', keyFact: 'The pancreas follows a strict circadian insulin schedule' },
      { title: 'Glucose Metabolism', desc: 'Sleep deprivation increases insulin resistance by 25-30% within one week, placing enormous strain on the pancreas and creating a tumor-promoting metabolic environment.', keyFact: '25-30% worse insulin resistance after just one week of poor sleep' },
      { title: 'Inflammatory Control', desc: 'Sleep suppresses inflammatory pathways in pancreatic tissue. Chronic sleep loss creates sustained inflammation that can trigger the pancreatitis-to-cancer progression.', keyFact: 'Sleep loss promotes the inflammation pathway from pancreatitis to cancer' }
    ],
    dietGuide: {
      overview: 'Pancreatic cancer has very poor prognosis and limited but notable dietary evidence. Smoking and obesity are the primary modifiable risk factors. Diabetes and chronic pancreatitis are also important contributors.',
      protective: [
        { factor: 'Fruits & vegetables', evidence: 'Limited-Suggestive', detail: 'Some studies suggest modest protective effects, particularly for folate-rich vegetables that support DNA methylation and repair.' },
        { factor: 'Folate from dietary sources', evidence: 'Limited-Suggestive', detail: 'May protect through proper DNA methylation and repair. Found in leafy greens, legumes, and fortified grains.' },
        { factor: 'Healthy dietary patterns (DRRD)', evidence: 'Limited-Suggestive', detail: 'The Diabetes Risk Reduction Diet (high cereal fibre, coffee, nuts, fruit, high PUFA:SFA ratio, low glycaemic load) has been inversely associated with pancreatic cancer risk.' }
      ],
      risks: [
        { factor: 'Obesity/body fatness', evidence: 'Convincing', detail: 'Excess body fat is a convincing cause of pancreatic cancer, mediated through chronic inflammation, insulin resistance, and elevated growth factors.' },
        { factor: 'Alcohol (>=3 drinks/day)', evidence: 'Limited-Suggestive', detail: 'Heavy alcohol consumption may increase risk, potentially through chronic pancreatitis pathways.' },
        { factor: 'Red meat', evidence: 'Limited-Suggestive', detail: 'A meta-analysis found a modest positive association between red meat consumption and pancreatic cancer.' },
        { factor: 'Processed meat', evidence: 'Limited-Suggestive', detail: 'N-nitroso compounds may contribute to pancreatic carcinogenesis.' },
        { factor: 'Fructose & sugar-sweetened beverages', evidence: 'Limited-Suggestive', detail: 'High fructose intake may promote insulin resistance and pancreatic stress, creating a tumour-promoting environment.' }
      ],
      keyMechanisms: [
        'The pancreas produces insulin - obesity-driven insulin resistance forces overproduction, creating chronic metabolic stress on pancreatic cells',
        'Heavy alcohol intake can trigger chronic pancreatitis, which increases pancreatic cancer risk 2-5x',
        'High fructose bypasses normal glucose regulation and is metabolised directly by the liver, promoting insulin resistance that stresses the pancreas',
        'Folate supports DNA methylation - deficiency leads to improper gene silencing, a key step in pancreatic cancer development'
      ],
      sources: 'WCRF/AICR Third Expert Report (2018); CUP Pancreatic Cancer Report 2012; Larsson SC & Wolk A, Br J Cancer 2012'
    }
  },
  ovarian: {
    exercise: { risk: 'moderate', reduction: '20-30%', evidence: 'Moderate evidence', data: 'Regular physical activity reduces ovarian cancer risk by 20-30%. Exercise regulates reproductive hormones and reduces inflammation, both important in ovarian cancer development.', mechanisms: ['Regulates estrogen and progesterone', 'Reduces chronic inflammation', 'Improves immune function', 'Helps maintain healthy weight'], recommendation: '150+ min moderate exercise weekly' },
    epidemiology: { rank: '14th (5th in females)', newCases: '479', cumRisk: '1.1% (F)', oneInX: '~1 in 91 (F)', lifetimeMale: 'N/A', lifetimeFemale: '~1 in 91', survival5yr: '~43%', ageOnset: '40+ (>70% diagnosed at age 55+)', medianAge: '~60-63', stageAtDx: 'Stage III-IV (~60-70%)', keyNotes: 'Often called a "silent killer" due to vague symptoms and no effective screening test. Risk factors include early menarche, late menopause, endometriosis, and BRCA1/BRCA2 mutations.', source: 'Singapore Cancer Registry 2022, GLOBOCAN 2022' },
    sleep: { risk: 'moderate', data: 'Sleep disruption affects reproductive hormone cycles. Melatonin has protective effects on ovarian tissue. Night shift work may increase risk through hormonal disruption.', impact: 'Night shift work disrupts reproductive hormones. Melatonin has direct protective effects on ovarian cells.', mechanisms: ['Hormonal disruption from sleep loss', 'Reduced melatonin protection', 'Impaired immune surveillance', 'Chronic inflammation'] },
    age: { risk: 'high', data: 'Risk increases with age. Most diagnosed in women 55-64. Median age at diagnosis 63.' },
    gender: { risk: 'critical', data: 'Female-only cancer. Risk influenced by ovulation history - more lifetime ovulations = higher risk.' },
    family: { risk: 'critical', data: 'Strong genetic component. BRCA1/BRCA2 mutations dramatically increase risk (15-45% lifetime risk). Lynch syndrome also increases risk. First-degree relative increases risk 3x.' },
    medical: { risk: 'moderate', data: 'Endometriosis may increase risk. No strong direct link with diabetes or hypertension specifically for ovarian cancer.' },
    lifestyle: { risk: 'moderate', data: 'Obesity increases risk, particularly post-menopausal. Talcum powder use controversial. Oral contraceptive use is protective (reduces risk 30-50% with 5+ years use).' },
    sexual: { risk: 'low', data: 'Reproductive history matters: nulliparity (never pregnant) increases risk. Early menarche and late menopause increase risk through more ovulation cycles.' },
    infection: { risk: 'low', data: 'Limited evidence. Some studies suggest pelvic inflammatory disease (PID) from chlamydia or gonorrhea may modestly increase ovarian cancer risk through chronic inflammation. Mumps oophoritis has been investigated but evidence is inconclusive.' },
    exerciseGuide: {
      why: 'Exercise reduces ovarian cancer risk by 20-30% by regulating reproductive hormones (estrogen/progesterone), reducing chronic inflammation, and helping maintain healthy weight - all important since ovarian cancer is hormonally driven.',
      bestTypes: ['Brisk walking - effective hormonal regulation with consistency', 'Dancing - combines aerobic benefit with stress reduction', 'Swimming - gentle full-body activity for hormone balance', 'Yoga - reduces stress hormones that affect ovarian function'],
      strengthFocus: 'Moderate strength training helps regulate estrogen levels through improved body composition. Focus on whole-body exercises with moderate loads.',
      weeklyPlan: [
        { day: 'Mon', activity: 'Brisk walk 30 min + light strength 15 min', type: 'Aerobic + Strength' },
        { day: 'Tue', activity: 'Swimming or water aerobics 35 min', type: 'Aerobic' },
        { day: 'Wed', activity: 'Yoga or Pilates 40 min', type: 'Mind-Body + Strength' },
        { day: 'Thu', activity: 'Cycling or dancing 35 min', type: 'Aerobic' },
        { day: 'Fri', activity: 'Brisk walk 30 min + stretching', type: 'Aerobic + Flexibility' },
        { day: 'Sat', activity: 'Strength training 25 min + yoga 15 min', type: 'Strength + Mind-Body' },
        { day: 'Sun', activity: 'Gentle walk, gardening, relaxation', type: 'Light Activity' }
      ],
      keyFact: 'Exercise regulates estrogen and progesterone levels that directly influence ovarian cell growth and cancer risk.'
    },
    sleepGuide: {
      why: 'Sleep disruption affects reproductive hormone cycles critical to ovarian cancer risk. Melatonin has direct protective effects on ovarian tissue, and night shift work may increase risk through hormonal disruption.',
      specificRisks: [
        { stat: 'Disrupted', label: 'Reproductive Hormones', desc: 'Sleep loss dysregulates estrogen/progesterone cycles that affect ovarian tissue' },
        { stat: 'Reduced', label: 'Melatonin Protection', desc: 'Melatonin has direct protective effects on ovarian cells - less sleep means less protection' }
      ],
      keyMechanisms: ['Melatonin has direct anti-cancer effects on ovarian tissue', 'Sleep maintains reproductive hormone balance critical for ovarian health', 'Night shift work disrupts ovulatory cycles that influence cancer risk', 'Poor sleep weakens immune surveillance of reproductive organs'],
      keyFact: 'Melatonin directly inhibits ovarian cancer cell growth in laboratory studies - adequate sleep maximizes this protection.'
    },
    exerciseMechanisms: [
      { title: 'Hormone Regulation', desc: 'Exercise regulates estrogen and progesterone levels that directly influence ovarian cell growth. Post-menopausal women who exercise have 10-20% lower circulating estrogen.', keyFact: '10-20% estrogen reduction through regular exercise' },
      { title: 'Anti-Inflammatory Effects', desc: 'Chronic pelvic inflammation is linked to ovarian cancer. Exercise reduces systemic and local inflammatory markers, creating a less hospitable environment for cancer development.', keyFact: 'Reduces pelvic inflammation linked to ovarian cancer' },
      { title: 'Immune Surveillance', desc: 'Exercise enhances NK cell and T-cell activity that patrol reproductive organs. Strong immune function helps detect and eliminate abnormal ovarian cells early.', keyFact: 'Enhanced immune patrolling of reproductive organs' },
      { title: 'Weight Management', desc: 'Obesity increases ovarian cancer risk, especially post-menopause, through excess estrogen production. Exercise maintains healthy weight and body composition.', keyFact: 'Fat tissue produces excess estrogen that drives ovarian cancer' }
    ],
    sleepMechanisms: [
      { title: 'Melatonin & Ovarian Tissue', desc: 'Melatonin has direct anti-cancer effects on ovarian cells - inhibiting proliferation and promoting apoptosis. Sleep maximizes melatonin\'s protective exposure to ovarian tissue.', keyFact: 'Melatonin directly inhibits ovarian cancer cell growth' },
      { title: 'Reproductive Hormone Balance', desc: 'Sleep maintains the circadian regulation of estrogen, progesterone, and LH/FSH that govern ovarian function. Disruption leads to hormone imbalances that increase cancer risk.', keyFact: 'Sleep regulates the reproductive hormone cascade' },
      { title: 'Ovarian Immune Defense', desc: 'The immune surveillance of ovarian tissue follows circadian patterns, peaking during sleep. Poor sleep weakens the immune response that clears abnormal ovarian cells.', keyFact: 'Immune ovarian surveillance peaks during sleep' }
    ],
    dietGuide: {
      overview: 'Ovarian cancer has fewer well-established dietary associations. Reproductive factors (nulliparity, early menarche, late menopause) and genetic factors (BRCA1/2 mutations) are stronger determinants than diet.',
      protective: [
        { factor: 'Tea consumption (especially green tea)', evidence: 'Limited-Suggestive', detail: 'Green tea catechins may have anti-proliferative effects on ovarian cells.' },
        { factor: 'Fruits & vegetables', evidence: 'Limited-Suggestive', detail: 'Some case-control studies suggest a modest protective effect, though cohort studies are less supportive.' },
        { factor: 'Mediterranean/prudent dietary patterns', evidence: 'Limited-Suggestive', detail: 'Some evidence that healthy dietary patterns may modestly reduce risk.' }
      ],
      risks: [
        { factor: 'High-fat diets (especially animal fat)', evidence: 'Limited-Suggestive', detail: 'The NIH-AARP Diet and Health Study found women with highest total fat intake had 28% higher ovarian cancer risk. Animal fat posed greater risk than plant fat.' },
        { factor: 'Obesity/body fatness', evidence: 'Limited-Suggestive', detail: 'Some evidence for overall ovarian cancer; evidence may be stronger for specific histological subtypes.' }
      ],
      keyMechanisms: [
        'Animal fat may increase circulating estrogen levels, which influence ovarian cell growth and proliferation',
        'Green tea catechins (EGCG) can inhibit ovarian cancer cell proliferation and induce apoptosis in laboratory studies',
        'Obesity increases estrogen production from adipose tissue, creating a hormone environment that promotes ovarian cancer',
        'Anti-inflammatory compounds in fruits and vegetables may reduce chronic pelvic inflammation linked to ovarian cancer'
      ],
      sources: 'WCRF/AICR Third Expert Report (2018); CUP Ovarian Cancer Report 2014; NIH-AARP Diet and Health Study'
    }
  },
  cervical: {
    exercise: { risk: 'low', reduction: '10-20%', evidence: 'Limited evidence', data: 'Exercise provides modest protection primarily through immune system enhancement, which is crucial since cervical cancer is caused by HPV infection. Strong immune function helps clear HPV infections.', mechanisms: ['Enhanced HPV clearance through immune function', 'Reduced chronic inflammation', 'Better overall immune surveillance', 'Weight management (obesity weakens immunity)'], recommendation: 'Regular moderate exercise to support immune function' },
    epidemiology: { rank: '16th (10th in females)', newCases: '353', cumRisk: '0.78% (F)', oneInX: '~1 in 128 (F)', lifetimeMale: 'N/A', lifetimeFemale: '~1 in 128', survival5yr: '~65-70%', ageOnset: '25+ (bimodal peaks at 35-44 and 60-69)', medianAge: '~50-55', stageAtDx: 'Stage I (~40-50%)', keyNotes: 'Caused by HPV, highly preventable through vaccination (up to 97% protection if given before age 27). Screening: Pap smear (25-29, every 3 yrs) and HPV test (30-69, every 5 yrs). Declining incidence due to screening.', source: 'Singapore Cancer Registry 2022, GLOBOCAN 2022' },
    sleep: { risk: 'low', data: 'Sleep supports immune function which is critical for HPV clearance. Adequate sleep helps maintain the immune response needed to prevent HPV from progressing to cancer.', impact: 'Sleep supports the immune response needed to clear HPV infections.', mechanisms: ['Immune system maintenance for HPV defense', 'Reduced inflammation', 'Better cellular repair', 'Supported antiviral immune response'] },
    age: { risk: 'high', data: 'Most common in women 35-44. Rare under 20. Increasing rates in older women who missed screening.' },
    gender: { risk: 'critical', data: 'Female-only cancer. HPV infection is primary cause (99.7% of cases).' },
    family: { risk: 'low', data: 'Limited hereditary component. Some genetic variations affect HPV susceptibility and immune response to infection.' },
    medical: { risk: 'moderate', data: 'Immunosuppression (HIV, organ transplant) significantly increases risk by reducing ability to clear HPV. Diabetes may modestly increase risk.' },
    lifestyle: { risk: 'high', data: 'Smoking doubles the risk of cervical cancer. Smoking combined with HPV infection dramatically increases risk. Poor diet and low fruit/vegetable intake may contribute.' },
    sexual: { risk: 'critical', data: 'HPV is sexually transmitted and causes virtually all cervical cancers. Risk factors: early sexual activity, multiple partners, unprotected sex. HPV vaccination is highly effective prevention.' },
    infection: { risk: 'critical', data: 'HPV (Human Papillomavirus) causes 99.7% of cervical cancers - the strongest infection-cancer link known. HPV types 16 and 18 cause ~70% of cases. HIV co-infection dramatically increases risk by weakening HPV immune clearance. HPV vaccination prevents up to 90% of HPV-related cancers. WHO classifies HPV 16/18 as Group 1 carcinogens.' },
    exerciseGuide: {
      why: 'Exercise provides modest protection (10-20%) for cervical cancer primarily by boosting immune function, which is crucial since HPV infection causes virtually all cases. A strong immune system clears HPV infections before they progress to cancer.',
      bestTypes: ['Moderate aerobic exercise - enhances overall immune function', 'Brisk walking - accessible daily immune boost', 'Swimming - combines cardio with stress reduction', 'Yoga - reduces stress hormones that suppress immune response'],
      strengthFocus: 'Regular strength training supports sustained immune function. The goal is consistent moderate activity rather than intense training, which can temporarily suppress immunity.',
      weeklyPlan: [
        { day: 'Mon', activity: 'Brisk walk 30 min + bodyweight exercises 10 min', type: 'Aerobic + Strength' },
        { day: 'Tue', activity: 'Swimming or cycling 30 min', type: 'Aerobic' },
        { day: 'Wed', activity: 'Yoga or Pilates 35 min', type: 'Mind-Body' },
        { day: 'Thu', activity: 'Brisk walk 30 min', type: 'Aerobic' },
        { day: 'Fri', activity: 'Dancing or group fitness 30 min', type: 'Aerobic' },
        { day: 'Sat', activity: 'Light strength training 25 min + stretching', type: 'Strength + Flexibility' },
        { day: 'Sun', activity: 'Gentle walk, relaxation', type: 'Light Activity' }
      ],
      keyFact: 'Regular moderate exercise enhances HPV clearance by boosting NK cell and T-cell activity - the key immune cells that fight HPV.'
    },
    sleepGuide: {
      why: 'Sleep supports the immune function critical for HPV clearance. Adequate sleep helps maintain the T-cell and NK cell response needed to prevent HPV from progressing to cervical cancer.',
      specificRisks: [
        { stat: '-70%', label: 'NK Cell Drop', desc: 'One night of poor sleep can reduce NK cell activity by up to 70% - cells critical for HPV defense' },
        { stat: 'Weakened', label: 'HPV Clearance', desc: 'Chronic poor sleep impairs the immune response needed to clear HPV infections' }
      ],
      keyMechanisms: ['Sleep maintains the T-cell response essential for HPV clearance', 'NK cell activity peaks during sleep - critical for antiviral defense', 'Poor sleep suppresses interferon production needed to fight HPV', 'Adequate sleep supports the immune memory response from HPV vaccination'],
      keyFact: 'The immune system\'s ability to clear HPV depends heavily on sleep quality - consistent good sleep supports the antiviral defense that prevents cervical cancer.'
    },
    exerciseMechanisms: [
      { title: 'HPV Immune Clearance', desc: 'Exercise enhances T-cell and NK cell function that is critical for clearing HPV infections before they progress to cancer. 90% of HPV infections are cleared by a healthy immune system.', keyFact: '90% of HPV infections cleared by healthy immune function' },
      { title: 'Anti-Inflammatory Support', desc: 'Exercise reduces chronic cervical inflammation that creates an environment where HPV can persist and progress. Lower inflammation means better HPV clearance.', keyFact: 'Reduced inflammation helps the body clear HPV faster' },
      { title: 'Immune Consistency', desc: 'Moderate regular exercise (not extreme) maintains consistent immune function. Overtraining can temporarily suppress immunity - the key is consistent moderate activity.', keyFact: 'Moderate consistency beats intense sporadic exercise for immune health' }
    ],
    sleepMechanisms: [
      { title: 'Antiviral Immune Response', desc: 'T-cells and NK cells that fight HPV peak during sleep. One night of poor sleep can reduce NK activity by 70% - dramatically weakening HPV defense.', keyFact: 'One poor night reduces NK anti-HPV activity by 70%' },
      { title: 'Interferon Production', desc: 'Sleep supports interferon production - the key antiviral proteins needed to suppress HPV replication. Chronic sleep loss impairs this critical defense.', keyFact: 'Interferons produced during sleep suppress HPV replication' },
      { title: 'Vaccination Response', desc: 'Good sleep enhances the immune memory response from HPV vaccination, making it more effective and long-lasting.', keyFact: 'Better sleep = stronger HPV vaccine immune memory' }
    ],
    dietGuide: {
      overview: 'HPV infection is the necessary cause of virtually all cervical cancers. Diet plays a modifying role primarily through its effects on immune function, HPV persistence, and progression from CIN to invasive cancer. Folate is particularly important.',
      protective: [
        { factor: 'Folate (vitamin B9)', evidence: 'Probable', detail: 'Low folate intake associated with up to 9-fold increased risk of HPV persistence. Folate is essential for DNA synthesis, repair, and methylation. Found in dark green leafy vegetables, legumes, and whole grains.' },
        { factor: 'Vitamin C', evidence: 'Limited-Suggestive', detail: 'Shows a dose-dependent protective effect against CIN progression. Citrus fruits and vegetables are key sources.' },
        { factor: 'Carotenoids (vitamin A precursors)', evidence: 'Probable', detail: 'Higher serum levels of alpha-carotene, beta-cryptoxanthin, lutein/zeaxanthin, and lycopene are associated with reduced risk of high-grade CIN. Found in carrots, sweet potatoes, leafy greens.' },
        { factor: 'Fruits & vegetables overall', evidence: 'Limited-Suggestive', detail: 'Low intake associated with a 3-fold increase in CIN 2-3 risk in women with high HPV viral load.' },
        { factor: 'Mediterranean diet adherence', evidence: 'Limited-Suggestive', detail: 'Medium adherence decreased odds of high-risk HPV infection by 60% compared to low adherence in one study.' }
      ],
      risks: [
        { factor: 'Low fruit & vegetable intake', evidence: 'Limited-Suggestive', detail: 'Associated with increased HPV persistence and CIN progression - the immune system needs adequate micronutrients to clear HPV.' },
        { factor: 'Low folate status', evidence: 'Probable', detail: 'Women with low plasma folate are significantly more likely to develop CIN 2+, especially with certain MTHFR gene variants.' },
        { factor: 'Alcohol consumption', evidence: 'Limited-Suggestive', detail: 'Significantly greater risk of HPV persistence in women who consume alcohol regularly, especially with high viral load.' }
      ],
      keyMechanisms: [
        'Folate is essential for DNA methylation - deficiency causes improper gene silencing that allows HPV to integrate into cervical cell DNA',
        'Vitamin C and carotenoids strengthen the cervical epithelial barrier and local immune response against HPV',
        'Low micronutrient status weakens T-cell and NK cell function needed to clear HPV infections before they progress',
        'Alcohol impairs immune surveillance and may directly enhance HPV replication in cervical tissue'
      ],
      sources: 'WCRF/AICR Third Expert Report (2018); GarcÃ­a-Closas R et al., Int J Cancer 2005; Serrano D et al., Cancers 2025'
    }
  },
  endometrial: {
    exercise: { risk: 'high', reduction: '30-40%', evidence: 'Strong evidence', data: 'Exercise is one of the most important protective factors, reducing risk by 30-40%. Physical activity regulates estrogen levels and helps maintain healthy weight, both crucial since endometrial cancer is strongly driven by excess estrogen.', mechanisms: ['Regulates estrogen levels (primary mechanism)', 'Critical for weight management', 'Reduces insulin resistance', 'Lowers chronic inflammation', 'Improves hormone balance'], recommendation: '150-300 min moderate exercise + strength training 2x/week' },
    epidemiology: { rank: '9th (4th in females)', newCases: '859', cumRisk: '2.0% (F)', oneInX: '~1 in 50 (F)', lifetimeMale: 'N/A', lifetimeFemale: '~1 in 50', survival5yr: '~80%+', ageOnset: '45+ (primarily post-menopausal)', medianAge: '~60-63', stageAtDx: 'Stage I (~65-75%)', keyNotes: 'Most cases present with abnormal vaginal bleeding, prompting early diagnosis. Risk factors include obesity, diabetes, and unopposed estrogen exposure. Rising incidence linked to increasing obesity rates.', source: 'Singapore Cancer Registry 2022, GLOBOCAN 2022' },
    sleep: { risk: 'moderate', data: 'Sleep disruption affects hormone balance, particularly estrogen regulation. Poor sleep contributes to weight gain and insulin resistance, both significant endometrial cancer risk factors.', impact: 'Sleep loss disrupts estrogen regulation. Contributes to weight gain and insulin resistance.', mechanisms: ['Hormonal imbalance from poor sleep', 'Weight gain promotion', 'Increased insulin resistance', 'Disrupted estrogen metabolism'] },
    age: { risk: 'high', data: 'Most common after menopause. Average age at diagnosis 60. Uncommon under 45.' },
    gender: { risk: 'critical', data: 'Female-only cancer. Strongly linked to excess estrogen exposure (unopposed by progesterone).' },
    family: { risk: 'high', data: 'Lynch syndrome significantly increases risk (40-60% lifetime). BRCA mutations may modestly increase risk. Family history of endometrial or colorectal cancer relevant.' },
    medical: { risk: 'critical', data: 'Obesity is the strongest risk factor (BMI>30 triples risk). Diabetes increases risk 2x. PCOS increases risk. Metabolic syndrome (obesity + diabetes + hypertension) significantly increases risk.' },
    lifestyle: { risk: 'high', data: 'Obesity is the most important modifiable risk factor. Physical activity strongly protective. Tamoxifen use (for breast cancer) increases risk.' },
    sexual: { risk: 'none', data: 'No direct link. Reproductive history (pregnancy, childbearing) affects risk - pregnancy is protective.' },
    infection: { risk: 'none', data: 'No significant infection-related risk established for endometrial cancer. Unlike cervical cancer, HPV does not play a meaningful role in endometrial cancer development.' },
    exerciseGuide: {
      why: 'Exercise is one of the most important protective factors against endometrial cancer, reducing risk by 30-40%. It works by regulating estrogen levels and maintaining healthy weight - both critical since endometrial cancer is strongly driven by excess estrogen from fat tissue.',
      bestTypes: ['Brisk walking - consistent estrogen regulation with daily activity', 'Running/jogging - higher caloric burn helps weight management', 'Cycling - sustained aerobic for hormonal balance', 'Strength training - builds muscle that improves estrogen metabolism'],
      strengthFocus: 'Strength training is especially important for endometrial cancer prevention. Muscle tissue improves estrogen metabolism and insulin sensitivity - the two primary drivers of this cancer.',
      weeklyPlan: [
        { day: 'Mon', activity: 'Brisk walk 30 min + strength training 20 min', type: 'Aerobic + Strength' },
        { day: 'Tue', activity: 'Cycling or running 35 min', type: 'Aerobic' },
        { day: 'Wed', activity: 'Full-body strength training 30 min', type: 'Strength' },
        { day: 'Thu', activity: 'Swimming or dancing 35 min', type: 'Aerobic' },
        { day: 'Fri', activity: 'Brisk walk 30 min + core exercises 15 min', type: 'Aerobic + Strength' },
        { day: 'Sat', activity: 'Strength training 30 min + yoga 15 min', type: 'Strength + Mind-Body' },
        { day: 'Sun', activity: 'Active recovery: walk, garden, stretch', type: 'Light Activity' }
      ],
      keyFact: 'Exercise reduces circulating estrogen by 10-20% in post-menopausal women - directly addressing the primary driver of endometrial cancer.'
    },
    sleepGuide: {
      why: 'Sleep disruption affects hormone balance, particularly estrogen regulation. Poor sleep contributes to weight gain and insulin resistance, both significant endometrial cancer risk factors that compound over time.',
      specificRisks: [
        { stat: 'Disrupted', label: 'Estrogen Regulation', desc: 'Sleep loss impairs the estrogen metabolism pathway that protects the endometrium' },
        { stat: '+25-30%', label: 'Insulin Resistance', desc: 'Poor sleep increases insulin resistance within days, promoting estrogen-driven growth' }
      ],
      keyMechanisms: ['Sleep regulates estrogen metabolism - the primary driver of endometrial cancer', 'Poor sleep promotes weight gain, increasing estrogen production from fat tissue', 'Insulin resistance from sleep loss amplifies estrogen-driven endometrial growth', 'Melatonin directly modulates estrogen receptor activity in endometrial tissue'],
      keyFact: 'Poor sleep creates a dual threat: increased estrogen from weight gain AND impaired estrogen metabolism - both driving endometrial cancer risk.'
    },
    exerciseMechanisms: [
      { title: 'Estrogen Regulation (Primary)', desc: 'Exercise is the most important modifiable factor for estrogen control. It reduces circulating estrogen by 10-20% in post-menopausal women - critical since excess estrogen is the primary driver of endometrial cancer.', keyFact: '10-20% estrogen reduction - addressing the #1 risk driver' },
      { title: 'Weight Management (Critical)', desc: 'Obesity triples endometrial cancer risk (BMI>30). Fat tissue produces estrogen via aromatase enzyme. Exercise reduces body fat, directly cutting estrogen production.', keyFact: 'BMI>30 triples endometrial cancer risk - exercise is key prevention' },
      { title: 'Insulin Resistance Control', desc: 'Insulin resistance amplifies estrogen\'s cancer-promoting effects on the endometrium. Exercise improves insulin sensitivity, breaking this dangerous synergy.', keyFact: 'Insulin resistance + excess estrogen = amplified endometrial cancer risk' },
      { title: 'Hormone Balance', desc: 'Exercise balances the estrogen-progesterone ratio. Unopposed estrogen (without progesterone) drives endometrial proliferation - exercise helps maintain healthier hormone balance.', keyFact: 'Exercise restores estrogen-progesterone balance' }
    ],
    sleepMechanisms: [
      { title: 'Estrogen Metabolism', desc: 'Sleep regulates estrogen metabolism pathways. Poor sleep impairs the liver\'s ability to properly metabolize and clear excess estrogen, allowing it to accumulate and stimulate the endometrium.', keyFact: 'Sleep regulates the liver\'s estrogen clearance pathway' },
      { title: 'Weight & Insulin Cascade', desc: 'Sleep loss promotes weight gain and insulin resistance within days - both directly increasing estrogen production and amplifying its effects on the endometrium.', keyFact: 'Poor sleep triggers the weight  ->  insulin  ->  estrogen cascade' },
      { title: 'Melatonin & Estrogen Receptors', desc: 'Melatonin directly modulates estrogen receptor activity in endometrial tissue, reducing the tissue\'s sensitivity to estrogen stimulation.', keyFact: 'Melatonin reduces endometrial estrogen receptor sensitivity' }
    ],
    dietGuide: {
      overview: 'Obesity is the dominant dietary-related risk factor (Type 1 endometrial cancer), driven by excess oestrogen production in adipose tissue. Incidence has increased 40% in the past decade, paralleling the obesity epidemic.',
      protective: [
        { factor: 'Coffee', evidence: 'Probable', detail: 'Both caffeinated and decaffeinated coffee are protective, so the effect cannot be attributed to caffeine alone. Meta-analyses consistently show reduced risk.' },
        { factor: 'Soy/isoflavones', evidence: 'Limited-Suggestive', detail: 'A 2015 meta-analysis showed high soy intake associated with ~20% lower endometrial cancer risk, possibly through aromatase inhibition.' },
        { factor: 'High-fibre diet', evidence: 'Limited-Suggestive', detail: 'Fibre may help regulate estrogen levels by binding estrogen in the gut and promoting its excretion.' },
        { factor: 'Fruits & vegetables', evidence: 'Limited-Suggestive', detail: 'Likely protective through antioxidant and anti-inflammatory mechanisms.' },
        { factor: 'Diabetes Risk Reduction Diet (DRRD)', evidence: 'Limited-Suggestive', detail: 'High cereal fibre, coffee, nuts, fruit, high PUFA:SFA ratio, and low glycaemic load - inversely associated with endometrial cancer risk.' }
      ],
      risks: [
        { factor: 'Obesity/body fatness', evidence: 'Convincing', detail: 'THE strongest dietary-related risk factor. Obese women have 2-3x risk; women 50+ lbs overweight have 10x risk. Excess adipose tissue converts androgens to oestrogens via aromatase, driving endometrial proliferation.' },
        { factor: 'High glycaemic load diets', evidence: 'Limited-Suggestive', detail: '~20% higher risk in highest glycaemic load category. Promotes hyperinsulinaemia and insulin resistance.' },
        { factor: 'Sugar-sweetened beverages', evidence: 'Limited-Suggestive', detail: 'The Iowa Women\'s Health Study found 78% greater risk in women consuming the most sugar-sweetened beverages.' },
        { factor: 'Diets high in animal fat', evidence: 'Limited-Suggestive', detail: 'High-fat diets may increase circulating oestrogen levels, driving endometrial proliferation.' }
      ],
      keyMechanisms: [
        'Adipose tissue contains aromatase enzyme that converts androgens to oestrogen - more fat = more oestrogen = more endometrial proliferation',
        'Coffee may reduce endometrial cancer risk by improving insulin sensitivity and reducing circulating oestrogen levels',
        'Dietary fibre binds oestrogen in the intestine, promoting its excretion rather than reabsorption - lowering circulating levels',
        'Soy isoflavones act as selective oestrogen receptor modulators (SERMs), competing with stronger endogenous oestrogen at the receptor'
      ],
      sources: 'WCRF/AICR Third Expert Report (2018); CUP Endometrial Cancer Report 2013; Raglan O et al., Int J Mol Sci 2021'
    }
  },
  brain: {
    exercise: { risk: 'low', reduction: '10-15%', evidence: 'Limited evidence', data: 'Exercise may provide modest protection for brain cancer, primarily through improved immune function and reduced inflammation. Evidence is limited compared to other cancers.', mechanisms: ['Improved blood-brain barrier function', 'Reduced neuroinflammation', 'Enhanced immune surveillance', 'Improved cerebral blood flow'], recommendation: 'Regular moderate exercise for general health benefits' },
    epidemiology: { rank: '20th', newCases: '225', cumRisk: '0.26%', oneInX: '~1 in 385', lifetimeMale: 'Similar across sexes', lifetimeFemale: 'Similar across sexes', survival5yr: '~30-35%', ageOnset: 'Any age (bimodal: childhood 5-10 and adult 55-75)', medianAge: '~57-60 (adults)', stageAtDx: 'Not TNM staged; WHO Grade I-IV. Glioblastoma (Grade IV) is most common and lethal.', keyNotes: 'Relatively rare in Singapore. Uses WHO grading rather than traditional staging. Glioblastoma has median survival of ~12-18 months. Paediatric brain tumours are a distinct entity.', source: 'Singapore Cancer Registry 2022, GLOBOCAN 2022' },
    sleep: { risk: 'moderate', data: 'Sleep is critical for brain health and the glymphatic system, which clears waste from the brain. Disrupted sleep may impair the brain\'s ability to remove potentially harmful substances.', impact: 'The glymphatic system clears brain waste during sleep. Disrupted sleep impairs this process.', mechanisms: ['Glymphatic clearance during deep sleep', 'Neuroinflammation from sleep loss', 'Impaired DNA repair in brain cells', 'Melatonin\'s neuroprotective effects'] },
    age: { risk: 'moderate', data: 'Can occur at any age. Glioblastoma most common in older adults (65-74). Some types more common in children.' },
    gender: { risk: 'low', data: 'Glioblastoma slightly more common in men. Meningiomas more common in women. Overall, slight male predominance for malignant brain tumors.' },
    family: { risk: 'low', data: 'Most cases are sporadic. Rare genetic syndromes (NF1, NF2, Li-Fraumeni, tuberous sclerosis) increase risk. Family history plays limited role in most cases.' },
    medical: { risk: 'low', data: 'Limited evidence linking common conditions to brain cancer. Prior radiation therapy to the head increases risk. Immunosuppression may modestly increase risk.' },
    lifestyle: { risk: 'low', data: 'Few established lifestyle risk factors. Ionizing radiation is the only well-established environmental risk. Cell phone use research is inconclusive.' },
    sexual: { risk: 'none', data: 'No established link.' },
    infection: { risk: 'low', data: 'Limited evidence. Cytomegalovirus (CMV) has been detected in glioblastoma tumors, but whether it plays a causal role is debated. JC virus and SV40 have been investigated but evidence is inconclusive. Overall, infections are not considered a significant risk factor for brain cancer.' },
    exerciseGuide: {
      why: 'Exercise may provide modest protection (10-15%) for brain cancer through improved blood-brain barrier function, reduced neuroinflammation, and enhanced immune surveillance. Evidence is limited but general health benefits support regular activity.',
      bestTypes: ['Brisk walking - improves cerebral blood flow', 'Swimming - combines aerobic benefit with relaxation', 'Cycling - sustained activity for brain oxygenation', 'Tai Chi - combines movement with neurological benefits'],
      strengthFocus: 'Moderate strength training supports overall immune function and cerebral blood flow. Focus on consistent, moderate activity for general neuroprotective benefits.',
      weeklyPlan: [
        { day: 'Mon', activity: 'Brisk walk 30 min + light strength 15 min', type: 'Aerobic + Strength' },
        { day: 'Tue', activity: 'Swimming or cycling 30 min', type: 'Aerobic' },
        { day: 'Wed', activity: 'Tai Chi or yoga 35 min', type: 'Mind-Body' },
        { day: 'Thu', activity: 'Brisk walk 30 min', type: 'Aerobic' },
        { day: 'Fri', activity: 'Cycling or dancing 30 min', type: 'Aerobic' },
        { day: 'Sat', activity: 'Strength training 25 min + stretching', type: 'Strength + Flexibility' },
        { day: 'Sun', activity: 'Gentle walk, relaxation, active recovery', type: 'Light Activity' }
      ],
      keyFact: 'Exercise increases cerebral blood flow and enhances the blood-brain barrier, potentially improving immune surveillance of brain tissue.'
    },
    sleepGuide: {
      why: 'Sleep is critical for brain health through the glymphatic system - the brain\'s waste clearance mechanism that operates primarily during deep sleep. Disrupted sleep impairs the brain\'s ability to remove potentially harmful substances.',
      specificRisks: [
        { stat: 'Impaired', label: 'Glymphatic Clearance', desc: 'The brain\'s waste removal system operates mainly during deep sleep - disruption impairs clearance' },
        { stat: 'Increased', label: 'Neuroinflammation', desc: 'Sleep deprivation triggers inflammation in brain tissue that may promote abnormal cell growth' }
      ],
      keyMechanisms: ['The glymphatic system clears metabolic waste from the brain during deep sleep', 'Sleep deprivation increases neuroinflammation linked to abnormal cell growth', 'Melatonin has neuroprotective effects and supports brain cell DNA repair', 'Deep sleep enables critical DNA repair processes in brain cells'],
      keyFact: 'The brain\'s glymphatic waste clearance system is 10x more active during sleep than wakefulness - this is the brain\'s primary self-cleaning mechanism.'
    },
    exerciseMechanisms: [
      { title: 'Blood-Brain Barrier Function', desc: 'Exercise strengthens the blood-brain barrier, which controls what enters brain tissue. A healthier barrier improves immune cell access while blocking harmful substances.', keyFact: 'Exercise strengthens the brain\'s selective barrier' },
      { title: 'Cerebral Blood Flow', desc: 'Exercise increases blood flow to the brain by 15-25%, improving oxygen delivery and immune cell circulation through brain tissue for better surveillance.', keyFact: '15-25% increased cerebral blood flow during exercise' },
      { title: 'Reduced Neuroinflammation', desc: 'Chronic brain inflammation creates an environment conducive to abnormal cell growth. Exercise reduces neuroinflammatory markers and promotes a neuroprotective environment.', keyFact: 'Exercise shifts the brain toward an anti-inflammatory state' }
    ],
    sleepMechanisms: [
      { title: 'Glymphatic Waste Clearance', desc: 'During deep sleep, the brain\'s glymphatic system becomes 10x more active, flushing metabolic waste and potentially harmful substances from brain tissue. This is the brain\'s primary self-cleaning mechanism.', keyFact: '10x more active waste clearance during sleep vs wakefulness' },
      { title: 'Brain Cell DNA Repair', desc: 'Brain cells sustain thousands of DNA damage events daily. Deep sleep activates repair enzymes that fix this damage before it can lead to mutations driving tumor growth.', keyFact: 'Deep sleep stages 3-4 are when most brain DNA repair occurs' },
      { title: 'Melatonin Neuroprotection', desc: 'Melatonin crosses the blood-brain barrier and acts as a powerful neuroprotective antioxidant, protecting brain cells from oxidative damage that could lead to cancer-causing mutations.', keyFact: 'Melatonin crosses into the brain as a direct neuroprotectant' }
    ],
    dietGuide: {
      overview: 'Brain cancer (particularly glioma) has limited and often inconsistent dietary evidence. The WCRF/AICR did not formally review brain cancer. Ionising radiation remains the only confirmed environmental risk factor. Research is mostly observational with small case numbers.',
      protective: [
        { factor: 'Vegetables (especially dark green & orange)', evidence: 'Limited-Suggestive', detail: 'A 2022 meta-analysis (33 articles, 3.6 million controls) found higher vegetable intake significantly reduced glioma risk. Dark green leafy vegetables are rich in folate; orange vegetables are high in carotenoids.' },
        { factor: 'Dietary vitamin A/carotenoids', evidence: 'Limited-Suggestive', detail: 'A meta-analysis of 7 studies showed the highest dietary vitamin A category was associated with 20% reduced glioma risk (RR = 0.80).' },
        { factor: 'Healthy plant-based diet (hPDI)', evidence: 'Limited-Suggestive', detail: 'One case-control study found 68% lower odds of glioma with highest adherence to a healthy plant-based diet index.' },
        { factor: 'Fruits', evidence: 'Limited-Suggestive', detail: 'Some meta-analyses found a significant inverse association, though results are inconsistent across studies.' }
      ],
      risks: [
        { factor: 'Processed/cured meat', evidence: 'Limited-Suggestive', detail: 'N-nitroso compounds (NOCs) in processed and cured meats are known neurocarcinogens in animal models. High consumption may increase glioma risk.' },
        { factor: 'Western dietary pattern', evidence: 'Limited-Suggestive', detail: 'Diets high in refined grains, processed foods, and sugar may be associated with increased glioma risk.' },
        { factor: 'High glycaemic/insulinemic load', evidence: 'Limited-Suggestive', detail: 'Limited evidence suggests possible increased risk through insulin/IGF-1 pathways that promote cell growth.' }
      ],
      keyMechanisms: [
        'N-nitroso compounds from processed meat can cross the blood-brain barrier and act as direct neurocarcinogens',
        'Carotenoids and vitamin A derivatives protect brain cell DNA from oxidative damage through antioxidant activity',
        'Folate from dark leafy greens supports proper DNA methylation in brain cells, preventing aberrant gene activation',
        'The insulin/IGF-1 axis promoted by high glycaemic diets can cross the blood-brain barrier and stimulate brain cell proliferation'
      ],
      sources: 'Wen J et al., Front Nutr 2022; Han X et al., Front Nutr 2023; Izadi F et al., Sci Rep 2021'
    }
  },

};

const RISK_SCORE = { critical: 5, high: 4, moderate: 3, low: 2, none: 1, protective: 0 };
const RISK_LABEL_MAP = { 5: 'Critical', 4: 'High', 3: 'Moderate', 2: 'Low', 1: 'None', 0: 'Protective' };

const RISK_CHART_CATEGORIES = [
  { key: 'age', label: 'Age', color: '#6366F1' },
  { key: 'gender', label: 'Gender', color: '#8B5CF6' },
  { key: 'family', label: 'Family History', color: '#EC4899' },
  { key: 'medical', label: 'Medical', color: '#F59E0B' },
  { key: 'exercise', label: 'Exercise', color: '#3B82F6' },
  { key: 'sleep', label: 'Sleep', color: '#6366F1' },
  { key: 'sexual', label: 'Sexual Health', color: '#10B981' },
  { key: 'infection', label: 'Infection', color: '#EF4444' }
];

function getRiskChartData(cancerData) {
  return RISK_CHART_CATEGORIES.map(cat => {
    const d = cancerData[cat.key];
    const score = d ? (RISK_SCORE[d.risk] ?? 1) : 1;
    return { name: cat.label, score, risk: d?.risk || 'none', fill: cat.color };
  });
}

const CHART_BAR_COLORS = { 5: '#DC2626', 4: '#EA580C', 3: '#D97706', 2: '#16A34A', 1: '#94A3B8', 0: '#10B981' };

function RiskBarTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-md p-3 text-sm">
      <p className="font-bold text-gray-900">{d.name}</p>
      <p className="text-gray-600">Risk Level: <span className="font-semibold" style={{ color: CHART_BAR_COLORS[d.score] }}>{RISK_LABEL_MAP[d.score]}</span></p>
    </div>
  );
}

function RiskBadge({ level }) {
  const colors = RISK_COLORS[level] || RISK_COLORS.none;
  const labels = { critical: 'Critical', high: 'High', moderate: 'Moderate', low: 'Low', none: 'No Link', protective: 'Protective' };
  return (
    <span className={`${colors.badge} text-white text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wide`}>
      {labels[level]}
    </span>
  );
}

function SectionCard({ title, icon: Icon, children, defaultOpen = false, accentColor = 'blue', riskLevel }) {
  const [open, setOpen] = React.useState(defaultOpen);
  const riskBorderColors = { critical: 'border-l-red-500', high: 'border-l-orange-500', moderate: 'border-l-yellow-500', low: 'border-l-green-500', none: 'border-l-gray-400', protective: 'border-l-emerald-500' };
  const borderClass = riskLevel ? `border-l-4 ${riskBorderColors[riskLevel] || ''}` : '';
  return (
    <div className={`border rounded-lg overflow-hidden transition-all duration-200 ${borderClass} ${open ? 'shadow-md border-gray-300' : 'border-gray-200 hover:border-gray-300'}`}>
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors">
        <div className="flex items-center gap-3">
          {Icon && <Icon className={`w-6 h-6 text-${accentColor}-600`} />}
          <span className="font-semibold text-base text-gray-800">{title}</span>
          {riskLevel && <RiskBadge level={riskLevel} />}
        </div>
        {open ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
      </button>
      {open && <div className="px-5 pb-5 border-t border-gray-100">{children}</div>}
    </div>
  );
}

function CancerPreventionDashboard() {
  const [selectedCancer, setSelectedCancer] = React.useState('colon');
  const [mainTab, setMainTab] = React.useState('overview');
  const [guideSubTab, setGuideSubTab] = React.useState('exercise');
  const [expandedOverview, setExpandedOverview] = React.useState({ exercise: false, sleep: false, diet: false });
  const cancer = CANCER_TYPES.find(c => c.id === selectedCancer);
  const data = CANCER_DATA[selectedCancer];

  const riskCategories = [
    { key: 'exercise', label: 'Exercise Impact', icon: Dumbbell },
    { key: 'sleep', label: 'Sleep Impact', icon: Moon },
    { key: 'age', label: 'Age-Related Risk', icon: Calendar },
    { key: 'gender', label: 'Gender Differences', icon: Users },
    { key: 'family', label: 'Family History', icon: Dna },
    { key: 'medical', label: 'Medical Conditions', icon: Heart },
    { key: 'lifestyle', label: 'Lifestyle Factors', icon: Activity },
    { key: 'sexual', label: 'Sexual Health', icon: Info },
    { key: 'infection', label: 'Infection', icon: AlertTriangle }
  ];

  return (
    <div className="min-h-screen bg-white">

      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 leading-tight">Cancer Prevention Dashboard</h1>
                <p className="text-xs text-gray-500">Evidence-based risk factors & prevention strategies</p>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-1 text-xs">
              <span className="px-2 py-1 rounded-full bg-red-50 text-red-700 font-medium">Critical</span>
              <span className="px-2 py-1 rounded-full bg-orange-50 text-orange-700 font-medium">High</span>
              <span className="px-2 py-1 rounded-full bg-yellow-50 text-yellow-700 font-medium">Moderate</span>
              <span className="px-2 py-1 rounded-full bg-green-50 text-green-700 font-medium">Low</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex flex-col gap-5">

          <nav className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2.5">
            {CANCER_TYPES.map(c => (
              <button
                key={c.id}
                onClick={() => { setSelectedCancer(c.id); setMainTab('overview'); setExpandedOverview({ exercise: false, sleep: false, diet: false }); }}
                className={`flex flex-col items-center gap-2 px-3 py-4 rounded-lg font-medium transition-all duration-150 ${
                  selectedCancer === c.id
                    ? 'bg-gray-900 text-white shadow-md'
                    : 'bg-white text-gray-600 hover:bg-gray-50 hover:text-gray-900 border border-gray-200'
                }`}
              >
                <span className="text-3xl md:text-4xl">
                  {CUSTOM_ICONS[c.icon] ? React.createElement(CUSTOM_ICONS[c.icon]) : c.icon}
                </span>
                <span className="text-sm md:text-base text-center leading-tight">{c.name}</span>
              </button>
            ))}
          </nav>

          <main className="min-w-0">
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-3">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                  {cancer.fullName}
                </h2>
              </div>

              <div className="flex gap-1.5 p-1.5 bg-gray-100 rounded-lg w-fit">
                {[
                  { id: 'overview', label: 'Risk Overview', icon: AlertTriangle },
                  { id: 'guides', label: 'Exercise & Sleep Guides', icon: BookOpen },
                  { id: 'mechanisms', label: 'How It Works', icon: Brain }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setMainTab(tab.id)}
                    className={`flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold transition-all duration-200 ${
                      mainTab === tab.id
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <tab.icon className="w-5 h-5" />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {mainTab === 'overview' && (
              <div className="space-y-5">
                <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
                  <div className="bg-gray-900 px-6 py-4">
                    <h3 className="font-bold text-white text-lg flex items-center gap-2">
                      <Activity className="w-5 h-5" />
                      {cancer.fullName} in Singapore
                    </h3>
                    <p className="text-gray-400 text-sm mt-0.5">Incidence, onset, and diagnosis - Singapore Cancer Registry 2022</p>
                  </div>
                  <div className="p-5">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-5">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">{data.epidemiology.oneInX}</div>
                        <div className="text-xs text-gray-500 mt-1">Lifetime Risk</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">{data.epidemiology.medianAge}</div>
                        <div className="text-xs text-gray-500 mt-1">Median Age at Diagnosis</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">{data.epidemiology.stageAtDx.split('(')[0].trim()}</div>
                        <div className="text-xs text-gray-500 mt-1">Typical Stage at Diagnosis</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">{data.epidemiology.survival5yr}</div>
                        <div className="text-xs text-gray-500 mt-1">5-Year Survival</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Calendar className="w-4 h-4 text-gray-500" />
                          <span className="text-xs font-semibold text-gray-700">Age of Onset</span>
                        </div>
                        <p className="text-sm text-gray-800">{data.epidemiology.ageOnset}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Info className="w-4 h-4 text-gray-500" />
                          <span className="text-xs font-semibold text-gray-700">Stage at Diagnosis</span>
                        </div>
                        <p className="text-sm text-gray-800">{data.epidemiology.stageAtDx}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Users className="w-4 h-4 text-gray-500" />
                          <span className="text-xs font-semibold text-gray-700">Incidence</span>
                        </div>
                        <p className="text-sm text-gray-800">{data.epidemiology.newCases} new cases (2022) - Rank: {data.epidemiology.rank}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="w-4 h-4 text-gray-500" />
                          <span className="text-xs font-semibold text-gray-700">Cumulative Risk</span>
                        </div>
                        <p className="text-sm text-gray-800">{data.epidemiology.cumRisk} - Male: {data.epidemiology.lifetimeMale}, Female: {data.epidemiology.lifetimeFemale}</p>
                      </div>
                    </div>
                    {data.epidemiology.keyNotes && (
                      <div className="mt-3 bg-blue-50 border-l-4 border-blue-400 p-3 rounded-r-lg">
                        <p className="text-sm text-blue-900">{data.epidemiology.keyNotes}</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Exercise Protection - Expandable */}
                  <div className={`rounded-lg overflow-hidden transition-all duration-200 border ${expandedOverview.exercise ? 'shadow-md border-blue-300' : 'border-blue-200 hover:border-blue-300'}`}>
                    <button onClick={() => setExpandedOverview(p => ({ ...p, exercise: !p.exercise }))} className="w-full bg-blue-600 p-6 text-white text-left hover:bg-blue-700 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Dumbbell className="w-6 h-6 text-blue-200" />
                            <span className="text-white text-xl font-bold">Exercise</span>
                            <RiskBadge level={data.exercise.risk} />
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-4xl font-bold">{data.exercise.reduction}</div>
                            <div>
                              <div className="text-blue-200 text-base">Risk Reduction</div>
                              <div className="text-sm text-blue-100 mt-1">Evidence: {data.exercise.evidence}</div>
                            </div>
                          </div>
                        </div>
                        {expandedOverview.exercise ? <ChevronUp className="w-5 h-5 text-blue-200 flex-shrink-0" /> : <ChevronDown className="w-5 h-5 text-blue-200 flex-shrink-0" />}
                      </div>
                    </button>
                    {expandedOverview.exercise && (
                      <div className="p-6 bg-white border-t border-blue-200">
                        <p className="text-base text-gray-700 leading-relaxed mb-4">{data.exercise.data}</p>
                        <div className="mb-4">
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Key Mechanisms</p>
                          <div className="flex flex-wrap gap-2">
                            {data.exercise.mechanisms.map((m, i) => (
                              <span key={i} className="text-sm bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full">{m}</span>
                            ))}
                          </div>
                        </div>
                        <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
                          <p className="text-base text-blue-800"><strong>Recommendation:</strong> {data.exercise.recommendation}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Sleep Impact - Expandable */}
                  <div className={`rounded-lg overflow-hidden transition-all duration-200 border ${expandedOverview.sleep ? 'shadow-md border-indigo-300' : 'border-indigo-200 hover:border-indigo-300'}`}>
                    <button onClick={() => setExpandedOverview(p => ({ ...p, sleep: !p.sleep }))} className="w-full bg-indigo-600 p-6 text-white text-left hover:bg-indigo-700 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Moon className="w-6 h-6 text-indigo-200" />
                            <span className="text-white text-xl font-bold">Sleep</span>
                            <RiskBadge level={data.sleep.risk} />
                          </div>
                          <div className="text-base text-indigo-100 leading-relaxed">{data.sleep.impact}</div>
                        </div>
                        {expandedOverview.sleep ? <ChevronUp className="w-5 h-5 text-indigo-200 flex-shrink-0 ml-3" /> : <ChevronDown className="w-5 h-5 text-indigo-200 flex-shrink-0 ml-3" />}
                      </div>
                    </button>
                    {expandedOverview.sleep && (
                      <div className="p-6 bg-white border-t border-indigo-200">
                        <p className="text-base text-gray-700 leading-relaxed mb-4">{data.sleep.data}</p>
                        <div>
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Key Mechanisms</p>
                          <div className="flex flex-wrap gap-2">
                            {data.sleep.mechanisms.map((m, i) => (
                              <span key={i} className="text-sm bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full">{m}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Dietary Factors - Expandable */}
                  <div className={`rounded-lg overflow-hidden transition-all duration-200 border ${expandedOverview.diet ? 'shadow-md border-green-300' : 'border-green-200 hover:border-green-300'}`}>
                    <button onClick={() => setExpandedOverview(p => ({ ...p, diet: !p.diet }))} className="w-full bg-green-700 p-6 text-white text-left hover:bg-green-800 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Apple className="w-6 h-6 text-green-200" />
                            <span className="text-white text-xl font-bold">Diet</span>
                          </div>
                          <p className="text-sm text-green-100 leading-relaxed mb-4">{data.dietGuide.overview}</p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <p className="text-xs font-semibold text-green-300 uppercase tracking-wide mb-1.5">Reduces Risk</p>
                              <div className="space-y-1">
                                {data.dietGuide.protective.map((item, i) => (
                                  <div key={i} className="flex items-center gap-1.5">
                                    <CheckCircle className="w-3.5 h-3.5 text-green-300 flex-shrink-0" />
                                    <span className="text-sm text-green-100">{item.factor}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-red-300 uppercase tracking-wide mb-1.5">Increases Risk</p>
                              <div className="space-y-1">
                                {data.dietGuide.risks.map((item, i) => (
                                  <div key={i} className="flex items-center gap-1.5">
                                    <AlertTriangle className="w-3.5 h-3.5 text-red-300 flex-shrink-0" />
                                    <span className="text-sm text-green-100">{item.factor}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                        {expandedOverview.diet ? <ChevronUp className="w-5 h-5 text-green-200 flex-shrink-0 ml-3" /> : <ChevronDown className="w-5 h-5 text-green-200 flex-shrink-0 ml-3" />}
                      </div>
                    </button>
                    {expandedOverview.diet && (
                      <div className="p-6 bg-white border-t border-green-200">
                        <div className="mb-5">
                          <p className="text-xs font-semibold text-green-700 uppercase tracking-wide mb-2">Reduces Risk - Details</p>
                          <div className="space-y-2">
                            {data.dietGuide.protective.map((item, i) => (
                              <div key={i} className="flex items-start gap-2 p-3 bg-green-50 rounded-lg">
                                <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="text-sm font-semibold text-gray-800">{item.factor}</span>
                                    <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${
                                      item.evidence === 'Convincing' ? 'bg-green-200 text-green-900' :
                                      item.evidence === 'Probable' ? 'bg-blue-200 text-blue-900' :
                                      'bg-gray-200 text-gray-700'
                                    }`}>{item.evidence}</span>
                                  </div>
                                  {item.detail && <p className="text-xs text-gray-600 leading-relaxed">{item.detail}</p>}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-red-700 uppercase tracking-wide mb-2">Increases Risk - Details</p>
                          <div className="space-y-2">
                            {data.dietGuide.risks.map((item, i) => (
                              <div key={i} className="flex items-start gap-2 p-3 bg-red-50 rounded-lg">
                                <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="text-sm font-semibold text-gray-800">{item.factor}</span>
                                    <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${
                                      item.evidence === 'Convincing' ? 'bg-red-200 text-red-900' :
                                      item.evidence === 'Probable' ? 'bg-orange-200 text-orange-900' :
                                      'bg-gray-200 text-gray-700'
                                    }`}>{item.evidence}</span>
                                  </div>
                                  {item.detail && <p className="text-xs text-gray-600 leading-relaxed">{item.detail}</p>}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
                  <h3 className="font-bold text-gray-900 text-lg mb-1 flex items-center gap-2">
                    <TrendingUp className="w-6 h-6 text-gray-700" />
                    Risk Factor Profile: {cancer.fullName}
                  </h3>
                  <p className="text-sm text-gray-500 mb-4">Relative risk level by category - higher bars indicate greater risk contribution</p>
                  <div style={{ height: 340 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={getRiskChartData(data)} margin={{ left: 0, right: 10, top: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                        <XAxis dataKey="name" fontSize={12} tick={{ fill: '#475569' }} angle={-35} textAnchor="end" height={75} interval={0} />
                        <YAxis domain={[0, 5]} ticks={[1, 2, 3, 4, 5]} tickFormatter={v => RISK_LABEL_MAP[v] || ''} fontSize={11} tick={{ fill: '#64748B' }} width={75} />
                        <Tooltip content={<RiskBarTooltip />} cursor={{ fill: '#f1f5f9' }} />
                        <Bar dataKey="score" radius={[8, 8, 0, 0]} barSize={42}>
                          {getRiskChartData(data).map((entry, idx) => (
                            <Cell key={idx} fill={CHART_BAR_COLORS[entry.score]} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex flex-wrap gap-4 mt-4 justify-center">
                    {[
                      { label: 'Critical', color: '#DC2626' },
                      { label: 'High', color: '#EA580C' },
                      { label: 'Moderate', color: '#D97706' },
                      { label: 'Low', color: '#16A34A' },
                      { label: 'None / No Link', color: '#94A3B8' }
                    ].map(item => (
                      <div key={item.label} className="flex items-center gap-1.5">
                        <div className="w-3.5 h-3.5 rounded" style={{ backgroundColor: item.color }} />
                        <span className="text-sm text-gray-600 font-medium">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <h3 className="font-bold text-gray-900 text-xl pt-3">All Risk Factors</h3>

                <div className="space-y-4">
                  {riskCategories.filter(c => c.key !== 'exercise' && c.key !== 'sleep').map(cat => {
                    const catData = data[cat.key];
                    if (!catData) return null;
                    const colors = RISK_COLORS[catData.risk] || RISK_COLORS.none;
                    return (
                      <SectionCard key={cat.key} title={cat.label} icon={cat.icon} accentColor="slate" riskLevel={catData.risk}>
                        <div className="pt-3">
                          <p className="text-base text-gray-700 leading-relaxed">{catData.data}</p>
                          {catData.source && (
                            <p className="text-xs text-gray-400 mt-2">Source: {catData.source}</p>
                          )}
                        </div>
                      </SectionCard>
                    );
                  })}
                </div>
              </div>
            )}

            {mainTab === 'guides' && (
              <div className="space-y-5">
                <div className="flex gap-1.5 p-1.5 bg-gray-100 rounded-lg w-fit flex-wrap">
                  {[
                    { id: 'exercise', label: `Exercise & ${cancer.name}`, icon: Dumbbell },
                    { id: 'sleep', label: `Sleep & ${cancer.name}`, icon: Moon },
                    { id: 'diet', label: `Diet & ${cancer.name}`, icon: Apple }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setGuideSubTab(tab.id)}
                      className={`flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold transition-all ${
                        guideSubTab === tab.id
                          ? 'bg-white text-gray-900 shadow-sm'
                          : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      <tab.icon className="w-5 h-5" />
                      {tab.label}
                    </button>
                  ))}
                </div>

                {guideSubTab === 'exercise' && (
                  <div className="space-y-5">
                    <div className="bg-blue-600 rounded-lg p-7 text-white shadow-md">
                      <h3 className="text-2xl font-bold mb-2">Exercise & {cancer.fullName}</h3>
                      <p className="text-blue-100 text-base leading-relaxed">{data.exerciseGuide.why}</p>
                      <div className="mt-4 flex items-center gap-3">
                        <span className="bg-white/20 rounded-lg px-4 py-2 text-xl font-bold">{data.exercise.reduction}</span>
                        <span className="text-blue-200 text-sm">Risk Reduction - {data.exercise.evidence}</span>
                      </div>
                    </div>

                    <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
                      <h4 className="font-bold text-gray-900 mb-3">How Exercise Protects Against {cancer.fullName}</h4>
                      <div className="space-y-2">
                        {data.exercise.mechanisms.map((m, i) => (
                          <div key={i} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                            <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-gray-800">{m}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
                      <h4 className="font-bold text-gray-900 mb-1">Recommended for {cancer.fullName} Prevention</h4>
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-3 mb-4">
                        <p className="text-base font-semibold text-blue-900">{data.exercise.recommendation}</p>
                      </div>
                      <h5 className="font-semibold text-gray-800 mb-3 text-sm">Best Exercise Types for {cancer.name}</h5>
                      <div className="space-y-2">
                        {data.exerciseGuide.bestTypes.map((t, i) => (
                          <div key={i} className="flex items-start gap-2 text-sm text-gray-700">
                            <CheckCircle className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                            {t}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
                      <h4 className="font-bold text-gray-900 mb-1">Strength Training for {cancer.name}</h4>
                      <p className="text-sm text-gray-600 mt-2">{data.exerciseGuide.strengthFocus}</p>
                    </div>

                    <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
                      <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <Target className="w-5 h-5 text-green-600" />
                        Weekly Plan for {cancer.name} Prevention
                      </h4>
                      <div className="space-y-2">
                        {data.exerciseGuide.weeklyPlan.map((day, i) => (
                          <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50">
                            <span className="text-sm font-bold text-gray-900 w-12 flex-shrink-0">{day.day}</span>
                            <div className="flex-1">
                              <p className="text-sm text-gray-700">{day.activity}</p>
                              <p className="text-xs text-gray-500 mt-0.5">{day.type}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <div className="flex items-start gap-2">
                        <Zap className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-semibold text-green-900">Key Fact</p>
                          <p className="text-sm text-green-800 mt-1">{data.exerciseGuide.keyFact}</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-semibold text-amber-900">Safety Note</p>
                          <p className="text-sm text-amber-800 mt-1">Consult your healthcare provider before starting a new exercise program, especially if you have existing health conditions. Start slowly and listen to your body.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {guideSubTab === 'sleep' && (
                  <div className="space-y-5">
                    <div className="bg-indigo-600 rounded-lg p-7 text-white shadow-md">
                      <h3 className="text-2xl font-bold mb-2">Sleep & {cancer.fullName}</h3>
                      <p className="text-indigo-100 text-base leading-relaxed">{data.sleepGuide.why}</p>
                      <div className="mt-4 bg-white/20 rounded-lg px-4 py-2 inline-block">
                        <span className="text-sm font-medium">{data.sleep.impact}</span>
                      </div>
                    </div>

                    <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
                      <h4 className="font-bold text-gray-900 mb-3">How Sleep Protects Against {cancer.fullName}</h4>
                      <div className="space-y-2">
                        {data.sleepGuide.keyMechanisms.map((m, i) => (
                          <div key={i} className="flex items-start gap-3 p-3 bg-indigo-50 rounded-lg">
                            <CheckCircle className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-gray-800">{m}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
                      <h4 className="font-bold text-gray-900 mb-3">{cancer.name}-Specific Sleep Risks</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {data.sleepGuide.specificRisks.map((risk, i) => (
                          <div key={i} className="bg-orange-50 rounded-lg p-4 border border-orange-200">
                            <p className="font-bold text-orange-800 text-lg">{risk.stat}</p>
                            <p className="text-sm text-orange-700 font-medium">{risk.label}</p>
                            <p className="text-xs text-orange-600 mt-1">{risk.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
                      <h4 className="font-bold text-gray-900 mb-1">Optimal Sleep Duration</h4>
                      <p className="text-sm text-gray-600 mb-4">Both too little and too much sleep increase cancer risk</p>
                      <div className="grid grid-cols-4 gap-2">
                        {[
                          { hours: '<6 hrs', risk: 'High Risk', color: 'bg-red-50 text-red-800 border-red-200' },
                          { hours: '6-7 hrs', risk: 'Moderate', color: 'bg-yellow-50 text-yellow-800 border-yellow-200' },
                          { hours: '7-8 hrs', risk: 'Optimal', color: 'bg-green-50 text-green-800 border-green-200' },
                          { hours: '>9 hrs', risk: 'Elevated', color: 'bg-yellow-50 text-yellow-800 border-yellow-200' }
                        ].map((s, i) => (
                          <div key={i} className={`${s.color} border rounded-lg p-3 text-center`}>
                            <div className="text-lg font-bold">{s.hours}</div>
                            <div className="text-xs font-medium mt-1">{s.risk}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <div className="flex items-start gap-2">
                        <Zap className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-semibold text-green-900">Key Fact</p>
                          <p className="text-sm text-green-800 mt-1">{data.sleepGuide.keyFact}</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-semibold text-red-900">Night Shift Work Warning</p>
                          <p className="text-sm text-red-800 mt-1">The WHO classifies night shift work as a <strong>Group 2A probable carcinogen</strong>. If you work nights, discuss additional screening with your doctor.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {guideSubTab === 'diet' && (
                  <div className="space-y-5">
                    <div className="bg-green-700 rounded-lg p-7 text-white shadow-md">
                      <h3 className="text-2xl font-bold mb-2">Diet & {cancer.fullName}</h3>
                      <p className="text-green-100 text-base leading-relaxed">{data.dietGuide.overview}</p>
                    </div>

                    <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
                      <h4 className="font-bold text-gray-900 mb-1 flex items-center gap-2">
                        <Leaf className="w-5 h-5 text-green-600" />
                        Protective Dietary Factors
                      </h4>
                      <p className="text-sm text-gray-500 mb-4">Foods and patterns that may reduce {cancer.name.toLowerCase()} cancer risk</p>
                      <div className="space-y-3">
                        {data.dietGuide.protective.map((item, i) => (
                          <div key={i} className="bg-green-50 rounded-lg p-4 border border-green-200">
                            <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                              <span className="font-semibold text-gray-900 text-sm">{item.factor}</span>
                              <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                                item.evidence === 'Convincing' ? 'bg-green-200 text-green-900' :
                                item.evidence === 'Probable' ? 'bg-blue-200 text-blue-900' :
                                'bg-gray-200 text-gray-700'
                              }`}>{item.evidence}</span>
                            </div>
                            <p className="text-sm text-gray-700 leading-relaxed">{item.detail}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
                      <h4 className="font-bold text-gray-900 mb-1 flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-red-500" />
                        Dietary Risk Factors
                      </h4>
                      <p className="text-sm text-gray-500 mb-4">Foods and patterns that may increase {cancer.name.toLowerCase()} cancer risk</p>
                      <div className="space-y-3">
                        {data.dietGuide.risks.map((item, i) => (
                          <div key={i} className="bg-red-50 rounded-lg p-4 border border-red-200">
                            <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                              <span className="font-semibold text-gray-900 text-sm">{item.factor}</span>
                              <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                                item.evidence === 'Convincing' ? 'bg-red-200 text-red-900' :
                                item.evidence === 'Probable' ? 'bg-orange-200 text-orange-900' :
                                'bg-gray-200 text-gray-700'
                              }`}>{item.evidence}</span>
                            </div>
                            <p className="text-sm text-gray-700 leading-relaxed">{item.detail}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
                      <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <Dna className="w-5 h-5 text-indigo-600" />
                        How Diet Affects {cancer.name} Cancer - Key Mechanisms
                      </h4>
                      <div className="space-y-2">
                        {data.dietGuide.keyMechanisms.map((m, i) => (
                          <div key={i} className="flex items-start gap-3 p-3 bg-indigo-50 rounded-lg">
                            <div className="w-6 h-6 rounded-full bg-indigo-200 text-indigo-800 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">{i + 1}</div>
                            <span className="text-sm text-gray-800 leading-relaxed">{m}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                      <h4 className="font-bold text-gray-900 mb-2 text-sm">Evidence Grading System</h4>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-green-200 text-green-900">Convincing - strong causal evidence</span>
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-200 text-blue-900">Probable - likely causal</span>
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-gray-200 text-gray-700">Limited-Suggestive - some evidence</span>
                      </div>
                      <p className="text-xs text-gray-500">{data.dietGuide.sources}</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {mainTab === 'mechanisms' && (
              <div className="space-y-5">
                <div className="bg-gray-900 rounded-lg p-7 text-white shadow-md">
                  <h3 className="text-2xl font-bold mb-2">How Exercise & Sleep Prevent {cancer.fullName}</h3>
                  <p className="text-gray-300 text-base">Understanding the biological mechanisms through which exercise and sleep specifically protect against {cancer.name.toLowerCase()} cancer development.</p>
                </div>

                <h3 className="font-bold text-gray-900 text-xl flex items-center gap-2 pt-2">
                  <Dumbbell className="w-6 h-6 text-blue-600" />
                  Exercise Mechanisms for {cancer.name} ({data.exerciseMechanisms.length})
                </h3>

                {data.exerciseMechanisms.map((mech, i) => (
                  <div key={i} className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-sm font-bold flex-shrink-0">{i + 1}</div>
                      <h4 className="font-bold text-gray-900 text-base pt-1">{mech.title}</h4>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed mb-3">{mech.desc}</p>
                    <div className="bg-blue-50 border-l-4 border-blue-500 p-3 rounded">
                      <p className="text-sm text-blue-800"><strong>Key Fact:</strong> {mech.keyFact}</p>
                    </div>
                  </div>
                ))}

                <h3 className="font-bold text-gray-900 text-xl flex items-center gap-2 pt-3">
                  <Moon className="w-6 h-6 text-indigo-600" />
                  Sleep Mechanisms for {cancer.name} ({data.sleepMechanisms.length})
                </h3>

                {data.sleepMechanisms.map((mech, i) => (
                  <div key={i} className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-sm font-bold flex-shrink-0">{i + 1}</div>
                      <h4 className="font-bold text-gray-900 text-base pt-1">{mech.title}</h4>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed mb-3">{mech.desc}</p>
                    <div className="bg-indigo-50 border-l-4 border-indigo-500 p-3 rounded">
                      <p className="text-sm text-indigo-800"><strong>Key Fact:</strong> {mech.keyFact}</p>
                    </div>
                  </div>
                ))}

                <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
                  <h4 className="font-bold text-gray-900 mb-3">Combined Protection for {cancer.name}</h4>
                  <p className="text-sm text-gray-700 leading-relaxed mb-3">Exercise and sleep work through complementary mechanisms against {cancer.name.toLowerCase()} cancer. Exercise provides active daytime protection while sleep enables overnight repair and immune surveillance - together creating 24-hour protection.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="bg-white rounded-lg p-3 border border-gray-200 text-center">
                      <Dumbbell className="w-6 h-6 text-blue-600 mx-auto mb-1" />
                      <p className="text-xs font-semibold text-gray-800">Exercise</p>
                      <p className="text-xs text-gray-600">{data.exercise.reduction} risk reduction</p>
                    </div>
                    <div className="bg-white rounded-lg p-3 border border-gray-200 text-center">
                      <span className="text-2xl">+</span>
                    </div>
                    <div className="bg-white rounded-lg p-3 border border-gray-200 text-center">
                      <Moon className="w-6 h-6 text-indigo-600 mx-auto mb-1" />
                      <p className="text-xs font-semibold text-gray-800">Sleep</p>
                      <p className="text-xs text-gray-600">Nighttime repair & defense</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      <footer className="mt-8 border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="text-center">
            <p className="text-xs text-gray-500 max-w-2xl mx-auto"><strong>Sources:</strong> American Cancer Society, CDC, National Cancer Institute, WHO/IARC, PMC/PubMed Research Articles, Nature Reviews (2020-2025)</p>
            <p className="text-xs text-gray-400 mt-2"><strong>Disclaimer:</strong> This dashboard is for educational purposes only. Individual risk varies. Consult healthcare providers for personalized assessment and screening recommendations.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default CancerPreventionDashboard;
