import axios from 'axios'

const baseurl = 'https://api.themoviedb.org/3'
const api_key = 'bbc30347ce0cf4eccac26a5e9f0e24f3'

export async function getPopularMovies(page=1){
    console.log(page)
    const response = await axios.get(`${baseurl}/movie/popular`,{
        params:{
            api_key:api_key,
            page:page
        }
    })
    return response.data
}

export async function fetchTopRated(page = 1) {
    const response = await axios.get(`${baseurl}/movie/top_rated`, {
        params: {
            api_key: api_key,
            page: page
        }
    });
    return response.data;
}

export async function fetchUpcoming(page=1){
    const response = await axios.get(`${baseurl}/movie/upcoming`,{
        params:{
            api_key:api_key,
            page:page
        }
    })
    return response.data
}

export async function fetchTrending(page=1){
    const response = await axios.get(`${baseurl}/trending/movie/day`,{
        params:{
            api_key:api_key,
            page:page
        }
    })
    return response.data
}

export async function searchMovies (query, page = 1){
    try {
        const response = await axios.get(`${baseurl}/search/movie`, {
            params: {
                api_key: api_key,
                query: query,
                page: page
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error searching movies:', error);
        throw error;
    }
};

export async function fetchMovieDetails(id) {
    const response = await axios.get(`${baseurl}/movie/${id}`, {
        params: {
            api_key: api_key
        }
    });
    return response.data;
}

export async function fetchMovieTrailer(id) {
    const response = await axios.get(`${baseurl}/movie/${id}/videos`, {
        params: {
            api_key: api_key
        }
    });
    return response.data;
}

export async function fetchMovieCast(id) { // ◄ Fixed spelling to Cast
    const response = await axios.get(`${baseurl}/movie/${id}/credits`, {
        params: {
            api_key: api_key
        }
    });
    return response.data;
}

export async function fetchActorDetails(personId) {
    const response = await axios.get(`${baseurl}/person/${personId}`, {
        params: {
            api_key: api_key
        }
    });
    return response.data;
}

export async function fetchActorMovies(personId) {
    const response = await axios.get(`${baseurl}/person/${personId}/movie_credits`, {
        params: {
            api_key: api_key
        }
    });
    return response.data;
}