import React from 'react'
import { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'

const CartTotal = () => {
    const {currency,delivery_fee,getCartAmount}=useContext(ShopContext);
    return (
        <div className='w-full'>
            <div className='text-2xl'>
                <Title text1="CART" text2="TOTALS"></Title>
            </div>

            <div className='flex flex-col gap-2 mt-2 text-sm'>
                <div className='flex justify-between'>
                    <p>Subtotal</p>
                    <p>{currency}{getCartAmount()}</p>
                </div>
                <hr />
                <div className='flex justify-between'>
                    <p>Delivery Fee</p>
                    <p>{currency}{delivery_fee}</p>
                </div>
                <hr />
                <div className='flex justify-between'>
                    <p>Total</p>
                    <p>{currency}{getCartAmount()+delivery_fee}</p>
                </div>
                <button className='bg-black text-white py-2'>Proceed to Checkout</button>
            </div>
        </div>
    )
}

export default CartTotal