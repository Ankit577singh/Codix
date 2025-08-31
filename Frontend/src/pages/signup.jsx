import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { 
  Mail, Lock, User, AlertCircle, Github, Eye, EyeOff, ArrowRight, Sparkles, UserPlus
} from "lucide-react";
import { useSelector, useDispatch } from 'react-redux';  
import { registerUser } from "../authSlice";
import { useNavigate } from "react-router";
import { motion } from "framer-motion";

// Import reliable icons from react-icons
import { 
  SiJavascript, SiTypescript, SiPython, 
  SiHtml5, SiCss3, SiReact, SiNodedotjs, 
  SiGit, SiGithub, SiTailwindcss, SiMongodb
} from "react-icons/si";
import { FaJava, FaDatabase } from "react-icons/fa";

// Enhanced Bubble component with glow effect (same as login)
const Bubble = ({ icon: Icon, size, duration, delay, left, top, color }) => {
  return (
    <motion.div
      className="absolute flex items-center justify-center rounded-full backdrop-blur-md border border-white/20"
      style={{
        width: size,
        height: size,
        left: left,
        top: top,
        background: `linear-gradient(135deg, ${color}20, ${color}10)`,
        boxShadow: `0 0 ${size/2}px ${color}40, inset 0 0 ${size/4}px ${color}20`,
      }}
      animate={{
        y: [0, -60, 0],
        x: [0, Math.random() * 40 - 20, 0],
        rotate: [0, 360],
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        repeatType: "reverse",
        delay: delay,
        ease: "easeInOut",
      }}
    >
      <Icon className="text-white drop-shadow-lg" size={size * 0.5} color={color} />
    </motion.div>
  );
};

// Floating particles background (same as login)
const FloatingParticles = () => {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 10 + 10,
    delay: Math.random() * 5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute bg-white/10 rounded-full"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

function Signup() {
  // ✅ Validation schema
  const validation = z
    .object({
      firstName: z
        .string()
        .min(2, "Name should be at least 2 characters")
        .max(50, "Name should not exceed 50 characters"),

      emailId: z
        .string()
        .email("Please enter a valid email address")
        .min(1, "Email is required"),

      Password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .regex(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
          "Password must contain at least one uppercase, one lowercase, one special character, and one number"
        ),

      confirmPassword: z.string().min(1, "Please confirm your password"),
    })
    .refine((data) => data.Password === data.confirmPassword, {
      message: "Passwords do not match",
      path: ["confirmPassword"],
    });

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({ resolver: zodResolver(validation) });

  const Password = watch("Password");

  // check authentication
  const dispatch = useDispatch();
  const { isAuthenticated, loading, user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // if user is authenticated then navigate home page
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate])

  // ✅ Simple submit (no states)
  const onSubmit = (data) => {
    console.log("Signup data:", data);
    dispatch(registerUser(data));
  };

  // ✅ Password strength checker
  const getPasswordStrength = (Password) => {
    if (!Password) return { strength: 0, text: "", color: "" };

    let strength = 0;
    if (Password.length >= 8) strength += 1;
    if (/[a-z]/.test(Password)) strength += 1;
    if (/[A-Z]/.test(Password)) strength += 1;
    if (/\d/.test(Password)) strength += 1;
    if (/[^a-zA-Z0-9]/.test(Password)) strength += 1;

    const levels = [
      { text: "Very Weak", color: "bg-red-500" },
      { text: "Weak", color: "bg-red-400" },
      { text: "Fair", color: "bg-yellow-500" },
      { text: "Good", color: "bg-blue-500" },
      { text: "Strong", color: "bg-green-500" },
    ];

    return { strength, ...levels[Math.min(strength, 4)] };
  };

  const passwordStrength = getPasswordStrength(Password);

  // Enhanced coding icons with more variety and better colors (same as login)
  const codingIcons = [
    { icon: SiJavascript, size: 70, duration: 20, delay: 0, left: '8%', top: '15%', color: '#F7DF1E' },
    { icon: SiReact, size: 65, duration: 18, delay: 1, left: '85%', top: '25%', color: '#61DAFB' },
    { icon: SiPython, size: 60, duration: 22, delay: 2, left: '15%', top: '60%', color: '#3776AB' },
    { icon: SiHtml5, size: 55, duration: 16, delay: 3, left: '80%', top: '70%', color: '#E34F26' },
    { icon: SiCss3, size: 75, duration: 24, delay: 1.5, left: '25%', top: '35%', color: '#1572B6' },
    { icon: SiNodedotjs, size: 50, duration: 19, delay: 4, left: '70%', top: '50%', color: '#339933' },
    { icon: SiTypescript, size: 65, duration: 17, delay: 2.5, left: '40%', top: '80%', color: '#007ACC' },
    { icon: SiTailwindcss, size: 55, duration: 21, delay: 3.5, left: '90%', top: '10%', color: '#06B6D4' },
    { icon: SiMongodb, size: 60, duration: 15, delay: 4.5, left: '10%', top: '40%', color: '#47A248' },
    { icon: FaJava, size: 45, duration: 23, delay: 5, left: '60%', top: '15%', color: '#007396' },
    { icon: SiGit, size: 50, duration: 18, delay: 1.8, left: '35%', top: '10%', color: '#F05032' },
    { icon: FaDatabase, size: 40, duration: 20, delay: 3.2, left: '75%', top: '85%', color: '#336791' },
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row overflow-hidden">
      {/* Left Side - Enhanced Branding (similar to login but with signup messaging) */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-center items-center p-12 relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900">
        {/* Floating particles background */}
        <FloatingParticles />
        
        {/* Animated mesh gradient background */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-blue-500/20 animate-pulse"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-radial from-purple-400/30 to-transparent rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-radial from-pink-400/30 to-transparent rounded-full blur-3xl animate-pulse"></div>
        </div>

        {/* Enhanced animated coding icon bubbles */}
        {codingIcons.map((bubble, index) => (
          <Bubble
            key={index}
            icon={bubble.icon}
            size={bubble.size}
            duration={bubble.duration}
            delay={bubble.delay}
            left={bubble.left}
            top={bubble.top}
            color={bubble.color}
          />
        ))}

        <div className="relative z-10 text-center">
          <motion.div 
            className="mb-8"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
          >
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-white/20 to-white/10 rounded-3xl mb-6 backdrop-blur-md border border-white/20 shadow-2xl">
              <motion.div 
                className="text-5xl"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                🎯
              </motion.div>
            </div>
            
            <motion.h1 
              className="text-6xl font-black mb-6 bg-gradient-to-r from-white via-purple-100 to-pink-200 bg-clip-text text-transparent leading-tight"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Join the
              <br />
              <span className="bg-gradient-to-r from-purple-300 via-pink-300 to-cyan-300 bg-clip-text text-transparent">
                Codix Family
              </span>
            </motion.h1>
            
            <motion.div
              className="flex items-center justify-center gap-2 mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <Sparkles className="text-yellow-300 animate-pulse" size={20} />
              <p className="text-xl text-purple-100 font-medium">
                Your Coding Adventure Starts Here
              </p>
              <Sparkles className="text-yellow-300 animate-pulse" size={20} />
            </motion.div>
            
            <motion.p 
              className="text-lg text-purple-200/80 leading-relaxed max-w-lg mx-auto"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Transform your coding skills with personalized challenges, expert guidance, and a community of passionate developers.
            </motion.p>
          </motion.div>

          {/* Stats or features */}
          <motion.div 
            className="grid grid-cols-3 gap-6 mt-12"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">Free</div>
              <div className="text-sm text-purple-200">Forever</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">24/7</div>
              <div className="text-sm text-purple-200">Support</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">∞</div>
              <div className="text-sm text-purple-200">Possibilities</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Side - Enhanced Signup Form */}
      <div className="flex-1 flex justify-center items-center p-6 bg-gradient-to-br from-gray-50 to-white relative">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-[0.02]">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <motion.div 
          className="w-full max-w-md relative"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.1 }}
        >
          {/* Glassmorphism card */}
          <div className="bg-white/70 backdrop-blur-xl shadow-2xl rounded-3xl p-8 border border-white/20 relative overflow-hidden">
            {/* Card glow effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-3xl"></div>
            
            {/* Header */}
            <div className="text-center mb-8 relative z-10">
              <motion.div
                className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl mb-4 shadow-lg"
                initial={{ rotate: -45, scale: 0 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <UserPlus className="text-white" size={24} />
              </motion.div>
              
              <motion.h2 
                className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-purple-800 to-pink-800 bg-clip-text text-transparent mb-2"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                Create Account
              </motion.h2>
              <motion.p 
                className="text-gray-600 font-medium"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                Start your coding journey today
              </motion.p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 relative z-10">
              {/* Enhanced First Name Input */}
              <motion.div 
                className="space-y-2"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  First Name
                </label>
                <div className="relative group">
                  <User className="absolute left-4 top-4 w-5 h-5 text-gray-400 group-focus-within:text-purple-500 transition-colors duration-200" />
                  <input
                    {...register("firstName")}
                    placeholder="Enter your first name"
                    className={`w-full pl-12 pr-4 py-4 border-2 rounded-2xl bg-white/50 backdrop-blur-sm text-gray-900 placeholder-gray-500 transition-all duration-300 group-hover:bg-white/70 ${
                      errors.firstName
                        ? "border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-100"
                        : "border-gray-200 focus:border-purple-500 focus:shadow-lg focus:ring-4 focus:ring-purple-100 hover:border-gray-300"
                    }`}
                  />
                </div>
                {errors.firstName && (
                  <motion.p 
                    className="text-red-500 text-sm flex items-center gap-2"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <AlertCircle className="w-4 h-4" />
                    {errors.firstName.message}
                  </motion.p>
                )}
              </motion.div>

              {/* Enhanced Email Input */}
              <motion.div 
                className="space-y-2"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-4 w-5 h-5 text-gray-400 group-focus-within:text-purple-500 transition-colors duration-200" />
                  <input
                    {...register("emailId")}
                    type="email"
                    placeholder="Enter your email"
                    className={`w-full pl-12 pr-4 py-4 border-2 rounded-2xl bg-white/50 backdrop-blur-sm text-gray-900 placeholder-gray-500 transition-all duration-300 group-hover:bg-white/70 ${
                      errors.emailId
                        ? "border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-100"
                        : "border-gray-200 focus:border-purple-500 focus:shadow-lg focus:ring-4 focus:ring-purple-100 hover:border-gray-300"
                    }`}
                  />
                </div>
                {errors.emailId && (
                  <motion.p 
                    className="text-red-500 text-sm flex items-center gap-2"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <AlertCircle className="w-4 h-4" />
                    {errors.emailId.message}
                  </motion.p>
                )}
              </motion.div>

              {/* Enhanced Password Input */}
              <motion.div 
                className="space-y-2"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-4 w-5 h-5 text-gray-400 group-focus-within:text-purple-500 transition-colors duration-200" />
                  <input
                    {...register("Password")}
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className={`w-full pl-12 pr-12 py-4 border-2 rounded-2xl bg-white/50 backdrop-blur-sm text-gray-900 placeholder-gray-500 transition-all duration-300 group-hover:bg-white/70 ${
                      errors.Password
                        ? "border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-100"
                        : "border-gray-200 focus:border-purple-500 focus:shadow-lg focus:ring-4 focus:ring-purple-100 hover:border-gray-300"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-4 text-gray-500 hover:text-purple-500 transition-colors duration-200"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>

                {/* Password Strength Indicator */}
                {Password && (
                  <motion.div 
                    className="flex items-center gap-2 mt-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                      <motion.div
                        className={`h-2 rounded-full transition-all duration-500 ${passwordStrength.color}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${(passwordStrength.strength / 5) * 100}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                    <span className="text-xs text-gray-600 font-medium min-w-0">
                      {passwordStrength.text}
                    </span>
                  </motion.div>
                )}

                {errors.Password && (
                  <motion.p 
                    className="text-red-500 text-sm flex items-center gap-2"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <AlertCircle className="w-4 h-4" />
                    {errors.Password.message}
                  </motion.p>
                )}
              </motion.div>

              {/* Enhanced Confirm Password Input */}
              <motion.div 
                className="space-y-2"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Confirm Password
                </label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-4 w-5 h-5 text-gray-400 group-focus-within:text-purple-500 transition-colors duration-200" />
                  <input
                    {...register("confirmPassword")}
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Re-enter your password"
                    className={`w-full pl-12 pr-12 py-4 border-2 rounded-2xl bg-white/50 backdrop-blur-sm text-gray-900 placeholder-gray-500 transition-all duration-300 group-hover:bg-white/70 ${
                      errors.confirmPassword
                        ? "border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-100"
                        : "border-gray-200 focus:border-purple-500 focus:shadow-lg focus:ring-4 focus:ring-purple-100 hover:border-gray-300"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-4 text-gray-500 hover:text-purple-500 transition-colors duration-200"
                  >
                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <motion.p 
                    className="text-red-500 text-sm flex items-center gap-2"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <AlertCircle className="w-4 h-4" />
                    {errors.confirmPassword.message}
                  </motion.p>
                )}
              </motion.div>

              {/* Enhanced Submit Button */}
              <motion.button
                type="submit"
                disabled={loading}
                className="w-full relative overflow-hidden py-4 px-6 rounded-2xl font-bold text-white shadow-xl transition-all duration-300 bg-gradient-to-r from-purple-600 via-purple-700 to-pink-600 hover:shadow-2xl group disabled:opacity-70 disabled:cursor-not-allowed"
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.9 }}
              >
                {/* Button shine effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  initial={{ x: "-100%" }}
                  animate={isHovered ? { x: "100%" } : { x: "-100%" }}
                  transition={{ duration: 0.8 }}
                />
                
                <div className="relative flex items-center justify-center gap-2">
                  {loading ? (
                    <>
                      <motion.div
                        className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      />
                      Creating Account...
                    </>
                  ) : (
                    <>
                      Create Free Account
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                    </>
                  )}
                </div>
              </motion.button>
            </form>

            {/* Enhanced Social Login */}
            <div className="mt-8 relative z-10">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white/70 text-gray-500 font-medium backdrop-blur-sm rounded-full">
                    or continue with
                  </span>
                </div>
              </div>

              <motion.div 
                className="grid grid-cols-2 gap-4 mt-6"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.0 }}
              >
                <motion.button 
                  className="flex items-center justify-center gap-3 py-4 px-4 border-2 border-gray-200 rounded-2xl hover:bg-white/80 transition-all duration-300 text-gray-700 font-semibold backdrop-blur-sm hover:border-gray-300 hover:shadow-lg group"
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Google
                </motion.button>
                
                <motion.button 
                  className="flex items-center justify-center gap-3 py-4 px-4 border-2 border-gray-200 rounded-2xl hover:bg-white/80 transition-all duration-300 text-gray-700 font-semibold backdrop-blur-sm hover:border-gray-300 hover:shadow-lg group"
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <SiGithub className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                  GitHub
                </motion.button>
              </motion.div>
              
              {/* Enhanced login link */}
              <motion.div 
                className="mt-8 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.1 }}
              >
                <p className="text-gray-600">
                  Already have an account?{" "}
                  <motion.span
                    onClick={() => navigate("/login")}
                    className="text-purple-600 font-bold hover:text-purple-800 cursor-pointer relative group"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Sign In
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-purple-600 group-hover:w-full transition-all duration-300"></span>
                  </motion.span>
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Signup;