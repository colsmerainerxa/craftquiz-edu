window.QUIZ_DATA = {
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
  ]
};
