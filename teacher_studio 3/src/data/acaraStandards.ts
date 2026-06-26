import { mathFoundation, mathYear1, mathYear2, mathYear3, mathYear4, mathYear5, mathYear6 } from "./mathStandardsF6";
import { engFoundation, engYear1, engYear2, engYear3, engYear4, engYear5, engYear6 } from "./englishStandardsF6";
import { acaraV9Y1to3 } from "./acaraV9Y1to3";
import { acaraV9Y4to6 } from "./acaraV9Y4to6";
import { acaraV9Y7to9 } from "./acaraV9Y7to9";
import { acaraV9FoundationY10 } from "./acaraV9FoundationY10";
import { acaraV9MathsMissingStrands } from "./acaraV9MathsMissingStrands";

export interface Activity {
  id: string;
  title: string;
  type: "paper-practice" | "explain" | "draw" | "investigate" | "write" | "solve" | "create" | "discuss" | "research";
  instruction: string;
  hint?: string;
  expectedOutcome: string;
}

export interface Standard {
  id: string;
  code: string;
  yearLevel: string;
  subject: "Mathematics" | "English" | "Science";
  strand: string;
  title: string;
  description: string;
  explanation: string;
  successLooksLike: string[];
  activities: Activity[];
}

// ─── MATHEMATICS (Foundation–Year 6 imported from mathStandardsF6.ts) ────────
// ─── MATHEMATICS (Year 7–10 inline) ─────────────────────────────────────────
const mathYear7: Standard[] = [
  {
    id: "math-7-1",
    code: "AC9M7N01",
    yearLevel: "Year 7",
    subject: "Mathematics",
    strand: "Number",
    title: "Describe the relationship between perfect squares and square roots",
    description: "Students investigate perfect squares, square roots, and apply them to area problems.",
    explanation: "A perfect square is a number that results from multiplying an integer by itself: 1, 4, 9, 16, 25, 36... The square root is the reverse — √25 = 5 because 5 × 5 = 25. Students connect this to area: a square with side length 5 has area 25, so the side length of a square with area 25 is √25 = 5.",
    successLooksLike: [
      "Can list perfect squares to at least 144",
      "Can find square roots of perfect squares",
      "Can explain the relationship between squaring and square rooting",
      "Can apply to area problems involving squares"
    ],
    activities: [
      {
        id: "math-7-1-a1",
        title: "Perfect Square Table",
        type: "paper-practice",
        instruction: "Create a table of perfect squares from 1² to 15². For each, draw a small square showing the dimensions (e.g. a 3×3 grid for 9). Then answer: √81=? √144=? √196=? What is 13²?",
        expectedOutcome: "Complete table with visual squares and correct square root answers."
      },
      {
        id: "math-7-1-a2",
        title: "Square Root Problems",
        type: "solve",
        instruction: "A square garden has an area of 64 m². What is the side length?\nA square tile has an area of 225 cm². What is its side length?\nIf you double the side length of a square, what happens to its area? Show with numbers.",
        expectedOutcome: "8m, 15cm, and the insight that doubling side length quadruples area."
      },
      {
        id: "math-7-1-a3",
        title: "Between Which Two?",
        type: "solve",
        instruction: "√50 is between which two whole numbers? Explain your reasoning.\nDo the same for: √20, √75, √110, √200.\nFor each, say which perfect square it's closest to.",
        hint: "Find the perfect squares on either side. √50 is between √49=7 and √64=8.",
        expectedOutcome: "Correct identification of bounding integers for each square root."
      }
    ]
  },
  {
    id: "math-7-2",
    code: "AC9M7A01",
    yearLevel: "Year 7",
    subject: "Mathematics",
    strand: "Algebra",
    title: "Create algebraic expressions and evaluate them by substitution",
    description: "Students represent situations with algebraic expressions and evaluate by substituting values for variables.",
    explanation: "Algebra uses letters to represent unknown or changing values. Students learn to translate words into expressions: 'three more than a number' becomes n + 3, 'double a number minus 5' becomes 2n − 5. They evaluate expressions by replacing the variable with a number.",
    successLooksLike: [
      "Can write algebraic expressions from word descriptions",
      "Can evaluate expressions by substituting given values",
      "Understands that a variable represents a number that can change",
      "Can simplify expressions by collecting like terms"
    ],
    activities: [
      {
        id: "math-7-2-a1",
        title: "Words to Algebra",
        type: "solve",
        instruction: "Write an algebraic expression for each:\n(a) Five more than x\n(b) Three times a number n\n(c) A number decreased by 7\n(d) Half of a number plus 4\n(e) The cost of p pens at $2 each\n(f) The perimeter of a square with side length s",
        expectedOutcome: "Correct expressions: x+5, 3n, n-7, n/2+4, 2p, 4s."
      },
      {
        id: "math-7-2-a2",
        title: "Substitution Practice",
        type: "solve",
        instruction: "If a = 3, b = 5, and c = 2, find:\n(a) 4a + b = \n(b) 3b - 2c = \n(c) a² + b = \n(d) 2(a + c) = \n(e) ab - c² = \n(f) (a + b + c) ÷ 2 =",
        expectedOutcome: "Correct evaluations: 17, 11, 14, 10, 11, 5."
      },
      {
        id: "math-7-2-a3",
        title: "Expression Builder",
        type: "write",
        instruction: "Create a real-life scenario for each expression and explain what the variable represents:\n(a) 15n (b) 2l + 2w (c) 100 - 5x\nThen create 3 of your own expressions with real-life meanings.",
        expectedOutcome: "Meaningful contexts (e.g. 15n = cost of n items at $15 each) with original expressions."
      }
    ]
  }
];

const mathYear8: Standard[] = [
  {
    id: "math-8-1",
    code: "AC9M8N01",
    yearLevel: "Year 8",
    subject: "Mathematics",
    strand: "Number",
    title: "Use the 4 operations with integers",
    description: "Students extend operations to include negative numbers and understand integer arithmetic.",
    explanation: "Students learn to add, subtract, multiply, and divide with negative numbers. Key rules: adding a negative is like subtracting, subtracting a negative is like adding, and when multiplying/dividing, same signs give positive, different signs give negative. Number lines help visualise movement in both directions.",
    successLooksLike: [
      "Can add and subtract positive and negative integers",
      "Can multiply and divide integers, applying sign rules",
      "Can order integers on a number line",
      "Can solve problems involving negative numbers in context (temperature, debt)"
    ],
    activities: [
      {
        id: "math-8-1-a1",
        title: "Integer Operations",
        type: "solve",
        instruction: "Solve without a calculator:\n-8 + 5 = \n-3 - (-7) = \n4 × (-6) = \n(-5) × (-3) = \n-24 ÷ 8 = \n(-36) ÷ (-9) = \n-2 + (-8) - (-3) = \nDraw a number line to verify your first three answers.",
        expectedOutcome: "Correct answers: -3, 4, -24, 15, -3, 4, -7 with number line verification."
      },
      {
        id: "math-8-1-a2",
        title: "Temperature Challenge",
        type: "paper-practice",
        instruction: "At midnight the temperature was -8°C. By 6am it dropped 5°C. By noon it rose 17°C. By 6pm it dropped 9°C. Write an expression for each change and find the temperature at each time. Draw a vertical number line showing the journey.",
        expectedOutcome: "Correct calculations: -13°C, 4°C, -5°C with visual number line."
      },
      {
        id: "math-8-1-a3",
        title: "Sign Rules Investigation",
        type: "investigate",
        instruction: "Complete the multiplication grid for -3, -2, -1, 0, 1, 2, 3 (a 7×7 grid). Shade positive answers one colour and negative answers another. What pattern do you see? Write the sign rules in your own words.",
        expectedOutcome: "Completed grid with quadrant pattern showing sign rules clearly stated."
      }
    ]
  },
  {
    id: "math-8-2",
    code: "AC9M8A01",
    yearLevel: "Year 8",
    subject: "Mathematics",
    strand: "Algebra",
    title: "Create and solve linear equations",
    description: "Students form and solve linear equations involving one variable, including with variables on both sides.",
    explanation: "A linear equation is a statement that two expressions are equal, like 3x + 5 = 20. To solve, students use inverse operations to isolate the variable: undo addition with subtraction, undo multiplication with division. They learn to check solutions by substituting back.",
    successLooksLike: [
      "Can solve one-step and two-step equations",
      "Can solve equations with variables on both sides",
      "Can form equations from word problems",
      "Can verify solutions by substitution"
    ],
    activities: [
      {
        id: "math-8-2-a1",
        title: "Equation Solving",
        type: "solve",
        instruction: "Solve each equation, showing every step:\n(a) 5x + 3 = 28\n(b) 4(x - 2) = 20\n(c) 3x + 7 = x + 15\n(d) 2(x + 3) = 5x - 9\nCheck each answer by substituting back.",
        expectedOutcome: "Correct solutions (5, 7, 4, 5) with clear working and verification."
      },
      {
        id: "math-8-2-a2",
        title: "Form and Solve",
        type: "write",
        instruction: "Write an equation for each problem, then solve it:\n(a) I think of a number, multiply by 3, and add 7. The answer is 31.\n(b) A rectangle is 5cm longer than it is wide. Its perimeter is 42cm.\n(c) Two friends have 85 marbles together. One has 13 more than the other.",
        expectedOutcome: "Correct equations (3x+7=31, 2(x+5)+2x=42, x+(x+13)=85) with solutions."
      },
      {
        id: "math-8-2-a3",
        title: "Equation Balance",
        type: "draw",
        instruction: "Draw a balance scale for each equation. Show what's on each side, then show the steps to solve by removing/adding the same thing to both sides:\n2x + 4 = 12\n3x - 1 = x + 7",
        expectedOutcome: "Visual balance representations showing inverse operations applied equally to both sides."
      }
    ]
  }
];

const mathYear9: Standard[] = [
  {
    id: "math-9-1",
    code: "AC9M9A02",
    yearLevel: "Year 9",
    subject: "Mathematics",
    strand: "Algebra",
    title: "Expand and factorise algebraic expressions",
    description: "Students expand binomial products and factorise algebraic expressions using various techniques.",
    explanation: "Expanding means removing brackets: (x+3)(x+5) = x² + 8x + 15. Factorising is the reverse — putting expressions back into brackets. Students learn to expand using FOIL or the distributive law, and factorise by finding common factors, difference of two squares, and trinomials.",
    successLooksLike: [
      "Can expand single brackets (e.g. 3(x + 4) = 3x + 12)",
      "Can expand binomial products (e.g. (x+2)(x+5))",
      "Can factorise by taking out common factors",
      "Can factorise simple trinomials"
    ],
    activities: [
      {
        id: "math-9-1-a1",
        title: "Expanding Practice",
        type: "solve",
        instruction: "Expand and simplify:\n(a) 5(2x - 3)\n(b) -2(4x + 1)\n(c) (x + 3)(x + 7)\n(d) (x - 4)(x + 6)\n(e) (2x + 1)(x - 3)\n(f) (x + 5)²",
        expectedOutcome: "Correct expansions: 10x-15, -8x-2, x²+10x+21, x²+2x-24, 2x²-5x-3, x²+10x+25."
      },
      {
        id: "math-9-1-a2",
        title: "Factorising",
        type: "solve",
        instruction: "Factorise completely:\n(a) 6x + 18\n(b) x² - 9\n(c) x² + 7x + 12\n(d) x² - 5x - 14\n(e) 2x² + 10x\n(f) x² - 8x + 16",
        expectedOutcome: "Correct factorisations: 6(x+3), (x+3)(x-3), (x+3)(x+4), (x-7)(x+2), 2x(x+5), (x-4)²."
      },
      {
        id: "math-9-1-a3",
        title: "Area Model",
        type: "draw",
        instruction: "Draw area model rectangles to show:\n(x+2)(x+5) — divide rectangle into 4 parts, label each, then add them up.\nDo the same for (x+3)(x-1). Explain how the diagram shows why expanding works.",
        expectedOutcome: "Area models with correct labelling showing the four partial products."
      }
    ]
  },
  {
    id: "math-9-2",
    code: "AC9M9M01",
    yearLevel: "Year 9",
    subject: "Mathematics",
    strand: "Measurement",
    title: "Solve problems involving the surface area and volume of right prisms",
    description: "Students calculate surface area and volume of prisms and cylinders and solve related problems.",
    explanation: "Volume of a prism = area of cross-section × height. Surface area = sum of all faces. For cylinders: V = πr²h, SA = 2πr² + 2πrh. Students draw nets to find surface area and use formulas for volume. They solve practical problems involving capacity and material usage.",
    successLooksLike: [
      "Can calculate volume of rectangular prisms, triangular prisms, and cylinders",
      "Can calculate surface area by drawing nets or using formulas",
      "Can solve practical problems involving volume and surface area",
      "Can convert between volume units and capacity (cm³ to mL)"
    ],
    activities: [
      {
        id: "math-9-2-a1",
        title: "Volume Calculations",
        type: "solve",
        instruction: "Calculate the volume of:\n(a) A rectangular prism: l=8cm, w=5cm, h=3cm\n(b) A triangular prism: triangle base=6cm, triangle height=4cm, prism length=10cm\n(c) A cylinder: r=7cm, h=12cm (use π=3.14)\nConvert each answer to mL.",
        expectedOutcome: "Correct volumes: 120cm³, 120cm³, 1846.32cm³ with correct mL conversions."
      },
      {
        id: "math-9-2-a2",
        title: "Net Drawing",
        type: "draw",
        instruction: "Draw the net of: (a) a triangular prism (b) a cylinder. Label all dimensions on your nets. Calculate the surface area of each using the nets.",
        hint: "A cylinder's net is two circles and a rectangle. The rectangle's width equals the circle's circumference!",
        expectedOutcome: "Accurate nets with all faces labelled and surface areas calculated correctly."
      },
      {
        id: "math-9-2-a3",
        title: "Design Challenge",
        type: "create",
        instruction: "Design a container that holds exactly 1 litre (1000 cm³). It can be any prism or cylinder. Draw it with dimensions, calculate the volume to prove it's 1L, and calculate how much cardboard (surface area) you'd need to make it. Can you find the shape that uses the LEAST cardboard?",
        expectedOutcome: "A valid design with volume = 1000cm³ and surface area calculated."
      }
    ]
  }
];

const mathYear10: Standard[] = [
  {
    id: "math-10-1",
    code: "AC9M10A01",
    yearLevel: "Year 10",
    subject: "Mathematics",
    strand: "Algebra",
    title: "Expand and factorise monic and non-monic quadratic expressions",
    description: "Students expand and factorise more complex quadratic expressions and solve quadratic equations.",
    explanation: "Building on Year 9, students now factorise trinomials where the leading coefficient isn't 1 (non-monic), like 2x² + 7x + 3 = (2x + 1)(x + 3). They also learn the quadratic formula: x = (-b ± √(b²-4ac)) / 2a, and solve quadratic equations by factorising, completing the square, or using the formula.",
    successLooksLike: [
      "Can factorise non-monic quadratics",
      "Can solve quadratic equations by factorising",
      "Can use the quadratic formula",
      "Can determine the number of solutions using the discriminant"
    ],
    activities: [
      {
        id: "math-10-1-a1",
        title: "Non-monic Factorising",
        type: "solve",
        instruction: "Factorise:\n(a) 2x² + 5x + 3\n(b) 3x² - 10x + 8\n(c) 5x² + 13x - 6\n(d) 6x² - x - 2\nUse the 'ac method' or trial and improvement. Show your working.",
        expectedOutcome: "Correct factorisations with clear working shown."
      },
      {
        id: "math-10-1-a2",
        title: "Quadratic Formula",
        type: "solve",
        instruction: "Use the quadratic formula to solve:\n(a) x² + 6x + 5 = 0 (check by factorising)\n(b) 2x² - 3x - 2 = 0\n(c) x² + 4x + 1 = 0 (leave in surd form)\n(d) x² + 2x + 5 = 0 (what happens?)\nFor each, state the discriminant and how many solutions there are.",
        expectedOutcome: "Correct solutions with discriminant analysis (positive=2 solutions, zero=1, negative=0)."
      },
      {
        id: "math-10-1-a3",
        title: "Quadratic Word Problems",
        type: "write",
        instruction: "Form and solve:\n(a) The product of two consecutive numbers is 72. Find the numbers.\n(b) A rectangle's length is 5 more than its width. Its area is 150cm². Find the dimensions.\n(c) A ball is thrown upward. Its height h = -5t² + 20t + 2. When does it hit the ground?",
        expectedOutcome: "Correct equations formed and solved with solutions verified in context."
      }
    ]
  },
  {
    id: "math-10-2",
    code: "AC9M10ST01",
    yearLevel: "Year 10",
    subject: "Mathematics",
    strand: "Statistics",
    title: "Compare data distributions using back-to-back stem-and-leaf plots and histograms",
    description: "Students construct and interpret data displays to compare distributions including measures of centre and spread.",
    explanation: "Students learn to compare two data sets using back-to-back stem-and-leaf plots and parallel box plots. They describe shape (symmetric, skewed), centre (mean, median, mode), and spread (range, interquartile range). They draw conclusions about the data and justify them with statistical evidence.",
    successLooksLike: [
      "Can construct back-to-back stem-and-leaf plots",
      "Can calculate mean, median, mode, and range for data sets",
      "Can construct and interpret box plots",
      "Can compare distributions and draw conclusions"
    ],
    activities: [
      {
        id: "math-10-2-a1",
        title: "Stem-and-Leaf Comparison",
        type: "paper-practice",
        instruction: "Class A test scores: 65, 72, 78, 81, 85, 88, 91, 92, 95, 98\nClass B test scores: 55, 60, 68, 71, 74, 76, 79, 83, 86, 90\nCreate a back-to-back stem-and-leaf plot. Calculate mean, median, and range for each class. Which class performed better? Justify your answer.",
        expectedOutcome: "Correct plot with accurate statistics and justified comparison."
      },
      {
        id: "math-10-2-a2",
        title: "Box Plot Construction",
        type: "draw",
        instruction: "For each data set, find the five-number summary (min, Q1, median, Q3, max) and draw box plots on the same scale:\nSet A: 12, 15, 18, 22, 24, 27, 30, 33, 35, 40\nSet B: 20, 21, 23, 25, 26, 28, 29, 30, 31, 32\nDescribe the shape and spread of each distribution.",
        expectedOutcome: "Correct five-number summaries, parallel box plots, and insightful comparison."
      },
      {
        id: "math-10-2-a3",
        title: "Data Investigation",
        type: "research",
        instruction: "Record the daily high temperature for your area over the past 10 days and 10 days from the same period last year (or estimate). Compare using a back-to-back stem-and-leaf plot and calculate summary statistics. Write a paragraph comparing the two periods.",
        expectedOutcome: "Real data collected, displayed, analysed, and compared with written conclusion."
      }
    ]
  }
];

// ─── ENGLISH (Foundation–Year 6 imported from englishStandardsF6.ts) ────────

const englishYear7to10: Standard[] = [
  {
    id: "eng-7-1",
    code: "AC9E7LA06",
    yearLevel: "Year 7",
    subject: "English",
    strand: "Language",
    title: "Analyse how point of view is generated through language and visual choices",
    description: "Students understand how authors use language, images, and structural choices to position readers and create particular viewpoints.",
    explanation: "Every text has a point of view — the perspective from which the story is told or the argument is made. Authors use specific techniques to influence how we think and feel: word choice (using 'freedom fighter' vs 'rebel'), first vs third person, inclusive language ('we all know...'), imagery, and emphasis. Understanding these choices helps us read critically.",
    successLooksLike: [
      "Can identify the point of view in a text",
      "Can explain how word choice creates a particular impression",
      "Can compare how two texts present the same topic differently",
      "Can identify persuasive techniques and their intended effect"
    ],
    activities: [
      {
        id: "eng-7-1-a1",
        title: "Word Choice Analysis",
        type: "paper-practice",
        instruction: "Rewrite this sentence 3 times, changing the word choice to create different impressions of the dog:\n'The dog came towards us.'\nVersion 1: Make the dog seem friendly\nVersion 2: Make the dog seem scary\nVersion 3: Make the dog seem sad\nUnderline the words that created each impression.",
        expectedOutcome: "Three distinct versions showing how word choice shapes reader perception."
      },
      {
        id: "eng-7-1-a2",
        title: "Two Perspectives",
        type: "write",
        instruction: "Write two short paragraphs about the same event — a student arriving late to school:\nParagraph 1: From the student's perspective (sympathetic)\nParagraph 2: From the teacher's perspective (unsympathetic)\nAnnotate the techniques you used in each to create that viewpoint.",
        expectedOutcome: "Two contrasting pieces with annotated language choices showing understanding of positioning."
      },
      {
        id: "eng-7-1-a3",
        title: "Media Comparison",
        type: "research",
        instruction: "Find two articles or texts about the same topic (e.g. screen time, school uniforms). Create a comparison table:\n- What is the point of view?\n- What words reveal this?\n- What information is included/left out?\n- How does the author try to make you agree?\nWrite a paragraph explaining which text is more convincing and why.",
        expectedOutcome: "Detailed comparison showing critical analysis of two texts with justified conclusion."
      }
    ]
  },
  {
    id: "eng-8-1",
    code: "AC9E8LY02",
    yearLevel: "Year 8",
    subject: "English",
    strand: "Literacy",
    title: "Analyse and evaluate how authors construct texts to influence readers",
    description: "Students analyse how language features, text structures, and visual elements work together to influence audiences.",
    explanation: "At this level, students dig deeper into how texts work on us. They examine rhetorical devices (repetition, rule of three, rhetorical questions), appeals to emotion vs logic, use of evidence and anecdote, tone and register. They evaluate how effectively authors achieve their purpose.",
    successLooksLike: [
      "Can identify and name specific rhetorical devices",
      "Can explain the intended effect of language choices",
      "Can evaluate the effectiveness of persuasive techniques",
      "Can write analytical paragraphs using PEEL structure (Point, Evidence, Explanation, Link)"
    ],
    activities: [
      {
        id: "eng-8-1-a1",
        title: "Rhetoric Toolkit",
        type: "paper-practice",
        instruction: "Create a study sheet for these techniques with a definition and example of each:\n1. Rhetorical question\n2. Repetition\n3. Emotive language\n4. Anecdote\n5. Statistics/evidence\n6. Inclusive language ('we', 'our')\n7. Rule of three\n8. Hyperbole\nThen find 3 of these in a real advertisement or article.",
        expectedOutcome: "Accurate definitions, clear examples, and techniques identified in real texts."
      },
      {
        id: "eng-8-1-a2",
        title: "PEEL Paragraphs",
        type: "write",
        instruction: "Write 2 PEEL paragraphs analysing a text you've read:\nP - Point: What technique does the author use?\nE - Evidence: Quote from the text\nE - Explanation: How does this technique affect the reader?\nL - Link: How does this help achieve the author's purpose?\nUse different techniques in each paragraph.",
        expectedOutcome: "Two well-structured PEEL paragraphs with accurate analysis and textual evidence."
      },
      {
        id: "eng-8-1-a3",
        title: "Persuasive Pitch",
        type: "create",
        instruction: "Write a persuasive letter (200-300 words) arguing for a change at your school. Deliberately use at least 5 different rhetorical devices. After writing, annotate your letter by labelling each technique in the margin and explaining why you chose it.",
        expectedOutcome: "Effective persuasive writing with at least 5 annotated techniques showing intentional craft."
      }
    ]
  },
  {
    id: "eng-9-1",
    code: "AC9E9LE04",
    yearLevel: "Year 9",
    subject: "English",
    strand: "Literature",
    title: "Analyse texts from different contexts and explain how they reflect or challenge societal values",
    description: "Students analyse how texts from different times, places, and cultures represent ideas, attitudes, and values.",
    explanation: "Every text is a product of its time and culture. Students examine how texts reflect the values, attitudes, and beliefs of the society they were created in — and how they might challenge or question those values. They consider issues of representation, power, gender, race, and class in texts.",
    successLooksLike: [
      "Can identify the social/cultural context of a text",
      "Can explain how context influences meaning",
      "Can identify values reflected or challenged in a text",
      "Can compare how different texts represent similar themes"
    ],
    activities: [
      {
        id: "eng-9-1-a1",
        title: "Context Analysis",
        type: "write",
        instruction: "Choose a text you've studied. Write about:\n1. When and where was it created? (context)\n2. What values or beliefs from that time are reflected in it?\n3. Does it support or challenge those values?\n4. Would this text be received differently today? Why?\nUse specific examples from the text.",
        expectedOutcome: "Thoughtful analysis connecting text to context with specific textual evidence."
      },
      {
        id: "eng-9-1-a2",
        title: "Character as Symbol",
        type: "paper-practice",
        instruction: "Choose a character from a text you've studied. Create a character web showing:\n- Centre: Character name and brief description\n- Branch 1: What values/attitudes do they represent?\n- Branch 2: How does the author position us to view them? (sympathetic? critical?)\n- Branch 3: What social group or idea might they symbolise?\n- Branch 4: Quotes that reveal their values\nWrite a paragraph explaining what this character reveals about the author's views.",
        expectedOutcome: "Detailed character web with analytical paragraph showing understanding of representation."
      },
      {
        id: "eng-9-1-a3",
        title: "Then vs Now",
        type: "write",
        instruction: "Take a scene or passage from an older text. Rewrite it from a modern perspective, changing elements that reflect outdated values or attitudes. Then write a reflection (150 words) explaining:\n- What you changed and why\n- What the differences reveal about how values have changed\n- Whether anything from the original still resonates today",
        expectedOutcome: "Creative rewriting with thoughtful reflection on changing societal values."
      }
    ]
  },
  {
    id: "eng-10-1",
    code: "AC9E10LE05",
    yearLevel: "Year 10",
    subject: "English",
    strand: "Literature",
    title: "Create literary texts that reflect on issues and represent perspectives",
    description: "Students create sustained literary texts that experiment with language features, text structures, and ideas.",
    explanation: "At Year 10, students create sophisticated original texts that explore themes and represent different perspectives. They experiment with narrative voice, structure (non-linear, multiple perspectives), figurative language, and symbolism. Their creative work shows awareness of how craft choices affect meaning and reader response.",
    successLooksLike: [
      "Can write sustained creative pieces (narratives, poems, scripts) with a clear theme",
      "Can experiment with narrative structure and voice",
      "Can use figurative language purposefully",
      "Can represent different perspectives authentically",
      "Can reflect on their own creative choices"
    ],
    activities: [
      {
        id: "eng-10-1-a1",
        title: "Dual Perspective Narrative",
        type: "create",
        instruction: "Write a short story (400-500 words) that tells the same event from two different perspectives. Each perspective should be a separate section. Use techniques like:\n- Different voices/vocabulary for each character\n- Contrasting interpretations of the same events\n- Structural choices that highlight the differences\nWrite a 100-word reflection on your craft choices.",
        expectedOutcome: "A polished dual-narrative with distinct voices and a reflective commentary on craft."
      },
      {
        id: "eng-10-1-a2",
        title: "Extended Metaphor Poem",
        type: "create",
        instruction: "Write a poem (16-24 lines) built around a single extended metaphor about an issue that matters to you (identity, belonging, inequality, environment, etc.). Use at least 3 different poetic devices: imagery, symbolism, repetition, enjambment, or juxtaposition. Annotate your poem explaining each technique.",
        expectedOutcome: "A sustained poem with consistent extended metaphor, varied techniques, and thoughtful annotations."
      },
      {
        id: "eng-10-1-a3",
        title: "Monologue Performance Piece",
        type: "create",
        instruction: "Write a dramatic monologue (300-400 words) from the perspective of a character whose viewpoint is different from your own. This might be someone from a different time, culture, or circumstance. Include:\n- A clear sense of who is speaking and to whom\n- Subtext (what the character doesn't say but implies)\n- A turning point or moment of realisation\nWrite director's notes explaining key choices.",
        expectedOutcome: "An engaging monologue with authentic voice, subtext, and annotated creative decisions."
      }
    ]
  }
];

// ─── SCIENCE ─────────────────────────────────────────────────────────────────

const scienceFoundation: Standard[] = [
  {
    id: "sci-f-1",
    code: "AC9SFU01",
    yearLevel: "Foundation",
    subject: "Science",
    strand: "Science Understanding – Biological Sciences",
    title: "Observe external features of plants and animals and describe observable changes",
    description: "Students observe living things, identify their features, and notice how they change over time.",
    explanation: "Young scientists start by looking carefully at the world around them. They observe that plants have roots, stems, leaves, and flowers. Animals have features like legs, wings, fur, or scales. Living things change — seeds grow into plants, caterpillars become butterflies, puppies grow into dogs. Careful observation is the first step in science!",
    successLooksLike: [
      "Can name external features of familiar plants and animals",
      "Can group animals by features (fur/feathers/scales, legs/no legs)",
      "Can describe changes in living things over time",
      "Can make careful observations and describe what they see"
    ],
    activities: [
      { id: "sci-f-1-a1", title: "Animal Feature Chart", type: "draw", instruction: "Choose 5 animals you know. Draw each one and label their features (eyes, legs, tail, wings, fur, scales, etc.). Then sort them into groups: animals with fur, animals with feathers, animals with scales.", expectedOutcome: "5 animals drawn with features labelled and correctly sorted by body covering." },
      { id: "sci-f-1-a2", title: "Plant Parts", type: "investigate", instruction: "Find a plant (in your garden or a pot plant). Draw it carefully and label: roots (you might not see these), stem, leaves, and flower (if it has one). Write one job each part does. What would happen if the plant had no leaves?", hint: "Roots drink water, stems hold the plant up, leaves catch sunlight, flowers make seeds!", expectedOutcome: "Detailed plant drawing with parts labelled and their functions described." },
      { id: "sci-f-1-a3", title: "Life Cycle Sequence", type: "draw", instruction: "Draw the life cycle of a butterfly in 4 stages: egg → caterpillar → chrysalis → butterfly. Draw arrows between each stage. Write one sentence about what happens at each stage. Can you draw the life cycle of a frog too?", expectedOutcome: "Correct life cycle sequences with descriptions showing understanding of change over time." }
    ]
  },
  {
    id: "sci-f-2",
    code: "AC9SFU02",
    yearLevel: "Foundation",
    subject: "Science",
    strand: "Science Understanding – Biological Sciences",
    title: "Identify the needs of living things",
    description: "Students learn that living things have basic needs including food, water, air, and shelter to survive.",
    explanation: "All living things — animals and plants — need certain things to stay alive. Animals need food, water, air, and shelter. Plants need water, sunlight, air, and soil. Without these needs being met, living things cannot grow or survive. Students explore what happens when a need isn't met.",
    successLooksLike: [
      "Can name the basic needs of animals (food, water, air, shelter)",
      "Can name the basic needs of plants (water, sunlight, air, soil)",
      "Can explain what happens if a need is not met",
      "Can compare the needs of plants and animals"
    ],
    activities: [
      { id: "sci-f-2-a1", title: "Needs of Living Things Poster", type: "draw", instruction: "Draw a poster with two columns: 'What animals need' and 'What plants need'. Draw and label at least 4 things for each. Circle the needs they share.", expectedOutcome: "Accurate identification of animal and plant needs with shared needs identified (water, air)." },
      { id: "sci-f-2-a2", title: "What Would Happen If...?", type: "write", instruction: "Write what would happen:\n1. A plant gets no sunlight for a month\n2. A dog has no water for two days\n3. A fish is taken out of water\n4. A plant gets no water\nDraw one scenario.", expectedOutcome: "Understanding that removing basic needs harms or kills living things." },
      { id: "sci-f-2-a3", title: "Pet Care Plan", type: "create", instruction: "Choose a pet (dog, cat, fish, or rabbit). Make a care plan: What food does it need? How much water? What kind of shelter? What else does it need to be happy and healthy? Draw your pet in its ideal home.", expectedOutcome: "A care plan demonstrating understanding of animal needs." }
    ]
  },
  {
    id: "sci-f-3",
    code: "AC9SFU03",
    yearLevel: "Foundation",
    subject: "Science",
    strand: "Science Understanding – Chemical Sciences",
    title: "Observe and describe the properties of everyday materials",
    description: "Students explore, observe, and describe the properties of familiar objects and the materials they are made from.",
    explanation: "Everything around us is made from materials like wood, plastic, metal, glass, or fabric. Each material has properties — it might be hard, soft, rough, smooth, heavy, light, bendy, or stiff. Scientists observe these properties carefully. By understanding properties, we can choose the best material for a job.",
    successLooksLike: [
      "Can name common materials (wood, plastic, metal, glass, paper, fabric)",
      "Can describe properties using words like hard, soft, rough, smooth, shiny, heavy",
      "Can match objects to the materials they are made from",
      "Can suggest why a material is used for a certain purpose"
    ],
    activities: [
      { id: "sci-f-3-a1", title: "Material Detective", type: "investigate", instruction: "Find 8 objects at home. For each, write: the object, what material it's made from, and describe how it feels (hard/soft, rough/smooth, heavy/light). Make a chart to sort them.", expectedOutcome: "8 objects with materials and properties identified and sorted." },
      { id: "sci-f-3-a2", title: "Material Match", type: "paper-practice", instruction: "Match each object to its material:\nSpoon → ?\nT-shirt → ?\nWindow → ?\nBook → ?\nToy car → ?\nChoices: metal, fabric, glass, paper, plastic\nThen write one property for each material.", expectedOutcome: "Correct matching with relevant properties described." },
      { id: "sci-f-3-a3", title: "Design Challenge", type: "create", instruction: "Design a lunchbox. What materials would you use and why? It needs to: keep food safe, be easy to carry, not break easily, be easy to clean. Draw your design and label the materials.", expectedOutcome: "A practical design with material choices justified by properties." }
    ]
  },
  {
    id: "sci-f-4",
    code: "AC9SFU04",
    yearLevel: "Foundation",
    subject: "Science",
    strand: "Science Understanding – Physical Sciences",
    title: "Observe the way objects move and how movement can be changed",
    description: "Students explore how things move — push, pull, fast, slow — and what affects how they move.",
    explanation: "Things move in different ways — they can slide, roll, bounce, spin, or swing. A push makes things move away from you, and a pull brings things toward you. Forces like gravity pull things down. The harder you push something, the faster it goes. Students investigate how changing the force changes the movement.",
    successLooksLike: [
      "Can describe different types of movement (rolling, sliding, bouncing, spinning)",
      "Understands that pushes and pulls are forces that cause movement",
      "Can explain that bigger pushes make things move faster or further",
      "Can identify forces in everyday situations"
    ],
    activities: [
      { id: "sci-f-4-a1", title: "Movement Survey", type: "investigate", instruction: "Find 6 things that move at home or at school. For each one, describe: How does it move? (roll, slide, swing, spin, bounce) What makes it move? (push, pull, wind, gravity) Draw and label each.", expectedOutcome: "6 moving objects with correct movement type and force identified." },
      { id: "sci-f-4-a2", title: "Push and Pull Sort", type: "paper-practice", instruction: "Sort these actions into PUSH or PULL:\n- Opening a drawer\n- Kicking a ball\n- Pulling a wagon\n- Throwing a ball\n- Opening a door (pulling the handle)\n- Pushing a shopping trolley\nCan you think of 3 more for each?", expectedOutcome: "Correct sorting with additional examples demonstrating understanding." },
      { id: "sci-f-4-a3", title: "Ramp Experiment", type: "investigate", instruction: "Make a ramp with a book. Roll a ball down it. Then stack 2 books and roll again. Then 3 books. Draw what happens each time. Does the ball go further with a higher ramp? Why?", hint: "A higher ramp means a steeper slope, which gives the ball more speed!", expectedOutcome: "Observations showing that steeper ramps cause balls to roll further, with reasoning about force." }
    ]
  },
  {
    id: "sci-f-5",
    code: "AC9SFU05",
    yearLevel: "Foundation",
    subject: "Science",
    strand: "Science Understanding – Earth and Space Sciences",
    title: "Describe daily and seasonal changes in the local environment",
    description: "Students observe and describe changes that happen each day (sunrise, sunset) and with the seasons.",
    explanation: "Every day the sun rises in the morning and sets in the evening, giving us day and night. Over the year, seasons change — summer is hot, autumn is cooler with falling leaves, winter is cold, and spring brings new growth. Weather changes daily too. Scientists observe and record these patterns.",
    successLooksLike: [
      "Can describe the daily pattern of day and night",
      "Can name the four seasons and describe each one",
      "Can describe how weather changes from day to day",
      "Can observe and record weather patterns"
    ],
    activities: [
      { id: "sci-f-5-a1", title: "Seasons Poster", type: "draw", instruction: "Divide a page into 4 sections. Draw a picture showing what the same tree looks like in each season: Summer, Autumn, Winter, Spring. Write 3 words to describe each season.", expectedOutcome: "Four seasonal drawings of a tree showing appropriate changes with descriptive words." },
      { id: "sci-f-5-a2", title: "Weather Diary", type: "investigate", instruction: "For 5 days, draw the weather each day. Is it sunny, cloudy, rainy, or windy? Draw a picture and write the temperature if you can. At the end, write: Which day was the warmest? The coldest? Did the weather change a lot?", expectedOutcome: "5 days of weather observations with comparison and reflection." },
      { id: "sci-f-5-a3", title: "Day and Night", type: "write", instruction: "Write about your day from morning to night:\n- What happens when the sun comes up?\n- What do you do during the day?\n- What happens when the sun goes down?\n- Why is it dark at night?\nDraw a picture of daytime and nighttime.", expectedOutcome: "Understanding of the daily cycle with connection to the sun." }
    ]
  },
  {
    id: "sci-f-6",
    code: "AC9SFH01",
    yearLevel: "Foundation",
    subject: "Science",
    strand: "Science as a Human Endeavour",
    title: "Recognise that science involves exploring and observing the world",
    description: "Students understand that science is about asking questions, looking carefully, and exploring the world around them.",
    explanation: "Science is all about being curious! Scientists ask questions like 'Why?' and 'What if?' and then look carefully to find answers. Even young children can be scientists by observing, wondering, and testing ideas. Science helps us understand the natural world.",
    successLooksLike: [
      "Can explain that scientists observe and ask questions",
      "Can ask scientific questions about the world",
      "Understands that careful observation is important in science",
      "Can describe how science helps us understand nature"
    ],
    activities: [
      { id: "sci-f-6-a1", title: "I Wonder...", type: "write", instruction: "Write 5 'I wonder...' questions about the world. For example: 'I wonder why the sky is blue?' or 'I wonder how birds fly?' Choose your best question and draw a picture about it.", expectedOutcome: "5 genuine curiosity questions showing scientific thinking." },
      { id: "sci-f-6-a2", title: "Be a Scientist", type: "investigate", instruction: "Go outside and sit very still for 5 minutes. Use your senses: What can you SEE? HEAR? SMELL? FEEL? Write or draw 3 observations for each sense. Scientists use all their senses!", expectedOutcome: "Detailed sensory observations showing careful attention to the environment." },
      { id: "sci-f-6-a3", title: "What Does a Scientist Do?", type: "draw", instruction: "Draw a picture of a scientist at work. What are they doing? What tools are they using? Write 3 sentences about what scientists do. Remember — scientists can be anyone!", expectedOutcome: "A drawing and description showing understanding that scientists observe, question, and explore." }
    ]
  },
  {
    id: "sci-f-7",
    code: "AC9SFS01",
    yearLevel: "Foundation",
    subject: "Science",
    strand: "Science Inquiry Skills",
    title: "Pose questions and make predictions based on experiences",
    description: "Students learn to ask testable questions and make predictions about what might happen.",
    explanation: "A prediction is a smart guess about what will happen, based on what you already know. Before doing an experiment, scientists always predict: 'I think the ball will roll further on the smooth floor because it's not bumpy.' Then they test it! Making predictions helps us think like scientists.",
    successLooksLike: [
      "Can ask simple scientific questions",
      "Can make predictions using 'I think... because...'",
      "Can explain the difference between a guess and a prediction",
      "Can test a prediction with a simple experiment"
    ],
    activities: [
      { id: "sci-f-7-a1", title: "Predict and Test", type: "investigate", instruction: "Predict what will happen, then test it:\n1. Will a ball roll further on carpet or tiles?\n2. Will an ice cube melt faster in the sun or shade?\n3. Will a paper plane fly further inside or outside?\nWrite your prediction, then what actually happened.", expectedOutcome: "Predictions with reasoning and results recorded, showing understanding of prediction vs observation." },
      { id: "sci-f-7-a2", title: "Question Maker", type: "write", instruction: "Look around your home. Write 5 questions that start with:\n- What happens when...?\n- Why does...?\n- Which is...?\nFor example: 'What happens when you put a raisin in fizzy water?' Choose one and try to answer it!", expectedOutcome: "5 investigable questions demonstrating curiosity and scientific thinking." },
      { id: "sci-f-7-a3", title: "Sink or Float?", type: "investigate", instruction: "Collect 8 small objects. For each, predict: will it SINK or FLOAT? Write your prediction. Then test each in a bowl of water. Were your predictions correct? Draw a chart showing your results.", hint: "Heavy things don't always sink — think about shape too!", expectedOutcome: "Predictions and results recorded with reflection on accuracy." }
    ]
  },
  {
    id: "sci-f-8",
    code: "AC9SFS02",
    yearLevel: "Foundation",
    subject: "Science",
    strand: "Science Inquiry Skills",
    title: "Use informal measurements to make and compare observations",
    description: "Students use informal units and simple tools to measure and compare things they observe.",
    explanation: "Scientists need to measure things to compare them properly. Before using rulers and scales, young scientists can use informal units — like hand spans, footsteps, or blocks. 'The table is 8 hand spans long' is a measurement! Comparing measurements helps us describe and understand the world.",
    successLooksLike: [
      "Can use informal units (hand spans, footsteps, blocks) to measure length",
      "Can compare two objects and describe which is longer, heavier, or bigger",
      "Can record measurements in a simple chart",
      "Understands why we measure things"
    ],
    activities: [
      { id: "sci-f-8-a1", title: "Hand Span Measurement", type: "investigate", instruction: "Use your hand span to measure 5 things: your desk, a book, a door, a pillow, a chair. Record each in a chart. Which was the longest? The shortest? Would your measurements be the same as a friend's? Why or why not?", expectedOutcome: "5 items measured with comparison and reflection on informal unit variability." },
      { id: "sci-f-8-a2", title: "Weighing Without Scales", type: "investigate", instruction: "Hold two objects, one in each hand. Which is heavier? Compare 6 pairs of objects this way. Sort them from lightest to heaviest. Draw your order and explain how you decided.", expectedOutcome: "6 pairs compared with a justified ordering from lightest to heaviest." },
      { id: "sci-f-8-a3", title: "Measuring Chart", type: "paper-practice", instruction: "Measure the same object (like a book) using 3 different informal units: paper clips, blocks, and hand spans. Record your results in a chart. Why do you get different numbers each time? Which unit gave the biggest number?", expectedOutcome: "Measurements recorded with understanding that smaller units give bigger numbers." }
    ]
  }
];

const scienceYear1to3: Standard[] = [
  {
    id: "sci-1-1",
    code: "AC9S1U01",
    yearLevel: "Year 1",
    subject: "Science",
    strand: "Science Understanding",
    title: "Identify and describe the properties of common materials",
    description: "Students explore everyday materials, describe their properties, and consider their uses.",
    explanation: "Everything is made of materials — wood, metal, plastic, glass, fabric, and more. Each material has properties: it might be hard or soft, rough or smooth, transparent or opaque, flexible or rigid. We choose materials for objects based on their properties. A window needs to be transparent, so we use glass!",
    successLooksLike: [
      "Can name common materials (wood, metal, plastic, glass, fabric, rubber)",
      "Can describe properties (hard, soft, rough, smooth, shiny, dull)",
      "Can explain why specific materials are used for specific purposes",
      "Can group objects by the material they are made from"
    ],
    activities: [
      {
        id: "sci-1-1-a1",
        title: "Material Hunt",
        type: "investigate",
        instruction: "Find 10 objects in your home. For each, write: the object name, what material it's made from, and 2 properties (e.g. Spoon → metal → shiny, hard). Make a tally chart of which material appeared the most.",
        expectedOutcome: "10 objects identified with materials and properties, showing material awareness."
      },
      {
        id: "sci-1-1-a2",
        title: "Property Sort",
        type: "paper-practice",
        instruction: "Draw a table with these headings: Hard, Soft, Transparent, Waterproof. Some objects can go in more than one column! Sort these: glass bottle, teddy bear, raincoat, brick, cling wrap, wooden block, rubber duck, plastic bag.",
        expectedOutcome: "Objects correctly sorted with understanding that items can have multiple properties."
      },
      {
        id: "sci-1-1-a3",
        title: "Best Material Challenge",
        type: "write",
        instruction: "Which material would be BEST for each job? Explain WHY:\n1. An umbrella (needs to keep rain off)\n2. A bridge (needs to be strong)\n3. A window (needs to let light through)\n4. A pillow (needs to be soft)\nThen think: what would happen if a pillow was made of glass? Write about it!",
        expectedOutcome: "Correct material choices with reasoning based on properties."
      }
    ]
  },
  {
    id: "sci-2-1",
    code: "AC9S2U01",
    yearLevel: "Year 2",
    subject: "Science",
    strand: "Science Understanding",
    title: "Describe how different places have different conditions and how plants and animals have features that help them survive",
    description: "Students explore habitats and how living things are adapted to survive in their environments.",
    explanation: "Different places (desert, ocean, rainforest, arctic) have different conditions (hot/cold, wet/dry). Plants and animals have special features (adaptations) that help them survive in their habitat. A cactus has thick stems to store water in the desert. A polar bear has thick fur to stay warm in the arctic. These features help them find food, stay safe, and survive.",
    successLooksLike: [
      "Can describe conditions in different habitats",
      "Can name adaptations of plants and animals",
      "Can explain how adaptations help survival",
      "Can match animals/plants to their habitats and explain why"
    ],
    activities: [
      {
        id: "sci-2-1-a1",
        title: "Habitat Posters",
        type: "draw",
        instruction: "Choose 2 habitats (desert, ocean, rainforest, arctic, grassland). For each, draw the habitat and 3 animals that live there. Label each animal's special features that help it survive. How are the two habitats different?",
        expectedOutcome: "Two detailed habitat drawings with animals and adaptations correctly identified."
      },
      {
        id: "sci-2-1-a2",
        title: "Adaptation Match",
        type: "paper-practice",
        instruction: "Match the adaptation to the reason:\nThick fur → ?\nLong roots → ?\nWebbed feet → ?\nSharp claws → ?\nCamouflage colours → ?\nReasons: swimming, staying warm, reaching deep water, climbing/catching prey, hiding from predators\nFor each, name an animal with that adaptation.",
        expectedOutcome: "Correct matches with real animal examples."
      },
      {
        id: "sci-2-1-a3",
        title: "Design an Animal",
        type: "create",
        instruction: "Choose a habitat (hot desert OR freezing arctic). Design an imaginary animal that could survive there. Draw it and label at least 5 features that help it survive. Write a paragraph explaining how each feature helps. Give your animal a creative name!",
        expectedOutcome: "Creative animal design with scientifically reasonable adaptations explained."
      }
    ]
  },
  {
    id: "sci-3-1",
    code: "AC9S3U02",
    yearLevel: "Year 3",
    subject: "Science",
    strand: "Science Understanding",
    title: "Describe heat and its effects on objects and materials",
    description: "Students investigate how heat is produced, how it transfers, and how it changes the properties of materials.",
    explanation: "Heat is a form of energy that flows from hot things to cold things. When we heat materials, they can change — ice melts, water boils, chocolate melts, bread toasts. Some changes can be reversed (melting ice back to water) and some can't (cooking an egg). Heat transfers through conduction (touching), convection (moving air/water), and radiation (from the sun).",
    successLooksLike: [
      "Can identify sources of heat",
      "Can describe how heat changes materials",
      "Can distinguish reversible and irreversible changes",
      "Can explain that heat flows from hot to cold"
    ],
    activities: [
      {
        id: "sci-3-1-a1",
        title: "Heat Sources List",
        type: "paper-practice",
        instruction: "List 10 sources of heat. Sort them into: natural sources (e.g. the sun) and human-made sources (e.g. a heater). For each, describe what happens to objects near that heat source. Which source is the most important for life on Earth?",
        expectedOutcome: "10 sources correctly sorted with effects described and the sun identified as most important."
      },
      {
        id: "sci-3-1-a2",
        title: "Reversible or Irreversible?",
        type: "investigate",
        instruction: "Sort these heat changes into 'Reversible' and 'Irreversible':\n- Melting ice\n- Cooking an egg\n- Melting chocolate\n- Baking a cake\n- Melting butter\n- Burning wood\n- Boiling water\n- Making toast\nExplain your reasoning for 3 of them.",
        expectedOutcome: "Correct sorting with clear reasoning about why some changes can/can't be undone."
      },
      {
        id: "sci-3-1-a3",
        title: "Heat Transfer Experiment",
        type: "write",
        instruction: "Design an experiment to test: 'Does a metal spoon get hot faster than a plastic spoon when placed in hot water?' Write:\n1. What you predict will happen and why\n2. What you need (materials)\n3. What you will do (method — step by step)\n4. How you will record results\n5. Why this happens (explanation)",
        hint: "You don't need to do the experiment — just design it carefully on paper!",
        expectedOutcome: "A well-structured experiment plan with prediction, materials, method, and explanation."
      }
    ]
  }
];

const scienceYear4to6: Standard[] = [
  {
    id: "sci-4-1",
    code: "AC9S4U01",
    yearLevel: "Year 4",
    subject: "Science",
    strand: "Science Understanding",
    title: "Describe the roles of living things in a habitat and how they depend on each other",
    description: "Students explore food chains, food webs, and the interdependence of living things in ecosystems.",
    explanation: "In every habitat, living things depend on each other. Plants make food from sunlight (producers). Animals eat plants (herbivores/primary consumers) or other animals (carnivores/secondary consumers). Decomposers break down dead things. These feeding relationships form food chains and webs. If one part is removed, the whole system is affected.",
    successLooksLike: [
      "Can construct a food chain with producers and consumers",
      "Can use terms: producer, consumer, herbivore, carnivore, omnivore, decomposer",
      "Can explain what happens if one part of a food chain is removed",
      "Can describe how living things depend on each other"
    ],
    activities: [
      {
        id: "sci-4-1-a1",
        title: "Food Chain Builder",
        type: "draw",
        instruction: "Draw 3 different food chains from 3 different habitats (ocean, rainforest, grassland). Each chain should have at least 4 organisms. Label each as producer, primary consumer, secondary consumer, or top predator. Use arrows to show the direction energy flows.",
        hint: "Energy flows FROM the thing being eaten TO the thing eating it. Arrows show 'energy goes to'.",
        expectedOutcome: "3 correct food chains with proper labels and arrow direction."
      },
      {
        id: "sci-4-1-a2",
        title: "Food Web Connections",
        type: "draw",
        instruction: "Using organisms from a grassland habitat (grass, seeds, grasshopper, mouse, rabbit, snake, hawk, fox, mushroom), draw a food web showing all the feeding connections. Then answer: What would happen to the hawk population if all the snakes disappeared? Explain the chain reaction.",
        expectedOutcome: "A complete food web with correct connections and thoughtful analysis of disruption."
      },
      {
        id: "sci-4-1-a3",
        title: "Ecosystem Roles",
        type: "write",
        instruction: "Create a 'Who Am I?' card for each role in an ecosystem:\n- Producer\n- Herbivore\n- Carnivore\n- Omnivore\n- Decomposer\nEach card should include: what I do, 3 examples of me, why I'm important, what would happen without me.",
        expectedOutcome: "5 complete role cards with accurate information and understanding of interdependence."
      }
    ]
  },
  {
    id: "sci-5-1",
    code: "AC9S5U02",
    yearLevel: "Year 5",
    subject: "Science",
    strand: "Science Understanding",
    title: "Describe the movement of Earth and its relationship to the sun",
    description: "Students investigate Earth's rotation (day/night), revolution (seasons), and the moon's phases.",
    explanation: "Earth rotates on its axis once every 24 hours, causing day and night. It revolves around the sun once every 365.25 days, and the tilt of Earth's axis causes seasons. When Australia tilts towards the sun, it's summer; when it tilts away, it's winter. The moon orbits Earth every 28 days, and we see different amounts of its lit surface (phases).",
    successLooksLike: [
      "Can explain how Earth's rotation causes day and night",
      "Can explain how Earth's tilt and orbit cause seasons",
      "Can name and order the phases of the moon",
      "Can model Earth-sun-moon relationships"
    ],
    activities: [
      {
        id: "sci-5-1-a1",
        title: "Day and Night Diagram",
        type: "draw",
        instruction: "Draw Earth with its axis tilted. Draw the sun on one side. Shade the dark (night) half of Earth. Label day, night, sunrise, and sunset positions. Mark Australia's position and explain whether it's day or night. Draw arrows showing the direction of rotation.",
        expectedOutcome: "Correct diagram showing Earth's rotation with day/night and Australia's position identified."
      },
      {
        id: "sci-5-1-a2",
        title: "Seasons Explanation",
        type: "draw",
        instruction: "Draw Earth in 4 positions around the sun (like a clock: top, right, bottom, left). Show Earth's tilted axis in each position. Label which season each position represents for AUSTRALIA. Explain why December is summer in Australia but winter in England.",
        expectedOutcome: "Correct orbital diagram with seasons labelled and explanation of opposite hemispheres."
      },
      {
        id: "sci-5-1-a3",
        title: "Moon Phase Diary",
        type: "paper-practice",
        instruction: "Draw the 8 phases of the moon in order: new moon, waxing crescent, first quarter, waxing gibbous, full moon, waning gibbous, third quarter, waning crescent. For each, shade the dark part. Explain why we see different amounts of the moon.",
        expectedOutcome: "8 phases correctly drawn and ordered with explanation of reflected sunlight."
      }
    ]
  },
  {
    id: "sci-6-1",
    code: "AC9S6U03",
    yearLevel: "Year 6",
    subject: "Science",
    strand: "Science Understanding",
    title: "Describe how energy can be transformed from one form to another",
    description: "Students explore forms of energy and how energy changes from one form to another in everyday situations.",
    explanation: "Energy comes in many forms: light, heat, sound, electrical, kinetic (movement), potential (stored), and chemical. Energy can't be created or destroyed — it just changes form. A light bulb transforms electrical energy into light and heat. A car engine transforms chemical energy (petrol) into kinetic energy (movement). Understanding energy transformations helps us understand how everything works.",
    successLooksLike: [
      "Can name different forms of energy",
      "Can describe energy transformations in everyday devices",
      "Can create energy transformation diagrams",
      "Understands that energy is conserved (not created or destroyed)"
    ],
    activities: [
      {
        id: "sci-6-1-a1",
        title: "Energy Transformation Maps",
        type: "draw",
        instruction: "Draw energy transformation diagrams (using arrows) for:\n1. A torch: chemical → ___ → ___\n2. A car: ___ → ___ → ___ + ___\n3. Solar panel: ___ → ___\n4. Your body eating food: ___ → ___ + ___\n5. A wind turbine: ___ → ___ → ___\nLabel each form of energy.",
        expectedOutcome: "Correct energy transformation chains with all forms accurately identified."
      },
      {
        id: "sci-6-1-a2",
        title: "Energy Audit",
        type: "investigate",
        instruction: "Walk through your home and list 10 devices/appliances. For each one, identify:\n- What energy goes IN\n- What useful energy comes OUT\n- What wasted energy is produced (usually heat!)\nWhich device do you think wastes the most energy?",
        expectedOutcome: "10 devices analysed with input, useful output, and waste energy identified."
      },
      {
        id: "sci-6-1-a3",
        title: "Design a Machine",
        type: "create",
        instruction: "Design a Rube Goldberg machine (a complicated machine that does something simple) with at least 5 steps. Draw it and label the energy transformation at each step. For example: ball rolls down ramp (potential → kinetic) → hits dominos (kinetic → kinetic) → ...",
        hint: "Use things like balls, ramps, levers, springs, and falling objects.",
        expectedOutcome: "Creative machine design with correct energy transformations identified at each stage."
      }
    ]
  }
];

const scienceYear7to10: Standard[] = [
  {
    id: "sci-7-1",
    code: "AC9S7U04",
    yearLevel: "Year 7",
    subject: "Science",
    strand: "Science Understanding",
    title: "Describe the interaction of forces and their effect on motion",
    description: "Students explore balanced and unbalanced forces, friction, gravity, and their effects on objects' motion.",
    explanation: "Forces are pushes and pulls that can change an object's speed, direction, or shape. When forces are balanced (equal and opposite), an object stays still or keeps moving at the same speed. When forces are unbalanced, the object accelerates, decelerates, or changes direction. Gravity pulls everything toward Earth. Friction opposes motion.",
    successLooksLike: [
      "Can identify forces acting on objects",
      "Can draw force diagrams with arrows showing direction and relative size",
      "Can explain the difference between balanced and unbalanced forces",
      "Can predict how an object will move based on the forces acting on it"
    ],
    activities: [
      {
        id: "sci-7-1-a1",
        title: "Force Diagrams",
        type: "draw",
        instruction: "Draw force diagrams (with labelled arrows) for:\n1. A book sitting on a table (balanced)\n2. A ball falling through air (unbalanced)\n3. A car accelerating on a road\n4. A parachutist falling at constant speed\n5. Two people in a tug-of-war (one side winning)\nFor each, state whether forces are balanced or unbalanced and predict the motion.",
        expectedOutcome: "Correct force diagrams with appropriate arrow sizes and motion predictions."
      },
      {
        id: "sci-7-1-a2",
        title: "Friction Investigation Plan",
        type: "write",
        instruction: "Design an experiment to test: 'How does surface type affect friction?'\nWrite: Aim, Hypothesis, Variables (independent, dependent, controlled), Materials, Method (step-by-step), Results table design, and Expected results. Explain why friction is important in everyday life (give 3 examples).",
        expectedOutcome: "Complete experiment design with correct variables and practical understanding of friction."
      },
      {
        id: "sci-7-1-a3",
        title: "Newton's Laws in Real Life",
        type: "paper-practice",
        instruction: "For each scenario, explain what's happening using forces:\n1. Why does a seatbelt keep you safe?\n2. Why is it harder to push a heavy box than a light one?\n3. Why does a ball eventually stop rolling on grass?\n4. Why do skydivers reach a maximum speed?\nUse the terms: force, friction, gravity, acceleration, balanced, unbalanced.",
        expectedOutcome: "Clear explanations using correct force terminology for all scenarios."
      }
    ]
  },
  {
    id: "sci-8-1",
    code: "AC9S8U05",
    yearLevel: "Year 8",
    subject: "Science",
    strand: "Science Understanding",
    title: "Explain how the structure of cells relates to their function",
    description: "Students investigate cell structure, comparing plant and animal cells, and relating organelle structure to function.",
    explanation: "All living things are made of cells. Animal cells have a cell membrane, cytoplasm, nucleus, mitochondria, and ribosomes. Plant cells have all of these PLUS a cell wall, chloroplasts, and a large vacuole. Each organelle has a specific job: the nucleus controls the cell, mitochondria provide energy, chloroplasts make food from sunlight.",
    successLooksLike: [
      "Can draw and label plant and animal cells",
      "Can describe the function of each organelle",
      "Can compare plant and animal cells",
      "Can explain how organelle structure relates to function"
    ],
    activities: [
      {
        id: "sci-8-1-a1",
        title: "Cell Diagrams",
        type: "draw",
        instruction: "Draw a large, detailed diagram of: (a) an animal cell and (b) a plant cell. Label all organelles in each. Create a comparison table listing organelles in the left column and ticking which cell type has each. Why do plant cells have chloroplasts but animal cells don't?",
        expectedOutcome: "Accurate, detailed cell diagrams with correct labels and insightful comparison."
      },
      {
        id: "sci-8-1-a2",
        title: "Organelle Function Cards",
        type: "paper-practice",
        instruction: "Create a study card for each organelle: Nucleus, Cell membrane, Cytoplasm, Mitochondria, Ribosomes, Cell wall, Chloroplasts, Vacuole. Each card needs:\n- Name and drawing\n- 'I am found in: plant / animal / both'\n- 'My job is:'\n- 'I am like a ___ in a factory because...' (analogy)",
        expectedOutcome: "8 complete cards with accurate information and creative, accurate analogies."
      },
      {
        id: "sci-8-1-a3",
        title: "Cell City Analogy",
        type: "create",
        instruction: "Imagine a cell is a city. Write a description matching each organelle to a part of the city:\nNucleus = ? (city hall? hospital?)\nMitochondria = ?\nCell membrane = ?\nRibosomes = ?\nCytoplasm = ?\nExplain each analogy in a sentence. Then draw your 'cell city' and label it.",
        expectedOutcome: "Creative city analogy with scientifically accurate parallels drawn and illustrated."
      }
    ]
  },
  {
    id: "sci-9-1",
    code: "AC9S9U04",
    yearLevel: "Year 9",
    subject: "Science",
    strand: "Science Understanding",
    title: "Describe the structure of atoms and how they form ions and molecules",
    description: "Students explore atomic structure (protons, neutrons, electrons), ions, and how atoms bond to form molecules.",
    explanation: "Atoms are made of protons (+) and neutrons (no charge) in the nucleus, with electrons (-) orbiting in shells. The number of protons defines the element. Atoms can gain or lose electrons to become ions (charged particles). Atoms bond together to form molecules — by sharing electrons (covalent) or transferring electrons (ionic).",
    successLooksLike: [
      "Can draw atomic structure diagrams for elements up to 20",
      "Can calculate number of protons, neutrons, and electrons",
      "Can explain how ions form",
      "Can distinguish between ionic and covalent bonding"
    ],
    activities: [
      {
        id: "sci-9-1-a1",
        title: "Atomic Diagrams",
        type: "draw",
        instruction: "Draw Bohr model diagrams for: Hydrogen (1), Carbon (6), Nitrogen (7), Oxygen (8), Sodium (11), Chlorine (17). Show protons and neutrons in the nucleus and electrons in shells (2, 8, 8 pattern). State the number of each subatomic particle.",
        expectedOutcome: "Correct Bohr diagrams with accurate electron configurations."
      },
      {
        id: "sci-9-1-a2",
        title: "Ion Formation",
        type: "solve",
        instruction: "Explain how each atom becomes an ion:\n- Sodium (Na) → Na⁺ (what happens to electrons?)\n- Chlorine (Cl) → Cl⁻ (what happens?)\n- Magnesium (Mg) → Mg²⁺\n- Oxygen (O) → O²⁻\nDraw before and after diagrams for sodium and chlorine. What happens when Na⁺ and Cl⁻ come together?",
        expectedOutcome: "Correct ion formation explanations with diagrams showing electron transfer."
      },
      {
        id: "sci-9-1-a3",
        title: "Bonding Comparison",
        type: "paper-practice",
        instruction: "Create a comparison table for Ionic vs Covalent bonding with rows for: How it forms, What's transferred/shared, Example, Diagram, Properties of compounds formed (melting point, conductivity, state at room temperature). Draw diagrams showing NaCl (ionic) and H₂O (covalent).",
        expectedOutcome: "Accurate comparison with correct diagrams and properties for both bond types."
      }
    ]
  },
  {
    id: "sci-10-1",
    code: "AC9S10U03",
    yearLevel: "Year 10",
    subject: "Science",
    strand: "Science Understanding",
    title: "Describe the theory of evolution by natural selection and investigate genetic variation",
    description: "Students explain evolution through natural selection, genetic variation, and how species change over time.",
    explanation: "Evolution by natural selection is the process by which species change over time. In any population, individuals vary (genetic variation). Those with traits better suited to their environment are more likely to survive and reproduce (survival of the fittest). They pass these beneficial traits to offspring. Over many generations, this changes the population. Evidence includes fossils, DNA comparisons, and observed adaptation.",
    successLooksLike: [
      "Can explain the four steps of natural selection (variation, competition, survival, reproduction)",
      "Can describe how genetic variation arises (mutation, sexual reproduction)",
      "Can explain evidence for evolution (fossils, DNA, homologous structures)",
      "Can distinguish between natural and artificial selection"
    ],
    activities: [
      {
        id: "sci-10-1-a1",
        title: "Natural Selection Scenario",
        type: "write",
        instruction: "Write a detailed explanation of how a population of beetles might evolve darker colouring over time. Include:\n1. Initial variation in the population\n2. A change in the environment (e.g. pollution darkening trees)\n3. Which beetles survive better and why\n4. How the population changes over generations\nDraw diagrams showing the population at Generation 1, 10, and 50.",
        expectedOutcome: "Clear narrative with all four steps of natural selection and supporting diagrams."
      },
      {
        id: "sci-10-1-a2",
        title: "Evidence for Evolution",
        type: "paper-practice",
        instruction: "Create an evidence wall for evolution with 4 sections:\n1. Fossil Record — draw a sequence showing change over time\n2. Homologous Structures — draw the forelimbs of a human, whale, bat, and cat. Label the same bones.\n3. DNA Evidence — explain what it means when two species share 98% DNA\n4. Observed Evolution — describe an example of evolution we've actually watched happen",
        expectedOutcome: "Four evidence types accurately described with drawings and examples."
      },
      {
        id: "sci-10-1-a3",
        title: "Natural vs Artificial Selection",
        type: "write",
        instruction: "Compare natural selection with artificial selection (selective breeding):\n- How are they similar?\n- How are they different?\n- Give 3 examples of artificial selection (think: dog breeds, crop plants, livestock)\n- What are the benefits and risks of artificial selection?\nWrite a persuasive paragraph arguing whether humans should continue to use artificial selection.",
        expectedOutcome: "Thorough comparison with examples and a balanced persuasive paragraph."
      }
    ]
  }
];

// ─── COMBINE ALL STANDARDS ──────────────────────────────────────────────────

export const allStandards: Standard[] = [
  // Mathematics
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
  // English
  ...engFoundation,
  ...engYear1,
  ...engYear2,
  ...engYear3,
  ...engYear4,
  ...engYear5,
  ...engYear6,
  ...englishYear7to10,
  // Science
  ...scienceFoundation,
  ...scienceYear1to3,
  ...scienceYear4to6,
  ...scienceYear7to10,
];

// ─── Merge in official ACARA v9 Y1–Y3 descriptors (scraped verbatim) ────────
// For codes already present, upgrade title + description to the official text.
// For codes not yet present, append them as stubs so they appear in browse views.
const _byCode = new Map(allStandards.map((s) => [s.code, s]));
for (const v9 of [...acaraV9Y1to3, ...acaraV9Y4to6, ...acaraV9Y7to9, ...acaraV9FoundationY10, ...acaraV9MathsMissingStrands]) {
  const existing = _byCode.get(v9.code);
  if (existing) {
    existing.title = v9.title;
    existing.description = v9.description;
    existing.strand = v9.strand;
  } else {
    allStandards.push({
      id: v9.code.toLowerCase(),
      code: v9.code,
      yearLevel: v9.yearLevel,
      subject: v9.subject as Standard["subject"],
      strand: v9.strand,
      title: v9.title,
      description: v9.description,
      explanation: v9.description,
      successLooksLike: [],
      activities: [],
    });
  }
}

export const yearLevels = [
  "Foundation", "Year 1", "Year 2", "Year 3", "Year 4", "Year 5",
  "Year 6", "Year 7", "Year 8", "Year 9", "Year 10"
];

export const subjects = ["Mathematics", "English", "Science"] as const;

export function getStandardsByYearAndSubject(year: string, subject?: string): Standard[] {
  return allStandards.filter(
    (s) => s.yearLevel === year && (!subject || s.subject === subject)
  );
}

export function getStandardById(id: string): Standard | undefined {
  return allStandards.find((s) => s.id === id);
}
