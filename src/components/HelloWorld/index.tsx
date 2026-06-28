import type { ReactNode } from 'react';
import { useState } from 'react';

interface HelloWorldProps {
	title: string;
	render?: () => ReactNode;
}

export function HelloWorld({ title, render }: HelloWorldProps) {
	const [count, setCount] = useState(0);

	return (
		<div className="demo-panel">
			<p>
				你好，{title}。当前点击次数：<strong>{count}</strong>
			</p>
			<button
				className="primary-button"
				onClick={() => {
					setCount(prevCount => prevCount + 1);
				}}
			>
				增加
			</button>
			{render?.()}
		</div>
	);
}
