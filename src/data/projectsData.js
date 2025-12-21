const projectsData = [
  {
    id: 'compiler',
    name: 'compiler',
    tagline: 'A minimal x86_64 compiler written in Java',
    description: 'A minimal x86_64 compiler that converts custom CSLop code to assembly. Demonstrates language design, parsing, AST, and code generation.',
    longDescription: 'This project is a fully functional compiler built from scratch in Java that translates a custom programming language (CSLop) into x86_64 assembly code. The compiler demonstrates core compiler construction principles including lexical analysis, syntax parsing, abstract syntax tree (AST) generation, semantic analysis, and code generation. It showcases how high-level programming constructs are transformed into low-level machine instructions, providing deep insights into language design and implementation.',
    technologies: ['Java', 'x86_64 Assembly', 'Compiler Design', 'Language Theory'],
    features: [
      'Custom lexer and tokenizer for CSLop syntax',
      'Recursive descent parser for building AST',
      'Type checking and semantic analysis',
      'Direct x86_64 assembly code generation',
      'Support for functions, variables, and control flow',
      'Register allocation and optimization'
    ],
    challenges: [
      'Implementing efficient register allocation strategies',
      'Handling complex expressions and operator precedence',
      'Managing the calling convention for x86_64 architecture',
      'Debugging assembly output and ensuring correctness'
    ],
    learnings: [
      'Deep understanding of compiler architecture and phases',
      'Low-level x86_64 assembly programming',
      'Language design decisions and trade-offs',
      'How high-level abstractions map to machine code'
    ],
    githubUrl: 'https://github.com/realdanvanth/compiler',
    demoUrl: null,
    imageUrl: null,
    year: '2024',
    status: 'completed'
  },
  {
    id: 'realvim',
    name: 'realvim',
    tagline: 'A minimal text editor in Rust inspired by Neovim',
    description: 'A terminal-based text editor built from scratch in Rust, inspired by Neovim and Vim.',
    longDescription: 'Realvim is a terminal-based text editor written entirely in Rust, taking inspiration from the legendary Vim and Neovim editors. This project explores the fundamentals of building a text editor from the ground up, including terminal manipulation, buffer management, modal editing, and efficient text rendering. It demonstrates low-level terminal I/O, keyboard input handling, and the architectural patterns that make Vim-like editors so powerful and efficient.',
    technologies: ['Rust', 'Terminal I/O', 'Text Editing', 'Systems Programming'],
    features: [
      'Modal editing (Normal, Insert, Command modes)',
      'Efficient buffer management for large files',
      'Terminal rendering with cursor control',
      'Basic Vim-like keybindings and movements',
      'File opening, editing, and saving',
      'Line numbering and status line'
    ],
    challenges: [
      'Managing terminal state and raw mode properly',
      'Implementing efficient text buffer data structures',
      'Handling unicode and multi-byte characters correctly',
      'Creating responsive keyboard input handling',
      'Managing application state across different modes'
    ],
    learnings: [
      'Deep dive into Rust ownership and borrowing',
      'Terminal control sequences and ANSI escape codes',
      'Event-driven architecture for interactive applications',
      'Performance optimization for real-time rendering',
      'The complexity behind seemingly simple text editors'
    ],
    githubUrl: 'https://github.com/realdanvanth/realvim',
    demoUrl: null,
    imageUrl: null,
    year: '2024',
    status: 'completed'
  },
  {
    id: 'telos',
    name: 'telos',
    tagline: 'A tiny DSL / esolang interpreter',
    description: 'A minimal domain-specific language interpreter written in Java that treats everything as strings.',
    longDescription: 'Telos is an experimental interpreter for a custom domain-specific language (DSL) where everything is treated as a string. This unique design choice explores unconventional language semantics and challenges traditional type systems. The project demonstrates interpreter construction, including parsing, evaluation, and execution of a custom language with its own syntax and semantics. It\'s both a practical exploration of language implementation and an exercise in creative language design.',
    technologies: ['Java', 'Interpreter Design', 'Language Theory', 'DSL'],
    features: [
      'String-based type system (everything is a string)',
      'Custom syntax parser and evaluator',
      'Dynamic interpretation of code',
      'Basic control flow structures',
      'String manipulation primitives',
      'REPL (Read-Eval-Print Loop) interface'
    ],
    challenges: [
      'Designing intuitive syntax for string-only operations',
      'Implementing type coercion in a consistent way',
      'Handling errors and edge cases gracefully',
      'Balancing expressiveness with simplicity',
      'Creating useful abstractions without traditional types'
    ],
    learnings: [
      'Alternative approaches to type systems',
      'The trade-offs in language design decisions',
      'Interpreter implementation patterns',
      'How constraints can drive creative solutions',
      'The importance of clear syntax and semantics'
    ],
    githubUrl: 'https://github.com/realdanvanth/telos',
    demoUrl: null,
    imageUrl: null,
    year: '2024',
    status: 'completed'
  },
  {
    id: 'rsnake',
    name: 'rsnake',
    tagline: 'A simple snake game for the Linux terminal',
    description: 'A classic snake game implemented for the Linux terminal using Rust.',
    longDescription: 'Rsnake brings the classic snake game to the Linux terminal using Rust. This project demonstrates game development in a terminal environment, including game loop implementation, collision detection, real-time rendering, and user input handling. Despite the constraints of terminal-based graphics, the game delivers smooth gameplay and nostalgic retro aesthetics. It showcases how systems programming languages like Rust can be used for interactive applications beyond traditional use cases.',
    technologies: ['Rust', 'Terminal Graphics', 'Game Development', 'Linux'],
    features: [
      'Smooth snake movement and controls',
      'Food spawning and score tracking',
      'Collision detection for walls and self',
      'Terminal-based rendering with colors',
      'Increasing difficulty as score grows',
      'Game over and restart functionality'
    ],
    challenges: [
      'Achieving smooth animation in terminal environment',
      'Handling real-time keyboard input without blocking',
      'Managing game state and timing accurately',
      'Creating responsive controls for fast-paced gameplay',
      'Terminal rendering limitations and workarounds'
    ],
    learnings: [
      'Game loop architecture and timing',
      'Terminal graphics programming in Rust',
      'Real-time input handling and non-blocking I/O',
      'State management for interactive applications',
      'The joy of building games from scratch'
    ],
    githubUrl: 'https://github.com/realdanvanth/rsnake',
    demoUrl: null,
    imageUrl: null,
    year: '2024',
    status: 'completed'
  },
  {
    id: 'snn',
    name: 'SNN',
    tagline: 'A single-layer neural network from scratch',
    description: 'A single-layer neural network implemented from scratch in Julia without frameworks.',
    longDescription: 'SNN is a from-scratch implementation of a single-layer neural network built in Julia. This project dives into the mathematical foundations of neural networks by implementing forward propagation, backpropagation, and gradient descent without relying on high-level machine learning frameworks. It demonstrates the core principles of neural networks, including weight initialization, activation functions, loss calculation, and parameter optimization. Building everything from the ground up provides deep insights into how neural networks actually learn.',
    technologies: ['Julia', 'Machine Learning', 'Linear Algebra', 'Neural Networks'],
    features: [
      'Forward propagation implementation',
      'Backpropagation algorithm from scratch',
      'Gradient descent optimization',
      'Multiple activation functions (sigmoid, ReLU)',
      'Loss function calculation (MSE, cross-entropy)',
      'Training and prediction capabilities'
    ],
    challenges: [
      'Implementing backpropagation correctly without frameworks',
      'Debugging mathematical operations and gradients',
      'Choosing appropriate learning rates and hyperparameters',
      'Handling numerical stability issues',
      'Vectorizing operations for performance'
    ],
    learnings: [
      'Deep understanding of neural network mathematics',
      'How backpropagation really works under the hood',
      'The importance of proper weight initialization',
      'Julia programming for numerical computing',
      'Why machine learning frameworks abstract so much complexity'
    ],
    githubUrl: 'https://github.com/realdanvanth/SNN',
    demoUrl: null,
    imageUrl: null,
    year: '2024',
    status: 'completed'
  }
];

export default projectsData;
