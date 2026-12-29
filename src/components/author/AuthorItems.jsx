import React from "react";
import NftCard, { NftCardSkeleton } from "../UI/NftCard";

const AuthorItems = ({ author, loading }) => {
  const items = author ? author.nftCollection : [];

  return (
    <div className="de_tab_content">
      <div className="tab-1">
        <div className="row">
          {loading
            ? new Array(8).fill(0).map((_, index) => (
                <div
                  className="col-lg-3 col-md-6 col-sm-6 col-xs-12"
                  key={index}
                >
                  <NftCardSkeleton />
                </div>
              ))
            : items.map((item) => (
                <div
                  className="col-lg-3 col-md-6 col-sm-6 col-xs-12"
                  key={item.id}
                >
                  {/* The items don't say who made them, so we add the author */}
                  <NftCard
                    item={{
                      ...item,
                      authorId: author.authorId,
                      authorImage: author.authorImage,
                    }}
                  />
                </div>
              ))}
        </div>
      </div>
    </div>
  );
};

export default AuthorItems;