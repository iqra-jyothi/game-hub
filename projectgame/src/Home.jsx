import Header from './components/Header';
import Hero from './components/Hero';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import Wishlist from './components/Wishlist';
import Footer from './components/Footer';

import { useEffect, useState } from 'react';
import { GAMES_URL } from './api/gameapi'

import GameSection from './components/GameSection';

import { Routes, Route } from "react-router-dom";
import Favorites from './components/Favorites';


import "./App.css";
import CompareGames from './components/CompareGames';
function Home() {
    const [gamesdata, setGamesdata] = useState([]);
    const [loading, setloading] = useState(true);
    const [tendingdata, settendingdata] = useState({});
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchitem, setsearchitem] = useState("");
    const [sortBy, setSortBy] = useState("default");
    const [favorites, setFavorites] = useState([]);
    const [wishlist, setWishlist] = useState([]);
    const [compareGames, setCompareGames] = useState([]);
    console.log(searchitem)

    //for trending games api
    const API_KEY = "5e04c385f8f842289598d128ceb11ce9";
    useEffect(() => {
        fetch(`https://api.rawg.io/api/games?key=${API_KEY}&genres=role-playing-games-rpg`)
            .then((res) => res.json()).then((data) => {
                console.log(data);
                settendingdata(data)
            });

    }, [])
    //for  games api
    useEffect(() => {
        fetch(GAMES_URL)
            .then((res) => res.json())
            .then((data) => {
                // console.log(data);
                // console.log(data.results);

                // setGamesdata(data.results);

                setGamesdata(Array.isArray(data) ? data : []);
                setloading(false);
            })
            .catch((err) => {
                // console.log(err);
                setloading(false);
            });
    }, []);
    // console.log(gamesdata[0]);
    // console.log(selectedCategory)
    //search item
    const filteredGames = gamesdata.filter((game) => {

        const matchesSearch = game.title
            .toLowerCase()
            .includes(searchitem.toLowerCase())



        const matchesCategory =
            selectedCategory === "All" ||
            game.genre === selectedCategory;
        return matchesSearch && matchesCategory;

    }

    );

    console.log(filteredGames.length);
    //sorting
    const sortedGames = [...filteredGames];
    if (sortBy === "az") {
        sortedGames.sort((a, b) =>
            a.title.localeCompare(b.title)
        );
    }

    if (sortBy === "za") {
        sortedGames.sort((a, b) =>
            b.title.localeCompare(a.title)
        );
    }
    //favorites
    const toggleFavorite = (game) => {
        console.log(game.id + " home")
        const exists = favorites.find(
            (item) => item.id === game.id
        );

        if (exists) {
            setFavorites(
                favorites.filter(
                    (item) => item.id !== game.id
                )
            );
        } else {
            setFavorites([...favorites, game]);
        }
    }
    // console.log(favorites, "data")



    //wishlist

    const toggleWishlist = (game) => {
        const exists = wishlist.find(
            (item) => item.id === game.id
        );

        if (exists) {
            setWishlist(
                wishlist.filter(
                    (item) => item.id !== game.id
                )
            );
        } else {
            setWishlist([...wishlist, game]);
        }
    };

    //compare
    const toggleCompare = (game) => {
        const exists = compareGames.find(
            (item) => item.id === game.id
        );

        if (exists) {
            setCompareGames(
                compareGames.filter(
                    (item) => item.id !== game.id
                )
            );
        } else {
            if (compareGames.length < 2) {
                setCompareGames([...compareGames, game]);
            }
        }
    };


    return (
        <div style={{ minHeight: '100vh' }}>
            <Header />

            <Routes>
                <Route
                    path="/"
                    element={
                        <>
                            <Hero tending={tendingdata} />

                            <SearchBar
                                searchitem={searchitem}
                                setsearchitem={setsearchitem}
                                sortBy={sortBy}
                                setSortBy={setSortBy}
                            />

                            <CategoryFilter
                                selectedCategory={selectedCategory}
                                setSelectedCategory={setSelectedCategory}
                            />

                            {filteredGames.length > 0 ? (
                                <GameSection
                                    title="Trending Games"
                                    games={sortedGames}
                                    favorites={favorites}
                                    toggleFavorite={toggleFavorite}
                                    toggleWishlist={toggleWishlist}
                                    wishlist={wishlist}

                                    compareGames={compareGames}
                                    toggleCompare={toggleCompare}
                                />
                            ) : (
                                <div>
                                    <h2>🎮 No Games Found</h2>
                                </div>
                            )}
                        </>
                    }
                />

                <Route
                    path="/favorites"
                    element={<Favorites favorites={favorites} toggleFavorite={toggleFavorite} />}
                />
                <Route
                    path="/wishlist"
                    element={
                        <Wishlist
                            wishlist={wishlist}
                            games={gamesdata}
                            toggleWishlist={toggleWishlist}
                        />
                    }
                />

                <Route
                    path="/compare"
                    element={<CompareGames
                        compareGames={compareGames}
                        toggleCompare={toggleCompare}
                    />

                    }
                />

            </Routes>
            {/* <Footer></Footer> */}

        </div>
    );
}


export default Home;