import {createContext} from 'react';

/**
 * Table of contents of the current doc, provided by DocItem/Content and read
 * by the MDX `header` component. Null outside docs, or when the contents list
 * is rendered elsewhere.
 */
export default createContext(null);
