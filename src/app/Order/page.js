import axios from "axios";
import { Table } from "./OrderComponent/Table";

const orderdata = async () => {
  try {
    const res = await axios.get("http://localhost:5000/api/order");

    return res.data.orders; 
  } catch (e) {
    console.log(e);
    return [];
  }
};

const Order = async () => {
  const order = await orderdata();

  return (
    <>
      <Table dummydata={order} />
    </>
  );
};

export default Order;