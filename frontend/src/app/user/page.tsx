"use client";

import { AccountBox } from "@/src/features/user/components/AccountBox";
import useUser from "../../features/user/useUser";
import { Header } from "@/src/features/user/components/Header";
import { LogoutBox } from "@/src/features/user/components/LogoutBox";
import { DangerBox } from "@/src/features/user/components/DangerBox";
import { StatusPopup } from "@/src/features/user/components/StatusPopup";

export default function User() {
  const {
    handleDelete,
    handlePatch,
    username,
    email,
    createdAt,
    updatedAt,
    handleLogout,
    goToDevices,
    statusMessage,
  } = useUser();

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
      <div className="mx-auto w-full max-w-5xl">
        <Header goToDevices={goToDevices} />
        <AccountBox
          username={username}
          email={email}
          createdAt={createdAt}
          updatedAt={updatedAt}
          handlePatch={handlePatch}
        />
        <LogoutBox handleLogout={handleLogout} />
        <DangerBox handleDelete={handleDelete} />
        {statusMessage === "" ? (
          <></>
        ) : (
          <StatusPopup statusMessage={statusMessage} />
        )}
      </div>
    </div>
  );
}
