import { useEffect, useState } from 'react';

export default function useLocalStorage<T>(keyName: string, initialValue: T) {
	const [state, setState] = useState<T>(() => {
		try {
			const storedValue = localStorage.getItem(keyName);
			return storedValue ? JSON.parse(storedValue) : initialValue;
		} catch (error) {
			console.log(error);
			return initialValue;
		}
	});

	useEffect(() => {
		try {
			localStorage.setItem(keyName, JSON.stringify(state));
		} catch (error) {
			console.error(error);
		}
	}, [keyName, state]);

	return [state, setState] as const;
}
