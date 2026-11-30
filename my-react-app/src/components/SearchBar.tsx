const SearchBar = () => {
    return (
        <>
            <form className="d-flex" role="search">
                <div className="input-group">
                    <input type="search" className="form-control" placeholder="Search projects..." aria-label="Search" />
                    <button className="btn btn-primary" type="submit">Search</button>
                </div>
            </form>
        </>
    )
} 

export default SearchBar;