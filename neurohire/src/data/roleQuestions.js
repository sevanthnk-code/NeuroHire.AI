export const ROLE_QUESTIONS = {
  'Software Engineer': [
    {
      id: 1, category: 'Coding', text: "What is the output of `console.log(typeof null)` in JavaScript?", options: ['"null"', '"object"', '"undefined"', '"string"'], correct: 1
    },
    {
       id: 2, category: 'Algorithms', text: "Which data structure is used to implement Breadth-First Search (BFS)?", options: ['Stack', 'Queue', 'Tree', 'Graph'], correct: 1
    },
    {
       id: 3, category: 'Coding', text: "In Python, what is the output of `print([] or 'Fallback')`?", options: ['[]', 'None', "'Fallback'", 'SyntaxError'], correct: 2
    },
    {
       id: 4, category: 'System Design', text: "What does CAP stand for in the CAP Theorem?", options: ['Consistency, Availability, Partition Tolerance', 'Concurrency, Availability, Persistence', 'Consistency, Accuracy, Partition Tolerance', 'Concurrency, Accuracy, Persistence'], correct: 0
    },
    {
       id: 5, category: 'Algorithms', text: "What is the average time complexity of searching an element in a Hash Table?", options: ['O(log n)', 'O(n)', 'O(n log n)', 'O(1)'], correct: 3
    },
    {
       id: 6, category: 'Coding', text: "What happens if you call an interface's default method in Java 8?", options: ['It will not compile', 'It will throw a runtime exception', 'It executes the default implementation provided', 'It must be overridden by the implementing class'], correct: 2
    },
    {
       id: 7, category: 'Coding', text: "What is the result of `1 == '1'` and `1 === '1'` in JavaScript?", options: ['true, true', 'false, false', 'true, false', 'false, true'], correct: 2
    },
    {
       id: 8, category: 'Data Structures', text: "Which of the following sorting algorithms is typically the fastest for sorting nearly sorted data?", options: ['QuickSort', 'MergeSort', 'Insertion Sort', 'Selection Sort'], correct: 2
    },
    {
       id: 9, category: 'Architecture', text: "What is the primary benefit of microservices architecture?", options: ['Simpler deployment process', 'Stronger monolithic coupling', 'Independent scalability of services', 'Single point of failure'], correct: 2
    },
    {
       id: 10, category: 'Coding', text: "What does the `yield` keyword do in Python?", options: ['Halts the program', 'Returns a value and pauses the generator function', 'Terminates the function', 'Throws an exception'], correct: 1
    }
  ],
  'Frontend Developer': [
    {
      id: 1, category: 'HTML & CSS', text: "Which of the following describes the CSS 'Box Model' in order from outside-in?", options: ['Margin, Border, Padding, Content', 'Content, Padding, Border, Margin', 'Padding, Margin, Border, Content', 'Border, Margin, Padding, Content'], correct: 0
    },
    {
      id: 2, category: 'Coding', text: "What is the output of `console.log(0.1 + 0.2 === 0.3)` in JavaScript?", options: ['true', 'false', 'ReferenceError', 'undefined'], correct: 1
    },
    {
      id: 3, category: 'JavaScript', text: "Which of the following is true about 'closures' in JavaScript?", options: ["They allow a function to access variables from its outer scope", "They are used to close the browser window", "They are only available in older versions", "They prevent a function from accessing external variables"], correct: 0
    },
    {
      id: 4, category: 'React', text: "What is the primary purpose of 'React.memo'?", options: ["To remember the previous state of a component", "To prevent unnecessary re-renders of a functional component when props haven't changed", "To create a new memoized variable in the component", "To handle global state across multiple components"], correct: 1
    },
    {
       id: 5, category: 'Coding', text: "How do you correctly clone an object `obj` without mutating it in JavaScript?", options: ['const clone = obj;', 'const clone = Object.assign(obj, {});', 'const clone = { ...obj };', 'const clone = obj.clone();'], correct: 2
    },
    {
      id: 6, category: 'React', text: "What is the 'Virtual DOM' in React?", options: ["A physical copy of the browser's DOM", "A JavaScript representation of the actual DOM that minimizes visual updates", "A tool used to preview React apps", "A plugin for debugging components"], correct: 1
    },
    {
      id: 7, category: 'Performance', text: "What does 'LCP' in Core Web Vitals stand for?", options: ["Layout Cumulative Paint", "Largest Contentful Paint", "Latency Contrast Percentile", "Loaded Content Provider"], correct: 1
    },
    {
       id: 8, category: 'Coding', text: "What array method should you use to execute a function on every item in an array and return a new array?", options: ['.forEach()', '.map()', '.filter()', '.reduce()'], correct: 1
    },
    {
      id: 9, category: 'HTML & CSS', text: "In CSS Flexbox, what does the property 'justify-content' control?", options: ["Alignment along the cross axis", "Alignment along the main axis", "The spacing between flex rows", "The direction of the flex items"], correct: 1
    },
    {
      id: 10, category: 'React', text: "Which hook should be used to perform side effects in a functional component?", options: ['useState', 'useContext', 'useEffect', 'useMemo'], correct: 2
    }
  ],
  'Backend Developer': [
    {
      id: 1, category: 'Coding', text: "What is the output of `console.log(process.cwd())` in Node.js?", options: ['The directory of the current module', 'The path to the node executable', 'The current working directory of the Node process', 'An array of environmental variables'], correct: 2
    },
    {
      id: 2, category: 'Database', text: "What is an index in a database?", options: ['A visual representation of the tables', 'A data structure that improves the speed of data retrieval operations', 'A sequential key generator', 'A backup of the main table'], correct: 1
    },
    {
      id: 3, category: 'System Design', text: "What is a reverse proxy used for?", options: ['Hiding the client IP from the server', 'Load balancing across multiple backend servers', 'Compiling code before runtime', 'Preventing CORS errors'], correct: 1
    },
    {
      id: 4, category: 'Coding', text: "In Express.js, what is middleware?", options: ['A framework for the frontend', 'Software that sits between the OS and applications', 'Functions that have access to the request and response objects', 'A database connection pool'], correct: 2
    },
    {
       id: 5, category: 'Architecture', text: "Which HTTP method is best suited for updating a partial resource?", options: ['POST', 'PUT', 'PATCH', 'DELETE'], correct: 2
    },
    {
       id: 6, category: 'Coding', text: "In Python Flask, what decorator defines a route?", options: ['@app.route()', '@flask.map()', '@route.app()', '@flask.route()'], correct: 0
    },
    {
       id: 7, category: 'Database', text: "What does an SQL INNER JOIN do?", options: ['Returns all records from the left table', 'Returns records that have matching values in both tables', 'Returns all records from both tables', 'Creates an inner copy of the database'], correct: 1
    },
    {
       id: 8, category: 'Performance', text: "What is Redis primarily used for?", options: ['A primary relational database', 'An in-memory data structure store used as a cache', 'Frontend state management', 'A load balancer tool'], correct: 1
    },
    {
       id: 9, category: 'Security', text: "What is SQL Injection?", options: ['A way to optimize database inserts', 'Injecting malicious SQL code into input fields to manipulate the database', 'Adding new tables automatically', 'A testing procedure for DB connections'], correct: 1
    },
    {
       id: 10, category: 'Coding', text: "What does asynchronous programming allow you to do?", options: ['Run code slower to save CPU', 'Execute tasks without blocking the main thread', 'Automatically fix syntax errors', 'Compile code synchronously'], correct: 1
    }
  ],
  'Machine Learning Engineer': [
    {
       id: 1, category: 'Coding', text: "In Pandas, which function is used to check for missing values?", options: ['.find_na()', '.isnull()', '.missing()', '.check_null()'], correct: 1
    },
    {
       id: 2, category: 'Algorithms', text: "Which algorithm is suitable for classification rather than regression?", options: ['Linear Regression', 'Logistic Regression', 'Lasso Regression', 'Ridge Regression'], correct: 1
    },
    {
       id: 3, category: 'Math', text: "What is the purpose of the validation set in machine learning?", options: ['To train the model parameters', 'To test the absolute final performance', 'To tune hyperparameters', 'To clean the dataset'], correct: 2
    },
    {
       id: 4, category: 'Coding', text: "What does `numpy.zeros((2, 3))` produce?", options: ['A list of 5 zeros', 'A 2x3 matrix of ones', 'A 2x3 matrix of zeros', 'A 3x2 matrix of zeros'], correct: 2
    },
    {
       id: 5, category: 'Deep Learning', text: "What does the 'Dropout' layer do in a Neural Network?", options: ['Drops random inputs to zero to prevent overfitting', 'Drops layers that learn too fast', 'Improves accuracy on the training set dramatically', 'Changes the learning rate randomly'], correct: 0
    },
    {
       id: 6, category: 'Algorithms', text: "What is an epoch in neural network training?", options: ['One forward pass of a single batch', 'One forward pass and one backward pass of the entire training dataset', 'The time taken to train the model', 'The point where the model stops learning'], correct: 1
    },
    {
       id: 7, category: 'Coding', text: "In PyTorch, how do you move a tensor `x` to GPU?", options: ['x.moveToGPU()', 'x.to("cuda")', 'gpu(x)', 'x.cuda_transfer()'], correct: 1
    },
    {
       id: 8, category: 'Metrics', text: "If False Positives are highly unacceptable, which metric should you maximize?", options: ['Recall', 'Accuracy', 'Precision', 'F1-Score'], correct: 2
    },
    {
       id: 9, category: 'Math', text: "What is the problem with a vanishing gradient?", options: ['Gradients become too large, causing instability', 'Gradients become too small, preventing early layers from learning', 'The model learns too quickly', 'The loss becomes infinite'], correct: 1
    },
    {
       id: 10, category: 'Architecture', text: "What type of neural network is typically best for image recognition?", options: ['RNN', 'DNN', 'CNN', 'LSTM'], correct: 2
    }
  ]
};
