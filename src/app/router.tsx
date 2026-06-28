import { createBrowserRouter } from 'react-router-dom';

import { AboutPage } from '../pages/about';
import { HomePage } from '../pages/home';

export const router = createBrowserRouter([
	{
		path: '/',
		element: <HomePage />
	},
	{
		path: '/about',
		element: <AboutPage />
	}
]);
