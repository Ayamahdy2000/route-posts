
import { Button } from "@heroui/react";
import { NavLink } from "react-router-dom";
import { ArrowLeft, House } from "@gravity-ui/icons";
import { Link } from "react-router-dom";

 function NotFound() {
  return (
    
      <div className="w-full max-w-xl mx-auto mt-6 bg-white rounded-3xl shadow-sm border border-slate-100 p-8 sm:p-12 text-center">

        <div className="relative w-fit mx-auto mb-8">
          <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-brand-50 flex items-center justify-center">
            <span className="text-4xl sm:text-7xl font-extrabold text-brand-900">
              404
            </span>
          </div>

          <div className="absolute -top-2 -right-3 w-12 h-12 bg-brand-900 rounded-2xl flex items-center justify-center rotate-12 shadow-lg shadow-brand-200">
            <House className="text-white" size={24} />
          </div>

          <div className="absolute -bottom-1 -left-3 w-8 h-8 rounded-full bg-amber-300" />
        </div>

       
        <span className="inline-block bg-brand-50 text-brand-900 text-xs font-semibold px-4 py-2 rounded-full mb-4">
          PAGE NOT FOUND
        </span>

        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-3">
          Oops! Lost your way?
        </h1>

        <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-sm mx-auto mb-8">
          The page you're looking for doesn't exist or may have been moved.
          Don't worry, let's get you back on track!
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <NavLink
            as={Link}
            to="/feeds"
            className="w-full flex gap-1 items-center justify-center sm:w-auto bg-brand-900 hover:bg-brand-800 text-white font-semibold rounded-xl px-6 h-12"
          >
            <House size={18} />
            Back to Home
          </NavLink>

        </div>
        <div className="mt-10 pt-6 border-t border-slate-100">
          <p className="text-xs text-slate-400">
            Lost in the feed? <span className="text-brand-900 font-semibold">Route Posts</span> has your back.
          </p>
        </div>

      </div>
   
  );
}
export default NotFound;