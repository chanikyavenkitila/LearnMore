// Quiz Questions Database
const quizData = {
    java: [
        { q: "Which keyword is used to inherit a class in Java?", options: ["implements", "extends", "inherits", "super"], correct: 1, explanation: "'extends' is used for class inheritance in Java. 'implements' is for interfaces." },
        { q: "What is the default value of a boolean variable?", options: ["true", "false", "null", "0"], correct: 1, explanation: "Boolean variables are initialized to 'false' by default in Java." },
        { q: "Which collection allows duplicate elements?", options: ["Set", "Map", "List", "Queue"], correct: 2, explanation: "List allows duplicate elements. Set does not allow duplicates." },
        { q: "What is the parent class of all classes in Java?", options: ["System", "Object", "Class", "Main"], correct: 1, explanation: "Object class is the root of the class hierarchy. Every class has Object as a superclass." },
        { q: "Which method is called when an object is created?", options: ["main()", "start()", "constructor", "init()"], correct: 2, explanation: "Constructor is called automatically when an object is instantiated." }
    ],
    python: [
        { q: "Which keyword is used to define a function in Python?", options: ["function", "def", "func", "define"], correct: 1, explanation: "'def' keyword is used to define functions in Python." },
        { q: "What is the output of: print(type([]))?", options: ["<class 'array'>", "<class 'list'>", "<class 'tuple'>", "<class 'dict'>"], correct: 1, explanation: "[] creates a list object in Python." },
        { q: "Which is mutable in Python?", options: ["tuple", "string", "list", "int"], correct: 2, explanation: "Lists are mutable (can be changed). Tuples and strings are immutable." },
        { q: "What does 'self' represent in Python?", options: ["class", "instance", "method", "module"], correct: 1, explanation: "'self' refers to the instance of the class." },
        { q: "Which library is used for data analysis?", options: ["NumPy", "Pandas", "Matplotlib", "All"], correct: 3, explanation: "All three are used: NumPy for arrays, Pandas for data frames, Matplotlib for visualization." }
    ],
    dsa: [
        { q: "What is the time complexity of binary search?", options: ["O(n)", "O(log n)", "O(n²)", "O(1)"], correct: 1, explanation: "Binary search divides the search space in half each time, resulting in O(log n) complexity." },
        { q: "Which data structure uses LIFO?", options: ["Queue", "Stack", "Tree", "Graph"], correct: 1, explanation: "Stack follows Last In First Out (LIFO) principle." },
        { q: "What is the worst-case time complexity of QuickSort?", options: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], correct: 1, explanation: "QuickSort has O(n²) worst case when pivot is always the smallest/largest element." },
        { q: "Which traversal visits root first?", options: ["Inorder", "Preorder", "Postorder", "Level"], correct: 1, explanation: "Preorder traversal visits root, then left subtree, then right subtree." },
        { q: "What is the space complexity of merge sort?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], correct: 2, explanation: "Merge sort requires O(n) extra space for merging arrays." }
    ],
    javascript: [
        { q: "Which keyword declares a block-scoped variable?", options: ["var", "let", "const", "Both let and const"], correct: 3, explanation: "Both 'let' and 'const' are block-scoped. 'var' is function-scoped." },
        { q: "What is the output of: typeof null?", options: ["null", "undefined", "object", "number"], correct: 2, explanation: "typeof null returns 'object' due to a historical bug in JavaScript." },
        { q: "Which method adds elements to the end of an array?", options: ["push()", "pop()", "shift()", "unshift()"], correct: 0, explanation: "push() adds elements to the end. pop() removes from end." },
        { q: "What does '===' check?", options: ["Value only", "Type only", "Both value and type", "Reference"], correct: 2, explanation: "'===' is strict equality that checks both value and type." },
        { q: "Which is NOT a primitive type?", options: ["string", "number", "object", "boolean"], correct: 2, explanation: "Object is not a primitive type. Primitives are: string, number, boolean, null, undefined, symbol, bigint." }
    ],
    react: [
        { q: "What is JSX?", options: ["JavaScript XML", "Java Syntax Extension", "JSON Extension", "JavaScript Extension"], correct: 0, explanation: "JSX stands for JavaScript XML. It allows writing HTML in React." },
        { q: "Which hook manages state?", options: ["useEffect", "useState", "useContext", "useRef"], correct: 1, explanation: "useState hook is used to manage state in functional components." },
        { q: "What is the virtual DOM?", options: ["Real DOM copy", "In-memory representation", "Browser API", "React library"], correct: 1, explanation: "Virtual DOM is an in-memory representation of the real DOM for efficient updates." },
        { q: "Which method is called after component renders?", options: ["componentWillMount", "componentDidMount", "render", "constructor"], correct: 1, explanation: "componentDidMount is called after the component is rendered to the DOM." },
        { q: "What are props?", options: ["Properties passed to components", "State variables", "Methods", "Events"], correct: 0, explanation: "Props are properties passed from parent to child components." }
    ],
    system: [
        { q: "What is horizontal scaling?", options: ["Adding more power to existing server", "Adding more servers", "Increasing RAM", "Upgrading CPU"], correct: 1, explanation: "Horizontal scaling means adding more servers. Vertical scaling means adding more power to existing server." },
        { q: "What is CAP theorem?", options: ["Consistency, Availability, Partition tolerance", "Cache, API, Performance", "Code, Architecture, Platform", "None"], correct: 0, explanation: "CAP theorem states you can only have 2 of 3: Consistency, Availability, Partition tolerance." },
        { q: "What is a load balancer?", options: ["Database", "Distributes traffic", "Cache", "Queue"], correct: 1, explanation: "Load balancer distributes incoming traffic across multiple servers." },
        { q: "What is caching used for?", options: ["Security", "Faster data access", "Backup", "Logging"], correct: 1, explanation: "Caching stores frequently accessed data for faster retrieval." },
        { q: "What is sharding?", options: ["Horizontal partitioning of database", "Vertical partitioning", "Replication", "Backup"], correct: 0, explanation: "Sharding is horizontal partitioning where data is distributed across multiple databases." }
    ],
    game: [
        { q: "Which engine is popular for 2D/3D games?", options: ["Unreal", "Unity", "Godot", "All"], correct: 3, explanation: "Unity, Unreal, and Godot are all popular game engines." },
        { q: "What language does Unity primarily use?", options: ["C++", "C#", "Python", "Java"], correct: 1, explanation: "Unity uses C# as its primary scripting language." },
        { q: "What is a game loop?", options: ["Infinite loop", "Update-Render cycle", "Error", "Animation"], correct: 1, explanation: "Game loop continuously updates game state and renders frames." },
        { q: "What is a collider?", options: ["Physics component", "Graphics shader", "Audio system", "Input handler"], correct: 0, explanation: "Collider is a physics component that detects collisions between objects." },
        { q: "What is FPS?", options: ["First Person Shooter", "Frames Per Second", "Both", "None"], correct: 2, explanation: "FPS can mean both First Person Shooter (genre) and Frames Per Second (performance metric)." }
    ]
};

function startQuiz(course) {
    const selector = document.getElementById('quizSelector');
    const container = document.getElementById('quizContainer');
    selector.style.display = 'none';
    container.style.display = 'block';

    const questions = quizData[course];
    let html = `<h2 style="text-align: center; margin-bottom: 2rem; font-size: 1.75rem;">${course.toUpperCase()} Quiz</h2>`;

    questions.forEach((item, index) => {
        html += `
            <div class="question-card">
                <h3 style="margin-bottom: 1.5rem;">Q${index + 1}. ${item.q}</h3>
                ${item.options.map((opt, i) => `
                    <div class="option" onclick="checkAnswer(${index}, ${i}, '${course}')">${opt}</div>
                `).join('')}
                <div class="explanation" id="exp-${index}">
                    <strong>Explanation:</strong> ${item.explanation}
                </div>
            </div>
        `;
    });

    html += `<button class="btn btn-primary" onclick="location.reload()" style="width: 100%; margin-top: 2rem;">Try Another Quiz</button>`;
    container.innerHTML = html;
}

function checkAnswer(qIndex, optIndex, course) {
    const question = quizData[course][qIndex];
    const options = document.querySelectorAll(`.question-card:nth-child(${qIndex + 2}) .option`);
    const explanation = document.getElementById(`exp-${qIndex}`);

    options.forEach((opt, i) => {
        opt.style.pointerEvents = 'none';
        if (i === question.correct) {
            opt.classList.add('correct');
        } else if (i === optIndex) {
            opt.classList.add('wrong');
        }
    });

    explanation.style.display = 'block';
}
