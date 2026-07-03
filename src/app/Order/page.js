import React from "react";
import Link from "next/link";
import { Table } from "./OrderComponent/Table";

const Order = () => {

  const order = [
    {
      order_id: 1,
      Artical: "Shirt",
      client_name: "Urvind",
    },
    {
      order_id: 2,
      Artical: "T-Shirt",
      client_name: "Muskan",
    },
    {
      order_id: 98,
      Artical: "Shirt",
      client_name: "Anjali",
    },
  ];
  
  return (
      <>
      <Table dummydata={order}/>
      </>   
  );
}

export default Order;