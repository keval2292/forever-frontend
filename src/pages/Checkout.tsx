import React, { useState } from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';

// --- Prop Type Definitions for UI Components ---
// Define interfaces for component props to satisfy TypeScript

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  className?: string;
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
}


// --- UI Components (Mocked for self-containment) ---
// In a real app, you would import these from your UI library (e.g., @/components/ui/...)

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => (
  <input
    className={`flex h-10 w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    ref={ref}
    {...props}
  />
));
Input.displayName = 'Input';


const Label: React.FC<LabelProps> = ({ className, ...props }) => (
  <label
    className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${className}`}
    {...props}
  />
);

const Button: React.FC<ButtonProps> = ({ className, ...props }) => (
  <button
    className={`inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background h-10 py-2 px-4 ${className}`}
    {...props}
  />
);


const RazorpayIcon = () => (
    <svg width="80" height="20" viewBox="0 0 97 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M96.4909 10.9525L90.4182 0.5H82.9909L88.5382 10.1364L82.8436 20H90.2709L96.4909 10.9525Z" fill="#0086FF"/>
        <path d="M68.58 12.24L71.748 6.8H64.6L58.428 17.2H65.856L68.58 12.24Z" fill="#0086FF"/>
        <path d="M72.2825 20H79.7098V0.5H72.2825V20Z" fill="#0086FF"/>
        <path d="M56.8929 0.5L50.7229 10.95L56.8929 20H49.4629L43.2929 10.95L49.4629 0.5H56.8929Z" fill="#0086FF"/>
        <path d="M29.6218 10.6136L25.4945 3.4H33.9927L38.12 10.6136L33.9927 17.8273H25.4945L29.6218 10.6136Z" fill="#528FF0"/>
        <path d="M0 0.5H7.428L11.628 7.2H18.984L14.784 0.5H22.212L13.8 15.228L7.572 4.2H7.428L2.844 12.168H0V0.5Z" fill="#0086FF"/>
    </svg>
);


// --- Helper Component for Form Section Titles ---

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
    <div className="flex items-center gap-4">
        <h2 className="text-sm font-semibold tracking-widest uppercase text-gray-800">{children}</h2>
        <hr className="flex-grow border-t border-gray-300" />
    </div>
);


// --- Main Checkout Component ---

const Checkout = () => {
    const [paymentMethod, setPaymentMethod] = useState('stripe');

    return (
        <HelmetProvider>
            <>
                <Helmet>
                    <title>Checkout | FOREVER. Store</title>
                    <meta name="description" content="Enter your shipping and payment details to complete your purchase." />
                    <link rel="canonical" href="/checkout" />
                </Helmet>
                
                <div className="bg-white font-sans">
                    <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
                            
                            {/* Left Column: Delivery Information */}
                            <div className="space-y-8">
                                <SectionTitle>Delivery Information</SectionTitle>
                                <form className="space-y-6">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <div>
                                            <Label htmlFor="first-name" className="sr-only">First Name</Label>
                                            <Input id="first-name" placeholder="First name" />
                                        </div>
                                        <div>
                                            <Label htmlFor="last-name" className="sr-only">Last Name</Label>
                                            <Input id="last-name" placeholder="Last name" />
                                        </div>
                                    </div>
                                    <div>
                                        <Label htmlFor="email" className="sr-only">Email address</Label>
                                        <Input id="email" type="email" placeholder="Email address" />
                                    </div>
                                    <div>
                                        <Label htmlFor="street" className="sr-only">Street</Label>
                                        <Input id="street" placeholder="Street" />
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <div>
                                            <Label htmlFor="city" className="sr-only">City</Label>
                                            <Input id="city" placeholder="City" />
                                        </div>
                                        <div>
                                            <Label htmlFor="state" className="sr-only">State</Label>
                                            <Input id="state" placeholder="State" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <div>
                                            <Label htmlFor="zip" className="sr-only">Zip code</Label>
                                            <Input id="zip" placeholder="Zip code" />
                                        </div>
                                        <div>
                                            <Label htmlFor="country" className="sr-only">Country</Label>
                                            <Input id="country" placeholder="Country" />
                                        </div>
                                    </div>
                                    <div>
                                        <Label htmlFor="phone" className="sr-only">Phone</Label>
                                        <Input id="phone" type="tel" placeholder="Phone" />
                                    </div>
                                </form>
                            </div>

                            {/* Right Column: Cart & Payment */}
                            <div className="space-y-10">
                                {/* Cart Totals */}
                                <div className="space-y-6">
                                    <SectionTitle>Cart Totals</SectionTitle>
                                    <div className="space-y-3 text-sm text-gray-600">
                                        <div className="flex justify-between">
                                            <span>Subtotal</span>
                                            <span className="font-medium text-gray-800">$60.00</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Shipping</span>
                                            <span className="font-medium text-gray-800">$10.00</span>
                                        </div>
                                    </div>
                                    <hr className="border-gray-300"/>
                                    <div className="flex justify-between text-base font-semibold text-gray-900">
                                        <span>Total</span>
                                        <span>$70.00</span>
                                    </div>
                                </div>

                                {/* Payment Method */}
                                <div className="space-y-6">
                                    <SectionTitle>Payment Method</SectionTitle>
                                    <div className="space-y-4">
                                         <div 
                                            onClick={() => setPaymentMethod('razorpay')}
                                            className={`flex items-center p-4 border rounded-md cursor-pointer transition-all ${paymentMethod === 'razorpay' ? 'border-gray-800 ring-2 ring-gray-800' : 'border-gray-300'}`}
                                        >
                                            <input type="radio" id="razorpay" name="payment" value="razorpay" checked={paymentMethod === 'razorpay'} readOnly className="h-4 w-4 text-gray-800 border-gray-300 focus:ring-gray-800"/>
                                            <label htmlFor="razorpay" className="ml-3 flex-grow flex items-center justify-center">
                                                <RazorpayIcon />
                                            </label>
                                        </div>
                                         <div 
                                            onClick={() => setPaymentMethod('cod')}
                                            className={`flex items-center p-4 border rounded-md cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-gray-800 ring-2 ring-gray-800' : 'border-gray-300'}`}
                                        >
                                            <input type="radio" id="cod" name="payment" value="cod" checked={paymentMethod === 'cod'} readOnly className="h-4 w-4 text-gray-800 border-gray-300 focus:ring-gray-800"/>
                                            <label htmlFor="cod" className="ml-3 flex-grow text-center text-sm font-medium text-gray-700">
                                                CASH ON DELIVERY
                                            </label>
                                        </div>
                                    </div>
                                </div>

                                {/* Place Order Button */}
                                <div>
                                    <Button className="w-full bg-gray-900 text-white hover:bg-gray-800">
                                        PLACE ORDER
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </main>
                </div>
            </>
        </HelmetProvider>
    );
};

export default Checkout;
