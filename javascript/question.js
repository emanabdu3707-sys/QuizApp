const questions = [
{
 category :"programming",
 questions: [
  {
    question: "Which keyword is block-scoped?",
    options: ["var", "let", "const", "none"],
    correctanswer: 1,
  },
  {
    question: "What is the output of typeof null?",
    options: ["null", "object", "undefined", "number"],
    correctanswer: 1,
  },
  {
    question: "Which operator checks both value and type?",
    options: ["==", "=", "===", "!="],
    correctanswer: 2,
  },
  {
    question: "What is hoisting in JavaScript?",
    options: [
      "Moving variables to bottom",
      "Variables declared after use",
      "JS moves declarations to top",
      "Removing variables"
    ],
    correctanswer: 2,
  },
  {
    question: "Which is NOT a JavaScript data type?",
    options: ["String", "Boolean", "Float", "Undefined"],
    correctanswer: 2,
  },
  {
    question: "What does NaN mean?",
    options: ["Not a Number", "Null and Number", "New and Null", "Negative Number"],
    correctanswer: 0,
  },
  {
    question: "Which method converts JSON string to object?",
    options: ["JSON.parse()", "JSON.stringify()", "JSON.object()", "JSON.convert()"],
    correctanswer: 0,
  },
  {
    question: "What is a closure?",
    options: [
      "Function inside function",
      "Variable inside loop",
      "Function with preserved scope",
      "Object inside function"
    ],
    correctanswer: 2,
  },
  {
    question: "Which array method returns a new array?",
    options: ["push()", "pop()", "map()", "shift()"],
    correctanswer: 2,
  },
  {
    question: "What does this refer to in a normal function?",
    options: ["global object", "calling object", "function itself", "undefined"],
    correctanswer: 1,
  },

  // Node.js
  {
    question: "What is Node.js?",
    options: ["Framework", "Language", "Runtime environment", "Database"],
    correctanswer: 2,
  },
  {
    question: "Node.js uses which JavaScript engine?",
    options: ["SpiderMonkey", "Chakra", "V8", "Nashorn"],
    correctanswer: 2,
  },
  {
    question: "Which module handles file system?",
    options: ["http", "fs", "url", "path"],
    correctanswer: 1,
  },
  {
    question: "Which command installs a package globally?",
    options: ["npm install", "npm install -g", "npm get", "npm add"],
    correctanswer: 1,
  },
  {
    question: "What is Express.js?",
    options: ["Database", "Node.js framework", "JS compiler", "Browser"],
    correctanswer: 1,
  },
  {
    question: "Middleware in Express is?",
    options: [
      "Database",
      "Function between request and response",
      "Router",
      "Template"
    ],
    correctanswer: 1,
  },
  {
    question: "Which object gives environment variables?",
    options: ["env", "process", "global", "system"],
    correctanswer: 1,
  },
  {
    question: "Which HTTP method updates data?",
    options: ["GET", "POST", "PUT", "DELETE"],
    correctanswer: 1,
  },
  {
    question: "What does package.json store?",
    options: [
      "Database schema",
      "App configuration & dependencies",
      "HTML files",
      "CSS files"
    ],
    correctanswer: 1,
  },
  {
    question: "Which method sends JSON response in Express?",
    options: ["res.send()", "res.json()", "res.write()", "res.end()"],
    corrcetanswer: 1,
  },
  {
    question: "What is the event loop?",
    options: [
      "Loop inside function",
      "Handles async operations",
      "Database loop",
      "Infinite loop"
    ],
    correctanswer: 1,
  },
  {
    question: "Which is asynchronous?",
    options: ["for loop", "console.log", "setTimeout", "if statement"],
    correctanswer: 2,
  },
  {
    question: "Which Express middleware parses JSON?",
    options: ["bodyParser", "express.json()", "jsonParser", "parseJson"],
    correctanswer: 1,
  },
  {
    question: "Which architecture helps Node handle multiple requests?",
    options: [
      "Blocking I/O",
      "Multi-threading",
      "Event-driven architecture",
      "Loops"
    ],
    correctanswer: 2,
  },{
     question:"HTML stands for __________ ",
     options:[
        "HyperText Markup Language ",
        "HyperText Machine Language " ,
        " HyperText Marking Language ",
         " HighText Marking Language "
        ],
        correctanswer: 0,
  },
],
},

{
  category: "geography",
  questions: [
    {
      question: "Which is the largest continent in the world?",
      options: ["Africa", "Asia", "Europe", "Australia"],
      correctanswer: 1,
    },
    {
      question: "Which is the longest river in the world?",
      options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
      correctanswer: 1,
    },
    {
      question: "Which country has the largest population?",
      options: ["India", "USA", "China", "Russia"],
      correctanswer: 0,
    },
    {
      question: "Which is the smallest continent?",
      options: ["Europe", "Antarctica", "Australia", "South America"],
      correctanswer: 2,
    },
    {
      question: "Mount Everest is located in which mountain range?",
      options: ["Andes", "Alps", "Himalayas", "Rockies"],
      correctanswer: 2,
    },
    {
      question: "Which ocean is the largest?",
      options: ["Atlantic", "Indian", "Arctic", "Pacific"],
      correctanswer: 3,
    },
    {
      question: "Which desert is the largest in the world?",
      options: ["Sahara", "Gobi", "Kalahari", "Antarctic Desert"],
      correctanswer: 3,
    },
    {
      question: "Which country is known as the Land of the Rising Sun?",
      options: ["China", "Japan", "Thailand", "South Korea"],
      correctanswer: 1,
    },
    {
      question: "Which is the capital of Australia?",
      options: ["Sydney", "Melbourne", "Canberra", "Perth"],
      correctanswer: 2,
    },
    {
      question: "Which line divides the Earth into Northern and Southern Hemispheres?",
      options: ["Prime Meridian", "Tropic of Cancer", "Equator", "Arctic Circle"],
      correctanswer: 2,
    },
    {
      question: "Which continent is also a country?",
      options: ["Africa", "Europe", "Australia", "Antarctica"],
      correctanswer: 2,
    },
    {
      question: "Which is the coldest continent?",
      options: ["Europe", "Asia", "Antarctica", "North America"],
      correctanswer: 2,
    },
    {
      question: "Which country has the most number of islands?",
      options: ["Indonesia", "Philippines", "Japan", "Sweden"],
      correctanswer: 3,
    },
    {
      question: "Which ocean lies between Africa and Australia?",
      options: ["Atlantic", "Pacific", "Indian", "Arctic"],
      correctanswer: 2,
    },
    {
      question: "Which is the highest waterfall in the world?",
      options: ["Niagara Falls", "Angel Falls", "Victoria Falls", "Iguazu Falls"],
      correctanswer: 1,
    },
    {
      question: "Which country is known as the Roof of the World?",
      options: ["Nepal", "Tibet", "Bhutan", "Afghanistan"],
      correctanswer: 1,
    },
    {
      question: "Which continent has the most countries?",
      options: ["Asia", "Africa", "Europe", "South America"],
      correctanswer: 1,
    },
    {
      question: "Which river flows through Egypt?",
      options: ["Amazon", "Nile", "Tigris", "Danube"],
      correctanswer: 1,
    },
    {
      question: "Which is the largest island in the world?",
      options: ["Greenland", "Madagascar", "Borneo", "New Guinea"],
      correctanswer: 0,
    },
    {
      question: "Which sea separates Europe and Africa?",
      options: ["Red Sea", "Black Sea", "Mediterranean Sea", "Caspian Sea"],
      correctanswer: 2,
    },
    {
      question: "Which country has the longest coastline?",
      options: ["USA", "Australia", "Russia", "Canada"],
      correctanswer: 3,
    },
    {
      question: "Which is the driest place on Earth?",
      options: ["Sahara Desert", "Atacama Desert", "Gobi Desert", "Kalahari Desert"],
      correctanswer: 1,
    },
    {
      question: "Which continent has no permanent human population?",
      options: ["Australia", "Antarctica", "Africa", "Europe"],
      correctanswer: 1,
    },
    {
      question: "Which mountain range separates Europe and Asia?",
      options: ["Himalayas", "Andes", "Ural Mountains", "Alps"],
      correctanswer: 2,
    },
    {
      question: "Which country is both in Europe and Asia?",
      options: ["Italy", "Turkey", "France", "Spain"],
      correctanswer: 1,
    },
  ],
},
{
  category: "mathematics",
  questions: [
    {
      question: "What is the value of 2 + 3?",
      options: ["4", "5", "6", "7"],
      correctanswer: 1,
    },
    {
      question: "What is the square of 5?",
      options: ["10", "20", "25", "30"],
      correctanswer: 2,
    },
    {
      question: "What is the cube of 3?",
      options: ["6", "9", "27", "81"],
      correctanswer: 2,
    },
    {
      question: "What is the value of 10 ÷ 2?",
      options: ["2", "4", "5", "10"],
      correctanswer: 2,
    },
    {
      question: "What is 7 × 8?",
      options: ["54", "56", "64", "48"],
      correctanswer: 1,
    },
    {
      question: "What is the value of √49?",
      options: ["5", "6", "7", "8"],
      correctanswer: 2,
    },
    {
      question: "What is 15 − 9?",
      options: ["5", "6", "7", "8"],
      correctanswer: 1,
    },
    {
      question: "What is the value of 6²?",
      options: ["12", "24", "36", "48"],
      correctanswer: 2,
    },
    {
      question: "What is 9 × 9?",
      options: ["72", "81", "90", "99"],
      correctanswer: 1,
    },
    {
      question: "What is the value of 100 ÷ 4?",
      options: ["20", "25", "30", "40"],
      correctanswer: 1,
    },
    {
      question: "What is the perimeter of a square with side 4?",
      options: ["8", "12", "16", "20"],
      correctanswer: 2,
    },
    {
      question: "What is the area of a rectangle (length 5, width 3)?",
      options: ["8", "15", "20", "30"],
      correctanswer: 1,
    },
    {
      question: "What is the value of 3 + 5 × 2?",
      options: ["16", "13", "10", "11"],
      correctanswer: 1,
    },
    {
      question: "What is the value of (8 − 3) × 4?",
      options: ["20", "24", "16", "12"],
      correctanswer: 0,
    },
    {
      question: "What is 1/2 expressed as a decimal?",
      options: ["0.25", "0.5", "0.75", "1"],
      correctanswer: 1,
    },
    {
      question: "What is 25% of 200?",
      options: ["25", "50", "75", "100"],
      correctanswer: 1,
    },
    {
      question: "What is the sum of angles in a triangle?",
      options: ["90°", "180°", "270°", "360°"],
      correctanswer: 1,
    },
    {
      question: "What is the value of π (approx)?",
      options: ["2.14", "3.14", "4.14", "5.14"],
      correctanswer: 1,
    },
    {
      question: "What is the LCM of 4 and 6?",
      options: ["6", "8", "12", "24"],
      correctanswer: 2,
    },
    {
      question: "What is the HCF of 8 and 12?",
      options: ["2", "4", "6", "8"],
      correctanswer: 1,
    },
    {
      question: "What is the value of 2³?",
      options: ["4", "6", "8", "16"],
      correctanswer: 2,
    },
    {
      question: "How many sides does a hexagon have?",
      options: ["5", "6", "7", "8"],
      correctanswer: 1,
    },
    {
      question: "What is the value of 0 × 100?",
      options: ["0", "1", "100", "Undefined"],
      correctanswer: 0,
    },
    {
      question: "What is the next prime number after 7?",
      options: ["9", "10", "11", "13"],
      correctanswer: 2,
    },
    {
      question: "What is the average of 2, 4, and 6?",
      options: ["3", "4", "5", "6"],
      correctanswer: 1,
    },
  ],
},
{
  category: "biology",
  questions: [
    {
      question: "What is the basic unit of life?",
      options: ["Atom", "Cell", "Tissue", "Organ"],
      correctanswer: 1,
    },
    {
      question: "Which organelle is known as the powerhouse of the cell?",
      options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi body"],
      correctanswer: 2,
    },
    {
      question: "Which gas is released during photosynthesis?",
      options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"],
      correctanswer: 1,
    },
    {
      question: "Which pigment is responsible for photosynthesis?",
      options: ["Carotene", "Xanthophyll", "Chlorophyll", "Melanin"],
      correctanswer: 2,
    },
    {
      question: "Which part of the plant conducts water?",
      options: ["Phloem", "Xylem", "Cortex", "Cambium"],
      correctanswer: 1,
    },
    {
      question: "What is the process by which plants make food?",
      options: ["Respiration", "Transpiration", "Photosynthesis", "Digestion"],
      correctanswer: 2,
    },
    {
      question: "Which vitamin is produced in the human skin by sunlight?",
      options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
      correctanswer: 3,
    },
    {
      question: "What is the largest organ in the human body?",
      options: ["Heart", "Liver", "Skin", "Lung"],
      correctanswer: 2,
    },
    {
      question: "Which blood cells help in clotting?",
      options: ["RBC", "WBC", "Platelets", "Plasma"],
      correctanswer: 2,
    },
    {
      question: "Which system controls body activities?",
      options: ["Digestive system", "Respiratory system", "Nervous system", "Circulatory system"],
      correctanswer: 2,
    },
    {
      question: "What is the normal human body temperature?",
      options: ["35°C", "36°C", "37°C", "38°C"],
      correctanswer: 2,
    },
    {
      question: "Which part of the brain controls balance?",
      options: ["Cerebrum", "Cerebellum", "Medulla", "Pons"],
      correctanswer: 1,
    },
    {
      question: "Which organ pumps blood in the human body?",
      options: ["Liver", "Brain", "Heart", "Kidney"],
      correctanswer: 2,
    },
    {
      question: "Which nutrient is needed for growth and repair?",
      options: ["Carbohydrates", "Fats", "Proteins", "Vitamins"],
      correctanswer: 2,
    },
    {
      question: "Which disease is caused by lack of Vitamin C?",
      options: ["Rickets", "Scurvy", "Beriberi", "Night blindness"],
      correctanswer: 1,
    },
    {
      question: "Which blood group is known as universal donor?",
      options: ["A", "B", "AB", "O"],
      correctanswer: 3,
    },
    {
      question: "Which part of the plant makes food?",
      options: ["Root", "Stem", "Leaf", "Flower"],
      correctanswer: 2,
    },
    {
      question: "Which gas is essential for respiration?",
      options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"],
      correctanswer: 1,
    },
    {
      question: "What is the scientific name of humans?",
      options: ["Homo erectus", "Homo sapiens", "Homo habilis", "Australopithecus"],
      correctanswer: 1,
    },
    {
      question: "Which part of the eye controls light entry?",
      options: ["Lens", "Retina", "Pupil", "Cornea"],
      correctanswer: 2,
    },
    {
      question: "Which organ filters blood in humans?",
      options: ["Heart", "Kidney", "Liver", "Lungs"],
      correctanswer: 1,
    },
    {
      question: "Which disease is caused by bacteria?",
      options: ["Malaria", "Tuberculosis", "Dengue", "Influenza"],
      correctanswer: 1,
    },
    {
      question: "Which hormone regulates blood sugar?",
      options: ["Thyroxine", "Insulin", "Adrenaline", "Estrogen"],
      correctanswer: 1,
    },
    {
      question: "Which part of the plant absorbs water?",
      options: ["Leaf", "Stem", "Root", "Flower"],
      correctanswer: 2,
    },
    {
      question: "Which organ helps in breathing?",
      options: ["Heart", "Liver", "Lungs", "Kidney"],
      correctanswer: 2,
    },
  ],
},
];



