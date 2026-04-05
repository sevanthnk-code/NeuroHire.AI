const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, LevelFormat, BorderStyle } = require('docx');
const fs = require('fs');
const path = require('path');

const sections_data = [
  {
    title: "HTML & CSS",
    questions: [
      "What is the difference between inline, block, and inline-block elements?",
      "Explain the CSS Box Model and how margin, padding, and border affect layout.",
      "What are CSS Flexbox and Grid? When would you use each?",
      "What is the difference between em, rem, px, vh, and vw units?",
      "Explain CSS specificity and how it determines which styles are applied.",
      "What are CSS pseudo-classes and pseudo-elements? Give examples.",
      "How does CSS position work? Explain static, relative, absolute, fixed, sticky.",
      "What is responsive web design? How do you implement it?",
      "Explain the difference between display:none and visibility:hidden.",
      "What are CSS variables (custom properties) and how do you use them?",
      "What is the z-index property and how does stacking context work?",
      "How do you optimize CSS for performance?",
      "Explain HTML5 semantic elements and their benefits.",
      "What is the difference between <script>, <script async>, and <script defer>?",
      "How does the browser render HTML and CSS? Explain the critical rendering path."
    ]
  },
  {
    title: "JavaScript",
    questions: [
      "Explain the difference between var, let, and const.",
      "What is a closure? Provide a practical use case.",
      "Explain the JavaScript event loop and how it handles asynchronous code.",
      "What is the difference between == and ===?",
      "Explain Promises and async/await. How do they differ?",
      "What is prototypal inheritance in JavaScript?",
      "Explain the concept of 'this' keyword in different contexts.",
      "What are arrow functions and how do they differ from regular functions?",
      "What is hoisting in JavaScript?",
      "Explain the spread operator (...) and destructuring.",
      "What is the difference between null and undefined?",
      "How does event delegation work?",
      "What is a WeakMap and WeakSet, and when would you use them?",
      "Explain the Module system (CommonJS vs ES Modules).",
      "What is debouncing and throttling? Provide implementations.",
      "What are Generators and Iterators?",
      "Explain how the fetch API works and how to handle errors.",
      "What is memoization and how do you implement it?",
      "What are Symbol and BigInt data types?",
      "How does JavaScript garbage collection work?"
    ]
  },
  {
    title: "React",
    questions: [
      "What are React hooks? Explain useState, useEffect, useContext.",
      "Explain the virtual DOM and how React's reconciliation works.",
      "What is the difference between controlled and uncontrolled components?",
      "How does React handle state management with useReducer?",
      "What is React Context API and when should you use it over Redux?",
      "Explain the component lifecycle in React (class and functional components).",
      "What are React portals and when would you use them?",
      "How does React.memo, useMemo, and useCallback improve performance?",
      "Explain lazy loading and code splitting in React.",
      "What is the difference between useEffect and useLayoutEffect?",
      "How do you handle error boundaries in React?",
      "Explain React's key prop and why it matters in lists.",
      "What are Higher-Order Components (HOC) and custom hooks?",
      "How do you implement routing in React using React Router?",
      "Explain server-side rendering (SSR) vs client-side rendering (CSR) in React.",
      "What is React Suspense and concurrent mode?",
      "How do you manage forms in React (Formik, React Hook Form)?",
      "What is prop drilling and how do you avoid it?",
      "Explain how to test React components with Jest and React Testing Library.",
      "What are React Fragments and when do you use them?"
    ]
  },
  {
    title: "Performance & Optimization",
    questions: [
      "How do you measure and improve web application performance?",
      "What are Core Web Vitals (LCP, FID, CLS)? How do you optimize them?",
      "Explain lazy loading of images and components.",
      "What is tree shaking and how does it work in Webpack/Vite?",
      "How do you optimize bundle size in a React/JS application?",
      "What is a CDN and how does it improve performance?",
      "Explain HTTP caching strategies (Cache-Control, ETags).",
      "What is code splitting and how do you implement it?",
      "How do you identify and fix memory leaks in JavaScript?",
      "What tools do you use for performance profiling (Lighthouse, Chrome DevTools)?"
    ]
  },
  {
    title: "TypeScript",
    questions: [
      "What are the benefits of TypeScript over plain JavaScript?",
      "Explain TypeScript interfaces vs type aliases.",
      "What are generics in TypeScript? Provide an example.",
      "Explain union types, intersection types, and conditional types.",
      "What is the difference between any, unknown, and never types?",
      "How do you use TypeScript with React (typing props, hooks, events)?",
      "What are decorators in TypeScript?",
      "Explain TypeScript's utility types (Partial, Required, Pick, Omit, etc.).",
      "How does TypeScript's type inference work?",
      "What are enums in TypeScript and when should you avoid them?"
    ]
  },
  {
    title: "System Design & Architecture",
    questions: [
      "How would you design a scalable frontend architecture for a large e-commerce site?",
      "Explain micro-frontend architecture and its trade-offs.",
      "How do you handle authentication and authorization in a frontend app?",
      "What is a Progressive Web App (PWA)?",
      "Explain the differences between REST, GraphQL, and WebSockets from a frontend perspective.",
      "How do you manage global state in a large React application?",
      "What is the BFF (Backend for Frontend) pattern?",
      "How do you implement real-time features in a frontend app?",
      "Explain CORS and how to handle it in frontend development.",
      "What are Web Workers and when would you use them?"
    ]
  },
  {
    title: "Behavioral & Scenario-Based",
    questions: [
      "Describe a challenging frontend bug you encountered and how you fixed it.",
      "How do you ensure cross-browser compatibility in your applications?",
      "Tell me about a performance optimization you implemented and its impact.",
      "How do you approach code reviews? What do you look for?",
      "How do you stay up-to-date with the latest frontend technologies?",
      "Describe your experience with Agile/Scrum development.",
      "How do you handle conflicting design requirements from designers and product managers?",
      "Tell me about a time you mentored a junior developer.",
      "How do you prioritize technical debt vs. new feature development?",
      "Describe a project you are most proud of and your specific contributions."
    ]
  }
];

function makeHeading(text, level) {
  return new Paragraph({
    heading: level,
    children: [new TextRun({ text, bold: true })]
  });
}

function makeBullet(text, ref) {
  return new Paragraph({
    numbering: { reference: ref, level: 0 },
    children: [new TextRun({ text, size: 22 })]
  });
}

const children = [
  new Paragraph({
    alignment: AlignmentType.CENTER,
    children: [new TextRun({ text: "FRONTEND DEVELOPER", bold: true, size: 40, color: "1565C0" })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    children: [new TextRun({ text: "MNC Interview Questions Guide", size: 28, color: "424242" })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    children: [new TextRun({ text: "Covering HTML/CSS · JavaScript · React · TypeScript · Performance · System Design", size: 22, italics: true, color: "757575" })]
  }),
  new Paragraph({ children: [new TextRun("")] }),
];

const bulletRefs = [];
sections_data.forEach((sec, i) => {
  const ref = `bullets-${i}`;
  bulletRefs.push(ref);
  children.push(makeHeading(sec.title, HeadingLevel.HEADING_1));
  sec.questions.forEach(q => children.push(makeBullet(q, ref)));
  children.push(new Paragraph({ children: [new TextRun("")] }));
});

const doc = new Document({
  numbering: {
    config: bulletRefs.map(ref => ({
      reference: ref,
      levels: [{
        level: 0, format: LevelFormat.DECIMAL, text: "%1.",
        alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 720, hanging: 360 } } }
      }]
    }))
  },
  styles: {
    default: { document: { run: { font: "Arial", size: 22 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 30, bold: true, color: "1565C0", font: "Arial" },
        paragraph: { spacing: { before: 300, after: 120 }, border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "1565C0", space: 1 } } } }
    ]
  },
  sections: [{ children }]
});

Packer.toBuffer(doc).then(buf => {
  const outputPath = path.join(__dirname, 'Frontend_Interview_Questions.docx');
  fs.writeFileSync(outputPath, buf);
  console.log(`Frontend done. File saved at: ${outputPath}`);
});
