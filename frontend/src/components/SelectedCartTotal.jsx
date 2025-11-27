import React, { useContext } from "react";
import { ShopContext } from "../Context/ShopContext";
import Title from "./Title";

function SelectedCartTotal({ selectedItems }) {
  const { getCartTotal, currency, delivery_fee } = useContext(ShopContext);

  // Calculate total only for selected items
  const selectedTotal = getCartTotal(selectedItems);

  return (
    <div>
      <div className="text-xl sm:text-2xl my-3">
        <Title text1="SELECTED" text2="TOTAL" />
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex gap-4">
          <p>Selected Items Price:</p>
          <p>
            {currency}
            {selectedTotal}.00
          </p>
        </div>

        <div className="flex gap-4">
          <p>Shipping Fee:</p>
          <p>
            {currency}
            {selectedTotal > 0 ? delivery_fee : 0}.00
          </p>
        </div>

        <hr />

        <div className="flex gap-4 font-semibold">
          <p>Final Price:</p>
          <p>
            {currency}
            {selectedTotal > 0 ? selectedTotal + delivery_fee : 0}.00
          </p>
        </div>
      </div>
    </div>
  );
}

export default SelectedCartTotal;
