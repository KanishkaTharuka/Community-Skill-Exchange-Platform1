import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import CartItem from '../components/CartItem';

const Cart = () => {
    const [cart, setCart] = useState({ items: [] });
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchCart = async () => {
            try {
                const res = await axios.get(`${process.env.REACT_APP_API_URL}/cart`, {
                    headers: { 'x-auth-token': localStorage.getItem('token') },
                });
                setCart(res.data);
            } catch (err) {
                const errorMsg = err.response?.data?.msg || 'Error fetching cart';
                setError(errorMsg);
                console.error('Fetch cart failed:', errorMsg);
            }
        };

        fetchCart();
    }, []);

    const handleRemove = async (skillId) => {
        try {
            const res = await axios.delete(`${process.env.REACT_APP_API_URL}/cart/remove/${skillId}`, {
                headers: { 'x-auth-token': localStorage.getItem('token') },
            });
            setCart(res.data);
        } catch (err) {
            const errorMsg = err.response?.data?.msg || 'Error removing item from cart';
            setError(errorMsg);
            console.error('Remove from cart failed:', errorMsg);
        }
    };

    const handleClearCart = async () => {
        try {
            const res = await axios.delete(`${process.env.REACT_APP_API_URL}/cart/clear`, {
                headers: { 'x-auth-token': localStorage.getItem('token') },
            });
            setCart(res.data);
        } catch (err) {
            const errorMsg = err.response?.data?.msg || 'Error clearing cart';
            setError(errorMsg);
            console.error('Clear cart failed:', errorMsg);
        }
    };

    const handleCheckout = () => {
        alert('Proceeding to checkout! (Demo)');
    };

    // Calculate total cost
    const totalCost = cart.items.reduce((total, item) => total + (item.cost || 0), 0);

    return (
        <div className="max-w-7xl mx-auto mt-10 px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Your Cart</h2>
            {error && <p className="text-red-600 mb-6 text-center text-sm font-medium" role="alert">{error}</p>}
            {cart.items.length === 0 ? (
                <div className="text-center py-12">
                    <p className="text-gray-500 text-lg">Your cart is empty</p>
                    <Link
                        to="/"
                        className="mt-4 inline-block px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                    >
                        Browse Skills
                    </Link>
                </div>
            ) : (
                <div>
                    <div className="flex justify-between items-center mb-6">
                        <p className="text-lg font-semibold text-gray-700">
                            Total Items: {cart.items.length}
                        </p>
                        <p className="text-lg font-semibold text-gray-700">
                            Total Cost: ${totalCost.toFixed(2)}
                        </p>
                    </div>
                    <div className="grid grid-cols-1 gap-6">
                        {cart.items.map(item => (
                            <CartItem
                                key={item.skillId}
                                item={item}
                                onRemove={handleRemove}
                            />
                        ))}
                    </div>
                    <div className="flex justify-between mt-8">
                        <button
                            onClick={handleClearCart}
                            className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                        >
                            Clear Cart
                        </button>
                        <button
                            onClick={handleCheckout}
                            className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                        >
                            Checkout
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;