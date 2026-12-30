import Hero from "../components/Hero";
import SectionList from "../components/SectionList";
import { useState } from 'react';

function HomePage() {

    const [query, setQuery] = useState('');

    return(
        <>
            <Hero query={query} onQueryChange={setQuery} />
            <SectionList query={query} />
        </>
    );
};

export default HomePage;