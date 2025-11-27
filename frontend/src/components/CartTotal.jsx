// import React, { useContext } from "react";
// import { ShopContext } from "../Context/ShopContext";
// import Title from "./Title";

// function CartTotal() {
//   const { getCartTotal, currency, delivery_fee } = useContext(ShopContext);

//   const cartTotal = getCartTotal(); // call the function once
//   console.log(cartTotal);

//   return (
//     <div>
//       <div className="text-xl sm:text-2xl my-3">
//         <Title text1={"CART"} text2={"TOTAL"} />
//       </div>
//       <div className="flex flex-col gap-2">
//         <div className="flex gap-4">
//           <p>Total Cart Price:</p>
//           <p>
//             {currency}
//             {cartTotal}.00
//           </p>
//         </div>

//         <div className="flex gap-4">
//           <p>Shipping Fee:</p>
//           <p>
//             {currency}
//             {cartTotal > 0 ? delivery_fee : 0}.00
//           </p>
//         </div>

//         <hr />

//         <div className="flex gap-4 font-semibold">
//           <p>Final Price:</p>
//           <p>
//             {currency}
//             {cartTotal > 0 ? cartTotal + delivery_fee : 0}.00
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default CartTotal;
import React, { useContext } from "react";
import { ShopContext } from "../Context/ShopContext";
import Title from "./Title";

function CartTotal() {
  const { getCartTotal, currency, delivery_fee } = useContext(ShopContext);

  const cartTotal = getCartTotal(); // call the function once
  console.log(cartTotal);

  return (
    <div>
      <div className="text-xl sm:text-2xl my-3">
        <Title text1={"CART"} text2={"TOTAL"} />
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex gap-4">
          <p>Total Cart Price:</p>
          <p>
            {currency}
            {cartTotal}.00
          </p>
        </div>

        <div className="flex gap-4">
          <p>Shipping Fee:</p>
          <p>
            {currency}
            {cartTotal > 0 ? delivery_fee : 0}.00
          </p>
        </div>

        <hr />

        <div className="flex gap-4 font-semibold">
          <p>Final Price:</p>
          <p>
            {currency}
            {cartTotal > 0 ? cartTotal + delivery_fee : 0}.00
          </p>
        </div>
      </div>
    </div>
  );
}

export default CartTotal;
