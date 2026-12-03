window.QUIZ_DATA = {
  schools: [
    {
      id: 'dyatmika',
      name: 'Dyatmika',
      defaultTeachers: [
        { id: 'aan', name: 'Mr. Aan', pin: 'Coding2026' },
        { id: 'rizqi', name: 'Mr. Rizqi', pin: 'Coding2026' },
        { id: 'ghana', name: 'Mr. Ghana', pin: 'Coding2026' }
      ],
      defaultStudents: [
        'Liam Anthony Hopff',
        'Elliot Putu Manifold McCabe',
        'Sean Dominico Zheng',
        'Alexander Adrian Rodriguez Charlex',
        'Anak Agung Gde Arkana Darmawangsa Dalem',
        'Amelie Kyla Arianto',
        'Romano Leonardo Ronca',
        'Inez Maia Saraswati Jarvis',
        'Calvin Alvario Saelendra (Yin Hao)',
        'Elsa Mira Zaunbrecher',
        'Fabian Bimasakti Permata',
        'Oscar Philip Riddington',
        'Zacharias Nyoman Taihuttu',
        'Nadine Saffiya Carey C',
        'Camilla Luna Boegh'
      ]
    },
    {
      id: 'alam-kidz',
      name: 'Alam Kidz',
      defaultTeachers: [
        { id: 'wira', name: 'Mr. Wira', pin: 'Coding2026' }
      ],
      defaultStudents: [
        'Lea Alora Obiglio',
        'Naisha Elizabeth Ward',
        'Travis Alexander Ward',
        'Ella Agung Lukin',
        'I Putu Bagus Alit Arya Mahesa',
        'Leksana Gaharu Winarto',
        'I Made Kenzie Wedarta',
        'Huszka Ayu Viola Lova',
        'Leon Obezianov',
        'Mohammed Arkeanu Issaputra',
        'I Wayan Bagus Winarta',
        'Emma',
        'Leo',
        'Lef'
      ]
    }
  ],
  defaultTeachers: [
    { id: 'aan', name: 'Mr. Aan', pin: 'Coding2026' },
    { id: 'rizqi', name: 'Mr. Rizqi', pin: 'Coding2026' },
    { id: 'ghana', name: 'Mr. Ghana', pin: 'Coding2026' }
  ],
  defaultStudents: [
    'Liam Anthony Hopff',
    'Elliot Putu Manifold McCabe',
    'Sean Dominico Zheng',
    'Alexander Adrian Rodriguez Charlex',
    'Anak Agung Gde Arkana Darmawangsa Dalem',
    'Amelie Kyla Arianto',
    'Romano Leonardo Ronca',
    'Inez Maia Saraswati Jarvis',
    'Calvin Alvario Saelendra (Yin Hao)',
    'Elsa Mira Zaunbrecher',
    'Fabian Bimasakti Permata',
    'Oscar Philip Riddington',
    'Zacharias Nyoman Taihuttu',
    'Nadine Saffiya Carey C',
    'Camilla Luna Boegh'
  ],
  categories: [
    'All',
    'Coding Basics',
    'MakeCode Blocks',
    'The Agent & Coordinates',
    'Loops & Decisions',
    'Variables & Events'
  ],
  questions: [
    {
      id: 1,
      category: 'Coding Basics',
      difficulty: 'Easy',
      typeLabel: 'What is Coding?',
      question: 'What does "coding" mean when we play Minecraft Education?',
      options: [
        'Giving clear step-by-step instructions so the computer or Agent knows what to do',
        'Playing Survival mode without using any blocks',
        'Drawing pictures of animals on paper',
        'Deleting your Minecraft world and starting a new one'
      ],
      correctIndex: 0,
      hint: 'Think of coding like giving a clear recipe to a robot helper so it knows every step.',
      explanation: 'Coding means giving step-by-step instructions to a computer or The Agent so they can build, move, or solve tasks automatically.'
    },
    {
      id: 2,
      category: 'Coding Basics',
      difficulty: 'Easy',
      typeLabel: 'Algorithm',
      question: 'An "algorithm" is a step-by-step plan to finish a job. Which of these is an algorithm for making the Agent plant a tree?',
      options: [
        '1. Move forward  2. Dig a hole  3. Place a sapling',
        '1. Close Minecraft  2. Turn off the screen',
        'A list of your favorite block colors',
        'Running around randomly without a plan'
      ],
      correctIndex: 0,
      hint: 'An algorithm must have clear steps in the right order from start to finish.',
      explanation: 'An algorithm is a step-by-step plan in order. Step 1, Step 2, and Step 3 tell the Agent exactly how to finish the task.'
    },
    {
      id: 3,
      category: 'Coding Basics',
      difficulty: 'Easy',
      typeLabel: 'Order Matters (Sequence)',
      question: 'Look at these MakeCode blocks. If we put [agent move forward] BEFORE [agent place down], what changes?',
      blocks: [
        { color: 'agent', indent: 0, parts: ['agent place', '[down]'] },
        { color: 'agent', indent: 0, parts: ['agent move', '[forward]', 'by', '[1]'] }
      ],
      options: [
        'The Agent moves to the next spot first and places the block in the new spot instead',
        'Nothing changes at all',
        'The Agent disappears from the world',
        'The blocks turn into water'
      ],
      correctIndex: 0,
      hint: 'Just like putting on socks before shoes—if you swap the order, the result changes!',
      explanation: 'Computers follow blocks from top to bottom. Moving first and placing second puts the block one step farther forward.'
    },
    {
      id: 4,
      category: 'Coding Basics',
      difficulty: 'Easy',
      typeLabel: 'What is a Bug?',
      question: 'You wanted your Agent to walk forward and build a bridge, but it turned left and fell into water instead! What do coders call a mistake like this in a program?',
      options: [
        'A Bug',
        'A Biome',
        'A Torch',
        'A Crafting Table'
      ],
      correctIndex: 0,
      hint: 'It has the same name as a tiny insect!',
      explanation: 'A "bug" is a mistake or error in your code blocks that makes the program do something you did not expect.'
    },
    {
      id: 5,
      category: 'Coding Basics',
      difficulty: 'Easy',
      typeLabel: 'Debugging',
      question: 'After finding a mistake in your MakeCode blocks, you test it again and fix the wrong block. What is this fixing step called?',
      options: [
        'Debugging',
        'Mining',
        'Swimming',
        'Enchanting'
      ],
      correctIndex: 0,
      hint: 'If the mistake is called a "bug", removing the mistake is called "de-..."!',
      explanation: 'Debugging means checking your blocks, finding what went wrong, and fixing it so the Agent works properly.'
    },
    {
      id: 6,
      category: 'Coding Basics',
      difficulty: 'Medium',
      typeLabel: 'Breaking Down a Big Job',
      question: 'A student wants to build a big castle, so she splits it into smaller jobs: first the floor, next the walls, then the roof. What smart coding habit is this?',
      options: [
        'Breaking a big problem into smaller, easier steps (Decomposition)',
        'Guessing random blocks until something works',
        'Deleting all blocks in the world',
        'Playing without using Code Builder'
      ],
      correctIndex: 0,
      hint: 'Big builds feel much easier when you finish one small piece at a time!',
      explanation: 'Breaking a big project into smaller parts (decomposition) makes coding and building much easier to plan and check.'
    },
    {
      id: 7,
      category: 'MakeCode Blocks',
      difficulty: 'Easy',
      typeLabel: 'Opening Code Builder',
      question: 'Which key on your keyboard opens Code Builder in Minecraft Education?',
      blocks: [
        { color: 'chat', indent: 0, parts: ['Open Code Builder', '[Press ?]'] }
      ],
      options: [
        'The E key',
        'The C key',
        'The M key',
        'The Spacebar'
      ],
      correctIndex: 1,
      hint: 'Think of the first letter of the word "Code"!',
      explanation: 'Pressing the C key opens Code Builder so you can start snapping MakeCode blocks together.'
    },
    {
      id: 8,
      category: 'MakeCode Blocks',
      difficulty: 'Easy',
      typeLabel: 'Block Coding',
      question: 'How do you build a program in Microsoft MakeCode?',
      blocks: [
        { color: 'chat', indent: 0, parts: ['on chat command', '["hi"]'] },
        { color: 'blocks', indent: 1, parts: ['say', '["Hello!"]'] }
      ],
      options: [
        'By snapping colorful puzzle blocks together',
        'By typing thousands of 1s and 0s by hand',
        'By breaking diamond blocks with a pickaxe',
        'By shouting into the microphone'
      ],
      correctIndex: 0,
      hint: 'Look at the colored shapes in MakeCode—they snap together just like LEGO or puzzle pieces!',
      explanation: 'MakeCode uses visual puzzle blocks that snap together cleanly so students can build programs without syntax typos.'
    },
    {
      id: 9,
      category: 'MakeCode Blocks',
      difficulty: 'Easy',
      typeLabel: 'On Start Block',
      question: 'When do the blocks inside this blue "on start" block run?',
      blocks: [
        { color: 'chat', indent: 0, parts: ['on start'] },
        { color: 'agent', indent: 1, parts: ['agent teleport to player'] }
      ],
      options: [
        'Right away when you press the green Play button in Code Builder',
        'Only when it rains in Minecraft',
        'Only after you break 10 trees',
        'They never run at all'
      ],
      correctIndex: 0,
      hint: 'Look at the word "start"—it happens right when your program begins!',
      explanation: 'Any blocks placed inside "on start" run automatically as soon as your MakeCode program begins.'
    },
    {
      id: 10,
      category: 'MakeCode Blocks',
      difficulty: 'Easy',
      typeLabel: 'On Chat Command',
      question: 'How do you make the blocks inside "on chat command" run in Minecraft?',
      blocks: [
        { color: 'chat', indent: 0, parts: ['on chat command', '["jump"]'] },
        { color: 'blocks', indent: 1, parts: ['teleport to', '[~0 ~5 ~0]'] }
      ],
      options: [
        'Open the game chat and type the word jump',
        'Press the Esc key three times',
        'Throw a block on the ground',
        'Sleep in a Minecraft bed'
      ],
      correctIndex: 0,
      hint: 'Check the word inside the white bubble on the block: "jump"!',
      explanation: 'When you type "jump" in the Minecraft chat window and press Enter, the "on chat command" block runs its code.'
    },
    {
      id: 11,
      category: 'MakeCode Blocks',
      difficulty: 'Easy',
      typeLabel: 'Say Block',
      question: 'What does this MakeCode stack do when you type "hello" in chat?',
      blocks: [
        { color: 'chat', indent: 0, parts: ['on chat command', '["hello"]'] },
        { color: 'chat', indent: 1, parts: ['say', '["Welcome to my world!"]'] }
      ],
      options: [
        'Displays the message "Welcome to my world!" in the game chat',
        'Spawns a Creeper next to the player',
        'Changes the time from day to night',
        'Gives the player a diamond sword'
      ],
      correctIndex: 0,
      hint: 'Read the block name: "say" prints words onto the chat screen.',
      explanation: 'The "say" block prints a text message into the Minecraft chat so players can read greetings, clues, or scores.'
    },
    {
      id: 12,
      category: 'MakeCode Blocks',
      difficulty: 'Medium',
      typeLabel: 'Pause Block',
      question: 'Why might a coder add a "pause (ms) 1000" block between two Agent moves?',
      blocks: [
        { color: 'agent', indent: 0, parts: ['agent move', '[forward]', 'by', '[1]'] },
        { color: 'loop', indent: 0, parts: ['pause (ms)', '[1000]'] },
        { color: 'agent', indent: 0, parts: ['agent turn', '[right]'] }
      ],
      options: [
        'To make the Agent wait 1 second before doing the next block',
        'To delete the Agent from the game',
        'To speed up the Agent 100 times faster',
        'To turn the sky dark purple'
      ],
      correctIndex: 0,
      hint: '1000 milliseconds (ms) equals 1 whole second. "Pause" means taking a short break!',
      explanation: 'The pause block tells the program to wait (1000 ms = 1 second) so you can watch each step clearly.'
    },
    {
      id: 13,
      category: 'The Agent & Coordinates',
      difficulty: 'Easy',
      typeLabel: 'Meet The Agent',
      question: 'Who is "The Agent" in Minecraft Education?',
      options: [
        'A friendly robot helper you control using MakeCode blocks',
        'A monster that chases you in the dark',
        'A villager who only sells bread',
        'A horse that cannot be ridden'
      ],
      correctIndex: 0,
      hint: 'It appears beside you when you open Code Builder and waits for your block instructions.',
      explanation: 'The Agent is your programmable robot friend in Minecraft Education that moves, turns, mines, and places blocks for you.'
    },
    {
      id: 14,
      category: 'The Agent & Coordinates',
      difficulty: 'Easy',
      typeLabel: 'Teleport Agent',
      question: 'Why do students often put "agent teleport to player" at the start of their code?',
      blocks: [
        { color: 'chat', indent: 0, parts: ['on chat command', '["come"]'] },
        { color: 'agent', indent: 1, parts: ['agent teleport to player'] }
      ],
      options: [
        'To bring the Agent right next to you so it starts building where you are standing',
        'To send the Agent far away where you cannot see it',
        'To change your game mode to Survival',
        'To empty your hotbar'
      ],
      correctIndex: 0,
      hint: 'If you walked far away from your Agent, how do you call it back to your side?',
      explanation: '"agent teleport to player" brings the Agent right to your spot so your next building blocks happen right in front of you.'
    },
    {
      id: 15,
      category: 'The Agent & Coordinates',
      difficulty: 'Easy',
      typeLabel: 'Move & Turn',
      question: 'Look at these blocks. What does the Agent do step by step?',
      blocks: [
        { color: 'agent', indent: 0, parts: ['agent move', '[forward]', 'by', '[3]'] },
        { color: 'agent', indent: 0, parts: ['agent turn', '[right]'] }
      ],
      options: [
        'Walks 3 blocks straight ahead, then turns to face right',
        'Turns right first, then walks backward 3 blocks',
        'Jumps 3 blocks up into the sky and stops',
        'Places 3 blocks behind itself without moving'
      ],
      correctIndex: 0,
      hint: 'Read from top to bottom: first "move forward by 3", then "turn right".',
      explanation: 'Because MakeCode runs top to bottom, the Agent moves 3 blocks forward first and then turns right.'
    },
    {
      id: 16,
      category: 'The Agent & Coordinates',
      difficulty: 'Easy',
      typeLabel: 'Place vs Destroy',
      question: 'What is the difference between "agent place" and "agent destroy"?',
      blocks: [
        { color: 'agent', indent: 0, parts: ['agent place', '[down]'] },
        { color: 'agent', indent: 0, parts: ['agent destroy', '[forward]'] }
      ],
      options: [
        '"agent place" puts a block down, while "agent destroy" breaks a block',
        'Both blocks only make the Agent spin around',
        '"agent place" breaks blocks, while "agent destroy" builds houses',
        'They only work when the Agent is flying'
      ],
      correctIndex: 0,
      hint: '"Place" means putting something down; "destroy" means breaking something in the way.',
      explanation: 'Use "agent place" to build with blocks from the Agent’s inventory, and "agent destroy" to mine or clear blocks.'
    },
    {
      id: 17,
      category: 'The Agent & Coordinates',
      difficulty: 'Medium',
      typeLabel: '3D Coordinates (X, Y, Z)',
      question: 'In Minecraft positions (X, Y, Z), which letter controls going UP and DOWN (height)?',
      blocks: [
        { color: 'blocks', indent: 0, parts: ['Position', '[X: 10]', '[Y: 64]', '[Z: 5]'] }
      ],
      options: [
        'X',
        'Y',
        'Z',
        'A'
      ],
      correctIndex: 1,
      hint: 'It is the middle letter of X, Y, Z—think "Y goes up to the skY!"',
      explanation: 'In Minecraft, X moves East/West, Z moves North/South, and Y controls height (up toward the sky or down toward bedrock).'
    },
    {
      id: 18,
      category: 'The Agent & Coordinates',
      difficulty: 'Medium',
      typeLabel: 'Relative Position (~)',
      question: 'Look at the position [~0 ~5 ~0]. What does the middle number ~5 do?',
      blocks: [
        { color: 'blocks', indent: 0, parts: ['place', '[gold block]', 'at', '[~0 ~5 ~0]'] }
      ],
      options: [
        'Places the gold block 5 blocks UP above where you are standing right now',
        'Places the gold block 5 blocks underground',
        'Deletes 5 gold blocks from your bag',
        'Teleports you to the ocean'
      ],
      correctIndex: 0,
      hint: 'Remember: the middle spot is Y (height), and +5 means 5 blocks higher than your current spot!',
      explanation: 'The ~ symbol measures from where you are standing. Since Y is in the middle, ~0 ~5 ~0 means 5 blocks straight up from you.'
    },
    {
      id: 19,
      category: 'Loops & Decisions',
      difficulty: 'Easy',
      typeLabel: 'Repeat Loop',
      question: 'Why do coders use a green "repeat 4 times" block instead of dragging the same move-and-turn blocks 4 times?',
      blocks: [
        { color: 'loop', indent: 0, parts: ['repeat', '[4]', 'times do'] },
        { color: 'agent', indent: 1, parts: ['agent move', '[forward]', 'by', '[5]'] },
        { color: 'agent', indent: 1, parts: ['agent turn', '[left]'] }
      ],
      options: [
        'It keeps the code short, neat, and easy to change',
        'Because MakeCode only lets you use 2 blocks total',
        'Because repeat makes the Agent walk backward',
        'Because loops turn dirt into diamonds'
      ],
      correctIndex: 0,
      hint: 'Imagine making a 50-block tall tower—using "repeat" saves you from stacking 50 identical blocks!',
      explanation: 'A repeat loop saves time and keeps your workspace tidy by repeating the blocks inside automatically.'
    },
    {
      id: 20,
      category: 'Loops & Decisions',
      difficulty: 'Easy',
      typeLabel: 'Counting with Loops',
      question: 'How many blocks will the Agent place when this code finishes?',
      blocks: [
        { color: 'loop', indent: 0, parts: ['repeat', '[4]', 'times do'] },
        { color: 'agent', indent: 1, parts: ['agent place', '[down]'] },
        { color: 'agent', indent: 1, parts: ['agent move', '[forward]', 'by', '[1]'] }
      ],
      options: [
        '4 blocks in a line',
        '1 block only',
        '10 blocks in a circle',
        '0 blocks'
      ],
      correctIndex: 0,
      hint: 'Count how many times the loop runs: it places 1 block each time for 4 times!',
      explanation: 'The Agent places 1 block and moves 1 step forward, repeated 4 times—making a line of 4 blocks.'
    },
    {
      id: 21,
      category: 'Loops & Decisions',
      difficulty: 'Easy',
      typeLabel: 'Agent Climbing Up',
      question: 'If the Agent starts on the ground and runs these blocks, where will it be at the end?',
      blocks: [
        { color: 'loop', indent: 0, parts: ['repeat', '[3]', 'times do'] },
        { color: 'agent', indent: 1, parts: ['agent move', '[up]', 'by', '[1]'] }
      ],
      options: [
        '3 blocks higher up in the air',
        '3 blocks deeper underground',
        'Still sitting on the ground in the same spot',
        '3 blocks to the left'
      ],
      correctIndex: 0,
      hint: '1 block up, repeated 3 times = 1 + 1 + 1 blocks up!',
      explanation: 'Moving up by 1 block, 3 times in a row, lifts the Agent 3 blocks above the ground.'
    },
    {
      id: 22,
      category: 'Loops & Decisions',
      difficulty: 'Medium',
      typeLabel: 'If ... Then Decision',
      question: 'What does a blue "if ... then" block help the Agent do?',
      blocks: [
        { color: 'logic', indent: 0, parts: ['if', '[agent detect block forward]', 'then'] },
        { color: 'agent', indent: 1, parts: ['agent turn', '[left]'] }
      ],
      options: [
        'Check a condition first and only do the action if it is true',
        'Repeat the same move forever without checking anything',
        'Turn off the Minecraft sound',
        'Save the world to a USB drive'
      ],
      correctIndex: 0,
      hint: 'Think of real life: "IF it is raining, THEN open an umbrella."',
      explanation: 'An "if ... then" block checks if something is true (like a block ahead) before deciding to run the blocks inside.'
    },
    {
      id: 23,
      category: 'Loops & Decisions',
      difficulty: 'Medium',
      typeLabel: 'If ... Then ... Else',
      question: 'Look at these blocks. If there IS a stone wall right in front of the Agent, what will the Agent do?',
      blocks: [
        { color: 'logic', indent: 0, parts: ['if', '[agent detect block forward]', 'then'] },
        { color: 'agent', indent: 1, parts: ['agent turn', '[left]'] },
        { color: 'logic', indent: 0, parts: ['else'] },
        { color: 'agent', indent: 1, parts: ['agent move', '[forward]', 'by', '[1]'] }
      ],
      options: [
        'Turn left so it does not bump into the stone wall',
        'Walk forward straight through the stone wall',
        'Jump backward 5 blocks',
        'Dig straight down'
      ],
      correctIndex: 0,
      hint: 'Since there IS a wall ahead, "agent detect block forward" is TRUE—so check the "then" part!',
      explanation: 'Because a block is detected in front, the condition is true. The Agent runs the "then" branch and turns left.'
    },
    {
      id: 24,
      category: 'Loops & Decisions',
      difficulty: 'Easy',
      typeLabel: 'Forever Loop',
      question: 'What does a "forever" block do in MakeCode?',
      blocks: [
        { color: 'loop', indent: 0, parts: ['forever'] },
        { color: 'blocks', indent: 1, parts: ['spawn', '[chicken]', 'at', '[~0 ~2 ~0]'] }
      ],
      options: [
        'Keeps repeating the blocks inside again and again until you stop the code',
        'Runs the blocks only one time and stops',
        'Waits until tomorrow before running',
        'Deletes all animals in the world'
      ],
      correctIndex: 0,
      hint: 'Read the name of the block: "forever" never stops repeating on its own while the code runs!',
      explanation: 'The "forever" loop runs its inside blocks over and over without stopping until you press Stop in Code Builder.'
    },
    {
      id: 25,
      category: 'Variables & Events',
      difficulty: 'Easy',
      typeLabel: 'What is a Variable?',
      question: 'Look at this red block: [set steps to 5]. What is "steps"?',
      blocks: [
        { color: 'variable', indent: 0, parts: ['set', '[steps]', 'to', '[5]'] }
      ],
      options: [
        'A Variable—like a labeled box that stores the number 5',
        'A type of Minecraft monster',
        'A button that closes Code Builder',
        'A wooden stair block'
      ],
      correctIndex: 0,
      hint: 'Imagine a box with a sticker on it that says "steps", and inside the box is the number 5.',
      explanation: 'A variable is a named storage spot that holds a value (like a number) so your blocks can remember and reuse it.'
    },
    {
      id: 26,
      category: 'Variables & Events',
      difficulty: 'Medium',
      typeLabel: 'Changing a Variable',
      question: 'Start with [set coins to 0], then repeat [change coins by 1] 3 times. What number is stored in "coins" at the end?',
      blocks: [
        { color: 'variable', indent: 0, parts: ['set', '[coins]', 'to', '[0]'] },
        { color: 'loop', indent: 0, parts: ['repeat', '[3]', 'times do'] },
        { color: 'variable', indent: 1, parts: ['change', '[coins]', 'by', '[1]'] }
      ],
      options: [
        '3',
        '0',
        '1',
        '10'
      ],
      correctIndex: 0,
      hint: 'Start at 0, then add 1 three times: 0 + 1 + 1 + 1 = ?',
      explanation: 'Starting at 0 and adding 1 three times inside the repeat loop updates the "coins" variable to 3.'
    },
    {
      id: 27,
      category: 'Variables & Events',
      difficulty: 'Easy',
      typeLabel: 'Pick Random Block',
      question: 'What does the purple "pick random 1 to 6" block do?',
      blocks: [
        { color: 'math', indent: 0, parts: ['pick random', '[1]', 'to', '[6]'] }
      ],
      options: [
        'Picks a surprise number from 1 to 6, just like rolling a dice!',
        'Always picks the number 1 every single time',
        'Counts backward from 100 to 0',
        'Places 6 grass blocks in a row'
      ],
      correctIndex: 0,
      hint: 'Think of a board game dice with numbers 1 through 6 on its sides!',
      explanation: '"pick random 1 to 6" chooses any whole number between 1 and 6 at random, great for mini-games and surprise builds.'
    },
    {
      id: 28,
      category: 'Variables & Events',
      difficulty: 'Medium',
      typeLabel: 'Functions (My Blocks)',
      question: 'Why do MakeCode programmers create a custom function block like [call buildWall]?',
      blocks: [
        { color: 'function', indent: 0, parts: ['function', '[buildWall]'] },
        { color: 'agent', indent: 1, parts: ['agent place', '[forward]'] },
        { color: 'function', indent: 0, parts: ['call', '[buildWall]'] }
      ],
      options: [
        'To save a group of steps under one name so they can reuse it easily',
        'To make the sun set faster',
        'To lock the player inside a cave',
        'To change all blocks into sand'
      ],
      correctIndex: 0,
      hint: 'If you need to build 4 walls, saving the wall steps inside one named block lets you call it again and again!',
      explanation: 'A function bundles steps under one custom name so you can reuse that whole action anytime with a single block.'
    },
    {
      id: 29,
      category: 'Variables & Events',
      difficulty: 'Medium',
      typeLabel: 'Fill Blocks',
      question: 'What does the green "blocks fill" block help you do quickly in Minecraft?',
      blocks: [
        { color: 'blocks', indent: 0, parts: ['blocks fill', '[glass]', 'from', '[~1 ~0 ~0]', 'to', '[~3 ~2 ~0]'] }
      ],
      options: [
        'Fill a whole area with glass blocks all at once instead of placing them one by one',
        'Break only one grass block under your feet',
        'Fill your hunger bar with apples',
        'Change your skin color'
      ],
      correctIndex: 0,
      hint: 'Read the block name: "fill" puts blocks across an entire space from start to end!',
      explanation: '"blocks fill" builds big floors, walls, or windows in a single step using two corner positions.'
    },
    {
      id: 30,
      category: 'Variables & Events',
      difficulty: 'Easy',
      typeLabel: 'Player Walked Event',
      question: 'Look at this "on player walked" block. When will gold blocks appear behind the player?',
      blocks: [
        { color: 'chat', indent: 0, parts: ['on player', '[walk]'] },
        { color: 'blocks', indent: 1, parts: ['place', '[gold block]', 'at', '[~0 ~-1 ~0]'] }
      ],
      options: [
        'Every time the player walks, leaving a golden path under their feet!',
        'Only when the player stands completely still',
        'Only when the player opens the pause menu',
        'Never, because gold blocks cannot be placed'
      ],
      correctIndex: 0,
      hint: 'Walking is the event trigger here—every step runs the block inside!',
      explanation: 'Event blocks like "on player walk" listen for what the player does and run the blocks inside each time that action happens.'
    }
  ],
  glossary: [
    {
      tag: 'Basics',
      title: 'Coding, Algorithm & Bugs',
      desc: 'Coding means giving step-by-step instructions. An algorithm is your ordered plan, a bug is a mistake, and debugging means fixing it.',
      example: 'Step 1: Move Forward -> Step 2: Place Block'
    },
    {
      tag: 'MakeCode',
      title: 'Code Builder & Puzzle Blocks',
      desc: 'Press [C] in Minecraft Education to open Code Builder. Snap colorful MakeCode blocks together instead of typing tricky text code.',
      example: '[on chat command "go"] -> [agent move forward 3]'
    },
    {
      tag: 'The Agent',
      title: 'Your Robot Helper',
      desc: 'The Agent is a programmable helper robot. Use blocks to teleport it, move it, turn it, place blocks, or destroy blocks.',
      example: '[agent teleport to player] -> [agent place down]'
    },
    {
      tag: 'Loops & Logic',
      title: 'Repeat & If-Then Decisions',
      desc: 'Use "repeat" loops so you do not have to stack the same blocks over and over. Use "if ... then" to check before acting.',
      example: 'repeat 4 times { move forward, turn left }'
    },
    {
      tag: 'Data & Blocks',
      title: 'Variables & My Functions',
      desc: 'A variable is like a labeled box that holds a number (like score or steps). Functions save a group of steps under one name.',
      example: '[set steps to 5] | [call buildWall]'
    },
    {
      tag: '3D World',
      title: 'Coordinates (X, Y, Z) & ~',
      desc: 'X = East/West, Y = Up/Down (Height), Z = North/South. The ~ symbol measures from where you are standing right now.',
      example: '[~0 ~5 ~0] = 5 blocks UP from your spot'
    }
  ],
  idPack: {
    categories: {
      'All': 'Semua',
      'Coding Basics': 'Dasar Coding',
      'MakeCode Blocks': 'Blok MakeCode',
      'The Agent & Coordinates': 'The Agent & Koordinat',
      'Loops & Decisions': 'Perulangan & Keputusan',
      'Variables & Events': 'Variabel & Event'
    },
    difficulties: {
      'Easy': 'Mudah',
      'Medium': 'Sedang',
      'Hard': 'Sulit'
    },
    questions: {
      1: {
        typeLabel: 'Apa itu Coding?',
        question: 'Apa arti "coding" saat kita bermain Minecraft Education?',
        options: [
          'Memberikan langkah-langkah instruksi yang jelas agar komputer atau Agent tahu apa yang harus dilakukan',
          'Bermain mode Survival tanpa memakai blok apa pun',
          'Menggambar hewan di atas kertas',
          'Menghapus dunia Minecraft lalu membuat dunia baru'
        ],
        hint: 'Bayangkan coding seperti memberi resep yang jelas kepada robot penolong agar dia tahu setiap langkahnya.',
        explanation: 'Coding berarti memberi instruksi langkah demi langkah kepada komputer atau The Agent supaya bisa membangun, bergerak, atau menyelesaikan tugas secara otomatis.'
      },
      2: {
        typeLabel: 'Algoritma',
        question: '"Algoritma" adalah rencana langkah demi langkah untuk menyelesaikan tugas. Manakah contoh algoritma agar Agent menanam pohon?',
        options: [
          '1. Maju ke depan  2. Gali lubang  3. Tanam bibit pohon',
          '1. Tutup Minecraft  2. Matikan layar',
          'Daftar warna blok favoritmu',
          'Berlari ke sana kemari secara acak tanpa rencana'
        ],
        hint: 'Algoritma harus punya langkah yang jelas dan urut dari awal sampai selesai.',
        explanation: 'Algoritma adalah rencana langkah demi langkah yang berurutan. Langkah 1, 2, dan 3 memberi tahu Agent cara menyelesaikan tugas dengan tepat.'
      },
      3: {
        typeLabel: 'Urutan Itu Penting (Sequence)',
        question: 'Perhatikan blok MakeCode ini. Jika kita menaruh [agent move forward] SEBELUM [agent place down], apa yang berubah?',
        options: [
          'Agent bergerak ke titik berikutnya dulu, lalu menaruh blok di tempat baru itu',
          'Tidak ada yang berubah sama sekali',
          'Agent menghilang dari dunia Minecraft',
          'Semua blok berubah menjadi air'
        ],
        hint: 'Sama seperti memakai kaus kaki sebelum sepatu—jika urutannya ditukar, hasilnya berubah!',
        explanation: 'Komputer menjalankan blok dari atas ke bawah. Bergerak dulu lalu menaruh blok membuat blok diletakkan satu langkah lebih maju.'
      },
      4: {
        typeLabel: 'Apa itu Bug?',
        question: 'Kamu ingin Agent berjalan lurus membangun jembatan, tapi malah belok kiri lalu jatuh ke air! Apa sebutan kesalahan di program seperti ini?',
        options: [
          'Bug',
          'Bioma (Biome)',
          'Obor (Torch)',
          'Crafting Table'
        ],
        hint: 'Namanya sama dengan sebutan serangga kecil dalam bahasa Inggris!',
        explanation: '"Bug" adalah kesalahan atau kekeliruan pada susunan blok kodemu yang membuat program melakukan hal yang tidak kamu inginkan.'
      },
      5: {
        typeLabel: 'Debugging',
        question: 'Setelah menemukan kesalahan pada blok MakeCode, kamu mencobanya lagi dan memperbaiki blok yang salah. Disebut apakah langkah perbaikan ini?',
        options: [
          'Debugging',
          'Mining (Menambang)',
          'Swimming (Berenang)',
          'Enchanting'
        ],
        hint: 'Jika kesalahannya disebut "bug", membuang kesalahannya disebut "de-..."!',
        explanation: 'Debugging berarti mengecek blokmu, mencari bagian yang salah, lalu memperbaikinya agar Agent bekerja dengan benar.'
      },
      6: {
        typeLabel: 'Memecah Tugas Besar',
        question: 'Seorang murid ingin membangun kastil besar, jadi ia membaginya menjadi tugas kecil: lantai dulu, lalu dinding, baru atap. Kebiasaan pintar apakah ini dalam coding?',
        options: [
          'Memecah masalah besar menjadi langkah-langkah kecil yang lebih mudah (Dekomposisi)',
          'Menebak-nebak blok secara acak sampai berhasil',
          'Menghapus semua blok yang ada di dunia',
          'Bermain tanpa membuka Code Builder'
        ],
        hint: 'Bangunan besar terasa jauh lebih mudah kalau dikerjakan sedikit demi sedikit!',
        explanation: 'Memecah proyek besar menjadi bagian kecil (dekomposisi) membuat coding dan membangun jadi lebih mudah direncanakan serta dicek.'
      },
      7: {
        typeLabel: 'Membuka Code Builder',
        question: 'Tombol keyboard mana yang dipakai untuk membuka Code Builder di Minecraft Education?',
        options: [
          'Tombol E',
          'Tombol C',
          'Tombol M',
          'Tombol Spasi (Spacebar)'
        ],
        hint: 'Ingat huruf pertama dari kata "Code"!',
        explanation: 'Menekan tombol C akan membuka Code Builder supaya kamu bisa mulai menyusun blok MakeCode.'
      },
      8: {
        typeLabel: 'Block Coding',
        question: 'Bagaimana cara membuat program di Microsoft MakeCode?',
        options: [
          'Dengan menyambungkan blok puzzle warna-warni satu sama lain',
          'Dengan mengetik ribuan angka 1 dan 0 secara manual',
          'Dengan menghancurkan blok berlian memakai pickaxe',
          'Dengan berteriak ke mikrofon'
        ],
        hint: 'Lihat bentuk warna-warni di MakeCode—bloknya bisa dipasang pas seperti LEGO atau keping puzzle!',
        explanation: 'MakeCode memakai blok puzzle visual yang saling menyambung rapi sehingga murid bisa membuat program tanpa salah ketik kode teks.'
      },
      9: {
        typeLabel: 'Blok On Start',
        question: 'Kapan blok-blok di dalam kotak biru "on start" dijalankan?',
        options: [
          'Langsung saat kamu menekan tombol Play hijau di Code Builder',
          'Hanya saat turun hujan di Minecraft',
          'Hanya setelah kamu menebang 10 pohon',
          'Tidak pernah dijalankan sama sekali'
        ],
        hint: 'Lihat kata "start" (mulai)—ini terjadi tepat ketika programmu mulai berjalan!',
        explanation: 'Semua blok di dalam "on start" otomatis langsung jalan begitu program MakeCode dimulai.'
      },
      10: {
        typeLabel: 'Blok On Chat Command',
        question: 'Bagaimana cara menjalankan blok di dalam "on chat command" di Minecraft?',
        options: [
          'Buka chat permainan lalu ketik kata jump',
          'Tekan tombol Esc tiga kali',
          'Lempar satu blok ke tanah',
          'Tidur di kasur Minecraft'
        ],
        hint: 'Perhatikan kata di dalam gelembung putih pada blok: "jump"!',
        explanation: 'Saat kamu mengetik "jump" di jendela chat Minecraft lalu tekan Enter, blok "on chat command" langsung menjalankan kodenya.'
      },
      11: {
        typeLabel: 'Blok Say',
        question: 'Apa yang dilakukan susunan MakeCode ini ketika kamu mengetik "hello" di chat?',
        options: [
          'Menampilkan pesan "Welcome to my world!" di layar chat game',
          'Memunculkan Creeper di sebelah pemain',
          'Mengubah waktu dari siang menjadi malam',
          'Memberi pemain pedang berlian'
        ],
        hint: 'Baca nama bloknya: "say" menampilkan tulisan ke layar chat.',
        explanation: 'Blok "say" menulis pesan teks ke chat Minecraft sehingga pemain bisa membaca sapaan, petunjuk, atau skor.'
      },
      12: {
        typeLabel: 'Blok Pause',
        question: 'Mengapa pembuat kode menambahkan blok "pause (ms) 1000" di antara dua gerakan Agent?',
        options: [
          'Supaya Agent menunggu 1 detik sebelum menjalankan blok berikutnya',
          'Supaya Agent terhapus dari permainan',
          'Supaya Agent bergerak 100 kali lebih cepat',
          'Supaya langit berubah ungu gelap'
        ],
        hint: '1000 milidetik (ms) sama dengan 1 detik penuh. "Pause" berarti berhenti sebentar!',
        explanation: 'Blok pause menyuruh program menunggu sebentar (1000 ms = 1 detik) agar kamu bisa melihat setiap langkah dengan jelas.'
      },
      13: {
        typeLabel: 'Kenalan dengan The Agent',
        question: 'Siapakah "The Agent" di Minecraft Education?',
        options: [
          'Robot penolong yang ramah dan bisa kamu kendalikan dengan blok MakeCode',
          'Monster yang mengejarmu di kegelapan',
          'Villager yang hanya menjual roti',
          'Kuda yang tidak bisa ditunggangi'
        ],
        hint: 'Dia muncul di sampingmu saat kamu membuka Code Builder dan menunggu perintah blokmu.',
        explanation: 'The Agent adalah teman robot yang bisa diprogram di Minecraft Education untuk bergerak, berbelok, menambang, dan menaruh blok bagimu.'
      },
      14: {
        typeLabel: 'Teleport Agent',
        question: 'Mengapa murid sering meletakkan "agent teleport to player" di awal kode mereka?',
        options: [
          'Untuk memanggil Agent tepat ke sebelahmu agar mulai membangun di tempat kamu berdiri',
          'Untuk mengirim Agent jauh sekali sampai tidak terlihat',
          'Untuk mengubah mode permainan ke Survival',
          'Untuk mengosongkan tas/hotbar kamu'
        ],
        hint: 'Jika kamu berjalan jauh dari Agent, bagaimana cara memanggilnya kembali ke sisimu?',
        explanation: '"agent teleport to player" memindahkan Agent langsung ke posisimu sehingga bangunan berikutnya dibuat tepat di depanmu.'
      },
      15: {
        typeLabel: 'Bergerak & Berbelok',
        question: 'Lihat blok berikut ini. Apa yang dilakukan Agent secara berurutan?',
        options: [
          'Berjalan maju 3 blok lurus ke depan, lalu berbelok menghadap ke kanan',
          'Belok kanan dulu, lalu berjalan mundur 3 blok',
          'Melompat 3 blok ke langit lalu berhenti',
          'Menaruh 3 blok di belakang tanpa bergerak'
        ],
        hint: 'Baca dari atas ke bawah: pertama "move forward by 3" (maju 3), lalu "turn right" (belok kanan).',
        explanation: 'Karena MakeCode berjalan dari atas ke bawah, Agent maju 3 blok terlebih dahulu lalu berbelok ke kanan.'
      },
      16: {
        typeLabel: 'Place vs Destroy',
        question: 'Apa perbedaan antara "agent place" dan "agent destroy"?',
        options: [
          '"agent place" meletakkan blok, sedangkan "agent destroy" menghancurkan blok',
          'Kedua blok hanya membuat Agent berputar-putar',
          '"agent place" menghancurkan blok, sedangkan "agent destroy" membangun rumah',
          'Keduanya hanya bekerja saat Agent sedang terbang'
        ],
        hint: '"Place" artinya menaruh; "destroy" artinya menghancurkan sesuatu yang menghalangi.',
        explanation: 'Pakai "agent place" untuk membangun dengan blok dari inventori Agent, dan "agent destroy" untuk menambang atau membersihkan blok.'
      },
      17: {
        typeLabel: 'Koordinat 3D (X, Y, Z)',
        question: 'Dalam posisi Minecraft (X, Y, Z), huruf manakah yang mengatur arah NAIK dan TURUN (ketinggian)?',
        options: [
          'X',
          'Y',
          'Z',
          'A'
        ],
        hint: 'Huruf yang berada di tengah X, Y, Z—ingat saja "Y naik tinggi ke skY (langit)!"',
        explanation: 'Di Minecraft, X menggeser Timur/Barat, Z menggeser Utara/Selatan, dan Y mengatur ketinggian (naik ke langit atau turun ke dasar).'
      },
      18: {
        typeLabel: 'Posisi Relatif (~)',
        question: 'Perhatikan posisi [~0 ~5 ~0]. Apa fungsi angka tengah ~5?',
        options: [
          'Menaruh blok emas 5 blok ke ATAS dari tempat kamu berdiri sekarang',
          'Menaruh blok emas 5 blok di bawah tanah',
          'Menghapus 5 blok emas dari tasmu',
          'Memindahkanmu ke tengah lautan'
        ],
        hint: 'Ingat: bagian tengah adalah Y (tinggi), dan +5 berarti 5 blok lebih tinggi dari posisimu sekarang!',
        explanation: 'Tanda ~ mengukur jarak dari tempat kamu berdiri. Karena Y berada di tengah, ~0 ~5 ~0 berarti 5 blok lurus ke atas dari dirimu.'
      },
      19: {
        typeLabel: 'Perulangan Repeat',
        question: 'Mengapa coder memakai blok hijau "repeat 4 times" daripada menyeret blok maju-dan-belok yang sama sampai 4 kali?',
        options: [
          'Supaya kode tetap pendek, rapi, dan mudah diubah',
          'Karena MakeCode hanya mengizinkan total 2 blok saja',
          'Karena repeat membuat Agent berjalan mundur',
          'Karena perulangan mengubah tanah menjadi berlian'
        ],
        hint: 'Bayangkan membuat menara setinggi 50 blok—memakai "repeat" menghematmu agar tidak perlu menyusun 50 blok yang sama!',
        explanation: 'Perulangan repeat menghemat waktu dan membuat area kodemu rapi dengan mengulang blok di dalamnya secara otomatis.'
      },
      20: {
        typeLabel: 'Menghitung dengan Loop',
        question: 'Berapa banyak blok yang akan ditaruh Agent saat kode ini selesai dijalankan?',
        options: [
          '4 blok berbaris lurus',
          '1 blok saja',
          '10 blok berbentuk lingkaran',
          '0 blok'
        ],
        hint: 'Hitung berapa kali perulangan berjalan: Agent menaruh 1 blok di setiap langkah sebanyak 4 kali!',
        explanation: 'Agent menaruh 1 blok lalu maju 1 langkah, diulang 4 kali—membentuk barisan 4 blok.'
      },
      21: {
        typeLabel: 'Agent Memanjat Naik',
        question: 'Jika Agent mulai di permukaan tanah lalu menjalankan blok-blok ini, di mana posisinya saat selesai?',
        options: [
          '3 blok lebih tinggi di udara',
          '3 blok lebih dalam di bawah tanah',
          'Masih diam di tanah pada titik yang sama',
          '3 blok ke sebelah kiri'
        ],
        hint: 'Naik 1 blok, diulang 3 kali = 1 + 1 + 1 blok ke atas!',
        explanation: 'Bergerak naik 1 blok sebanyak 3 kali berturut-turut mengangkat Agent 3 blok di atas tanah.'
      },
      22: {
        typeLabel: 'Keputusan If ... Then',
        question: 'Apa kegunaan blok biru "if ... then" bagi Agent?',
        options: [
          'Mengecek suatu kondisi dulu dan hanya melakukan aksi jika kondisinya benar',
          'Mengulang gerakan yang sama selamanya tanpa mengecek apa pun',
          'Mematikan suara Minecraft',
          'Menyimpan dunia ke flashdisk USB'
        ],
        hint: 'Bayangkan kehidupan sehari-hari: "JIKA hujan turun, MAKA buka payung."',
        explanation: 'Blok "if ... then" mengecek apakah suatu kondisi benar (misalnya ada blok di depan) sebelum memutuskan menjalankan blok di dalamnya.'
      },
      23: {
        typeLabel: 'If ... Then ... Else',
        question: 'Lihat blok ini. Jika BENAR ada dinding batu tepat di depan Agent, apa yang akan dilakukan Agent?',
        options: [
          'Belok kiri agar tidak menabrak dinding batu',
          'Berjalan lurus menembus dinding batu',
          'Melompat mundur 5 blok',
          'Menggali lurus ke bawah'
        ],
        hint: 'Karena MEMANG ada dinding di depan, "agent detect block forward" bernilai BENAR—jadi cek bagian "then"!',
        explanation: 'Karena blok terdeteksi di depan, kondisinya benar. Agent menjalankan cabang "then" lalu berbelok ke kiri.'
      },
      24: {
        typeLabel: 'Perulangan Forever',
        question: 'Apa fungsi blok "forever" di MakeCode?',
        options: [
          'Terus mengulang blok di dalamnya berkali-kali sampai kamu menghentikan kode',
          'Menjalankan blok hanya satu kali lalu berhenti',
          'Menunggu sampai besok sebelum berjalan',
          'Menghapus semua hewan di dalam dunia'
        ],
        hint: 'Baca nama bloknya: "forever" (selamanya) tidak pernah berhenti mengulang sendiri saat kode jalan!',
        explanation: 'Loop "forever" menjalankan blok di dalamnya terus-menerus tanpa henti sampai kamu menekan Stop di Code Builder.'
      },
      25: {
        typeLabel: 'Apa itu Variabel?',
        question: 'Perhatikan blok merah ini: [set steps to 5]. Apa itu "steps"?',
        options: [
          'Variabel—seperti kotak berlabel yang menyimpan angka 5',
          'Salah satu jenis monster di Minecraft',
          'Tombol untuk menutup Code Builder',
          'Blok tangga kayu'
        ],
        hint: 'Bayangkan sebuah kotak dengan stiker bertuliskan "steps", dan di dalam kotak itu tersimpan angka 5.',
        explanation: 'Variabel adalah tempat penyimpanan bernama yang memegang sebuah nilai (seperti angka) agar blok kodemu bisa mengingat dan memakainya kembali.'
      },
      26: {
        typeLabel: 'Mengubah Variabel',
        question: 'Mulai dengan [set coins to 0], lalu ulangi [change coins by 1] sebanyak 3 kali. Angka berapa yang tersimpan di "coins" pada akhirnya?',
        options: [
          '3',
          '0',
          '1',
          '10'
        ],
        hint: 'Mulai dari 0, lalu tambahkan 1 tiga kali: 0 + 1 + 1 + 1 = ?',
        explanation: 'Dimulai dari 0 lalu ditambah 1 sebanyak tiga kali di dalam perulangan mengubah isi variabel "coins" menjadi 3.'
      },
      27: {
        typeLabel: 'Blok Pick Random',
        question: 'Apa yang dilakukan blok ungu "pick random 1 to 6"?',
        options: [
          'Memilih satu angka kejutan dari 1 sampai 6, persis seperti melempar dadu!',
          'Selalu memilih angka 1 setiap saat',
          'Menghitung mundur dari 100 ke 0',
          'Menaruh 6 blok rumput berjajar'
        ],
        hint: 'Bayangkan dadu permainan papan yang memiliki angka 1 sampai 6 di sisinya!',
        explanation: '"pick random 1 to 6" memilih angka bulat acak antara 1 dan 6—seru untuk mini-game dan kejutan di bangunan.'
      },
      28: {
        typeLabel: 'Fungsi (My Blocks)',
        question: 'Mengapa pemrogram MakeCode membuat blok fungsi sendiri seperti [call buildWall]?',
        options: [
          'Untuk menyimpan sekelompok langkah di bawah satu nama agar mudah dipakai berulang kali',
          'Untuk membuat matahari terbenam lebih cepat',
          'Untuk mengunci pemain di dalam gua',
          'Untuk mengubah semua blok menjadi pasir'
        ],
        hint: 'Kalau kamu perlu membangun 4 dinding, menyimpan langkah dinding dalam satu blok bernama khusus memudahkanmu memanggilnya lagi dan lagi!',
        explanation: 'Fungsi membungkus beberapa langkah dalam satu nama khusus sehingga kamu bisa memakainya kembali kapan saja dengan satu blok.'
      },
      29: {
        typeLabel: 'Blok Fill',
        question: 'Apa yang bisa dilakukan blok hijau "blocks fill" dengan cepat di Minecraft?',
        options: [
          'Mengisi satu area penuh dengan blok kaca sekaligus tanpa menaruhnya satu per satu',
          'Menghancurkan hanya satu blok rumput di bawah kakimu',
          'Mengisi bar lapar dengan apel',
          'Mengganti warna skin karaktermu'
        ],
        hint: 'Baca nama bloknya: "fill" mengisi blok ke seluruh ruang dari titik awal hingga titik akhir!',
        explanation: '"blocks fill" membangun lantai besar, dinding, atau jendela dalam satu langkah memakai dua posisi sudut.'
      },
      30: {
        typeLabel: 'Event Player Walked',
        question: 'Perhatikan blok "on player walked" ini. Kapan blok emas muncul di belakang pemain?',
        options: [
          'Setiap kali pemain berjalan, meninggalkan jejak jalan emas di bawah kakinya!',
          'Hanya saat pemain berdiri diam sama sekali',
          'Hanya saat pemain membuka menu jeda (pause)',
          'Tidak pernah, karena blok emas tidak bisa diletakkan'
        ],
        hint: 'Berjalan (walk) adalah pemicu kejadian (event) di sini—setiap langkah menjalankan blok di dalamnya!',
        explanation: 'Blok event seperti "on player walk" mendengarkan apa yang dilakukan pemain lalu menjalankan blok di dalamnya setiap aksi itu terjadi.'
      }
    },
    glossary: [
      {
        tag: 'Dasar',
        title: 'Coding, Algoritma & Bug',
        desc: 'Coding berarti memberi instruksi langkah demi langkah. Algoritma adalah rencanamu yang urut, bug adalah kesalahan, dan debugging artinya memperbaikinya.',
        example: 'Langkah 1: Maju -> Langkah 2: Taruh Blok'
      },
      {
        tag: 'MakeCode',
        title: 'Code Builder & Blok Puzzle',
        desc: 'Tekan [C] di Minecraft Education untuk membuka Code Builder. Susun blok MakeCode warna-warni tanpa perlu mengetik kode teks yang rumit.',
        example: '[on chat command "go"] -> [agent move forward 3]'
      },
      {
        tag: 'The Agent',
        title: 'Robot Penolongmu',
        desc: 'The Agent adalah robot penolong yang bisa diprogram. Pakai blok untuk memanggilnya, memajukan, membelokkan, menaruh, atau memecahkan blok.',
        example: '[agent teleport to player] -> [agent place down]'
      },
      {
        tag: 'Perulangan & Logika',
        title: 'Repeat & Keputusan If-Then',
        desc: 'Pakai perulangan "repeat" supaya tidak perlu menumpuk blok yang sama berkali-kali. Pakai "if ... then" untuk mengecek sebelum bertindak.',
        example: 'repeat 4 times { maju, belok kiri }'
      },
      {
        tag: 'Data & Blok',
        title: 'Variabel & Fungsiku (Functions)',
        desc: 'Variabel seperti kotak berlabel yang menyimpan angka (seperti skor atau langkah). Fungsi menyimpan sekelompok langkah dengan satu nama.',
        example: '[set steps to 5] | [call buildWall]'
      },
      {
        tag: 'Dunia 3D',
        title: 'Koordinat (X, Y, Z) & ~',
        desc: 'X = Timur/Barat, Y = Naik/Turun (Tinggi), Z = Utara/Selatan. Simbol ~ mengukur jarak dari tempat kamu berdiri sekarang.',
        example: '[~0 ~5 ~0] = 5 blok ke ATAS dari posisimu'
      }
    ]
  }
};
