import React, { useState, useRef, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { cva, type VariantProps } from "class-variance-authority";
import { Mail, Shield, Lock, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
// --- Utility Functions ---
// Merges Tailwind CSS classes without style conflicts.
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- UI Components (Reused from your existing design system) ---

// Button Component
const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-lg text-sm font-medium ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-950 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-gray-900 text-gray-50 hover:bg-gray-900/90",
        destructive: "bg-red-500 text-gray-50 hover:bg-red-500/90",
        outline: "border border-gray-200 bg-white hover:bg-gray-100 hover:text-gray-900",
        secondary: "bg-gray-100 text-gray-900 hover:bg-gray-100/80",
        ghost: "hover:bg-gray-100 hover:text-gray-900",
        link: "text-gray-900 underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

// Input Component (Kept for other parts of the form)
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 transition-all",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

// Label Component
const Label = React.forwardRef<React.ElementRef<'label'>, React.ComponentPropsWithoutRef<'label'>>(
  ({ className, ...props }, ref) => (
    <label
      ref={ref}
      className={cn(
        "block text-sm font-medium text-gray-700 leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
        className
      )}
      {...props}
    />
  )
);
Label.displayName = "Label";


// --- Form Validation Schemas ---
const emailSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
});

const otpSchema = z.object({
  otp: z.string().min(6, { message: "Your one-time password must be 6 characters." }),
});

const resetPasswordSchema = z.object({
    password: z.string().min(8, { message: "Password must be at least 8 characters." }),
    confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
});

// --- Type Definitions for Form Data ---
type EmailFormData = z.infer<typeof emailSchema>;
type OtpFormData = z.infer<typeof otpSchema>;
type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;

// --- CSS for icon animation ---
const iconAnimationStyle = `
  @keyframes icon-entry {
    0% { opacity: 0; transform: scale(0.3); }
    50% { opacity: 1; transform: scale(1.1); }
    100% { transform: scale(1); }
  }
  .animate-icon-entry { animation: icon-entry 0.5s ease-out forwards; }
`;

// --- NEW: OTP Input Component ---
interface OtpInputProps {
  length?: number;
  onOtpChange: (otp: string) => void;
}

const OtpInput: React.FC<OtpInputProps> = ({ length = 6, onOtpChange }) => {
    const [otp, setOtp] = useState<string[]>(new Array(length).fill(""));
    const inputRefs = useRef<HTMLInputElement[]>([]);

    useEffect(() => {
        if (inputRefs.current[0]) {
            inputRefs.current[0].focus();
        }
    }, []);

    const handleChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        if (isNaN(Number(value))) return; // Only allow numbers

        const newOtp = [...otp];
        // Allow only one digit per input
        newOtp[index] = value.substring(value.length - 1);
        setOtp(newOtp);
        onOtpChange(newOtp.join(""));

        // Move to the next input if the current one is filled
        if (value && index < length - 1 && inputRefs.current[index + 1]) {
            inputRefs.current[index + 1].focus();
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        // Move focus to the previous input on backspace if the current input is empty
        if (e.key === 'Backspace' && !otp[index] && index > 0 && inputRefs.current[index - 1]) {
            inputRefs.current[index - 1].focus();
        }
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        const pasteData = e.clipboardData.getData('text').slice(0, length).replace(/[^0-9]/g, '');
        if (pasteData.length === length) {
            const newOtp = pasteData.split('');
            setOtp(newOtp);
            onOtpChange(newOtp.join(""));
            if (inputRefs.current[length - 1]) {
                inputRefs.current[length - 1].focus();
            }
        }
    };

    return (
        <div className="flex items-center justify-center gap-2 md:gap-3">
            {otp.map((value, index) => (
                <input
                    key={index}
                    type="text"
                    ref={(el) => (inputRefs.current[index] = el as HTMLInputElement)}
                    value={value}
                    onChange={(e) => handleChange(index, e)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={handlePaste}
                    className="w-12 h-12 md:w-14 md:h-14 text-center text-xl md:text-2xl font-bold text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black transition-all"
                />
            ))}
        </div>
    );
};


// --- Main Forgot Password Page Component (Updated to use OtpInput) ---

const ForgotPasswordPage: React.FC = () => {
  const [step, setStep] = useState<'email' | 'otp' | 'reset' | 'success'>('email');
  const [userEmail, setUserEmail] = useState('');

  const emailForm = useForm<EmailFormData>({ resolver: zodResolver(emailSchema), defaultValues: { email: "" } });
  const otpForm = useForm<OtpFormData>({ resolver: zodResolver(otpSchema), defaultValues: { otp: "" } });
  const resetPasswordForm = useForm<ResetPasswordFormData>({ resolver: zodResolver(resetPasswordSchema), defaultValues: { password: "", confirmPassword: "" } });

  const handleEmailSubmit = (data: EmailFormData) => {
    console.log("Email submitted:", data.email);
    setUserEmail(data.email);
    setStep('otp');
  };

  const handleOtpSubmit = (data: OtpFormData) => {
    console.log("OTP verified:", data.otp);
    setStep('reset');
  };

  const handleResetPasswordSubmit = (data: ResetPasswordFormData) => {
    console.log("New password set:", data.password);
    setStep('success');
  };

  const handleResendOtp = () => {
      console.log("Resending OTP to:", userEmail);
  }
  
const history = useNavigate();

  const handleStartOver = () => {
    emailForm.reset();
    otpForm.reset();
    resetPasswordForm.reset();
    setUserEmail('');
    history('/login');  // Redirect to /login
  }

  return (
    <>
      <style>{iconAnimationStyle}</style>
      <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 px-4 sm:px-6 lg:px-8 font-sans">
        <div className="w-full max-w-md space-y-6">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            
            {/* Step 1: Email Form */}
            {step === 'email' && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 animate-icon-entry">
                    <Mail className="h-6 w-6 text-blue-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mt-4">Forgot Password?</h2>
                  <p className="mt-2 text-sm text-gray-600">No worries, we'll send you reset instructions.</p>
                </div>
                <form onSubmit={emailForm.handleSubmit(handleEmailSubmit)} className="space-y-4">
                  <div className="space-y-1">
                    <Label htmlFor="email">Email address</Label>
                    <Input id="email" placeholder="you@example.com" type="email" {...emailForm.register("email")} />
                    {emailForm.formState.errors.email && <p className="text-xs text-red-600 mt-1">{emailForm.formState.errors.email.message}</p>}
                  </div>
                  <Button type="submit" className="w-full transition-all duration-300 transform hover:scale-105 active:scale-95">
                    Send Instructions
                  </Button>
                </form>
              </div>
            )}

            {/* Step 2: OTP Form */}
            {step === 'otp' && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 animate-icon-entry">
                    <Shield className="h-6 w-6 text-purple-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mt-4">Check your email</h2>
                  <p className="mt-2 text-sm text-gray-600">We sent a 6-digit code to <span className="font-semibold text-gray-800">{userEmail}</span>.</p>
                </div>
                <form onSubmit={otpForm.handleSubmit(handleOtpSubmit)} className="space-y-4">
                  <div className="space-y-2">
                      <Label htmlFor="otp">Enter Your Code</Label>
                      {/* INTEGRATED OTP COMPONENT HERE */}
                      <OtpInput 
                        length={6} 
                        onOtpChange={(otp) => {
                          otpForm.setValue('otp', otp);
                        }} 
                      />
                      {otpForm.formState.errors.otp && <p className="text-xs text-red-600 mt-2 text-center">{otpForm.formState.errors.otp.message}</p>}
                  </div>
                  <Button type="submit" className="w-full transition-all duration-300 transform hover:scale-105 active:scale-95">
                    Verify
                  </Button>
                </form>
                <p className="text-center text-sm text-gray-600">
                  Didn't receive the code?{' '}
                  <button onClick={handleResendOtp} className="font-medium text-black hover:underline focus:outline-none">
                    Click to resend
                  </button>
                </p>
              </div>
            )}

            {/* Step 3: Reset Password Form */}
            {step === 'reset' && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 animate-icon-entry">
                    <Lock className="h-6 w-6 text-orange-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mt-4">Set New Password</h2>
                  <p className="mt-2 text-sm text-gray-600">Create a new, strong password.</p>
                </div>
                <form onSubmit={resetPasswordForm.handleSubmit(handleResetPasswordSubmit)} className="space-y-4">
                  <div className="space-y-1">
                    <Label htmlFor="password">New Password</Label>
                    <Input id="password" placeholder="Enter new password" type="password" {...resetPasswordForm.register("password")} />
                    {resetPasswordForm.formState.errors.password && <p className="text-xs text-red-600 mt-1">{resetPasswordForm.formState.errors.password.message}</p>}
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="confirmPassword">Confirm New Password</Label>
                    <Input id="confirmPassword" placeholder="Confirm your new password" type="password" {...resetPasswordForm.register("confirmPassword")} />
                    {resetPasswordForm.formState.errors.confirmPassword && <p className="text-xs text-red-600 mt-1">{resetPasswordForm.formState.errors.confirmPassword.message}</p>}
                  </div>
                  <Button type="submit" className="w-full transition-all duration-300 transform hover:scale-105 active:scale-95">
                    Update Password
                  </Button>
                </form>
              </div>
            )}

            {/* Step 4: Success Message */}
            {step === 'success' && (
              <div className="space-y-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100 animate-icon-entry">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Password Reset!</h2>
                <p className="mt-2 text-sm text-gray-600">Your password has been successfully updated.</p>
                <Button onClick={handleStartOver} className="w-full transition-all duration-300 transform hover:scale-105 active:scale-95">
                  Return to Login
                </Button>
              </div>
            )}

          </div>
          
          {step !== 'success' && (
            <p className="text-center text-sm text-gray-600">
              <Link to="/login" className="font-medium text-black hover:underline">
                &larr; Back to Login
              </Link>
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default ForgotPasswordPage;
