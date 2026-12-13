import React, { useState, useEffect, useContext } from 'react'
import { Card, CardTitle, CardImage, CardDescription, CardContent } from '../../Components/Card'
import Pagination from '../../Components/Pagination'
import { SearchContext } from '../../Context/SearchContext'
import { getPopularMovies, searchMovies } from '../../Services/Index' // ◄ Calls getPopularMovies
import { Link } from 'react-router-dom'
import './index.scss'

const index = () => {
    const [PopularData, setPopularData] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0)
    const { searchQuery } = useContext(SearchContext);

    useEffect(() => {
        const fetchPopular = async () => {
            try {
                let data;
                if (searchQuery) {
                    data = await searchMovies(searchQuery, currentPage)
                }
                else {
                    data = await getPopularMovies(currentPage); // ◄ Calls getPopularMovies
                }
                setPopularData(data.results || []);
                setTotalPages(data.total_pages || 0);
            } catch (error) {
                console.error('Failed to fetch popular movies:', error);
                setPopularData([]);
            }
        };

        fetchPopular();
    }, [currentPage, searchQuery]);

    const handleNext = () => {
        if (currentPage < totalPages) {
            setCurrentPage(currentPage + 1);
            console.log(currentPage);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const handlePrev = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    return (
        <div className='Home'>
            <div className='Card-mainContainer'>
                {
                    PopularData.map((item, index) => {
                        return (
                            <Card key={item.id}>
                                <Link to={`/moviedetails/${item.id}`}>
                                    <CardImage Image={`https://image.tmdb.org/t/p/original/${item.poster_path}`} Alt={item.title} />
                                </Link>
                                <CardContent>
                                    <CardTitle title={item.title} />
                                    <CardDescription Description={item.overview.slice(0, 156)}></CardDescription>
                                </CardContent>
                            </Card>
                        )
                    })
                }
            </div>
            <Pagination
                handlePrev={handlePrev}
                handleNext={handleNext}
                totalPages={totalPages}
                currentPage={currentPage}
            />
        </div>
    )
}

export default index;