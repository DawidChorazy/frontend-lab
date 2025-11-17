export default function AppReducer(state, action) {
    switch(action.type) {
        case "check":
            // Przełączanie stanu checked dla osoby o danym id
            return state.map(person => 
                person.id === action.id 
                    ? { ...person, checked: !person.checked }
                    : person
            );
            
        case "rate":
            // Zwiększanie ratingu o 1, z resetem do 0 po osiągnięciu 10
            return state.map(person => 
                person.id === action.id 
                    ? { ...person, rating: person.rating === 10 ? 0 : person.rating + 1 }
                    : person
            );
            
        case "delete":
            // Usuwanie osoby o danym id z tablicy
            return state.filter(person => person.id !== action.id);
            
        case "add":
            // Dodawanie nowej osoby do tablicy
            const newId = state.length > 0 ? Math.max(...state.map(p => p.id)) + 1 : 1;
            return [...state, { ...action.person, id: newId }];
            
        case "edit":
            // Edycja danych osoby o danym id
            return state.map(person => 
                person.id === action.person.id 
                    ? { ...person, ...action.person }
                    : person
            );
            
        default:
            return state;
    }
}
