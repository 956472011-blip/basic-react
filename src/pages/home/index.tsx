import { Link } from 'react-router-dom';

import { BasicState } from '../../components/BasicState';
import { EffectDemo } from '../../components/EffectDemo';
import { HelloWorld } from '../../components/HelloWorld';
import { PropsDemo } from '../../components/PropsDemo';
import { ProfileForm } from '../../components/ProfileForm';
import { QueryDemo } from '../../components/QueryDemo';
import { useLearningSummary } from '../../services/learning';
import { useLessonStore } from '../../stores/lessonStore';

export function HomePage() {
	const currentLesson = useLessonStore(state => state.currentLesson);
	const nextLesson = useLessonStore(state => state.nextLesson);
	const { data: summary, isLoading } = useLearningSummary();

	return (
		<main className="page-shell">
			<section className="page-header">
				<p className="eyebrow">React + TypeScript</p>
				<h1>用项目驱动 TSX 写法学习 React</h1>
				<p>
					这个页面把组件、props、state、路由、React
					Query、Zustand、React Hook Form 和 Zod
					放在一个真实项目结构里。
				</p>
			</section>

			<section className="content-grid">
				<article className="feature-card">
					<h2>组件和 props</h2>
					<HelloWorld
						title="React 学习者"
						render={() => (
							<small>render prop 是一种组件扩展方式。</small>
						)}
					/>
				</article>

				<article className="feature-card">
					<h2>useState 和类型</h2>
					<BasicState />
				</article>

				<article className="feature-card">
					<h2>Zustand 全局状态</h2>
					<p>当前课程：第 {currentLesson} 课</p>
					<button className="primary-button" onClick={nextLesson}>
						下一课
					</button>
				</article>

				<article className="feature-card">
					<h2>React Query 数据</h2>
					<p>
						{isLoading ? '正在读取学习摘要...' : summary?.message}
					</p>
				</article>
			</section>

			<section className="form-section">
				<ProfileForm />
			</section>

			<section className="props-section">
				<PropsDemo />
			</section>

			<section className="effect-section">
				<EffectDemo />
			</section>

			<section className="query-section">
				<QueryDemo />
			</section>

			<Link className="text-link" to="/about">
				查看学习目标
			</Link>
		</main>
	);
}
