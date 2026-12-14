import {
  Envelope,
  LockFill,
  Eye,
  EyeSlash,
} from "@gravity-ui/icons";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext.tsx";
import {
  InputGroup,
  Label,
  TextField,
  Button,
  Spinner,
  FieldError,
} from "@heroui/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod/src/index.js";
import {
  loginSchema,
  type LoginFormData,
} from "../../schemas/auth.schemas.ts";
import { login } from "../../services/auth.services.ts";
import { isAxiosError } from "axios";
import { Bounce,  toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
function Login() {
  const [isLoading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setToken } = useContext(AuthContext);
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "all",
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const passwordValue = watch("password");
  const [showPassword, setShowPassword] = useState(false);
  const handlePress = async (data: LoginFormData) => {
    try {
      setLoading(true);
      const response = await login(data);
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      setToken(response.data.token);
      
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error("Email or password is incorrect", {
          position: "top-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
          transition: Bounce,
        });
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <div className="flex flex-col h-full justify-center  px-8">
        <h2 className="text-2xl font-google-bold text-brand-900">
          Sign in to your Route account
        </h2>
        <p className="text-gray-600 text-sm font-google-regular ">
          Access your personalized experience and connect with our community.
        </p>
        <form className="mt-8 space-y-4" onSubmit={handleSubmit(handlePress)}>
          
          <TextField className="w-full " isInvalid={Boolean(errors?.email)}>
            <Label>Email address</Label>
            <InputGroup className="rounded-lg border border-gray-300 focus:border-brand-500 focus:ring focus:ring-brand-200 focus:ring-opacity-50">
              <InputGroup.Prefix>
                <Envelope className="size-4 text-muted" />
              </InputGroup.Prefix>
              <InputGroup.Input
                className="w-full "
                placeholder="name@email.com"
                type="email"
                {...register("email")}
              />
            </InputGroup>
            <FieldError className="text-red-500 text-sm mt-1">
              {errors?.email?.message}
            </FieldError>
          </TextField>

          <TextField className="w-full " isInvalid={Boolean(errors?.password)}>
            <Label>Password</Label>
            <InputGroup className="rounded-lg border border-gray-300 focus:border-brand-500 focus:ring focus:ring-brand-200 focus:ring-opacity-50">
              <InputGroup.Prefix>
                <LockFill className="size-4 text-muted" />
              </InputGroup.Prefix>
              <InputGroup.Input
                {...register("password")}
                className="w-full "
                type={showPassword ? "text" : "password"}
              />
              <InputGroup.Suffix>
                {passwordValue && showPassword && <EyeSlash className="size-4 text-muted cursor-pointer" onClick={() => setShowPassword(false)} />}
                {passwordValue && !showPassword && <Eye className="size-4 text-muted cursor-pointer" onClick={() => setShowPassword(true)} />}
              </InputGroup.Suffix>
            </InputGroup>

            <FieldError className="text-red-500 text-sm mt-1">
              {errors?.password?.message}
            </FieldError>
          </TextField>

          <Button
            isDisabled={isLoading}
            type="submit"
            className="w-full bg-brand text-white hover:bg-brand-800 focus:ring focus:ring-brand-200 focus:ring-opacity-50 rounded-lg py-2 px-4 "
          >
            {({ isDisabled }) => (
              <>
                {isDisabled ? <Spinner color="current" size="sm" /> : null}
                Login
              </>
            )}
          </Button>
          <div  className="text-gray-600 text-sm font-google-regular"> 
             Don't have an account? <Link className="text-brand font-google-bold" to="/auth/signup">Sign Up</Link>
          </div>
        </form>
      </div>
    </>
  );
}
export default Login;
