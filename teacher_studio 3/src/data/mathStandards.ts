import { Standard } from "./acaraStandards";

// ─── FOUNDATION MATHEMATICS ─────────────────────────────────────────────────

const mathFoundation: Standard[] = [
  {
    id: "math-f-1",
    code: "AC9MFN01",
    yearLevel: "Foundation",
    subject: "Mathematics",
    strand: "Number",
    title: "Name, represent and order numbers to at least 20",
    description: "Students learn to name numbers from 0 to at least 20, represent them in different ways, and put them in order from smallest to largest.",
    explanation: "This standard is about building number sense — understanding that numbers have names, symbols, and an order. Students learn that '5' means a group of five things, and that 5 comes after 4 and before 6.",
    successLooksLike: [
      "Can count aloud from 0 to 20 without skipping numbers",
      "Can write the numerals 0–20 correctly",
      "Can order a set of number cards from smallest to largest",
      "Can show a number using objects (e.g. 7 blocks to show 7)",
      "Can count backwards from 20 to 0"
    ],
    activities: [
      { id: "math-f-1-a1", title: "Number Line Drawing", type: "draw", instruction: "Draw a number line from 0 to 20. Write each number in its correct place. Circle every even number in one colour and every odd number in another.", hint: "Start by marking 0 on the left and 20 on the right, then fill in the numbers in between.", expectedOutcome: "A complete number line with all numbers 0–20 in order, with even and odd numbers identified." },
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
    explanation: "This standard builds on counting by asking students to actually use counting to answer questions like 'How many?' and 'Which group has more?'",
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
    explanation: "Students understand what addition and subtraction mean in real life. 'I had 3 apples and got 2 more' becomes 3 + 2 = 5.",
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
    code: "AC9MFM01",
    yearLevel: "Foundation",
    subject: "Mathematics",
    strand: "Measurement",
    title: "Identify and compare attributes of objects and events",
    description: "Students compare objects by length, mass, capacity, and duration using direct comparison and everyday language.",
    explanation: "Before measuring with tools, students understand what we're measuring. They compare — which is longer, heavier, holds more, or takes longer?",
    successLooksLike: [
      "Can compare two objects by length and say which is longer/shorter",
      "Can compare objects by mass (heavier/lighter) by hefting them",
      "Can compare containers by capacity (holds more/less)",
      "Uses comparison language correctly (taller, shorter, heavier, lighter)"
    ],
    activities: [
      { id: "math-f-4-a1", title: "Measurement Hunt", type: "investigate", instruction: "Find 5 objects around your home. Draw each one and order them from shortest to longest. Write 'shortest' under the first and 'longest' under the last.", expectedOutcome: "5 objects drawn and correctly ordered by length." },
      { id: "math-f-4-a2", title: "Heavy or Light?", type: "write", instruction: "Hold different objects in each hand. Write a list of 6 objects and sort them into 'Heavy' and 'Light' categories. Can you order the heavy objects from lightest-heavy to heaviest?", expectedOutcome: "Objects categorised and ordered showing understanding of relative mass." },
      { id: "math-f-4-a3", title: "Time Challenge", type: "investigate", instruction: "Which takes longer: writing your name 5 times or counting to 50? Predict first, then try both! Write down your prediction and what actually happened.", expectedOutcome: "A prediction and result recorded, showing understanding of duration comparison." }
    ]
  },
  {
    id: "math-f-5",
    code: "AC9MFS01",
    yearLevel: "Foundation",
    subject: "Mathematics",
    strand: "Space",
    title: "Sort, name and make familiar shapes; describe their features",
    description: "Students recognise, describe, sort, and create two-dimensional shapes and three-dimensional objects.",
    explanation: "Students learn shape names (circle, square, triangle, rectangle) and 3D object names (sphere, cube, cylinder, cone). They describe shapes by their features.",
    successLooksLike: [
      "Can name common 2D shapes and 3D objects",
      "Can describe shapes by number of sides and corners",
      "Can sort shapes into groups based on features",
      "Can draw or build common shapes"
    ],
    activities: [
      { id: "math-f-5-a1", title: "Shape Gallery", type: "draw", instruction: "Draw each shape: circle, square, triangle, rectangle, oval. Next to each one, write how many sides and corners it has. Then find one real object in your home that matches each shape.", expectedOutcome: "All shapes drawn with correct side/corner counts and real-world examples identified." },
      { id: "math-f-5-a2", title: "Shape Sort", type: "paper-practice", instruction: "Draw 12 different shapes (mix of circles, triangles, squares, rectangles). Sort them into groups: shapes with 3 sides, shapes with 4 sides, shapes with no straight sides. Count how many in each group.", expectedOutcome: "Shapes correctly sorted by number of sides." },
      { id: "math-f-5-a3", title: "3D Object Hunt", type: "investigate", instruction: "Find objects around your home that look like: a sphere (ball shape), a cube (box shape), a cylinder (tin shape), and a cone (ice cream cone shape). Draw each and write its 3D name.", hint: "A can of food is a cylinder, a dice is a cube!", expectedOutcome: "Real objects matched to 3D shape names with drawings." }
    ]
  },
  {
    id: "math-f-6",
    code: "AC9MFS02",
    yearLevel: "Foundation",
    subject: "Mathematics",
    strand: "Space",
    title: "Give and follow directions to move and locate objects",
    description: "Students use everyday language of location and direction such as 'next to', 'between', 'above', 'below', 'left', 'right', 'forwards', 'backwards'.",
    explanation: "This is the beginning of spatial reasoning. Students describe where things are and give directions to move from one place to another using positional language.",
    successLooksLike: [
      "Can describe position using words like above, below, next to, between",
      "Can follow simple directional instructions",
      "Can give directions to guide someone to a location",
      "Understands left and right"
    ],
    activities: [
      { id: "math-f-6-a1", title: "Position Drawing", type: "draw", instruction: "Draw a house in the middle of your page. Now draw: a tree to the LEFT, a sun ABOVE, a flower BELOW, a car to the RIGHT, and a bird BETWEEN the house and tree. Label each position word.", expectedOutcome: "Objects drawn in correct positions with labels." },
      { id: "math-f-6-a2", title: "Direction Walk", type: "write", instruction: "Write directions from your bedroom to the kitchen using words like: walk forward, turn left, turn right, go past. Someone should be able to follow your directions!", expectedOutcome: "Clear directional instructions using positional language." },
      { id: "math-f-6-a3", title: "Treasure Map", type: "create", instruction: "Draw a simple treasure map of your backyard or a room. Mark a starting point and the treasure. Write 5 directions to get from start to treasure.", expectedOutcome: "A map with clear directional instructions." }
    ]
  },
  {
    id: "math-f-7",
    code: "AC9MFSP01",
    yearLevel: "Foundation",
    subject: "Mathematics",
    strand: "Statistics",
    title: "Collect, sort and compare data in response to questions",
    description: "Students collect data through simple surveys or observations, sort it into categories, and represent it using objects or drawings.",
    explanation: "Students begin working with data by asking a question, collecting information, and organising it. They sort objects into groups and count how many in each group.",
    successLooksLike: [
      "Can collect data by asking simple questions or observing",
      "Can sort objects or responses into categories",
      "Can create simple displays using objects or drawings",
      "Can describe what their data shows"
    ],
    activities: [
      { id: "math-f-7-a1", title: "Favourite Fruit Survey", type: "investigate", instruction: "Ask 10 people in your family/neighbourhood: 'What is your favourite fruit?' Record their answers using tally marks. Then draw a picture graph showing the results.", expectedOutcome: "Tally chart and picture graph showing survey results." },
      { id: "math-f-7-a2", title: "Colour Sort", type: "paper-practice", instruction: "Grab a handful of coloured items (Lego, crayons, or beads). Sort them by colour. Count each group and draw a bar for each colour on your paper. Which colour has the most? Which has the least?", expectedOutcome: "Items sorted, counted, and displayed with correct comparison statements." },
      { id: "math-f-7-a3", title: "Yes or No Questions", type: "write", instruction: "Think of 3 yes/no questions (e.g. 'Do you like pizza?'). Ask 8 people each question. Record answers in a table. Write a sentence about what you found out.", expectedOutcome: "Data collected and summarised with descriptive sentences." }
    ]
  }
];

// ─── YEAR 1 MATHEMATICS ─────────────────────────────────────────────────────

const mathYear1: Standard[] = [
  {
    id: "math-1-1",
    code: "AC9M1N01",
    yearLevel: "Year 1",
    subject: "Mathematics",
    strand: "Number",
    title: "Recognise, represent and order numbers to at least 120",
    description: "Students extend their number knowledge to 120, reading, writing, ordering, and representing numbers using place value.",
    explanation: "Building on Foundation, students now work with bigger numbers. They learn that 45 means 4 tens and 5 ones. They skip count by 2s, 5s, and 10s.",
    successLooksLike: [
      "Can read and write numbers to 120",
      "Can order numbers to 120 from smallest to largest",
      "Can skip count by 2s, 5s, and 10s",
      "Understands tens and ones (e.g. 34 = 3 tens and 4 ones)"
    ],
    activities: [
      { id: "math-1-1-a1", title: "Hundreds Chart Patterns", type: "paper-practice", instruction: "Draw a 10×10 grid and fill in numbers 1 to 100. Colour all numbers you say when skip counting by 5s in one colour, and by 2s in another. What numbers have BOTH colours?", expectedOutcome: "Completed hundreds chart with skip counting patterns. Numbers with both colours are multiples of 10." },
      { id: "math-1-1-a2", title: "Place Value Drawings", type: "draw", instruction: "For each number, draw sticks (tens) and dots (ones): 23, 45, 71, 18, 90, 100. Write how many tens and ones each has.", expectedOutcome: "Correct place value representations for each number." },
      { id: "math-1-1-a3", title: "Number Ordering", type: "solve", instruction: "Put these numbers in order from smallest to largest: 87, 14, 103, 56, 9, 120, 42, 91. Then write the number that is 10 more than each.", expectedOutcome: "Correct ordering and correct 'ten more' calculations." }
    ]
  },
  {
    id: "math-1-2",
    code: "AC9M1N02",
    yearLevel: "Year 1",
    subject: "Mathematics",
    strand: "Number",
    title: "Partition one- and two-digit numbers in different ways",
    description: "Students break numbers into parts using place value and other strategies, e.g. 14 = 10 + 4 = 7 + 7.",
    explanation: "Partitioning helps students see that numbers can be pulled apart and put back together in many ways. This is crucial for mental arithmetic strategies.",
    successLooksLike: [
      "Can partition numbers into tens and ones",
      "Can show different ways to make the same number",
      "Understands that numbers can be broken into parts",
      "Can use partitioning to help with addition"
    ],
    activities: [
      { id: "math-1-2-a1", title: "Part-Part-Whole", type: "draw", instruction: "Draw part-part-whole diagrams for: 15, 12, 18, 20. Show at least 3 different ways to split each number. For example: 15 = 10+5, 15 = 8+7, 15 = 9+6.", expectedOutcome: "Multiple correct partitions for each number." },
      { id: "math-1-2-a2", title: "Number Bonds", type: "solve", instruction: "Find all the ways to make 10 using two numbers (0+10, 1+9, 2+8...). Then do the same for 20. Write each as a number sentence.", expectedOutcome: "All number bonds to 10 and to 20 listed correctly." },
      { id: "math-1-2-a3", title: "Break It Down", type: "paper-practice", instruction: "For each number, write its place value partition AND one other way to partition it: 24, 36, 47, 53, 68.", expectedOutcome: "Both standard and non-standard partitions shown for each number." }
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
    explanation: "Students develop fluency with facts to 20 using strategies: counting on, doubles (6+6=12), near doubles (6+7=13), and making ten (8+5=10+3=13).",
    successLooksLike: [
      "Can solve addition problems with totals to 20",
      "Can solve subtraction problems from numbers up to 20",
      "Uses strategies like counting on, doubles, and making ten",
      "Can write number sentences for word problems"
    ],
    activities: [
      { id: "math-1-3-a1", title: "Strategy Practice", type: "solve", instruction: "Solve each problem and write which strategy you used:\n8 + 7 = \n6 + 6 = \n9 + 4 = \n15 - 8 = \n7 + 5 = \n14 - 6 =", expectedOutcome: "Correct answers with appropriate strategy identified for each." },
      { id: "math-1-3-a2", title: "Number Line Jumps", type: "draw", instruction: "Draw a number line from 0 to 20. Show these jumps: Start at 6, add 8. Start at 17, subtract 9. Draw the arcs and write the answer.", expectedOutcome: "Number line with visible jump arcs showing the operations, arriving at correct answers." },
      { id: "math-1-3-a3", title: "Fact Family Houses", type: "paper-practice", instruction: "Draw a house shape for each fact family. Write all 4 related facts inside:\nFamily 1: 5, 8, 13\nFamily 2: 7, 9, 16\nFamily 3: 6, 6, 12", hint: "Each family has 2 addition and 2 subtraction facts (except when the numbers are the same!).", expectedOutcome: "Correct fact families written." }
    ]
  },
  {
    id: "math-1-4",
    code: "AC9M1N04",
    yearLevel: "Year 1",
    subject: "Mathematics",
    strand: "Number",
    title: "Use mathematical modelling to solve practical problems involving addition and subtraction",
    description: "Students solve real-world word problems by choosing addition or subtraction and representing their thinking.",
    explanation: "Students apply their addition and subtraction skills to everyday situations — sharing lollies, counting money, comparing groups. They learn to identify the operation needed.",
    successLooksLike: [
      "Can identify whether a word problem needs addition or subtraction",
      "Can represent a problem with a drawing or number sentence",
      "Can solve and check their answer",
      "Can explain their thinking"
    ],
    activities: [
      { id: "math-1-4-a1", title: "Word Problem Workshop", type: "solve", instruction: "Solve each problem, draw a picture, and write the number sentence:\n(a) Mia had 12 stickers. She gave 5 to her friend. How many left?\n(b) Tom found 7 shells. Then he found 8 more. How many altogether?\n(c) There were 15 birds. 6 flew away. How many stayed?", expectedOutcome: "Correct answers with drawings and number sentences for each." },
      { id: "math-1-4-a2", title: "Write Your Own", type: "write", instruction: "Write 3 addition word problems and 3 subtraction word problems about things you do at home or school. Solve each one.", expectedOutcome: "Six original word problems with correct solutions." },
      { id: "math-1-4-a3", title: "Shopping Maths", type: "paper-practice", instruction: "A pencil costs 8c, a rubber costs 5c, a ruler costs 12c. How much for: (a) pencil + rubber? (b) ruler + pencil? (c) You have 20c, buy a ruler — how much change?", expectedOutcome: "Correct calculations: 13c, 20c, 8c change." }
    ]
  },
  {
    id: "math-1-5",
    code: "AC9M1N05",
    yearLevel: "Year 1",
    subject: "Mathematics",
    strand: "Number",
    title: "Recognise, describe and order Australian coins",
    description: "Students identify Australian coins by their features and order them by value.",
    explanation: "Students learn to recognise 5c, 10c, 20c, 50c, $1, and $2 coins. They note that bigger coins aren't always worth more (a 50c coin is bigger than $2 but worth less).",
    successLooksLike: [
      "Can name all Australian coins",
      "Can order coins from smallest to largest value",
      "Understands that size doesn't determine value",
      "Can count small collections of same-denomination coins"
    ],
    activities: [
      { id: "math-1-5-a1", title: "Coin Drawing", type: "draw", instruction: "Draw each Australian coin (5c, 10c, 20c, 50c, $1, $2). Write the value underneath. Draw an arrow ordering them from least to most valuable.", expectedOutcome: "All coins drawn and correctly ordered by value." },
      { id: "math-1-5-a2", title: "Coin Counting", type: "solve", instruction: "How much money? (a) Three 10c coins (b) Two 20c coins and one 5c coin (c) One $2 coin and three 10c coins (d) Five 5c coins", expectedOutcome: "Correct totals: 30c, 45c, $2.30, 25c." },
      { id: "math-1-5-a3", title: "Coin Riddles", type: "write", instruction: "Write 3 riddles about Australian coins. For example: 'I am round and gold. I am the smallest gold coin. What am I?' (Answer: $1)", expectedOutcome: "Three coin riddles with correct answers." }
    ]
  },
  {
    id: "math-1-6",
    code: "AC9M1A01",
    yearLevel: "Year 1",
    subject: "Mathematics",
    strand: "Algebra",
    title: "Recognise, continue and create repeating patterns",
    description: "Students identify the repeating unit in patterns and extend or create their own patterns with objects, shapes, or numbers.",
    explanation: "Patterns are foundational to algebra. Students recognise that AB AB AB is a pattern, identify the core unit, and predict what comes next.",
    successLooksLike: [
      "Can identify the repeating unit in a pattern",
      "Can continue a pattern for at least 3 more repeats",
      "Can create their own repeating patterns",
      "Can describe a pattern using words"
    ],
    activities: [
      { id: "math-1-6-a1", title: "Pattern Strips", type: "draw", instruction: "Continue each pattern for 3 more repeats and circle the repeating unit:\n🔴🔵🔴🔵...\n⭐⭐🌙⭐⭐🌙...\n△□□△□□...", expectedOutcome: "Patterns correctly extended with repeating units identified." },
      { id: "math-1-6-a2", title: "Create Patterns", type: "create", instruction: "Create 3 different patterns: one using colours, one using shapes, and one using numbers. Each pattern must repeat at least 4 times.", expectedOutcome: "Three original patterns with clear repeating units." },
      { id: "math-1-6-a3", title: "Pattern Detective", type: "investigate", instruction: "Look around your home for repeating patterns (tiles, fabric, fences). Draw 3 patterns you find and describe each repeating unit.", expectedOutcome: "Three real-world patterns recorded with descriptions." }
    ]
  },
  {
    id: "math-1-7",
    code: "AC9M1M01",
    yearLevel: "Year 1",
    subject: "Mathematics",
    strand: "Measurement",
    title: "Measure and compare objects using uniform informal units",
    description: "Students measure length, mass, and capacity using informal units like blocks, cups, and hand spans.",
    explanation: "Students move from comparing to actually measuring. They learn to use same-sized units with no gaps or overlaps.",
    successLooksLike: [
      "Can measure length using same-sized informal units",
      "Understands units must be the same size with no gaps or overlaps",
      "Can compare measurements of different objects",
      "Can estimate before measuring"
    ],
    activities: [
      { id: "math-1-7-a1", title: "Paperclip Measuring", type: "investigate", instruction: "Find 6 objects. Estimate how many paperclips long each is, then measure. Record in a table: Object, Estimate, Actual.", expectedOutcome: "A table with estimates and measurements showing improving estimation." },
      { id: "math-1-7-a2", title: "Hand Span Room", type: "paper-practice", instruction: "Measure the width of your desk, a door, and a window using your hand span. Record each measurement. Why might your measurements differ from a friend's?", expectedOutcome: "Measurements recorded with the insight that different-sized hands give different measurements." },
      { id: "math-1-7-a3", title: "Cup Capacity", type: "investigate", instruction: "Find 3 different containers. Predict which holds the most water. Using a cup, fill each container and count how many cups it takes. Were your predictions right?", expectedOutcome: "Containers measured and compared with predictions evaluated." }
    ]
  },
  {
    id: "math-1-8",
    code: "AC9M1M02",
    yearLevel: "Year 1",
    subject: "Mathematics",
    strand: "Measurement",
    title: "Describe the duration and sequence of events",
    description: "Students sequence events in time, read time to the half hour, and use days of the week and months of the year.",
    explanation: "Students learn to describe when things happen using language of time. They order events (morning, afternoon, night), name days and months, and begin reading clocks.",
    successLooksLike: [
      "Can sequence daily events in order",
      "Can name days of the week and months in order",
      "Can read o'clock and half-past times on analogue clocks",
      "Can compare durations of events"
    ],
    activities: [
      { id: "math-1-8-a1", title: "My Day Timeline", type: "draw", instruction: "Draw a timeline of your day from morning to night. Include at least 8 events in order (wake up, breakfast, school, etc.). Draw a clock showing the time for each event.", expectedOutcome: "A timeline with events in chronological order and clock faces." },
      { id: "math-1-8-a2", title: "Clock Faces", type: "paper-practice", instruction: "Draw 6 clock faces. Show these times: 3 o'clock, 7 o'clock, 12 o'clock, half past 2, half past 6, half past 10. Label each clock.", expectedOutcome: "Six correctly drawn clock faces." },
      { id: "math-1-8-a3", title: "Days and Months", type: "write", instruction: "Write all 7 days of the week in order. Write all 12 months in order. Then answer: What day comes after Wednesday? What month comes before September? How many days in a week?", expectedOutcome: "Correct lists and answers." }
    ]
  },
  {
    id: "math-1-9",
    code: "AC9M1S01",
    yearLevel: "Year 1",
    subject: "Mathematics",
    strand: "Space",
    title: "Recognise, compare and classify shapes and objects",
    description: "Students classify 2D shapes and 3D objects by their features such as number of sides, edges, faces, and vertices.",
    explanation: "Students deepen their understanding of shapes by looking at specific features and comparing shapes systematically.",
    successLooksLike: [
      "Can describe shapes using correct vocabulary (sides, vertices, edges, faces)",
      "Can classify shapes by their properties",
      "Can compare 2D shapes and 3D objects",
      "Can identify shapes within real-world objects"
    ],
    activities: [
      { id: "math-1-9-a1", title: "Shape Properties Table", type: "paper-practice", instruction: "Create a table with columns: Shape, Sides, Corners, Straight/Curved. Fill in for: triangle, square, rectangle, pentagon, hexagon, circle.", expectedOutcome: "Correct property table for all shapes." },
      { id: "math-1-9-a2", title: "3D Feature Count", type: "investigate", instruction: "For each 3D shape, count and record: Faces, Edges, Vertices: cube, rectangular prism, cylinder, sphere, cone, triangular prism.", hint: "A face is a flat surface, an edge is where two faces meet, a vertex is a corner point.", expectedOutcome: "Correct counts for each 3D shape." },
      { id: "math-1-9-a3", title: "Shape Riddles", type: "write", instruction: "Write 4 shape riddles using properties. Example: 'I have 3 sides and 3 corners. What am I?' (triangle). Include both 2D and 3D shapes.", expectedOutcome: "Four riddles with correct answers." }
    ]
  },
  {
    id: "math-1-10",
    code: "AC9M1SP01",
    yearLevel: "Year 1",
    subject: "Mathematics",
    strand: "Statistics",
    title: "Collect, record and compare data using lists, tables and picture graphs",
    description: "Students gather data, organise it in lists and tables, and display it using picture graphs to answer questions.",
    explanation: "Students build on Foundation by using more formal ways to record data. They create tables and picture graphs where each picture represents one item.",
    successLooksLike: [
      "Can collect data using tally marks or lists",
      "Can organise data in a table",
      "Can create a picture graph",
      "Can answer questions about their data"
    ],
    activities: [
      { id: "math-1-10-a1", title: "Pet Survey", type: "investigate", instruction: "Survey 15 people about their favourite pet (dog, cat, fish, bird, other). Use tally marks. Then draw a picture graph using one picture = one person. Write 3 sentences about what you found.", expectedOutcome: "Tally chart, picture graph, and summary sentences." },
      { id: "math-1-10-a2", title: "Weather Watch", type: "paper-practice", instruction: "For one week, record the weather each day (sunny, cloudy, rainy, windy). Make a table and a picture graph. Which weather was most common?", expectedOutcome: "A week of data displayed in table and graph with conclusion." },
      { id: "math-1-10-a3", title: "Data Questions", type: "solve", instruction: "Look at this data: Apples 🍎🍎🍎🍎🍎, Bananas 🍌🍌🍌, Oranges 🍊🍊🍊🍊🍊🍊🍊. How many more oranges than bananas? Which fruit is least popular? How many pieces of fruit altogether?", expectedOutcome: "Correct answers: 4 more oranges, bananas least popular, 15 total." }
    ]
  },
  {
    id: "math-1-11",
    code: "AC9M1P01",
    yearLevel: "Year 1",
    subject: "Mathematics",
    strand: "Probability",
    title: "Identify outcomes of familiar events and describe using everyday language",
    description: "Students describe the chance of events happening using words like 'will happen', 'won't happen', 'might happen', 'certain', 'impossible'.",
    explanation: "This introduces probability concepts through everyday language. Students learn to classify events by how likely they are, from impossible to certain.",
    successLooksLike: [
      "Can classify events as certain, possible, or impossible",
      "Can use chance language in everyday situations",
      "Understands some things always happen and some never do",
      "Can order events from least to most likely"
    ],
    activities: [
      { id: "math-1-11-a1", title: "Chance Sort", type: "paper-practice", instruction: "Sort these events into three groups — Certain, Possible, Impossible: the sun will rise tomorrow; you will fly like a bird; it might rain today; you will eat food today; a dog will talk to you; you might see a rainbow.", expectedOutcome: "Events correctly classified by likelihood." },
      { id: "math-1-11-a2", title: "Chance Line", type: "draw", instruction: "Draw a line from 'Impossible' to 'Certain'. Place these events on the line: rolling a 7 on a normal dice; the moon coming out tonight; finding a dinosaur; getting heads on a coin flip.", expectedOutcome: "Events placed appropriately on the chance continuum." },
      { id: "math-1-11-a3", title: "My Chance Events", type: "write", instruction: "Write 2 events that are certain, 2 that are impossible, and 3 that are possible but not certain. Explain why you put each in its group.", expectedOutcome: "Correctly classified events with reasoning." }
    ]
  }
];

// ─── YEAR 2 MATHEMATICS ─────────────────────────────────────────────────────

const mathYear2: Standard[] = [
  {
    id: "math-2-1", code: "AC9M2N01", yearLevel: "Year 2", subject: "Mathematics", strand: "Number",
    title: "Recognise, represent and order numbers to at least 1000",
    description: "Students extend place value understanding to hundreds, read/write/order numbers to 1000, and skip count by various amounts.",
    explanation: "Students now work with three-digit numbers. They understand that 365 means 3 hundreds, 6 tens, 5 ones. They skip count by 2s, 3s, 5s, and 10s from any starting point.",
    successLooksLike: ["Can read and write numbers to 1000", "Can order three-digit numbers", "Understands hundreds, tens, ones place value", "Can skip count by 2s, 3s, 5s, 10s from any starting point"],
    activities: [
      { id: "math-2-1-a1", title: "Place Value Chart", type: "paper-practice", instruction: "Draw an H|T|O chart. Write each number in the chart and in expanded form: 247, 530, 108, 999, 460, 701. Example: 247 = 200 + 40 + 7.", expectedOutcome: "Correct place value charts and expanded forms." },
      { id: "math-2-1-a2", title: "Skip Counting Patterns", type: "solve", instruction: "Continue each pattern for 8 more numbers: Count by 3s from 3: 3, 6, 9... Count by 5s from 15: 15, 20, 25... Count by 10s from 340: 340, 350...", expectedOutcome: "All sequences correctly extended." },
      { id: "math-2-1-a3", title: "Number Ordering Race", type: "paper-practice", instruction: "Order from smallest to largest: 582, 258, 852, 528, 285, 825. Then write the number that is 100 more than each.", expectedOutcome: "Correct ordering and +100 calculations." }
    ]
  },
  {
    id: "math-2-2", code: "AC9M2N02", yearLevel: "Year 2", subject: "Mathematics", strand: "Number",
    title: "Recall and demonstrate proficiency with addition and subtraction facts within 20",
    description: "Students develop automaticity with addition and subtraction facts to 20.",
    explanation: "This builds fluency — students should be able to quickly recall facts without counting. They practice until these become automatic.",
    successLooksLike: ["Can recall addition facts to 20 quickly", "Can recall subtraction facts from 20 quickly", "Uses known facts to work out unknown facts", "Can solve problems mentally"],
    activities: [
      { id: "math-2-2-a1", title: "Speed Facts", type: "solve", instruction: "Time yourself! Solve 20 addition and subtraction facts as fast as you can. Record your time. Try again tomorrow — can you beat your time?\n7+8= 15-9= 6+7= 14-5= 9+9= 18-9= 8+4= 11-3= 5+9= 16-8= 7+6= 13-7= 8+8= 17-8= 9+5= 12-4= 6+8= 15-6= 7+7= 11-5=", expectedOutcome: "All 20 facts correct." },
      { id: "math-2-2-a2", title: "Triangle Flash Cards", type: "create", instruction: "Make 10 triangle flash cards. Each triangle has three numbers at each corner (e.g. 7, 8, 15). Cover one number and say the missing number. Write all 4 facts for each triangle.", expectedOutcome: "10 fact triangles with all related facts written." },
      { id: "math-2-2-a3", title: "Missing Numbers", type: "solve", instruction: "Find the missing number: _+7=15, 8+_=14, 16-_=9, _-5=8, _+_=12 (both same), 13-_=6, _+9=17, 20-_=11", expectedOutcome: "All missing numbers found correctly." }
    ]
  },
  {
    id: "math-2-3", code: "AC9M2N03", yearLevel: "Year 2", subject: "Mathematics", strand: "Number",
    title: "Add and subtract two-digit numbers",
    description: "Students solve two-digit addition and subtraction using place value strategies, partitioning, and the jump strategy on number lines.",
    explanation: "Students learn to add and subtract numbers like 45 + 27 by splitting into tens and ones: 45 + 20 = 65, then 65 + 7 = 72.",
    successLooksLike: ["Can add two-digit numbers using mental strategies", "Can subtract two-digit numbers", "Can explain their strategy", "Can check answers using inverse operations"],
    activities: [
      { id: "math-2-3-a1", title: "Split Strategy", type: "solve", instruction: "Solve using the split strategy (break into tens and ones):\n34 + 25 = \n47 + 38 = \n56 + 29 = \n73 - 41 = \n85 - 37 = \nShow your working.", expectedOutcome: "Correct answers with split strategy working shown." },
      { id: "math-2-3-a2", title: "Jump Strategy", type: "draw", instruction: "Draw a number line and solve using jumps:\n48 + 35 (jump +30, then +5)\n72 - 28 (jump back -20, then -8)\nShow each jump with an arc.", expectedOutcome: "Number lines with correct jumps and answers." },
      { id: "math-2-3-a3", title: "Real World Problems", type: "write", instruction: "Write and solve 4 word problems that use two-digit addition or subtraction. At least one should involve money, one should involve length or distance.", expectedOutcome: "Four original problems with correct solutions." }
    ]
  },
  {
    id: "math-2-4", code: "AC9M2N04", yearLevel: "Year 2", subject: "Mathematics", strand: "Number",
    title: "Multiply and divide by 2, 5 and 10",
    description: "Students model multiplication as equal groups and arrays, and division as sharing equally, for ×2, ×5, and ×10.",
    explanation: "Students learn that multiplication means equal groups (3 groups of 5 = 15) and can be shown as arrays. Division means sharing equally (15 shared among 3 = 5 each).",
    successLooksLike: ["Can model multiplication using arrays and equal groups", "Knows 2, 5, and 10 times tables", "Can solve simple division by sharing", "Understands the connection between multiplication and division"],
    activities: [
      { id: "math-2-4-a1", title: "Array Drawing", type: "draw", instruction: "Draw arrays for: 3×5, 4×2, 2×10, 5×5. Write the multiplication sentence and the total for each. Then draw the same array turned sideways — what do you notice?", expectedOutcome: "Correct arrays with totals, and observation that turned arrays show the same total (commutative property)." },
      { id: "math-2-4-a2", title: "Equal Groups", type: "solve", instruction: "Solve: (a) 4 bags with 5 lollies each — how many lollies? (b) 20 stickers shared equally among 10 children (c) 6 pairs of shoes — how many shoes? (d) 30 pencils in packs of 5 — how many packs?", expectedOutcome: "Correct answers: 20, 2, 12, 6." },
      { id: "math-2-4-a3", title: "Times Tables Practice", type: "paper-practice", instruction: "Write out the 2 times table (2×1 to 2×10), 5 times table, and 10 times table. Circle any answers that appear in more than one table.", expectedOutcome: "Complete tables with common multiples identified (e.g. 10, 20)." }
    ]
  },
  {
    id: "math-2-5", code: "AC9M2M01", yearLevel: "Year 2", subject: "Mathematics", strand: "Measurement",
    title: "Measure and compare using metres, centimetres, litres, kilograms",
    description: "Students use standard metric units to measure length (m, cm), capacity (L), and mass (kg).",
    explanation: "Moving from informal units to standard metric units. Students learn to use rulers, scales, and measuring jugs. They understand that we use standard units so everyone gets the same measurement.",
    successLooksLike: ["Can measure length using cm and m", "Can read scales for mass in kg", "Can measure capacity in litres", "Can estimate measurements before measuring"],
    activities: [
      { id: "math-2-5-a1", title: "Measurement Scavenger Hunt", type: "investigate", instruction: "Find something that is: about 10cm long, about 1m long, heavier than 1kg, lighter than 1kg, holds about 1 litre. Draw each item and write its actual measurement.", expectedOutcome: "Items found and measured with reasonable accuracy." },
      { id: "math-2-5-a2", title: "Ruler Skills", type: "paper-practice", instruction: "Draw lines of exactly: 5cm, 12cm, 8cm, 15cm, 3cm. Then measure 5 objects on your desk with a ruler and record in a table.", expectedOutcome: "Accurately drawn lines and measured objects." },
      { id: "math-2-5-a3", title: "Estimate Then Measure", type: "solve", instruction: "Estimate then measure: your foot length (cm), the height of a chair (cm), the width of a book (cm). How close were your estimates?", expectedOutcome: "Estimates and measurements recorded with comparisons." }
    ]
  },
  {
    id: "math-2-6", code: "AC9M2M02", yearLevel: "Year 2", subject: "Mathematics", strand: "Measurement",
    title: "Tell time to the quarter hour and use a calendar",
    description: "Students read analogue and digital clocks to quarter-past and quarter-to, and use calendars to identify dates and durations.",
    explanation: "Students learn that a clock face is divided into halves and quarters. Quarter past means 15 minutes after, quarter to means 15 minutes before the next hour.",
    successLooksLike: ["Can read times to quarter hour on analogue clocks", "Can read digital time displays", "Can use a calendar to find dates", "Can calculate simple durations"],
    activities: [
      { id: "math-2-6-a1", title: "Clock Drawing", type: "draw", instruction: "Draw 8 clock faces showing: 3:00, 3:15, 3:30, 3:45, 7:00, 7:15, 7:30, 7:45. Write each time in words (quarter past, half past, quarter to).", expectedOutcome: "Eight correctly drawn clocks with time descriptions." },
      { id: "math-2-6-a2", title: "Calendar Questions", type: "solve", instruction: "Using this month's calendar: What day is the 15th? How many Mondays are there? How many days until the end of the month? What date is the third Wednesday?", expectedOutcome: "Correct answers using calendar skills." },
      { id: "math-2-6-a3", title: "Time Match", type: "paper-practice", instruction: "Match the analogue time description to digital: 'Quarter past 9' → 9:15, 'Half past 4' → ?, 'Quarter to 6' → ?, '10 o'clock' → ?. Then write 4 more of your own.", expectedOutcome: "Correct matches: 4:30, 5:45, 10:00 plus original examples." }
    ]
  },
  {
    id: "math-2-7", code: "AC9M2S01", yearLevel: "Year 2", subject: "Mathematics", strand: "Space",
    title: "Describe the features of three-dimensional objects",
    description: "Students identify and describe 3D objects by their faces, edges, and vertices, and recognise 3D objects in the environment.",
    explanation: "Students deepen their knowledge of 3D shapes by systematically counting features and making connections to 2D shapes (e.g. a cube has square faces).",
    successLooksLike: ["Can name common 3D objects", "Can count faces, edges, vertices", "Can identify the 2D shapes that make up 3D faces", "Can find 3D shapes in everyday objects"],
    activities: [
      { id: "math-2-7-a1", title: "3D Properties Table", type: "paper-practice", instruction: "Create a table: Object | Faces | Edges | Vertices | Shape of Faces. Complete for: cube, rectangular prism, triangular prism, cylinder, cone, sphere, square pyramid.", expectedOutcome: "Correct properties table for all 3D objects." },
      { id: "math-2-7-a2", title: "Build and Describe", type: "create", instruction: "Using paper or cardboard, build a cube and a rectangular prism. Count the faces, edges, and vertices on your models. How are they the same? How are they different?", expectedOutcome: "Two models with correct feature counts and comparison." },
      { id: "math-2-7-a3", title: "3D Photo Hunt", type: "investigate", instruction: "Find 8 objects in your home that are 3D shapes. Draw each, name the shape, and describe it (e.g. 'The tissue box is a rectangular prism — it has 6 faces, 12 edges, 8 vertices').", expectedOutcome: "8 real objects identified as 3D shapes with descriptions." }
    ]
  },
  {
    id: "math-2-8", code: "AC9M2SP01", yearLevel: "Year 2", subject: "Mathematics", strand: "Statistics",
    title: "Create displays of data and describe the data using terms including most popular and least popular",
    description: "Students collect data, create picture graphs and simple bar graphs, and interpret data using key terms.",
    explanation: "Students create more formal data displays and learn to read and interpret graphs. They answer questions about their data using comparison language.",
    successLooksLike: ["Can create picture graphs and bar graphs", "Can read data from graphs made by others", "Can describe data using 'most popular', 'least popular', 'same as'", "Can draw conclusions from data"],
    activities: [
      { id: "math-2-8-a1", title: "Class Survey Graph", type: "investigate", instruction: "Survey 15 people: 'What's your favourite sport?' (offer 5 choices). Record with tally marks, then create a bar graph with a title, labels, and scale. Write 4 sentences about your results.", expectedOutcome: "Complete bar graph with title, labels, and interpretation sentences." },
      { id: "math-2-8-a2", title: "Reading Graphs", type: "solve", instruction: "A picture graph shows: Soccer ⚽⚽⚽⚽⚽⚽, Cricket 🏏🏏🏏, Swimming 🏊🏊🏊🏊🏊, Tennis 🎾🎾. Answer: Most popular? Least popular? How many more chose soccer than tennis? Total people surveyed?", expectedOutcome: "Soccer, Tennis, 4 more, 15 total." },
      { id: "math-2-8-a3", title: "Compare Graphs", type: "write", instruction: "Create two different graphs showing the same data (favourite colours of 12 people). Make one a picture graph and one a bar graph. Which do you think shows the data better? Explain why.", expectedOutcome: "Two different graphs of same data with a justified preference." }
    ]
  },
  {
    id: "math-2-9", code: "AC9M2P01", yearLevel: "Year 2", subject: "Mathematics", strand: "Probability",
    title: "Identify practical activities and everyday events that involve chance",
    description: "Students describe the likelihood of everyday events using language: certain, likely, unlikely, impossible.",
    explanation: "Students expand their chance vocabulary from 'will/might/won't happen' to include 'likely' and 'unlikely'. They explore simple experiments with coins and dice.",
    successLooksLike: ["Can use words: certain, likely, unlikely, impossible", "Can order events by likelihood", "Can describe possible outcomes of simple experiments", "Understands that some outcomes are equally likely"],
    activities: [
      { id: "math-2-9-a1", title: "Likelihood Scale", type: "draw", instruction: "Draw a line from Impossible to Certain. Add 'Unlikely' and 'Likely' in the right spots. Place 8 events on the line: rolling a 6 on a dice, the sun setting tonight, finding a unicorn, it raining sometime this year, flipping tails, a teacher being at school tomorrow, rolling a number less than 7, a rock floating.", expectedOutcome: "Events placed correctly on the likelihood scale." },
      { id: "math-2-9-a2", title: "Dice Experiment", type: "investigate", instruction: "Roll a dice 30 times. Record each result using tally marks. Which number came up most? Which least? Were any numbers impossible to roll? Is it 'likely' or 'unlikely' you'd roll a 3?", expectedOutcome: "Tally chart with observations about likelihood." },
      { id: "math-2-9-a3", title: "Chance in My Day", type: "write", instruction: "Write 2 things that are certain to happen today, 2 things that are likely, 2 unlikely, and 2 impossible. Explain each choice.", expectedOutcome: "8 events correctly classified with reasoning." }
    ]
  }
];

// ─── YEAR 3 MATHEMATICS ─────────────────────────────────────────────────────

const mathYear3: Standard[] = [
  {
    id: "math-3-1", code: "AC9M3N01", yearLevel: "Year 3", subject: "Mathematics", strand: "Number",
    title: "Recognise, represent and order natural numbers to at least 10 000",
    description: "Students extend place value to thousands, read/write numbers to 10,000, and compare and order them.",
    explanation: "Students now work with four-digit numbers. They understand thousands place and can decompose numbers like 4,725 = 4000 + 700 + 20 + 5.",
    successLooksLike: ["Can read and write numbers to 10,000", "Understands thousands place value", "Can order four-digit numbers", "Can round to nearest 10 and 100"],
    activities: [
      { id: "math-3-1-a1", title: "Expanded Form Practice", type: "paper-practice", instruction: "Write each in expanded form: 3,482 = ?, 7,015 = ?, 9,600 = ?, 1,234 = ?, 8,008 = ?. Then write the number for: 5000+200+60+3, 2000+40+1, 6000+900.", expectedOutcome: "Correct expanded forms and number constructions." },
      { id: "math-3-1-a2", title: "Rounding Practice", type: "solve", instruction: "Round each number to the nearest 10 and nearest 100: 347, 1,285, 4,752, 863, 2,998, 5,050. Use a number line to show one example.", expectedOutcome: "Correct rounding with number line demonstration." },
      { id: "math-3-1-a3", title: "Number Comparisons", type: "paper-practice", instruction: "Use < > or = to compare: 3,482 __ 3,842; 7,100 __ 7,010; 5,555 __ 5,555; 9,001 __ 8,999. Then order these from smallest to largest: 4,082, 4,820, 4,208, 4,028.", expectedOutcome: "Correct comparisons and ordering." }
    ]
  },
  {
    id: "math-3-2", code: "AC9M3N02", yearLevel: "Year 3", subject: "Mathematics", strand: "Number",
    title: "Add and subtract two- and three-digit numbers using mental and written strategies",
    description: "Students add and subtract numbers up to three digits using efficient mental and written strategies including the formal algorithm.",
    explanation: "Students develop efficient strategies for larger calculations. They learn the vertical algorithm (carrying and borrowing) alongside mental strategies like compensation.",
    successLooksLike: ["Can add three-digit numbers using written strategies", "Can subtract three-digit numbers with regrouping", "Can choose efficient mental strategies", "Can check answers using estimation"],
    activities: [
      { id: "math-3-2-a1", title: "Written Algorithm", type: "solve", instruction: "Solve using the vertical algorithm:\n234 + 189 =\n567 + 348 =\n402 - 178 =\n700 - 356 =\nShow all working including regrouping.", expectedOutcome: "Correct answers with clear working: 423, 915, 224, 344." },
      { id: "math-3-2-a2", title: "Mental Strategies", type: "paper-practice", instruction: "Solve mentally and explain your strategy:\n99 + 45 = (near-100 strategy)\n150 + 280 = (friendly numbers)\n503 - 198 = (compensation)\n460 + 270 = (place value strategy)", expectedOutcome: "Correct answers with strategy explanations." },
      { id: "math-3-2-a3", title: "Word Problems", type: "write", instruction: "Write and solve 4 three-digit word problems: one about distance, one about money, one about weight, one about time. Use different strategies for each.", expectedOutcome: "Four original problems with correct solutions." }
    ]
  },
  {
    id: "math-3-3", code: "AC9M3N03", yearLevel: "Year 3", subject: "Mathematics", strand: "Number",
    title: "Multiply and divide using 2, 3, 4, 5 and 10 times tables",
    description: "Students recall multiplication facts for 2, 3, 4, 5, 10 and use them to solve multiplication and division problems.",
    explanation: "Students build fluency with key times tables and understand the relationship between multiplication and division (if 4×5=20, then 20÷5=4).",
    successLooksLike: ["Can recall ×2, ×3, ×4, ×5, ×10 facts", "Can use multiplication to solve division", "Can solve word problems involving multiplication and division", "Understands arrays and equal groups"],
    activities: [
      { id: "math-3-3-a1", title: "Times Tables Grid", type: "paper-practice", instruction: "Draw a 5×10 grid. Fill in the times tables for 2, 3, 4, 5, and 10 (×1 to ×10). Circle numbers that appear in multiple rows. What are these called?", expectedOutcome: "Completed grid with common multiples identified." },
      { id: "math-3-3-a2", title: "Multiplication & Division Links", type: "solve", instruction: "Write the fact family for each:\n3 × 4 = 12 → write all 4 facts\n5 × 7 = 35 → write all 4 facts\n10 × 6 = 60 → write all 4 facts\nThen solve: 36 ÷ 4 = ?, 45 ÷ 5 = ?, 80 ÷ 10 = ?", expectedOutcome: "Correct fact families and division answers." },
      { id: "math-3-3-a3", title: "Real World Multiplication", type: "write", instruction: "Write and solve: (a) Each box has 4 cupcakes. You have 6 boxes. How many cupcakes? (b) 30 children in equal groups of 5. How many groups? (c) 3 rows of 8 chairs. How many chairs?", expectedOutcome: "Correct solutions: 24, 6, 24." }
    ]
  },
  {
    id: "math-3-4", code: "AC9M3N04", yearLevel: "Year 3", subject: "Mathematics", strand: "Number",
    title: "Recognise and represent unit fractions and their multiples",
    description: "Students understand fractions as equal parts of a whole, recognise unit fractions (½, ⅓, ¼, ⅕) and count multiples like ¾.",
    explanation: "Students learn that fractions describe equal parts. ¼ means the whole is cut into 4 equal parts and we're looking at 1 of them. ¾ means 3 of those 4 equal parts.",
    successLooksLike: ["Can identify and name unit fractions", "Can represent fractions with drawings", "Understands the denominator tells how many equal parts", "Can compare simple fractions using models"],
    activities: [
      { id: "math-3-4-a1", title: "Fraction Drawing", type: "draw", instruction: "Draw shapes and shade the fractions: ½ of a rectangle, ⅓ of a circle, ¼ of a square, ⅕ of a strip, ¾ of a rectangle, ⅔ of a circle. Label each fraction.", expectedOutcome: "Correct fraction representations with labels." },
      { id: "math-3-4-a2", title: "Fraction Line", type: "paper-practice", instruction: "Draw a number line from 0 to 1. Mark where these fractions go: ½, ¼, ¾, ⅓, ⅔. Which is bigger: ½ or ⅓? How do you know?", expectedOutcome: "Fractions placed correctly with comparison reasoning." },
      { id: "math-3-4-a3", title: "Pizza Fractions", type: "solve", instruction: "A pizza is cut into 8 equal slices. (a) What fraction is 1 slice? (b) You eat 3 slices — what fraction did you eat? (c) What fraction is left? (d) Your friend eats 2 more — what fraction is left now?", expectedOutcome: "Correct answers: ⅛, ⅜, ⅝, ⅜." }
    ]
  },
  {
    id: "math-3-5", code: "AC9M3M01", yearLevel: "Year 3", subject: "Mathematics", strand: "Measurement",
    title: "Measure, order and compare objects using familiar metric units of length, mass and capacity",
    description: "Students measure accurately using m, cm, mm, kg, g, L, mL and convert between related units.",
    explanation: "Students use standard units confidently. They learn relationships (1m = 100cm, 1kg = 1000g, 1L = 1000mL) and choose appropriate units for different measurements.",
    successLooksLike: ["Can measure in mm, cm, m accurately", "Can measure mass in g and kg", "Can measure capacity in mL and L", "Knows relationships between related units"],
    activities: [
      { id: "math-3-5-a1", title: "Unit Conversion", type: "solve", instruction: "Convert: 2m = ?cm, 150cm = ?m ?cm, 3kg = ?g, 2500g = ?kg ?g, 4L = ?mL, 1500mL = ?L ?mL. Choose the best unit (mm, cm, m, km) to measure: a fingernail, a classroom, the distance to school.", expectedOutcome: "Correct conversions and appropriate unit choices." },
      { id: "math-3-5-a2", title: "Measurement Log", type: "investigate", instruction: "Measure and record: 3 items in mm, 3 items in cm, 1 item in m, the mass of 2 items, the capacity of 2 containers. Record in a table with columns: Item, Estimate, Measurement, Unit.", expectedOutcome: "Accurate measurements with appropriate units." },
      { id: "math-3-5-a3", title: "Measurement Word Problems", type: "write", instruction: "Write and solve 3 measurement problems, e.g.: 'A rope is 3m 45cm long. You cut off 1m 20cm. How long is the remaining rope?'", expectedOutcome: "Three original problems with correct solutions." }
    ]
  },
  {
    id: "math-3-6", code: "AC9M3M02", yearLevel: "Year 3", subject: "Mathematics", strand: "Measurement",
    title: "Identify and use familiar metric units of time including seconds, minutes, hours, days",
    description: "Students tell time to the minute, convert between units of time, and calculate simple durations.",
    explanation: "Students read analogue clocks to the nearest minute and understand 60 seconds = 1 minute, 60 minutes = 1 hour, 24 hours = 1 day.",
    successLooksLike: ["Can tell time to the nearest minute on analogue clocks", "Can convert between seconds, minutes, hours", "Can calculate elapsed time for simple durations", "Can read and interpret timetables"],
    activities: [
      { id: "math-3-6-a1", title: "Time to the Minute", type: "draw", instruction: "Draw clock faces showing: 2:47, 8:13, 11:55, 4:08, 6:32, 9:41. Write each time in both digital and words.", expectedOutcome: "Six correct clock faces with digital/word representations." },
      { id: "math-3-6-a2", title: "Elapsed Time", type: "solve", instruction: "How long between: 9:00am and 11:30am? 2:15pm and 4:45pm? 8:30am and 1:00pm? If a movie starts at 3:20pm and goes for 1 hour 45 minutes, when does it end?", expectedOutcome: "Correct durations: 2h 30min, 2h 30min, 4h 30min, 5:05pm." },
      { id: "math-3-6-a3", title: "Time Conversions", type: "paper-practice", instruction: "Convert: 3 minutes = ? seconds, 180 seconds = ? minutes, 2 hours = ? minutes, 150 minutes = ? hours ? minutes, 3 days = ? hours.", expectedOutcome: "Correct conversions." }
    ]
  },
  {
    id: "math-3-7", code: "AC9M3M03", yearLevel: "Year 3", subject: "Mathematics", strand: "Measurement",
    title: "Recognise and use the relationship between formal units of area and perimeter",
    description: "Students measure area using square centimetres and perimeter as the distance around a shape.",
    explanation: "Area is how much space a shape covers (counted in square units). Perimeter is the distance around the outside. Students learn these are different measurements.",
    successLooksLike: ["Can measure area by counting square units", "Can calculate perimeter by adding side lengths", "Understands that area and perimeter measure different things", "Can draw shapes with a given area or perimeter"],
    activities: [
      { id: "math-3-7-a1", title: "Area on Grid Paper", type: "draw", instruction: "On grid paper, draw 4 different shapes each with an area of 12 square units. Calculate the perimeter of each. Can shapes have the same area but different perimeters?", expectedOutcome: "Four shapes with area 12 and different perimeters, showing that same area can have different perimeters." },
      { id: "math-3-7-a2", title: "Perimeter Walk", type: "solve", instruction: "Calculate the perimeter of: (a) a rectangle 8cm × 5cm (b) a square with sides 6cm (c) a triangle with sides 4cm, 5cm, 7cm (d) an L-shape with dimensions labelled.", expectedOutcome: "Correct perimeters: 26cm, 24cm, 16cm." },
      { id: "math-3-7-a3", title: "Design a Garden", type: "create", instruction: "Design a rectangular garden with a perimeter of 20m. What could the length and width be? List all whole-number possibilities. Calculate the area of each. Which gives the biggest area?", expectedOutcome: "Multiple rectangles listed (9×1, 8×2, 7×3, 6×4, 5×5) with areas. The 5×5 square gives the biggest area." }
    ]
  },
  {
    id: "math-3-8", code: "AC9M3S01", yearLevel: "Year 3", subject: "Mathematics", strand: "Space",
    title: "Make, compare and classify objects, identifying key features",
    description: "Students identify symmetry in shapes, and make and describe 2D shapes and 3D objects from given features.",
    explanation: "Students learn about symmetry (a line that divides a shape into two mirror-image halves) and deepen their classification of shapes using properties.",
    successLooksLike: ["Can identify lines of symmetry in shapes", "Can draw the other half of a symmetrical shape", "Can classify shapes by multiple properties", "Can construct shapes given specific features"],
    activities: [
      { id: "math-3-8-a1", title: "Symmetry Drawing", type: "draw", instruction: "Draw half a butterfly, half a face, and half a house on the line of symmetry. Complete the other half to make them symmetrical. Then draw all lines of symmetry in: square, rectangle, equilateral triangle, circle.", expectedOutcome: "Symmetrical drawings and correct lines of symmetry." },
      { id: "math-3-8-a2", title: "Shape Challenge", type: "create", instruction: "Draw a shape with: (a) exactly 4 sides, all different lengths (b) exactly 3 sides, 1 right angle (c) 6 sides (d) no straight sides. Name each shape.", expectedOutcome: "Shapes matching the given criteria with names." },
      { id: "math-3-8-a3", title: "Classify and Sort", type: "paper-practice", instruction: "Draw 10 different shapes. Sort them using a Venn diagram with two circles: 'Has right angles' and 'Has all sides equal'. Which shapes go in the overlap?", expectedOutcome: "Venn diagram with shapes correctly classified. Squares go in the overlap." }
    ]
  },
  {
    id: "math-3-9", code: "AC9M3SP01", yearLevel: "Year 3", subject: "Mathematics", strand: "Statistics",
    title: "Acquire data, create and interpret frequency tables, picture graphs and bar graphs",
    description: "Students collect categorical data, create frequency tables, and display data in picture graphs (with scales) and bar graphs.",
    explanation: "Students move to scaled picture graphs (where each picture = 2 or 5 items) and more formal bar graphs. They learn to interpret graphs to answer questions.",
    successLooksLike: ["Can create frequency tables with tally marks", "Can make scaled picture graphs", "Can create and read bar graphs", "Can compare data and draw conclusions"],
    activities: [
      { id: "math-3-9-a1", title: "Scaled Picture Graph", type: "investigate", instruction: "Survey 30 people: favourite season (Summer, Autumn, Winter, Spring). Create a picture graph where each picture = 2 people. Include a key, title, and labels.", expectedOutcome: "Scaled picture graph with key and interpretation." },
      { id: "math-3-9-a2", title: "Bar Graph Creation", type: "draw", instruction: "Create a bar graph from this data: Red 8, Blue 12, Green 5, Yellow 10, Purple 3. Include title, axis labels, and a scale. Write 5 comparison sentences.", expectedOutcome: "Accurate bar graph with sentences comparing values." },
      { id: "math-3-9-a3", title: "Data Investigation", type: "research", instruction: "Choose a question to investigate (e.g. 'What's the most common shoe size in my family?'). Collect data, create a frequency table, and display as a bar graph. Write a conclusion.", expectedOutcome: "Complete data investigation with table, graph, and conclusion." }
    ]
  },
  {
    id: "math-3-10", code: "AC9M3P01", yearLevel: "Year 3", subject: "Mathematics", strand: "Probability",
    title: "Conduct chance experiments and list possible outcomes",
    description: "Students conduct simple chance experiments, list all possible outcomes, and describe them as likely, unlikely, certain, or impossible.",
    explanation: "Students move from describing chance to actually conducting experiments. They learn to list all possible outcomes (the sample space) and compare what they expect to what actually happens.",
    successLooksLike: ["Can list all possible outcomes of a simple experiment", "Can conduct and record chance experiments", "Can compare expected and actual results", "Can describe outcomes using probability language"],
    activities: [
      { id: "math-3-10-a1", title: "Coin Flip Experiment", type: "investigate", instruction: "Flip a coin 40 times. Record heads/tails with tally marks. How many of each? Was it close to 20/20? Why or why not? What are the only possible outcomes?", expectedOutcome: "Recorded results with observation that it should be roughly equal but might not be exact." },
      { id: "math-3-10-a2", title: "Spinner Design", type: "create", instruction: "Design 3 spinners: one where red is 'certain', one where red and blue are 'equally likely', and one where red is 'unlikely'. Draw each spinner and label the probabilities.", expectedOutcome: "Three spinners with correct designs matching the probability descriptions." },
      { id: "math-3-10-a3", title: "Lucky Dip", type: "solve", instruction: "A bag has 3 red, 5 blue, and 2 green marbles. List all possible outcomes of drawing one marble. Which colour are you most/least likely to draw? If you draw 10 times (putting each back), predict how many of each colour you'd get.", expectedOutcome: "Outcomes listed, blue most likely, green least likely, reasonable predictions." }
    ]
  }
];

// ─── YEAR 4 MATHEMATICS ─────────────────────────────────────────────────────

const mathYear4: Standard[] = [
  {
    id: "math-4-1", code: "AC9M4N01", yearLevel: "Year 4", subject: "Mathematics", strand: "Number",
    title: "Recognise and extend number sequences involving multiples, and represent numbers to tens of thousands",
    description: "Students work with numbers to tens of thousands, identify factors and multiples, and extend number patterns.",
    explanation: "Students understand place value to ten thousands and work with multiples (numbers in a times table) and factors (numbers that divide evenly).",
    successLooksLike: ["Can read/write numbers to tens of thousands", "Can identify multiples and factors", "Can extend number patterns", "Can round numbers to nearest 1000"],
    activities: [
      { id: "math-4-1-a1", title: "Factor Rainbows", type: "draw", instruction: "Find all factor pairs for: 12, 24, 36, 48. Draw a 'factor rainbow' for each (arcs connecting factor pairs). Which number has the most factors?", expectedOutcome: "Correct factor pairs with rainbow diagrams." },
      { id: "math-4-1-a2", title: "Multiple Patterns", type: "solve", instruction: "List the first 12 multiples of 3, 4, 6, and 8. Circle any common multiples of 3 and 4. What is the lowest common multiple of 3 and 4? Of 6 and 8?", expectedOutcome: "Correct multiples with LCMs identified: 12 and 24." },
      { id: "math-4-1-a3", title: "Place Value Mastery", type: "paper-practice", instruction: "Write in expanded form: 45,678 and 30,205. Round each to nearest 100 and 1000. Write the value of the 5 in each number.", expectedOutcome: "Correct expanded forms, rounding, and place identification." }
    ]
  },
  {
    id: "math-4-2", code: "AC9M4N02", yearLevel: "Year 4", subject: "Mathematics", strand: "Number",
    title: "Recall multiplication facts up to 10 × 10 and related division facts",
    description: "Students develop fluency with all multiplication tables to 10×10 and use them to solve division.",
    explanation: "By Year 4, students should have automatic recall of all times tables. They use known facts to derive unknown facts and solve division problems.",
    successLooksLike: ["Can recall all times tables to 10×10", "Can use multiplication facts for division", "Can identify patterns in times tables", "Can solve multi-step problems using known facts"],
    activities: [
      { id: "math-4-2-a1", title: "Times Table Grid", type: "paper-practice", instruction: "Complete a 10×10 multiplication grid. Colour the square numbers. Colour the prime numbers on the outside. What patterns do you notice in the diagonal?", expectedOutcome: "Complete grid with patterns identified." },
      { id: "math-4-2-a2", title: "Division Drills", type: "solve", instruction: "Solve 20 division facts in 2 minutes:\n56÷8 72÷9 42÷6 35÷7 63÷7 48÷6 81÷9 54÷6 36÷4 28÷7\n45÷9 32÷8 24÷3 40÷5 64÷8 27÷3 49÷7 30÷6 56÷7 90÷10", expectedOutcome: "All 20 correct within time limit." },
      { id: "math-4-2-a3", title: "Derived Facts", type: "explain", instruction: "If you know 6×7=42, what other facts can you work out? Write at least 8 related facts (including division, doubles, halves, and adjustments like 6×8).", expectedOutcome: "At least 8 derived facts with explanations." }
    ]
  },
  {
    id: "math-4-3", code: "AC9M4N03", yearLevel: "Year 4", subject: "Mathematics", strand: "Number",
    title: "Develop efficient mental and written strategies for multiplication and division",
    description: "Students multiply and divide two- and three-digit numbers by one-digit numbers using written and mental strategies.",
    explanation: "Students learn the formal algorithms for multiplication and short division while also developing mental strategies for efficiency.",
    successLooksLike: ["Can multiply two/three-digit numbers by one digit", "Can divide with remainders", "Can use the formal algorithm", "Can estimate answers before calculating"],
    activities: [
      { id: "math-4-3-a1", title: "Multiplication Algorithm", type: "solve", instruction: "Solve using the vertical algorithm:\n234 × 6 =\n187 × 4 =\n309 × 8 =\n562 × 7 =\nEstimate first, then calculate. Check: is your answer close to your estimate?", expectedOutcome: "Correct answers: 1404, 748, 2472, 3934 with estimates." },
      { id: "math-4-3-a2", title: "Short Division", type: "paper-practice", instruction: "Solve using short division:\n96 ÷ 4 =\n135 ÷ 5 =\n256 ÷ 8 =\n175 ÷ 7 =\n203 ÷ 3 = (this one has a remainder!)", expectedOutcome: "Correct answers: 24, 27, 32, 25, 67 r2." },
      { id: "math-4-3-a3", title: "Multi-Step Problems", type: "write", instruction: "Solve: A school has 6 classes with 28 students each. (a) How many students total? (b) They need 3 exercise books each. How many books? (c) Books come in packs of 8. How many packs do they need?", expectedOutcome: "Correct: 168 students, 504 books, 63 packs." }
    ]
  },
  {
    id: "math-4-4", code: "AC9M4N04", yearLevel: "Year 4", subject: "Mathematics", strand: "Number",
    title: "Count by multiples using fractions and decimals, locate on number lines",
    description: "Students count by quarters, halves, thirds, and tenths, represent fractions and decimals on number lines, and understand equivalence.",
    explanation: "Students connect fractions to decimals (½ = 0.5, ¼ = 0.25) and place them on number lines. They learn equivalent fractions (½ = 2/4 = 4/8).",
    successLooksLike: ["Can locate fractions and decimals on a number line", "Can identify equivalent fractions", "Can convert between simple fractions and decimals", "Can compare and order fractions"],
    activities: [
      { id: "math-4-4-a1", title: "Fraction-Decimal Number Line", type: "draw", instruction: "Draw a number line from 0 to 2. Mark: ½, 1, 1½, 2, ¼, ¾, 1¼, 1¾. Below each fraction, write the decimal. Above, write an equivalent fraction.", expectedOutcome: "Correct placement with decimal and equivalent fraction conversions." },
      { id: "math-4-4-a2", title: "Equivalent Fractions", type: "solve", instruction: "Find 3 equivalent fractions for each: ½, ⅓, ¼, ⅕. Use diagrams to prove one set is equivalent. Which is bigger: ⅔ or ¾? Draw to prove it.", expectedOutcome: "Correct equivalents with visual proof." },
      { id: "math-4-4-a3", title: "Fraction Ordering", type: "paper-practice", instruction: "Order from smallest to largest: ¾, ⅓, ½, ⅞, ¼, ⅔. Convert each to a common denominator first. Then write each as a decimal.", expectedOutcome: "Correct ordering with common denominators and decimal conversions." }
    ]
  },
  {
    id: "math-4-5", code: "AC9M4M01", yearLevel: "Year 4", subject: "Mathematics", strand: "Measurement",
    title: "Use scaled instruments to measure temperature, length, mass, and capacity",
    description: "Students read scales accurately on various instruments including thermometers, rulers, kitchen scales, and measuring jugs.",
    explanation: "Students learn to read scales that don't always go up by ones. They interpret unmarked graduations and measure to appropriate precision.",
    successLooksLike: ["Can read a range of measurement scales", "Can identify unmarked graduations on a scale", "Can measure temperature in °C", "Can select appropriate instruments and units"],
    activities: [
      { id: "math-4-5-a1", title: "Scale Reading", type: "solve", instruction: "Draw 4 different scales (thermometer going from 0-50°C, a ruler with mm markings, a kitchen scale 0-5kg, a measuring jug 0-1L). Mark a reading on each and challenge a partner to read your scale.", expectedOutcome: "Accurate scale drawings with correct marked values." },
      { id: "math-4-5-a2", title: "Kitchen Maths", type: "investigate", instruction: "Find 5 items in your kitchen. Estimate their mass in grams or kg, then check the label. How close were your estimates? Record in a table.", expectedOutcome: "Table with estimates and actual masses showing estimation skills." },
      { id: "math-4-5-a3", title: "Temperature Log", type: "paper-practice", instruction: "Imagine a thermometer reading. Record temperatures for: a hot summer day, a freezing morning, body temperature, room temperature, boiling water. Order from coldest to hottest.", expectedOutcome: "Reasonable temperatures in correct order." }
    ]
  },
  {
    id: "math-4-6", code: "AC9M4M02", yearLevel: "Year 4", subject: "Mathematics", strand: "Measurement",
    title: "Calculate perimeter and area of rectangles",
    description: "Students use formulas to calculate perimeter (P = 2l + 2w) and area (A = l × w) of rectangles.",
    explanation: "Building on Year 3, students now use formulas instead of counting squares. They understand why length × width gives the area of a rectangle.",
    successLooksLike: ["Can calculate perimeter using a formula", "Can calculate area using length × width", "Can find a missing dimension given perimeter or area", "Can solve real-world problems involving area and perimeter"],
    activities: [
      { id: "math-4-6-a1", title: "Formula Practice", type: "solve", instruction: "Calculate the perimeter AND area of rectangles with these dimensions: 8cm × 5cm, 12m × 3m, 15mm × 9mm, 20cm × 20cm. Show your formula working.", expectedOutcome: "Correct P and A for each: P=26cm A=40cm², P=30m A=36m², P=48mm A=135mm², P=80cm A=400cm²." },
      { id: "math-4-6-a2", title: "Missing Dimensions", type: "solve", instruction: "Find the missing dimension: (a) A rectangle has area 48cm² and length 8cm. Width? (b) Perimeter is 30m and length is 9m. Width? (c) A square has perimeter 36cm. Side length? Area?", expectedOutcome: "Correct: 6cm, 6m, 9cm with area 81cm²." },
      { id: "math-4-6-a3", title: "Room Planner", type: "create", instruction: "Design a bedroom on grid paper. It must have area between 20-30 square units. Draw furniture inside (bed, desk, wardrobe). Calculate the area of each piece of furniture and the remaining floor space.", expectedOutcome: "Room design with area calculations." }
    ]
  },
  {
    id: "math-4-7", code: "AC9M4S01", yearLevel: "Year 4", subject: "Mathematics", strand: "Space",
    title: "Create and interpret maps and grid references",
    description: "Students use grid references, compass directions, and scales to create and interpret simple maps.",
    explanation: "Students learn to use grid coordinates (A3, B5) and compass directions (N, S, E, W, NE, NW, SE, SW) to describe locations and navigate maps.",
    successLooksLike: ["Can use grid references to locate positions", "Can give and follow directions using compass points", "Can create simple maps with a key", "Can interpret simple scale on maps"],
    activities: [
      { id: "math-4-7-a1", title: "Grid Map", type: "create", instruction: "Draw a 6×6 grid map of a town. Place: school at B3, park at D5, shop at A1, library at E4, hospital at C6. Write directions from school to each place using grid references and compass directions.", expectedOutcome: "Map with locations plotted and correct directional instructions." },
      { id: "math-4-7-a2", title: "Treasure Hunt", type: "write", instruction: "Create a treasure map with a 5×5 grid. Hide the treasure at a grid reference. Write 5 clues using compass directions and grid references to guide someone to the treasure.", expectedOutcome: "A complete treasure hunt with grid-based clues." },
      { id: "math-4-7-a3", title: "Map Reading", type: "solve", instruction: "On your grid map, answer: What is at C4? How would you get from A1 to E5 using only N, S, E, W moves? How many grid squares is the shortest path?", expectedOutcome: "Correct grid reading and shortest path calculated." }
    ]
  },
  {
    id: "math-4-8", code: "AC9M4S02", yearLevel: "Year 4", subject: "Mathematics", strand: "Space",
    title: "Recognise line and rotational symmetry and create symmetrical patterns",
    description: "Students identify and draw lines of symmetry, recognise rotational symmetry, and create symmetrical designs.",
    explanation: "Students deepen their understanding of symmetry. They explore shapes with multiple lines of symmetry and learn about rotational symmetry (when a shape looks the same after partial rotation).",
    successLooksLike: ["Can find all lines of symmetry in a shape", "Can create symmetrical designs", "Can identify rotational symmetry", "Can complete a symmetrical pattern given half"],
    activities: [
      { id: "math-4-8-a1", title: "Symmetry Count", type: "investigate", instruction: "How many lines of symmetry? Draw them: equilateral triangle, square, rectangle, regular pentagon, regular hexagon, circle. Create a table recording each.", expectedOutcome: "Correct: 3, 4, 2, 5, 6, infinite." },
      { id: "math-4-8-a2", title: "Symmetrical Art", type: "create", instruction: "On grid paper, draw a design on one side of a vertical line. Then complete the mirror image on the other side. Make your design at least 8 squares wide and use at least 3 colours.", expectedOutcome: "A symmetrical design accurately reflected across the line." },
      { id: "math-4-8-a3", title: "Rotational Symmetry", type: "draw", instruction: "Draw a shape with rotational symmetry of order 2 (looks the same after half a turn), order 3 (after ⅓ turn), and order 4 (after ¼ turn). Use a different colour for each rotation.", expectedOutcome: "Shapes with correct rotational symmetry orders." }
    ]
  },
  {
    id: "math-4-9", code: "AC9M4SP01", yearLevel: "Year 4", subject: "Mathematics", strand: "Statistics",
    title: "Interpret and compare data displays including dot plots and column graphs",
    description: "Students create and interpret column graphs and dot plots, and compare data sets.",
    explanation: "Students work with more sophisticated graphs. Dot plots show individual data points, column graphs compare categories. Students learn to choose the best display for their data.",
    successLooksLike: ["Can create column graphs and dot plots", "Can interpret data from various graph types", "Can compare two data sets", "Can draw conclusions from data"],
    activities: [
      { id: "math-4-9-a1", title: "Column Graph", type: "draw", instruction: "Create a column graph: 'Hours of sport per week' — Swimming 6, Soccer 10, Basketball 8, Tennis 4, Cricket 7. Include title, axis labels, scale. Write 4 comparison statements.", expectedOutcome: "Accurate graph with comparison statements." },
      { id: "math-4-9-a2", title: "Dot Plot", type: "investigate", instruction: "Ask 20 people how many siblings they have. Create a dot plot. What's the most common number? What's the range? Write a paragraph summarising your findings.", expectedOutcome: "Dot plot with mode, range, and written summary." },
      { id: "math-4-9-a3", title: "Which Graph?", type: "explain", instruction: "For each data set, decide if a bar graph, picture graph, or dot plot would be best and explain why: (a) favourite ice cream flavours (b) number of books read last month (c) heights of students in class.", expectedOutcome: "Appropriate graph choices with reasoning." }
    ]
  },
  {
    id: "math-4-10", code: "AC9M4P01", yearLevel: "Year 4", subject: "Mathematics", strand: "Probability",
    title: "Describe possible everyday events and order their chances of occurring",
    description: "Students use fractions to describe probabilities and order events from impossible to certain.",
    explanation: "Students begin connecting probability to fractions. If a bag has 3 red and 7 blue marbles, the chance of drawing red is 3/10.",
    successLooksLike: ["Can describe probability using fractions", "Can order events by likelihood", "Can calculate simple probabilities", "Can design fair and unfair games"],
    activities: [
      { id: "math-4-10-a1", title: "Probability Fractions", type: "solve", instruction: "A bag has 4 red, 3 blue, 2 green, 1 yellow marble. What's the probability of drawing: red? blue? green? yellow? not red? Write each as a fraction.", expectedOutcome: "Correct: 4/10, 3/10, 2/10, 1/10, 6/10." },
      { id: "math-4-10-a2", title: "Fair or Unfair?", type: "investigate", instruction: "Design a spinner game for two players. Player A scores if the spinner lands on red. Player B scores on blue. Make one fair spinner and one unfair spinner. Test each 20 times.", expectedOutcome: "Fair spinner: equal sections. Unfair: unequal. Results match expectations." },
      { id: "math-4-10-a3", title: "Probability Scale", type: "draw", instruction: "Draw a probability scale from 0 (impossible) to 1 (certain). Place these events: rolling even on a dice (½), picking a vowel from A,E,I,O,U (5/5=1), rolling 7 on a dice (0), sunny day in summer.", expectedOutcome: "Events placed correctly on 0–1 scale." }
    ]
  }
];

// ─── YEARS 5-10 continue with the same comprehensive coverage ───────────────

const mathYear5: Standard[] = [
  { id: "math-5-1", code: "AC9M5N01", yearLevel: "Year 5", subject: "Mathematics", strand: "Number", title: "Interpret, compare and order numbers with up to 2 decimal places", description: "Students work with decimals to hundredths, compare and order them, and connect to fractions and percentages.", explanation: "Students understand that 0.45 means 4 tenths and 5 hundredths. They compare decimals, connect them to fractions, and place them on number lines.", successLooksLike: ["Can read and write decimals to hundredths", "Can compare and order decimals", "Can convert between simple fractions, decimals and percentages", "Can round decimals to nearest whole number or tenth"], activities: [
    { id: "math-5-1-a1", title: "Decimal Place Value", type: "paper-practice", instruction: "Write the value of the 5 in each: 3.52, 0.05, 5.41, 15.67, 0.50. Then order from smallest to largest: 0.8, 0.08, 0.88, 0.18, 0.81.", expectedOutcome: "Correct place values and ordering." },
    { id: "math-5-1-a2", title: "Fraction-Decimal Conversion", type: "solve", instruction: "Convert to decimals: ½, ¼, ¾, ⅕, ³⁄₁₀, ⁷⁄₁₀₀. Convert to fractions: 0.6, 0.25, 0.75, 0.3, 0.125.", expectedOutcome: "All conversions correct." },
    { id: "math-5-1-a3", title: "Decimal Number Line", type: "draw", instruction: "Draw a number line from 0 to 1, marked in tenths. Plot: 0.3, 0.75, 0.15, 0.9, 0.45. Mark the halfway point between 0.2 and 0.8.", expectedOutcome: "Correct placement with halfway at 0.5." }
  ] },
  { id: "math-5-2", code: "AC9M5N02", yearLevel: "Year 5", subject: "Mathematics", strand: "Number", title: "Express natural numbers as products of factors, identify multiples and powers", description: "Students find factors, prime factorisation, identify prime and composite numbers, and work with square numbers.", explanation: "Students learn that every number can be broken down into prime factors. They identify prime numbers (only divisible by 1 and themselves) and composite numbers.", successLooksLike: ["Can find all factors of a number", "Can identify prime and composite numbers", "Can express numbers as products of prime factors", "Knows square numbers to 144"], activities: [
    { id: "math-5-2-a1", title: "Prime or Composite?", type: "paper-practice", instruction: "Classify each as prime or composite: 2, 7, 12, 15, 19, 21, 23, 25, 29, 31, 33, 37, 39, 41. Find all factors of the composite numbers.", expectedOutcome: "Correct classification and factor lists." },
    { id: "math-5-2-a2", title: "Factor Trees", type: "draw", instruction: "Draw factor trees for: 24, 36, 60, 72, 100. Write the prime factorisation of each (e.g. 24 = 2×2×2×3).", expectedOutcome: "Correct factor trees and prime factorisations." },
    { id: "math-5-2-a3", title: "Square Numbers", type: "solve", instruction: "List all square numbers from 1 to 144. Draw a square array for 3 of them. What pattern do you notice when you find the difference between consecutive square numbers?", expectedOutcome: "Square numbers listed, arrays drawn, pattern observed (differences are consecutive odd numbers)." }
  ] },
  { id: "math-5-3", code: "AC9M5N03", yearLevel: "Year 5", subject: "Mathematics", strand: "Number", title: "Solve problems involving addition and subtraction of fractions with the same or related denominators", description: "Students add and subtract fractions with same denominators and related denominators (e.g. halves and quarters).", explanation: "Students learn that to add fractions, they need common denominators. They can add ½ + ¼ by converting to ²⁄₄ + ¼ = ¾.", successLooksLike: ["Can add fractions with same denominators", "Can find common denominators for related fractions", "Can subtract fractions", "Can solve word problems with fractions"], activities: [
    { id: "math-5-3-a1", title: "Same Denominator", type: "solve", instruction: "Solve: ²⁄₅ + ¹⁄₅ = ? ⁵⁄₈ - ³⁄₈ = ? ⁷⁄₁₀ - ⁴⁄₁₀ = ? ³⁄₇ + ²⁄₇ = ? Simplify where possible.", expectedOutcome: "Correct: ³⁄₅, ²⁄₈ = ¼, ³⁄₁₀, ⁵⁄₇." },
    { id: "math-5-3-a2", title: "Related Denominators", type: "paper-practice", instruction: "Solve by finding common denominators: ½ + ¼ = ? ⅓ + ⅙ = ? ¾ - ½ = ? ⅔ + ⅙ = ? Draw diagrams to prove each answer.", expectedOutcome: "Correct answers with visual proof." },
    { id: "math-5-3-a3", title: "Fraction Word Problems", type: "write", instruction: "Write and solve 3 word problems using fraction addition/subtraction. Example: 'I ate ¼ of a pizza. My brother ate ²⁄₄. What fraction did we eat altogether?'", expectedOutcome: "Three original problems with correct solutions." }
  ] },
  { id: "math-5-4", code: "AC9M5N04", yearLevel: "Year 5", subject: "Mathematics", strand: "Number", title: "Use efficient strategies to multiply and divide by powers of 10", description: "Students multiply and divide whole numbers and decimals by 10, 100, 1000 using place value understanding.", explanation: "When you multiply by 10, each digit moves one place to the left. When you divide by 10, digits move right. This extends to 100 and 1000.", successLooksLike: ["Can multiply by 10, 100, 1000", "Can divide by 10, 100, 1000", "Understands the pattern of digit movement", "Can apply to decimals"], activities: [
    { id: "math-5-4-a1", title: "Powers of 10", type: "solve", instruction: "Calculate: 3.45 × 10, 3.45 × 100, 3.45 × 1000, 780 ÷ 10, 780 ÷ 100, 5600 ÷ 1000. Describe the pattern you see.", expectedOutcome: "Correct answers with pattern described." },
    { id: "math-5-4-a2", title: "Place Value Slide", type: "draw", instruction: "Draw a place value chart (Th, H, T, O, ., t, h). Show how 2.5 changes when ×10, ×100, ×1000 by drawing arrows showing digit movement.", expectedOutcome: "Correct chart showing place value movement." },
    { id: "math-5-4-a3", title: "Real World Powers", type: "write", instruction: "Solve: (a) A book costs $12.50. What do 10 books cost? 100 books? (b) 4500 marbles shared equally among 100 children. How many each? (c) A paperclip weighs 1.2g. What do 1000 weigh?", expectedOutcome: "Correct: $125, $1250, 45, 1200g = 1.2kg." }
  ] },
  { id: "math-5-5", code: "AC9M5N05", yearLevel: "Year 5", subject: "Mathematics", strand: "Number", title: "Use written strategies to multiply and divide multi-digit numbers", description: "Students use the formal written algorithm for multiplying multi-digit numbers and dividing by one-digit divisors.", explanation: "Students master long multiplication (e.g. 234 × 56) and formal short division with remainders expressed as fractions or decimals.", successLooksLike: ["Can multiply multi-digit numbers", "Can divide with remainders", "Can express remainders as fractions", "Can estimate to check reasonableness"], activities: [
    { id: "math-5-5-a1", title: "Long Multiplication", type: "solve", instruction: "Solve using the algorithm:\n45 × 23 =\n167 × 34 =\n289 × 56 =\nEstimate each first to check your answer is reasonable.", expectedOutcome: "Correct: 1035, 5678, 16184 with estimates." },
    { id: "math-5-5-a2", title: "Division with Remainders", type: "paper-practice", instruction: "Solve and express remainders as fractions:\n47 ÷ 6 =\n125 ÷ 8 =\n200 ÷ 7 =\n99 ÷ 4 =", expectedOutcome: "Correct: 7⁵⁄₆, 15⅝, 28⁴⁄₇, 24¾." },
    { id: "math-5-5-a3", title: "Problem Solving", type: "write", instruction: "A school is ordering 1,248 pencils in boxes of 24. How many boxes? Each box costs $3.50. Total cost? If they have a $50 budget per class and 8 classes, can they afford it?", expectedOutcome: "52 boxes, $182 total, $400 budget so yes." }
  ] },
  { id: "math-5-6", code: "AC9M5M01", yearLevel: "Year 5", subject: "Mathematics", strand: "Measurement", title: "Choose appropriate metric units and convert between them", description: "Students select and convert between mm/cm/m/km, g/kg, mL/L and solve problems involving measurement.", explanation: "Students fluently convert between metric units using their understanding of place value and powers of 10.", successLooksLike: ["Can convert between metric units", "Can choose appropriate units for different contexts", "Can solve multi-step measurement problems", "Understands the metric prefixes"], activities: [
    { id: "math-5-6-a1", title: "Conversion Challenge", type: "solve", instruction: "Convert: 3.5km to m, 2750m to km, 4.2kg to g, 875g to kg, 6.5L to mL, 3250mL to L. Show a method that works every time.", expectedOutcome: "Correct conversions with systematic method shown." },
    { id: "math-5-6-a2", title: "Best Unit", type: "write", instruction: "What unit would you use to measure: distance from Sydney to Melbourne, weight of a grape, capacity of a swimming pool, height of a desk, length of an ant? Explain each choice.", expectedOutcome: "Appropriate units with reasoning." },
    { id: "math-5-6-a3", title: "Measurement Problems", type: "solve", instruction: "A recipe needs 750mL of milk. You have 2L. How many batches can you make? How much milk is left over? Express the leftover as mL and as a fraction of a litre.", expectedOutcome: "2 batches, 500mL = 0.5L = ½L left over." }
  ] },
  { id: "math-5-7", code: "AC9M5M02", yearLevel: "Year 5", subject: "Mathematics", strand: "Measurement", title: "Calculate the area of rectangles and estimate areas of irregular shapes", description: "Students use formulas for rectangle area and develop strategies for estimating areas of irregular shapes.", explanation: "Students apply A = l × w confidently and learn to estimate irregular areas by counting whole and partial squares on grid paper.", successLooksLike: ["Can calculate rectangle areas using formula", "Can estimate areas of irregular shapes using grids", "Can compare areas of different shapes", "Can solve practical area problems"], activities: [
    { id: "math-5-7-a1", title: "Composite Areas", type: "solve", instruction: "Calculate the area of L-shapes by splitting into rectangles: An L-shape with outer dimensions 10cm × 8cm and a 4cm × 3cm piece cut from one corner.", expectedOutcome: "Area = 80 - 12 = 68cm²." },
    { id: "math-5-7-a2", title: "Irregular Area Estimation", type: "investigate", instruction: "Draw your hand on grid paper (1cm squares). Estimate its area by counting full squares and half squares. Try it twice — do you get the same answer? Average your results.", expectedOutcome: "Reasonable hand area estimate using square counting method." },
    { id: "math-5-7-a3", title: "Area Design", type: "create", instruction: "Design a house floor plan on grid paper. Include at least 4 rooms. Calculate the area of each room and the total floor area. The house must have a total area between 100 and 150 square units.", expectedOutcome: "Floor plan with correct individual and total areas." }
  ] },
  { id: "math-5-8", code: "AC9M5S01", yearLevel: "Year 5", subject: "Mathematics", strand: "Space", title: "Connect objects to their nets and make accurate constructions", description: "Students identify nets of 3D objects and construct prisms and pyramids from nets.", explanation: "A net is a flat pattern that folds up into a 3D shape. Students learn which flat arrangements fold into cubes, prisms, and pyramids.", successLooksLike: ["Can identify which nets fold into specific 3D shapes", "Can draw nets for prisms and pyramids", "Can construct 3D objects from nets", "Can identify non-valid nets"], activities: [
    { id: "math-5-8-a1", title: "Cube Nets", type: "investigate", instruction: "There are 11 different nets that fold into a cube. How many can you find? Draw each one on grid paper. Test by cutting and folding. How do you know you haven't made duplicates?", expectedOutcome: "Multiple cube nets found and tested." },
    { id: "math-5-8-a2", title: "Net Drawing", type: "draw", instruction: "Draw accurate nets for: a rectangular prism (cereal box shape), a triangular prism (Toblerone shape), a square pyramid. Label the dimensions.", expectedOutcome: "Correct nets with dimensions that would fold into the shapes." },
    { id: "math-5-8-a3", title: "Net Detective", type: "solve", instruction: "Which of these would fold into a cube? Draw 5 arrangements of 6 squares — 3 that work and 2 that don't. Explain why the non-working ones fail.", expectedOutcome: "Correct identification with explanations." }
  ] },
  { id: "math-5-9", code: "AC9M5S02", yearLevel: "Year 5", subject: "Mathematics", strand: "Space", title: "Describe transformations of two-dimensional shapes — translations, reflections and rotations", description: "Students describe and perform translations (slides), reflections (flips), and rotations (turns) of 2D shapes.", explanation: "Transformations change the position or orientation of a shape without changing its size. Translation = slide, reflection = flip, rotation = turn.", successLooksLike: ["Can identify and describe translations, reflections, rotations", "Can perform transformations on grid paper", "Can describe the transformation that maps one shape onto another", "Understands that transformations preserve shape and size"], activities: [
    { id: "math-5-9-a1", title: "Transformation Grid", type: "draw", instruction: "On grid paper, draw a triangle. Then: (a) translate it 5 units right and 3 units down (b) reflect it in a vertical line (c) rotate it 90° clockwise around one vertex. Label each transformation.", expectedOutcome: "Three correct transformations with labels." },
    { id: "math-5-9-a2", title: "What Changed?", type: "solve", instruction: "For each pair of shapes, describe the transformation: (draw pairs showing a translation, reflection, and rotation). Give the direction and distance of translations, the mirror line of reflections, and the centre and angle of rotations.", expectedOutcome: "Correct identification and description of each transformation." },
    { id: "math-5-9-a3", title: "Tessellation Design", type: "create", instruction: "Create a tessellation pattern using translations only. Then try one using rotations. Use coloured shapes to make it visually appealing.", expectedOutcome: "Two tessellation patterns using different transformations." }
  ] },
  { id: "math-5-10", code: "AC9M5SP01", yearLevel: "Year 5", subject: "Mathematics", strand: "Statistics", title: "Acquire, validate and represent data to interpret and generalise", description: "Students plan data investigations, collect and validate data, and represent it using tables and graphs including line graphs.", explanation: "Students learn to plan investigations, choose appropriate data collection methods, and select the best type of graph for their data.", successLooksLike: ["Can plan and conduct data investigations", "Can identify and handle invalid data", "Can create appropriate data displays", "Can interpret graphs and draw conclusions"], activities: [
    { id: "math-5-10-a1", title: "Data Investigation", type: "research", instruction: "Investigate: 'Do Year 5 students prefer screen time or outdoor time?' Plan your investigation (question, method, sample). Collect data from at least 20 people. Display results and write a conclusion.", expectedOutcome: "Complete investigation with planning, data, display, and conclusion." },
    { id: "math-5-10-a2", title: "Line Graph", type: "draw", instruction: "Create a line graph showing temperature over a week: Mon 22°, Tue 25°, Wed 24°, Thu 19°, Fri 21°, Sat 26°, Sun 28°. Include title and axis labels. Describe the trend.", expectedOutcome: "Accurate line graph with trend description." },
    { id: "math-5-10-a3", title: "Data Validation", type: "explain", instruction: "A student surveys 20 people about how many hours they sleep. They get these results: 8, 7, 9, 100, 8, 6, 7, 8, 9, 7, 8, -2, 8, 7, 9, 8, 7, 8, 9, 8. What's wrong? How should they handle the invalid data?", expectedOutcome: "100 and -2 identified as invalid. Discussion of removing or checking with respondents." }
  ] },
  { id: "math-5-11", code: "AC9M5P01", yearLevel: "Year 5", subject: "Mathematics", strand: "Probability", title: "List outcomes of chance experiments with equally likely outcomes and assign probabilities", description: "Students list all possible outcomes of experiments and assign probabilities as fractions between 0 and 1.", explanation: "Students learn to express probability as a fraction: P(event) = number of favourable outcomes ÷ total outcomes. They compare theoretical and experimental probability.", successLooksLike: ["Can list sample spaces for simple experiments", "Can assign probabilities as fractions", "Can compare theoretical and experimental probabilities", "Understands equally likely outcomes"], activities: [
    { id: "math-5-11-a1", title: "Two-Coin Experiment", type: "investigate", instruction: "Flip two coins 40 times. List all possible outcomes (HH, HT, TH, TT). Record your results. What fraction of the time did you get two heads? Compare to the theoretical probability (¼).", expectedOutcome: "Results recorded with comparison to theoretical ¼." },
    { id: "math-5-11-a2", title: "Dice Probabilities", type: "solve", instruction: "For a standard six-sided dice, find the probability of: rolling a 6, rolling an even number, rolling less than 3, rolling a 7, rolling 1 or 2 or 3. Write each as a fraction and simplify.", expectedOutcome: "Correct: ⅙, ½, ⅓, 0, ½." },
    { id: "math-5-11-a3", title: "Design a Game", type: "create", instruction: "Design a dice game for two players that is perfectly fair. Explain why each player has an equal chance of winning. Then design an unfair game — what makes it unfair?", expectedOutcome: "Fair game with probability justification, and unfair game with explanation." }
  ] }
];

const mathYear6: Standard[] = [
  { id: "math-6-1", code: "AC9M6N01", yearLevel: "Year 6", subject: "Mathematics", strand: "Number", title: "Apply knowledge of place value to integers and decimals", description: "Students work with large whole numbers and decimals, understanding place value from millions to thousandths.", explanation: "Students extend place value in both directions — to millions and to thousandths. They order, compare, and round numbers in various contexts.", successLooksLike: ["Can read/write numbers to millions", "Can work with decimals to thousandths", "Can compare and order integers and decimals", "Can round to specified decimal places"], activities: [
    { id: "math-6-1-a1", title: "Place Value Extension", type: "paper-practice", instruction: "Write in words: 3,456,789. Write the value of each digit. Round it to the nearest: thousand, ten thousand, hundred thousand, million.", expectedOutcome: "Correct word form, digit values, and rounding." },
    { id: "math-6-1-a2", title: "Decimal Ordering", type: "solve", instruction: "Order from smallest to largest: 0.305, 0.35, 0.053, 0.503, 0.53, 0.035. Then round each to the nearest tenth.", expectedOutcome: "Correct ordering and rounding." },
    { id: "math-6-1-a3", title: "Real World Numbers", type: "research", instruction: "Find 5 real-world examples of very large numbers and 5 of very small decimals. Record each with its context and write it in both standard and expanded form.", expectedOutcome: "10 real-world examples with correct representations." }
  ] },
  { id: "math-6-2", code: "AC9M6N02", yearLevel: "Year 6", subject: "Mathematics", strand: "Number", title: "Identify and describe the properties of prime, composite, square and triangular numbers", description: "Students explore number properties including primes, composites, squares, triangles, and use divisibility rules.", explanation: "Students deepen their understanding of number relationships and use divisibility tests to classify numbers efficiently.", successLooksLike: ["Can identify prime numbers to 100", "Can apply divisibility rules for 2,3,4,5,6,8,9,10", "Can generate square and triangular number sequences", "Can explain why a number is prime or composite"], activities: [
    { id: "math-6-2-a1", title: "Sieve of Eratosthenes", type: "paper-practice", instruction: "Use the Sieve of Eratosthenes to find all prime numbers to 100. Start with 2 — cross out all multiples of 2 (except 2). Then 3, then 5, then 7. List all remaining primes.", expectedOutcome: "All 25 primes to 100 identified." },
    { id: "math-6-2-a2", title: "Divisibility Rules", type: "solve", instruction: "Test each number against divisibility rules for 2,3,4,5,6,8,9,10: 360, 225, 512, 1001, 4320. Create a table showing which rules each passes.", expectedOutcome: "Correct divisibility table." },
    { id: "math-6-2-a3", title: "Special Number Sequences", type: "draw", instruction: "Draw dot patterns for the first 6 triangular numbers (1, 3, 6, 10, 15, 21) and first 6 square numbers (1, 4, 9, 16, 25, 36). What happens when you add consecutive triangular numbers?", expectedOutcome: "Patterns drawn with discovery that consecutive triangular numbers sum to square numbers." }
  ] },
  { id: "math-6-3", code: "AC9M6N03", yearLevel: "Year 6", subject: "Mathematics", strand: "Number", title: "Add, subtract and multiply decimals and divide decimals by whole numbers", description: "Students perform all four operations with decimals, applying their understanding of place value.", explanation: "Students extend their arithmetic skills to include decimals. They learn to align decimal points for addition/subtraction and handle the decimal point in multiplication and division.", successLooksLike: ["Can add and subtract decimals to hundredths", "Can multiply decimals by whole numbers and decimals", "Can divide decimals by whole numbers", "Can estimate to check reasonableness"], activities: [
    { id: "math-6-3-a1", title: "Decimal Operations", type: "solve", instruction: "Calculate:\n3.47 + 12.8 =\n20.5 - 6.73 =\n4.6 × 7 =\n15.75 ÷ 5 =\n2.4 × 3.5 =\n Show all working.", expectedOutcome: "Correct: 16.27, 13.77, 32.2, 3.15, 8.4." },
    { id: "math-6-3-a2", title: "Money Problems", type: "write", instruction: "You have $50.00. You buy: 3 items at $7.45 each and 2 items at $4.99 each. What's the total cost? How much change? Can you also buy an item for $12.50?", expectedOutcome: "Total: $32.33, Change: $17.67, No (only $5.17 left after buying $12.50)." },
    { id: "math-6-3-a3", title: "Decimal Estimation", type: "paper-practice", instruction: "Estimate each answer first, then calculate exactly: 8.7 × 4.2, 27.6 ÷ 4, 15.8 + 9.45 + 3.2, 100 - 37.85. How close were your estimates?", expectedOutcome: "Reasonable estimates followed by correct calculations." }
  ] },
  { id: "math-6-4", code: "AC9M6N04", yearLevel: "Year 6", subject: "Mathematics", strand: "Number", title: "Apply knowledge of fractions to solve problems involving percentages, ratios and rates", description: "Students connect fractions, decimals and percentages, and solve problems involving ratios and simple rates.", explanation: "Students learn that percentages are fractions out of 100, and ratios compare quantities. They solve practical problems like discounts, proportions, and unit rates.", successLooksLike: ["Can convert between fractions, decimals, and percentages", "Can calculate percentages of quantities", "Can simplify and use ratios", "Can calculate simple rates"], activities: [
    { id: "math-6-4-a1", title: "Conversion Table", type: "paper-practice", instruction: "Complete: ½ = ?% = 0.?, ¼ = ?% = 0.?, ⅕ = ?% = 0.?, ⅓ = ?% ≈ 0.?, ⅛ = ?% = 0.?. Then find: 25% of 80, 10% of 250, 50% of 64, 75% of 120.", expectedOutcome: "Correct conversions and percentage calculations." },
    { id: "math-6-4-a2", title: "Ratio Problems", type: "solve", instruction: "Mix paint in a 2:3 ratio (blue:yellow). If you use 8L of blue, how much yellow? Total paint? A recipe for 4 people needs 300g flour. Adjust for 6 people.", expectedOutcome: "12L yellow, 20L total. 450g flour." },
    { id: "math-6-4-a3", title: "Discount Shopping", type: "write", instruction: "A shop has 20% off everything. Calculate the sale price: shoes $89, shirt $45, hat $32. Then the shop adds 10% tax to sale prices. Calculate final prices.", expectedOutcome: "Discounted: $71.20, $36, $25.60. With tax: $78.32, $39.60, $28.16." }
  ] },
  { id: "math-6-5", code: "AC9M6M01", yearLevel: "Year 6", subject: "Mathematics", strand: "Measurement", title: "Convert between common metric units and solve problems involving measurement", description: "Students fluently convert between all common metric units and solve multi-step measurement problems.", explanation: "Students consolidate their metric knowledge, converting fluently and solving complex problems that combine multiple measurements.", successLooksLike: ["Can convert between all common metric units", "Can solve multi-step measurement problems", "Can calculate with mixed units", "Can choose appropriate precision"], activities: [
    { id: "math-6-5-a1", title: "Metric Mastery", type: "solve", instruction: "Convert: 4.5km = ?m, 3200g = ?kg, 2.75L = ?mL, 85mm = ?cm, 0.5t = ?kg, 4500m = ?km. Then solve: A box weighs 2.3kg. A truck can carry 5 tonnes. How many boxes?", expectedOutcome: "Correct conversions. 2173 boxes (5000 ÷ 2.3)." },
    { id: "math-6-5-a2", title: "Volume and Capacity", type: "investigate", instruction: "Calculate the volume of rectangular prisms: 5cm × 4cm × 3cm, 10cm × 8cm × 6cm. If 1cm³ = 1mL, what is the capacity of each in mL and L?", expectedOutcome: "60cm³ = 60mL, 480cm³ = 480mL = 0.48L." },
    { id: "math-6-5-a3", title: "Measurement Challenge", type: "write", instruction: "A rectangular swimming pool is 25m long, 10m wide, 1.5m deep. Calculate: (a) volume in m³ (b) capacity in litres (1m³ = 1000L) (c) if you fill it at 200L/min, how many hours to fill?", expectedOutcome: "375m³, 375,000L, 31.25 hours." }
  ] },
  { id: "math-6-6", code: "AC9M6M02", yearLevel: "Year 6", subject: "Mathematics", strand: "Measurement", title: "Measure and construct angles using a protractor", description: "Students measure angles in degrees using a protractor and classify angles as acute, right, obtuse, straight, and reflex.", explanation: "Students learn to use a protractor accurately and understand angle classifications. They construct angles and find unknown angles using properties.", successLooksLike: ["Can measure angles with a protractor", "Can classify angles by type", "Can construct angles of given sizes", "Can find unknown angles on a straight line or at a point"], activities: [
    { id: "math-6-6-a1", title: "Angle Measurement", type: "paper-practice", instruction: "Draw 6 different angles. Estimate each first, then measure with a protractor. Classify each as acute, right, obtuse, straight, or reflex. How close were your estimates?", expectedOutcome: "6 angles measured and classified with estimates." },
    { id: "math-6-6-a2", title: "Construct Angles", type: "draw", instruction: "Using a protractor, construct angles of exactly: 45°, 90°, 120°, 60°, 135°, 30°. Label each angle with its measurement and classification.", expectedOutcome: "Six accurately constructed and labelled angles." },
    { id: "math-6-6-a3", title: "Missing Angles", type: "solve", instruction: "Find the missing angle: (a) Two angles on a straight line: one is 65°, find the other. (b) Three angles at a point: 120°, 95°, find the third. (c) Triangle with angles 50° and 70°, find the third.", expectedOutcome: "Correct: 115°, 145°, 60°." }
  ] },
  { id: "math-6-7", code: "AC9M6S01", yearLevel: "Year 6", subject: "Mathematics", strand: "Space", title: "Locate and describe positions using the Cartesian coordinate system", description: "Students plot and read coordinates in all four quadrants of the Cartesian plane.", explanation: "Students learn the x-y coordinate system with positive and negative values, plotting points in all four quadrants.", successLooksLike: ["Can plot points in all four quadrants", "Can read coordinates from a graph", "Can draw shapes by connecting plotted points", "Understands negative coordinates"], activities: [
    { id: "math-6-7-a1", title: "Coordinate Plotting", type: "draw", instruction: "Draw a Cartesian plane from -10 to 10 on both axes. Plot and label: A(3,5) B(-4,2) C(-3,-6) D(5,-3) E(0,7) F(-8,0). Connect A→B→C→D→A. What shape is it?", expectedOutcome: "Correct plotting and shape identification." },
    { id: "math-6-7-a2", title: "Coordinate Shapes", type: "solve", instruction: "A square has corners at (2,2) and (2,6). What are the other two corners? A rectangle has corners at (-3,1) and (4,1) and (4,-2). What's the fourth corner?", expectedOutcome: "Square: (6,2) and (6,6). Rectangle: (-3,-2)." },
    { id: "math-6-7-a3", title: "Coordinate Art", type: "create", instruction: "Create a picture using at least 15 coordinate points. List all points in order. Have someone else plot your points to see if they get the same picture.", expectedOutcome: "A coordinate picture with listed points." }
  ] },
  { id: "math-6-8", code: "AC9M6SP01", yearLevel: "Year 6", subject: "Mathematics", strand: "Statistics", title: "Interpret and compare data sets for both categorical and numerical variables", description: "Students work with mean, median, mode, and range, and use these to compare data sets.", explanation: "Students learn summary statistics: mean (average), median (middle value), mode (most frequent), range (spread). They use these to describe and compare data.", successLooksLike: ["Can calculate mean, median, mode, range", "Can compare data sets using summary statistics", "Can choose the best measure of centre for a data set", "Can identify misleading statistics"], activities: [
    { id: "math-6-8-a1", title: "Summary Statistics", type: "solve", instruction: "Find the mean, median, mode, and range: Data set A: 5, 8, 3, 8, 6, 7, 8, 5. Data set B: 2, 15, 3, 4, 3, 5, 4, 12. Which set has a higher average? Which average best represents each set?", expectedOutcome: "Correct statistics with discussion of which average is most representative." },
    { id: "math-6-8-a2", title: "Data Comparison", type: "investigate", instruction: "Measure how far you can throw a ball with your right hand and left hand (5 throws each). Calculate mean and range for each. Which hand throws further? Which is more consistent?", expectedOutcome: "Data collected with summary statistics and comparison." },
    { id: "math-6-8-a3", title: "Misleading Statistics", type: "explain", instruction: "A company says 'Our average salary is $200,000!' The salaries are: $30k, $35k, $40k, $45k, $50k, $800k. Calculate mean and median. Which is misleading? Why?", expectedOutcome: "Mean $166.7k (misleading due to outlier), median $42.5k (more representative). Discussion of outlier effect." }
  ] },
  { id: "math-6-9", code: "AC9M6P01", yearLevel: "Year 6", subject: "Mathematics", strand: "Probability", title: "Conduct repeated chance experiments and compare observed and expected frequencies", description: "Students conduct experiments, compare results to theoretical probability, and understand that more trials give results closer to expected.", explanation: "Students learn the law of large numbers — the more times you repeat an experiment, the closer results get to theoretical probability.", successLooksLike: ["Can calculate theoretical probabilities", "Can conduct experiments and record results", "Can compare experimental and theoretical probabilities", "Understands that more trials = closer to expected"], activities: [
    { id: "math-6-9-a1", title: "Large Number Experiment", type: "investigate", instruction: "Roll a dice 60 times. Record results. Each number should appear about 10 times. Make a table showing: Number, Expected frequency, Actual frequency, Difference. How close were you?", expectedOutcome: "60 rolls recorded with frequency comparison." },
    { id: "math-6-9-a2", title: "Theoretical vs Experimental", type: "solve", instruction: "A spinner has: 50% red, 25% blue, 25% green. In 40 spins, how many of each colour do you expect? If actual results were Red:23, Blue:8, Green:9, comment on the difference.", expectedOutcome: "Expected: 20, 10, 10. Discussion of why results differ." },
    { id: "math-6-9-a3", title: "Two-Dice Investigation", type: "research", instruction: "List all 36 possible outcomes when rolling two dice. What sums are possible (2-12)? Which sum is most likely? Make a frequency table. Roll two dice 72 times and compare results.", expectedOutcome: "Sample space listed, 7 is most likely (6/36 = ⅙), experimental comparison." }
  ] }
];

const mathYear7: Standard[] = [
  { id: "math-7-1", code: "AC9M7N01", yearLevel: "Year 7", subject: "Mathematics", strand: "Number", title: "Describe the relationship between perfect squares and square roots, and use them to solve problems", description: "Students understand squares and square roots, and use them in calculations and problem solving.", explanation: "Students learn that squaring a number means multiplying it by itself (5² = 25) and square root is the inverse (√25 = 5). They connect this to area calculations.", successLooksLike: ["Knows perfect squares to 144", "Can calculate square roots of perfect squares", "Can estimate square roots of non-perfect squares", "Can apply squares and square roots to problems"], activities: [
    { id: "math-7-1-a1", title: "Square Root Estimation", type: "solve", instruction: "Without a calculator, estimate: √50, √20, √90, √150. Explain your reasoning (e.g. √50 is between √49=7 and √64=8, closer to 7, so about 7.1).", expectedOutcome: "Reasonable estimates with clear reasoning." },
    { id: "math-7-1-a2", title: "Pythagorean Triples", type: "investigate", instruction: "Find all Pythagorean triples where a, b, c ≤ 20 (where a² + b² = c²). How many did you find? Is there a pattern?", expectedOutcome: "Triples found: (3,4,5), (5,12,13), (6,8,10), (8,15,17), (9,12,15) etc." },
    { id: "math-7-1-a3", title: "Square Numbers in Area", type: "write", instruction: "A square garden has area 64m². What is the side length? If you double the side length, what happens to the area? If you triple it? Write a rule.", expectedOutcome: "8m. Doubled → 4× area. Tripled → 9× area. Rule: area scales by square of scale factor." }
  ] },
  { id: "math-7-2", code: "AC9M7N02", yearLevel: "Year 7", subject: "Mathematics", strand: "Number", title: "Solve problems involving addition and subtraction of integers", description: "Students work with positive and negative integers, performing operations and solving problems in context.", explanation: "Students learn that integers include negative numbers. They add and subtract integers using number lines and rules (e.g. subtracting a negative is adding).", successLooksLike: ["Can add and subtract positive and negative integers", "Can order integers on a number line", "Can solve contextual problems with negative numbers", "Understands directed number operations"], activities: [
    { id: "math-7-2-a1", title: "Integer Operations", type: "solve", instruction: "Calculate: -5 + 8 =, 3 - 7 =, -4 + (-6) =, -8 - (-3) =, 12 + (-15) =, -20 - (-20) =, -7 + 7 =, 15 - 23 =. Draw a number line to show three of these.", expectedOutcome: "Correct: 3, -4, -10, -5, -3, 0, 0, -8 with number line demonstrations." },
    { id: "math-7-2-a2", title: "Temperature Problems", type: "write", instruction: "At 6am the temperature was -3°C. By noon it was 12°C. What was the rise? By midnight it dropped 18°C from noon. What was the midnight temperature? What's the difference between the coldest and warmest?", expectedOutcome: "Rise: 15°C, Midnight: -6°C, Difference: 18°C." },
    { id: "math-7-2-a3", title: "Integer Patterns", type: "investigate", instruction: "Complete the pattern and describe the rule: 5, 2, -1, -4, ?, ?, ?. Then create 3 of your own integer sequences with different rules.", expectedOutcome: "-7, -10, -13 (subtract 3). Three original sequences with rules." }
  ] },
  { id: "math-7-3", code: "AC9M7N03", yearLevel: "Year 7", subject: "Mathematics", strand: "Number", title: "Use the four operations with fractions, decimals, percentages and their equivalences", description: "Students perform all operations with fractions and decimals, and solve percentage problems including percentage increase/decrease.", explanation: "Students become fluent with fraction arithmetic (common denominators for +/-, multiply numerators and denominators, flip and multiply for division).", successLooksLike: ["Can add/subtract fractions with unlike denominators", "Can multiply and divide fractions", "Can calculate percentage increase/decrease", "Can convert fluently between fractions, decimals, percentages"], activities: [
    { id: "math-7-3-a1", title: "Fraction Operations", type: "solve", instruction: "Calculate: ⅔ + ¾ =, ⅚ - ⅓ =, ¾ × ⅖ =, ⅝ ÷ ¼ =, 2⅓ + 1¾ =, 3½ × 1⅓ =. Show full working.", expectedOutcome: "Correct answers with working shown." },
    { id: "math-7-3-a2", title: "Percentage Change", type: "paper-practice", instruction: "Calculate: (a) A $85 item with 15% discount (b) A population of 25,000 increases by 8% (c) What's the percentage increase from 60 to 75? (d) A $200 item increases by 10% then decreases by 10%. Is it back to $200?", expectedOutcome: "Correct: $72.25, 27,000, 25%, No — it's $198." },
    { id: "math-7-3-a3", title: "Mixed Problem Solving", type: "write", instruction: "Write and solve problems for: multiplying fractions (recipe), dividing fractions (sharing), percentage discount (shopping), percentage increase (population growth).", expectedOutcome: "Four contextual problems with correct solutions." }
  ] },
  { id: "math-7-4", code: "AC9M7A01", yearLevel: "Year 7", subject: "Mathematics", strand: "Algebra", title: "Create algebraic expressions and evaluate them by substituting values", description: "Students write expressions using pronumerals and evaluate them for given values.", explanation: "Students learn that letters can represent unknown numbers. They write expressions like 3x + 5 and evaluate them by replacing x with a value.", successLooksLike: ["Can write algebraic expressions from word descriptions", "Can evaluate expressions by substitution", "Understands algebraic conventions (2x means 2×x)", "Can simplify simple expressions"], activities: [
    { id: "math-7-4-a1", title: "Writing Expressions", type: "paper-practice", instruction: "Write as algebraic expressions: (a) 5 more than x (b) double n minus 3 (c) y divided by 4 (d) the sum of a and b (e) 3 times x plus twice y (f) the product of p and q", expectedOutcome: "Correct: x+5, 2n-3, y/4, a+b, 3x+2y, pq." },
    { id: "math-7-4-a2", title: "Substitution", type: "solve", instruction: "If a=3, b=5, c=-2, evaluate: (a) 2a+b (b) 3b-4c (c) a²+b (d) ab+c (e) a(b+c) (f) b²-a²", expectedOutcome: "Correct: 11, 23, 14, 13, 9, 16." },
    { id: "math-7-4-a3", title: "Real World Algebra", type: "write", instruction: "A taxi charges $4 flag fall plus $2.50 per km. Write a formula for the cost (C) for a trip of k kilometres. Calculate the cost for 8km, 15km, 20km trips.", expectedOutcome: "C = 4 + 2.5k. Costs: $24, $41.50, $54." }
  ] },
  { id: "math-7-5", code: "AC9M7A02", yearLevel: "Year 7", subject: "Mathematics", strand: "Algebra", title: "Solve linear equations with integer solutions", description: "Students solve one-step and two-step equations using inverse operations and check solutions.", explanation: "Students learn to 'undo' operations to find the value of an unknown. They use inverse operations systematically and verify by substituting back.", successLooksLike: ["Can solve one-step equations", "Can solve two-step equations", "Can check solutions by substitution", "Can write equations from word problems"], activities: [
    { id: "math-7-5-a1", title: "Solve Equations", type: "solve", instruction: "Solve and check: x+7=15, 3m=24, n-9=4, y/5=6, 2x+3=17, 4p-5=19, 3(k+2)=21, 50-2x=36.", expectedOutcome: "Correct: x=8, m=8, n=13, y=30, x=7, p=6, k=5, x=7." },
    { id: "math-7-5-a2", title: "Word Problem Equations", type: "write", instruction: "Write and solve an equation for each: (a) I think of a number, double it and add 5. The answer is 23. (b) Three identical bags weigh 18kg total. (c) A rectangle with width 4cm has perimeter 26cm. Find the length.", expectedOutcome: "2x+5=23→x=9, 3b=18→b=6, 2(4+l)=26→l=9." },
    { id: "math-7-5-a3", title: "Balance Method", type: "draw", instruction: "Draw balance scales to show how you solve: 2x+4=12. Show each step on a new balance until x is alone on one side.", expectedOutcome: "Balance diagrams showing: subtract 4 from both sides, then divide by 2." }
  ] },
  { id: "math-7-6", code: "AC9M7M01", yearLevel: "Year 7", subject: "Mathematics", strand: "Measurement", title: "Solve problems involving area of triangles, parallelograms, and composite shapes", description: "Students calculate areas using formulas for triangles (½bh) and parallelograms (bh), and decompose composite shapes.", explanation: "Students learn that a triangle is half a rectangle, so A = ½ × base × height. A parallelogram has the same area formula as a rectangle: A = base × height.", successLooksLike: ["Can calculate area of triangles", "Can calculate area of parallelograms", "Can decompose composite shapes to find total area", "Can find missing dimensions given area"], activities: [
    { id: "math-7-6-a1", title: "Area Formulas", type: "solve", instruction: "Calculate areas: (a) Triangle: base 12cm, height 8cm (b) Parallelogram: base 15m, height 6m (c) Triangle: base 9.4cm, height 5cm (d) A composite shape made of a rectangle 10×6 with a triangle (base 10, height 4) on top.", expectedOutcome: "Correct: 48cm², 90m², 23.5cm², 80 units²." },
    { id: "math-7-6-a2", title: "Missing Dimensions", type: "paper-practice", instruction: "Find the missing measurement: (a) Triangle with area 30cm² and base 10cm — height? (b) Parallelogram with area 56m² and height 7m — base? (c) Triangle with area 24cm² and height 8cm — base?", expectedOutcome: "Correct: 6cm, 8m, 6cm." },
    { id: "math-7-6-a3", title: "Composite Shape Design", type: "create", instruction: "Design a floor plan using at least 3 different shapes (rectangles, triangles, parallelograms). Calculate the total area. The total must be between 200-300 square units.", expectedOutcome: "Floor plan with correct area calculations summing to 200-300." }
  ] },
  { id: "math-7-7", code: "AC9M7M02", yearLevel: "Year 7", subject: "Mathematics", strand: "Measurement", title: "Calculate volumes of rectangular prisms and solve related problems", description: "Students calculate the volume of rectangular prisms using V = l × w × h.", explanation: "Volume measures 3D space. For rectangular prisms, V = length × width × height. Students connect this to capacity (1cm³ = 1mL).", successLooksLike: ["Can calculate volume of rectangular prisms", "Can convert between volume and capacity", "Can find missing dimensions given volume", "Can solve practical volume problems"], activities: [
    { id: "math-7-7-a1", title: "Volume Calculations", type: "solve", instruction: "Calculate volumes: (a) 8cm × 5cm × 3cm (b) 12m × 4m × 2.5m (c) 15cm × 15cm × 15cm. Convert each to mL or L where appropriate.", expectedOutcome: "120cm³=120mL, 120m³, 3375cm³=3.375L." },
    { id: "math-7-7-a2", title: "Missing Dimensions", type: "paper-practice", instruction: "A rectangular prism has volume 360cm³. Find possible dimensions (at least 4 sets). Which set gives the smallest surface area?", expectedOutcome: "Multiple dimension sets with surface area comparison." },
    { id: "math-7-7-a3", title: "Packing Problem", type: "write", instruction: "A shipping container is 6m × 2.5m × 2.5m. Boxes are 50cm × 40cm × 30cm. How many boxes fit? What percentage of space is used? (Consider orientation.)", expectedOutcome: "Systematic calculation with orientation consideration." }
  ] },
  { id: "math-7-8", code: "AC9M7S01", yearLevel: "Year 7", subject: "Mathematics", strand: "Space", title: "Describe transformations on the Cartesian plane and identify congruent shapes", description: "Students perform transformations on the coordinate plane and understand that congruent shapes are identical in size and shape.", explanation: "Students combine their knowledge of transformations and coordinates. They translate, reflect, and rotate shapes using coordinate rules.", successLooksLike: ["Can describe transformations using coordinates", "Can identify congruent shapes", "Can perform transformations on the Cartesian plane", "Understands transformation rules for coordinates"], activities: [
    { id: "math-7-8-a1", title: "Coordinate Transformations", type: "solve", instruction: "Triangle ABC has vertices A(1,2), B(4,2), C(4,5). Find the new coordinates after: (a) translating 3 right and 2 down (b) reflecting in the y-axis (c) reflecting in the x-axis. Plot all four triangles.", expectedOutcome: "Correct new coordinates for each transformation." },
    { id: "math-7-8-a2", title: "Congruence Investigation", type: "investigate", instruction: "Draw 5 different triangles. For each, perform a different transformation. Are the original and image congruent? Measure sides and angles to prove it. Does any transformation change size?", expectedOutcome: "Demonstration that translations, reflections, rotations preserve congruence." },
    { id: "math-7-8-a3", title: "Transformation Sequences", type: "create", instruction: "Start with a simple shape. Apply 3 transformations in sequence. Record the coordinates at each stage. Can you find a single transformation that maps the original to the final position?", expectedOutcome: "Shape tracked through multiple transformations with equivalent single transformation identified." }
  ] },
  { id: "math-7-9", code: "AC9M7SP01", yearLevel: "Year 7", subject: "Mathematics", strand: "Statistics", title: "Acquire, validate and represent data to identify trends and make predictions", description: "Students collect primary and secondary data, identify trends, and make evidence-based predictions.", explanation: "Students plan investigations, considering sampling methods. They choose appropriate displays and identify patterns and trends in data.", successLooksLike: ["Can plan and conduct data investigations", "Can identify trends in data", "Can make predictions based on data", "Can evaluate data collection methods"], activities: [
    { id: "math-7-9-a1", title: "Data Investigation", type: "research", instruction: "Investigate a question using secondary data (e.g. Australian population over 20 years, average temperatures by city). Display the data, describe trends, and make a prediction for the future.", expectedOutcome: "Investigation with data, display, trend analysis, and prediction." },
    { id: "math-7-9-a2", title: "Sampling Methods", type: "explain", instruction: "Explain the difference between: random sampling, systematic sampling, and convenience sampling. For each, give an example and describe when it would be appropriate. Which is most reliable?", expectedOutcome: "Clear explanations with examples and evaluation." },
    { id: "math-7-9-a3", title: "Stem-and-Leaf Plot", type: "draw", instruction: "Create a back-to-back stem-and-leaf plot comparing boys' and girls' test scores: Boys: 45,67,72,83,55,78,61,89,73,65. Girls: 52,78,81,63,75,88,70,59,82,76. Compare the distributions.", expectedOutcome: "Correct stem-and-leaf plot with comparison." }
  ] },
  { id: "math-7-10", code: "AC9M7P01", yearLevel: "Year 7", subject: "Mathematics", strand: "Probability", title: "Identify the sample space for single-stage events; assign probabilities to outcomes", description: "Students list sample spaces, assign probabilities as fractions/decimals/percentages, and recognise complementary events.", explanation: "Students formalise probability: P(event) = favourable outcomes / total outcomes. They learn that P(A) + P(not A) = 1.", successLooksLike: ["Can list sample spaces systematically", "Can calculate probabilities as fractions, decimals, percentages", "Understands complementary events", "Can compare theoretical and experimental probability"], activities: [
    { id: "math-7-10-a1", title: "Sample Spaces", type: "paper-practice", instruction: "List the sample space and calculate probabilities for: (a) rolling a dice: P(even), P(>4), P(prime) (b) drawing from a bag with 3 red, 4 blue, 5 green: P(red), P(not blue), P(red or green).", expectedOutcome: "Correct sample spaces and probabilities." },
    { id: "math-7-10-a2", title: "Complementary Events", type: "solve", instruction: "If P(rain) = 0.3, what is P(no rain)? If P(winning) = ⅛, what is P(not winning)? A spinner has P(red) = 40%, P(blue) = 25%. What is P(not red or blue)? What colour(s) might the remaining section be?", expectedOutcome: "Correct: 0.7, ⅞, 35%." },
    { id: "math-7-10-a3", title: "Probability Experiment", type: "investigate", instruction: "Design and conduct an experiment with at least 50 trials. Calculate theoretical probability, then compare to experimental results. Present findings in a report with graphs.", expectedOutcome: "Complete probability report with comparison of theoretical and experimental results." }
  ] }
];

const mathYear8: Standard[] = [
  { id: "math-8-1", code: "AC9M8N01", yearLevel: "Year 8", subject: "Mathematics", strand: "Number", title: "Use the four operations with integers and rational numbers", description: "Students perform operations with integers, fractions, and decimals including negative fractions and order of operations.", explanation: "Students work with all rational numbers (positive and negative fractions/decimals) and apply order of operations (BODMAS/BIMDAS) to complex expressions.", successLooksLike: ["Can operate with positive and negative rational numbers", "Applies order of operations correctly", "Can solve complex multi-step calculations", "Can estimate to verify answers"], activities: [
    { id: "math-8-1-a1", title: "Order of Operations", type: "solve", instruction: "Evaluate: (a) 3 + 4 × 5 - 2 (b) (8-3)² + 7 (c) 24 ÷ (3+1) × 2 (d) -3² + (-2)³ (e) 4(6-2) ÷ (5-3)². Show each step.", expectedOutcome: "Correct: 21, 32, 12, -17, 4." },
    { id: "math-8-1-a2", title: "Negative Fraction Operations", type: "paper-practice", instruction: "Calculate: -⅔ + ¾, -½ × -⅗, ⅚ - 1⅓, -2¼ ÷ ¾, (-⅓)². Show all working.", expectedOutcome: "Correct answers with full working." },
    { id: "math-8-1-a3", title: "Multi-Step Problems", type: "write", instruction: "A bank account has $450. Withdrawals: $85.50, $123.75, $67.20. Deposit: $250. Interest: 0.5% on final balance. What is the final balance after interest?", expectedOutcome: "Systematic calculation to final balance." }
  ] },
  { id: "math-8-2", code: "AC9M8N02", yearLevel: "Year 8", subject: "Mathematics", strand: "Number", title: "Establish and apply index laws with positive integer indices", description: "Students learn and apply index laws: multiplication (aᵐ×aⁿ=aᵐ⁺ⁿ), division (aᵐ÷aⁿ=aᵐ⁻ⁿ), power of a power ((aᵐ)ⁿ=aᵐⁿ).", explanation: "Index laws are shortcuts for working with repeated multiplication. Students learn the rules and apply them to simplify expressions.", successLooksLike: ["Can apply the multiplication index law", "Can apply the division index law", "Can apply the power of a power law", "Knows that a⁰ = 1"], activities: [
    { id: "math-8-2-a1", title: "Index Law Practice", type: "solve", instruction: "Simplify using index laws: (a) 2³ × 2⁴ (b) 5⁶ ÷ 5² (c) (3²)⁴ (d) 4⁵ × 4³ ÷ 4⁶ (e) (2³)² × 2⁴ (f) 10⁰", expectedOutcome: "Correct: 2⁷=128, 5⁴=625, 3⁸, 4²=16, 2¹⁰=1024, 1." },
    { id: "math-8-2-a2", title: "Scientific Notation", type: "paper-practice", instruction: "Write in scientific notation: 45000, 0.003, 7200000, 0.00056. Then calculate: (3×10⁴) × (2×10³), (8×10⁶) ÷ (4×10²).", expectedOutcome: "Correct scientific notation and calculations." },
    { id: "math-8-2-a3", title: "Real World Indices", type: "write", instruction: "A bacteria colony doubles every hour. Starting with 1 bacterium, write an expression for the number after h hours. How many after 10 hours? 24 hours? How long until there are over 1 million?", expectedOutcome: "2ʰ, 1024 after 10h, 16,777,216 after 24h, about 20 hours (2²⁰ = 1,048,576)." }
  ] },
  { id: "math-8-3", code: "AC9M8N03", yearLevel: "Year 8", subject: "Mathematics", strand: "Number", title: "Recognise and solve problems involving ratios", description: "Students solve problems involving ratios including dividing a quantity in a given ratio and finding unit rates.", explanation: "Students work with ratios in practical contexts — mixing paint, sharing costs, scaling recipes, and interpreting maps with scales.", successLooksLike: ["Can simplify ratios", "Can divide a quantity in a given ratio", "Can solve problems using ratios", "Can compare using unit rates"], activities: [
    { id: "math-8-3-a1", title: "Ratio Division", type: "solve", instruction: "Divide in the given ratio: (a) $600 in ratio 2:3 (b) 450g in ratio 1:2:3 (c) A 2m ribbon in ratio 3:5 (d) 180° in ratio 1:2:3", expectedOutcome: "$240:$360, 75g:150g:225g, 75cm:125cm, 30°:60°:90°." },
    { id: "math-8-3-a2", title: "Unit Rates", type: "paper-practice", instruction: "Which is better value? (a) 500mL for $3.50 or 1.5L for $9.00 (b) 4 apples for $3.20 or 6 for $5.10 (c) 250g for $4.50 or 400g for $6.80. Show unit rate calculations.", expectedOutcome: "Correct unit rate comparisons." },
    { id: "math-8-3-a3", title: "Scale Drawing", type: "create", instruction: "Draw a scale diagram of your bedroom using a scale of 1:20. Include furniture. Calculate actual and scaled dimensions. Include a scale bar.", expectedOutcome: "Accurate scale drawing with correct dimensions." }
  ] },
  { id: "math-8-4", code: "AC9M8A01", yearLevel: "Year 8", subject: "Mathematics", strand: "Algebra", title: "Create, interpret and use algebraic expressions and formulas", description: "Students expand, factorise and simplify algebraic expressions, and substitute into formulas.", explanation: "Students learn to expand brackets (distribute), collect like terms, and factorise (take out common factors). They use formulas in context.", successLooksLike: ["Can expand brackets and collect like terms", "Can factorise by taking out common factors", "Can substitute into formulas", "Can create formulas from descriptions"], activities: [
    { id: "math-8-4-a1", title: "Expanding and Simplifying", type: "solve", instruction: "Expand and simplify: (a) 3(x+4) (b) 2(3a-5)+4a (c) 5(2m+1)-3(m-2) (d) -2(x-3)+4(x+1) (e) (x+3)(x+5)", expectedOutcome: "Correct: 3x+12, 10a-10, 7m+11, 2x+10, x²+8x+15." },
    { id: "math-8-4-a2", title: "Factorising", type: "paper-practice", instruction: "Factorise: (a) 6x+12 (b) 15a-20 (c) 4x²+8x (d) 3ab-9a (e) 12m²n+18mn²", expectedOutcome: "Correct: 6(x+2), 5(3a-4), 4x(x+2), 3a(b-3), 6mn(2m+3n)." },
    { id: "math-8-4-a3", title: "Formula Application", type: "write", instruction: "Speed = Distance ÷ Time. (a) Find speed: 240km in 3 hours (b) Find distance: 80km/h for 2.5 hours (c) Find time: 180km at 60km/h. Write each as a formula and solve.", expectedOutcome: "s=d/t: 80km/h, d=s×t: 200km, t=d/s: 3 hours." }
  ] },
  { id: "math-8-5", code: "AC9M8A02", yearLevel: "Year 8", subject: "Mathematics", strand: "Algebra", title: "Solve linear equations with rational number solutions and graph linear relationships", description: "Students solve equations with fraction/decimal solutions and graph linear relationships on the Cartesian plane.", explanation: "Students solve harder equations and learn to graph y = mx + b by making a table of values or using gradient and y-intercept.", successLooksLike: ["Can solve equations with fraction/decimal answers", "Can graph linear relationships", "Can find gradient and y-intercept from equations", "Can interpret linear graphs in context"], activities: [
    { id: "math-8-5-a1", title: "Solving Linear Equations", type: "solve", instruction: "Solve: (a) 3x+7=1 (b) 5(x-2)=3x+4 (c) ⅔x=8 (d) 2.5x-3=12 (e) 4(2x+1)=3(x-2)+5x", expectedOutcome: "Correct: -2, 7, 12, 6, -2." },
    { id: "math-8-5-a2", title: "Graphing Lines", type: "draw", instruction: "Create a table of values (x=-3 to 3) and graph each: y=2x+1, y=-x+4, y=½x-2. Mark the y-intercept and label the gradient of each line.", expectedOutcome: "Three correct lines with y-intercepts and gradients identified." },
    { id: "math-8-5-a3", title: "Linear Graph Stories", type: "write", instruction: "A plumber charges $80 call-out fee plus $60 per hour. Write the equation, graph it, and use the graph to find: cost for 3 hours, hours if the bill is $260.", expectedOutcome: "C=80+60h, graph with correct readings: $260 for 3h, 3h for $260." }
  ] },
  { id: "math-8-6", code: "AC9M8M01", yearLevel: "Year 8", subject: "Mathematics", strand: "Measurement", title: "Solve problems involving circumference and area of circles", description: "Students use C = πd (or 2πr) and A = πr² to solve problems involving circles and composite shapes.", explanation: "Pi (π ≈ 3.14159) is the ratio of circumference to diameter. Students learn and apply circle formulas in practical contexts.", successLooksLike: ["Can calculate circumference of circles", "Can calculate area of circles", "Can solve problems with semicircles and quarter circles", "Can find missing radius/diameter given C or A"], activities: [
    { id: "math-8-6-a1", title: "Circle Calculations", type: "solve", instruction: "Calculate circumference and area for circles with: (a) radius 7cm (b) diameter 20m (c) radius 3.5cm. Then: a semicircle with diameter 12cm — find perimeter and area.", expectedOutcome: "Correct calculations using π." },
    { id: "math-8-6-a2", title: "Working Backwards", type: "paper-practice", instruction: "Find radius if: (a) circumference is 31.4cm (b) area is 154cm² (c) circumference is 62.8m. Round to 1 decimal place.", expectedOutcome: "Correct: 5cm, 7cm, 10m." },
    { id: "math-8-6-a3", title: "Composite Circle Shapes", type: "create", instruction: "Design a stained glass window using circles, semicircles, and quarter circles within a rectangle. Calculate the total area of each colour/section.", expectedOutcome: "Design with accurate area calculations." }
  ] },
  { id: "math-8-7", code: "AC9M8M02", yearLevel: "Year 8", subject: "Mathematics", strand: "Measurement", title: "Calculate the volume and surface area of prisms", description: "Students calculate volume (cross-section area × height) and surface area of prisms including triangular and other prisms.", explanation: "Volume of any prism = area of cross-section × length. Surface area = sum of all face areas. Students work with rectangular, triangular, and other prisms.", successLooksLike: ["Can calculate volume of various prisms", "Can calculate surface area of prisms", "Can solve problems involving prism measurements", "Can find missing dimensions given volume or SA"], activities: [
    { id: "math-8-7-a1", title: "Prism Volumes", type: "solve", instruction: "Calculate volumes: (a) Triangular prism: base triangle has base 6cm, height 4cm, prism length 10cm (b) Hexagonal prism: cross-section area 45cm², length 8cm (c) Cylinder: radius 5cm, height 12cm.", expectedOutcome: "120cm³, 360cm³, 300π≈942.5cm³." },
    { id: "math-8-7-a2", title: "Surface Area", type: "paper-practice", instruction: "Calculate the total surface area of: (a) rectangular prism 8×5×3cm (b) cube with side 6cm (c) triangular prism with right-triangle cross-section (3,4,5cm) and length 10cm.", expectedOutcome: "158cm², 216cm², 132cm²." },
    { id: "math-8-7-a3", title: "Packaging Design", type: "create", instruction: "Design packaging for a product. Calculate volume (must hold at least 500cm³) and surface area (minimise cardboard waste). Compare a cube shape vs rectangular prism.", expectedOutcome: "Two designs with volume and SA calculations and comparison." }
  ] },
  { id: "math-8-8", code: "AC9M8S01", yearLevel: "Year 8", subject: "Mathematics", strand: "Space", title: "Identify conditions for congruence and similarity of triangles", description: "Students identify when triangles are congruent (SSS, SAS, ASA, RHS) and when they are similar (AA, corresponding sides proportional).", explanation: "Congruent triangles are identical. Similar triangles have the same shape but different sizes. Students learn the minimum conditions to prove congruence and similarity.", successLooksLike: ["Can identify congruent triangles and state the condition", "Can identify similar triangles", "Can calculate unknown sides using similarity", "Can construct congruent triangles from given conditions"], activities: [
    { id: "math-8-8-a1", title: "Congruence Conditions", type: "solve", instruction: "For each pair of triangles, decide if they are congruent and state the condition (SSS, SAS, ASA, RHS): (draw 4 pairs with measurements). If congruent, find all unknown sides and angles.", expectedOutcome: "Correct identification with conditions and missing measurements found." },
    { id: "math-8-8-a2", title: "Similar Triangle Problems", type: "paper-practice", instruction: "Two triangles are similar. Triangle 1 has sides 3, 4, 5cm. Triangle 2 has shortest side 9cm. Find the other sides. If a tree casts a 12m shadow while a 1.5m stick casts a 2m shadow, how tall is the tree?", expectedOutcome: "Sides: 9, 12, 15cm. Tree: 9m." },
    { id: "math-8-8-a3", title: "Congruence Proof", type: "write", instruction: "A diagonal of a rectangle creates two triangles. Prove they are congruent by stating the condition and identifying corresponding parts.", expectedOutcome: "Proof using RHS or SAS with corresponding parts identified." }
  ] },
  { id: "math-8-9", code: "AC9M8SP01", yearLevel: "Year 8", subject: "Mathematics", strand: "Statistics", title: "Compare variations in data distributions and calculate mean, median and range", description: "Students compare data sets using measures of centre and spread, and interpret various data displays.", explanation: "Students deepen their statistical analysis, comparing distributions using back-to-back stem-and-leaf plots, dot plots, and histograms.", successLooksLike: ["Can compare data sets using mean, median, range", "Can create and interpret histograms", "Can identify skewed distributions", "Can choose appropriate measures for different data sets"], activities: [
    { id: "math-8-9-a1", title: "Distribution Comparison", type: "solve", instruction: "Class A scores: 65,72,78,80,82,85,88,90,92,95. Class B scores: 55,60,70,75,78,82,85,90,95,100. Calculate mean, median, range for each. Which class performed better? Which was more consistent?", expectedOutcome: "Correct statistics with justified comparison." },
    { id: "math-8-9-a2", title: "Histogram Creation", type: "draw", instruction: "Create a histogram for heights (cm): 152,155,158,160,162,163,165,165,167,168,170,171,172,175,178,180,182,185. Use class intervals of 5cm. Describe the distribution.", expectedOutcome: "Correct histogram with distribution description." },
    { id: "math-8-9-a3", title: "Data Report", type: "research", instruction: "Compare two related data sets (e.g. male vs female heights, summer vs winter temperatures). Use appropriate displays and statistics. Write a report with conclusions.", expectedOutcome: "Complete comparative data report." }
  ] },
  { id: "math-8-10", code: "AC9M8P01", yearLevel: "Year 8", subject: "Mathematics", strand: "Probability", title: "Determine the probability of complementary events and the sum of probabilities", description: "Students understand that all probabilities sum to 1, use complementary events, and work with two-step experiments.", explanation: "Students explore more complex probability, including two-step experiments using tree diagrams and tables.", successLooksLike: ["Understands probabilities sum to 1", "Can use tree diagrams for two-step experiments", "Can calculate probabilities of compound events", "Can use tables to organise sample spaces"], activities: [
    { id: "math-8-10-a1", title: "Two-Way Tables", type: "solve", instruction: "Flip a coin and roll a dice. Create a 2×6 table showing all 12 outcomes. Find P(heads and even), P(tails and >4), P(heads or 6). Are the events independent?", expectedOutcome: "Correct table and probabilities: 3/12=¼, 2/12=⅙, 7/12." },
    { id: "math-8-10-a2", title: "Tree Diagrams", type: "draw", instruction: "A bag has 3 red and 2 blue marbles. You draw one, replace it, then draw again. Draw a tree diagram. Find P(2 reds), P(same colour), P(at least 1 blue).", expectedOutcome: "Correct tree diagram with probabilities: 9/25, 13/25, 16/25." },
    { id: "math-8-10-a3", title: "Without Replacement", type: "investigate", instruction: "Repeat the marble problem but WITHOUT replacement. How does the tree diagram change? Calculate the same probabilities. Are they different? Why?", expectedOutcome: "Modified tree diagram with changed probabilities and explanation." }
  ] }
];

const mathYear9: Standard[] = [
  { id: "math-9-1", code: "AC9M9N01", yearLevel: "Year 9", subject: "Mathematics", strand: "Number", title: "Apply index laws to numerical expressions with integer indices", description: "Students extend index laws to include zero and negative indices, and solve problems with scientific notation.", explanation: "Students learn that a⁰=1 and a⁻ⁿ=1/aⁿ. They apply all index laws fluently and work with very large and very small numbers in scientific notation.", successLooksLike: ["Can apply index laws with negative and zero indices", "Can convert to and from scientific notation", "Can calculate with numbers in scientific notation", "Can solve problems involving very large/small numbers"], activities: [
    { id: "math-9-1-a1", title: "Extended Index Laws", type: "solve", instruction: "Simplify: (a) 3⁻² (b) (2⁻³)² (c) 5⁴×5⁻² (d) 2⁸÷2¹⁰ (e) (4⁻¹)⁻³ (f) 6⁰×6³÷6⁻¹", expectedOutcome: "Correct: ⅑, 1/64, 25, ¼, 64, 6⁴=1296." },
    { id: "math-9-1-a2", title: "Scientific Notation Operations", type: "paper-practice", instruction: "Calculate, giving answers in scientific notation: (3.2×10⁵)×(4×10³), (9.6×10⁸)÷(3×10⁵), (2.5×10⁻³)×(4×10⁶), (7.2×10⁻⁴)÷(1.2×10⁻⁶).", expectedOutcome: "Correct: 1.28×10⁹, 3.2×10³, 1×10⁴, 6×10²." },
    { id: "math-9-1-a3", title: "Astronomical Distances", type: "research", instruction: "Research: distance from Earth to Sun, diameter of an atom, number of stars in Milky Way, mass of an electron. Write each in scientific notation and compare by dividing the largest by the smallest.", expectedOutcome: "Correct scientific notation with scale comparison." }
  ] },
  { id: "math-9-2", code: "AC9M9N02", yearLevel: "Year 9", subject: "Mathematics", strand: "Number", title: "Recognise and use irrational numbers in context", description: "Students understand that irrational numbers cannot be expressed as fractions, and work with surds like √2 and π.", explanation: "Not all numbers are rational. √2, π, and e cannot be written as exact fractions. Students learn to simplify surds and work with exact values.", successLooksLike: ["Can identify rational vs irrational numbers", "Can simplify surds (e.g. √12 = 2√3)", "Can perform basic operations with surds", "Understands when to use exact vs approximate values"], activities: [
    { id: "math-9-2-a1", title: "Rational or Irrational?", type: "paper-practice", instruction: "Classify each as rational or irrational and explain: √4, √7, π, 0.333..., √25, ³√8, 22/7, √2+√2, √2×√2.", expectedOutcome: "Correct: R, I, I, R, R, R, R, I, R (√2×√2=2)." },
    { id: "math-9-2-a2", title: "Simplifying Surds", type: "solve", instruction: "Simplify: √18, √48, √75, √200, 3√12, √8+√2, √27-√3, 2√5×3√5.", expectedOutcome: "Correct: 3√2, 4√3, 5√3, 10√2, 6√3, 3√2, 2√3, 30." },
    { id: "math-9-2-a3", title: "Surds and Geometry", type: "write", instruction: "A right triangle has legs 1 and 1. Find the hypotenuse (exact). A square has area 50cm². Find exact side length. A circle has area 12π. Find exact radius.", expectedOutcome: "√2, 5√2 cm, 2√3." }
  ] },
  { id: "math-9-3", code: "AC9M9A01", yearLevel: "Year 9", subject: "Mathematics", strand: "Algebra", title: "Apply the distributive law to expand and factorise algebraic expressions", description: "Students expand binomial products, factorise quadratic trinomials, and use special products.", explanation: "Students expand products like (x+3)(x+5) = x²+8x+15 and learn to factorise in reverse. They use special products: perfect squares and difference of squares.", successLooksLike: ["Can expand binomial products", "Can factorise quadratic trinomials", "Knows and uses special products", "Can simplify complex algebraic expressions"], activities: [
    { id: "math-9-3-a1", title: "Expanding Binomials", type: "solve", instruction: "Expand: (x+4)(x+3), (x-5)(x+2), (2x+1)(x-3), (x+6)², (x-4)², (x+7)(x-7). Identify the special products.", expectedOutcome: "Correct expansions with special products identified." },
    { id: "math-9-3-a2", title: "Factorising Trinomials", type: "paper-practice", instruction: "Factorise: x²+7x+12, x²-5x+6, x²+2x-15, x²-9, x²-10x+25, 2x²+7x+3.", expectedOutcome: "Correct: (x+3)(x+4), (x-2)(x-3), (x+5)(x-3), (x+3)(x-3), (x-5)², (2x+1)(x+3)." },
    { id: "math-9-3-a3", title: "Algebraic Proofs", type: "explain", instruction: "Use algebra to prove: (a) The sum of two consecutive numbers is always odd (b) The difference of two square numbers is always even if both numbers are odd (c) (n+1)²-n² = 2n+1", expectedOutcome: "Algebraic proofs with clear reasoning." }
  ] },
  { id: "math-9-4", code: "AC9M9A02", yearLevel: "Year 9", subject: "Mathematics", strand: "Algebra", title: "Graph and analyse linear and non-linear relationships", description: "Students graph parabolas, analyse their features, and solve problems using linear and non-linear relationships.", explanation: "Students graph y = ax² + bx + c and identify features: vertex, axis of symmetry, and intercepts. They compare linear and non-linear graphs.", successLooksLike: ["Can graph quadratic relationships", "Can identify features of parabolas", "Can solve simultaneous linear equations graphically", "Can interpret graphs in context"], activities: [
    { id: "math-9-4-a1", title: "Graphing Parabolas", type: "draw", instruction: "Create tables of values (-3 to 3) and graph: y=x², y=x²+2, y=-x², y=2x². Describe how each change affects the graph.", expectedOutcome: "Four correct parabolas with described effects of changes." },
    { id: "math-9-4-a2", title: "Parabola Features", type: "solve", instruction: "For y=x²-4x+3: (a) find y-intercept (b) find x-intercepts by factorising (c) find vertex by completing the square or using x=-b/2a (d) sketch the graph.", expectedOutcome: "y-int: 3, x-int: 1 and 3, vertex: (2,-1)." },
    { id: "math-9-4-a3", title: "Simultaneous Equations", type: "paper-practice", instruction: "Solve graphically: y=2x+1 and y=-x+7. Check algebraically. Then solve: y=x² and y=x+2 (graph both and find intersection points).", expectedOutcome: "Linear: (2,5). Quadratic: (-1,1) and (2,4)." }
  ] },
  { id: "math-9-5", code: "AC9M9M01", yearLevel: "Year 9", subject: "Mathematics", strand: "Measurement", title: "Calculate the surface area and volume of cylinders and solve related problems", description: "Students apply formulas for surface area and volume of cylinders and solve practical problems.", explanation: "Cylinder volume = πr²h. Surface area = 2πrh + 2πr² (curved surface + two circles).", successLooksLike: ["Can calculate cylinder volume", "Can calculate cylinder surface area", "Can solve practical problems involving cylinders", "Can find missing dimensions given V or SA"], activities: [
    { id: "math-9-5-a1", title: "Cylinder Calculations", type: "solve", instruction: "Calculate V and SA: (a) r=5cm, h=10cm (b) d=14cm, h=20cm (c) r=3.5m, h=8m. Give exact answers in terms of π and approximate (2dp).", expectedOutcome: "Correct volumes and surface areas." },
    { id: "math-9-5-a2", title: "Optimisation", type: "investigate", instruction: "A can must hold 330mL. Find dimensions (r and h) that minimise the surface area (minimise aluminium used). Try r=3,4,5cm. Which uses least material?", expectedOutcome: "Calculations showing which radius minimises SA for 330cm³." },
    { id: "math-9-5-a3", title: "Practical Cylinders", type: "write", instruction: "A cylindrical water tank has diameter 2m and height 3m. How many litres does it hold? If water flows in at 50L/min, how long to fill? If you paint the outside (not bottom), how much paint at 10m²/L?", expectedOutcome: "V≈9424.8L, time≈188.5min, SA≈25.13m², paint≈2.5L." }
  ] },
  { id: "math-9-6", code: "AC9M9M02", yearLevel: "Year 9", subject: "Mathematics", strand: "Measurement", title: "Apply Pythagoras' theorem and trigonometry to solve problems", description: "Students use Pythagoras' theorem (a²+b²=c²) and trigonometric ratios (sin, cos, tan) to find sides and angles in right triangles.", explanation: "Pythagoras' theorem relates the sides of right triangles. Trigonometric ratios connect angles to side ratios: SOH CAH TOA.", successLooksLike: ["Can apply Pythagoras' theorem to find missing sides", "Can use sin, cos, tan to find sides and angles", "Can solve practical problems using trigonometry", "Can determine if a triangle is right-angled"], activities: [
    { id: "math-9-6-a1", title: "Pythagoras Problems", type: "solve", instruction: "Find the missing side: (a) legs 6 and 8 (b) hypotenuse 13, leg 5 (c) legs 7 and 24. Then: Is a triangle with sides 9, 40, 41 right-angled? Prove it.", expectedOutcome: "Correct: 10, 12, 25. Yes (81+1600=1681=41²)." },
    { id: "math-9-6-a2", title: "Trigonometry Calculations", type: "paper-practice", instruction: "Find the unknown: (a) opposite=?, hyp=10, angle=30° (b) adjacent=?, hyp=15, angle=45° (c) angle=?, opp=7, adj=7 (d) A ladder 5m long leans against a wall at 70°. How high up the wall does it reach?", expectedOutcome: "Correct: 5, 10.6, 45°, 4.7m." },
    { id: "math-9-6-a3", title: "Real World Trig", type: "write", instruction: "A tree casts a shadow 15m long when the sun is at 40° elevation. How tall is the tree? If you stand 50m from a building and measure the angle of elevation to the top as 35°, how tall is the building?", expectedOutcome: "Tree: 12.6m, Building: 35.0m." }
  ] },
  { id: "math-9-7", code: "AC9M9S01", yearLevel: "Year 9", subject: "Mathematics", strand: "Space", title: "Apply the enlargement transformation to shapes and interpret scale factors", description: "Students enlarge shapes by scale factors, understand the effect on area and volume, and use similarity in problems.", explanation: "When a shape is enlarged by scale factor k, lengths multiply by k, areas by k², and volumes by k³.", successLooksLike: ["Can enlarge shapes by a given scale factor", "Understands effect of enlargement on area and volume", "Can find scale factors between similar shapes", "Can solve problems using scale factors"], activities: [
    { id: "math-9-7-a1", title: "Scale Factor Effects", type: "solve", instruction: "A rectangle is 4cm × 6cm. Enlarge by scale factor 3. What are the new dimensions? What is the ratio of areas? If a cube has side 2cm and is enlarged by factor 5, what's the new volume? Ratio of volumes?", expectedOutcome: "12×18cm, area ratio 9:1, new volume 1000cm³, ratio 125:1." },
    { id: "math-9-7-a2", title: "Similar Shapes", type: "paper-practice", instruction: "Two similar triangles have corresponding sides 5cm and 15cm. (a) Scale factor? (b) If the smaller has area 30cm², what's the larger's area? (c) If the smaller has perimeter 18cm, what's the larger's perimeter?", expectedOutcome: "SF=3, area=270cm², perimeter=54cm." },
    { id: "math-9-7-a3", title: "Map Scales", type: "investigate", instruction: "A map has scale 1:50,000. Two towns are 8cm apart on the map. What's the actual distance? A lake on the map has area 3cm². What's the actual area in m²?", expectedOutcome: "4km, 7,500,000m² = 7.5km²." }
  ] },
  { id: "math-9-8", code: "AC9M9SP01", yearLevel: "Year 9", subject: "Mathematics", strand: "Statistics", title: "Analyse reports involving statistics and identify potential sources of bias", description: "Students evaluate statistical reports, identify sampling bias, misleading graphs, and draw valid conclusions from data.", explanation: "Students learn to critically evaluate statistical claims. They identify bias in sampling, misleading graph techniques, and distinguish correlation from causation.", successLooksLike: ["Can identify bias in data collection", "Can recognise misleading graphs", "Understands correlation vs causation", "Can evaluate statistical claims critically"], activities: [
    { id: "math-9-8-a1", title: "Misleading Graphs", type: "investigate", instruction: "Find or create 3 examples of misleading graphs (broken y-axis, cherry-picked data, 3D effects). Explain how each misleads and redraw correctly.", expectedOutcome: "Three misleading graphs identified, explained, and corrected." },
    { id: "math-9-8-a2", title: "Bias Detection", type: "explain", instruction: "Identify the bias in each survey: (a) Asking gym members 'Do you exercise regularly?' (b) Online poll about internet speeds (c) Surveying shoppers at a mall about spending habits (d) Asking leading questions.", expectedOutcome: "Correct identification of self-selection, convenience, and question bias." },
    { id: "math-9-8-a3", title: "Correlation Investigation", type: "research", instruction: "Investigate a spurious correlation (e.g. ice cream sales and drowning rates). Explain why correlation doesn't mean causation. Find 2 more examples. Present findings.", expectedOutcome: "Clear explanation with examples of spurious correlations and confounding variables." }
  ] },
  { id: "math-9-9", code: "AC9M9P01", yearLevel: "Year 9", subject: "Mathematics", strand: "Probability", title: "List outcomes for two-step experiments and assign probabilities", description: "Students use tree diagrams, tables, and arrays to list outcomes and calculate probabilities for multi-step experiments.", explanation: "Students systematically list outcomes for compound events and calculate probabilities using the multiplication rule for independent events.", successLooksLike: ["Can list all outcomes for two-step experiments", "Can draw tree diagrams with probabilities", "Can calculate probabilities of compound events", "Can distinguish dependent and independent events"], activities: [
    { id: "math-9-9-a1", title: "Two-Step Experiments", type: "solve", instruction: "A spinner has sections {1,2,3} and a coin has {H,T}. List all outcomes. Find P(odd and heads), P(sum of spinner+coin value>3 if H=2,T=1), P(spinner is 3 or coin is heads).", expectedOutcome: "6 outcomes listed with correct probabilities." },
    { id: "math-9-9-a2", title: "Dependent Events", type: "paper-practice", instruction: "A bag has 4 red and 6 blue. Two drawn without replacement. Draw a tree diagram. Find P(both red), P(both same colour), P(at least 1 blue), P(different colours).", expectedOutcome: "Correct tree diagram and probabilities." },
    { id: "math-9-9-a3", title: "Probability Game Design", type: "create", instruction: "Design a game using two dice. Assign scores for different outcomes. Calculate the expected score per turn. Is the game fair? Modify if needed to make it fair.", expectedOutcome: "Game with probability calculations and fairness analysis." }
  ] }
];

const mathYear10: Standard[] = [
  { id: "math-10-1", code: "AC9M10N01", yearLevel: "Year 10", subject: "Mathematics", strand: "Number", title: "Solve problems involving combinations of rates and ratios", description: "Students solve complex problems involving rates, ratios, and proportional reasoning in practical contexts.", explanation: "Students apply proportional reasoning to real-world problems involving compound rates, financial mathematics, and scaling.", successLooksLike: ["Can solve complex ratio and rate problems", "Can calculate with compound interest", "Can solve problems involving speed, distance, time", "Can apply proportional reasoning in practical contexts"], activities: [
    { id: "math-10-1-a1", title: "Financial Mathematics", type: "solve", instruction: "Calculate compound interest on $5000 at 4% p.a. for 3 years. Compare to simple interest. Then: A car depreciates 15% per year. If it costs $35,000 new, what's it worth after 5 years?", expectedOutcome: "CI: $5624.32 vs SI: $5600. Car: $35000×0.85⁵ ≈ $15,534." },
    { id: "math-10-1-a2", title: "Speed Problems", type: "paper-practice", instruction: "A train travels 240km at 80km/h, then 180km at 120km/h. Find: total distance, total time, average speed. Why isn't the average speed 100km/h?", expectedOutcome: "420km, 4.5h, 93.3km/h. Not 100 because more time spent at slower speed." },
    { id: "math-10-1-a3", title: "Ratio Application", type: "write", instruction: "A recipe serves 4 and needs: 250g flour, 150mL milk, 3 eggs, 50g butter. Scale for 7 people. Then for 15 people. What about the eggs — how do you handle fractions of eggs?", expectedOutcome: "Correct scaling with practical discussion of non-divisible ingredients." }
  ] },
  { id: "math-10-2", code: "AC9M10A01", yearLevel: "Year 10", subject: "Mathematics", strand: "Algebra", title: "Expand and factorise monic and non-monic quadratic expressions", description: "Students factorise quadratics including non-monic (ax²+bx+c where a≠1), perfect squares, and difference of squares.", explanation: "Students master factorising all types of quadratics and connect factored form to solutions of quadratic equations.", successLooksLike: ["Can factorise monic quadratics", "Can factorise non-monic quadratics", "Can use completing the square", "Can solve quadratic equations by factorising"], activities: [
    { id: "math-10-2-a1", title: "Complete Factorisation", type: "solve", instruction: "Factorise completely: x²+5x+6, 2x²+7x+3, x²-16, 4x²-25, 3x²-12x+12, x²-x-20, 6x²+x-2, 9x²-12x+4.", expectedOutcome: "All correctly factorised." },
    { id: "math-10-2-a2", title: "Quadratic Equations", type: "paper-practice", instruction: "Solve by factorising: x²-5x+6=0, x²+3x=0, 2x²+5x-3=0, x²-49=0, 3x²-12=0.", expectedOutcome: "Correct solutions for each equation." },
    { id: "math-10-2-a3", title: "Completing the Square", type: "solve", instruction: "Complete the square for: x²+6x, x²-8x+5, x²+4x-12. Use completing the square to solve: x²+6x+5=0 and to find the vertex of y=x²+6x+5.", expectedOutcome: "Correct completed squares and solutions." }
  ] },
  { id: "math-10-3", code: "AC9M10A02", yearLevel: "Year 10", subject: "Mathematics", strand: "Algebra", title: "Solve linear inequalities and simultaneous linear equations", description: "Students solve and graph linear inequalities and solve simultaneous equations using substitution and elimination.", explanation: "Students learn to solve inequalities (remembering to flip the sign when multiplying/dividing by negative) and systems of two equations.", successLooksLike: ["Can solve and graph linear inequalities", "Can solve simultaneous equations by substitution", "Can solve simultaneous equations by elimination", "Can interpret solutions in context"], activities: [
    { id: "math-10-3-a1", title: "Inequalities", type: "solve", instruction: "Solve and graph on a number line: 3x+5>14, -2x≤8, 4(x-1)<2x+6, 5-3x≥-7.", expectedOutcome: "Correct: x>3, x≥-4, x<5, x≤4 with graphs." },
    { id: "math-10-3-a2", title: "Simultaneous Equations", type: "paper-practice", instruction: "Solve using both substitution AND elimination:\n(a) 2x+y=7, x-y=2\n(b) 3x+2y=12, x+y=5\nCheck each solution.", expectedOutcome: "(a) x=3, y=1. (b) x=2, y=3." },
    { id: "math-10-3-a3", title: "Real World Systems", type: "write", instruction: "Adult tickets $15, child tickets $8. Total 50 tickets sold for $540. Write equations and solve for number of adults and children. Verify your answer.", expectedOutcome: "15a+8c=540, a+c=50. a=20, c=30." }
  ] },
  { id: "math-10-4", code: "AC9M10A03", yearLevel: "Year 10", subject: "Mathematics", strand: "Algebra", title: "Use the quadratic formula and discriminant to solve quadratic equations", description: "Students use x=(-b±√(b²-4ac))/2a and the discriminant to determine the number and nature of solutions.", explanation: "The quadratic formula solves any quadratic equation. The discriminant (b²-4ac) tells us: >0 means 2 solutions, =0 means 1 solution, <0 means no real solutions.", successLooksLike: ["Can apply the quadratic formula", "Can calculate and interpret the discriminant", "Can determine the number of solutions without solving", "Can solve practical problems leading to quadratic equations"], activities: [
    { id: "math-10-4-a1", title: "Quadratic Formula", type: "solve", instruction: "Solve using the quadratic formula: x²-5x+2=0, 2x²+3x-4=0, x²+4x+4=0, x²+2x+5=0. State the number of solutions for each and explain using the discriminant.", expectedOutcome: "Correct solutions and discriminant analysis." },
    { id: "math-10-4-a2", title: "Discriminant Analysis", type: "paper-practice", instruction: "Without solving, determine the number of solutions: x²-6x+9=0, x²+3x+5=0, 3x²-x-2=0, 4x²+12x+9=0, x²-7x+10=0.", expectedOutcome: "Correct: 1, 0, 2, 1, 2 with discriminant values." },
    { id: "math-10-4-a3", title: "Projectile Problem", type: "write", instruction: "A ball's height is h=-5t²+20t+1 (metres, seconds). When does it hit the ground? Maximum height? When is it at 15m?", expectedOutcome: "Ground at t≈4.05s, max at t=2 (h=21m), at 15m: t=0.81 and t=3.19." }
  ] },
  { id: "math-10-5", code: "AC9M10M01", yearLevel: "Year 10", subject: "Mathematics", strand: "Measurement", title: "Solve problems involving surface area and volume of composite solids", description: "Students calculate surface area and volume of composite solids made from prisms, cylinders, cones, spheres and pyramids.", explanation: "Students combine volume and SA formulas to solve problems with complex shapes made from simpler shapes.", successLooksLike: ["Knows volume formulas for cones, spheres, pyramids", "Can calculate SA and volume of composite solids", "Can solve practical problems with 3D shapes", "Can optimise dimensions for real-world problems"], activities: [
    { id: "math-10-5-a1", title: "3D Shape Formulas", type: "solve", instruction: "Calculate V and SA: (a) sphere r=6cm (b) cone r=4cm, h=9cm (c) square pyramid base 10cm, slant height 13cm (d) hemisphere r=8cm.", expectedOutcome: "Correct calculations using appropriate formulas." },
    { id: "math-10-5-a2", title: "Composite Solids", type: "paper-practice", instruction: "A silo is a cylinder (r=3m, h=10m) topped with a hemisphere. Calculate total volume and external surface area.", expectedOutcome: "V = π(90+18) = 108π ≈ 339.3m³, SA correctly calculated." },
    { id: "math-10-5-a3", title: "Design Optimisation", type: "create", instruction: "Design a container that holds exactly 1 litre (1000cm³). Compare: cube, cylinder, sphere. Which shape uses the least material (surface area)? Show calculations.", expectedOutcome: "Calculations showing sphere is most efficient, then cylinder, then cube." }
  ] },
  { id: "math-10-6", code: "AC9M10M02", yearLevel: "Year 10", subject: "Mathematics", strand: "Measurement", title: "Apply trigonometry to solve practical problems including bearings", description: "Students apply trigonometric ratios, sine and cosine rules, and bearings to solve problems.", explanation: "Students extend trigonometry to include bearings (compass directions measured clockwise from north) and non-right triangles using sine/cosine rules.", successLooksLike: ["Can solve bearing problems", "Can apply sine rule", "Can apply cosine rule", "Can solve three-dimensional trigonometry problems"], activities: [
    { id: "math-10-6-a1", title: "Bearing Problems", type: "solve", instruction: "A ship sails 30km on bearing 045°, then 40km on bearing 135°. Draw a diagram. How far is the ship from the start? What bearing to return?", expectedOutcome: "Diagram and correct calculations using trigonometry." },
    { id: "math-10-6-a2", title: "Sine and Cosine Rules", type: "paper-practice", instruction: "Solve triangle ABC: (a) a=8, B=40°, C=75° (sine rule) (b) a=7, b=10, C=50° (cosine rule) (c) a=5, b=7, c=9 (find all angles).", expectedOutcome: "Correct applications of sine and cosine rules." },
    { id: "math-10-6-a3", title: "Surveying Problem", type: "write", instruction: "From two points 100m apart, the angles of elevation to a mountain peak are 35° and 28°. Calculate the height of the mountain. Draw a clear diagram.", expectedOutcome: "Diagram and height calculation using trigonometry." }
  ] },
  { id: "math-10-7", code: "AC9M10S01", yearLevel: "Year 10", subject: "Mathematics", strand: "Space", title: "Apply deductive reasoning to proofs involving shapes in the plane", description: "Students construct proofs about properties of shapes using congruence, similarity, and angle relationships.", explanation: "Students learn to write formal geometric proofs, using established theorems and logical reasoning to prove properties.", successLooksLike: ["Can construct simple geometric proofs", "Can use angle relationships in proofs", "Can apply congruence tests in proofs", "Can prove properties of quadrilaterals"], activities: [
    { id: "math-10-7-a1", title: "Angle Proofs", type: "solve", instruction: "Prove: (a) The angles of a triangle sum to 180° (using parallel line construction) (b) The exterior angle of a triangle equals the sum of the two non-adjacent interior angles. Set out your proof clearly with reasons.", expectedOutcome: "Formal proofs with clear reasoning." },
    { id: "math-10-7-a2", title: "Quadrilateral Properties", type: "paper-practice", instruction: "Prove that the diagonals of a parallelogram bisect each other. Use congruent triangles and state the congruence condition.", expectedOutcome: "Formal proof using SAS or ASA congruence." },
    { id: "math-10-7-a3", title: "Circle Geometry", type: "investigate", instruction: "Investigate: The angle at the centre is twice the angle at the circumference. Draw 3 examples with different positions. Measure to verify. Attempt a proof using isosceles triangles.", expectedOutcome: "Examples drawn and measured with proof attempt." }
  ] },
  { id: "math-10-8", code: "AC9M10SP01", yearLevel: "Year 10", subject: "Mathematics", strand: "Statistics", title: "Compare data distributions and evaluate statistical reports", description: "Students compare data sets using box plots, histograms, and summary statistics, and evaluate media reports.", explanation: "Students create and interpret box plots (five-number summary), compare distributions, and critically evaluate statistical claims in media.", successLooksLike: ["Can create and interpret box plots", "Can compare distributions using multiple representations", "Can evaluate statistical claims in media", "Can identify appropriate vs inappropriate conclusions"], activities: [
    { id: "math-10-8-a1", title: "Box Plot Comparison", type: "draw", instruction: "Create box plots for: Class A: 45,52,58,62,65,68,70,72,75,78,80,82,85,88,95. Class B: 30,42,55,60,62,65,68,70,72,75,78,80,85,90,98. Compare: centre, spread, and shape.", expectedOutcome: "Two correct box plots with detailed comparison." },
    { id: "math-10-8-a2", title: "Statistical Literacy", type: "research", instruction: "Find 3 statistical claims in news articles. For each: What data was used? Is the conclusion valid? What questions would you ask? What additional data would help?", expectedOutcome: "Three analysed claims with critical questions." },
    { id: "math-10-8-a3", title: "Comparative Study", type: "investigate", instruction: "Design and conduct a study comparing two groups (e.g. exercise vs non-exercise study habits). Use appropriate graphs and statistics. Write a conclusion with limitations.", expectedOutcome: "Complete comparative study with appropriate analysis." }
  ] },
  { id: "math-10-9", code: "AC9M10P01", yearLevel: "Year 10", subject: "Mathematics", strand: "Probability", title: "Describe the results of two- and three-step chance experiments using probabilities", description: "Students calculate probabilities for multi-step experiments, conditional probability, and use simulations.", explanation: "Students work with complex probability scenarios including conditional probability, independence, and use technology for simulations.", successLooksLike: ["Can calculate multi-step probabilities", "Understands conditional probability", "Can use simulations to estimate probabilities", "Can apply probability to real-world decision making"], activities: [
    { id: "math-10-9-a1", title: "Conditional Probability", type: "solve", instruction: "In a class of 30: 18 play sport, 12 play music, 5 play both. Find: P(sport), P(music|sport), P(sport|music), P(neither). Draw a Venn diagram.", expectedOutcome: "Correct Venn diagram and probabilities." },
    { id: "math-10-9-a2", title: "Three-Step Experiment", type: "paper-practice", instruction: "A bag has 3 red and 2 blue. Three drawn without replacement. Use a tree diagram to find: P(all red), P(exactly 2 red), P(at least 1 blue), P(alternating colours starting red).", expectedOutcome: "Correct tree diagram and probabilities." },
    { id: "math-10-9-a3", title: "Monty Hall Problem", type: "investigate", instruction: "Investigate the Monty Hall problem: 3 doors, 1 prize. You choose, host opens an empty door. Should you switch? Design a simulation (50 trials each for switching and staying). What do you find?", expectedOutcome: "Simulation showing switching wins ≈⅔ of the time, with explanation." }
  ] }
];

export const allMathStandards: Standard[] = [
  ...mathFoundation,
  ...mathYear1,
  ...mathYear2,
  ...mathYear3,
  ...mathYear4,
  ...mathYear5,
  ...mathYear6,
  ...mathYear7,
  ...mathYear8,
  ...mathYear9,
  ...mathYear10,
];
