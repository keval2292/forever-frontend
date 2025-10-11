import React, { useState, useEffect } from 'react';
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

const Button: React.FC<ButtonProps> = ({ className, children, ...props }) => (
  <button
    className={`inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background h-10 py-2 px-4 ${className}`}
    {...props}
  >
    {children}
  </button>
);


const RazorpayIcon = () => (
  <div className="inline-flex items-center gap-2 text-base text-gray-800">
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-blue-600" viewBox="0 0 24 24">
    <title>Razorpay SVG Icon</title>
    <path fill="currentColor" d="m22.436 0l-11.91 7.773l-1.174 4.276l6.625-4.297L11.65 24h4.391zM14.26 10.098L3.389 17.166L1.564 24h9.008z"/>
  </svg>
  <span>Razorpay</span>
</div>
);

// --- Animated Success Icon (Based on lucide-react's CheckCircle2) ---
const AnimatedCheckCircle = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="80"
        height="80"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="success-animation-icon"
    >
        <path className="success-animation-circle" d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
        <path className="success-animation-check" d="m9 12 2 2 4-4"/>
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
    const [paymentMethod, setPaymentMethod] = useState('razorpay');
    const [isProcessing, setIsProcessing] = useState(false);
    const [paymentSuccess, setPaymentSuccess] = useState(false);

    // --- Simulates the payment process ---
    const handlePlaceOrder = async () => {
        setIsProcessing(true);
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        setPaymentSuccess(true);
        setIsProcessing(false);
    };

    // --- Renders the payment success message ---
    const renderSuccessMessage = () => (
        <div className="flex flex-col items-center justify-center text-center p-6 md:p-10 border rounded-lg bg-gray-50 animate-fade-in w-full max-w-lg">
            <AnimatedCheckCircle />
            <h2 className="text-2xl font-bold text-gray-800 mt-5">Payment Successful!</h2>
            <p className="text-gray-600 mt-2 max-w-sm">
                Thank you for your purchase. Your order #12345-67890 has been confirmed and an email receipt is on its way.
            </p>
            <Button
                className="mt-8 w-full max-w-xs bg-gray-900 text-white hover:bg-gray-800"
                onClick={() => setPaymentSuccess(false)} // Reset for demo purposes
            >
                Shop Again
            </Button>
        </div>
    );

    return (
        <HelmetProvider>
            <>
                <Helmet>
                    <title>Checkout | FOREVER. Store</title>
                    <meta name="description" content="Enter your shipping and payment details to complete your purchase." />
                    <link rel="canonical" href="/checkout" />
                    {/* CSS Animations for the success icon */}
                    <style>{`
                        @keyframes fade-in {
                            from { opacity: 0; transform: translateY(10px); }
                            to { opacity: 1; transform: translateY(0); }
                        }
                        .animate-fade-in {
                            animation: fade-in 0.5s ease-out forwards;
                        }
                        @keyframes draw {
                            to { stroke-dashoffset: 0; }
                        }
                        .success-animation-icon {
                            stroke: #22c55e; /* green-500 */
                        }
                        .success-animation-circle {
                            stroke-dasharray: 166;
                            stroke-dashoffset: 166;
                            animation: draw 0.6s ease-out forwards;
                        }
                        .success-animation-check {
                            stroke-dasharray: 48;
                            stroke-dashoffset: 48;
                            animation: draw 0.4s ease-out forwards 0.5s;
                        }
                    `}</style>
                </Helmet>
                
                <div className="bg-white font-sans">
                    <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
                        {paymentSuccess ? (
                            <div className="flex justify-center">
                                {renderSuccessMessage()}
                            </div>
                        ) : (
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
                                        <Button 
                                            className="w-full bg-gray-900 text-white hover:bg-gray-800 disabled:bg-gray-400"
                                            onClick={handlePlaceOrder}
                                            disabled={isProcessing}
                                        >
                                            {isProcessing ? 'PROCESSING...' : 'PLACE ORDER'}
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </main>
                </div>
            </>
        </HelmetProvider>
    );
};

export default Checkout;

