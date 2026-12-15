import {
  Envelope,
  PersonFill,
  LockFill,
  Eye,
  EyeSlash,
  At,
} from "@gravity-ui/icons";
import {
  InputGroup,
  Label,
  TextField,
  ListBox,
  Select,
  Button,
  Spinner,
  FieldError,
} from "@heroui/react";
import { AuthContext } from "../../context/AuthContext.tsx";

import { useState, useContext } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod/src/index.js";
import {
  signUpSchema,
  type SignUpFormData,
} from "../../schemas/auth.schemas.ts";
import { signUp } from "../../services/auth.services.ts";
import { isAxiosError } from "axios";
import { Bounce, toast } from "react-toastify";
import {  Link } from "react-router-dom";
function SignUp() {
  const [isLoading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    watch,
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    mode: "all",
    defaultValues: {
      name: "",
      username: "",
      email: "",
      dateOfBirth: "",
      gender: "",
      password: "",
      rePassword: "",
    },
  });
  const passwordValue = watch("password");
  const rePasswordValue = watch("rePassword");
  const [showPassword, setShowPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);
  const { setToken } = useContext(AuthContext);

  const handlePress = async (data: SignUpFormData) => {
    try {
      setLoading(true);
      const response = await signUp(data);
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      setToken(response.data.token);
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(error.response?.data.message, {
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
      <div className="flex flex-col justify-center  px-8">
        <h2 className="text-2xl font-google-bold text-brand-900">
          Create your Route account
        </h2>
        <p className="text-gray-600 text-sm font-google-regular ">
          Start sharing your journey with millions around the world.
        </p>
        <form className="mt-8 space-y-4" onSubmit={handleSubmit(handlePress)}>
          <TextField className="w-full " isInvalid={Boolean(errors?.name)}>
            <Label>Name</Label>
            <InputGroup className="rounded-lg border border-gray-300 focus:border-brand-500 focus:ring focus:ring-brand-200 focus:ring-opacity-50">
              <InputGroup.Prefix>
                <PersonFill className="size-4 text-muted" />
              </InputGroup.Prefix>
              <InputGroup.Input
                {...register("name")}
                className="w-full "
                placeholder="John Doe"
              />
            </InputGroup>
            <FieldError className="text-red-500 text-sm mt-1">
              {errors?.name?.message}
            </FieldError>
          </TextField>
          <TextField className="w-full " isInvalid={Boolean(errors?.username)}>
            <Label>Username</Label>
            <InputGroup className="rounded-lg border border-gray-300 focus:border-brand-500 focus:ring focus:ring-brand-200 focus:ring-opacity-50">
              <InputGroup.Prefix>
                <At className="size-4 text-muted" />
              </InputGroup.Prefix>
              <InputGroup.Input
                {...register("username")}
                className="w-full "
                placeholder="john_doe"
              />
            </InputGroup>
            <FieldError className="text-red-500 text-sm mt-1">
              {errors?.username?.message}
            </FieldError>
          </TextField>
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
          <TextField
            className="w-full "
            isInvalid={Boolean(errors?.dateOfBirth)}
          >
            <Label>Date of Birth</Label>
            <InputGroup className="rounded-lg border border-gray-300 focus:border-brand-500 focus:ring focus:ring-brand-200 focus:ring-opacity-50">
              <InputGroup.Input
                className="w-full "
                placeholder="MM/DD/YYYY"
                type="date"
                {...register("dateOfBirth")}
              />
            </InputGroup>
            <FieldError className="text-red-500 text-sm mt-1">
              {errors?.dateOfBirth?.message}
            </FieldError>
          </TextField>

          <Controller
            control={control}
            name="gender"
            render={({ field, fieldState }) => {
              return (
                <>
                  <Select
                    className="w-full"
                    placeholder="Select one"
                    {...field}
                    isInvalid={Boolean(fieldState.error)}
                  >
                    <Label>Gender</Label>

                    <Select.Trigger className="rounded-lg border border-gray-300 shadow-none">
                      <Select.Value />
                      <Select.Indicator />
                    </Select.Trigger>

                    <Select.Popover>
                      <ListBox>
                        <ListBox.Item id="male" textValue="Male">
                          Male
                          <ListBox.ItemIndicator />
                        </ListBox.Item>

                        <ListBox.Item id="female" textValue="Female">
                          Female
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                      </ListBox>
                    </Select.Popover>
                  </Select>
                  <FieldError className="text-red-500 text-sm mt-1">
                    {errors?.gender?.message}
                  </FieldError>
                </>
              );
            }}
          />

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
                {passwordValue && showPassword && (
                  <EyeSlash
                    className="size-4 text-muted cursor-pointer"
                    onClick={() => setShowPassword(false)}
                  />
                )}
                {passwordValue && !showPassword && (
                  <Eye
                    className="size-4 text-muted cursor-pointer"
                    onClick={() => setShowPassword(true)}
                  />
                )}
              </InputGroup.Suffix>
            </InputGroup>

            <FieldError className="text-red-500 text-sm mt-1">
              {errors?.password?.message}
            </FieldError>
          </TextField>

          <TextField
            className="w-full "
            isInvalid={Boolean(errors?.rePassword)}
          >
            <Label>Confirm Password</Label>
            <InputGroup className="rounded-lg border border-gray-300 focus:border-brand-500 focus:ring focus:ring-brand-200 focus:ring-opacity-50">
              <InputGroup.Prefix>
                <LockFill className="size-4 text-muted" />
              </InputGroup.Prefix>
              <InputGroup.Input
                {...register("rePassword")}
                className="w-full "
                type={showRePassword ? "text" : "password"}
              />
              <InputGroup.Suffix>
                {rePasswordValue && showRePassword && (
                  <EyeSlash
                    className="size-4 text-muted cursor-pointer"
                    onClick={() => setShowRePassword(false)}
                  />
                )}
                {rePasswordValue && !showRePassword && (
                  <Eye
                    className="size-4 text-muted cursor-pointer"
                    onClick={() => setShowRePassword(true)}
                  />
                )}
              </InputGroup.Suffix>
            </InputGroup>
            <FieldError className="text-red-500 text-sm mt-1">
              {errors?.rePassword?.message}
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
                Sign UP
              </>
            )}
          </Button>
          <div className="text-gray-600 text-sm font-google-regular">
            Have an account?{" "}
            <Link className="text-brand font-google-bold" to="/auth/login">
              Login
            </Link>
          </div>
        </form>
      </div>
    </>
  );
}
export default SignUp;
