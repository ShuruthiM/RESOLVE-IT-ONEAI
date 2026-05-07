const [orders, setOrders] = useState([]);

useEffect(() => {
  fetch("http://localhost:5000/api/admin/orders")
    .then(res => res.json())
    .then(data => setOrders(data));
}, []);

const updatePayment = (orderId, status) => {
  fetch(`http://localhost:5000/api/admin/orders/${orderId}/payment`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status })
  }).then(() => {
    // refresh orders
  });
};
