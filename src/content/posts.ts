export const posts = [
  {
    topic: "Performance",
    cover: "/webpatriot.webp",
    excerpt: "How Redis caching and Gzip reduced API latency and response size.",
    title: "From 1 second to under 500 ms",
    text: "At TheWebpatriot, I added Redis caching to Strapi REST APIs. Repeated requests could reuse a stored response, bringing response time below half a second. I also enabled Gzip through Strapi’s compression plugin. Caching reduced the work needed to prepare a response, while compression reduced the bytes sent over the network.",
  },
  {
    topic: "Strapi",
    title: "One Strapi page structure for multiple insurance products",
    text: "At CodeVyasa, the content team needed to publish new product pages independently. I used Strapi components for reusable blocks, Dynamic Zones to arrange them and collection types to organize the content. For comparison tables, I took a CKEditor 5 prototype into production so editors could manage complex rows and columns.",
  },
  {
    topic: "React",
    title: "When a component needs its own state",
    text: "Keep state close to the control that changes it. When two components need to agree, move the value to their nearest shared parent.",
  },
  {
    topic: "TypeScript",
    title: "Handling unexpected data at the API boundary",
    text: "Treat incoming JSON as unknown. Validate the fields the application needs before passing the result to a typed component.",
  },
  {
    topic: "CSS",
    title: "Why a grid column overflows on mobile",
    text: "A long string can force a grid track wider than its container. Set the track minimum to zero and allow unbroken text to wrap.",
  },
  {
    topic: "Testing",
    title: "Testing keyboard navigation through a form",
    text: "Start with the keyboard alone. Check the order of focus, submit an empty form and confirm that the first error is easy to locate.",
  },
  {
    topic: "Node.js",
    title: "Keeping slow requests out of the critical path",
    text: "Measure each dependency separately. When two requests are independent, start both together and handle failures at the point where each result is used.",
  },
];

export type Post = (typeof posts)[number];
