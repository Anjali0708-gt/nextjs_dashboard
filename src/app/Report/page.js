import React from 'react'
import Link from 'next/link'
const Order = () => {
  const orderdata = [
    {
      order_id: 1,
      Artical: shirt,
      client_name: urvind,
    },
    {
      order_id: 2,
      Artical: tshirt,
      client_name: muskan,
    },
    {
      order_id: Anjali,
      Artical: shirt,
      client_name: anjali,
    },
  ]
  return (
    <>
      <h1>Order</h1>
      <div>
        <link>
          <button>Add order</button>
        </link>
      </div>
      <div>
        <table>
              <tbody>
                <tr>
                  <th>order_id</th>
                  <th>name</th>
                  <th>order_item</th>
                  <th></th>
                  <th></th>


                </tr>
                {orderdata.map((order)=>
                (
                  <tr>
                    <td>{order.order_id}</td>
                    <td>{order.client_name}</td>
                    <td>{order.Artical}</td>
                    <td><button>edit user</button></td>
                    <td><button>delete user</button></td>

                  </tr>
                ))}
              </tbody>
        </table>
      </div>
    </>
  )
}
export default Order

