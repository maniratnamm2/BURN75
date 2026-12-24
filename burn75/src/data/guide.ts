export interface Source {
  label: string;
  url: string;
}

export interface GuideSection {
  title: string;
  points: { text: string; sources?: number[] }[];
}

export const sources: Source[] = [
  { label: "ACSM position stand: physical activity for weight loss (2009)", url: "https://pubmed.ncbi.nlm.nih.gov/19127177/" },
  { label: "ACSM position stand: weight-loss strategies (2001)", url: "https://pubmed.ncbi.nlm.nih.gov/11740312/" },
  { label: "NHS: physical activity guidelines for adults", url: "https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-for-adults-aged-19-to-64/" },
  { label: "ACSM position stand: progression in resistance training (2009)", url: "https://doi.org/10.1249/mss.0b013e3181915670" },
  { label: "Wewege et al. 2017: interval vs steady training for fat loss", url: "https://onlinelibrary.wiley.com/doi/10.1111/obr.12532" },
  { label: "Keating et al. 2017: interval vs continuous training and body fat", url: "https://pubmed.ncbi.nlm.nih.gov/28513103/" },
  { label: "Ding et al. 2025: daily steps and health outcomes", url: "https://www.thelancet.com/journals/lanpub/article/PIIS2468-2667%2825%2900164-1/fulltext" },
  { label: "Bell et al. 2023: expert consensus on deload weeks", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10511399/" },
  { label: "CDC: steps for losing weight", url: "https://www.cdc.gov/healthy-weight-growth/losing-weight/" },
  { label: "ISSN position stand: protein and exercise (2017)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5477153/" },
  { label: "BMJ Open Sport & Exercise Medicine 2025: resistance exercise during dietary weight loss", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12406911/" },
  { label: "Nedeltcheva et al. 2010: short sleep and fat loss", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2951287/" },
  { label: "AASM: adult sleep duration advisory", url: "https://aasm.org/advocacy/position-statements/adult-sleep-duration-health-advisory/" },
  { label: "NHS: water, drinks and hydration", url: "https://www.nhs.uk/live-well/eat-well/food-guidelines-and-food-labels/water-drinks-nutrition/" },
  { label: "Riebe et al. 2015: ACSM pre-exercise health screening", url: "https://doi.org/10.1249/mss.0000000000000664" },
  { label: "Mayo Clinic: how to warm up and cool down", url: "https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/exercise/art-20045517" },
  { label: "NHS: how to warm up before exercising", url: "https://www.nhs.uk/live-well/exercise/how-to-warm-up-before-exercising/" },
  { label: "NHS: chest pain", url: "https://www.nhs.uk/symptoms/chest-pain/" },
];

export const guideSections: GuideSection[] = [
  {
    title: "Why the plan looks like this",
    points: [
      { text: "Three full-body strength sessions a week on non-consecutive days. That is the range recommended for beginners moving to intermediate.", sources: [4, 3] },
      { text: "Lifting while you diet does not change how much weight you lose, but it protects your muscle so more of the loss is fat.", sources: [11] },
      { text: "Cardio starts at about 150 minutes a week and climbs past 220. Larger weight loss is linked to more than 250 minutes a week.", sources: [1] },
      { text: "Steady cardio is the base, with intervals added from phase 2. Both give similar fat loss; intervals just take less time.", sources: [5, 6] },
      { text: "Week 6 is a deload: half the sets and an easier effort. Coaches typically schedule one every 4-6 weeks.", sources: [8] },
      { text: "Add 2-10% weight once you can do one or two reps more than the target on every set.", sources: [4] },
    ],
  },
  {
    title: "Food: where most of the fat loss comes from",
    points: [
      { text: "Eat roughly 500 calories a day below what you burn. That deficit, not the workout, is the main driver of weight loss.", sources: [2] },
      { text: "Aim for 1.6-2.0 g of protein per kg of bodyweight each day, split into meals of 20-40 g.", sources: [10] },
      { text: "Exercise without changing how you eat tends to remove only 1-1.5 kg of fat.", sources: [6] },
      { text: "Drink 6-8 glasses of fluid a day, more when you sweat. Pale yellow urine is the target.", sources: [14] },
    ],
  },
  {
    title: "Sleep and daily movement",
    points: [
      { text: "Sleep at least 7 hours a night.", sources: [13] },
      { text: "In a small two-week study, dieters sleeping 5.5 hours lost 55% less fat than those sleeping 8.5 hours on the same calories.", sources: [12] },
      { text: "Walk 7,000-10,000 steps a day, including rest days. The 7,000 figure comes from health research rather than fat-loss trials.", sources: [7] },
    ],
  },
  {
    title: "What to expect in 75 days",
    points: [
      { text: "A safe, lasting pace is 0.5-1 kg a week. People who lose gradually are more likely to keep it off.", sources: [9] },
      { text: "Over 75 days that makes 3-8 kg typical when training and eating are both consistent. The first week often shows extra loss from water." },
      { text: "Losing even 5% of your bodyweight improves blood pressure, cholesterol and blood sugar.", sources: [9] },
      { text: "Expect to be visibly stronger: most people roughly double their starting weights on the main lifts by day 75 because they start light. Results vary from person to person." },
    ],
  },
  {
    title: "Stay safe",
    points: [
      { text: "See a doctor before starting if you have heart, kidney or metabolic disease such as diabetes, symptoms of these, or have not exercised in a long time.", sources: [15, 3] },
      { text: "Also check first if you are pregnant, injured or on medication that affects heart rate or blood pressure." },
      { text: "Warm up for at least 6 minutes, then do one or two light sets of your first lift.", sources: [17, 16] },
      { text: "Cool down with a few minutes of easy movement to let your heart rate settle.", sources: [16] },
      { text: "Stop and call emergency services for chest pain or pressure that does not pass, pain spreading to the arm, neck, jaw or back, or chest pain with sweating, nausea or breathlessness.", sources: [18] },
      { text: "Stop the exercise if you feel faint or get sharp joint pain. Tired, burning muscles are normal; sharp pain is not." },
    ],
  },
];
