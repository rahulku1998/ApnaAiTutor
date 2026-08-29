import chunkText from "./services/chunkService.js";

const text = `
Integration is an important concept in mathematics.

Integration is considered the inverse process of differentiation.
If we know the derivative of a function, integration helps us
find the original function.

There are different methods of integration such as substitution,
integration by parts, and partial fractions.

The substitution method is useful when the integrand contains
a function and its derivative.

For example, consider the integral of 2x cos(x²) dx.
Here we can substitute x² with another variable.
`;

const chunks = chunkText(text, 150, 30);

console.log(chunks);