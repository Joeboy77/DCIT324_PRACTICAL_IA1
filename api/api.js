const API_URL = 'https://jsonplaceholder.typicode.com/posts';

export async function getPosts() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const posts = await response.json();
    return posts;
  } catch (error) {
    throw new Error(error?.message ?? 'Unable to fetch posts');
  }
}
