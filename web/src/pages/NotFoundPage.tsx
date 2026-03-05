const NotFoundPage = () => {
    return (
        <div className="container text-center mt-5">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <h1 className="display-4">404 - Page Not Found</h1>
                    <p className="lead">The page you are looking for does not exist.</p>
                    <a href="/" className="btn btn-primary mt-3">Go to Home</a>
                </div>
            </div>
        </div>
    );
};

export default NotFoundPage;