import useLocalStorage from './useLocalStorage';

export const UsageExample = () => {
	const [contacts, setContacts] = useLocalStorage<Contact[]>('contactList', []); // This state is used to store the list of contacts and persist it in localStorage

	return <div>UsageExample</div>;
};
