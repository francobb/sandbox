import { render } from 'preact';
import { LocationProvider, Router, Route } from 'preact-iso';

import { Story, Todo, NotFound, Nested, Home, Counter, Accordion, Tabs, Debounce, ToggleBoolean } from './pages';
import './style.css';

export function App() {
	return (
		<LocationProvider>
				<Router>
					<Route path="/" component={Home} />
					<Route path="/todo" component={Todo} />
					<Route path="/stories" component={Story} />
					<Route path="/nested" component={Nested} />
					<Route path="/counter" component={Counter} />
					<Route path="/accordion" component={Accordion} />
					<Route path="/tabs" component={Tabs} />
					<Route path="/debounce" component={Debounce} />
					<Route path="/toggle" component={ToggleBoolean} />
					<Route default component={NotFound} />
				</Router>
		</LocationProvider>
	);
}

render(<App />, document.body);
