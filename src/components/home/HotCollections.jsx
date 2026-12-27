import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import AuthorImage from "../../images/author_thumbnail.jpg";
import nftImage from "../../images/nftImage.jpg";
import Slider from "react-slick";

const HotCollections = () => {
  const [collections, setCollections] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getCollections = async () => {
      try {
        const response = await axios.get(
          "https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections",
        );

        setCollections(response.data);
      } catch (error) {
        console.error("Could not load hot collections:", error);
        setError("Hot collections could not be loaded.");
      } finally {
        setIsLoading(false);
      }
    };

    getCollections();
  }, []);

  const settings = {
  slidesToShow: 4,
  slidesToScroll: 1,
  infinite: true,
  arrows: true,
    responsive: [
      {
        breakpoint: 1200,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 992,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 767,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <section id="section-collections" className="no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>Hot Collections</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>

          {error ? (
            <p role="alert">{error}</p>
          ) : (
            <Slider {...settings}>
              {isLoading
                ? Array.from({ length: 4 }, (_, index) => (
                    <div className="collection-slide" key={`skeleton-${index}`}>
                      <div className="nft_coll collection-skeleton">
                        <div className="skeleton-image" />
                        <div className="skeleton-avatar" />
                        <div className="skeleton-line" />
                        <div className="skeleton-line skeleton-line-short" />
                      </div>
                    </div>
                  ))
                : collections.map((collection) => (
                    <div className="collection-slide" key={collection.id}>
                      <div className="nft_coll">
                        <div className="nft_wrap">
                          <Link to="/item-details">
                            <img
                              src={collection.nftImage}
                              alt={collection.title}
                            />
                          </Link>
                        </div>
                        <div className="nft_coll_pp">
                          <Link to="/author">
                            <img
                              className="lazy pp-coll"
                              src={collection.authorImage}
                              alt=""
                            />
                          </Link>
                          <i className="fa fa-check"></i>
                        </div>
                        <div className="nft_coll_info">
                          <Link to="/explore">
                            <h4>{collection.title}</h4>
                          </Link>
                          <span>ERC-{collection.code}</span>
                        </div>
                      </div>
                    </div>
                  ))}
            </Slider>
          )}
        </div>
      </div>
    </section>
  );
};

export default HotCollections;