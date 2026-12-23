## 1. What approaches did you use when completing the test? Do you use any CSS methodologies or techniques to help this approach?

I approached the task by breaking the page down into smaller, reusable React components. I separated the overall Create Account page, form functionality, shared form fields and site layout elements to keep responsibilities clear and make the code easier to maintain.

I chose React with Vite, as it provided a lightweight setup and a fast development experience.

For styling, I used SCSS and a component-driven approach, keeping component-specific styles in separate stylesheets. I used BEM (Block Element Modifier) naming conventions to keep class names and relationships between elements consistent.

I also used shared variables for design values such as colours, typography and breakpoints, helping to keep the styling consistent. I used responsive CSS to adapt the layout for mobile and desktop screens.

## 2. If you had more time to spend on the test, what would you like to add to your solution?

If I had more time, I would focus primarily on accessibility. I tried to demonstrate and follow accessibility best practices, but these could be further refined and tested using a screen reader. Examples of improvements would include more comprehensive keyboard navigation, visible focus states and improved screen-reader announcements.

I would also improve and expand the testing. I added tests covering the form fields, password functionality and validation, but these could be more comprehensive. I would also add tests for other components and features.

One other area I would focus on is introducing support for multiple languages. I would first introduce a solution such as react-i18next. I would then move hardcoded text values out of the components and reference the relevant translation JSON files depending on the user's selected language.

## 3. What browser(s) should we view your test in?

I would recommend viewing the implementation in Google Chrome or Microsoft Edge.

## 4. What's your favourite programming language? Why?

My favourite programming language is JavaScript. I enjoy being able to create interactive user experiences and solve technical problems with it. I also enjoy transferring JavaScript fundamentals across different frameworks and libraries. It's a really versatile language and the possibilities are endless!

## 5. Please describe yourself using JSON.

```json
{
  "person": {
    "primary": "mother",
    "secondary": "wife",
    "tertiary": "Welsh",
    "personalityTraits": [
      "curious",
      "creative",
      "detail-oriented",
      "approachable"
    ],
    "strengths": [
      "problem-solving",
      "collaboration",
      "adaptability"
    ],
    "weaknesses": [
      "self-critical",
      "presenting to large groups"
    ],
    "passionateAbout": "Building user-friendly and thoughtful solutions",
    "motivatedBy": "Continuous learning and development"
  }
}
```