### Conceptual Exercise

Answer the following questions below:


//-----------------------------------------------------------------------------//
------------- What is the purpose of the React Router?------------
//-----------------------------------------------------------------------------//

The purpose of React Router is to enable client-side routing in a React application.
It allows your app to show different components or pages based on the URL, without reloading the entire page from the server. Normally, clicking a link on a website reloads a new HTML page from the server. With React Router, the app stays on a single page (Single Page Application) and just swaps out components based on the current route — making it faster and smoother for the user.


//-----------------------------------------------------------------------------//
------------- What is a single page application?------------
//-----------------------------------------------------------------------------//

A Single Page Application (SPA) is a web app that loads one main HTML page and dynamically updates its content using JavaScript, without reloading the entire page from the server. In a traditional website, every time you click a link, your browser requests a new HTML page from the server — that’s a full page reload. In an SPA (like most React apps), the app loads just once, and after that, JavaScript (and React Router) handles all navigation and updates in the browser itself.
Only small bits of data are fetched from the server when needed (usually via APIs), making the app much faster and smoother to use.


//------------------------------------------------------------------------------//
--------- What are some differences between client side and server side routing?--------
//-----------------------------------------------------------------------------//

Client-side routing updates the UI right in the browser — faster and seamless.

Server-side routing reloads the page from the server — simpler but slower.


//------------------------------------------------------------------------------//
----- What are two ways of handling redirects with React Router? When would you use each?---
//-----------------------------------------------------------------------------//

There are two main ways to handle redirects in React Router:

<Navigate /> component – used inside JSX to redirect during rendering.
Example: redirecting to /login if a user isn’t logged in.

useNavigate() hook – used in event handlers or functions to navigate after an action.
Example: redirecting to /dashboard after a successful login.

Use <Navigate /> when you need to redirect based on logic inside a component,
and useNavigate() when you need to redirect programmatically after an event.


//------------------------------------------------------------------------------//
------ What are two different ways to handle page-not-found 
               user experiences using React Router? ----------------
//-----------------------------------------------------------------------------//

You can handle “page not found” experiences in two ways with React Router:

Catch-all route (path="*"):
Shows a custom 404 component for any unknown URL.

Redirect unknown routes:
Uses <Navigate /> to send users back to a valid route (like / or /home).

Use a catch-all route for a custom 404 page,
or a redirect when you want users sent to a safe default page instead.


//-----------------------------------------------------------------------------//
---- How do you grab URL parameters from within a component using React Router?---
//-----------------------------------------------------------------------------//

Use the useParams() hook from React Router to grab URL parameters inside a component.

Ex:
const { name } = useParams();

If the route is /dogs/:name and the user visits /dogs/Fido,
name will equal "Fido".

useParams() lets you access dynamic parts of the URL (like IDs or names) inside your component.


//----------------------------------------------------------------------------//
---------------- What is context in React? When would you use it?---------------
//-----------------------------------------------------------------------------//

Context in React provides a way to share data between components without having to pass props down manually through every level of the component tree.

You create a context with React.createContext(), provide it at a high level with a <Provider>, and access it in child components with useContext().

Use Context when multiple components need access to the same data,
and you want to avoid prop drilling (passing props through many layers).


//-----------------------------------------------------------------------------//
------------------ Describe some differences between class-based components 
                                  and function components in React.-----------------
//-----------------------------------------------------------------------------//

Class-based components and function components are two ways to define components in React, but they differ in syntax and features.

Function components are simpler and use hooks for state and effects,
while class components rely on this, lifecycle methods, and more boilerplate.


//-----------------------------------------------------------------------------//
--------- What are some of the problems that hooks were designed to solve?-------
//-----------------------------------------------------------------------------//

Hooks were introduced to solve several problems in React, especially those caused by class components.

Main problems hooks solved:

Complex state logic:
In class components, managing related pieces of state across lifecycle methods was messy.
Hooks like useState() and useReducer() make state logic simpler and more reusable.

Code reuse difficulties:
Sharing logic between components (like data fetching) used to require complicated patterns like higher-order components or render props.
Hooks let you extract and reuse logic easily with custom hooks.

Confusing this keyword:
Class components required binding this, which often led to errors.
Hooks eliminate that entirely — no this needed.

Better readability and organization:
Hooks let related logic live together instead of being split across multiple lifecycle methods.

In short:
Hooks were designed to make state management, side effects, and code reuse simpler, cleaner, and easier — without the complexity of classes or this.