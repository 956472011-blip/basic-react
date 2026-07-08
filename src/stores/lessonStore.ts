import { create } from 'zustand';

interface LessonState {
	currentLesson: soud;
	nextLesson: () => void;
}

export const useLessonStore = create<LessonState>(set => ({
	currentLesson: 1,
	nextLesson: () => {
		set(state => ({
			currentLesson: state.currentLesson + 1
		}));
	}
}));
