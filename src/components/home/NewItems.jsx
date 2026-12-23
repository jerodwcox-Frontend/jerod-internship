import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../../jquery-global";
import OwlCarousel from "react-owl-carousel";
import Skeleton from "../UI/Skeleton";

const API_URL =
  "https://us-central1-nft-cloud-functions.cloudfunctions.net/newItems";

const carouselOptions = {
  loop: true,
  margin: 12,
  nav: true,
  dots: false,
  slideBy: 1,
  responsive: {
    0: { items: 1 },
    600: { items: 2 },
    900: { items: 3 },
    1200: { items: 4 },
  },
};

// Turns an end time into words like "5h 30m 32s"
function getTimeLeft(expiryDate) {
  const millisLeft = expiryDate - Date.now();
  if (millisLeft <= 0) return "Ended";

  const totalSeconds = Math.floor(millisLeft / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${hours}h ${minutes}m ${seconds}s`;
}

const NewItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Get the items
  useEffect(() => {
    async function fetchItems() {
      try {
        const { data } = await axios.get(API_URL);
        setItems(data);
      } catch (error) {
        console.error("Could not load new items", error);
      } finally {
        setLoading(false);
      }
    }
    fetchItems();
  }, []);

  // Update every clock once a second. The looping carousel makes copies of
  // the cards that React can't update, so we find all the clocks on the page.
  useEffect(() => {
    function updateClocks() {
      document.querySelectorAll("[data-expiry]").forEach((clock) => {
        clock.textContent = getTimeLeft(Number(clock.dataset.expiry));
      });
    }
    updateClocks();
    const timer = setInterval(updateClocks, 1000);
    return () => clearInterval(timer);
  }, [items]);

  return (
    <section id="section-items" className="no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>New Items</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>

          {loading ? (
            new Array(4).fill(0).map((_, index) => (
              <div className="col-lg-3 col-md-6 col-sm-6 col-xs-12" key={index}>
                <div className="nft__item">
                  <Skeleton width="50px" height="50px" borderRadius="50%" />
                  <br />
                  <Skeleton width="100%" height="250px" />
                  <br />
                  <Skeleton width="140px" height="20px" />
                  <br />
                  <Skeleton width="80px" height="20px" />
                </div>
              </div>
            ))
          ) : (
            <div className="col-lg-12">
              <OwlCarousel className="owl-theme" {...carouselOptions}>
                {items.map((item) => (
                  <div className="nft__item" key={item.id}>
                    <div className="author_list_pp">
                      <Link to={`/author/${item.authorId}`}>
                        <img className="lazy" src={item.authorImage} alt="" />
                        <i className="fa fa-check"></i>
                      </Link>
                    </div>

                    {item.expiryDate && (
                      <div
                        className="de_countdown"
                        data-expiry={item.expiryDate}
                      ></div>
                    )}

                    <div className="nft__item_wrap">
                      <Link to={`/item-details/${item.nftId}`}>
                        <img
                          src={item.nftImage}
                          className="lazy nft__item_preview"
                          alt={item.title}
                        />
                      </Link>
                    </div>

                    <div className="nft__item_info">
                      <Link to={`/item-details/${item.nftId}`}>
                        <h4>{item.title}</h4>
                      </Link>
                      <div className="nft__item_price">{item.price} ETH</div>
                      <div className="nft__item_like">
                        <i className="fa fa-heart"></i>
                        <span>{item.likes}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </OwlCarousel>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default NewItems;
