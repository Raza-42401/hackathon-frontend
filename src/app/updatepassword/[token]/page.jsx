"use client";
import UpdatePasswordComponent from "../../../components/user/UpdatePasswordClient";

export default function Page({ params }) {
    const { token } = params;
  return <UpdatePasswordComponent token={token} />;
}
