import { LockFill, Eye, EyeSlash } from "@gravity-ui/icons";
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
  changePasswordSchema,
  type ChangePasswordFormData,
} from "../../schemas/auth.schemas.ts";
import { isAxiosError } from "axios";
import { Bounce, ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { changePassword } from "../../services/auth.services.ts";
function ChangePassword() {
  const [isLoading, setLoading] = useState(false);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<ChangePasswordFormData>({
    resolver: zodResolver(changePasswordSchema),
    mode: "all",
    defaultValues: {
      password: "",
      newPassword: "",
    },
  });
  const passwordValue = watch("password");
  const newPasswordValue = watch("newPassword");
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const handlePress = async (data: ChangePasswordFormData) => {
    try {
      setLoading(true);
      const response = await changePassword(data);
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      toast.success("Password Changed", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        theme: "light",
        transition: Bounce,
      });
      setTimeout(() => {
        navigate("/auth/login");
      }, 5000);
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
      <ToastContainer />
      <div className="max-w-7xl mx-auto mt-12">
        <div className="bg-white  rounded-lg w-max mx-auto  h-max p-4 md:p-8 shadow-lg  ">
          <h3 className="text-xl font-google-bold text-brand-900 ">
            Change Password
          </h3>
          <p className=" text-slate-600 text-sm font-google-regular mt-1 pb-4 border-b border-gray-200">
            Keep your Route account protected with a strong, unique password.
          </p>
          <form
            className="mt-8  space-y-4"
            onSubmit={handleSubmit(handlePress)}
          >
            <TextField className="w-lg " isInvalid={Boolean(errors?.password)}>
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
              className="w-lg "
              isInvalid={Boolean(errors?.newPassword)}
            >
              <Label>New Password</Label>
              <InputGroup className="rounded-lg border border-gray-300 focus:border-brand-500 focus:ring focus:ring-brand-200 focus:ring-opacity-50">
                <InputGroup.Prefix>
                  <LockFill className="size-4 text-muted" />
                </InputGroup.Prefix>
                <InputGroup.Input
                  {...register("newPassword")}
                  className="w-full "
                  type={showNewPassword ? "text" : "password"}
                />
                <InputGroup.Suffix>
                  {newPasswordValue && showNewPassword && (
                    <EyeSlash
                      className="size-4 text-muted cursor-pointer"
                      onClick={() => setShowNewPassword(false)}
                    />
                  )}
                  {newPasswordValue && !showNewPassword && (
                    <Eye
                      className="size-4 text-muted cursor-pointer"
                      onClick={() => setShowNewPassword(true)}
                    />
                  )}
                </InputGroup.Suffix>
              </InputGroup>
              <FieldError className="text-red-500 text-sm mt-1">
                {errors?.newPassword?.message}
              </FieldError>
            </TextField>

            <Button
              isPending={isLoading}
              type="submit"
              className="w-lg bg-brand text-white hover:bg-brand-800 focus:ring focus:ring-brand-200 focus:ring-opacity-50 rounded-lg py-2 px-4 "
            >
              {({ isPending }) => (
                <>
                  {isPending ? <Spinner color="current" size="sm" /> : null}
                  Change Password
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </>
  );
}

export default ChangePassword;
