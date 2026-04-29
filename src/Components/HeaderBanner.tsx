function HeaderBanner() {
    return (
        <main className="hero">
            <div className="hero-content">
                <h1>YOUR FEET DESERVE THE BEST</h1>
                <p>YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR
                    SHOES.YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR
                    SHOES.
                </p>
                <div className="hero-btn">
                    <button>shop Now </button>
                    <button className="secondary-btn">Categories</button>
                </div>
                <div className="shopping">
                    <p>Also Available On</p>
                    <div className="brand-icons">
                        <img src="\public\images\amazon.png" alt="" />
                        <img src="\public\images\flipkart.png" alt="" />
                    </div>
                </div>
            </div>
            <div className="hero-image">
                <img src="/public/images/shoe_image.png" alt="" />
            </div>
        </main>
    )
}

export default HeaderBanner