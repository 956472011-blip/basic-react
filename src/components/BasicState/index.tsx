import { useState } from 'react';

interface Person {
	name: string;
	age: number;
}

const initialPerson: Person = {
	name: 'Chen',
	age: 20
};

export function BasicState() {
	const [person, setPerson] = useState<Person>(initialPerson);

	const handleAdd = () => {
		setPerson(prev => {
			return {
				...prev,
				age: prev.age + 1
			};
		});
	};

	return (
		<div className="demo-panel">
			<p>
				{person.name} 今年 <strong>{person.age}</strong> 岁
			</p>
			<button className="primary-button" onClick={handleAdd}>
				年龄 +1
			</button>
		</div>
	);
}
