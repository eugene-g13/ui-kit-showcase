import { parseTokens } from './parseTokens';

import tokensCss from './tokens.css?raw';

// The tokens of tokens.css as data for the tokens page and the token tests. tokens.css stays the only list
// of tokens: a token added there shows up on the page and in the tests, with no second list to keep in sync.
export const designTokens = parseTokens(tokensCss);
