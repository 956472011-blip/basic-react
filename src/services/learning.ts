import { useQuery } from '@tanstack/react-query';

interface LearningSummary {
	message: string;
}

async function getLearningSummary(): Promise<LearningSummary> {
	return Promise.resolve({
		message:
			'React Query 通常用来管理服务端数据，包括缓存、重新请求和加载状态。'
	});
}

export function useLearningSummary() {
	return useQuery({
		queryKey: ['learning-summary'],
		queryFn: getLearningSummary
	});
}
