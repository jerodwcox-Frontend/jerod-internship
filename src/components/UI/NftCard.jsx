import React from "react";
import { Link } from "react-router-dom";
import Countdown from "./Countdown";
import Skeleton from "./Skeleton";

// One NFT card. The home page and the explore page both use it.
const NftCard = ({ item }) => {
  return (
    <div className="nft__item">
      <div className="author_list_pp">
        <Link to={`/author/${item.authorId}`}>
          <img className="lazy" src={item.authorImage} alt="" />
          <i className="fa fa-check"></i>
        </Link>
      </div>

      {item.expiryDate && <Countdown expiryDate={item.expiryDate} />}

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
  );
};

// The grey card that shows while the real cards are loading
export const NftCardSkeleton = () => {
  return (
    <div className="nft__item">
      <Skeleton width="50px" height="50px" borderRadius="50%" />
      <br />
      <Skeleton width="100%" height="250px" />
      <br />
      <Skeleton width="140px" height="20px" />
      <br />
      <Skeleton width="80px" height="20px" />
    </div>
  );
};

export default NftCard;