import React, { useEffect, useState } from "react";
import axios from "axios";
import "../../jquery-global";
import OwlCarousel from "react-owl-carousel";
import NftCard, { NftCardSkeleton } from "../UI/NftCard";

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
                <NftCardSkeleton />
              </div>
            ))
          ) : (
            <div className="col-lg-12">
              <OwlCarousel className="owl-theme" {...carouselOptions}>
                {items.map((item) => (
                  <NftCard item={item} key={item.id} />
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