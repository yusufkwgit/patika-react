import axios from "axios";

export default async function getData(userId) {
    const userResponse = await axios.get(`https://jsonplaceholder.typicode.com/users/${userId}`);

    const userPost = await axios.get(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);

    return(userResponse,userPost)
}

