import type { Standard } from "./acaraStandards";

// ─── MATHEMATICS FOUNDATION ────────────────────────────────────────────────

export const mathFoundation: Standard[] = [
  {
    id: "math-f-1",
    code: "AC9MFN01",
    yearLevel: "Foundation",
    subject: "Mathematics",
    strand: "Number",
    title: "Name, represent and order numbers to at least 20",
    description: "Students learn to name numbers from 0 to at least 20, represent them in different ways, and put them in order from smallest to largest.",
    explanation: "This standard is about building number sense — understanding that numbers have names, symbols, and an order. Students learn that '5' means a group of five things, and that 5 comes after 4 and before 6. They practice counting forwards and backwards, reading number words, and showing numbers using objects, fingers, or drawings.",
    successLooksLike: [
      "Can count aloud from 0 to 20 without skipping numbers",
      "Can write the numerals 0–20 correctly",
      "Can order a set of number cards from smallest to largest",
      "Can show a number using objects (e.g. 7 blocks to show 7)",
      "Can count backwards from 20 to 0"
    ],
    activities: [
      { id: "math-f-1-a1", title: "Number Line Drawing", type: "draw", instruction: "On your paper, draw a number line from 0 to 20. Write each number in its correct place. Then circle every even number in one colour and every odd number in another.", hint: "Start by marking 0 on the left and 20 on the right, then fill in the numbers in between.", expectedOutcome: "A complete number line with all numbers 0–20 in order, with even and odd numbers identified." },
      { id: "math-f-1-a2", title: "Count and Draw", type: "paper-practice", instruction: "For each number from 1 to 10, draw that many stars next to the number. For example: 3 → ⭐⭐⭐", hint: "Count your stars carefully to make sure you have the right amount!", expectedOutcome: "Correct number of objects drawn beside each numeral, showing understanding of quantity." },
      { id: "math-f-1-a3", title: "Number Order Challenge", type: "solve", instruction: "Write these numbers in order from smallest to biggest: 12, 3, 18, 7, 1, 15, 9. Then write them again from biggest to smallest.", expectedOutcome: "Numbers correctly ordered both ascending (1, 3, 7, 9, 12, 15, 18) and descending." }
    ]
  },
  {
    id: "math-f-2",
    code: "AC9MFN02",
    yearLevel: "Foundation",
    subject: "Mathematics",
    strand: "Number",
    title: "Quantify and compare collections to at least 20",
    description: "Students count collections of objects, compare groups to find which has more, fewer, or the same, and use matching and counting strategies.",
    explanation: "This standard builds on counting by asking students to actually use counting to answer questions like 'How many?' and 'Which group has more?' Students learn to line up objects for comparison, count each group, and use words like 'more than', 'fewer than', and 'the same as'.",
    successLooksLike: [
      "Can count a collection of up to 20 objects accurately",
      "Can compare two groups and say which has more or fewer",
      "Uses one-to-one matching to compare groups",
      "Can answer 'How many more?' questions with small numbers"
    ],
    activities: [
      { id: "math-f-2-a1", title: "More or Fewer?", type: "draw", instruction: "Draw two groups of shapes: Group A with 8 circles and Group B with 13 circles. Write which group has more and how many more it has.", expectedOutcome: "Two groups drawn accurately, with correct identification that Group B has 5 more." },
      { id: "math-f-2-a2", title: "Collection Count", type: "paper-practice", instruction: "Gather some small objects (coins, buttons, or pasta). Make 3 different groups. Count each group and write the number. Then order your groups from smallest to largest.", hint: "Touch each object as you count it so you don't count any twice!", expectedOutcome: "Three groups counted accurately and ordered by quantity." },
      { id: "math-f-2-a3", title: "Equal Groups", type: "solve", instruction: "Draw 15 dots on your paper. Now split them into 3 equal groups by circling them. How many are in each group? Can you split 15 dots into 5 equal groups?", expectedOutcome: "15 dots correctly divided into groups of 5 (three groups) and groups of 3 (five groups)." }
    ]
  },
  {
    id: "math-f-3",
    code: "AC9MFN03",
    yearLevel: "Foundation",
    subject: "Mathematics",
    strand: "Number",
    title: "Represent practical situations involving addition and subtraction",
    description: "Students model addition as combining groups and subtraction as taking away, using objects, drawings, and simple number sentences.",
    explanation: "This is the very beginning of operations. Students aren't memorising facts yet — they're understanding what addition and subtraction mean in real life. 'I had 3 apples and got 2 more' becomes 3 + 2 = 5. Drawing pictures and acting out stories helps make these operations concrete.",
    successLooksLike: [
      "Can act out or draw addition stories (combining groups)",
      "Can act out or draw subtraction stories (taking away)",
      "Can write simple number sentences like 3 + 2 = 5",
      "Understands that addition makes more and subtraction makes less"
    ],
    activities: [
      { id: "math-f-3-a1", title: "Story Sums", type: "draw", instruction: "Draw a picture story: 'There were 4 birds in a tree. 3 more birds flew in. How many birds now?' Write the number sentence underneath your drawing.", hint: "Draw the first group, then the second group joining them, then count the total.", expectedOutcome: "A picture showing 4 + 3 = 7 with the number sentence written correctly." },
      { id: "math-f-3-a2", title: "Take Away Tales", type: "paper-practice", instruction: "Write and draw 3 of your own subtraction stories. For example: 'I had 8 grapes. I ate 3. Now I have ___.' Show each with a picture and a number sentence.", expectedOutcome: "Three subtraction stories with correct drawings and number sentences." },
      { id: "math-f-3-a3", title: "Number Sentence Match", type: "solve", instruction: "Write the number sentence for each: (a) 5 pencils plus 4 pencils (b) 10 cookies take away 6 (c) 2 cats and 7 more cats (d) 9 stars take away 9 stars", expectedOutcome: "Correct number sentences: 5+4=9, 10-6=4, 2+7=9, 9-9=0." }
    ]
  },
  {
    id: "math-f-4",
    code: "AC9MFN04",
    yearLevel: "Foundation",
    subject: "Mathematics",
    strand: "Number",
    title: "Represent practical situations that involve equal sharing and grouping",
    description: "Students model sharing objects equally among groups and making equal groups from a collection.",
    explanation: "Before formal division, students explore fair sharing. If 12 strawberries are shared among 3 children, each gets 4. They also learn grouping: how many groups of 2 can I make from 10? This hands-on work lays the foundation for multiplication and division.",
    successLooksLike: [
      "Can share a collection equally among 2, 3, or 4 groups",
      "Can determine if a collection can be shared equally",
      "Can make equal groups from a collection",
      "Can explain sharing using everyday language"
    ],
    activities: [
      { id: "math-f-4-a1", title: "Fair Sharing", type: "draw", instruction: "Draw 12 lollies. Share them equally among 3 friends by drawing circles around groups. Then share 10 lollies among 2 friends. Then try 9 among 4 — can it be done equally?", expectedOutcome: "Correct sharing (4 each, 5 each) and recognition that 9 cannot be shared equally among 4." },
      { id: "math-f-4-a2", title: "Equal Groups Maker", type: "paper-practice", instruction: "Draw groups of: 3 groups of 4 stars, 2 groups of 5 hearts, 4 groups of 3 circles. Count the total for each. What do you notice about 3 groups of 4 and 4 groups of 3?", expectedOutcome: "Correct groups drawn with totals (12, 10, 12) and observation that 3×4 and 4×3 give the same total." },
      { id: "math-f-4-a3", title: "Sharing Stories", type: "write", instruction: "Write 3 sharing stories. Example: '8 biscuits shared between 2 children. How many each?' Draw each story and write the answer.", expectedOutcome: "Three sharing stories with correct drawings and solutions." }
    ]
  },
  {
    id: "math-f-5",
    code: "AC9MFA01",
    yearLevel: "Foundation",
    subject: "Mathematics",
    strand: "Algebra",
    title: "Follow and create repeating patterns using shapes, objects and colours",
    description: "Students recognise, continue, and create repeating patterns with two or more elements.",
    explanation: "Patterns are the foundation of algebraic thinking. Students identify the repeating unit in a pattern (e.g. red-blue-red-blue has the unit red-blue). They continue patterns and create their own. They learn patterns can be made with colours, shapes, sounds, actions, or numbers.",
    successLooksLike: [
      "Can identify the repeating unit in a pattern",
      "Can continue a pattern for at least 3 more repetitions",
      "Can create an original repeating pattern",
      "Can describe a pattern using words"
    ],
    activities: [
      { id: "math-f-5-a1", title: "Pattern Detective", type: "paper-practice", instruction: "Continue each pattern for 3 more repeats:\n🔴🔵🔴🔵___\n△□□△□□___\n1,2,1,2,1,___\nThen create 3 of your own patterns using shapes or colours.", expectedOutcome: "Patterns correctly continued and 3 original patterns created." },
      { id: "math-f-5-a2", title: "Body Pattern", type: "create", instruction: "Create a body action pattern (e.g. clap-stomp-clap-stomp). Write it down using words. Then make a harder pattern with 3 actions. Teach it to someone!", expectedOutcome: "Two action patterns described clearly, one with 2 elements and one with 3." },
      { id: "math-f-5-a3", title: "Pattern Necklace", type: "draw", instruction: "Design a bead necklace using 3 different colours in a pattern. Draw at least 20 beads. Write what the repeating unit is. How many complete units are in your necklace?", expectedOutcome: "A necklace design with a clear 3-colour repeating unit, with the unit identified." }
    ]
  },
  {
    id: "math-f-6",
    code: "AC9MFM01",
    yearLevel: "Foundation",
    subject: "Mathematics",
    strand: "Measurement",
    title: "Identify and compare attributes of objects and events",
    description: "Students compare objects by length, mass, capacity, and duration using direct comparison and everyday language.",
    explanation: "Before students can measure with rulers or scales, they need to understand what we're measuring. This standard is about comparing — which is longer, heavier, holds more, or takes longer? Students use language like 'taller than', 'lighter than', 'holds more than', and 'takes longer than'.",
    successLooksLike: [
      "Can compare two objects by length and say which is longer/shorter",
      "Can compare objects by mass (heavier/lighter) by hefting them",
      "Can compare containers by capacity (holds more/less)",
      "Uses comparison language correctly (taller, shorter, heavier, lighter)"
    ],
    activities: [
      { id: "math-f-6-a1", title: "Measurement Hunt", type: "investigate", instruction: "Find 5 objects around your home. Draw each one and order them from shortest to longest. Write 'shortest' under the first and 'longest' under the last.", expectedOutcome: "5 objects drawn and correctly ordered by length." },
      { id: "math-f-6-a2", title: "Heavy or Light?", type: "write", instruction: "Hold different objects in each hand. Write a list of 6 objects and sort them into 'Heavy' and 'Light' categories. Can you order the heavy objects from lightest-heavy to heaviest?", expectedOutcome: "Objects categorised and ordered showing understanding of relative mass." },
      { id: "math-f-6-a3", title: "Time Challenge", type: "investigate", instruction: "Which takes longer: writing your name 5 times or counting to 50? Predict first, then try both! Write down your prediction and what actually happened.", expectedOutcome: "A prediction and result recorded, showing understanding of duration comparison." }
    ]
  },
  {
    id: "math-f-7",
    code: "AC9MFM02",
    yearLevel: "Foundation",
    subject: "Mathematics",
    strand: "Measurement",
    title: "Sequence familiar events in time order",
    description: "Students order events using time language such as before, after, morning, afternoon, days of the week.",
    explanation: "Students learn to describe when things happen using time words. They sequence daily events (wake up, breakfast, school, dinner, bed), learn days of the week, and use words like 'yesterday', 'today', 'tomorrow', 'before', and 'after'.",
    successLooksLike: [
      "Can sequence 4-5 daily events in order",
      "Can name the days of the week in order",
      "Uses time language correctly (before, after, morning, night)",
      "Can describe what comes before and after a given event"
    ],
    activities: [
      { id: "math-f-7-a1", title: "My Day Timeline", type: "draw", instruction: "Draw a timeline of your day with 6 events from when you wake up to when you go to bed. Write the time word for each (morning, afternoon, evening). Draw a picture for each event.", expectedOutcome: "A correctly sequenced timeline with 6 events and appropriate time language." },
      { id: "math-f-7-a2", title: "Days of the Week", type: "paper-practice", instruction: "Write the days of the week in order. For each day, draw or write one thing you usually do on that day. Then answer: What day comes after Wednesday? What day comes before Monday?", expectedOutcome: "Days correctly ordered with activities, and correct answers (Thursday, Sunday)." },
      { id: "math-f-7-a3", title: "Before and After", type: "solve", instruction: "Fill in the blanks: Before lunch, I ___. After school, I ___. Yesterday was ___. Tomorrow will be ___. Then put these events in order: brushing teeth, eating breakfast, getting dressed, waking up.", expectedOutcome: "Correct use of before/after language and events in logical order." }
    ]
  },
  {
    id: "math-f-8",
    code: "AC9MFS01",
    yearLevel: "Foundation",
    subject: "Mathematics",
    strand: "Space",
    title: "Sort, name and make familiar shapes",
    description: "Students recognise, describe, sort, and create two-dimensional shapes and three-dimensional objects.",
    explanation: "Students learn shape names (circle, square, triangle, rectangle) and 3D object names (sphere, cube, cylinder, cone). They describe shapes by their features — how many sides, corners, flat or curved surfaces. They sort shapes into groups and create them by drawing or building.",
    successLooksLike: [
      "Can name common 2D shapes and 3D objects",
      "Can describe shapes by number of sides and corners",
      "Can sort shapes into groups based on features",
      "Can draw or build common shapes"
    ],
    activities: [
      { id: "math-f-8-a1", title: "Shape Gallery", type: "draw", instruction: "Draw each shape: circle, square, triangle, rectangle, oval. Next to each one, write how many sides and corners it has. Then find one real object in your home that matches each shape and write its name.", expectedOutcome: "All shapes drawn with correct side/corner counts and real-world examples identified." },
      { id: "math-f-8-a2", title: "Shape Sort", type: "paper-practice", instruction: "Draw 12 different shapes (mix of circles, triangles, squares, rectangles). Sort them into groups: shapes with 3 sides, shapes with 4 sides, shapes with no straight sides. Count how many in each group.", expectedOutcome: "Shapes correctly sorted by number of sides." },
      { id: "math-f-8-a3", title: "3D Object Hunt", type: "investigate", instruction: "Find objects around your home that look like: a sphere (ball shape), a cube (box shape), a cylinder (tin shape), and a cone (ice cream cone shape). Draw each object and write its 3D name.", hint: "A can of food is a cylinder, a dice is a cube!", expectedOutcome: "Real objects matched to 3D shape names with drawings." }
    ]
  },
  {
    id: "math-f-9",
    code: "AC9MFS02",
    yearLevel: "Foundation",
    subject: "Mathematics",
    strand: "Space",
    title: "Describe position and movement of objects",
    description: "Students use everyday language to describe the position of objects and give simple directions.",
    explanation: "Students learn positional language: above, below, beside, between, in front of, behind, left, right, next to. They describe where things are and give simple directions to move objects. This builds spatial awareness and early geometry understanding.",
    successLooksLike: [
      "Can describe an object's position using positional words",
      "Can follow simple directions using positional language",
      "Can give directions to place an object in a specific position",
      "Uses left, right, above, below correctly"
    ],
    activities: [
      { id: "math-f-9-a1", title: "Position Picture", type: "draw", instruction: "Draw a scene with: a cat ON a table, a ball UNDER the chair, a bird ABOVE the house, a dog BESIDE the tree, a flower BETWEEN two rocks. Label each position word.", expectedOutcome: "A scene with all objects correctly positioned and labelled." },
      { id: "math-f-9-a2", title: "Direction Game", type: "write", instruction: "Write directions from your bedroom to the kitchen. Use words like: go left, turn right, walk forward, go past. Have someone follow your directions. Did they get there?", expectedOutcome: "Clear step-by-step directions using positional and directional language." },
      { id: "math-f-9-a3", title: "Where Is It?", type: "paper-practice", instruction: "Place a toy somewhere in your room. Write 3 clues about its position without saying what it is near. Example: 'It is above the floor. It is to the left of the door. It is between two books.' Can someone find it?", expectedOutcome: "Three accurate positional clues that describe the toy's location." }
    ]
  },
  {
    id: "math-f-10",
    code: "AC9MFSP01",
    yearLevel: "Foundation",
    subject: "Mathematics",
    strand: "Statistics",
    title: "Collect, sort and compare data using real objects and drawings",
    description: "Students collect data about themselves and their surroundings, sort objects into categories, and compare groups.",
    explanation: "This is the beginning of data handling. Students ask questions ('What is your favourite fruit?'), collect answers, sort them into groups, and compare which group has the most or least. They represent data using real objects lined up, drawings, or simple lists.",
    successLooksLike: [
      "Can sort objects into categories",
      "Can collect simple data by asking questions",
      "Can represent data using objects or drawings",
      "Can compare groups and say which has most/least"
    ],
    activities: [
      { id: "math-f-10-a1", title: "Favourite Fruit Survey", type: "investigate", instruction: "Ask 10 people their favourite fruit (apple, banana, orange, or other). Draw one picture for each answer in columns to make a picture graph. Which fruit is most popular? Which is least?", expectedOutcome: "A simple picture graph with data from 10 people and correct comparison." },
      { id: "math-f-10-a2", title: "Colour Sort", type: "paper-practice", instruction: "Find 20 objects of different colours. Sort them into colour groups. Count each group and write the number. Draw the groups. Which colour had the most objects?", expectedOutcome: "Objects sorted by colour with counts and correct identification of the largest group." },
      { id: "math-f-10-a3", title: "Yes or No Questions", type: "create", instruction: "Think of 3 yes/no questions (e.g., 'Do you like pizza?'). Ask 8 people each question. Record 'Yes' and 'No' answers. Draw a simple graph for each question.", expectedOutcome: "Three questions asked with data collected and represented in simple graphs." }
    ]
  }
];

// ─── MATHEMATICS YEAR 1 ────────────────────────────────────────────────────

export const mathYear1: Standard[] = [
  {
    id: "math-1-1",
    code: "AC9M1N01",
    yearLevel: "Year 1",
    subject: "Mathematics",
    strand: "Number",
    title: "Recognise, represent and order numbers to at least 120",
    description: "Students extend their number knowledge to 120, reading, writing, ordering, and representing numbers in different ways including place value.",
    explanation: "Building on Foundation, students now work with bigger numbers. They learn that 45 means 4 tens and 5 ones. They skip count by 2s, 5s, and 10s. They read and write numbers to 120 and understand that our number system is based on groups of ten.",
    successLooksLike: [
      "Can read and write numbers to 120",
      "Can order numbers to 120 from smallest to largest",
      "Can skip count by 2s, 5s, and 10s",
      "Understands tens and ones (e.g. 34 = 3 tens and 4 ones)",
      "Can locate numbers on a number line or hundreds chart"
    ],
    activities: [
      { id: "math-1-1-a1", title: "Hundreds Chart Patterns", type: "paper-practice", instruction: "Draw a 10×10 grid and fill in numbers 1 to 100. Colour all numbers you say when skip counting by 5s in one colour. Then colour skip counting by 2s in another colour. What numbers have BOTH colours?", expectedOutcome: "Completed hundreds chart with skip counting patterns identified. Numbers with both colours are multiples of 10." },
      { id: "math-1-1-a2", title: "Place Value Drawings", type: "draw", instruction: "For each number, draw sticks (tens) and dots (ones): 23, 45, 71, 18, 90, 100. Write how many tens and ones each has.", expectedOutcome: "Correct place value representations (e.g. 45 = 4 sticks and 5 dots = 4 tens 5 ones)." },
      { id: "math-1-1-a3", title: "Number Ordering", type: "solve", instruction: "Put these numbers in order from smallest to largest: 87, 14, 103, 56, 9, 120, 42, 91. Then write the number that is 10 more than each.", expectedOutcome: "Correct ordering and correct 'ten more' calculations." }
    ]
  },
  {
    id: "math-1-2",
    code: "AC9M1N02",
    yearLevel: "Year 1",
    subject: "Mathematics",
    strand: "Number",
    title: "Partition numbers using place value",
    description: "Students partition two-digit numbers into tens and ones and understand the value of each digit.",
    explanation: "Students learn that the position of a digit changes its value. The 3 in 35 is worth 30 (3 tens), not 3. They partition numbers flexibly: 47 = 40+7 or 47 = 30+17 or 47 = 20+27. This flexible thinking helps with mental addition and subtraction.",
    successLooksLike: [
      "Can partition any two-digit number into tens and ones",
      "Can state the value of each digit in a two-digit number",
      "Can partition numbers in more than one way",
      "Can recombine partitioned numbers"
    ],
    activities: [
      { id: "math-1-2-a1", title: "Place Value Houses", type: "draw", instruction: "Draw a house with a 'Tens room' and 'Ones room'. Show these numbers living in their house: 36, 52, 81, 19, 60. For 36, also show it as 20+16 and 10+26.", expectedOutcome: "Correct place value partitioning with flexible partitions for 36." },
      { id: "math-1-2-a2", title: "Mystery Number", type: "solve", instruction: "I have 5 tens and 3 ones. What number am I? I have 7 tens and 0 ones. What am I? I have 12 ones and 2 tens. What am I? Make up 5 of your own.", expectedOutcome: "Correct answers (53, 70, 32) with 5 original riddles." },
      { id: "math-1-2-a3", title: "Break Apart Bingo", type: "paper-practice", instruction: "Write the numbers 25, 48, 63, 77, 90 in a column. For each, write 3 different ways to break it apart. Example: 48 = 40+8, 48 = 30+18, 48 = 20+28.", expectedOutcome: "Three valid partitions for each number." }
    ]
  },
  {
    id: "math-1-3",
    code: "AC9M1N03",
    yearLevel: "Year 1",
    subject: "Mathematics",
    strand: "Number",
    title: "Add and subtract numbers within 20",
    description: "Students solve addition and subtraction problems to 20 using counting, number lines, and mental strategies.",
    explanation: "Students develop fluency with addition and subtraction facts to 20. They learn strategies: counting on from the bigger number, using doubles (6+6=12), near doubles (6+7=13), and making ten (8+5 = 8+2+3 = 10+3 = 13).",
    successLooksLike: [
      "Can solve addition problems with totals to 20",
      "Can solve subtraction problems from numbers up to 20",
      "Uses strategies like counting on, doubles, and making ten",
      "Can write number sentences for word problems",
      "Can explain the strategy they used"
    ],
    activities: [
      { id: "math-1-3-a1", title: "Strategy Practice", type: "solve", instruction: "Solve each problem and write which strategy you used (counting on, doubles, near doubles, or make a ten):\n8 + 7 = \n6 + 6 = \n9 + 4 = \n15 - 8 = \n7 + 5 = \n14 - 6 =", expectedOutcome: "Correct answers with appropriate strategy identified for each." },
      { id: "math-1-3-a2", title: "Number Line Jumps", type: "draw", instruction: "Draw a number line from 0 to 20. Show these jumps: Start at 6, add 8 (draw the jumps). Start at 17, subtract 9 (draw the jumps). Write the answer at the end.", expectedOutcome: "Number line with visible jump arcs showing the operations, arriving at correct answers." },
      { id: "math-1-3-a3", title: "Fact Family Houses", type: "paper-practice", instruction: "Draw a house shape for each fact family. Write all 4 related facts inside:\nFamily 1: 5, 8, 13\nFamily 2: 7, 9, 16\nFamily 3: 6, 6, 12", hint: "Each family has 2 addition and 2 subtraction facts (except when the numbers are the same!).", expectedOutcome: "Correct fact families (e.g. 5+8=13, 8+5=13, 13-5=8, 13-8=5)." }
    ]
  },
  {
    id: "math-1-4",
    code: "AC9M1N04",
    yearLevel: "Year 1",
    subject: "Mathematics",
    strand: "Number",
    title: "Use mathematical modelling to solve practical problems involving additive and multiplicative situations",
    description: "Students solve real-world problems by choosing and applying addition, subtraction, or early multiplication/division strategies.",
    explanation: "Students begin to see mathematics as a tool for solving real problems. They choose whether to add or subtract, model problems with drawings or objects, and check if their answer makes sense in context. They also explore simple multiplicative situations like 'how many altogether if there are 3 bags with 4 in each?'",
    successLooksLike: [
      "Can identify whether a problem needs addition or subtraction",
      "Can model a problem using drawings or objects",
      "Can write a number sentence for a word problem",
      "Can check if the answer makes sense"
    ],
    activities: [
      { id: "math-1-4-a1", title: "Problem Solver", type: "solve", instruction: "Solve each problem by drawing a picture and writing a number sentence:\n(a) Tom has 9 stickers. He gets 7 more. How many now?\n(b) There were 16 birds. 8 flew away. How many left?\n(c) 3 bags have 5 lollies each. How many lollies altogether?", expectedOutcome: "Correct solutions with drawings and number sentences (16, 8, 15)." },
      { id: "math-1-4-a2", title: "Make Your Own", type: "write", instruction: "Write your own word problems: one for adding, one for subtracting, and one about equal groups. Draw a picture for each and solve them. Share with a partner.", expectedOutcome: "Three original problems with correct solutions and illustrations." },
      { id: "math-1-4-a3", title: "Does It Make Sense?", type: "paper-practice", instruction: "For each problem, someone got the wrong answer. Find the mistake and fix it:\n(a) 8 + 5 = 12 (What should it be?)\n(b) 15 - 7 = 9 (What's wrong?)\n(c) 'I have 6 apples and ate 3, now I have 9' (Fix the story!)", expectedOutcome: "Errors identified and corrected (13, 8, 'now I have 3')." }
    ]
  },
  {
    id: "math-1-5",
    code: "AC9M1A01",
    yearLevel: "Year 1",
    subject: "Mathematics",
    strand: "Algebra",
    title: "Recognise, continue and create additive and skip counting patterns",
    description: "Students recognise, describe, continue, and create number patterns involving addition and skip counting.",
    explanation: "Building on Foundation patterns, Year 1 focuses on number patterns. Students skip count by 2s, 5s, and 10s and explore growing patterns (2, 4, 6, 8...). They describe rules like 'add 3 each time' and create their own patterns. This develops algebraic thinking — seeing rules and predicting what comes next.",
    successLooksLike: [
      "Can continue skip counting patterns",
      "Can describe the rule of a number pattern",
      "Can create an original number pattern",
      "Can find missing numbers in a pattern"
    ],
    activities: [
      { id: "math-1-5-a1", title: "Pattern Rules", type: "solve", instruction: "Find the rule and write the next 3 numbers:\n2, 4, 6, 8, ___, ___, ___\n5, 10, 15, 20, ___, ___, ___\n3, 6, 9, 12, ___, ___, ___\n1, 3, 5, 7, ___, ___, ___\nWrite the rule for each.", expectedOutcome: "Correct continuations with rules identified (add 2, add 5, add 3, add 2)." },
      { id: "math-1-5-a2", title: "Missing Numbers", type: "paper-practice", instruction: "Fill in the missing numbers:\n10, ___, 30, ___, 50, ___\n4, 8, ___, 16, ___, 24\n___, 6, 9, ___, 15, 18\nHow did you figure out each missing number?", expectedOutcome: "Correct missing numbers with explanation of strategy." },
      { id: "math-1-5-a3", title: "Create a Pattern", type: "create", instruction: "Create 3 different number patterns. For each one: write the first 6 numbers, write the rule, and draw a picture pattern that matches. Challenge: can you make a pattern that counts backwards?", expectedOutcome: "Three original patterns with rules stated and visual representations." }
    ]
  },
  {
    id: "math-1-6",
    code: "AC9M1M01",
    yearLevel: "Year 1",
    subject: "Mathematics",
    strand: "Measurement",
    title: "Measure and compare objects using uniform informal units",
    description: "Students measure length, mass, and capacity using informal units like blocks, cups, and hand spans.",
    explanation: "Students move from comparing to actually measuring. They learn that we need same-sized units with no gaps or overlaps. They measure with paperclips, hand spans, blocks, and cups — building the concept that measurement means 'how many units fit?'",
    successLooksLike: [
      "Can measure length using same-sized informal units (e.g. paperclips)",
      "Understands units must be the same size with no gaps or overlaps",
      "Can compare measurements of different objects",
      "Can estimate before measuring"
    ],
    activities: [
      { id: "math-1-6-a1", title: "Paperclip Measuring", type: "investigate", instruction: "Find 6 objects (pencil, book, shoe, etc.). Estimate how many paperclips long each is, then measure. Record in a table with columns: Object, Estimate, Actual.", expectedOutcome: "A table with estimates and measurements, showing improving estimation skills." },
      { id: "math-1-6-a2", title: "Hand Span Room", type: "paper-practice", instruction: "Measure the width of your desk, a door, and a window using your hand span. Record each measurement. Why might your measurements be different from a friend's?", hint: "A hand span is the distance from your thumb tip to your pinky tip when your hand is spread wide.", expectedOutcome: "Measurements recorded with the insight that different-sized hands give different measurements." },
      { id: "math-1-6-a3", title: "Cup Capacity", type: "investigate", instruction: "Find 3 different containers. Estimate how many cups of water each holds, then test it. Draw the containers in order from holds-the-least to holds-the-most.", expectedOutcome: "Containers measured and ordered by capacity with estimates compared to actual." }
    ]
  },
  {
    id: "math-1-7",
    code: "AC9M1M02",
    yearLevel: "Year 1",
    subject: "Mathematics",
    strand: "Measurement",
    title: "Describe duration using months, weeks, days and hours",
    description: "Students learn to describe and compare the duration of events using formal time units.",
    explanation: "Students move beyond 'before' and 'after' to using specific time units. They learn there are 7 days in a week, about 4 weeks in a month, and 12 months in a year. They read o'clock and half-past on analogue clocks and begin understanding how long activities take.",
    successLooksLike: [
      "Can name months of the year in order",
      "Knows 7 days in a week and can name them",
      "Can read o'clock and half-past on an analogue clock",
      "Can compare durations (an hour vs a minute)"
    ],
    activities: [
      { id: "math-1-7-a1", title: "My Calendar", type: "draw", instruction: "Draw a calendar for the current month. Write in the days, your birthday, and any special events. How many days are in this month? What day of the week is your birthday?", expectedOutcome: "A calendar with correct days and dates, with events marked." },
      { id: "math-1-7-a2", title: "Clock Reading", type: "paper-practice", instruction: "Draw clocks showing: 3 o'clock, 7 o'clock, half past 2, half past 9, 12 o'clock. For each, write one thing you might be doing at that time.", expectedOutcome: "Correctly drawn clock faces with sensible activities." },
      { id: "math-1-7-a3", title: "How Long Does It Take?", type: "investigate", instruction: "Estimate then check: Does tying your shoes take about 1 minute or 1 hour? Does a school day last about 6 minutes or 6 hours? Write 5 activities and say if each takes minutes, hours, or days.", expectedOutcome: "Correct time estimations showing understanding of duration units." }
    ]
  },
  {
    id: "math-1-8",
    code: "AC9M1S01",
    yearLevel: "Year 1",
    subject: "Mathematics",
    strand: "Space",
    title: "Recognise and classify shapes using obvious features",
    description: "Students describe and classify two-dimensional shapes and three-dimensional objects based on their features.",
    explanation: "Students deepen their shape knowledge by focusing on features: number of sides, corners, curved or straight edges, flat or curved faces. They sort and classify shapes in different ways and begin to understand that shapes can look different but still be the same type (e.g. all triangles have 3 sides even if they look different).",
    successLooksLike: [
      "Can classify shapes by features (sides, corners, curves)",
      "Can describe differences between 2D shapes and 3D objects",
      "Recognises shapes in different orientations",
      "Can explain why a shape belongs in a category"
    ],
    activities: [
      { id: "math-1-8-a1", title: "Shape Feature Table", type: "paper-practice", instruction: "Make a table with columns: Shape, Sides, Corners, Straight/Curved. Fill it in for: triangle, square, rectangle, circle, hexagon, pentagon. Which shapes have the same number of sides and corners?", expectedOutcome: "Correct feature counts with observation that all shapes have equal sides and corners (except circle)." },
      { id: "math-1-8-a2", title: "Same or Different?", type: "investigate", instruction: "Draw 4 different-looking triangles (tall, flat, tilted, small). They all look different — why are they ALL triangles? Write what makes a triangle a triangle. Do the same for rectangles.", expectedOutcome: "Multiple triangle variations with the rule '3 sides and 3 corners' identified." },
      { id: "math-1-8-a3", title: "3D Features", type: "draw", instruction: "Draw a cube, cylinder, and cone. For each, count and write: number of flat faces, curved surfaces, edges. Find a real object for each and draw it too.", expectedOutcome: "Correct feature descriptions for each 3D object with real-world examples." }
    ]
  },
  {
    id: "math-1-9",
    code: "AC9M1SP01",
    yearLevel: "Year 1",
    subject: "Mathematics",
    strand: "Statistics",
    title: "Collect, record and represent data in lists, tables and picture graphs",
    description: "Students gather data through observations and surveys, organise it in tables, and represent it using picture graphs.",
    explanation: "Students learn the full data investigation cycle: ask a question, collect data, organise it, display it, and interpret it. They use tally marks, lists, and tables to organise, then create picture graphs where each picture represents one item. They answer questions about their data.",
    successLooksLike: [
      "Can collect data using a survey or observation",
      "Can organise data using tally marks and tables",
      "Can create a picture graph",
      "Can interpret data to answer questions"
    ],
    activities: [
      { id: "math-1-9-a1", title: "Class Pet Survey", type: "investigate", instruction: "Ask 10 people: 'Which pet would you like: cat, dog, fish, or rabbit?' Use tally marks to record answers. Make a picture graph. Which pet was most/least popular? How many more chose the most popular over the least?", expectedOutcome: "Tally chart and picture graph with correct interpretation." },
      { id: "math-1-9-a2", title: "Weather Watch", type: "paper-practice", instruction: "For one week, record the weather each day (sunny, cloudy, rainy, windy). Make a table and a picture graph of your results. Were there more sunny or cloudy days?", expectedOutcome: "A week of weather data presented in table and graph form with comparison." },
      { id: "math-1-9-a3", title: "Graph Questions", type: "write", instruction: "Look at your picture graph from another activity. Write 5 questions that someone could answer using your graph. Include 'how many', 'which is most', and 'how many more' questions. Answer them yourself.", expectedOutcome: "Five meaningful questions about data with correct answers." }
    ]
  },
  {
    id: "math-1-10",
    code: "AC9M1P01",
    yearLevel: "Year 1",
    subject: "Mathematics",
    strand: "Probability",
    title: "Identify outcomes of familiar events and describe them using everyday language",
    description: "Students describe the chance of events happening using words like 'will happen', 'won't happen', and 'might happen'.",
    explanation: "Students begin thinking about probability using everyday language. They classify events as certain (the sun will rise), impossible (a pig will fly), or possible/uncertain (it might rain). They explore that some things always happen, some never happen, and some might or might not happen.",
    successLooksLike: [
      "Can classify events as certain, possible, or impossible",
      "Can give examples of certain, impossible, and possible events",
      "Uses language like 'will happen', 'won't happen', 'might happen'",
      "Understands that 'possible' doesn't mean 'definite'"
    ],
    activities: [
      { id: "math-1-10-a1", title: "Chance Sort", type: "paper-practice", instruction: "Sort these events into 3 columns — Certain, Possible, Impossible:\n- The sun will set tonight\n- You will grow taller than a house\n- It will rain tomorrow\n- A fish will ride a bicycle\n- You will eat food today\n- A coin flip will land on heads", expectedOutcome: "Events correctly sorted with reasoning." },
      { id: "math-1-10-a2", title: "My Chance Events", type: "write", instruction: "Write 3 events that are certain to happen, 3 that are impossible, and 3 that might happen. Draw a picture for your favourite one from each category.", expectedOutcome: "9 events correctly categorised with illustrations." },
      { id: "math-1-10-a3", title: "Will It Happen?", type: "investigate", instruction: "Flip a coin 10 times. Before each flip, predict heads or tails. Record your predictions and results. How many did you get right? Is getting heads certain, impossible, or possible?", expectedOutcome: "10 flips recorded with the understanding that getting heads is possible but not certain." }
    ]
  }
];

// ─── MATHEMATICS YEAR 2 ────────────────────────────────────────────────────

export const mathYear2: Standard[] = [
  {
    id: "math-2-1",
    code: "AC9M2N01",
    yearLevel: "Year 2",
    subject: "Mathematics",
    strand: "Number",
    title: "Recognise, represent and order numbers to at least 1000",
    description: "Students extend place value to hundreds, reading, writing, and ordering three-digit numbers.",
    explanation: "Students now work with hundreds, tens, and ones. They learn that 347 means 3 hundreds, 4 tens, and 7 ones. They partition numbers in different ways (347 = 300+40+7 or 340+7). They compare and order three-digit numbers.",
    successLooksLike: [
      "Can read and write three-digit numbers",
      "Can identify hundreds, tens, and ones in any three-digit number",
      "Can order numbers to 1000",
      "Can partition numbers in different ways",
      "Can skip count by 2s, 5s, 10s, and 100s"
    ],
    activities: [
      { id: "math-2-1-a1", title: "Place Value Partitioning", type: "solve", instruction: "Partition each number in two different ways:\n456 = ___ + ___ + ___\n456 = ___ + ___\n803 = ___ + ___ + ___\n299 = ___ + ___ + ___\nThen write the number that is 100 more and 100 less than each.", expectedOutcome: "Numbers correctly partitioned with correct +100 and -100." },
      { id: "math-2-1-a2", title: "Number Comparison", type: "paper-practice", instruction: "Write >, < or = between each pair:\n352 ___ 325\n700 ___ 699\n481 ___ 481\n909 ___ 910\nThen write 5 of your own comparisons.", expectedOutcome: "Correct use of comparison symbols." },
      { id: "math-2-1-a3", title: "Skip Counting Patterns", type: "paper-practice", instruction: "Complete each pattern:\nBy 5s: 385, 390, 395, ___, ___, ___\nBy 10s: 724, 734, 744, ___, ___, ___\nBy 100s: 156, 256, 356, ___, ___, ___\nWhat do you notice about which digit changes each time?", expectedOutcome: "Patterns completed correctly with observation about which place value changes." }
    ]
  },
  {
    id: "math-2-2",
    code: "AC9M2N02",
    yearLevel: "Year 2",
    subject: "Mathematics",
    strand: "Number",
    title: "Add and subtract two-digit numbers using place value strategies",
    description: "Students use place value understanding to add and subtract two-digit numbers efficiently.",
    explanation: "Students develop mental strategies based on place value. They split numbers into tens and ones: 34+25 = 30+20+4+5 = 50+9 = 59. They jump on number lines and use compensation: 38+19 = 38+20-1 = 57. They begin using the written algorithm for harder problems.",
    successLooksLike: [
      "Can add two-digit numbers using splitting or jumping strategies",
      "Can subtract two-digit numbers mentally",
      "Can explain the strategy used",
      "Can check answers using inverse operations"
    ],
    activities: [
      { id: "math-2-2-a1", title: "Split Strategy", type: "solve", instruction: "Solve using the split strategy (split into tens and ones):\n46 + 33 = (40+30) + (6+3) = ___\n58 + 27 = \n75 - 32 = \n84 - 41 = \nShow your working for each.", expectedOutcome: "Correct answers with clear split strategy working shown." },
      { id: "math-2-2-a2", title: "Jump Strategy", type: "draw", instruction: "Draw a number line and solve by jumping:\n47 + 35 (jump +30, then +5)\n82 - 26 (jump -20, then -6)\nShow each jump with an arc and label.", expectedOutcome: "Number lines with correct jumps arriving at right answers." },
      { id: "math-2-2-a3", title: "Word Problems", type: "write", instruction: "Solve and show your strategy:\n(a) Sam has 45 marbles. He wins 28 more. How many now?\n(b) A book has 93 pages. You've read 47. How many left?\n(c) Write your own addition AND subtraction word problem.", expectedOutcome: "Correct solutions with strategies shown and original word problems." }
    ]
  },
  {
    id: "math-2-3",
    code: "AC9M2N04",
    yearLevel: "Year 2",
    subject: "Mathematics",
    strand: "Number",
    title: "Multiply and divide by one-digit numbers using equal groups and arrays",
    description: "Students model multiplication as equal groups and arrays, and division as sharing equally and grouping.",
    explanation: "Multiplication is introduced through real-world situations: equal groups (3 bags of 5 apples), arrays (4 rows of 6), and repeated addition. Division is sharing (12 shared among 3) and grouping (how many groups of 4 in 12?).",
    successLooksLike: [
      "Can model multiplication using arrays and equal groups",
      "Can write multiplication sentences for visual models",
      "Can share a collection equally (division)",
      "Understands the connection between multiplication and division",
      "Knows 2s, 5s, and 10s multiplication facts"
    ],
    activities: [
      { id: "math-2-3-a1", title: "Array Drawing", type: "draw", instruction: "Draw arrays for: 3 × 4, 5 × 2, 4 × 5, 2 × 6. Write two multiplication sentences for each (e.g. 3 × 4 = 12 AND 4 × 3 = 12). What do you notice?", expectedOutcome: "Correct arrays with both multiplication sentences, noticing that order doesn't change the answer." },
      { id: "math-2-3-a2", title: "Fair Sharing", type: "solve", instruction: "Solve by drawing dots and sharing equally:\n(a) 20 stickers shared among 4 friends\n(b) 15 grapes shared among 3 children\n(c) 18 cards shared among 6 players\nWrite the division sentence for each.", expectedOutcome: "Correct sharing with division sentences (20÷4=5, 15÷3=5, 18÷6=3)." },
      { id: "math-2-3-a3", title: "Real Life Multiplication", type: "write", instruction: "Write your own multiplication word problems for: 3 × 6, 4 × 5, 2 × 9. Each should be about a real-life situation. Solve each one.", hint: "Think about things that come in groups: legs on animals, wheels on cars.", expectedOutcome: "Three realistic word problems with correct solutions." }
    ]
  },
  {
    id: "math-2-4",
    code: "AC9M2N03",
    yearLevel: "Year 2",
    subject: "Mathematics",
    strand: "Number",
    title: "Recognise and interpret common uses of halves, quarters and eighths",
    description: "Students partition shapes and collections into halves, quarters, and eighths, and understand fraction notation.",
    explanation: "Students learn that fractions describe equal parts of a whole. Half means 2 equal parts, quarter means 4 equal parts, eighth means 8 equal parts. They partition shapes and groups of objects, learning that the parts MUST be equal. They connect fractions to division: half of 8 is 8÷2=4.",
    successLooksLike: [
      "Can partition shapes into halves, quarters, and eighths",
      "Understands that fraction parts must be equal",
      "Can find half, quarter, and eighth of a collection",
      "Can recognise and write fraction notation (½, ¼, ⅛)"
    ],
    activities: [
      { id: "math-2-4-a1", title: "Fraction Shapes", type: "draw", instruction: "Draw a circle, square, and rectangle. Divide each into halves, then quarters, then eighths. Colour ½ of the circle, ¼ of the square, and ⅜ of the rectangle. Label each fraction.", expectedOutcome: "Shapes correctly partitioned with fractions labelled and coloured." },
      { id: "math-2-4-a2", title: "Fraction of a Group", type: "solve", instruction: "Find the fraction of each collection:\n½ of 16 = ___\n¼ of 20 = ___\n½ of 10 = ___\n¼ of 8 = ___\n⅛ of 24 = ___\nDraw dots to help you share if needed.", expectedOutcome: "Correct answers (8, 5, 5, 2, 3) with sharing shown." },
      { id: "math-2-4-a3", title: "Fair or Unfair?", type: "investigate", instruction: "Draw a rectangle split into 4 parts in two different ways: once with 4 EQUAL parts (fair quarters) and once with 4 UNEQUAL parts (unfair). Explain why only the equal version shows real quarters. Do the same for halves.", expectedOutcome: "Clear demonstration of why equal parts are essential for fractions." }
    ]
  },
  {
    id: "math-2-5",
    code: "AC9M2A01",
    yearLevel: "Year 2",
    subject: "Mathematics",
    strand: "Algebra",
    title: "Recognise, describe and create additive patterns with numbers",
    description: "Students identify and extend growing number patterns, describe rules, and find missing elements.",
    explanation: "Students work with patterns that grow by adding the same amount each time. They describe rules ('add 4 each time'), find missing numbers in sequences, and create their own patterns. They also explore patterns that decrease (counting backwards by a constant).",
    successLooksLike: [
      "Can continue growing and shrinking number patterns",
      "Can describe the rule of a pattern",
      "Can find missing numbers in a pattern sequence",
      "Can create original patterns and describe their rules"
    ],
    activities: [
      { id: "math-2-5-a1", title: "What's the Rule?", type: "solve", instruction: "Find the rule and continue:\n3, 7, 11, 15, ___, ___, ___\n100, 90, 80, 70, ___, ___, ___\n2, 6, 10, 14, ___, ___, ___\n50, 43, 36, 29, ___, ___, ___", expectedOutcome: "Correct rules (add 4, subtract 10, add 4, subtract 7) and continuations." },
      { id: "math-2-5-a2", title: "Fill the Gaps", type: "paper-practice", instruction: "Find the missing numbers:\n5, ___, 15, 20, ___, 30\n___, 12, 18, ___, 30, 36\n100, 88, ___, 64, ___, 40", expectedOutcome: "Correct missing numbers found by identifying the pattern rule." },
      { id: "math-2-5-a3", title: "Pattern Creator", type: "create", instruction: "Create 4 different number patterns: one adding by 3, one adding by 7, one subtracting by 5, and one of your choice. Write 6 numbers for each and the rule. Challenge: make a pattern starting from a 3-digit number!", expectedOutcome: "Four patterns with rules clearly stated." }
    ]
  },
  {
    id: "math-2-6",
    code: "AC9M2M01",
    yearLevel: "Year 2",
    subject: "Mathematics",
    strand: "Measurement",
    title: "Measure and compare lengths using uniform informal and formal units",
    description: "Students measure length using informal units and are introduced to centimetres and metres as standard units.",
    explanation: "Students transition from informal units (paperclips, hand spans) to standard units (centimetres, metres). They learn that standard units allow everyone to get the same measurement. They use rulers to measure in centimetres and compare lengths using both estimation and measurement.",
    successLooksLike: [
      "Can measure objects using centimetres and a ruler",
      "Understands why standard units are needed",
      "Can estimate lengths in centimetres before measuring",
      "Can compare lengths and order objects by size"
    ],
    activities: [
      { id: "math-2-6-a1", title: "Ruler Practice", type: "investigate", instruction: "Measure these items in centimetres using a ruler: your pencil, your foot, this page, your hand span. Record each measurement. Which is longest? Which is shortest?", expectedOutcome: "Accurate measurements in centimetres with correct comparison." },
      { id: "math-2-6-a2", title: "Estimate Then Measure", type: "paper-practice", instruction: "For 5 objects, first estimate the length in cm, then measure. Record in a table: Object | Estimate | Actual | Difference. Were you close?", expectedOutcome: "5 objects measured with estimates, showing improving estimation accuracy." },
      { id: "math-2-6-a3", title: "Metre Hunt", type: "investigate", instruction: "Find things that are: shorter than 1 metre, about 1 metre, and longer than 1 metre. List 3 items in each category. How many centimetres are in 1 metre?", expectedOutcome: "Items correctly categorised with the knowledge that 1 metre = 100 cm." }
    ]
  },
  {
    id: "math-2-7",
    code: "AC9M2M02",
    yearLevel: "Year 2",
    subject: "Mathematics",
    strand: "Measurement",
    title: "Read clocks to the quarter hour and use calendars",
    description: "Students tell time to quarter hours on analogue clocks and use calendars to identify dates and plan.",
    explanation: "Students extend their clock-reading skills to quarter past and quarter to. They learn that the clock face is divided into four quarters, and connect this to fractions. They also become confident using calendars to find dates, count days, and plan events.",
    successLooksLike: [
      "Can read analogue clocks to quarter past and quarter to",
      "Can draw clock hands for given times",
      "Can use a calendar to find dates and days",
      "Understands the relationship between minutes and hours"
    ],
    activities: [
      { id: "math-2-7-a1", title: "Quarter Hour Clocks", type: "draw", instruction: "Draw clock faces showing: quarter past 3, half past 7, quarter to 5, quarter past 11, quarter to 9. Write each time in words and digital format (e.g. 3:15).", expectedOutcome: "Correctly drawn clocks with times in both formats." },
      { id: "math-2-7-a2", title: "My Weekly Schedule", type: "paper-practice", instruction: "Make a weekly schedule showing what you do at: 8:00, 9:00, 12:30, 3:15, and 6:00 for each school day. Use a table with days across the top.", expectedOutcome: "A completed weekly schedule with correct time representations." },
      { id: "math-2-7-a3", title: "Calendar Questions", type: "solve", instruction: "Using a calendar, answer: How many days until the end of the month? What day of the week is the 15th? How many Saturdays are in this month? If today is Wednesday, what day will it be in 10 days?", expectedOutcome: "Correct answers demonstrating calendar reading skills." }
    ]
  },
  {
    id: "math-2-8",
    code: "AC9M2S01",
    yearLevel: "Year 2",
    subject: "Mathematics",
    strand: "Space",
    title: "Describe the features of three-dimensional objects",
    description: "Students identify and describe the faces, edges, and vertices of 3D objects and relate them to 2D shapes.",
    explanation: "Students explore 3D objects more formally. They learn that a cube has 6 faces (all squares), 12 edges, and 8 vertices (corners). They discover that 3D objects are made up of 2D shapes — the face of a cylinder is a circle, the face of a rectangular prism is a rectangle.",
    successLooksLike: [
      "Can identify faces, edges, and vertices on 3D objects",
      "Can count faces, edges, and vertices accurately",
      "Can name the 2D shapes that form the faces of 3D objects",
      "Can describe 3D objects using mathematical language"
    ],
    activities: [
      { id: "math-2-8-a1", title: "3D Feature Table", type: "paper-practice", instruction: "Make a table with columns: Object, Faces, Edges, Vertices, Face Shapes. Fill in for: cube, rectangular prism, triangular prism, cylinder, cone, sphere. Which has the most faces?", expectedOutcome: "Correct counts for each 3D object (cube: 6,12,8; rectangular prism: 6,12,8; etc.)." },
      { id: "math-2-8-a2", title: "Face Prints", type: "draw", instruction: "If you could dip each 3D object in paint and stamp it, what shape would it make? Draw the 'face prints' for a cube (all faces), cylinder (top and side), and triangular prism (all faces).", expectedOutcome: "Correct 2D face shapes identified for each 3D object." },
      { id: "math-2-8-a3", title: "Build and Describe", type: "create", instruction: "Build a structure using boxes, cans, and balls. Draw your structure. Label each part with its 3D name. Count the total number of faces, edges, and vertices in your whole structure.", expectedOutcome: "A labelled structure drawing with correct 3D vocabulary and feature counts." }
    ]
  },
  {
    id: "math-2-9",
    code: "AC9M2SP01",
    yearLevel: "Year 2",
    subject: "Mathematics",
    strand: "Statistics",
    title: "Collect, organise and represent data using tally marks, tables and simple graphs",
    description: "Students collect data, organise using tables and tally marks, and represent using column graphs and picture graphs.",
    explanation: "Students refine their data skills by using tally marks (groups of 5), creating frequency tables, and making column graphs. They learn to give graphs a title and labels. They compare data and draw simple conclusions. They begin to understand that the same data can be shown in different ways.",
    successLooksLike: [
      "Can use tally marks to record data",
      "Can create a frequency table from tallies",
      "Can draw a column graph with title and labels",
      "Can interpret graphs to answer questions"
    ],
    activities: [
      { id: "math-2-9-a1", title: "Favourite Sport Survey", type: "investigate", instruction: "Survey 15 people about their favourite sport (soccer, swimming, basketball, cricket, other). Use tally marks, then convert to a frequency table, then draw a column graph with a title and axis labels.", expectedOutcome: "Tally chart, frequency table, and labelled column graph all showing the same data correctly." },
      { id: "math-2-9-a2", title: "Graph Reading", type: "solve", instruction: "A picture graph shows: ⚽⚽⚽⚽ Soccer, 🏊🏊🏊 Swimming, 🏀🏀🏀🏀🏀 Basketball, 🏏🏏 Cricket. Answer: Which sport is most popular? How many people were surveyed? How many more chose basketball than cricket?", expectedOutcome: "Correct answers: Basketball, 14 people, 3 more." },
      { id: "math-2-9-a3", title: "Two Ways to Show", type: "create", instruction: "Ask 12 people their favourite colour (red, blue, green, yellow). Show the same data as: (1) a picture graph and (2) a column graph. Do they both show the same thing? Which do you think is easier to read?", expectedOutcome: "Same data shown in two graph types with comparison reflection." }
    ]
  },
  {
    id: "math-2-10",
    code: "AC9M2P01",
    yearLevel: "Year 2",
    subject: "Mathematics",
    strand: "Probability",
    title: "Identify practical activities and everyday events that involve chance",
    description: "Students describe the likelihood of events using a scale from impossible to certain and conduct chance experiments.",
    explanation: "Students refine their probability language from Year 1, adding 'likely' and 'unlikely' to their vocabulary. They order events on a chance scale from impossible to certain. They conduct simple experiments (rolling dice, spinning spinners) and compare expected results with actual results.",
    successLooksLike: [
      "Can use the words impossible, unlikely, possible, likely, certain",
      "Can order events from least to most likely",
      "Can conduct a simple chance experiment",
      "Understands that results of chance events vary"
    ],
    activities: [
      { id: "math-2-10-a1", title: "Chance Line", type: "draw", instruction: "Draw a line from 'Impossible' to 'Certain'. Place these events on the line: rolling a 7 on a normal dice, it will get dark tonight, it will snow in summer, rolling an even number on a dice, a coin landing on heads.", expectedOutcome: "Events correctly placed on the chance continuum." },
      { id: "math-2-10-a2", title: "Dice Experiment", type: "investigate", instruction: "Roll a dice 30 times. Record each result using tally marks. Make a table. Did each number come up about the same? Which number came up most? Is that what you expected?", expectedOutcome: "30 rolls recorded with reflection that results should be roughly equal but vary." },
      { id: "math-2-10-a3", title: "Design a Spinner", type: "create", instruction: "Design 3 spinners: one where red is most likely, one where all colours are equally likely, and one where blue is impossible. Colour and label each spinner. Explain why each spinner works that way.", expectedOutcome: "Three correctly designed spinners with explanations about area and likelihood." }
    ]
  }
];

// ─── MATHEMATICS YEAR 3 ────────────────────────────────────────────────────

export const mathYear3: Standard[] = [
  {
    id: "math-3-1",
    code: "AC9M3N01",
    yearLevel: "Year 3",
    subject: "Mathematics",
    strand: "Number",
    title: "Recognise, represent and order numbers to at least 10 000",
    description: "Students work with four-digit numbers, understanding thousands place value, and represent numbers in expanded form.",
    explanation: "Students extend their understanding to include thousands. They learn that 4,527 means 4 thousands, 5 hundreds, 2 tens, and 7 ones. They compare, order, and round four-digit numbers.",
    successLooksLike: [
      "Can read and write four-digit numbers",
      "Can identify the value of each digit in a four-digit number",
      "Can compare and order four-digit numbers",
      "Can round numbers to the nearest 10, 100, and 1000",
      "Can partition numbers in multiple ways"
    ],
    activities: [
      { id: "math-3-1-a1", title: "Expanded Form Challenge", type: "solve", instruction: "Write each number in expanded form:\n6,482 = ___ + ___ + ___ + ___\n3,015 = ___ + ___ + ___\n9,900 = ___ + ___\nThen create 3 four-digit numbers from these digits: 7, 3, 5, 1. Order them from smallest to largest.", expectedOutcome: "Correct expanded forms and three different four-digit numbers ordered correctly." },
      { id: "math-3-1-a2", title: "Rounding Round-Up", type: "paper-practice", instruction: "Round each number to the nearest 10, 100, and 1000:\n4,567 → nearest 10: ___ | nearest 100: ___ | nearest 1000: ___\n2,345 → nearest 10: ___ | nearest 100: ___ | nearest 1000: ___\n8,051 → nearest 10: ___ | nearest 100: ___ | nearest 1000: ___", hint: "Look at the digit to the RIGHT of the place you're rounding to. If it's 5 or more, round up!", expectedOutcome: "All numbers correctly rounded to each place value." },
      { id: "math-3-1-a3", title: "Number Detective", type: "solve", instruction: "I am a 4-digit number. My thousands digit is 6. My hundreds digit is half my thousands digit. My tens digit is the sum of my thousands and hundreds digits minus 5. My ones digit is 0. What number am I? Make up 3 riddles like this!", expectedOutcome: "Correct answer (6,340) and three original number riddles." }
    ]
  },
  {
    id: "math-3-2",
    code: "AC9M3N03",
    yearLevel: "Year 3",
    subject: "Mathematics",
    strand: "Number",
    title: "Add and subtract two- and three-digit numbers",
    description: "Students use place value strategies and formal written methods to add and subtract with trading/regrouping.",
    explanation: "Students develop efficient mental and written strategies. They learn the formal written algorithm (column addition/subtraction) and understand WHY trading works. They estimate first to check reasonableness.",
    successLooksLike: [
      "Can add two- and three-digit numbers with regrouping",
      "Can subtract with trading/borrowing",
      "Can estimate answers before calculating",
      "Can check answers using inverse operations",
      "Can explain the strategy used"
    ],
    activities: [
      { id: "math-3-2-a1", title: "Column Addition & Subtraction", type: "solve", instruction: "Set these out in columns and solve. Show all working and trading:\n467 + 285 = \n803 - 456 = \n594 + 378 = \n700 - 243 = \nCheck each answer by using the inverse operation.", expectedOutcome: "Correct answers with clear working showing regrouping/trading and inverse checks." },
      { id: "math-3-2-a2", title: "Estimation Station", type: "paper-practice", instruction: "For each problem, first ESTIMATE by rounding to the nearest 100, then CALCULATE the exact answer:\n388 + 215\n721 - 489\n456 + 399\nHow close were your estimates?", expectedOutcome: "Reasonable estimates followed by exact calculations, with comparison." },
      { id: "math-3-2-a3", title: "Word Problem Challenge", type: "write", instruction: "Write and solve a word problem for each operation:\n(a) Adding two three-digit numbers\n(b) Subtracting a two-digit number from a three-digit number\n(c) A two-step problem using both addition and subtraction", expectedOutcome: "Three realistic word problems with correct solutions and clear working." }
    ]
  },
  {
    id: "math-3-3",
    code: "AC9M3N04",
    yearLevel: "Year 3",
    subject: "Mathematics",
    strand: "Number",
    title: "Recall multiplication facts for 2, 3, 5 and 10",
    description: "Students develop fluency with multiplication and related division facts for 2, 3, 5, and 10.",
    explanation: "Students memorise times tables for 2, 3, 5, and 10, understanding the patterns in each. They learn that multiplication and division are related: if 3 × 5 = 15, then 15 ÷ 5 = 3.",
    successLooksLike: [
      "Can recall 2×, 3×, 5×, and 10× tables from memory",
      "Can use known multiplication facts to find related division facts",
      "Can identify patterns in times tables",
      "Can apply facts to solve simple word problems"
    ],
    activities: [
      { id: "math-3-3-a1", title: "Times Tables Grid", type: "paper-practice", instruction: "Create a multiplication grid for 2, 3, 5, and 10 (multiplied by 1 through 12). Colour any patterns you notice. What's special about the 5s column? The 10s column?", expectedOutcome: "Completed grid with patterns identified (5s end in 0 or 5, 10s end in 0, 2s are always even)." },
      { id: "math-3-3-a2", title: "Fact Family Triangles", type: "draw", instruction: "Draw triangles with the product at the top and two factors at the bottom. Write all 4 facts for each:\nTriangle 1: 30, 5, 6\nTriangle 2: 24, 3, 8\nTriangle 3: 20, 10, 2\nMake 3 of your own.", expectedOutcome: "Correct fact families (e.g. 5×6=30, 6×5=30, 30÷5=6, 30÷6=5)." },
      { id: "math-3-3-a3", title: "Speed Challenge", type: "solve", instruction: "Answer as fast as you can, then check:\n3×7= | 5×8= | 2×9= | 10×6= | 3×4= | 5×5= | 2×12= | 10×11= | 3×9= | 5×7= | 2×6= | 10×8=\nRecord your time. Try again tomorrow!", expectedOutcome: "All answers correct with time recorded for tracking improvement." }
    ]
  },
  {
    id: "math-3-4",
    code: "AC9M3N05",
    yearLevel: "Year 3",
    subject: "Mathematics",
    strand: "Number",
    title: "Represent, compare and order fractions with denominators 2, 3, 4, 5 and 8",
    description: "Students model, compare, and order unit and non-unit fractions using area models and number lines.",
    explanation: "Students extend their fraction knowledge beyond halves and quarters. They learn that the denominator tells how many equal parts the whole is divided into, and the numerator tells how many parts we have. They compare fractions using diagrams and number lines, discovering that ½ = 2/4 = 4/8.",
    successLooksLike: [
      "Can represent fractions on area models and number lines",
      "Can compare fractions with the same denominator",
      "Can identify equivalent fractions (e.g. ½ = 2/4)",
      "Can order simple fractions from smallest to largest"
    ],
    activities: [
      { id: "math-3-4-a1", title: "Fraction Wall", type: "draw", instruction: "Draw a fraction wall: 1 whole, halves, thirds, quarters, fifths, eighths. Make all rows the same length. Use your wall to find: Which is bigger, ⅓ or ¼? Which fractions line up with ½?", expectedOutcome: "A complete fraction wall with correct comparisons and equivalent fractions identified." },
      { id: "math-3-4-a2", title: "Fraction Number Line", type: "paper-practice", instruction: "Draw a number line from 0 to 1. Mark and label: ½, ¼, ¾, ⅓, ⅔, ⅕, ⅛. Order these from smallest to largest: ¾, ¼, ½, ⅛.", expectedOutcome: "Fractions correctly placed on number line and ordered (⅛, ¼, ½, ¾)." },
      { id: "math-3-4-a3", title: "Pizza Fractions", type: "solve", instruction: "Draw 4 identical pizzas. Divide them into: halves, quarters, thirds, and eighths. Colour: ½ of the first, ¾ of the second, ⅔ of the third, ⅜ of the fourth. Which pizza has the most coloured?", expectedOutcome: "Pizzas correctly divided and coloured with correct comparison (¾ is most)." }
    ]
  },
  {
    id: "math-3-5",
    code: "AC9M3A01",
    yearLevel: "Year 3",
    subject: "Mathematics",
    strand: "Algebra",
    title: "Describe and create number patterns involving addition and subtraction",
    description: "Students identify, extend, and create number patterns, describing rules using mathematical language.",
    explanation: "Students work with more complex patterns, including patterns that involve larger numbers, two-step rules, and patterns in multiplication tables. They describe rules precisely and use them to predict terms further in the sequence.",
    successLooksLike: [
      "Can identify and describe the rule of complex number patterns",
      "Can extend patterns to find terms not adjacent to given ones",
      "Can create patterns from given rules",
      "Can find errors in patterns"
    ],
    activities: [
      { id: "math-3-5-a1", title: "Pattern Investigator", type: "solve", instruction: "Find the rule and the next 4 numbers:\n7, 14, 21, 28, ___, ___, ___, ___\n200, 175, 150, 125, ___, ___, ___, ___\n1, 4, 9, 16, ___, ___, ___, ___\nThe third one is tricky! Hint: look at the differences.", expectedOutcome: "Correct rules (add 7, subtract 25, square numbers) and continuations." },
      { id: "math-3-5-a2", title: "Error Finder", type: "paper-practice", instruction: "Each pattern has ONE mistake. Find it and fix it:\n5, 10, 15, 21, 25, 30\n100, 92, 84, 76, 70, 60\n3, 6, 12, 24, 46, 96\nExplain how you found each error.", expectedOutcome: "Errors identified (21→20, 70→68, 46→48) with explanations." },
      { id: "math-3-5-a3", title: "Pattern Stories", type: "create", instruction: "Create a number pattern for each situation:\n(a) A plant grows 3cm every week (start at 5cm)\n(b) You save $8 every week (start at $0)\n(c) A jar has 50 lollies and 4 are eaten each day", expectedOutcome: "Three contextual patterns with at least 6 terms each." }
    ]
  },
  {
    id: "math-3-6",
    code: "AC9M3M01",
    yearLevel: "Year 3",
    subject: "Mathematics",
    strand: "Measurement",
    title: "Measure and compare objects using metric units for length, mass and capacity",
    description: "Students use centimetres, metres, grams, kilograms, millilitres, and litres to measure and compare.",
    explanation: "Students become confident with metric units. They know that 100 cm = 1 m, 1000 g = 1 kg, and 1000 mL = 1 L. They choose appropriate units for different objects (cm for a pencil, m for a room, kg for a person) and use measuring tools accurately.",
    successLooksLike: [
      "Can measure length in cm and m using appropriate tools",
      "Can measure mass using scales (grams and kilograms)",
      "Can measure capacity in mL and L",
      "Can choose appropriate units for different objects",
      "Knows unit conversions (100 cm = 1 m, 1000 g = 1 kg, 1000 mL = 1 L)"
    ],
    activities: [
      { id: "math-3-6-a1", title: "Unit Choice Challenge", type: "paper-practice", instruction: "Which unit would you use to measure: the length of an ant (mm, cm, m, km), the mass of a dog (g, kg), the capacity of a swimming pool (mL, L)? Choose the best unit for 10 different items and explain your choice.", expectedOutcome: "Appropriate units chosen with clear reasoning." },
      { id: "math-3-6-a2", title: "Conversion Practice", type: "solve", instruction: "Convert: 3 m = ___ cm | 200 cm = ___ m | 2 kg = ___ g | 5000 mL = ___ L | 1.5 m = ___ cm | 4500 g = ___ kg ___ g. Show your working.", expectedOutcome: "Correct conversions (300, 2, 2000, 5, 150, 4 kg 500 g)." },
      { id: "math-3-6-a3", title: "Kitchen Scientist", type: "investigate", instruction: "In the kitchen, find 5 items. For each, record the mass (from the label) and capacity (if liquid). Convert at least 3 measurements to a different unit. Which item is heaviest? Lightest?", expectedOutcome: "5 items recorded with correct conversions and comparisons." }
    ]
  },
  {
    id: "math-3-7",
    code: "AC9M3M03",
    yearLevel: "Year 3",
    subject: "Mathematics",
    strand: "Measurement",
    title: "Read and record time to the nearest minute, and calculate elapsed time",
    description: "Students read analogue and digital clocks to the minute and calculate how long events take.",
    explanation: "Students learn that there are 60 minutes in an hour and 60 seconds in a minute. They read all times on analogue clocks (not just o'clock and half past). They calculate elapsed time: if a movie starts at 2:15 and ends at 4:00, it is 1 hour 45 minutes long.",
    successLooksLike: [
      "Can read analogue clocks to the nearest minute",
      "Can read and write digital time",
      "Can calculate elapsed time",
      "Knows 60 minutes = 1 hour and 60 seconds = 1 minute"
    ],
    activities: [
      { id: "math-3-7-a1", title: "Time to the Minute", type: "draw", instruction: "Draw clock faces showing: 2:47, 10:13, 6:55, 8:08, 11:32. Write each in digital format. Then draw the time that is 25 minutes after each.", expectedOutcome: "Correctly drawn clocks with digital times and correct 'plus 25 minutes' calculations." },
      { id: "math-3-7-a2", title: "Elapsed Time Problems", type: "solve", instruction: "Calculate how much time passes:\n(a) Start: 9:15 → End: 10:30\n(b) Start: 2:45 → End: 4:20\n(c) A movie is 1 hour 48 minutes. If it starts at 6:30, when does it end?\nDraw a number line to help if needed.", expectedOutcome: "Correct elapsed times: 1 hour 15 min, 1 hour 35 min, ends at 8:18." },
      { id: "math-3-7-a3", title: "Time My Day", type: "investigate", instruction: "Track your activities for an afternoon. Record start and end times. Calculate how long each activity took. What took the longest? Make a simple bar graph of your activities and their durations.", expectedOutcome: "Activities timed and graphed with correct elapsed time calculations." }
    ]
  },
  {
    id: "math-3-8",
    code: "AC9M3S01",
    yearLevel: "Year 3",
    subject: "Mathematics",
    strand: "Space",
    title: "Make, compare and classify objects using key features of shapes",
    description: "Students investigate symmetry, angles, and the properties of 2D shapes and 3D objects.",
    explanation: "Students explore shapes more deeply. They investigate symmetry (can a shape be folded in half to match?), right angles (square corners), and classify shapes by their properties. They learn that regular shapes have all sides and angles equal.",
    successLooksLike: [
      "Can identify lines of symmetry in shapes",
      "Can identify right angles in shapes and real objects",
      "Can classify shapes as regular or irregular",
      "Can draw shapes with specific properties"
    ],
    activities: [
      { id: "math-3-8-a1", title: "Symmetry Explorer", type: "draw", instruction: "Draw these shapes and mark ALL lines of symmetry: square, rectangle, equilateral triangle, circle, regular pentagon. How many lines of symmetry does each have? Which shape has the most?", expectedOutcome: "Correct symmetry lines (square: 4, rectangle: 2, equilateral triangle: 3, circle: infinite, pentagon: 5)." },
      { id: "math-3-8-a2", title: "Right Angle Hunt", type: "investigate", instruction: "Make a right angle tester from the corner of a piece of paper. Find 10 right angles in your classroom or home. Draw 3 shapes that have right angles and 3 that don't.", expectedOutcome: "10 right angles found with shapes correctly classified." },
      { id: "math-3-8-a3", title: "Shape Challenge", type: "create", instruction: "Draw a shape that has: exactly 4 sides and 2 lines of symmetry (what is it?). Then: exactly 3 sides and 1 line of symmetry. Then: 6 sides and 6 lines of symmetry. Name each shape!", expectedOutcome: "Rectangle, isosceles triangle, and regular hexagon drawn and named." }
    ]
  },
  {
    id: "math-3-9",
    code: "AC9M3SP01",
    yearLevel: "Year 3",
    subject: "Mathematics",
    strand: "Statistics",
    title: "Acquire data, organise into categories, and create displays including column graphs and picture graphs",
    description: "Students conduct data investigations, create column graphs, and interpret results with one-to-many correspondence.",
    explanation: "Students learn that in picture graphs, one symbol can represent more than one item (one-to-many correspondence). They create column graphs with appropriate scales and learn to interpret data displays made by others. They ask and answer questions about data.",
    successLooksLike: [
      "Can collect and organise data into categories",
      "Can create column graphs with correct scales and labels",
      "Can use one-to-many correspondence in picture graphs",
      "Can interpret and compare data from graphs"
    ],
    activities: [
      { id: "math-3-9-a1", title: "Scaled Picture Graph", type: "create", instruction: "Survey 20 people about their favourite season. Make a picture graph where each picture = 2 people. Include a title, labels, and a key. What if your total is an odd number for a season?", expectedOutcome: "A scaled picture graph with key, handling half-pictures for odd numbers." },
      { id: "math-3-9-a2", title: "Column Graph Builder", type: "draw", instruction: "Data: 12 people like pizza, 8 like pasta, 15 like tacos, 5 like sushi. Create a column graph with a scale that goes up by 2s. Title it, label the axes, and write 3 questions someone could answer from your graph.", expectedOutcome: "Correct column graph with appropriate scale, labels, and 3 interpretive questions." },
      { id: "math-3-9-a3", title: "Data Investigation", type: "investigate", instruction: "Choose your own question to investigate (e.g., 'What is the most common shoe colour in the family?'). Collect data, make a table, create a graph, and write 3 sentences about what you found.", expectedOutcome: "A complete data investigation cycle with graph and written interpretation." }
    ]
  },
  {
    id: "math-3-10",
    code: "AC9M3P01",
    yearLevel: "Year 3",
    subject: "Mathematics",
    strand: "Probability",
    title: "Conduct chance experiments, list possible outcomes, and describe likelihood",
    description: "Students identify possible outcomes of chance events and conduct repeated trials to observe variation.",
    explanation: "Students list all possible outcomes of simple experiments (flipping a coin: heads or tails; rolling a die: 1,2,3,4,5,6). They conduct experiments many times to see that results vary but patterns emerge. They compare expected and actual results.",
    successLooksLike: [
      "Can list all possible outcomes of a simple experiment",
      "Can conduct a chance experiment and record results",
      "Can compare results with expected outcomes",
      "Understands that more trials give more reliable patterns"
    ],
    activities: [
      { id: "math-3-10-a1", title: "All Possible Outcomes", type: "paper-practice", instruction: "List ALL possible outcomes for: (a) flipping a coin (b) rolling a normal dice (c) picking a day of the week at random (d) choosing from red, blue, green marbles in a bag. How many outcomes for each?", expectedOutcome: "Complete lists (2, 6, 7, 3 outcomes respectively)." },
      { id: "math-3-10-a2", title: "Dice Experiment", type: "investigate", instruction: "Roll a dice 36 times. Record results in a tally chart. If the dice is fair, how many times would you expect each number? Compare your results to the expected. Make a column graph of your results.", expectedOutcome: "36 rolls recorded with comparison to expected (6 each) and column graph." },
      { id: "math-3-10-a3", title: "Spinner Investigation", type: "create", instruction: "Make a spinner with 4 equal sections: 2 red, 1 blue, 1 yellow. Before spinning, predict which colour will come up most in 20 spins. Spin 20 times and record. Were you right? Why?", expectedOutcome: "Correct prediction (red), results recorded, with explanation that red has more area." }
    ]
  }
];

// ─── MATHEMATICS YEAR 4 ────────────────────────────────────────────────────

export const mathYear4: Standard[] = [
  {
    id: "math-4-1",
    code: "AC9M4N01",
    yearLevel: "Year 4",
    subject: "Mathematics",
    strand: "Number",
    title: "Recognise and extend the number system to 5-digit numbers and beyond",
    description: "Students work with numbers to at least 50,000, applying place value to read, write, compare, and order large numbers.",
    explanation: "Students add the ten-thousands place to their understanding. They read and write 5-digit numbers, partition them, and use place value to compare and order. They round numbers for estimation and understand that our system extends infinitely.",
    successLooksLike: [
      "Can read and write numbers to at least 50,000",
      "Can identify the value of each digit in 5-digit numbers",
      "Can compare and order 5-digit numbers",
      "Can round to the nearest 10, 100, 1000, and 10,000"
    ],
    activities: [
      { id: "math-4-1-a1", title: "Big Number Place Value", type: "solve", instruction: "Write the value of the underlined digit: 4̲2,567 | 38,1̲49 | 27,56̲3 | 1̲5,802. Then write each number in expanded form and round each to the nearest 1,000.", expectedOutcome: "Correct digit values, expanded forms, and rounding." },
      { id: "math-4-1-a2", title: "Number Ordering", type: "paper-practice", instruction: "Order from smallest to largest: 42,156 | 42,561 | 24,651 | 42,165 | 24,156. Then find the number exactly halfway between 30,000 and 40,000.", expectedOutcome: "Correct ordering and 35,000 identified as the midpoint." },
      { id: "math-4-1-a3", title: "Number Riddles", type: "write", instruction: "Write 4 riddles for 5-digit numbers using place value clues. Example: 'My ten-thousands digit is 3, my ones digit is twice my ten-thousands digit...' Give each riddle to someone to solve!", expectedOutcome: "4 solvable riddles with correct answers." }
    ]
  },
  {
    id: "math-4-2",
    code: "AC9M4N06",
    yearLevel: "Year 4",
    subject: "Mathematics",
    strand: "Number",
    title: "Recall multiplication facts to 10 × 10 and related division facts",
    description: "Students develop fluency with all multiplication facts to 10 × 10 and their related division facts.",
    explanation: "This is the year for times tables mastery! Students complete their knowledge of all multiplication facts from 1×1 to 10×10. They develop automatic recall and learn to use known facts to derive unknown ones.",
    successLooksLike: [
      "Can recall all multiplication facts to 10 × 10 within 3 seconds",
      "Can state the related division fact for any multiplication fact",
      "Can use known facts to figure out forgotten facts",
      "Can apply multiplication and division to word problems"
    ],
    activities: [
      { id: "math-4-2-a1", title: "Full Times Table Chart", type: "paper-practice", instruction: "Create a complete 10×10 multiplication chart from memory. Then circle all the square numbers (4×4=16, etc.). How many square numbers are there?", expectedOutcome: "Complete correct chart with 10 square numbers identified (1,4,9,16,25,36,49,64,81,100)." },
      { id: "math-4-2-a2", title: "Derived Facts", type: "solve", instruction: "Show how you can use facts you know to work out:\n7 × 8 (use 7×7+7 or 8×7)\n6 × 9 (use 6×10-6)\n8 × 6 (use 8×5+8)\n9 × 7 (use 10×7-7)\nWrite out each strategy clearly.", expectedOutcome: "Clear demonstration of deriving facts with correct answers." },
      { id: "math-4-2-a3", title: "Division Detective", type: "solve", instruction: "Solve these division problems, then write the multiplication fact that helped:\n72 ÷ 8 = ___ because ___\n63 ÷ 9 = ___ because ___\n48 ÷ 6 = ___ because ___\n56 ÷ 7 = ___ because ___", expectedOutcome: "Correct quotients with supporting multiplication facts." }
    ]
  },
  {
    id: "math-4-3",
    code: "AC9M4N02",
    yearLevel: "Year 4",
    subject: "Mathematics",
    strand: "Number",
    title: "Investigate number sequences involving multiples, factors and divisibility",
    description: "Students explore factors, multiples, and divisibility rules, and find factor pairs of whole numbers.",
    explanation: "Students learn that factors are numbers that divide evenly into another number, and multiples are the results of multiplying. They find all factor pairs and learn divisibility rules for 2, 3, 5, and 10.",
    successLooksLike: [
      "Can list all factors of a number",
      "Can identify multiples of a number",
      "Can apply divisibility rules for 2, 5, and 10",
      "Can find all factor pairs for a given number"
    ],
    activities: [
      { id: "math-4-3-a1", title: "Factor Rainbows", type: "draw", instruction: "Draw factor rainbows for: 12, 24, 36, and 48. List all factor pairs and connect them with rainbow arcs. Which number has the most factors?", hint: "Start with 1 × the number, then 2 × ?, then 3 × ?, and keep going.", expectedOutcome: "Correct factor rainbows with all factor pairs identified." },
      { id: "math-4-3-a2", title: "Divisibility Rules", type: "paper-practice", instruction: "Test each number for divisibility by 2, 3, 5, and 10:\n345: ÷2? ÷3? ÷5? ÷10?\n270: ÷2? ÷3? ÷5? ÷10?\n168: ÷2? ÷3? ÷5? ÷10?\nWrite the rules you used.", expectedOutcome: "Correct divisibility checks with rules stated." },
      { id: "math-4-3-a3", title: "Multiple Patterns", type: "investigate", instruction: "List the first 12 multiples of 4 and the first 12 multiples of 6. Circle numbers in BOTH lists. These are common multiples! What is the smallest common multiple?", expectedOutcome: "Correct multiples with common multiples identified. LCM of 4 and 6 is 12." }
    ]
  },
  {
    id: "math-4-4",
    code: "AC9M4N04",
    yearLevel: "Year 4",
    subject: "Mathematics",
    strand: "Number",
    title: "Use written strategies to add and subtract numbers with up to 4 digits",
    description: "Students apply formal written algorithms for addition and subtraction with larger numbers and solve multi-step problems.",
    explanation: "Students consolidate the column addition and subtraction algorithms with numbers up to 4 digits. They handle multiple regrouping, work with problems involving zeros (e.g. 5000 - 2347), and solve multi-step real-world problems requiring both operations.",
    successLooksLike: [
      "Can add and subtract 4-digit numbers using written methods",
      "Can handle multiple regrouping in one calculation",
      "Can subtract from numbers with zeros",
      "Can solve multi-step problems involving both operations"
    ],
    activities: [
      { id: "math-4-4-a1", title: "Four-Digit Calculations", type: "solve", instruction: "Solve using the written method. Show all working:\n3,467 + 2,845 = \n5,000 - 1,673 = \n4,592 + 3,618 = \n8,003 - 4,567 = \nEstimate first, then calculate.", expectedOutcome: "Correct answers with estimates and clear working (6312, 3327, 8210, 3436)." },
      { id: "math-4-4-a2", title: "Multi-Step Challenge", type: "write", instruction: "A school has 1,245 students. 378 are in the junior school, 489 are in the middle school, and the rest are in the senior school. How many are in the senior school? If 156 new students join the senior school, how many will there be?", expectedOutcome: "Correct calculation: 1245-378-489=378 senior students, then 378+156=534." },
      { id: "math-4-4-a3", title: "Money Maths", type: "solve", instruction: "You have $5,000 in savings. You spend $1,299 on a computer, $849 on a phone, and $235 on accessories. How much have you spent? How much do you have left?", expectedOutcome: "Total spent: $2,383. Remaining: $2,617." }
    ]
  },
  {
    id: "math-4-5",
    code: "AC9M4N07",
    yearLevel: "Year 4",
    subject: "Mathematics",
    strand: "Number",
    title: "Count by fractions and recognise equivalent fractions",
    description: "Students count by halves, thirds, quarters, and fifths, locate fractions on number lines, and find equivalent fractions.",
    explanation: "Students develop deeper fraction understanding. They count: ¼, ²⁄₄, ¾, ⁴⁄₄, ⁵⁄₄... and discover fractions greater than 1 (improper fractions). They find equivalent fractions by multiplying numerator and denominator by the same number: ½ = ²⁄₄ = ³⁄₆ = ⁴⁄₈.",
    successLooksLike: [
      "Can count by fractions including beyond 1 whole",
      "Can locate fractions on a number line",
      "Can find equivalent fractions",
      "Can convert between improper fractions and mixed numbers"
    ],
    activities: [
      { id: "math-4-5-a1", title: "Fraction Counting", type: "paper-practice", instruction: "Count by thirds from 0 to 3: ⅓, ⅔, 1, 1⅓...\nCount by quarters from 0 to 2.\nCount by fifths from 0 to 2.\nCircle the whole numbers in each sequence.", expectedOutcome: "Correct fraction sequences with whole numbers identified." },
      { id: "math-4-5-a2", title: "Equivalent Fraction Chains", type: "draw", instruction: "Draw fraction bars to show: ½ = ²⁄₄ = ³⁄₆ = ⁴⁄₈. Then find 3 fractions equivalent to ⅓ and 3 equivalent to ¾. Explain the pattern you notice.", expectedOutcome: "Correct equivalent fractions with the pattern 'multiply top and bottom by the same number' identified." },
      { id: "math-4-5-a3", title: "Mixed Number Conversions", type: "solve", instruction: "Convert to mixed numbers: ⁷⁄₃, ¹¹⁄₄, ⁹⁄₂, ¹³⁄₅.\nConvert to improper fractions: 2½, 3¼, 1⅗, 4⅔.\nPlace all the mixed numbers on a number line from 0 to 5.", expectedOutcome: "Correct conversions both ways with number line placement." }
    ]
  },
  {
    id: "math-4-6",
    code: "AC9M4A01",
    yearLevel: "Year 4",
    subject: "Mathematics",
    strand: "Algebra",
    title: "Find unknown values in number sentences involving addition and subtraction",
    description: "Students use their understanding of operations to find missing values in number sentences.",
    explanation: "Students solve problems like ___ + 45 = 72 and 150 - ___ = 83. They use inverse operations: if something + 45 = 72, then something = 72 - 45 = 27. This is early algebra — using reasoning to find unknown values.",
    successLooksLike: [
      "Can find missing values in addition sentences",
      "Can find missing values in subtraction sentences",
      "Uses inverse operations to solve for unknowns",
      "Can write number sentences for word problems with unknowns"
    ],
    activities: [
      { id: "math-4-6-a1", title: "Missing Number Puzzles", type: "solve", instruction: "Find the missing number:\n___ + 36 = 85\n124 - ___ = 67\n___ + ___ = 100 (find 5 different pairs)\n3 × ___ = 27\n___ ÷ 4 = 8\nExplain your strategy for each.", expectedOutcome: "Correct answers (49, 57, various pairs, 9, 32) with strategies explained." },
      { id: "math-4-6-a2", title: "Balance Problems", type: "draw", instruction: "Draw a balance scale for each. What value makes it balance?\n🔵🔵🔵 + 5 = 20 (what is each 🔵 worth?)\n4 × 🔺 = 28\n🔵 + 🔵 + 3 = 15", expectedOutcome: "Correct values (🔵=5, 🔺=7, 🔵=6) with visual balance representations." },
      { id: "math-4-6-a3", title: "Word Problem Unknowns", type: "write", instruction: "Write a number sentence with a missing value for each, then solve:\n(a) Maya had some stickers. She gave away 23 and has 41 left.\n(b) A box has rows of 6 chocolates. There are 42 chocolates total.\n(c) Two numbers add to make 150. One is 67.", expectedOutcome: "Correct number sentences (n-23=41→n=64, n×6=42→n=7, 67+n=150→n=83)." }
    ]
  },
  {
    id: "math-4-7",
    code: "AC9M4M01",
    yearLevel: "Year 4",
    subject: "Mathematics",
    strand: "Measurement",
    title: "Use scaled instruments to measure length, angle, area, mass, capacity and temperature",
    description: "Students use formal measuring instruments and calculate perimeter and area of rectangles.",
    explanation: "Students learn to use rulers (mm), protractors (degrees), scales (g/kg), measuring jugs (mL/L), and thermometers (°C). They calculate perimeter by adding all sides and discover that area of a rectangle = length × width. They convert between units within the same measurement system.",
    successLooksLike: [
      "Can measure using appropriate instruments accurately",
      "Can calculate perimeter of shapes",
      "Can calculate area of rectangles using length × width",
      "Can convert between related units"
    ],
    activities: [
      { id: "math-4-7-a1", title: "Perimeter and Area", type: "solve", instruction: "Calculate the perimeter AND area of rectangles with these dimensions:\n(a) 8 cm × 5 cm\n(b) 12 cm × 3 cm\n(c) 7 cm × 7 cm\n(d) A rectangle with perimeter 24 cm and one side 7 cm. What is the other side? What is the area?", expectedOutcome: "Correct P and A for each (26cm/40cm², 30cm/36cm², 28cm/49cm², other side=5cm/A=35cm²)." },
      { id: "math-4-7-a2", title: "Measurement Stations", type: "investigate", instruction: "Set up 4 measurement stations at home:\n1. Measure 3 items in mm and convert to cm\n2. Weigh 3 items (estimate first, then check labels)\n3. Measure room temperature\n4. Estimate then measure capacity of a cup in mL\nRecord all results in a neat table.", expectedOutcome: "Accurate measurements across 4 categories with conversions." },
      { id: "math-4-7-a3", title: "Area Puzzles", type: "draw", instruction: "On grid paper, draw 3 different rectangles that all have an area of 24 square units. Write the dimensions of each. Can you draw a non-rectangular shape with area 24? (Count the squares!)", expectedOutcome: "Three rectangles (1×24, 2×12, 3×8, 4×6) and an irregular shape with area 24." }
    ]
  },
  {
    id: "math-4-8",
    code: "AC9M4S01",
    yearLevel: "Year 4",
    subject: "Mathematics",
    strand: "Space",
    title: "Compare and describe two-dimensional shapes, including symmetry and angles",
    description: "Students investigate angles (acute, right, obtuse), lines of symmetry, and classify quadrilaterals and triangles.",
    explanation: "Students learn to classify angles: right angles (90°), acute (less than 90°), and obtuse (greater than 90°). They classify triangles by sides (equilateral, isosceles, scalene) and angles. They classify quadrilaterals (square, rectangle, rhombus, parallelogram, trapezium).",
    successLooksLike: [
      "Can classify angles as acute, right, or obtuse",
      "Can classify triangles by sides and angles",
      "Can name and describe different quadrilaterals",
      "Can identify all lines of symmetry in shapes"
    ],
    activities: [
      { id: "math-4-8-a1", title: "Angle Classification", type: "investigate", instruction: "Find and draw 5 acute angles, 5 right angles, and 5 obtuse angles from around your home. Label each. Estimate the size of each angle in degrees.", expectedOutcome: "15 angles correctly classified with reasonable estimates." },
      { id: "math-4-8-a2", title: "Triangle Types", type: "draw", instruction: "Draw and label: an equilateral triangle (all sides equal), an isosceles triangle (2 sides equal), a scalene triangle (no sides equal), a right-angled triangle. For each, mark equal sides and right angles. Write the features of each.", expectedOutcome: "4 correctly drawn and labelled triangles with features described." },
      { id: "math-4-8-a3", title: "Quadrilateral Family", type: "paper-practice", instruction: "Draw and describe: square, rectangle, rhombus, parallelogram, trapezium. For each, record: number of right angles, pairs of parallel sides, pairs of equal sides, lines of symmetry. Create a sorting diagram.", expectedOutcome: "5 quadrilaterals with correct properties and a sorting diagram." }
    ]
  },
  {
    id: "math-4-9",
    code: "AC9M4SP01",
    yearLevel: "Year 4",
    subject: "Mathematics",
    strand: "Statistics",
    title: "Collect, represent and interpret data in tables, column graphs and dot plots",
    description: "Students collect categorical and numerical data, create data displays, and draw conclusions.",
    explanation: "Students expand their data representation skills to include dot plots and more complex column graphs. They learn to collect both categorical (favourite colour) and numerical (heights) data, use appropriate scales, and draw evidence-based conclusions from data.",
    successLooksLike: [
      "Can collect and organise categorical and numerical data",
      "Can create column graphs with appropriate scales",
      "Can create and interpret dot plots",
      "Can draw conclusions supported by data"
    ],
    activities: [
      { id: "math-4-9-a1", title: "Dot Plot Investigation", type: "investigate", instruction: "Roll two dice 30 times and add the numbers. Record each total on a dot plot (number line from 2 to 12). Which total came up most? Why do you think some totals are more common?", expectedOutcome: "Dot plot showing more results near 7, with explanation about combinations." },
      { id: "math-4-9-a2", title: "Data Comparison", type: "create", instruction: "Survey your family on hours of sleep each night for a week. Create a column graph showing each person's average. Who sleeps most? Compare children vs adults. Write 3 conclusions.", expectedOutcome: "Column graph with averages, comparisons, and evidence-based conclusions." },
      { id: "math-4-9-a3", title: "Misleading Graphs", type: "paper-practice", instruction: "Draw TWO column graphs for the same data (Cats: 10, Dogs: 12, Fish: 8). In one, start the scale at 0. In the other, start at 7. How do they look different? Which gives a fairer picture? Why?", expectedOutcome: "Two graphs showing how starting scale affects visual impression, with explanation." }
    ]
  },
  {
    id: "math-4-10",
    code: "AC9M4P01",
    yearLevel: "Year 4",
    subject: "Mathematics",
    strand: "Probability",
    title: "Describe possible outcomes and the likely variation in results of chance experiments",
    description: "Students describe probability using fractions and conduct experiments to compare expected and actual results.",
    explanation: "Students begin to express probability as fractions: if a bag has 3 red and 2 blue marbles, the chance of red is 3/5. They conduct experiments with many trials and compare results to theoretical probability. They learn that more trials give results closer to expected probabilities.",
    successLooksLike: [
      "Can describe probability using fractions",
      "Can compare expected and actual results",
      "Understands that more trials give more reliable results",
      "Can design a fair and unfair chance experiment"
    ],
    activities: [
      { id: "math-4-10-a1", title: "Probability Fractions", type: "solve", instruction: "A bag has 4 red, 3 blue, 2 green, and 1 yellow marble. What is the probability of picking: red? blue? green? yellow? not red? Write each as a fraction. Which colour is most likely? Least?", expectedOutcome: "Correct fractions (4/10, 3/10, 2/10, 1/10, 6/10) with comparisons." },
      { id: "math-4-10-a2", title: "Many Trials", type: "investigate", instruction: "Flip a coin 10 times, then 30 times, then 50 times. Record heads/tails each time. Calculate the fraction of heads for each set. Does the fraction get closer to ½ with more flips? Make a table.", expectedOutcome: "Three sets of results showing the fraction approaching ½ with more trials." },
      { id: "math-4-10-a3", title: "Fair Game Design", type: "create", instruction: "Design a board game spinner that gives Player 1 and Player 2 an equal chance of winning. Then design one that is unfair (Player 1 has a better chance). Draw both spinners and explain the probabilities using fractions.", expectedOutcome: "Two spinners with probability justifications showing fair vs unfair design." }
    ]
  }
];

// ─── MATHEMATICS YEAR 5 ────────────────────────────────────────────────────

export const mathYear5: Standard[] = [
  {
    id: "math-5-1",
    code: "AC9M5N01",
    yearLevel: "Year 5",
    subject: "Mathematics",
    strand: "Number",
    title: "Interpret, compare and order decimal numbers to thousandths",
    description: "Students extend place value to decimal fractions, understanding tenths, hundredths, and thousandths.",
    explanation: "Students learn that our place value system extends to the right of the decimal point. One tenth (0.1) is one of 10 equal parts. They compare and order decimals and connect them to fractions (0.75 = 75/100 = 3/4).",
    successLooksLike: [
      "Can read and write decimals to thousandths",
      "Can compare and order decimals (e.g. 0.35 < 0.4)",
      "Can place decimals on a number line",
      "Can convert between simple fractions and decimals",
      "Understands that 0.3, 0.30, and 0.300 are equal"
    ],
    activities: [
      { id: "math-5-1-a1", title: "Decimal Place Value Chart", type: "paper-practice", instruction: "Create a place value chart with columns: Ones, Tenths, Hundredths, Thousandths. Place these numbers: 3.456, 0.089, 2.5, 1.003, 0.720. Then order them from smallest to largest.", expectedOutcome: "Correct placement and ordering of all decimal numbers." },
      { id: "math-5-1-a2", title: "Decimal Number Line", type: "draw", instruction: "Draw a number line from 0 to 1. Mark and label: 0.1, 0.25, 0.333, 0.5, 0.75, 0.9. Then draw another from 2.0 to 3.0 and mark: 2.1, 2.45, 2.5, 2.8, 2.99.", expectedOutcome: "Decimals correctly positioned on both number lines showing proportional spacing." },
      { id: "math-5-1-a3", title: "Fraction-Decimal Conversion", type: "solve", instruction: "Convert each fraction to a decimal and each decimal to a fraction:\n1/4 = ___ | 3/10 = ___ | 7/100 = ___\n0.5 = ___ | 0.75 = ___ | 0.125 = ___\nWhich is bigger: 3/8 or 0.4? Show your working.", expectedOutcome: "Correct conversions and comparison with working shown." }
    ]
  },
  {
    id: "math-5-2",
    code: "AC9M5N05",
    yearLevel: "Year 5",
    subject: "Mathematics",
    strand: "Number",
    title: "Solve problems involving addition and subtraction of fractions with the same or related denominators",
    description: "Students add and subtract fractions with same denominators and simple related denominators.",
    explanation: "Students learn that you can only add or subtract fractions with the same denominator. When denominators are different but related (like 2 and 4, or 3 and 6), they convert to equivalent fractions first.",
    successLooksLike: [
      "Can add fractions with the same denominator",
      "Can subtract fractions with the same denominator",
      "Can find equivalent fractions to make denominators the same",
      "Can simplify answers where possible",
      "Can model fraction operations with diagrams"
    ],
    activities: [
      { id: "math-5-2-a1", title: "Fraction Bars", type: "draw", instruction: "Draw fraction bars to solve:\n2/5 + 1/5 = \n3/4 - 1/4 = \n1/2 + 1/4 = (draw both halves and quarters)\n5/6 - 1/3 = (convert first!)\nShow your diagrams and write the answer.", expectedOutcome: "Correct visual models and answers for all fraction operations." },
      { id: "math-5-2-a2", title: "Equivalent Fraction Practice", type: "solve", instruction: "Find equivalent fractions to solve:\n1/3 + 1/6 = ___\n3/4 - 1/2 = ___\n2/3 + 1/6 = ___\n1/2 + 3/8 = ___\nSimplify your answers if possible.", expectedOutcome: "Correct equivalent fractions and simplified answers (1/2, 1/4, 5/6, 7/8)." },
      { id: "math-5-2-a3", title: "Fraction Word Problems", type: "write", instruction: "Solve each problem, showing working:\n(a) Sam ate 2/8 of a pizza and Jo ate 3/8. How much did they eat together?\n(b) A bottle is 3/4 full. After pouring out 1/2, how full is it?\n(c) Write your own fraction word problem and solve it.", expectedOutcome: "Correct solutions with clear working and a well-constructed original problem." }
    ]
  },
  {
    id: "math-5-3",
    code: "AC9M5N02",
    yearLevel: "Year 5",
    subject: "Mathematics",
    strand: "Number",
    title: "Use written strategies to multiply and divide multi-digit numbers",
    description: "Students multiply by 1- and 2-digit numbers and divide by 1-digit numbers using formal written algorithms.",
    explanation: "Students learn the formal long multiplication algorithm (e.g. 246 × 35) and short division. They understand that multiplication can be broken into parts (246 × 35 = 246×30 + 246×5). For division, they learn to work digit by digit with remainders.",
    successLooksLike: [
      "Can multiply a 3-digit number by a 2-digit number using written method",
      "Can divide a 3-digit number by a 1-digit number",
      "Can interpret remainders in context",
      "Can estimate to check reasonableness"
    ],
    activities: [
      { id: "math-5-3-a1", title: "Long Multiplication", type: "solve", instruction: "Solve using the written method:\n238 × 14 = \n465 × 27 = \n153 × 36 = \nEstimate each first by rounding (e.g. 238×14 ≈ 240×14 = 3,360).", expectedOutcome: "Correct products (3332, 12555, 5508) with reasonable estimates." },
      { id: "math-5-3-a2", title: "Short Division", type: "paper-practice", instruction: "Solve using short division:\n846 ÷ 3 = \n592 ÷ 4 = \n735 ÷ 5 = \n953 ÷ 7 = (this one has a remainder!)\nWrite remainders as fractions.", expectedOutcome: "Correct answers: 282, 148, 147, 136 remainder 1 (or 136⅟₇)." },
      { id: "math-5-3-a3", title: "Remainder Decisions", type: "write", instruction: "For each problem, solve and decide what to do with the remainder:\n(a) 130 students need buses that hold 45 each. How many buses?\n(b) $500 shared equally among 6 people. How much each?\n(c) A rope 100m long cut into 7m pieces. How many pieces?", expectedOutcome: "Correct calculations with appropriate interpretation of remainders (3 buses, $83.33, 14 pieces)." }
    ]
  },
  {
    id: "math-5-4",
    code: "AC9M5N04",
    yearLevel: "Year 5",
    subject: "Mathematics",
    strand: "Number",
    title: "Recognise that the place value system can be extended beyond thousandths and to larger numbers",
    description: "Students work with percentages and connect them to fractions and decimals.",
    explanation: "Students learn that percent means 'out of 100'. So 50% = 50/100 = 0.5, and 25% = 25/100 = ¼. They convert between fractions, decimals, and percentages and apply percentages to real-world contexts like discounts and test scores.",
    successLooksLike: [
      "Can convert between fractions, decimals, and percentages",
      "Understands that percent means per hundred",
      "Can calculate simple percentages of quantities",
      "Can use percentages in real-world contexts"
    ],
    activities: [
      { id: "math-5-4-a1", title: "Fraction-Decimal-Percent Table", type: "paper-practice", instruction: "Complete the table:\nFraction | Decimal | Percentage\n½ | ___ | ___\n___ | 0.25 | ___\n___ | ___ | 10%\n¾ | ___ | ___\n___ | 0.2 | ___\n1/3 | ___ | ___", expectedOutcome: "Complete table with correct conversions." },
      { id: "math-5-4-a2", title: "Percentage Problems", type: "solve", instruction: "Calculate:\n50% of 80 = ___\n25% of 120 = ___\n10% of 350 = ___\n75% of 60 = ___\nA shirt costs $40 and is 25% off. What is the sale price?", expectedOutcome: "Correct answers (40, 30, 35, 45, $30)." },
      { id: "math-5-4-a3", title: "Test Scores", type: "write", instruction: "Convert these test scores to percentages: 8/10, 15/20, 18/25, 7/50. If you need 60% to pass, which scores pass? If you scored 17/20, is that better or worse than 85%?", expectedOutcome: "Correct percentages (80%, 75%, 72%, 14%) with pass/fail identified. 17/20 = 85%, equal." }
    ]
  },
  {
    id: "math-5-5",
    code: "AC9M5A01",
    yearLevel: "Year 5",
    subject: "Mathematics",
    strand: "Algebra",
    title: "Describe and continue patterns involving the four operations",
    description: "Students describe, continue, and create patterns involving multiplication, division, and combined operations.",
    explanation: "Students work with more complex patterns: sequences that double, halve, or follow two-step rules. They describe rules using mathematical language and explore the order of operations (BODMAS/BIMDAS). They begin to use simple formulas.",
    successLooksLike: [
      "Can describe complex pattern rules using mathematical language",
      "Can extend patterns involving multiplication/division",
      "Can create two-step patterns",
      "Understands the order of operations"
    ],
    activities: [
      { id: "math-5-5-a1", title: "Complex Patterns", type: "solve", instruction: "Find the rule and next 3 terms:\n1, 2, 4, 8, 16, ___, ___, ___\n243, 81, 27, 9, ___, ___, ___\n2, 6, 18, 54, ___, ___, ___\n1, 1, 2, 3, 5, 8, ___, ___, ___", expectedOutcome: "Correct rules (×2, ÷3, ×3, Fibonacci/add previous two) and extensions." },
      { id: "math-5-5-a2", title: "Order of Operations", type: "paper-practice", instruction: "Calculate using BODMAS:\n3 + 4 × 2 = ___\n(3 + 4) × 2 = ___\n20 - 3 × 5 = ___\n(20 - 3) × 5 = ___\n12 ÷ 3 + 4 × 2 = ___\nExplain why brackets change the answer.", expectedOutcome: "Correct answers (11, 14, 5, 85, 12) with explanation of BODMAS." },
      { id: "math-5-5-a3", title: "Formula Finder", type: "investigate", instruction: "Look at this pattern: Position 1 → 4, Position 2 → 7, Position 3 → 10, Position 4 → 13. What's the formula? (Hint: multiply the position by something and add something). Use it to find Position 10 and Position 100.", expectedOutcome: "Rule: 3n + 1. Position 10 = 31, Position 100 = 301." }
    ]
  },
  {
    id: "math-5-6",
    code: "AC9M5M01",
    yearLevel: "Year 5",
    subject: "Mathematics",
    strand: "Measurement",
    title: "Choose appropriate metric units and convert between them",
    description: "Students select appropriate units for measuring and fluently convert between metric units.",
    explanation: "Students consolidate metric measurement by choosing sensible units (mm for paper thickness, km for driving distances) and converting fluently: km↔m, m↔cm, cm↔mm, kg↔g, L↔mL. They understand the prefix system: kilo=1000, centi=1/100, milli=1/1000.",
    successLooksLike: [
      "Can choose appropriate units for different measurements",
      "Can convert fluently between metric units",
      "Understands the metric prefix system",
      "Can solve problems involving unit conversion"
    ],
    activities: [
      { id: "math-5-6-a1", title: "Unit Conversion Relay", type: "solve", instruction: "Convert:\n3.5 km = ___ m\n4,200 g = ___ kg\n750 mL = ___ L\n2.8 m = ___ cm\n45 mm = ___ cm\n0.5 L = ___ mL", expectedOutcome: "Correct conversions (3500, 4.2, 0.75, 280, 4.5, 500)." },
      { id: "math-5-6-a2", title: "Best Unit Choice", type: "paper-practice", instruction: "Choose the best unit (mm, cm, m, km, g, kg, mL, L) for measuring:\n- width of a fingernail\n- distance to the shops\n- mass of an elephant\n- water in a teaspoon\n- height of a building\nExplain each choice.", expectedOutcome: "Appropriate units chosen with sensible reasoning." },
      { id: "math-5-6-a3", title: "Conversion Word Problems", type: "write", instruction: "Solve:\n(a) A recipe needs 1.5 kg of flour. You have 800g. How much more do you need?\n(b) You run 2.4 km in the morning and 1,600 m in the afternoon. Total distance in km?\n(c) A tank holds 5 L. You pour in 3,250 mL. How much more space in mL?", expectedOutcome: "Correct answers with unit conversions shown (700g, 4 km, 1750 mL)." }
    ]
  },
  {
    id: "math-5-7",
    code: "AC9M5M02",
    yearLevel: "Year 5",
    subject: "Mathematics",
    strand: "Measurement",
    title: "Calculate the area and perimeter of rectangles and composite shapes",
    description: "Students calculate perimeter and area of rectangles and shapes made from rectangles.",
    explanation: "Students consolidate area = length × width for rectangles and extend to composite shapes (L-shapes, T-shapes) by breaking them into rectangles. They investigate the relationship between area and perimeter, discovering that shapes with the same area can have different perimeters.",
    successLooksLike: [
      "Can calculate area and perimeter of rectangles",
      "Can calculate area of composite rectangular shapes",
      "Understands that same area doesn't mean same perimeter",
      "Can solve real-world area and perimeter problems"
    ],
    activities: [
      { id: "math-5-7-a1", title: "Composite Shape Area", type: "solve", instruction: "Calculate the area of an L-shaped room that is 8m × 5m with a 3m × 2m piece missing from one corner. Draw the shape, show how you split it into rectangles, and calculate total area.", expectedOutcome: "Correct area calculation (40 - 6 = 34 m² or equivalent split method)." },
      { id: "math-5-7-a2", title: "Same Area, Different Perimeter", type: "draw", instruction: "On grid paper, draw 5 different rectangles that all have an area of 36 square units. Calculate the perimeter of each. Which has the smallest perimeter? Which has the largest?", expectedOutcome: "5 rectangles (1×36, 2×18, 3×12, 4×9, 6×6) with correct perimeters, noting 6×6 has smallest." },
      { id: "math-5-7-a3", title: "Room Planning", type: "write", instruction: "Design a rectangular bedroom (area at least 12 m²) and calculate: the perimeter (for skirting boards), the floor area (for carpet at $25/m²), and the wall area (for paint at $15/m²). Assume walls are 2.5m high.", expectedOutcome: "Complete room plan with correct calculations for each material cost." }
    ]
  },
  {
    id: "math-5-8",
    code: "AC9M5S01",
    yearLevel: "Year 5",
    subject: "Mathematics",
    strand: "Space",
    title: "Connect three-dimensional objects with their two-dimensional representations",
    description: "Students draw and interpret nets, plan views, and cross-sections of 3D objects.",
    explanation: "Students learn that 3D objects can be represented in 2D in different ways: nets (unfolded), plan views (top-down), and cross-sections (slicing). They identify which nets fold to make which objects and draw different views of 3D constructions.",
    successLooksLike: [
      "Can identify and draw nets for prisms and pyramids",
      "Can identify which nets will fold into specific 3D objects",
      "Can draw plan, front, and side views of 3D constructions",
      "Can visualise how a net folds into a 3D shape"
    ],
    activities: [
      { id: "math-5-8-a1", title: "Net Detective", type: "draw", instruction: "Draw the net for: a cube, a rectangular prism, a triangular prism, and a square pyramid. Label each face with its shape name and dimensions. Which has the most faces?", expectedOutcome: "Correct nets drawn for each shape with faces labelled." },
      { id: "math-5-8-a2", title: "Will It Fold?", type: "paper-practice", instruction: "Look at these arrangements of 6 squares (draw the 11 possible hexominoes). Circle the ones that fold into a cube. There are 11 possible arrangements of 6 squares — which ones work?", hint: "Try cutting them out of paper and folding!", expectedOutcome: "Correct identification of which hexominoes fold into cubes." },
      { id: "math-5-8-a3", title: "Three Views", type: "draw", instruction: "Build a simple structure from 5-6 blocks. Draw the front view, side view, and top view (bird's eye). Label each view. Can a friend build your structure from just the views?", expectedOutcome: "Three accurate views that uniquely describe the structure." }
    ]
  },
  {
    id: "math-5-9",
    code: "AC9M5SP01",
    yearLevel: "Year 5",
    subject: "Mathematics",
    strand: "Statistics",
    title: "Acquire, validate and represent data to interpret and compare",
    description: "Students work with larger datasets, use mean and mode, and create more complex data displays.",
    explanation: "Students learn to calculate the mean (average) by adding all values and dividing by the count. They find the mode (most common value). They create side-by-side column graphs and line graphs for time-based data. They evaluate data quality and identify misleading representations.",
    successLooksLike: [
      "Can calculate mean and mode of a dataset",
      "Can create and interpret line graphs",
      "Can create side-by-side column graphs for comparisons",
      "Can identify potentially misleading data representations"
    ],
    activities: [
      { id: "math-5-9-a1", title: "Mean and Mode", type: "solve", instruction: "Find the mean and mode for each dataset:\n(a) Test scores: 8, 6, 9, 7, 8, 10, 8, 7\n(b) Heights (cm): 132, 128, 145, 132, 138, 132, 141\n(c) Daily temperatures: 22, 25, 24, 22, 28, 22, 26\nWhat does each average tell you?", expectedOutcome: "Correct means and modes with interpretation of what each reveals about the data." },
      { id: "math-5-9-a2", title: "Line Graph", type: "draw", instruction: "Create a line graph for daily maximum temperatures over 2 weeks (make up reasonable data). Include title, axis labels, and a scale. Describe the trend — is it getting warmer or cooler?", expectedOutcome: "A neat line graph with clear trend description." },
      { id: "math-5-9-a3", title: "Data Comparison", type: "create", instruction: "Survey 10 boys and 10 girls on hours of screen time per day. Create a side-by-side column graph comparing the two groups. Calculate the mean for each group. What conclusions can you draw?", expectedOutcome: "Side-by-side graph with means calculated and evidence-based conclusions." }
    ]
  },
  {
    id: "math-5-10",
    code: "AC9M5P01",
    yearLevel: "Year 5",
    subject: "Mathematics",
    strand: "Probability",
    title: "List outcomes for chance experiments and assign probabilities",
    description: "Students list all possible outcomes, assign probabilities as fractions, and compare theoretical with experimental probability.",
    explanation: "Students formally list sample spaces and assign probabilities. For a fair dice, P(3) = 1/6. For combined events (two coins), they list all outcomes: HH, HT, TH, TT. They compare what should happen (theoretical) with what actually happens (experimental) over many trials.",
    successLooksLike: [
      "Can list sample spaces for single and combined events",
      "Can assign probabilities as fractions",
      "Can compare theoretical and experimental probability",
      "Understands that experimental results vary from theoretical"
    ],
    activities: [
      { id: "math-5-10-a1", title: "Two-Coin Sample Space", type: "paper-practice", instruction: "Flip two coins. List ALL possible outcomes (e.g. HH, HT, TH, TT). What is the probability of: 2 heads? 2 tails? 1 of each? Flip two coins 40 times and compare results with expected.", expectedOutcome: "Complete sample space with correct probabilities (¼, ¼, ½) and experimental comparison." },
      { id: "math-5-10-a2", title: "Dice Probability", type: "solve", instruction: "For a regular dice, find P(rolling a):\neven number = ___\nnumber greater than 4 = ___\nnumber less than 3 = ___\n6 = ___\nOdd number OR number less than 3 = ___", expectedOutcome: "Correct probabilities: 3/6=½, 2/6=⅓, 2/6=⅓, 1/6, 4/6=⅔." },
      { id: "math-5-10-a3", title: "Design and Test", type: "create", instruction: "Design a spinner where P(red) = ½, P(blue) = ¼, P(green) = ¼. Draw it. Spin 40 times and record results. Compare your results with the expected numbers (20 red, 10 blue, 10 green).", expectedOutcome: "Correctly designed spinner with experimental results compared to theoretical." }
    ]
  }
];

// ─── MATHEMATICS YEAR 6 ────────────────────────────────────────────────────

export const mathYear6: Standard[] = [
  {
    id: "math-6-1",
    code: "AC9M6N01",
    yearLevel: "Year 6",
    subject: "Mathematics",
    strand: "Number",
    title: "Apply knowledge of place value to add and subtract decimals",
    description: "Students add and subtract decimals, estimate answers, and solve real-world decimal problems.",
    explanation: "Students apply their understanding of decimal place value to perform operations. They line up decimal points in column addition and subtraction, fill empty places with zeros, and estimate to check reasonableness.",
    successLooksLike: [
      "Can add and subtract decimals using written methods",
      "Aligns decimal points correctly in calculations",
      "Can estimate decimal calculations to check reasonableness",
      "Can solve real-world problems involving decimals"
    ],
    activities: [
      { id: "math-6-1-a1", title: "Decimal Operations", type: "solve", instruction: "Set out in columns and solve:\n14.67 + 8.9 = \n100 - 23.45 = \n6.085 + 3.92 = \n50.3 - 17.856 = \nEstimate each answer first!", expectedOutcome: "Correct answers with decimal points aligned and reasonable estimates." },
      { id: "math-6-1-a2", title: "Shopping Challenge", type: "paper-practice", instruction: "You have $50.00. Items cost: Book $12.95, Game $24.50, Snack $3.75, Drink $2.80, Stickers $1.99. Buy at least 3 items. Calculate total and change. Can you get as close to $50 as possible?", expectedOutcome: "Correct calculations with items chosen, total, and change worked out." },
      { id: "math-6-1-a3", title: "Measurement Problems", type: "solve", instruction: "Solve:\n(a) A plank is 3.45m long. You cut off 1.8m. How long is the remaining piece?\n(b) Three parcels weigh 2.35kg, 1.7kg, and 0.895kg. Total weight?\n(c) A jug holds 1.5L. You pour in 0.375L, then pour out 0.6L. How much is left?", expectedOutcome: "Correct answers with clear working and appropriate units." }
    ]
  },
  {
    id: "math-6-2",
    code: "AC9M6N02",
    yearLevel: "Year 6",
    subject: "Mathematics",
    strand: "Number",
    title: "Multiply and divide decimals by powers of 10",
    description: "Students understand the effect of multiplying and dividing by 10, 100, and 1000 on decimal numbers.",
    explanation: "When you multiply by 10, every digit moves one place to the LEFT. When you divide by 10, every digit moves one place to the RIGHT. This extends to ×100, ×1000, ÷100, ÷1000.",
    successLooksLike: [
      "Can multiply any decimal by 10, 100, and 1000",
      "Can divide any decimal by 10, 100, and 1000",
      "Understands digits move, not the decimal point",
      "Can apply this to unit conversions"
    ],
    activities: [
      { id: "math-6-2-a1", title: "Place Value Slider", type: "paper-practice", instruction: "Show what happens to 4.56 when you:\n× 10 → ___\n× 100 → ___\n× 1000 → ___\n÷ 10 → ___\n÷ 100 → ___\nDraw arrows showing which way the digits slide.", expectedOutcome: "Correct results with arrows showing digit movement." },
      { id: "math-6-2-a2", title: "Unit Conversions", type: "solve", instruction: "Convert using × or ÷ by powers of 10:\n3.5 km = ___ m\n450 cm = ___ m\n2750 g = ___ kg\n0.8 L = ___ mL\n67 mm = ___ cm", expectedOutcome: "Correct conversions (3500, 4.5, 2.75, 800, 6.7)." },
      { id: "math-6-2-a3", title: "Pattern Finder", type: "investigate", instruction: "Start with 0.005. Multiply by 10 repeatedly until you reach 50,000. Write each step. How many times did you multiply? Then start at 8,000,000 and divide by 10 until you reach 0.8. How many steps?", expectedOutcome: "Correct sequences showing 7 multiplications and 7 divisions respectively." }
    ]
  },
  {
    id: "math-6-3",
    code: "AC9M6N03",
    yearLevel: "Year 6",
    subject: "Mathematics",
    strand: "Number",
    title: "Multiply and divide by 2-digit numbers using written strategies",
    description: "Students use formal written algorithms for multiplying and dividing larger numbers.",
    explanation: "Students extend their multiplication skills to multiply by 2-digit numbers (e.g. 347 × 26) and learn long division. They estimate first, use efficient algorithms, and interpret remainders as fractions or decimals in context.",
    successLooksLike: [
      "Can multiply 3-digit by 2-digit numbers using written method",
      "Can perform long division with remainders",
      "Can express remainders as fractions or decimals",
      "Can estimate to check reasonableness"
    ],
    activities: [
      { id: "math-6-3-a1", title: "Long Multiplication", type: "solve", instruction: "Solve using the written method:\n347 × 26 = \n582 × 43 = \n209 × 68 = \nEstimate each first, then calculate. Show all working.", expectedOutcome: "Correct products (9022, 25026, 14212) with estimates." },
      { id: "math-6-3-a2", title: "Long Division", type: "paper-practice", instruction: "Solve using long division:\n936 ÷ 12 = \n1,575 ÷ 25 = \n2,438 ÷ 14 = \nExpress any remainders as fractions.", expectedOutcome: "Correct quotients: 78, 63, 174 remainder 2 (or 174⅟₇)." },
      { id: "math-6-3-a3", title: "Real World Division", type: "write", instruction: "Solve and interpret:\n(a) 500 students in groups of 18. How many groups? What about leftover students?\n(b) $2,500 shared among 12 people. How much each (to the nearest cent)?\n(c) 1,000 beads in bags of 24. Full bags? Remaining beads?", expectedOutcome: "Correct calculations with sensible interpretation of remainders." }
    ]
  },
  {
    id: "math-6-4",
    code: "AC9M6N04",
    yearLevel: "Year 6",
    subject: "Mathematics",
    strand: "Number",
    title: "Solve problems involving all four operations with fractions and decimals",
    description: "Students add, subtract, multiply, and divide with fractions and decimals in context.",
    explanation: "Students bring together their fraction and decimal skills. They solve multi-step problems involving fractions with unlike denominators, multiply fractions (¾ × ⅔ = 6/12 = ½), and divide fractions in simple contexts. They also operate with decimals in all four operations.",
    successLooksLike: [
      "Can add and subtract fractions with unlike denominators",
      "Can multiply simple fractions",
      "Can solve multi-step fraction and decimal problems",
      "Can choose the correct operation for word problems"
    ],
    activities: [
      { id: "math-6-4-a1", title: "Fraction Operations", type: "solve", instruction: "Calculate:\n⅔ + ¾ = \n⅚ - ½ = \n¾ × ⅔ = \n½ × ⅗ = \n2⅓ + 1¾ = \nSimplify all answers.", expectedOutcome: "Correct answers: 17/12 or 1 5/12, ⅓, ½, 3/10, 4 1/12." },
      { id: "math-6-4-a2", title: "Decimal Multiplication", type: "paper-practice", instruction: "Calculate:\n3.5 × 4 = \n2.8 × 1.5 = \n0.6 × 0.4 = \n12.5 × 8 = \nEstimate first, then calculate using the written method.", expectedOutcome: "Correct products (14, 4.2, 0.24, 100) with estimates." },
      { id: "math-6-4-a3", title: "Mixed Problem Solving", type: "write", instruction: "Solve:\n(a) A recipe needs ¾ cup of flour. You want to make 2½ times the recipe. How much flour?\n(b) 3 friends share 2.4 litres of juice equally. How much each?\n(c) A ribbon is 3.75m. You cut ⅔ of it. How long is the piece you cut?", expectedOutcome: "Correct answers (1⅞ cups, 0.8L, 2.5m) with working shown." }
    ]
  },
  {
    id: "math-6-5",
    code: "AC9M6N05",
    yearLevel: "Year 6",
    subject: "Mathematics",
    strand: "Number",
    title: "Solve problems involving percentages, including finding percentage of a quantity",
    description: "Students calculate percentages of quantities and solve problems involving discounts, increases, and comparisons.",
    explanation: "Students extend percentage understanding to solve practical problems. They find percentages of amounts (30% of $250), calculate discounts, understand percentage increase/decrease, and compare data using percentages. They use the connection: percentage = fraction × 100.",
    successLooksLike: [
      "Can calculate any percentage of a quantity",
      "Can solve discount and sale price problems",
      "Can express one quantity as a percentage of another",
      "Can compare data using percentages"
    ],
    activities: [
      { id: "math-6-5-a1", title: "Percentage Calculations", type: "solve", instruction: "Calculate:\n30% of $250 = \n15% of 80 = \n45% of 600 = \n8% of $1,500 = \n120% of 50 = (more than 100%!)\nDescribe your strategy.", expectedOutcome: "Correct answers ($75, 12, 270, $120, 60) with strategy explained." },
      { id: "math-6-5-a2", title: "Sale Shopping", type: "paper-practice", instruction: "Items on sale: Shoes $120 (25% off), Jacket $85 (30% off), Hat $35 (10% off), Bag $60 (40% off). Calculate the discount and sale price for each. What's the total saving if you buy all 4?", expectedOutcome: "Correct sale prices ($90, $59.50, $31.50, $36) with total savings calculated." },
      { id: "math-6-5-a3", title: "Percentage Comparisons", type: "write", instruction: "Class A: 18 out of 25 passed the test. Class B: 22 out of 30 passed. Which class had a higher pass rate? Express each as a percentage and compare. Then express 45 out of 60 as a percentage.", expectedOutcome: "Correct percentages (72%, 73.3%) with comparison and 75% for the last one." }
    ]
  },
  {
    id: "math-6-6",
    code: "AC9M6A01",
    yearLevel: "Year 6",
    subject: "Mathematics",
    strand: "Algebra",
    title: "Recognise and use the properties of operations to simplify calculations",
    description: "Students use commutative, associative, and distributive laws to simplify calculations and solve equations.",
    explanation: "Students formalise calculation strategies as algebraic properties. The commutative law: a+b = b+a and a×b = b×a. The associative law: (a+b)+c = a+(b+c). The distributive law: a×(b+c) = a×b + a×c. These help simplify mental calculations and introduce algebraic thinking.",
    successLooksLike: [
      "Can apply commutative, associative, and distributive properties",
      "Can use properties to simplify mental calculations",
      "Can solve simple equations using inverse operations",
      "Can use order of operations correctly"
    ],
    activities: [
      { id: "math-6-6-a1", title: "Property Practice", type: "solve", instruction: "Use the distributive law to calculate mentally:\n6 × 52 = 6 × 50 + 6 × 2 = ___\n8 × 99 = 8 × 100 - 8 × 1 = ___\n7 × 35 = 7 × 30 + 7 × 5 = ___\n4 × 198 = ___\nShow each step.", expectedOutcome: "Correct answers (312, 792, 245, 792) with clear distributive law working." },
      { id: "math-6-6-a2", title: "Order of Operations", type: "paper-practice", instruction: "Solve using BODMAS:\n5 + 3 × 4 - 2 = \n(8 + 2) × (6 - 3) = \n24 ÷ (3 + 5) + 7 = \n4² + 3 × 5 = \n(2 + 3)² - 10 = ", expectedOutcome: "Correct answers (15, 30, 10, 31, 15)." },
      { id: "math-6-6-a3", title: "Equation Solving", type: "solve", instruction: "Find the value of the unknown:\nn + 45 = 128\n7 × m = 91\np - 234 = 89\n360 ÷ q = 45\n2n + 5 = 19\nCheck each by substituting back.", expectedOutcome: "Correct solutions (83, 13, 323, 8, 7) with verification." }
    ]
  },
  {
    id: "math-6-7",
    code: "AC9M6M01",
    yearLevel: "Year 6",
    subject: "Mathematics",
    strand: "Measurement",
    title: "Solve problems involving the area and perimeter of composite shapes and volume of rectangular prisms",
    description: "Students calculate area of triangles and parallelograms, and volume of rectangular prisms.",
    explanation: "Students learn that area of a triangle = ½ × base × height, and area of a parallelogram = base × height. They extend to volume: Volume of a rectangular prism = length × width × height, measured in cubic units (cm³, m³). They solve real-world volume problems.",
    successLooksLike: [
      "Can calculate area of triangles and parallelograms",
      "Can calculate volume of rectangular prisms",
      "Can use correct units (cm², m², cm³, m³)",
      "Can solve real-world area and volume problems"
    ],
    activities: [
      { id: "math-6-7-a1", title: "Triangle and Parallelogram Areas", type: "solve", instruction: "Calculate the area of:\n(a) Triangle: base 12 cm, height 8 cm\n(b) Parallelogram: base 15 cm, height 6 cm\n(c) Triangle: base 20 m, height 9 m\nDraw each shape and label the dimensions.", expectedOutcome: "Correct areas: 48 cm², 90 cm², 90 m² with labelled diagrams." },
      { id: "math-6-7-a2", title: "Volume Problems", type: "paper-practice", instruction: "Calculate the volume of:\n(a) A box: 5 cm × 4 cm × 3 cm\n(b) A fish tank: 60 cm × 30 cm × 40 cm (also convert to litres!)\n(c) A room: 4 m × 5 m × 2.5 m\n1000 cm³ = 1 litre.", expectedOutcome: "Correct volumes: 60 cm³, 72,000 cm³ = 72 L, 50 m³." },
      { id: "math-6-7-a3", title: "Packing Problem", type: "investigate", instruction: "A shipping container is 120 cm × 80 cm × 60 cm. How many boxes that are 20 cm × 20 cm × 20 cm can fit inside? What percentage of the space is used? Is there a better way to pack it?", expectedOutcome: "Correct calculation (72 boxes, 100% fill rate since 576000/8000=72 exactly)." }
    ]
  },
  {
    id: "math-6-8",
    code: "AC9M6S01",
    yearLevel: "Year 6",
    subject: "Mathematics",
    strand: "Space",
    title: "Locate and describe positions on the Cartesian plane",
    description: "Students plot and read coordinates in all four quadrants and describe transformations.",
    explanation: "Students learn the Cartesian plane with x-axis (horizontal) and y-axis (vertical) meeting at the origin (0,0). They plot points using ordered pairs (x, y), work in all four quadrants (positive and negative coordinates), and describe translations, reflections, and rotations.",
    successLooksLike: [
      "Can plot and read coordinates in all four quadrants",
      "Can describe the position of a point using an ordered pair",
      "Can translate, reflect, and rotate shapes on the plane",
      "Can identify the transformation applied to a shape"
    ],
    activities: [
      { id: "math-6-8-a1", title: "Coordinate Plotting", type: "draw", instruction: "Draw a Cartesian plane from -6 to 6 on both axes. Plot these points and connect them in order: (2,1), (4,1), (4,3), (3,5), (1,5), (0,3), (0,1), (2,1). What shape do you get? Write the coordinates of the centre.", expectedOutcome: "A correctly plotted shape (house/arrow shape) with centre identified." },
      { id: "math-6-8-a2", title: "Reflection Challenge", type: "paper-practice", instruction: "Plot triangle ABC at A(1,2), B(4,2), C(4,5). Reflect it in the y-axis. Write the new coordinates. Then reflect the original in the x-axis. What do you notice about the coordinates each time?", expectedOutcome: "Correct reflections: y-axis (-1,2),(-4,2),(-4,5); x-axis (1,-2),(4,-2),(4,-5). Pattern: sign change." },
      { id: "math-6-8-a3", title: "Translation Patterns", type: "solve", instruction: "A triangle has vertices at (2,3), (5,3), (5,6). Translate it 4 units left and 2 units down. What are the new coordinates? Write the rule. Then translate the new triangle 3 units right and 5 units up.", expectedOutcome: "First translation: (-2,1),(1,1),(1,4). Second: (1,6),(4,6),(4,9)." }
    ]
  },
  {
    id: "math-6-9",
    code: "AC9M6SP01",
    yearLevel: "Year 6",
    subject: "Mathematics",
    strand: "Statistics",
    title: "Compare and interpret data displays including mean, median, mode and range",
    description: "Students calculate measures of central tendency and spread, and use them to compare datasets.",
    explanation: "Students learn four summary statistics: mean (average), median (middle value when ordered), mode (most common), and range (highest - lowest). Different measures tell different stories about data, and students learn to choose the most appropriate measure for different situations.",
    successLooksLike: [
      "Can calculate mean, median, mode, and range",
      "Can choose the most appropriate measure for a situation",
      "Can compare two datasets using summary statistics",
      "Can interpret data displays critically"
    ],
    activities: [
      { id: "math-6-9-a1", title: "Four Measures", type: "solve", instruction: "For the dataset: 12, 15, 18, 15, 22, 15, 28, calculate:\nMean = ___\nMedian = ___\nMode = ___\nRange = ___\nWhich measure best represents this data? Why?", expectedOutcome: "Mean=17.86, Median=15, Mode=15, Range=16. Discussion of which is best representative." },
      { id: "math-6-9-a2", title: "Comparing Teams", type: "paper-practice", instruction: "Team A scores: 45, 52, 48, 50, 55. Team B scores: 20, 30, 80, 50, 70. Calculate mean, median, and range for both. Which team is more consistent? Which has the higher average? If you had to choose one team, which would you pick and why?", expectedOutcome: "Correct statistics with nuanced comparison (A is more consistent, means are equal at 50)." },
      { id: "math-6-9-a3", title: "Mystery Data", type: "create", instruction: "Create a dataset of 7 numbers where: the mean is 10, the mode is 8, and the range is 12. Is there more than one possible answer? Explain your reasoning.", expectedOutcome: "A valid dataset (e.g. 4, 8, 8, 10, 12, 12, 16) with explanation of how they found it." }
    ]
  },
  {
    id: "math-6-10",
    code: "AC9M6P01",
    yearLevel: "Year 6",
    subject: "Mathematics",
    strand: "Probability",
    title: "Conduct chance experiments with and without equally likely outcomes",
    description: "Students conduct experiments, describe probabilities using fractions, decimals and percentages, and compare theoretical with experimental results.",
    explanation: "Students formalise probability concepts. They calculate theoretical probability (P = favourable outcomes / total outcomes), express it as fractions, decimals, and percentages, and compare with experimental results over many trials. They explore events that aren't equally likely and compound events.",
    successLooksLike: [
      "Can express probability as fractions, decimals, and percentages",
      "Can calculate theoretical probability",
      "Can compare theoretical and experimental probability",
      "Can solve problems involving compound events"
    ],
    activities: [
      { id: "math-6-10-a1", title: "Probability in Three Forms", type: "solve", instruction: "Express each probability as a fraction, decimal, AND percentage:\n(a) Rolling a 3 on a fair dice\n(b) Picking a red card from a standard deck\n(c) Flipping heads on a fair coin\n(d) Rolling an even number on a fair dice\n(e) Drawing a vowel from the letters of 'MATHEMATICS'", expectedOutcome: "Correct conversions: ⅙/0.167/16.7%, ½/0.5/50%, ½/0.5/50%, ½/0.5/50%, 4/11/0.364/36.4%." },
      { id: "math-6-10-a2", title: "Two-Dice Investigation", type: "investigate", instruction: "Roll two dice 50 times and add the numbers. Record the totals. Create a table of all 36 possible outcomes (6×6 grid). Which total is most likely? Compare your experimental results with the theoretical probabilities.", expectedOutcome: "Outcome grid showing 7 as most likely (6/36), with experimental comparison." },
      { id: "math-6-10-a3", title: "Unfair Game Analysis", type: "write", instruction: "A game uses a spinner with: Red (50%), Blue (30%), Green (20%). Red wins $1, Blue wins $3, Green wins $5. Is this a fair game? Calculate the expected winnings per spin. Would you play?", expectedOutcome: "Expected value: 0.5×1 + 0.3×3 + 0.2×5 = $2.40. Analysis of fairness depends on cost to play." }
    ]
  }
];
