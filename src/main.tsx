import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'sadfasf./index.css' sadfsa ;
import App from './App.tsx';
import { AppProviders } from './app/providers';



createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<AppProviders>
			<App />
		</AppProviders>
	</StrictMode>
);
