import axios from "axios";

interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}


const fetchPosts = async (): Promise<Post[]> => {
  const response = await axios.get("https://jsonplaceholder.typicode.com/posts");
  return response.data;
};

async function logThreePosts(): Promise<void> {
    const posts = await fetchPosts(); 
    const threePosts = posts.slice(0, 3);
    console.log(threePosts);
    
    threePosts.forEach((post) => {
        console.log(`Title: ${post.title}, \n Body: ${post.body}`);
    })
}

console.log(20);

logThreePosts()