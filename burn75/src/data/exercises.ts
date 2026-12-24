export type ExerciseCategory = "Lower body" | "Push" | "Pull" | "Core" | "Conditioning";

export interface Mistake {
  mistake: string;
  fix: string;
}

export interface Exercise {
  slug: string;
  name: string;
  category: ExerciseCategory;
  equipment: string;
  muscles: string[];
  summary: string;
  steps: string[];
  mistakes: Mistake[];
  boosts: string[];
  easier?: string;
}

export const exercises: Exercise[] = [
  {
    slug: "goblet-squat",
    name: "Goblet Squat",
    category: "Lower body",
    equipment: "Dumbbell or kettlebell",
    muscles: ["Quads", "Glutes", "Core"],
    summary:
      "The best squat to learn first. Holding the weight in front keeps your chest tall and teaches depth safely.",
    steps: [
      "Hold one dumbbell upright against your chest, elbows tucked, feet shoulder-width with toes turned out slightly.",
      "Take a breath, brace your stomach, and sit down between your hips as your knees travel forward over your toes.",
      "Go as deep as you can while your heels stay flat and your chest stays tall. Elbows end up inside your knees.",
      "Push the floor away through your whole foot and stand up fully, squeezing your glutes at the top.",
    ],
    mistakes: [
      { mistake: "Knees caving inward on the way up", fix: "Push your knees out in line with your toes the whole rep." },
      { mistake: "Heels lifting off the floor", fix: "Keep weight over mid-foot; widen your stance slightly or work on ankle mobility." },
      { mistake: "Chest dropping and back rounding at the bottom", fix: "Keep the weight glued to your chest and only go as deep as you can stay tall." },
    ],
    boosts: [
      "Lower for 3 seconds and pause for 1 second at the bottom. Slower reps burn more with less weight.",
      "Add weight as soon as you can do every set at the top of the rep range with good form.",
    ],
    easier: "Squat down to a bench or box, touch lightly, and stand.",
  },
  {
    slug: "back-squat",
    name: "Barbell Back Squat",
    category: "Lower body",
    equipment: "Barbell and rack",
    muscles: ["Quads", "Glutes", "Lower back", "Core"],
    summary:
      "The heaviest lower-body lift in the plan. It uses the most muscle at once, which is exactly what you want when losing fat.",
    steps: [
      "Set the bar on your upper back (not your neck), grip it tight, and pull your shoulder blades together.",
      "Unrack, take two small steps back, feet about shoulder-width with toes slightly out.",
      "Big breath into your belly, brace hard, then bend hips and knees together and lower until thighs are at least parallel.",
      "Drive up through mid-foot, keeping your chest and hips rising at the same speed. Breathe out near the top.",
    ],
    mistakes: [
      { mistake: "Cutting the depth short (half squats)", fix: "Use less weight and reach parallel. Depth builds more muscle than extra plates." },
      { mistake: "Hips shooting up first so it turns into a 'good morning'", fix: "Think 'chest up' out of the bottom and strengthen your quads with goblet squats." },
      { mistake: "Knees collapsing inward", fix: "Screw your feet into the floor and push your knees out over your toes." },
      { mistake: "Not using the safety bars", fix: "Always set the safeties just below your bottom position before your first set." },
    ],
    boosts: [
      "Brace before every single rep, not just the first one.",
      "Film a set from the side now and then. Depth and bar path are hard to feel but easy to see.",
    ],
    easier: "Stay with goblet squats until you can do 3 sets of 12 with a heavy dumbbell.",
  },
  {
    slug: "romanian-deadlift",
    name: "Romanian Deadlift",
    category: "Lower body",
    equipment: "Barbell or dumbbells",
    muscles: ["Hamstrings", "Glutes", "Lower back"],
    summary:
      "Teaches the hip hinge and builds the back of your legs. Most people feel this one the next day.",
    steps: [
      "Stand tall holding the bar at your hips, feet hip-width, knees slightly bent and kept that way.",
      "Push your hips straight back as if closing a car door with them. The bar slides down your thighs.",
      "Stop when you feel a strong stretch in your hamstrings, usually just below the knees, with your back still flat.",
      "Drive your hips forward to stand tall. Squeeze glutes; do not lean back.",
    ],
    mistakes: [
      { mistake: "Rounding the lower back to reach lower", fix: "Your range ends where the hamstring stretch ends. The bar does not need to reach the floor." },
      { mistake: "Bending the knees more and turning it into a squat", fix: "Set a soft knee bend at the start and keep it fixed. Hips go back, not down." },
      { mistake: "Letting the bar drift away from the legs", fix: "Keep the bar brushing your thighs and shins the whole time." },
    ],
    boosts: [
      "Lower for 3 seconds. The stretch under load is where this exercise does its work.",
      "Use lifting straps on the last sets if your grip gives out before your hamstrings do.",
    ],
    easier: "Use two dumbbells and practise the hinge with your back to a wall, touching it with your hips.",
  },
  {
    slug: "deadlift",
    name: "Conventional Deadlift",
    category: "Lower body",
    equipment: "Barbell",
    muscles: ["Glutes", "Hamstrings", "Back", "Grip"],
    summary:
      "A full-body lift from the floor. Used in the last phase, once your hinge is solid from Romanian deadlifts.",
    steps: [
      "Stand with the bar over the middle of your feet, about 2-3 cm from your shins. Feet hip-width.",
      "Hinge down and grip just outside your legs. Bring shins to the bar, chest up, back flat, arms straight.",
      "Take the slack out of the bar, brace, and push the floor away. The bar travels straight up against your legs.",
      "Stand tall with hips and knees locked. Lower by pushing hips back first, then bending the knees once the bar passes them.",
    ],
    mistakes: [
      { mistake: "Rounding the lower back", fix: "Drop the weight. Set your back flat before the bar leaves the floor and hold it there." },
      { mistake: "Yanking the bar off the floor with bent arms", fix: "Squeeze the bar and pull the slack out first so your arms are long and tight." },
      { mistake: "Bar swinging away from the body", fix: "Start with the bar over mid-foot and drag it up your legs." },
      { mistake: "Leaning back hard at the top", fix: "Finish standing straight. Hips through, ribs down, nothing more." },
    ],
    boosts: [
      "Reset fully on the floor between reps instead of bouncing. Each rep is its own lift.",
      "Keep reps low (5-8). Tired, high-rep deadlifts are where form falls apart.",
    ],
    easier: "Raise the bar on blocks or plates, or use a trap (hex) bar if your gym has one.",
  },
  {
    slug: "walking-lunge",
    name: "Dumbbell Walking Lunge",
    category: "Lower body",
    equipment: "Dumbbells",
    muscles: ["Glutes", "Quads", "Hamstrings", "Balance"],
    summary:
      "One leg at a time, moving across the floor. Hard on the legs and the lungs, which makes it great for fat loss.",
    steps: [
      "Stand tall with a dumbbell in each hand at your sides.",
      "Take a long step forward and lower until your back knee hovers just above the floor.",
      "Keep your torso tall and your front foot flat, knee tracking over your toes.",
      "Push through the front foot and step straight into the next lunge with the other leg.",
    ],
    mistakes: [
      { mistake: "Steps too short, so the front heel lifts", fix: "Step far enough that the front shin is close to vertical at the bottom." },
      { mistake: "Front knee collapsing inward", fix: "Aim your knee at your second toe and slow down." },
      { mistake: "Walking on a tightrope and losing balance", fix: "Keep your feet on two rails, hip-width apart, not one line." },
    ],
    boosts: [
      "Lean your torso forward slightly to load the glutes more.",
      "Count steps per leg and match both sides. Do not let the stronger leg do extra.",
    ],
    easier: "Do reverse lunges on the spot holding a rail or with no weight.",
  },
  {
    slug: "leg-press",
    name: "Leg Press",
    category: "Lower body",
    equipment: "Leg press machine",
    muscles: ["Quads", "Glutes"],
    summary:
      "Lets you push your legs hard without your back or balance limiting you. Good for adding volume safely.",
    steps: [
      "Sit with your lower back and hips flat against the pad, feet shoulder-width in the middle of the platform.",
      "Release the safeties and lower the platform under control until your knees reach about 90 degrees or a little deeper.",
      "Stop before your hips roll up off the pad.",
      "Push through your whole foot until your legs are nearly straight. Keep a slight bend in the knees.",
    ],
    mistakes: [
      { mistake: "Loading too much and moving only a few centimetres", fix: "Take plates off and use the full range. Range beats load here." },
      { mistake: "Lower back rounding and hips lifting at the bottom", fix: "Stop the descent just before your hips tuck under." },
      { mistake: "Snapping the knees locked at the top", fix: "Finish each rep with knees soft." },
      { mistake: "Pushing on the knees with your hands", fix: "Hold the side handles." },
    ],
    boosts: [
      "Feet higher on the platform shifts work to glutes and hamstrings; lower shifts it to quads.",
      "On the last set, take 3 seconds to lower every rep.",
    ],
  },
  {
    slug: "hip-thrust",
    name: "Barbell Hip Thrust",
    category: "Lower body",
    equipment: "Barbell, bench and pad",
    muscles: ["Glutes", "Hamstrings"],
    summary:
      "The most direct way to load the glutes, the largest muscle in your body.",
    steps: [
      "Sit on the floor with the bottom of your shoulder blades against a bench and a padded bar across your hip crease.",
      "Plant your feet so your shins will be vertical at the top. Tuck your chin.",
      "Drive through your heels and lift your hips until your torso and thighs form a straight line.",
      "Squeeze your glutes for one second, then lower under control.",
    ],
    mistakes: [
      { mistake: "Arching the lower back to get higher", fix: "Keep ribs down and chin tucked. Stop when your hips are level with your knees and shoulders." },
      { mistake: "Feet too far away or too close", fix: "Adjust until shins are vertical at the top. Too far hits hamstrings, too close hits quads." },
      { mistake: "Rushing through the top", fix: "Hold every rep for a one-second squeeze." },
    ],
    boosts: [
      "Look forward, not up at the ceiling. It keeps your pelvis tucked and your glutes working.",
      "Add a band above the knees and push out against it.",
    ],
    easier: "Start with a bodyweight or dumbbell glute bridge on the floor.",
  },
  {
    slug: "bench-press",
    name: "Barbell Bench Press",
    category: "Push",
    equipment: "Barbell and bench",
    muscles: ["Chest", "Front shoulders", "Triceps"],
    summary: "The main upper-body push. Heavy enough to hold on to chest and arm muscle while you lose fat.",
    steps: [
      "Lie with your eyes under the bar, feet flat on the floor, shoulder blades pulled back and down into the bench.",
      "Grip a little wider than shoulder-width and unrack with straight arms above your shoulders.",
      "Lower the bar to your lower chest with elbows about 45 degrees from your sides.",
      "Touch lightly, then press up and slightly back towards the rack.",
    ],
    mistakes: [
      { mistake: "Elbows flared straight out to the sides", fix: "Tuck them to roughly 45 degrees. It protects your shoulders." },
      { mistake: "Bouncing the bar off the chest", fix: "Control the descent and touch softly, or pause for a moment." },
      { mistake: "Hips lifting off the bench", fix: "Keep your glutes down and push your feet into the floor." },
      { mistake: "Wrists bent back", fix: "Stack knuckles over wrists over elbows." },
    ],
    boosts: [
      "Keep your shoulder blades pinned the whole set. If they come loose, re-rack and reset.",
      "Have a spotter or set safety bars for your heavier sets, and never use a thumbless grip.",
    ],
    easier: "Use dumbbells on a flat bench.",
  },
  {
    slug: "incline-dumbbell-press",
    name: "Incline Dumbbell Press",
    category: "Push",
    equipment: "Dumbbells and incline bench",
    muscles: ["Upper chest", "Front shoulders", "Triceps"],
    summary: "Each arm works on its own, which evens out strength and is kinder on shoulders than a bar.",
    steps: [
      "Set the bench to about 30 degrees. Sit, kick the dumbbells up, and lie back with them over your upper chest.",
      "Pull your shoulder blades back and keep your feet flat.",
      "Lower the dumbbells to the sides of your chest, elbows about 45 degrees out, forearms vertical.",
      "Press up and slightly together without banging the weights.",
    ],
    mistakes: [
      { mistake: "Bench set too steep, turning it into a shoulder press", fix: "Use 30 degrees, 45 at most." },
      { mistake: "Short range of motion", fix: "Lower until your upper arms are at least level with your torso." },
      { mistake: "Dumbbells drifting out wide over the shoulders", fix: "Keep wrists stacked over elbows all the way." },
    ],
    boosts: ["Lower for 2-3 seconds and feel the stretch across your chest before pressing."],
  },
  {
    slug: "push-up",
    name: "Push-Up",
    category: "Push",
    equipment: "None",
    muscles: ["Chest", "Triceps", "Shoulders", "Core"],
    summary: "A moving plank. Costs nothing, works everywhere, and gets hard fast when done properly.",
    steps: [
      "Hands slightly wider than shoulders, body in one straight line from head to heels.",
      "Squeeze your glutes and brace your stomach.",
      "Lower your chest to just above the floor with elbows angled about 45 degrees back.",
      "Push the floor away until your arms are straight.",
    ],
    mistakes: [
      { mistake: "Hips sagging towards the floor", fix: "Squeeze glutes and abs before you start, as you would in a plank." },
      { mistake: "Half reps", fix: "Raise your hands on a bench so you can use the full range." },
      { mistake: "Elbows flared into a T shape", fix: "Make an arrow shape with your body and arms, not a T." },
      { mistake: "Head reaching for the floor", fix: "Lead with your chest and keep your neck long." },
    ],
    boosts: ["Lower for 3 seconds. Once 15 reps are easy, raise your feet on a bench."],
    easier: "Hands on a bench or bar in the rack. Avoid knee push-ups; an incline keeps the full plank.",
  },
  {
    slug: "overhead-press",
    name: "Overhead Press",
    category: "Push",
    equipment: "Barbell or dumbbells",
    muscles: ["Shoulders", "Triceps", "Upper back", "Core"],
    summary: "Standing and pressing overhead trains your shoulders and forces your whole trunk to stay tight.",
    steps: [
      "Hold the bar at collarbone height, hands just outside your shoulders, forearms vertical.",
      "Squeeze your glutes and pull your ribs down.",
      "Press straight up, moving your head back slightly to let the bar pass, then bring your head through.",
      "Lock out with the bar over the middle of your feet. Lower under control to your collarbone.",
    ],
    mistakes: [
      { mistake: "Leaning back and arching the lower back", fix: "Squeeze glutes and abs. If you still lean, the weight is too heavy." },
      { mistake: "Pressing the bar forward around your face", fix: "Move your head, not the bar. The bar goes straight up." },
      { mistake: "Using your legs to bounce it up", fix: "Keep knees locked for strict reps." },
    ],
    boosts: ["Take a full breath and brace before each rep, and finish with your biceps by your ears."],
    easier: "Seated dumbbell press with back support.",
  },
  {
    slug: "lat-pulldown",
    name: "Lat Pulldown",
    category: "Pull",
    equipment: "Cable machine",
    muscles: ["Lats", "Biceps", "Mid back"],
    summary: "Builds the wide back muscles and is the stepping stone to pull-ups.",
    steps: [
      "Set the thigh pad snug. Grip the bar a little wider than your shoulders.",
      "Sit tall, lean back just slightly, and lift your chest.",
      "Start by pulling your shoulders down, then drive your elbows down towards your back pockets.",
      "Bring the bar to your upper chest, pause, and let it rise slowly until your arms are straight.",
    ],
    mistakes: [
      { mistake: "Swinging the body back to move the weight", fix: "Lower the weight and keep your torso nearly still." },
      { mistake: "Pulling the bar behind the neck", fix: "Always pull to the front, to the upper chest." },
      { mistake: "Stopping short at the top", fix: "Let your arms straighten fully and feel the stretch each rep." },
      { mistake: "Pulling with the hands and biceps only", fix: "Think about your elbows, not your hands." },
    ],
    boosts: ["Pause for one second at the chest and take three seconds to return."],
  },
  {
    slug: "seated-cable-row",
    name: "Seated Cable Row",
    category: "Pull",
    equipment: "Cable machine",
    muscles: ["Mid back", "Lats", "Rear shoulders", "Biceps"],
    summary: "Balances all the pressing and the hours spent sitting. Good for posture as well as muscle.",
    steps: [
      "Sit tall with feet on the plate, knees slightly bent, arms straight holding the handle.",
      "Pull the handle to your lower ribs, keeping your elbows close.",
      "Squeeze your shoulder blades together for a moment.",
      "Return slowly until your arms are straight, without letting your back round forward.",
    ],
    mistakes: [
      { mistake: "Rocking back and forth like a rowing machine", fix: "Keep your torso upright; only your arms and shoulder blades move." },
      { mistake: "Shrugging the shoulders up to the ears", fix: "Keep shoulders down and chest proud." },
      { mistake: "Rounding the lower back on the way forward", fix: "Stop the return when your arms are straight." },
    ],
    boosts: ["Hold the squeeze for one second on every rep. If you cannot hold it, the weight is too heavy."],
  },
  {
    slug: "dumbbell-row",
    name: "Single-Arm Dumbbell Row",
    category: "Pull",
    equipment: "Dumbbell and bench",
    muscles: ["Lats", "Mid back", "Rear shoulders", "Biceps"],
    summary: "A simple, heavy pull that also trains your trunk to resist twisting.",
    steps: [
      "Put one knee and the same-side hand on a bench. Back flat, about parallel to the floor.",
      "Let the dumbbell hang straight down from your shoulder.",
      "Pull it towards your hip, elbow brushing your side, until your elbow passes your back.",
      "Lower slowly to a full stretch. Finish all reps, then switch sides.",
    ],
    mistakes: [
      { mistake: "Twisting the torso open to heave the weight", fix: "Keep both shoulders square to the floor." },
      { mistake: "Pulling straight up to the chest", fix: "Pull back to the hip in a slight arc. That is what works the lats." },
      { mistake: "Jerking the weight with momentum", fix: "Pause briefly at the top of each rep." },
    ],
    boosts: ["Go heavier than you think. This lift can take real load once your back stays flat."],
  },
  {
    slug: "face-pull",
    name: "Cable Face Pull",
    category: "Pull",
    equipment: "Cable machine and rope",
    muscles: ["Rear shoulders", "Upper back", "Rotator cuff"],
    summary: "A light, precise exercise that keeps shoulders healthy while you bench and press.",
    steps: [
      "Set the pulley at upper-chest to face height with the rope attached. Grip with thumbs pointing back at you.",
      "Step back until your arms are straight and the weight is off the stack.",
      "Pull the rope towards your forehead, spreading your hands apart, elbows high and wide.",
      "Finish with your hands beside your ears, pause, and return slowly.",
    ],
    mistakes: [
      { mistake: "Going too heavy and leaning back", fix: "This is a light exercise. Use a weight you can pause with for 15 reps." },
      { mistake: "Elbows dropping so it becomes a row", fix: "Keep elbows at shoulder height or above." },
      { mistake: "Pushing the head forward to meet the rope", fix: "Stand tall and bring the rope to you." },
    ],
    boosts: ["Hold each rep for two seconds at your face."],
  },
  {
    slug: "plank",
    name: "Forearm Plank",
    category: "Core",
    equipment: "Mat",
    muscles: ["Abs", "Obliques", "Glutes", "Shoulders"],
    summary: "Teaches the bracing you need for every heavy lift in this plan.",
    steps: [
      "Elbows under shoulders, forearms flat, legs straight behind you on your toes.",
      "Make one straight line from head to heels.",
      "Squeeze your glutes, pull your ribs towards your hips, and breathe steadily.",
      "Stop the set when your hips start to sag or pike up.",
    ],
    mistakes: [
      { mistake: "Hips sagging and the lower back taking the load", fix: "Tuck your pelvis and squeeze your glutes harder." },
      { mistake: "Hips piked high in the air", fix: "Lower them until shoulders, hips and heels line up." },
      { mistake: "Holding your breath", fix: "Take slow breaths while keeping your stomach tight." },
      { mistake: "Chasing long, loose holds", fix: "Thirty seconds at full tension beats three lazy minutes." },
    ],
    boosts: ["Pull your elbows towards your toes without moving them. The whole front of your body will light up."],
    easier: "Rest your knees on the floor, or put your forearms on a bench.",
  },
  {
    slug: "dead-bug",
    name: "Dead Bug",
    category: "Core",
    equipment: "Mat",
    muscles: ["Deep abs", "Hip flexors"],
    summary: "Looks easy, is not. Trains your abs to keep your spine still while arms and legs move.",
    steps: [
      "Lie on your back, arms straight up, hips and knees at 90 degrees.",
      "Press your lower back gently into the floor and keep it there.",
      "Slowly lower one arm overhead and the opposite leg towards the floor while breathing out.",
      "Return to the start and switch sides.",
    ],
    mistakes: [
      { mistake: "Lower back arching off the floor", fix: "Only lower your leg as far as your back stays flat." },
      { mistake: "Moving fast", fix: "Take three seconds out and three seconds back." },
      { mistake: "Holding your breath", fix: "Breathe out fully as the arm and leg reach away." },
    ],
    boosts: ["Press the non-moving hand and knee into each other to switch your abs on harder."],
  },
  {
    slug: "hanging-knee-raise",
    name: "Hanging Knee Raise",
    category: "Core",
    equipment: "Pull-up bar",
    muscles: ["Lower abs", "Hip flexors", "Grip"],
    summary: "A step up from floor work that also builds grip strength.",
    steps: [
      "Hang from the bar with straight arms and shoulders pulled down away from your ears.",
      "Tuck your pelvis and raise your knees to hip height or higher.",
      "Curl your hips up slightly at the top.",
      "Lower slowly until your legs are straight and your body is still.",
    ],
    mistakes: [
      { mistake: "Swinging and using momentum", fix: "Pause at the bottom until you are still before the next rep." },
      { mistake: "Only lifting the thighs with no pelvic tuck", fix: "Think of bringing your belt buckle towards your ribs." },
      { mistake: "Dropping the legs quickly", fix: "Take two to three seconds to lower." },
    ],
    boosts: ["When 12 clean reps are easy, straighten your legs for hanging leg raises."],
    easier: "Use the captain's chair with forearm pads, or do lying knee tucks on a mat.",
  },
  {
    slug: "kettlebell-swing",
    name: "Kettlebell Swing",
    category: "Conditioning",
    equipment: "Kettlebell",
    muscles: ["Glutes", "Hamstrings", "Back", "Heart and lungs"],
    summary: "Strength and cardio in one. A powerful hip snap repeated for many reps drives your heart rate up fast.",
    steps: [
      "Stand a foot behind the kettlebell, hinge, and grip it with both hands. Back flat.",
      "Hike it back high between your thighs like a rugby pass.",
      "Snap your hips forward and stand tall. Your arms are just ropes; the bell floats to chest height.",
      "Let it fall, and hinge only when your arms reconnect with your body.",
    ],
    mistakes: [
      { mistake: "Squatting the bell up and down", fix: "It is a hinge. Hips go back, knees bend only a little." },
      { mistake: "Lifting with the arms and shoulders", fix: "Relax your arms. If the bell does not float, snap your hips harder." },
      { mistake: "Rounding the back at the bottom", fix: "Keep your chest proud and the bell high in the groin, not near the knees." },
      { mistake: "Leaning back at the top", fix: "Finish in a standing plank: glutes tight, ribs down." },
    ],
    boosts: ["Breathe out sharply at the top of every rep. Do short, crisp sets rather than long sloppy ones."],
  },
  {
    slug: "farmers-carry",
    name: "Farmer's Carry",
    category: "Conditioning",
    equipment: "Dumbbells or kettlebells",
    muscles: ["Grip", "Traps", "Core", "Legs"],
    summary: "Pick up something heavy and walk. Simple, safe, and it works nearly everything.",
    steps: [
      "Deadlift a heavy dumbbell in each hand with a flat back.",
      "Stand tall, shoulders back and down, eyes forward.",
      "Walk with short, quick, controlled steps for the set distance or time.",
      "Set the weights down with the same flat-back hinge.",
    ],
    mistakes: [
      { mistake: "Going too light", fix: "It should be hard to hold by the end. Aim towards half your bodyweight in total over time." },
      { mistake: "Shoulders rounding forward or shrugging up", fix: "Stand as tall as you can and keep your chest open." },
      { mistake: "Leaning or swaying side to side", fix: "Slow down and tighten your stomach." },
    ],
    boosts: ["Carry one weight on one side only (suitcase carry) to train your obliques."],
  },
  {
    slug: "incline-walk",
    name: "Incline Treadmill Walk",
    category: "Conditioning",
    equipment: "Treadmill",
    muscles: ["Heart and lungs", "Glutes", "Calves"],
    summary: "Steady, easy-on-the-joints cardio you can recover from. The backbone of the fat-loss work in this plan.",
    steps: [
      "Set the incline to 6-12% and the speed to a brisk walk (about 4.5-6 km/h).",
      "Walk tall with your arms swinging naturally.",
      "Aim for an effort where you can speak in full sentences but would rather not sing.",
      "Finish with 3 minutes at a flat, easy pace.",
    ],
    mistakes: [
      { mistake: "Holding the rails and leaning back", fix: "Let go. If you need to hold on, lower the incline or the speed." },
      { mistake: "Going so hard it becomes a different session", fix: "Keep it conversational. Easy cardio should stay easy." },
      { mistake: "Trusting the calorie number on the screen", fix: "Machines overestimate. Track minutes and consistency instead." },
    ],
    boosts: ["Add 1% incline or 2 minutes each week instead of walking faster."],
  },
  {
    slug: "rowing-intervals",
    name: "Rowing Machine Intervals",
    category: "Conditioning",
    equipment: "Rowing machine",
    muscles: ["Legs", "Back", "Heart and lungs"],
    summary: "Full-body, low-impact intervals. Most of the power comes from your legs, not your arms.",
    steps: [
      "Strap your feet in. Start at the catch: knees bent, shins vertical, arms straight, back flat.",
      "Drive with your legs first, then swing your torso back, then pull the handle to your lower ribs.",
      "Return in reverse order: arms, body, then legs.",
      "Row hard for the work interval, then paddle gently for the rest.",
    ],
    mistakes: [
      { mistake: "Pulling with the arms first", fix: "Remember the order: legs, body, arms. Then arms, body, legs." },
      { mistake: "Setting the damper to 10", fix: "Use 3-5. Higher is not harder in a useful way; it just tires your back." },
      { mistake: "Rounding the back and rushing the slide", fix: "Sit tall and take twice as long to return as to drive." },
    ],
    boosts: ["Watch your pace per 500 m and try to hold the same number on every interval."],
  },
  {
    slug: "bike-intervals",
    name: "Bike Intervals",
    category: "Conditioning",
    equipment: "Air bike or stationary bike",
    muscles: ["Legs", "Heart and lungs"],
    summary: "The safest place to work really hard. No impact, no technique to break down when you are tired.",
    steps: [
      "Set the seat so your knee is slightly bent at the bottom of the pedal stroke.",
      "Warm up for 5 minutes at an easy pace.",
      "Sprint hard for the work interval, about 8-9 out of 10 effort.",
      "Pedal very easily for the rest interval, then repeat.",
    ],
    mistakes: [
      { mistake: "Seat too low, so knees ache", fix: "Raise it until your leg is almost straight at the bottom." },
      { mistake: "Going flat out on the first interval and fading", fix: "Aim for the same output on the last round as the first." },
      { mistake: "Skipping the rest periods", fix: "Rest is what lets the hard parts be hard. Take all of it." },
    ],
    boosts: ["Note your distance or calories for the session and try to beat it by a little next week."],
  },
  {
    slug: "burpee",
    name: "Burpee",
    category: "Conditioning",
    equipment: "None",
    muscles: ["Full body", "Heart and lungs"],
    summary: "A whole-body finisher used in the final phase. Short sets, clean reps.",
    steps: [
      "From standing, squat down and put your hands on the floor.",
      "Step or jump your feet back into a strong plank.",
      "Lower your chest to the floor, push up, and step or jump your feet back to your hands.",
      "Stand up and jump, reaching overhead. Land softly.",
    ],
    mistakes: [
      { mistake: "Hips collapsing when the feet go back", fix: "Brace before you kick back, or step back one foot at a time." },
      { mistake: "Landing stiff-legged from the jump", fix: "Land quietly with bent knees." },
      { mistake: "Racing and losing all form", fix: "Do fewer, cleaner reps and keep a steady rhythm." },
    ],
    boosts: ["Set a pace you can hold for the whole set rather than sprinting and stopping."],
    easier: "Step back and forward instead of jumping, and skip the push-up and the jump.",
  },
  {
    slug: "mountain-climber",
    name: "Mountain Climber",
    category: "Conditioning",
    equipment: "None",
    muscles: ["Core", "Shoulders", "Hip flexors", "Heart and lungs"],
    summary: "Running in a plank. Raises your heart rate while your abs hold you steady.",
    steps: [
      "Start in a high plank, hands under shoulders.",
      "Drive one knee towards your chest without letting your hips rise.",
      "Switch legs quickly, keeping your shoulders over your wrists.",
      "Keep a steady rhythm and breathe.",
    ],
    mistakes: [
      { mistake: "Hips bouncing up high", fix: "Keep your hips level with your shoulders and slow down." },
      { mistake: "Shoulders drifting behind the hands", fix: "Stay stacked over your wrists." },
      { mistake: "Tiny, shuffling steps", fix: "Bring each knee fully forward, past your hip." },
    ],
    boosts: ["Slow them right down for a set. Slow mountain climbers are far harder on the abs."],
    easier: "Put your hands on a bench.",
  },
];

export const exerciseBySlug = new Map(exercises.map((e) => [e.slug, e]));

export function getExercise(slug: string): Exercise {
  const exercise = exerciseBySlug.get(slug);
  if (!exercise) throw new Error(`Unknown exercise: ${slug}`);
  return exercise;
}
