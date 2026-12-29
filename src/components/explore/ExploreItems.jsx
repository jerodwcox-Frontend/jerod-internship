import React, { useEffect, useState } from "react";
import axios from "axios";
import NftCard, { NftCardSkeleton } from "../UI/NftCard";

const ExploreItems = () => {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("");
  const [visibleCount, setVisibleCount] = useState(8);
  const [loading, setLoading] = useState(true);

  // Get the items. This runs again every time the filter changes.
  useEffect(() => {
    async function fetchItems() {
      setLoading(true);
      try {
        const { data } = await axios.get(
          `https://us-central1-nft-cloud-functions.cloudfunctions.net/explore?filter=${filter}`
        );
        setItems(data);
      } catch (error) {
        console.error("Could not load explore items", error);
      } finally {
        setLoading(false);
      }
    }
    fetchItems();
  }, [filter]);

  // Remember the new choice and go back to showing 8
  function handleFilterChange(event) {
    setFilter(event.target.value);
    setVisibleCount(8);
  }

  return (
    <>
      <div>
        <select id="filter-items" value={filter} onChange={handleFilterChange}>
          <option value="">Default</option>
          <option value="price_low_to_high">Price, Low to High</option>
          <option value="price_high_to_low">Price, High to Low</option>
          <option value="likes_high_to_low">Most liked</option>
        </select>
      </div>

      {loading
        ? new Array(8).fill(0).map((_, index) => (
            <div className="col-lg-3 col-md-6 col-sm-6 col-xs-12" key={index}>
              <NftCardSkeleton />
            </div>
          ))
        : items.slice(0, visibleCount).map((item) => (
            <div className="col-lg-3 col-md-6 col-sm-6 col-xs-12" key={item.id}>
              <NftCard item={item} />
            </div>
          ))}

      {!loading && visibleCount < items.length && (
        <div className="col-md-12 text-center">
          <button
            id="loadmore"
            className="btn-main lead"
            onClick={() => setVisibleCount(visibleCount + 4)}
          >
            Load more
          </button>
        </div>
      )}
    </>
  );
};

export default ExploreItems;