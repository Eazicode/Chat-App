"use client";
import { useRouter } from "next/navigation";
import { Formik, Field, Form } from "formik";
import * as Yup from "yup";
import { useEffect } from "react";

type LoginFormValues = {
  username: string;
  password: string;
};

const ValidateEmailScheme = Yup.object().shape({
  username: Yup.string()
    .matches(/^[a-zA-Z]+$/)
    .required("Required"),
  password: Yup.string()
    .matches(/^[a-zA-Z]+$/)
    .required("Required"),
});

const Login = () => {
  const router = useRouter();

  useEffect(() => {
    const storedEmail = sessionStorage.getItem("username");
    if (storedEmail) {
      router.push("/dashboard");
    }
  }, [router]);

  const onSubmit = (values: LoginFormValues) => {
    console.log(values);
    sessionStorage.setItem("username", values.username);
    router.push("/dashboard");
  };

  return (
    <>
      <div className="flex justify-center items-center">
        <div className="w-[480px] h-[452px] bg-[white] rounded-[12px] mt-[100px]">
          <h1 className="text-[28px] text-center mt-[80px] mb-[32px] font-bold">
            Log in to your account
          </h1>

          <Formik
            initialValues={{
              username: "",
              password: "",
            }}
            validationSchema={ValidateEmailScheme}
            onSubmit={onSubmit}
            validateOnMount={true}
          >
            {({ isValid }) => (
              <Form>
                <p className="text-[14px] ms-[40px] mb-[6px] font-medium">
                  Username
                </p>

                <Field
                  className="border border-[#B0C0C9] w-[400px] h-[50px] rounded-[10px] ps-[15px] ms-[40px] mb-[20px] outline-1 focus:outline-[#800000] focus:border-0 text-[16px]"
                  placeholder="Enter Email"
                  name="username"
                  type="text"
                />

                <p className="text-[14px] ms-[40px] mb-[6px] font-medium">
                  Password
                </p>

                <Field
                  className="border border-[#B0C0C9] w-[400px] h-[50px] rounded-[10px] ps-[15px] ms-[40px] mb-[30px] outline-1 focus:outline-[#800000] focus:border-0 text-[16px]"
                  placeholder="Enter Password"
                  name="password"
                  type="password"
                />
                <div className="flex justify-center">
                  <button
                    disabled={!isValid}
                    className={`${
                      isValid ? "bg-[#800000]" : "bg-[#FFBBBB]"
                    } text-white text-[18px] rounded-[10px] w-[400px] h-[56px] cursor-pointer`}
                    type="submit"
                  >
                    Login
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </>
  );
};

export default Login;
