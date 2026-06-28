import { Link } from 'react-router-dom';

export function AboutPage() {
	return (
		<main className="page-shell">
			<section className="page-header">
				<p className="eyebrow">About</p>
				<h1>这个项目会用 TSX 学 React</h1>
				<p>
					目标不是只会写
					demo，而是逐步熟悉真实业务项目里的组件、路由、请求、表单和状态管理。
				</p>
			</section>

			<Link className="text-link" to="/">
				返回首页
			</Link>
		</main>
	);
}
