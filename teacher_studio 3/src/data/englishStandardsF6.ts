import type { Standard } from "./acaraStandards";

// ─── ENGLISH FOUNDATION ────────────────────────────────────────────────────

export const engFoundation: Standard[] = [
  {
    id: "eng-f-la01",
    code: "AC9EFLA01",
    yearLevel: "Foundation",
    subject: "English",
    strand: "Language",
    title: "Recognise that texts are made up of words and groups of words",
    description: "Students understand that spoken language can be written down and that writing is made up of words separated by spaces.",
    explanation: "This is about making the connection between spoken and written language. Students learn that what we say can be written down, that sentences are made of words, and that words are separated by spaces. They begin to understand that letters make up words and that words carry meaning.",
    successLooksLike: [
      "Can identify individual words in a short sentence",
      "Can count the number of words in a spoken sentence",
      "Understands that spaces separate words in writing",
      "Can match spoken words to written words"
    ],
    activities: [
      { id: "eng-f-la01-a1", title: "Word Counting", type: "paper-practice", instruction: "Listen to (or read) these sentences. For each one, hold up a finger for each word and write the total:\n'The cat sat.'\n'I like to eat apples.'\n'My big dog runs fast in the park.'\nThen write your own 3-word, 5-word, and 7-word sentences.", expectedOutcome: "Correct word counts (3, 5, 8) and original sentences with correct word counts." },
      { id: "eng-f-la01-a2", title: "Space Detective", type: "investigate", instruction: "Look at a page in your favourite book. Point to the spaces between words. Count how many words are in the first 3 sentences. Copy one sentence, making sure you put clear finger spaces between each word.", expectedOutcome: "Words counted correctly and sentence copied with clear word spacing." },
      { id: "eng-f-la01-a3", title: "Sentence Building", type: "create", instruction: "Write these words in the right order to make sentences:\n1. dog / The / barks\n2. like / I / school\n3. is / sky / blue / The\nDraw a picture for each sentence.", expectedOutcome: "Correctly ordered sentences with capital letters, full stops, and illustrations." }
    ]
  },
  {
    id: "eng-f-la02",
    code: "AC9EFLA02",
    yearLevel: "Foundation",
    subject: "English",
    strand: "Language",
    title: "Recognise that sentences are key units for expressing ideas",
    description: "Students learn that a sentence expresses a complete idea and that sentences begin with a capital letter and end with a full stop.",
    explanation: "A sentence is a complete thought. Students learn that sentences need a capital letter at the start and a full stop at the end. They practise recognising whether a group of words is a complete sentence or just a fragment. This builds the foundation for all future writing.",
    successLooksLike: [
      "Can identify whether a group of words is a sentence",
      "Writes sentences beginning with a capital letter",
      "Ends sentences with a full stop",
      "Can speak in complete sentences"
    ],
    activities: [
      { id: "eng-f-la02-a1", title: "Capital and Full Stop Hunt", type: "investigate", instruction: "Open a book and find 5 sentences. For each, point to the capital letter at the start and the full stop at the end. Copy 3 sentences and circle the capital letter and full stop in each.", expectedOutcome: "Correct identification and copying of sentences with punctuation marked." },
      { id: "eng-f-la02-a2", title: "Fix the Sentence", type: "paper-practice", instruction: "Fix these by adding a capital letter and full stop:\n1. the cat is fluffy\n2. i can run fast\n3. we go to school\n4. my name is sam\nThen write 3 of your own sentences.", expectedOutcome: "All sentences correctly punctuated with original sentences also correct." },
      { id: "eng-f-la02-a3", title: "Sentence or Not?", type: "paper-practice", instruction: "Write YES if it is a sentence, NO if it is not:\n1. The dog runs.\n2. big green\n3. I like cake.\n4. under the\n5. She is happy.\nFix the ones that are not sentences.", expectedOutcome: "Correct identification (YES, NO, YES, NO, YES) with fragments turned into sentences." }
    ]
  },
  {
    id: "eng-f-la03",
    code: "AC9EFLA03",
    yearLevel: "Foundation",
    subject: "English",
    strand: "Language",
    title: "Explore the contribution of images and words to meaning in texts",
    description: "Students understand that both pictures and words carry meaning and work together in texts.",
    explanation: "In picture books and early texts, images are just as important as words. Students learn that illustrations give extra information — they show what characters look like, where the story happens, and how characters feel. Students practise 'reading' pictures and connecting them to the words.",
    successLooksLike: [
      "Can describe what is happening in an illustration",
      "Can connect images to the words in a text",
      "Understands that images add meaning beyond the words",
      "Can create drawings that match their writing"
    ],
    activities: [
      { id: "eng-f-la03-a1", title: "Picture Reading", type: "investigate", instruction: "Look at a picture book without reading the words. Tell the story just from the pictures. Then read (or listen to) the words. What extra information did the words give you?", expectedOutcome: "Retelling from images and identification of additional information from text." },
      { id: "eng-f-la03-a2", title: "Draw and Write", type: "create", instruction: "Draw a picture of your favourite animal doing something fun. Write 2 sentences about your picture. Make sure your picture shows details that match your words.", expectedOutcome: "A detailed drawing with matching sentences demonstrating image-text connection." },
      { id: "eng-f-la03-a3", title: "Missing Picture", type: "draw", instruction: "Read these sentences and draw the matching picture:\n1. A red fish swims in a blue pond.\n2. Three children play on a sunny day.\n3. A cat sleeps on a soft pillow.\nMake sure every detail from the words appears in your drawing.", expectedOutcome: "Drawings that accurately represent all details mentioned in the sentences." }
    ]
  },
  {
    id: "eng-f-ly01",
    code: "AC9EFLY01",
    yearLevel: "Foundation",
    subject: "English",
    strand: "Literacy",
    title: "Recognise and name all upper- and lower-case letters",
    description: "Students learn to recognise, name, and write all 26 letters of the alphabet in both upper-case and lower-case forms.",
    explanation: "Letter recognition is the foundation of reading. Students need to know that each letter has two forms (A/a, B/b) and a name. They practise recognising letters in different fonts and handwriting, and learn to write them correctly. This links to phonics — knowing what sound each letter makes.",
    successLooksLike: [
      "Can name all 26 upper-case letters",
      "Can name all 26 lower-case letters",
      "Can match upper-case to lower-case letters",
      "Can write all letters legibly"
    ],
    activities: [
      { id: "eng-f-ly01-a1", title: "Alphabet Practice", type: "paper-practice", instruction: "Write the full alphabet in upper-case, then write it in lower-case underneath. Draw a line matching each upper-case letter to its lower-case partner. Circle any letters you find tricky.", expectedOutcome: "Complete alphabet in both cases with correct matching." },
      { id: "eng-f-ly01-a2", title: "Letter Hunt", type: "investigate", instruction: "Look at a page of a book or magazine. Can you find every letter of the alphabet? Write each letter as you find it. Which letters were hardest to find?", expectedOutcome: "Most or all letters found with observations about letter frequency." },
      { id: "eng-f-ly01-a3", title: "Alphabet Book", type: "create", instruction: "Make your own alphabet book! For each letter A-Z, draw something that starts with that letter and write the word. Make sure to write both the upper-case and lower-case letter.", expectedOutcome: "26 pages with correct letter forms and appropriate words/drawings." }
    ]
  },
  {
    id: "eng-f-ly02",
    code: "AC9EFLY02",
    yearLevel: "Foundation",
    subject: "English",
    strand: "Literacy",
    title: "Recognise and generate rhyming words and syllables",
    description: "Students develop phonological awareness by identifying rhymes, syllables, and beginning sounds in words.",
    explanation: "Phonological awareness means hearing the sounds in language. Students learn to hear rhymes (cat/hat/mat), count syllables by clapping (el-e-phant = 3 claps), and identify the first sound in words. This is crucial for learning to read and spell.",
    successLooksLike: [
      "Can identify words that rhyme",
      "Can generate rhyming words",
      "Can clap out syllables in words",
      "Can identify the beginning sound in words"
    ],
    activities: [
      { id: "eng-f-ly02-a1", title: "Rhyme Time", type: "paper-practice", instruction: "Write 3 rhyming words for each word: cat, dog, ring, day, book. Then draw a picture of your favourite rhyming pair.", hint: "Rhyming words have the same ending sound, like 'cat' and 'hat'.", expectedOutcome: "At least 3 rhyming words for each, showing understanding of rhyme patterns." },
      { id: "eng-f-ly02-a2", title: "Syllable Clap", type: "paper-practice", instruction: "Clap and count the syllables in each word, then sort them:\n1 syllable: ___\n2 syllables: ___\n3 syllables: ___\nWords: cat, banana, elephant, sun, tiger, butterfly, dog, computer, happy", expectedOutcome: "Words correctly sorted: 1 (cat, sun, dog), 2 (tiger, happy), 3 (banana, elephant, butterfly, computer)." },
      { id: "eng-f-ly02-a3", title: "Sound Safari", type: "investigate", instruction: "Go on a sound safari! Find 3 things that start with the sound 'b', 3 with 's', and 3 with 'm'. Draw each one and write its name. Circle the first letter.", expectedOutcome: "9 objects found and drawn with correct initial letter identification." }
    ]
  },
  {
    id: "eng-f-ly03",
    code: "AC9EFLY03",
    yearLevel: "Foundation",
    subject: "English",
    strand: "Literacy",
    title: "Use knowledge of letters and sounds to read simple texts",
    description: "Students blend letter sounds together to read simple words and short sentences.",
    explanation: "This is where phonics meets reading. Students use their letter-sound knowledge to sound out (decode) unfamiliar words. They blend sounds together: c-a-t becomes 'cat'. They also begin to recognise common sight words (the, is, and, I) that appear frequently in texts.",
    successLooksLike: [
      "Can blend sounds to read CVC words (cat, dog, sun)",
      "Can read common sight words automatically",
      "Can read simple sentences with known words",
      "Uses picture clues to help with unknown words"
    ],
    activities: [
      { id: "eng-f-ly03-a1", title: "Sound It Out", type: "paper-practice", instruction: "Sound out and read each word, then draw a picture:\nc-a-t  h-a-t  s-u-n  p-i-g  b-e-d  r-u-g\nNow try these longer words:\nf-r-o-g  s-t-o-p  j-u-m-p", expectedOutcome: "All words correctly decoded with matching illustrations." },
      { id: "eng-f-ly03-a2", title: "Sight Word Practice", type: "write", instruction: "Practise these sight words by writing each one 3 times, then use each in a sentence:\nthe, is, and, I, a, to, we, my, can, go", expectedOutcome: "Correct spelling of all sight words with appropriate sentences." },
      { id: "eng-f-ly03-a3", title: "Read and Draw", type: "draw", instruction: "Read each sentence and draw what it says:\n1. The big dog sat.\n2. I can see a red hat.\n3. We go to the park.\n4. A fat cat is on my bed.", expectedOutcome: "Accurate drawings showing comprehension of each sentence." }
    ]
  },
  {
    id: "eng-f-ly04",
    code: "AC9EFLY04",
    yearLevel: "Foundation",
    subject: "English",
    strand: "Literacy",
    title: "Create short texts for a small range of purposes",
    description: "Students write short texts such as recounts, labels, lists, and simple stories.",
    explanation: "Students begin to write for different purposes. They write about real experiences (recounts), label drawings, make lists, and create simple stories. They learn that writing communicates ideas to others and that different types of writing serve different purposes.",
    successLooksLike: [
      "Can write a short recount of a personal experience",
      "Can label drawings with appropriate words",
      "Can write a simple list",
      "Can create a short story with a beginning and end"
    ],
    activities: [
      { id: "eng-f-ly04-a1", title: "My Weekend Recount", type: "write", instruction: "Write about what you did on the weekend. Use these sentence starters:\nOn Saturday I...\nThen I...\nOn Sunday I...\nMy favourite part was...\nDraw a picture to go with your writing.", expectedOutcome: "A short recount with time sequence and personal reflection." },
      { id: "eng-f-ly04-a2", title: "Label It!", type: "draw", instruction: "Draw a detailed picture of your bedroom. Label at least 8 things in your picture (bed, window, door, toy, etc.). Try to spell each word by sounding it out.", expectedOutcome: "A detailed drawing with at least 8 correctly labelled items." },
      { id: "eng-f-ly04-a3", title: "My Tiny Story", type: "create", instruction: "Write a tiny story (4-6 sentences) about an animal that goes on an adventure. Your story needs:\n- A character (which animal?)\n- A problem (what goes wrong?)\n- An ending (how is it fixed?)\nDraw a picture for your story.", expectedOutcome: "A short narrative with character, problem, and resolution." }
    ]
  },
  {
    id: "eng-f-le01",
    code: "AC9EFLE01",
    yearLevel: "Foundation",
    subject: "English",
    strand: "Literature",
    title: "Respond to literature read aloud, sharing feelings and thoughts",
    description: "Students listen to stories, poems, and rhymes and share their personal responses.",
    explanation: "Literature experiences help students develop a love of reading. When stories are read aloud, students learn to listen, respond, and share their ideas. They talk about what they liked, what surprised them, how characters felt, and connect stories to their own lives.",
    successLooksLike: [
      "Can express a personal response to a story or poem",
      "Can identify a favourite part and explain why",
      "Can connect events in stories to own experiences",
      "Can recall key details from a text read aloud"
    ],
    activities: [
      { id: "eng-f-le01-a1", title: "Story Response", type: "write", instruction: "After reading or listening to a story, answer these questions:\n1. What was the story about?\n2. Who was your favourite character? Why?\n3. What was the best part?\n4. How did the story make you feel?\nDraw your favourite scene.", expectedOutcome: "Personal responses showing engagement with the text." },
      { id: "eng-f-le01-a2", title: "Story Connection", type: "discuss", instruction: "Think about a story you know well. Write or draw:\n- Something in the story that is like something in MY life\n- Something in the story that is DIFFERENT from my life\n- Something I would change about the story if I was the author", expectedOutcome: "Text-to-self connections and creative thinking about narrative." },
      { id: "eng-f-le01-a3", title: "Nursery Rhyme Fun", type: "create", instruction: "Choose a nursery rhyme you know (like Humpty Dumpty or Jack and Jill). Draw 3 pictures showing the beginning, middle, and end. Write a new ending for the rhyme!", expectedOutcome: "Sequenced illustrations with a creative alternative ending." }
    ]
  },
  {
    id: "eng-f-le02",
    code: "AC9EFLE02",
    yearLevel: "Foundation",
    subject: "English",
    strand: "Literature",
    title: "Retell familiar stories and events in sequence",
    description: "Students retell stories, identifying the beginning, middle, and end in correct order.",
    explanation: "Retelling develops comprehension and memory. Students learn to put events in the right order using words like 'first', 'then', 'next', and 'finally'. They practise recalling important details and distinguishing main events from minor ones.",
    successLooksLike: [
      "Can retell a story with beginning, middle, and end",
      "Uses sequence words (first, then, next, finally)",
      "Includes key characters and events in the retelling",
      "Can identify the most important events"
    ],
    activities: [
      { id: "eng-f-le02-a1", title: "Story Sequence", type: "draw", instruction: "Think of a story you know well. Draw 4 pictures showing:\n1. First... (beginning)\n2. Then... (what happened next)\n3. Next... (the exciting part)\n4. Finally... (the end)\nWrite a sentence under each picture.", expectedOutcome: "Four sequenced illustrations with matching sentences retelling a story." },
      { id: "eng-f-le02-a2", title: "Event Order", type: "paper-practice", instruction: "Put these events from your day in order. Number them 1-6:\n___ I ate lunch\n___ I woke up\n___ I went to bed\n___ I ate breakfast\n___ I played outside\n___ I brushed my teeth\nNow write about your day using: First, Then, Next, After that, Finally.", expectedOutcome: "Correctly ordered events and a written recount using sequence words." },
      { id: "eng-f-le02-a3", title: "Retell Challenge", type: "write", instruction: "Retell the story of 'The Three Little Pigs' (or another story you know). Use these words: Once upon a time, First, Then, Next, But, Finally, The End. Try to include what the characters said!", expectedOutcome: "A coherent retelling with sequence words and dialogue." }
    ]
  }
];

// ─── ENGLISH YEAR 1 ────────────────────────────────────────────────────────

export const engYear1: Standard[] = [
  {
    id: "eng-1-la01",
    code: "AC9E1LA01",
    yearLevel: "Year 1",
    subject: "English",
    strand: "Language",
    title: "Understand that there are different types of texts",
    description: "Students explore and identify different text types including stories, information texts, and poetry.",
    explanation: "Students learn that texts come in many forms and each has a different purpose. Stories entertain, information texts teach us facts, poems play with language, and instructions tell us how to do things. Recognising text types helps students understand what to expect when reading.",
    successLooksLike: [
      "Can name different types of texts (story, poem, information, list)",
      "Can identify the purpose of a text",
      "Can sort texts into types",
      "Understands that different texts look different"
    ],
    activities: [
      { id: "eng-1-la01-a1", title: "Text Type Sort", type: "paper-practice", instruction: "Draw 4 boxes labelled: Story, Poem, Information, Instructions. For each, write what it does and draw an example you might find (e.g., a recipe for Instructions). Give 2 examples of each type.", expectedOutcome: "Correct descriptions and examples for all four text types." },
      { id: "eng-1-la01-a2", title: "Purpose Detective", type: "investigate", instruction: "Find 5 different texts around your home (cereal box, storybook, recipe, birthday card, newspaper). For each, write: What type is it? What is its purpose? Who would read it?", expectedOutcome: "Five texts identified with correct types and purposes." },
      { id: "eng-1-la01-a3", title: "Write Three Ways", type: "write", instruction: "Choose an animal (like a frog). Write about it in 3 different text types:\n1. A mini story about a frog\n2. Three facts about frogs\n3. A short poem about a frog", expectedOutcome: "Three short texts about the same topic in different formats." }
    ]
  },
  {
    id: "eng-1-la03",
    code: "AC9E1LA03",
    yearLevel: "Year 1",
    subject: "English",
    strand: "Language",
    title: "Understand that sentences are key units for expressing ideas",
    description: "Students learn that sentences begin with a capital letter and end with a full stop, question mark, or exclamation mark.",
    explanation: "Students learn the basic rules of sentences: they express a complete idea, start with a capital letter, and end with punctuation. They learn three types: statements (tells something), questions (asks something), and exclamations (shows strong feeling).",
    successLooksLike: [
      "Can write sentences with capital letters and correct end punctuation",
      "Can identify statements, questions, and exclamations",
      "Can fix sentences that are missing capitals or punctuation",
      "Can combine words into meaningful sentences"
    ],
    activities: [
      { id: "eng-1-la03-a1", title: "Punctuation Fix-Up", type: "paper-practice", instruction: "Fix these sentences by adding capital letters and correct punctuation:\n1. the dog is brown\n2. where is my hat\n3. wow that was amazing\n4. i like to play with my friend sam\n5. can you help me", expectedOutcome: "All sentences correctly punctuated with capitals and appropriate end marks." },
      { id: "eng-1-la03-a2", title: "Three Types of Sentences", type: "write", instruction: "Write 2 statements (ending in .), 2 questions (ending in ?), and 2 exclamations (ending in !) about your favourite animal. Draw your animal in the middle of the page.", expectedOutcome: "Six sentences with correct punctuation for each type." },
      { id: "eng-1-la03-a3", title: "Sentence or Not?", type: "paper-practice", instruction: "Decide if each is a sentence (✓) or not (✗). Fix the ones that aren't:\n1. The big red ball.\n2. She runs fast.\n3. Under the table.\n4. Can I go?\n5. Jumping high.\n6. The frog is green.", expectedOutcome: "Correct identification with non-sentences turned into sentences." }
    ]
  },
  {
    id: "eng-1-la04",
    code: "AC9E1LA04",
    yearLevel: "Year 1",
    subject: "English",
    strand: "Language",
    title: "Recognise that different types of punctuation mark boundaries",
    description: "Students learn about full stops, question marks, exclamation marks, and commas in lists.",
    explanation: "Punctuation marks are like traffic signals for reading. Full stops tell you to stop. Question marks show a question is being asked. Exclamation marks show excitement or surprise. Commas in lists separate items. Students learn to both read and use these marks.",
    successLooksLike: [
      "Can name and use full stops, question marks, and exclamation marks",
      "Can use commas to separate items in a list",
      "Reads with appropriate pausing at punctuation",
      "Can explain why punctuation is important"
    ],
    activities: [
      { id: "eng-1-la04-a1", title: "Punctuation Posters", type: "create", instruction: "Make a poster for each punctuation mark (. ? ! ,). Draw the mark big in the middle. Write its name, what it does, and give 2 example sentences using it.", expectedOutcome: "Four posters with correct explanations and examples." },
      { id: "eng-1-la04-a2", title: "Add the Punctuation", type: "paper-practice", instruction: "Add the correct punctuation to each sentence:\n1. I have a cat a dog and a fish\n2. What time is it\n3. Watch out\n4. My favourite colours are red blue and green\n5. The sun is shining", expectedOutcome: "Correct punctuation including commas in lists." },
      { id: "eng-1-la04-a3", title: "Read with Expression", type: "explain", instruction: "Read these sentences aloud with the right expression:\n'The cat sat on the mat.'\n'Where is the cat?'\n'Oh no, the cat fell off!'\nExplain: How does each punctuation mark change how you read?", expectedOutcome: "Demonstration of appropriate expression and clear explanation of punctuation effects." }
    ]
  },
  {
    id: "eng-1-le01",
    code: "AC9E1LE01",
    yearLevel: "Year 1",
    subject: "English",
    strand: "Literature",
    title: "Discuss how authors create characters using language and images",
    description: "Students explore how authors and illustrators use words and pictures to create characters.",
    explanation: "Authors make characters come alive through what they say (dialogue), what they do (actions), how they look (descriptions), and what they think and feel. Illustrators show character through facial expressions, body language, and colour. Students learn to notice these techniques.",
    successLooksLike: [
      "Can describe a character's appearance, feelings, and actions",
      "Can identify how illustrations show character emotions",
      "Can explain why a character acted a certain way",
      "Can discuss what makes a character interesting"
    ],
    activities: [
      { id: "eng-1-le01-a1", title: "Character Close-Up", type: "draw", instruction: "Choose a character from a book. Draw them in the centre of the page. Around the drawing, write:\n- What they look like\n- 3 words to describe their personality\n- Something they said\n- Something they did\n- How they felt", expectedOutcome: "Detailed character analysis with evidence from the text." },
      { id: "eng-1-le01-a2", title: "Emotion Faces", type: "draw", instruction: "Draw 6 faces showing: happy, sad, angry, scared, surprised, confused. For each face, write a sentence about a character who might feel that way. Example: 'The dog was happy because he found his bone.'", expectedOutcome: "Expressive faces with matching character sentences." },
      { id: "eng-1-le01-a3", title: "Design a Character", type: "create", instruction: "Create your own character for a story. Draw them and write:\n- Their name\n- What they look like\n- Their personality (kind? brave? funny?)\n- Their favourite thing to do\n- One problem they might face in a story", expectedOutcome: "A fully developed original character with visual and written details." }
    ]
  },
  {
    id: "eng-1-le02",
    code: "AC9E1LE02",
    yearLevel: "Year 1",
    subject: "English",
    strand: "Literature",
    title: "Discuss characters and events in stories and share personal responses",
    description: "Students identify characters, settings, and events in narratives and share their responses.",
    explanation: "Students learn to engage with stories by identifying who is in the story (characters), where and when it happens (setting), and what happens (events). They discuss how characters feel, why they do things, and what they think might happen next.",
    successLooksLike: [
      "Can name the main characters in a story",
      "Can describe the setting of a story",
      "Can retell the main events in order",
      "Can express opinions about characters and events"
    ],
    activities: [
      { id: "eng-1-le02-a1", title: "Story Map", type: "draw", instruction: "After reading a story, draw a story map with 4 boxes:\nBox 1: Characters (draw and name them)\nBox 2: Setting (where and when)\nBox 3: What happened (beginning, middle, end)\nBox 4: My favourite part (draw and write why)", expectedOutcome: "Complete story map with accurate details and personal response." },
      { id: "eng-1-le02-a2", title: "Character Interview", type: "write", instruction: "Pretend you can interview a character from a story. Write 5 questions you would ask them and then write what you think they would answer!", expectedOutcome: "Creative questions and in-character answers showing comprehension." },
      { id: "eng-1-le02-a3", title: "Retell Chain", type: "paper-practice", instruction: "Draw 5 circles connected by arrows. In each circle, draw and write one event from a story in order: First → Then → Next → After that → Finally. Under the chain, write: 'I think this story was about...'", expectedOutcome: "Events sequenced correctly with a simple theme identified." }
    ]
  },
  {
    id: "eng-1-ly01",
    code: "AC9E1LY01",
    yearLevel: "Year 1",
    subject: "English",
    strand: "Literacy",
    title: "Read decodable and predictable texts using developing phonic knowledge",
    description: "Students apply letter-sound relationships to read texts with increasing fluency and accuracy.",
    explanation: "Students use their growing knowledge of phonics to read increasingly complex texts. They sound out unfamiliar words, use picture clues, and recognise more sight words. Predictable texts with patterns and repetition help build confidence and fluency.",
    successLooksLike: [
      "Can read simple texts with accuracy",
      "Uses phonics to decode unfamiliar words",
      "Recognises an increasing bank of sight words",
      "Reads with growing fluency and expression"
    ],
    activities: [
      { id: "eng-1-ly01-a1", title: "Word Family Reading", type: "paper-practice", instruction: "Read and write these word families:\n-at: cat, hat, mat, sat, bat, fat, rat\n-ig: big, dig, fig, pig, wig, jig\n-op: top, hop, mop, pop, stop, drop\nNow write a silly sentence using 3 words from the same family!", expectedOutcome: "Word families read and written correctly with creative sentences." },
      { id: "eng-1-ly01-a2", title: "Tricky Word Practice", type: "write", instruction: "These words don't follow the rules — practise reading and writing them:\nsaid, come, some, were, there, where, what, when, could, would\nWrite each word 3 times. Use 5 of them in sentences.", expectedOutcome: "Sight words written correctly and used in appropriate sentences." },
      { id: "eng-1-ly01-a3", title: "Read and Respond", type: "paper-practice", instruction: "Read this short text:\n'Tom had a dog called Max. Max was big and brown. One day, Max ran to the park. He found a red ball. Max was so happy!'\nAnswer: 1. Who is Tom's dog? 2. What colour is Max? 3. Where did Max go? 4. What did Max find? 5. How did Max feel?", expectedOutcome: "All comprehension questions answered correctly from the text." }
    ]
  },
  {
    id: "eng-1-ly02",
    code: "AC9E1LY02",
    yearLevel: "Year 1",
    subject: "English",
    strand: "Literacy",
    title: "Create short texts for familiar purposes and audiences",
    description: "Students write recounts, short narratives, and informative texts using basic sentence structures.",
    explanation: "Year 1 students write for real purposes — retelling events from their lives, creating little stories, writing about topics they know, and even writing simple letters or cards. They learn to think about who will read their writing and organise their ideas logically.",
    successLooksLike: [
      "Can write a personal recount with events in order",
      "Can write a short narrative with beginning, middle, and end",
      "Can write simple informative texts with facts",
      "Uses capital letters, full stops, and some other punctuation"
    ],
    activities: [
      { id: "eng-1-ly02-a1", title: "Recount Writing", type: "write", instruction: "Write about something fun you did recently. Include:\n- When it happened\n- Where you were\n- Who was there\n- What happened (in order)\n- How you felt about it\nUse words like first, then, next, after that, finally.", expectedOutcome: "A structured recount with time markers and personal reflection." },
      { id: "eng-1-ly02-a2", title: "Mini Story", type: "create", instruction: "Write a short story (6-8 sentences) with:\n- A character and a setting (beginning)\n- A problem (middle)\n- How the problem was solved (end)\nGive your story a title and draw a picture.", expectedOutcome: "A complete narrative with orientation, complication, and resolution." },
      { id: "eng-1-ly02-a3", title: "All About...", type: "write", instruction: "Write an information text about an animal you know a lot about. Include:\n- A title\n- What it looks like\n- Where it lives\n- What it eats\n- An interesting fact\nDraw and label a picture of the animal.", expectedOutcome: "An informative text with relevant facts and a labelled diagram." }
    ]
  },
  {
    id: "eng-1-ly03",
    code: "AC9E1LY03",
    yearLevel: "Year 1",
    subject: "English",
    strand: "Literacy",
    title: "Use knowledge of sound-letter relationships to spell familiar words",
    description: "Students spell words by applying phonics knowledge and learning common spelling patterns.",
    explanation: "Students move from invented spelling towards correct spelling. They use their knowledge of letter sounds to have a go at spelling unknown words. They learn common patterns like 'sh', 'th', 'ch', 'ee', 'oo', and practise spelling high-frequency words correctly.",
    successLooksLike: [
      "Can spell common CVC words correctly",
      "Can use known letter-sound patterns to attempt unfamiliar words",
      "Can spell high-frequency words correctly",
      "Attempts are phonetically reasonable even when not perfect"
    ],
    activities: [
      { id: "eng-1-ly03-a1", title: "Sound Pattern Words", type: "paper-practice", instruction: "Write 3 words for each sound pattern:\nsh: ___  ___  ___\nth: ___  ___  ___\nch: ___  ___  ___\nee: ___  ___  ___\noo: ___  ___  ___\nUse one word from each pattern in a sentence.", hint: "Think of words like 'ship', 'thin', 'chip', 'tree', 'moon'.", expectedOutcome: "Correct words for each pattern with sentences." },
      { id: "eng-1-ly03-a2", title: "Look-Cover-Write-Check", type: "paper-practice", instruction: "Use the Look-Cover-Write-Check method for these words:\nwas, they, said, have, like, come, some, little, were, there\n1. LOOK at the word\n2. COVER it\n3. WRITE it from memory\n4. CHECK — did you get it right?\nDo each word 3 times.", expectedOutcome: "Correct spelling of all ten high-frequency words." },
      { id: "eng-1-ly03-a3", title: "Word Building", type: "solve", instruction: "Change one letter to make a new word:\ncat → c_t (change a to make an animal that is also a bed) = cot\nhat → _at (change h to make an animal) = ?\npin → p_n (change i to make a writing tool) = ?\nMake up 5 more 'change one letter' puzzles for a friend!", expectedOutcome: "Correct answers (bat/rat, pen) and creative original puzzles." }
    ]
  }
];

// ─── ENGLISH YEAR 2 ────────────────────────────────────────────────────────

export const engYear2: Standard[] = [
  {
    id: "eng-2-la01",
    code: "AC9E2LA01",
    yearLevel: "Year 2",
    subject: "English",
    strand: "Language",
    title: "Understand how texts are made cohesive through language features",
    description: "Students learn how pronouns and connectives link ideas and make texts flow smoothly.",
    explanation: "Cohesion means how well a text holds together. Instead of repeating 'The dog' every sentence, we use 'he' or 'it'. Connectives like 'and', 'but', 'because', 'then', and 'so' join ideas together. Students learn these tools to make their own writing smoother and easier to read.",
    successLooksLike: [
      "Can use pronouns (he, she, it, they) to avoid repetition",
      "Can use connectives to join ideas",
      "Can identify how pronouns refer back to nouns",
      "Writing flows smoothly from sentence to sentence"
    ],
    activities: [
      { id: "eng-2-la01-a1", title: "Pronoun Swap", type: "paper-practice", instruction: "Rewrite these sentences replacing the underlined word with a pronoun (he, she, it, they):\n1. Sarah went to the shop. Sarah bought milk.\n2. The boys played football. The boys won the game.\n3. My dog is cute. My dog loves to play.\n4. Mum and Dad went out. Mum and Dad came home late.", expectedOutcome: "Correct pronoun substitution showing understanding of reference." },
      { id: "eng-2-la01-a2", title: "Connective Challenge", type: "write", instruction: "Join these sentence pairs using a connective (and, but, because, so, then):\n1. I was hungry. I ate a sandwich.\n2. It was raining. We played inside.\n3. She likes cats. She doesn't like dogs.\n4. He studied hard. He passed the test.\nWrite 3 of your own joined sentences.", expectedOutcome: "Sentences joined with appropriate connectives." },
      { id: "eng-2-la01-a3", title: "Flow Fix", type: "paper-practice", instruction: "This paragraph is choppy. Rewrite it using pronouns and connectives to make it flow:\n'Tom has a dog. Tom's dog is brown. Tom's dog likes to run. Tom takes Tom's dog to the park. Tom's dog plays with other dogs at the park.'", expectedOutcome: "Smooth rewritten paragraph using pronouns and connectives." }
    ]
  },
  {
    id: "eng-2-la04",
    code: "AC9E2LA04",
    yearLevel: "Year 2",
    subject: "English",
    strand: "Language",
    title: "Understand that nouns, verbs and adjectives are content words",
    description: "Students identify and use nouns (naming words), verbs (action words), and adjectives (describing words).",
    explanation: "Students learn the building blocks of sentences. Nouns name people, places, things, and ideas. Verbs tell what someone does or is. Adjectives describe nouns — they tell us what something looks like, sounds like, or feels like. Using varied words makes writing more interesting.",
    successLooksLike: [
      "Can identify nouns, verbs, and adjectives in sentences",
      "Can sort words into noun, verb, and adjective categories",
      "Can improve sentences by adding adjectives",
      "Can use varied verbs instead of common ones"
    ],
    activities: [
      { id: "eng-2-la04-a1", title: "Word Sort", type: "paper-practice", instruction: "Draw 3 columns: Nouns, Verbs, Adjectives. Sort these words:\ndog, beautiful, jump, teacher, green, sing, mountain, soft, write, happiness, cold, book, swim, enormous\nCircle any tricky ones and explain why.", expectedOutcome: "Words correctly sorted with understanding of each word class." },
      { id: "eng-2-la04-a2", title: "Sentence Upgrade", type: "write", instruction: "Make these sentences more interesting by adding adjectives and changing the verb:\n1. The dog ran. → The ___ dog ___.\n2. The girl ate food. → The ___ girl ___ ___ food.\n3. A bird sat in a tree. → A ___ bird ___ in a ___ tree.\nWrite 2 more boring sentences and upgrade them.", hint: "Try replacing 'ran' with 'sprinted', 'dashed', or 'bounded'.", expectedOutcome: "Sentences improved with descriptive adjectives and varied verbs." },
      { id: "eng-2-la04-a3", title: "Noun Hunt", type: "investigate", instruction: "Look around your room. Write down 10 nouns you can see. For each noun, write an adjective to describe it and a verb.\nExample: Lamp (noun) → bright (adjective) → shines (verb)", expectedOutcome: "10 noun-adjective-verb sets showing understanding in context." }
    ]
  },
  {
    id: "eng-2-la05",
    code: "AC9E2LA05",
    yearLevel: "Year 2",
    subject: "English",
    strand: "Language",
    title: "Know some features of text organisation including page and screen layouts",
    description: "Students identify headings, diagrams, labels, tables of contents, and how texts are visually organised.",
    explanation: "Texts are organised to help readers find and understand information. Headings tell you what a section is about. Contents pages show what's in a book. Diagrams and labels add visual information. Students learn to use these features when reading and include them in their own writing.",
    successLooksLike: [
      "Can identify headings, subheadings, and labels in texts",
      "Can use a table of contents to find information",
      "Can create a simple contents page for their own writing",
      "Understands that text layout helps readers"
    ],
    activities: [
      { id: "eng-2-la05-a1", title: "Text Feature Hunt", type: "investigate", instruction: "Find a non-fiction book or information text. Make a checklist and tick off each feature you find:\n□ Title □ Heading □ Subheading □ Picture □ Label □ Diagram □ Contents page □ Page numbers\nDraw one example of each feature you found.", expectedOutcome: "Features identified with examples showing understanding of their purpose." },
      { id: "eng-2-la05-a2", title: "Create a Mini-Book", type: "create", instruction: "Create a mini information book about an animal. Include:\n- A title page\n- A contents page\n- 3 pages with headings (e.g., 'What it looks like', 'Where it lives', 'What it eats')\n- At least one labelled diagram", expectedOutcome: "A structured mini-book with appropriate text features." },
      { id: "eng-2-la05-a3", title: "Label the Diagram", type: "draw", instruction: "Draw a large picture of a bicycle (or another object you know well). Add at least 8 labels pointing to different parts. Give your diagram a title and write one sentence explaining what the object is used for.", expectedOutcome: "A clear diagram with accurate labels and a descriptive title." }
    ]
  },
  {
    id: "eng-2-le01",
    code: "AC9E2LE01",
    yearLevel: "Year 2",
    subject: "English",
    strand: "Literature",
    title: "Discuss how characters are presented in different ways in texts",
    description: "Students explore how authors create characters through description, actions, dialogue, and illustration.",
    explanation: "Characters in stories are created through multiple techniques. What they say (dialogue) reveals personality. What they do (actions) shows values. How they look (description) creates imagery. How illustrations portray them adds visual detail. Students learn to notice and discuss these techniques.",
    successLooksLike: [
      "Can describe how an author reveals character personality",
      "Can compare characters within and across texts",
      "Can identify dialogue that reveals character",
      "Can discuss why a character acts a certain way"
    ],
    activities: [
      { id: "eng-2-le01-a1", title: "Character Comparison", type: "paper-practice", instruction: "Choose 2 characters from different stories. Draw a Venn diagram (2 overlapping circles). Write what is special about each character and what they have in common in the overlap.", expectedOutcome: "A detailed comparison showing understanding of character traits." },
      { id: "eng-2-le01-a2", title: "Character Clues", type: "write", instruction: "Write a description of a character WITHOUT saying their name. Include:\n- What they look like\n- What they say\n- What they do\n- How they feel\nSee if someone can guess which character you described!", expectedOutcome: "A detailed character description using multiple techniques." },
      { id: "eng-2-le01-a3", title: "Feelings Tracker", type: "draw", instruction: "Choose a character from a story. Draw their face at 4 different points in the story showing how their feelings change. Write what happened to cause each feeling change.", expectedOutcome: "Four emotion illustrations with plot connections showing character development." }
    ]
  },
  {
    id: "eng-2-le02",
    code: "AC9E2LE02",
    yearLevel: "Year 2",
    subject: "English",
    strand: "Literature",
    title: "Identify and reproduce rhythmic sound and word patterns in poems and rhymes",
    description: "Students explore poems and rhymes, identifying patterns in sounds, rhythm, and repetition.",
    explanation: "Poetry uses special language tools: rhyme (words that sound alike), rhythm (a beat or pattern), repetition (saying things more than once), and alliteration (same starting sound). Students learn to hear and create these patterns, developing an ear for the music of language.",
    successLooksLike: [
      "Can identify rhyming patterns in poems",
      "Can clap or tap the rhythm of a poem",
      "Can identify repetition and alliteration",
      "Can write simple poems using these patterns"
    ],
    activities: [
      { id: "eng-2-le02-a1", title: "Poetry Patterns", type: "paper-practice", instruction: "Read this poem and find the patterns:\n'Rain, rain, falling down,\nOn the rooftops, on the ground.\nSplish, splash, puddles grow,\nWatch the streams of water flow.'\nCircle the rhyming words. Underline the repetition. Clap the rhythm!", expectedOutcome: "Rhyming pairs identified (down/ground, grow/flow), repetition found, rhythm demonstrated." },
      { id: "eng-2-le02-a2", title: "Write a Rhyming Poem", type: "create", instruction: "Write a 4-line poem about the weather. Lines 1 and 2 should rhyme. Lines 3 and 4 should rhyme.\nExample pattern:\nThe sun is shining bright today, (A)\nI want to go outside and play. (A)\nThe sky is blue without a cloud, (B)\nThe birds are singing clear and loud. (B)", expectedOutcome: "A 4-line poem with correct AABB rhyme scheme." },
      { id: "eng-2-le02-a3", title: "Alliteration Fun", type: "write", instruction: "Alliteration is when words start with the same sound. Write 5 alliterative phrases:\nExample: 'Silly snakes slide slowly'\n1. A 'b' phrase\n2. A 'c' phrase\n3. A 'p' phrase\n4. A 's' phrase\n5. A 't' phrase\nChoose your best one and turn it into a poem!", expectedOutcome: "Five alliterative phrases with a short poem extension." }
    ]
  },
  {
    id: "eng-2-ly01",
    code: "AC9E2LY01",
    yearLevel: "Year 2",
    subject: "English",
    strand: "Literacy",
    title: "Read texts with phrasing and fluency",
    description: "Students read familiar and unfamiliar texts with increasing accuracy, fluency, and expression.",
    explanation: "Fluent reading means reading smoothly, at a good pace, and with expression. Students learn to read in phrases rather than word-by-word. They use punctuation to guide their expression — pausing at commas, stopping at full stops, and changing tone for questions and exclamations.",
    successLooksLike: [
      "Reads in phrases rather than word-by-word",
      "Pauses at commas and stops at full stops",
      "Changes voice for questions and exclamations",
      "Self-corrects when reading doesn't make sense"
    ],
    activities: [
      { id: "eng-2-ly01-a1", title: "Phrase Practice", type: "paper-practice", instruction: "Read this passage and use a pencil to mark where you would pause (/) and stop (//):\n'The little girl walked to the shop. She wanted to buy some bread and milk. When she got there, she saw a kitten. What a surprise! She picked it up gently and took it home.'\nPractise reading it aloud with your pauses.", expectedOutcome: "Correct marking at commas (/) and full stops (//) with fluent reading." },
      { id: "eng-2-ly01-a2", title: "Expression Reading", type: "explain", instruction: "Read each sentence with the RIGHT expression:\n1. 'I love ice cream.' (happy statement)\n2. 'Where are my shoes?' (genuine question)\n3. 'LOOK OUT!' (urgent exclamation)\n4. 'I'm not sure about this...' (uncertain)\nExplain how you changed your voice for each one.", expectedOutcome: "Appropriate expression demonstrated with explanation of vocal changes." },
      { id: "eng-2-ly01-a3", title: "Reader's Theatre", type: "create", instruction: "Turn a short story into a Reader's Theatre script. Write the dialogue for 2-3 characters plus a narrator. Mark where characters should read loudly, softly, quickly, or slowly.", expectedOutcome: "A simple script with stage directions for expression." }
    ]
  },
  {
    id: "eng-2-ly02",
    code: "AC9E2LY02",
    yearLevel: "Year 2",
    subject: "English",
    strand: "Literacy",
    title: "Create texts for different purposes including narratives and informative texts",
    description: "Students write different types of texts with growing control of structure and language features.",
    explanation: "Year 2 students write longer and more varied texts. Their narratives have clear structure (orientation, complication, resolution). Their information texts include facts organised under headings. They begin to consider their audience and adjust their writing accordingly.",
    successLooksLike: [
      "Can write a narrative with clear beginning, middle, and end",
      "Can write an information text with facts under headings",
      "Uses varied vocabulary and sentence types",
      "Rereads and edits writing to improve it"
    ],
    activities: [
      { id: "eng-2-ly02-a1", title: "Story Writing", type: "create", instruction: "Write a story (8-10 sentences) that includes:\n- An interesting opening sentence\n- A character description\n- A setting description\n- A problem\n- How the problem was solved\n- An ending sentence\nGive your story a title.", expectedOutcome: "A well-structured narrative with all elements included." },
      { id: "eng-2-ly02-a2", title: "Information Report", type: "write", instruction: "Write an information report about your favourite season. Include:\n- Title\n- Opening statement (what the season is)\n- What the weather is like\n- What activities you can do\n- What nature looks like\n- A closing statement\nAdd a labelled picture.", expectedOutcome: "A structured information report with clear paragraphs and illustrations." },
      { id: "eng-2-ly02-a3", title: "Editing Practice", type: "paper-practice", instruction: "Find and fix the 10 mistakes in this paragraph:\n'last saturday me and mum wented to the beech. the water was cold but i swimmed anyway. we builded a sandcastle and it was the biggest one on the hole beach. i cant wait to go back agen'", expectedOutcome: "All errors identified and corrected (capitalisation, grammar, spelling)." }
    ]
  },
  {
    id: "eng-2-ly03",
    code: "AC9E2LY03",
    yearLevel: "Year 2",
    subject: "English",
    strand: "Literacy",
    title: "Write words and sentences legibly using correct letter formation",
    description: "Students develop handwriting skills with consistent size, spacing, and correct letter formation.",
    explanation: "Legible handwriting helps others read your writing. Students practise forming letters correctly — starting at the right point and moving in the right direction. They work on consistent size, even spacing between words, and writing on the line. Good handwriting habits now prevent problems later.",
    successLooksLike: [
      "Forms all letters correctly starting from the right point",
      "Letters are consistent in size",
      "Spaces between words are even",
      "Writing sits on the line with tall letters reaching up"
    ],
    activities: [
      { id: "eng-2-ly03-a1", title: "Letter Formation Practice", type: "paper-practice", instruction: "Practise these tricky letters. Write each one 10 times, then a word starting with that letter:\nb  d  p  q  g  j  y  k\nRemember: b has a bat first, then a ball. d has a drum first, then a stick.", expectedOutcome: "Correctly formed letters with appropriate starting points." },
      { id: "eng-2-ly03-a2", title: "Best Handwriting Copy", type: "write", instruction: "Copy this passage in your very best handwriting:\n'The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs.'\nThese sentences contain every letter of the alphabet! Check: Are your letters the right size? Are your spaces even? Does your writing sit on the line?", expectedOutcome: "Neat copy with consistent letter size, spacing, and alignment." },
      { id: "eng-2-ly03-a3", title: "Handwriting Self-Check", type: "paper-practice", instruction: "Write a paragraph about your pet or favourite animal (5-6 sentences). Then check your own handwriting:\n□ All letters formed correctly\n□ Tall letters reach the top\n□ Short letters are half height\n□ Letters with tails go below the line\n□ Spaces between words are even\nCircle your best word and put a star next to a word you could improve.", expectedOutcome: "A well-written paragraph with self-assessment of handwriting quality." }
    ]
  }
];

// ─── ENGLISH YEAR 3 ────────────────────────────────────────────────────────

export const engYear3: Standard[] = [
  {
    id: "eng-3-la01",
    code: "AC9E3LA01",
    yearLevel: "Year 3",
    subject: "English",
    strand: "Language",
    title: "Understand that languages and dialects are used by different groups",
    description: "Students learn that English is used in different ways by different people and communities, including Aboriginal and Torres Strait Islander peoples.",
    explanation: "Language varies depending on who is speaking and where they live. Australian English is different from American English. Aboriginal and Torres Strait Islander languages are the oldest living languages in the world. Students learn to appreciate language diversity and understand that all languages and dialects are valuable.",
    successLooksLike: [
      "Can give examples of how language varies between groups",
      "Understands that Aboriginal and Torres Strait Islander peoples have their own languages",
      "Can identify differences between Australian and other varieties of English",
      "Shows respect for language diversity"
    ],
    activities: [
      { id: "eng-3-la01-a1", title: "Australian English", type: "research", instruction: "Find 10 words that are uniquely Australian (like 'arvo', 'brekkie', 'servo'). Write each word and its meaning. How are these different from what someone in America or England might say?", expectedOutcome: "10 Australian slang words with meanings and international comparisons." },
      { id: "eng-3-la01-a2", title: "Language Map", type: "investigate", instruction: "Research: How many Aboriginal and Torres Strait Islander languages are there? Name 3 language groups and the region they come from. Write 5 words that English has borrowed from Aboriginal languages (like 'kangaroo', 'boomerang').", expectedOutcome: "Research showing awareness of Indigenous language diversity and loanwords." },
      { id: "eng-3-la01-a3", title: "Same But Different", type: "write", instruction: "Write the same short message (e.g., inviting a friend to play) in 3 different ways:\n1. To your best friend (casual)\n2. To your teacher (polite/formal)\n3. To a younger child (simple words)\nExplain why you changed the language each time.", expectedOutcome: "Three versions showing understanding of audience and register." }
    ]
  },
  {
    id: "eng-3-la06",
    code: "AC9E3LA06",
    yearLevel: "Year 3",
    subject: "English",
    strand: "Language",
    title: "Understand how paragraphs are used to group related ideas",
    description: "Students learn that paragraphs organise ideas and that each paragraph has a main idea supported by details.",
    explanation: "A paragraph is a group of sentences about one main idea. When the topic changes, a new paragraph begins. Good paragraphs have a topic sentence (main idea), supporting sentences (details), and sometimes a concluding sentence.",
    successLooksLike: [
      "Can identify where a new paragraph should begin",
      "Can write a topic sentence for a paragraph",
      "Can add supporting details to a topic sentence",
      "Can organise writing into logical paragraphs"
    ],
    activities: [
      { id: "eng-3-la06-a1", title: "Paragraph Puzzle", type: "paper-practice", instruction: "Sort these 6 sentences into 2 paragraphs:\n1. Dolphins are very intelligent animals.\n2. Sharks are powerful ocean predators.\n3. They can learn tricks and communicate.\n4. Their sharp teeth help them catch fish.\n5. Dolphins live in groups called pods.\n6. Some sharks can grow over 6 metres long.\nWrite each paragraph with sentences in a good order.", expectedOutcome: "Sentences correctly grouped and logically ordered." },
      { id: "eng-3-la06-a2", title: "Topic Sentence Practice", type: "write", instruction: "Write a topic sentence for each topic:\n(a) Why weekends are the best\n(b) How to make a sandwich\n(c) My favourite season\nChoose ONE and write a full paragraph with 4-5 supporting sentences.", expectedOutcome: "Clear topic sentences and a well-developed paragraph." },
      { id: "eng-3-la06-a3", title: "Paragraph Planning", type: "create", instruction: "Plan a 3-paragraph piece about 'My Favourite Place'. For each paragraph, write: the topic sentence, 3 supporting details, and one adjective you'll use. Then write the full piece!", expectedOutcome: "A structured plan followed by a 3-paragraph piece." }
    ]
  },
  {
    id: "eng-3-la07",
    code: "AC9E3LA07",
    yearLevel: "Year 3",
    subject: "English",
    strand: "Language",
    title: "Understand how verbs represent different processes (action, thinking, saying)",
    description: "Students learn that verbs can show actions (run), mental processes (think, believe), and saying processes (said, whispered).",
    explanation: "Not all verbs are action words. Some verbs describe thinking (believe, wonder, know, imagine) and others describe saying (said, shouted, whispered, asked). Understanding these categories helps students write more precisely and create better characters in stories.",
    successLooksLike: [
      "Can sort verbs into action, thinking, and saying categories",
      "Uses varied 'said' words in narrative writing",
      "Can identify thinking verbs in texts",
      "Uses different verb types purposefully in writing"
    ],
    activities: [
      { id: "eng-3-la07-a1", title: "Verb Sort", type: "paper-practice", instruction: "Sort these verbs into 3 groups — Action, Thinking, Saying:\nran, whispered, believed, jumped, shouted, wondered, swam, asked, imagined, kicked, thought, yelled, hoped, danced, replied\nAdd 3 more verbs to each group.", expectedOutcome: "Verbs correctly categorised with original additions." },
      { id: "eng-3-la07-a2", title: "Better Than Said", type: "write", instruction: "Rewrite these sentences replacing 'said' with a more interesting verb:\n1. 'I'm scared,' she said.\n2. 'Look at that!' he said.\n3. 'I don't want to go,' she said.\n4. 'Goal!' they said.\n5. 'I have an idea,' he said.\nWrite a short dialogue (6 lines) using NO 'said' at all!", expectedOutcome: "Varied dialogue verbs showing understanding of saying processes." },
      { id: "eng-3-la07-a3", title: "Thinking Character", type: "create", instruction: "Write a paragraph about a character solving a problem. Use at least 5 different thinking verbs (wondered, realised, decided, believed, hoped, imagined, doubted, knew, remembered, considered). Underline each thinking verb.", expectedOutcome: "A paragraph with varied thinking verbs showing internal character development." }
    ]
  },
  {
    id: "eng-3-le01",
    code: "AC9E3LE01",
    yearLevel: "Year 3",
    subject: "English",
    strand: "Literature",
    title: "Discuss the nature and effects of some language devices in literary texts",
    description: "Students explore similes, word play, and imagery in poems, stories, and other literary texts.",
    explanation: "Authors use special language tricks to create effects. Similes compare using 'like' or 'as' ('as brave as a lion'). Imagery creates pictures in the reader's mind ('the golden sun melted into the sea'). Word play makes language fun and surprising. Students learn to spot these techniques and use them.",
    successLooksLike: [
      "Can identify similes in texts",
      "Can create original similes",
      "Can explain the effect of imagery on the reader",
      "Uses some literary devices in own writing"
    ],
    activities: [
      { id: "eng-3-le01-a1", title: "Simile Collection", type: "paper-practice", instruction: "Complete these similes and then make up 5 of your own:\nAs fast as ___\nAs quiet as ___\nAs strong as ___\nHer eyes sparkled like ___\nThe wind howled like ___\nDraw a picture for your most creative simile.", expectedOutcome: "Creative similes showing understanding of comparison." },
      { id: "eng-3-le01-a2", title: "Imagery Writing", type: "write", instruction: "Write a description of a thunderstorm using all 5 senses:\n- See: What does the sky look like?\n- Hear: What sounds do you hear?\n- Feel: What do you feel on your skin?\n- Smell: What do you smell?\n- Taste: Can you taste anything?\nUse at least 2 similes in your description.", expectedOutcome: "A vivid sensory description with effective similes." },
      { id: "eng-3-le01-a3", title: "Language Device Detective", type: "investigate", instruction: "Find a poem in a book or online. Copy it out and highlight:\n- Similes in yellow\n- Rhyming words in blue\n- Words that create pictures (imagery) in green\n- Repeated words or phrases in pink\nWrite: Which technique do you think works best in this poem? Why?", expectedOutcome: "Annotated poem with identified techniques and analytical response." }
    ]
  },
  {
    id: "eng-3-ly01",
    code: "AC9E3LY01",
    yearLevel: "Year 3",
    subject: "English",
    strand: "Literacy",
    title: "Use comprehension strategies to build literal and inferred meaning",
    description: "Students use predicting, questioning, visualising, and connecting strategies to understand texts.",
    explanation: "Good readers don't just decode words — they actively think while reading. They predict what might happen, ask questions about confusing parts, visualise (make pictures in their mind), connect the text to their own life, and summarise key ideas. These strategies work together to build deep understanding.",
    successLooksLike: [
      "Makes predictions before and during reading",
      "Asks questions about the text",
      "Can visualise scenes and describe mental images",
      "Makes text-to-self and text-to-text connections"
    ],
    activities: [
      { id: "eng-3-ly01-a1", title: "Reading Strategy Bookmarks", type: "create", instruction: "Make 4 bookmarks, one for each strategy:\n1. PREDICT: 'I think... because...'\n2. QUESTION: 'I wonder... Why did...?'\n3. VISUALISE: 'I can picture...'\n4. CONNECT: 'This reminds me of...'\nUse all 4 bookmarks while reading a chapter of a book. Write one example for each.", expectedOutcome: "Four bookmarks with authentic examples from reading." },
      { id: "eng-3-ly01-a2", title: "Visualise and Draw", type: "draw", instruction: "Listen to or read this passage without looking at any illustrations:\n'The old house stood at the end of a narrow, winding path. Its windows were dark and dusty. Ivy crept up the crumbling walls. A rusty gate creaked in the wind.'\nDraw exactly what you visualised. Then compare with a partner — did you imagine the same thing?", expectedOutcome: "A detailed drawing showing visualisation skills with textual details included." },
      { id: "eng-3-ly01-a3", title: "Question the Text", type: "write", instruction: "While reading a text, write 3 types of questions:\n- 3 'Right There' questions (answer is in the text)\n- 3 'Think and Search' questions (combine text information)\n- 3 'On My Own' questions (use text + own knowledge)\nAnswer your own questions!", expectedOutcome: "Nine questions at three levels with thoughtful answers." }
    ]
  },
  {
    id: "eng-3-ly02",
    code: "AC9E3LY02",
    yearLevel: "Year 3",
    subject: "English",
    strand: "Literacy",
    title: "Plan, draft and publish texts demonstrating increasing control over structure",
    description: "Students use the writing process (plan, draft, edit, publish) to create well-structured texts.",
    explanation: "Good writing is a process, not a single step. Students learn to plan (brainstorm and organise ideas), draft (write a first attempt), revise (improve content and structure), edit (fix spelling and grammar), and publish (create a final version). Each step improves the final product.",
    successLooksLike: [
      "Creates a plan before writing",
      "Writes a draft and then improves it",
      "Can identify and fix errors in own writing",
      "Published texts show clear structure and development"
    ],
    activities: [
      { id: "eng-3-ly02-a1", title: "Writing Process Practice", type: "create", instruction: "Write a narrative about 'The Day Everything Went Wrong' using all steps:\n1. PLAN: Draw a story map (character, setting, problem, solution)\n2. DRAFT: Write your story (don't worry about mistakes yet)\n3. REVISE: Add better words, more details, check your structure\n4. EDIT: Fix spelling, punctuation, and grammar\n5. PUBLISH: Write your best copy with a title and illustration", expectedOutcome: "Evidence of all five stages of the writing process." },
      { id: "eng-3-ly02-a2", title: "Peer Editing", type: "paper-practice", instruction: "Read this draft and suggest 5 improvements:\n'I went to the zoo yesterday. I saw animals. The monkey was funny. Then I had lunch. It was a sandwitch. Then I saw more animals. I went home. It was fun.'\nRewrite it with your improvements included.", expectedOutcome: "Specific suggestions (more detail, better vocab, correct spelling) and improved version." },
      { id: "eng-3-ly02-a3", title: "Information Report", type: "write", instruction: "Write an information report about an Australian animal. Follow this structure:\nTitle\nIntroduction: What is the animal? Classification.\nAppearance: What does it look like?\nHabitat: Where does it live?\nDiet: What does it eat?\nInteresting facts: 2-3 amazing facts\nConclusion: Why is this animal important?\nInclude a labelled diagram.", expectedOutcome: "A well-structured information report with all sections and a diagram." }
    ]
  }
];

// ─── ENGLISH YEAR 4 ────────────────────────────────────────────────────────

export const engYear4: Standard[] = [
  {
    id: "eng-4-la01",
    code: "AC9E4LA01",
    yearLevel: "Year 4",
    subject: "English",
    strand: "Language",
    title: "Understand that Standard Australian English is one of many social dialects",
    description: "Students explore how language varies between social groups and understand the role of Standard Australian English.",
    explanation: "Language changes depending on who you're talking to, where you are, and the situation. Formal language is used in school and official settings. Informal language is used with friends. Students learn that Standard Australian English is used in education and media, but other dialects and languages are equally valid.",
    successLooksLike: [
      "Can distinguish between formal and informal language",
      "Can adjust language for different audiences",
      "Understands why Standard Australian English is used in certain contexts",
      "Shows respect for different ways of speaking"
    ],
    activities: [
      { id: "eng-4-la01-a1", title: "Formal vs Informal", type: "paper-practice", instruction: "Rewrite each informal sentence in formal language, and each formal sentence in informal:\n1. 'Hey! Wanna come to my place after school?' (make formal)\n2. 'I would like to request permission to leave early.' (make informal)\n3. 'That movie was sick!' (make formal)\n4. 'We regret to inform you that the event has been cancelled.' (make informal)\nWhen would you use each version?", expectedOutcome: "Accurate register shifts with contextual understanding." },
      { id: "eng-4-la01-a2", title: "Language in Context", type: "write", instruction: "Write a text message to your friend about a school camp.\nThen write a letter to the principal about the same camp.\nThen write a diary entry about the camp.\nHighlight 3 differences between each version.", expectedOutcome: "Three versions with clear register differences identified." },
      { id: "eng-4-la01-a3", title: "Slang Dictionary", type: "research", instruction: "Create a mini-dictionary of 10 slang words or phrases used by your age group. For each, write: the word, what it means, an example sentence, and the formal equivalent. Discuss: Why do different groups create their own words?", expectedOutcome: "A slang dictionary showing understanding of language variation." }
    ]
  },
  {
    id: "eng-4-la05",
    code: "AC9E4LA05",
    yearLevel: "Year 4",
    subject: "English",
    strand: "Language",
    title: "Understand how adverb groups add meaning to verbs",
    description: "Students learn how adverbs and adverb phrases describe how, when, where, and how often something happens.",
    explanation: "Adverbs modify verbs — they tell us HOW (quickly, carefully), WHEN (yesterday, soon), WHERE (outside, here), and HOW OFTEN (always, sometimes) something happens. Adverb phrases are groups of words that do the same job ('in the morning', 'with great care'). Using adverbs makes writing more precise and interesting.",
    successLooksLike: [
      "Can identify adverbs and adverb phrases in sentences",
      "Can categorise adverbs by type (how, when, where, how often)",
      "Can add adverbs to improve writing",
      "Uses adverbs purposefully in own writing"
    ],
    activities: [
      { id: "eng-4-la05-a1", title: "Adverb Categories", type: "paper-practice", instruction: "Sort these adverbs into 4 groups — How, When, Where, How Often:\nquickly, yesterday, outside, always, carefully, tomorrow, here, never, loudly, soon, everywhere, sometimes, gently, later, nearby, often\nAdd 2 more to each group.", expectedOutcome: "Adverbs correctly categorised with original additions." },
      { id: "eng-4-la05-a2", title: "Adverb Upgrade", type: "write", instruction: "Add an adverb or adverb phrase to make each sentence more interesting:\n1. The cat sat. → The cat sat ___.\n2. She sang. → She sang ___.\n3. They played. → They played ___.\n4. He ran. → He ran ___.\n5. We ate dinner. → We ate dinner ___.\nRewrite each sentence with the adverb in a different position. Does the meaning change?", expectedOutcome: "Sentences enhanced with appropriate adverbs, with positional variations." },
      { id: "eng-4-la05-a3", title: "Action Scene", type: "create", instruction: "Write an action scene (a chase, a race, or a rescue) using at least 10 different adverbs. Underline each adverb and label it (how/when/where/how often). Make the scene exciting!", expectedOutcome: "A vivid action scene with varied, purposeful adverb use." }
    ]
  },
  {
    id: "eng-4-ly01",
    code: "AC9E4LY01",
    yearLevel: "Year 4",
    subject: "English",
    strand: "Literacy",
    title: "Use comprehension strategies to build literal and inferred meaning",
    description: "Students use strategies to understand what a text directly says and what is implied.",
    explanation: "Literal meaning is what the text directly states. Inferred meaning is what you figure out from clues. Good readers make predictions, visualise, ask questions, make connections, and draw conclusions. 'Reading between the lines' means using text evidence plus your own knowledge.",
    successLooksLike: [
      "Can identify information directly stated in a text",
      "Can make inferences using evidence from the text",
      "Can make predictions and check them while reading",
      "Can explain the difference between literal and inferred meaning"
    ],
    activities: [
      { id: "eng-4-ly01-a1", title: "Literal vs Inferred", type: "paper-practice", instruction: "Read: 'Sarah slammed her books on the desk and stared out the window. Rain poured down the glass. She had been looking forward to the excursion all week.'\nWrite 2 things you know for SURE (literal) and 2 things you can INFER. Explain what clues helped you.", expectedOutcome: "Correct literal facts and reasonable inferences with textual evidence." },
      { id: "eng-4-ly01-a2", title: "Prediction Journal", type: "write", instruction: "While reading a book, stop at 3 different points. At each stop, write:\n- What has happened so far\n- What I predict will happen next\n- Why I think this (clues from the text)\nAfter finishing, check your predictions!", expectedOutcome: "Three predictions with textual evidence and reflection on accuracy." },
      { id: "eng-4-ly01-a3", title: "Inference Cards", type: "create", instruction: "Write 5 short scenarios (2-3 sentences each) that require inference. Example: 'Maya looked at the dark clouds and grabbed her umbrella before leaving the house.' (We can infer it might rain.)\nSwap with a partner and solve each other's inference cards.", expectedOutcome: "Five well-crafted scenarios requiring inference skills." }
    ]
  },
  {
    id: "eng-4-le01",
    code: "AC9E4LE01",
    yearLevel: "Year 4",
    subject: "English",
    strand: "Literature",
    title: "Discuss how authors and illustrators make stories exciting and engaging",
    description: "Students analyse how narrative techniques like tension, humour, and suspense engage readers.",
    explanation: "Authors use specific techniques to keep readers interested: building tension (making the reader worried about what will happen), using cliffhangers (stopping at an exciting moment), creating humour (making readers laugh), and developing surprising twists. Students learn to identify these techniques and use them in their own writing.",
    successLooksLike: [
      "Can identify tension-building techniques in stories",
      "Can explain how an author creates suspense or humour",
      "Can use some of these techniques in own narrative writing",
      "Can discuss the effect of narrative choices on the reader"
    ],
    activities: [
      { id: "eng-4-le01-a1", title: "Tension Timeline", type: "paper-practice", instruction: "Read a story or chapter and draw a 'tension graph' — a line that goes up when tension increases and down when it decreases. Label key moments. Where is the highest point of tension (climax)? What techniques did the author use to build it?", expectedOutcome: "A tension graph with labelled moments and analysis of techniques." },
      { id: "eng-4-le01-a2", title: "Cliffhanger Endings", type: "write", instruction: "Write the ending of a chapter that ends on a cliffhanger. The reader should NEED to keep reading! Use techniques like:\n- Short, dramatic sentences\n- An unanswered question\n- A sudden surprise\n- A character in danger\nWrite 2 different cliffhanger endings for the same scenario.", expectedOutcome: "Two effective cliffhanger endings using identifiable techniques." },
      { id: "eng-4-le01-a3", title: "Author Study", type: "research", instruction: "Choose an author you enjoy (e.g., Andy Griffiths, Roald Dahl, Aaron Blabey). Read or revisit a section of their work and answer:\n1. What makes their writing engaging?\n2. Do they use humour, suspense, or surprise?\n3. What is special about their characters?\n4. Write a paragraph in their style.", expectedOutcome: "Analytical responses with a style-imitation paragraph." }
    ]
  },
  {
    id: "eng-4-ly02",
    code: "AC9E4LY02",
    yearLevel: "Year 4",
    subject: "English",
    strand: "Literacy",
    title: "Plan, draft and publish imaginative, informative and persuasive texts",
    description: "Students create texts across genres using the writing process with growing independence.",
    explanation: "Year 4 students write in three main modes: imaginative (stories, poems), informative (reports, explanations), and persuasive (arguments, reviews). They learn that each mode has different structures and language features. The writing process (plan, draft, revise, edit, publish) becomes more independent.",
    successLooksLike: [
      "Can write effectively in imaginative, informative, and persuasive modes",
      "Uses the writing process independently",
      "Adapts structure and language for different text types",
      "Revises and edits with increasing sophistication"
    ],
    activities: [
      { id: "eng-4-ly02-a1", title: "Persuasive Letter", type: "write", instruction: "Write a persuasive letter to your principal about something you'd like to change at school. Include:\n- A formal greeting\n- Your opinion clearly stated\n- Three reasons with evidence/examples\n- A counter-argument (what someone might disagree with) and your response\n- A polite conclusion asking for action", expectedOutcome: "A well-structured persuasive letter with evidence and counter-argument." },
      { id: "eng-4-ly02-a2", title: "Narrative with Dialogue", type: "create", instruction: "Write a narrative (1 page) that includes:\n- A strong opening hook\n- At least 6 lines of dialogue with correct punctuation\n- A description using all 5 senses\n- A problem and resolution\n- A satisfying ending\nUse paragraphs to organise your writing.", expectedOutcome: "A well-crafted narrative with properly punctuated dialogue and sensory detail." },
      { id: "eng-4-ly02-a3", title: "Explanation Text", type: "write", instruction: "Write an explanation text answering one of these questions:\n- Why do we have seasons?\n- How does a bicycle work?\n- Why do leaves change colour?\nInclude: a title, an opening definition, step-by-step explanation using 'because', 'this causes', 'as a result', and a concluding statement. Add a labelled diagram.", expectedOutcome: "A clear explanation with cause-effect language and supporting diagram." }
    ]
  }
];

// ─── ENGLISH YEAR 5 ────────────────────────────────────────────────────────

export const engYear5: Standard[] = [
  {
    id: "eng-5-la01",
    code: "AC9E5LA01",
    yearLevel: "Year 5",
    subject: "English",
    strand: "Language",
    title: "Understand how texts vary in purpose, structure and language features",
    description: "Students identify how different text types (narrative, informative, persuasive) are structured differently and use different language.",
    explanation: "Different texts serve different purposes and are built differently. A narrative tells a story (orientation, complication, resolution). An information report presents facts (introduction, body paragraphs by topic). A persuasive text argues a point (thesis, arguments with evidence, conclusion). Each type uses specific language features.",
    successLooksLike: [
      "Can identify whether a text is narrative, informative, or persuasive",
      "Can describe the structure of each text type",
      "Can identify language features specific to each type",
      "Can write a short text in each type maintaining correct structure"
    ],
    activities: [
      { id: "eng-5-la01-a1", title: "Text Type Detective", type: "paper-practice", instruction: "For each text type (Narrative, Information Report, Persuasive), create a chart with:\n- Purpose (Why is it written?)\n- Structure (What sections does it have?)\n- Language features (What special words/phrases does it use?)\n- Example (Name a text you've read of this type)", expectedOutcome: "Accurate charts showing deep understanding of each text type." },
      { id: "eng-5-la01-a2", title: "One Topic, Three Ways", type: "write", instruction: "Choose a topic (e.g., 'Dogs') and write about it in 3 different text types:\n1. A narrative about a dog's adventure\n2. An information report about dogs\n3. A persuasive text: 'Dogs make the best pets'\nHighlight the different language and structure in each.", expectedOutcome: "Three texts with clear structural and linguistic differences." },
      { id: "eng-5-la01-a3", title: "Structure Analysis", type: "investigate", instruction: "Find one example each of a narrative, informative text, and persuasive text. For each:\n- Label the structural sections\n- Highlight 3 language features specific to that type\n- Explain how the structure helps achieve the purpose", expectedOutcome: "Three annotated texts with structural and linguistic analysis." }
    ]
  },
  {
    id: "eng-5-la05",
    code: "AC9E5LA05",
    yearLevel: "Year 5",
    subject: "English",
    strand: "Language",
    title: "Understand how noun groups and adjective groups can be expanded",
    description: "Students learn to create complex noun groups with pre-modifiers and qualifiers to add detail.",
    explanation: "Instead of writing 'the dog', students learn to expand noun groups: 'the large, shaggy golden retriever puppy from next door'. Each word added gives more precise information. This technique transforms basic writing into detailed, engaging prose.",
    successLooksLike: [
      "Can identify noun groups in sentences",
      "Can expand simple noun groups with adjectives and qualifiers",
      "Can create complex noun groups for precise description",
      "Uses expanded noun groups purposefully in writing"
    ],
    activities: [
      { id: "eng-5-la05-a1", title: "Noun Group Expansion", type: "paper-practice", instruction: "Expand each simple noun group step by step:\n'the dog' → 'the big dog' → 'the big brown dog' → 'the big brown dog with floppy ears'\nNow you try:\n1. 'a car' (expand 4 times)\n2. 'the house' (expand 4 times)\n3. 'some children' (expand 4 times)", expectedOutcome: "Progressive expansion showing understanding of noun group structure." },
      { id: "eng-5-la05-a2", title: "Description Challenge", type: "write", instruction: "Write a description of a scene (a beach, a market, or a forest) where every noun has at least 2 modifiers. Underline each expanded noun group.\nExample: 'The tall, ancient oak trees swayed in the cold, biting wind.'", expectedOutcome: "A rich description with consistently expanded noun groups." },
      { id: "eng-5-la05-a3", title: "Before and After", type: "paper-practice", instruction: "Here's a 'boring' paragraph. Rewrite it by expanding every noun group:\n'A boy walked down a street. He saw a cat. The cat sat on a wall. The boy patted the cat. The cat purred.'\nYour version should paint a vivid picture in the reader's mind.", expectedOutcome: "A dramatically improved paragraph with detailed noun groups." }
    ]
  },
  {
    id: "eng-5-la06",
    code: "AC9E5LA06",
    yearLevel: "Year 5",
    subject: "English",
    strand: "Language",
    title: "Understand the use of vocabulary to express greater precision of meaning",
    description: "Students develop vocabulary awareness, choosing precise words over general ones.",
    explanation: "Good writers choose exact words rather than general ones. Instead of 'nice', they write 'delightful', 'pleasant', or 'charming' depending on the exact meaning. Students learn to use synonyms with slightly different shades of meaning and build a rich vocabulary for writing.",
    successLooksLike: [
      "Chooses precise words over general ones",
      "Can generate synonyms and explain subtle differences",
      "Uses subject-specific vocabulary accurately",
      "Can identify how word choice affects meaning and tone"
    ],
    activities: [
      { id: "eng-5-la06-a1", title: "Word Ladders", type: "paper-practice", instruction: "Arrange these synonyms from weakest to strongest:\n1. angry: annoyed, irritated, furious, enraged, cross\n2. happy: ecstatic, pleased, content, overjoyed, glad\n3. cold: freezing, cool, chilly, icy, nippy\n4. big: enormous, large, huge, gigantic, massive\nWrite a sentence for the weakest and strongest word in each group.", expectedOutcome: "Correct ordering and sentences showing understanding of degree." },
      { id: "eng-5-la06-a2", title: "Banned Words", type: "write", instruction: "Write a paragraph about your favourite place WITHOUT using these banned words: nice, good, big, small, said, went, got.\nFor each banned word, list 5 better alternatives you could use instead.", expectedOutcome: "A paragraph with precise vocabulary and alternative word banks." },
      { id: "eng-5-la06-a3", title: "Connotation Detective", type: "investigate", instruction: "Some words mean similar things but feel different. For each pair, explain the different feeling:\n1. 'home' vs 'house'\n2. 'cheap' vs 'affordable'\n3. 'stubborn' vs 'determined'\n4. 'thin' vs 'slender'\n5. 'nosy' vs 'curious'\nWrite sentences showing how each word creates a different impression.", expectedOutcome: "Clear explanations of connotative differences with illustrative sentences." }
    ]
  },
  {
    id: "eng-5-le01",
    code: "AC9E5LE01",
    yearLevel: "Year 5",
    subject: "English",
    strand: "Literature",
    title: "Identify and explain characteristic features of literary texts",
    description: "Students analyse narrative structure, character development, and themes in literary texts.",
    explanation: "Literary texts have recognisable features. Narratives have orientation (who, where, when), complication (problem/conflict), and resolution (how it's solved). Characters develop and change. Themes are the big ideas or messages. Students learn to analyse how these elements work together.",
    successLooksLike: [
      "Can identify narrative structure elements",
      "Can track how a character develops through a story",
      "Can identify themes and messages in texts",
      "Can compare literary features across different texts"
    ],
    activities: [
      { id: "eng-5-le01-a1", title: "Character Arc", type: "paper-practice", instruction: "Choose a character from a novel or story. Create a character arc showing how they change:\n- Beginning: What were they like? What did they want?\n- Middle: What challenges did they face? How did they respond?\n- End: How did they change? What did they learn?\nUse quotes from the text as evidence.", expectedOutcome: "A detailed character arc with textual evidence." },
      { id: "eng-5-le01-a2", title: "Theme Analysis", type: "write", instruction: "Think about a story you've read. Identify the theme (e.g., friendship, courage, growing up, belonging). Write a paragraph explaining:\n- What the theme is\n- How the author shows this theme through characters and events\n- What message the author wants readers to take away\nUse at least 2 examples from the text.", expectedOutcome: "A well-supported theme analysis with textual evidence." },
      { id: "eng-5-le01-a3", title: "Book Comparison", type: "paper-practice", instruction: "Compare two books or stories you've read. Create a table comparing:\n- Setting\n- Main character traits\n- Type of conflict\n- Theme\n- Narrative structure\n- Author's writing style\nWrite a paragraph: Which book is more effective and why?", expectedOutcome: "Detailed comparison with evaluative paragraph." }
    ]
  },
  {
    id: "eng-5-ly01",
    code: "AC9E5LY01",
    yearLevel: "Year 5",
    subject: "English",
    strand: "Literacy",
    title: "Navigate and read texts for specific purposes, applying comprehension strategies",
    description: "Students use skimming, scanning, and detailed reading strategies depending on their purpose.",
    explanation: "Different reading purposes require different strategies. Skimming (quick overview) helps you get the gist. Scanning (searching for specific info) helps find facts. Detailed reading (slow, careful) helps you deeply understand. Students learn to choose the right strategy for their purpose.",
    successLooksLike: [
      "Can skim a text to identify the main idea",
      "Can scan a text to find specific information",
      "Uses detailed reading for complex or important passages",
      "Adjusts reading strategy based on purpose"
    ],
    activities: [
      { id: "eng-5-ly01-a1", title: "Speed Reading Challenge", type: "paper-practice", instruction: "Using a non-fiction text:\n1. SKIM (30 seconds): Write the main topic and 3 key ideas\n2. SCAN (1 minute): Find these specific details: [a date, a number, a name]\n3. DETAILED READ (5 minutes): Read one section carefully and summarise in your own words\nReflect: How was your reading different each time?", expectedOutcome: "Evidence of three different reading strategies applied purposefully." },
      { id: "eng-5-ly01-a2", title: "Research Skills", type: "investigate", instruction: "Choose a topic to research (e.g., an endangered animal). Find information from 3 different sources. For each source:\n- Record the title and type of source\n- Write 3 key facts you found\n- Rate the source's reliability (1-5) and explain why\nCombine your research into a short summary.", expectedOutcome: "Research from multiple sources with critical evaluation." },
      { id: "eng-5-ly01-a3", title: "Note-Taking Methods", type: "paper-practice", instruction: "Read an article or text chapter and take notes using TWO different methods:\n1. Dot-point notes (key facts in short points)\n2. Mind map (main idea in centre, details branching out)\nWhich method worked better for you? Why? Use your notes to write a summary without looking at the original text.", expectedOutcome: "Two sets of notes with reflection and an accurate summary." }
    ]
  },
  {
    id: "eng-5-ly02",
    code: "AC9E5LY02",
    yearLevel: "Year 5",
    subject: "English",
    strand: "Literacy",
    title: "Plan, draft and publish texts, choosing and experimenting with text structures",
    description: "Students write across genres with increasing control of structure, language, and the writing process.",
    explanation: "Year 5 students become more independent writers who can choose the best structure for their purpose. They experiment with different ways to organise ideas, use more sophisticated vocabulary, and refine their writing through multiple drafts. They begin to develop their own writing voice.",
    successLooksLike: [
      "Plans writing with clear structure before drafting",
      "Experiments with different text structures",
      "Uses revision to strengthen content and voice",
      "Publishes polished texts for different audiences"
    ],
    activities: [
      { id: "eng-5-ly02-a1", title: "Narrative: Show Don't Tell", type: "create", instruction: "Write a narrative scene where a character is scared WITHOUT ever using the word 'scared' or 'afraid'. Instead, SHOW fear through:\n- Physical reactions (heart pounding, hands shaking)\n- Actions (backing away, looking around wildly)\n- Thoughts (What was that? I need to get out of here.)\n- Setting details (shadows, creaking, silence)\nAim for 1 page.", expectedOutcome: "A narrative scene that effectively conveys fear through showing techniques." },
      { id: "eng-5-ly02-a2", title: "Persuasive Speech", type: "write", instruction: "Write a persuasive speech (1 page) on a topic you feel strongly about. Include:\n- A powerful opening hook\n- Your position stated clearly\n- Three arguments with evidence\n- Rhetorical questions\n- Emotive language\n- A call to action conclusion\nMark your persuasive techniques in the margin.", expectedOutcome: "An effective persuasive speech with identified techniques." },
      { id: "eng-5-ly02-a3", title: "Writing Voice", type: "write", instruction: "Write about 'A Day at the Beach' in 3 different voices:\n1. A excited 5-year-old\n2. A bored teenager\n3. A nature documentary narrator\nDiscuss: How did you change your word choice, sentence structure, and tone for each voice?", expectedOutcome: "Three distinct voice samples with analytical reflection." }
    ]
  }
];

// ─── ENGLISH YEAR 6 ────────────────────────────────────────────────────────

export const engYear6: Standard[] = [
  {
    id: "eng-6-la01",
    code: "AC9E6LA01",
    yearLevel: "Year 6",
    subject: "English",
    strand: "Language",
    title: "Understand that different registers are used in different contexts",
    description: "Students understand and can switch between formal and informal registers appropriately.",
    explanation: "Register refers to the level of formality in language. Formal register is used in essays, speeches, and official documents. Informal register is used in conversations and personal texts. Students learn to identify register and switch between them depending on purpose, audience, and context.",
    successLooksLike: [
      "Can identify formal and informal registers in texts",
      "Can switch between registers appropriately",
      "Understands the relationship between register and context",
      "Uses appropriate register in own writing for different purposes"
    ],
    activities: [
      { id: "eng-6-la01-a1", title: "Register Switch", type: "write", instruction: "Write the same message in 3 registers:\nTopic: You broke a window at school\n1. Text message to your friend\n2. Email to your teacher\n3. Formal letter to the principal\nAnalyse: What vocabulary, sentence structure, and tone changed between each?", expectedOutcome: "Three texts with clear register differences and analytical reflection." },
      { id: "eng-6-la01-a2", title: "Register Spectrum", type: "paper-practice", instruction: "Place these texts on a spectrum from most informal to most formal:\n- A birthday party invitation text\n- A job application letter\n- A recipe blog post\n- A scientific research paper\n- A social media post\n- A news article\n- A speech to parliament\nExplain your reasoning for each placement.", expectedOutcome: "Correct ordering with justified reasoning for each text type." },
      { id: "eng-6-la01-a3", title: "Inappropriate Register", type: "create", instruction: "Write 3 funny examples of the WRONG register being used:\n1. A text message written in super formal language\n2. A formal report written in text-speak\n3. A recipe written like a dramatic novel\nThen explain why the register doesn't work in each context.", expectedOutcome: "Three humorous mismatched register examples with analysis." }
    ]
  },
  {
    id: "eng-6-la04",
    code: "AC9E6LA04",
    yearLevel: "Year 6",
    subject: "English",
    strand: "Language",
    title: "Understand how the use of complex sentences can clarify relationships",
    description: "Students learn to use complex sentences with subordinate clauses to show cause, time, and condition.",
    explanation: "Complex sentences join ideas to show relationships between them. Subordinating conjunctions like 'because' (cause), 'when/while/after' (time), 'if/unless' (condition), and 'although/even though' (contrast) create these relationships. Using complex sentences makes writing more sophisticated and precise.",
    successLooksLike: [
      "Can identify main and subordinate clauses",
      "Can use subordinating conjunctions correctly",
      "Can write complex sentences showing different relationships",
      "Uses a mix of simple, compound, and complex sentences"
    ],
    activities: [
      { id: "eng-6-la04-a1", title: "Clause Identification", type: "paper-practice", instruction: "In each sentence, underline the main clause and circle the subordinate clause. Write what relationship the subordinate clause shows (cause, time, condition, contrast):\n1. Although it was raining, the match continued.\n2. She left early because she felt unwell.\n3. If you study hard, you will pass the test.\n4. While the teacher was talking, Tom drew in his notebook.\n5. We celebrated after we won the game.", expectedOutcome: "Correct clause identification and relationship labelling." },
      { id: "eng-6-la04-a2", title: "Sentence Combining", type: "write", instruction: "Combine each pair into one complex sentence using the conjunction in brackets:\n1. It was cold. We went swimming. (although)\n2. I will go to the park. It stops raining. (when)\n3. She practised every day. She wanted to make the team. (because)\n4. You eat your vegetables. You can have dessert. (if)\nWrite 4 more complex sentences of your own.", expectedOutcome: "Correctly combined sentences and original complex sentences." },
      { id: "eng-6-la04-a3", title: "Sentence Variety Paragraph", type: "create", instruction: "Write a paragraph about 'A Memorable Day' using exactly:\n- 2 simple sentences\n- 2 compound sentences (joined with and, but, or, so)\n- 3 complex sentences (with subordinate clauses)\nLabel each sentence type in the margin. Does the variety make it more interesting to read?", expectedOutcome: "A paragraph with correctly identified sentence types showing deliberate variety." }
    ]
  },
  {
    id: "eng-6-la06",
    code: "AC9E6LA06",
    yearLevel: "Year 6",
    subject: "English",
    strand: "Language",
    title: "Understand how authors use language to position readers",
    description: "Students analyse how word choice and language techniques influence readers' attitudes and opinions.",
    explanation: "Authors make deliberate choices to influence how readers think and feel. Emotive language makes readers feel emotions. Modality (must/should/might) shows certainty or possibility. Evaluative language (brilliant/terrible) reveals the author's opinion. Understanding these tools helps students both analyse texts and write persuasively.",
    successLooksLike: [
      "Can identify emotive and evaluative language in texts",
      "Can explain how language choices position the reader",
      "Can analyse how modality affects meaning",
      "Can use positioning techniques purposefully in own writing"
    ],
    activities: [
      { id: "eng-6-la06-a1", title: "Language Analysis", type: "paper-practice", instruction: "Compare these two descriptions of the same event:\nA: 'The brave firefighters heroically rescued the terrified family from the devastating blaze.'\nB: 'Firefighters removed a family from a house fire.'\nList 5 emotive/evaluative words from version A. How does each word try to make the reader feel? Which version is more persuasive? Why?", expectedOutcome: "Identified emotive words with analysis of reader positioning." },
      { id: "eng-6-la06-a2", title: "Modality Scale", type: "write", instruction: "Rewrite this sentence at 5 levels of certainty:\n'Students should wear uniforms.'\n1. Very uncertain (might/could/possibly)\n2. Slightly uncertain (should/probably)\n3. Neutral (can/may)\n4. Fairly certain (will/must)\n5. Absolutely certain (always/definitely must)\nWhen would you use each level? Write a persuasive paragraph using high modality.", expectedOutcome: "Five versions showing understanding of modality with contextual discussion." },
      { id: "eng-6-la06-a3", title: "Bias Detection", type: "investigate", instruction: "Find two articles or opinions about the same topic (e.g., social media, homework, screen time). For each:\n- Highlight 5 words/phrases that reveal the author's position\n- Is the author for or against? How can you tell?\n- What techniques do they use to persuade?\nWrite your own balanced version presenting both sides.", expectedOutcome: "Critical analysis of two texts with a balanced response." }
    ]
  },
  {
    id: "eng-6-le01",
    code: "AC9E6LE01",
    yearLevel: "Year 6",
    subject: "English",
    strand: "Literature",
    title: "Analyse how text structures and language features work together in different types of texts",
    description: "Students examine how literary texts create meaning through structure, character, setting, and language.",
    explanation: "In Year 6, students develop deeper analytical skills. They examine how authors craft narratives — how the plot structure creates tension, how setting contributes to mood, how dialogue reveals character, and how language choices create effects. They move from describing what happens to analysing why and how.",
    successLooksLike: [
      "Can analyse how structure contributes to a text's meaning",
      "Can explain the effect of specific language choices",
      "Can discuss how setting creates mood and atmosphere",
      "Can write sophisticated analyses of literary texts"
    ],
    activities: [
      { id: "eng-6-le01-a1", title: "Setting as Mood", type: "write", instruction: "Write two descriptions of the same place (e.g., a forest) with completely different moods:\n1. A peaceful, safe forest\n2. A dark, threatening forest\nUse different vocabulary, sentence lengths, and literary devices for each. Then explain: What techniques created each mood?", expectedOutcome: "Two contrasting descriptions with analytical explanation of techniques." },
      { id: "eng-6-le01-a2", title: "Author's Craft Analysis", type: "paper-practice", instruction: "Choose a page from a novel you're reading. Analyse the author's craft:\n- Quote 3 effective phrases and explain why they work\n- Identify any literary devices (simile, metaphor, personification)\n- How does sentence length vary and what effect does it create?\n- What is the mood and how is it created?\nWrite a paragraph about this author's writing style.", expectedOutcome: "Detailed craft analysis with evidence and evaluative comments." },
      { id: "eng-6-le01-a3", title: "Point of View Shift", type: "create", instruction: "Take a well-known fairy tale and rewrite a scene from a different character's point of view (e.g., the wolf in Three Little Pigs, the stepmother in Cinderella). How does changing the narrator change:\n- What information the reader gets?\n- How events are interpreted?\n- Who the reader sympathises with?", expectedOutcome: "A retelling with analytical discussion of point of view effects." }
    ]
  },
  {
    id: "eng-6-ly01",
    code: "AC9E6LY01",
    yearLevel: "Year 5",
    subject: "English",
    strand: "Literacy",
    title: "Select, navigate and read texts for a range of purposes",
    description: "Students independently select appropriate texts, apply reading strategies, and synthesise information across sources.",
    explanation: "Year 6 readers are becoming independent. They choose texts that match their purpose, apply the right reading strategies, take effective notes, and combine information from multiple sources. They critically evaluate what they read and form their own opinions based on evidence.",
    successLooksLike: [
      "Selects appropriate texts for specific purposes",
      "Applies different reading strategies flexibly",
      "Synthesises information from multiple sources",
      "Critically evaluates the reliability and bias of texts"
    ],
    activities: [
      { id: "eng-6-ly01-a1", title: "Source Evaluation", type: "investigate", instruction: "Research a topic using 4 different types of sources: a book, a website, a video, and a person (interview). For each source, evaluate:\n- Is the information accurate?\n- Is it up to date?\n- Is there any bias?\n- How useful was it?\nRank your sources from most to least reliable and explain.", expectedOutcome: "Four sources evaluated with a justified reliability ranking." },
      { id: "eng-6-ly01-a2", title: "Synthesis Challenge", type: "write", instruction: "Read 3 short texts about the same topic. Write a synthesis that:\n- Combines information from all three sources\n- Notes where sources agree and disagree\n- Draws your own conclusion based on the evidence\n- Cites which source each piece of information came from", expectedOutcome: "A well-organised synthesis with proper attribution." },
      { id: "eng-6-ly01-a3", title: "Critical Reading", type: "paper-practice", instruction: "Read an opinion piece or advertisement and answer:\n1. What is the main argument or message?\n2. What evidence is provided?\n3. What evidence is missing?\n4. What persuasive techniques are used?\n5. Do you agree or disagree? Why?\nRate the text's persuasiveness out of 10 and justify your rating.", expectedOutcome: "Critical analysis with evaluative judgement." }
    ]
  },
  {
    id: "eng-6-ly02",
    code: "AC9E6LY02",
    yearLevel: "Year 6",
    subject: "English",
    strand: "Literacy",
    title: "Plan, draft and publish texts, selecting aspects of subject matter and particular language features",
    description: "Students write sophisticated texts across genres with deliberate choices about content, structure, and language.",
    explanation: "Year 6 students are confident writers who make deliberate choices. They select the best structure for their purpose, choose vocabulary carefully for effect, vary sentence types for impact, and craft their writing to engage specific audiences. They refine their personal writing voice.",
    successLooksLike: [
      "Makes deliberate choices about structure and language",
      "Writes with a distinctive personal voice",
      "Creates texts that engage and impact the reader",
      "Uses the full writing process independently"
    ],
    activities: [
      { id: "eng-6-ly02-a1", title: "Short Story", type: "create", instruction: "Write a short story (2 pages) that demonstrates your best writing. Include:\n- An engaging hook in the first paragraph\n- Developed characters with distinct personalities\n- A setting that contributes to the mood\n- Conflict and resolution\n- Show don't tell techniques\n- A mix of sentence types\n- A satisfying ending\nAfter writing, annotate 5 places where you made a deliberate writing choice and explain why.", expectedOutcome: "A polished short story with self-annotation showing metacognitive awareness." },
      { id: "eng-6-ly02-a2", title: "Feature Article", type: "write", instruction: "Write a feature article about a topic that matters to you (environment, technology, sport, etc.). Include:\n- An attention-grabbing headline\n- An engaging lead paragraph\n- Subheadings to organise information\n- Expert quotes (real or created)\n- Statistics or facts\n- An image caption\n- A concluding paragraph with your perspective", expectedOutcome: "A professional-style feature article with journalistic conventions." },
      { id: "eng-6-ly02-a3", title: "Comparative Essay", type: "write", instruction: "Write a comparison of two books, films, or topics you know well. Structure:\n- Introduction (what you're comparing and why)\n- Body paragraph 1: Similarity\n- Body paragraph 2: Similarity\n- Body paragraph 3: Key difference\n- Conclusion: Your evaluation — which is better and why?\nUse comparative language: similarly, in contrast, however, on the other hand.", expectedOutcome: "A well-structured comparative essay with appropriate language." }
    ]
  }
];
