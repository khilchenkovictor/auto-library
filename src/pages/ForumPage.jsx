import { useEffect, useState } from 'react';
import { forumApi } from '../api/forum.js';
import TopicList from "../components/TopicList";

function ForumPage() {

    return (
        <TopicList />
    );
};

export default ForumPage;