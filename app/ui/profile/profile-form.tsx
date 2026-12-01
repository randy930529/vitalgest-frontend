"use client";

import { startTransition, useActionState, useState } from "react";
import { useRouter } from "next/navigation";
import { updateProfile } from "@/app/lib/actions/user";
import { UserState } from "@/app/lib/config/stateConfigs";
import {
  ImageUploaderValue,
  ProfileFormData,
  UserType,
} from "@/app/lib/definitions";
import { useFormNotifications } from "@/app/lib/hooks/useFormNotifications";
import { ProfileEditView } from "@/app/ui/components/profile/ProfileEditView";
import ChangePassword from "@/app/ui/profile/change-password";

type UserProfileExtra = UserType & {
  avatarUrl?: string;
};

export default function ProfileForm({ user }: { user: UserType }) {
  const router = useRouter();
  const profileUser = user as UserProfileExtra;
  const cancelPath =
    profileUser.role === "admin" || profileUser.role === "general_admin"
      ? "/dashboard"
      : "/";

  const [formValue, setFormValue] = useState<ProfileFormData>({
    name: profileUser.name || "",
    lastname: profileUser.lastname || "",
    position: profileUser.position || "",
    role: profileUser.role || "",
    status: profileUser.status,
    email: profileUser.email || "",
    delegation: profileUser.delegation.name || "",
    signature: profileUser.signature || "",
  });

  const initialState: UserState = { errors: {}, message: null };
  const updateUserWithId = updateProfile.bind(null, profileUser?.id || "");
  const [state, formAction, isLoading] = useActionState(
    updateUserWithId,
    initialState,
  );

  useFormNotifications({ state });

  function updateField<K extends keyof ProfileFormData>(
    field: K,
    nextValue: ProfileFormData[K],
  ) {
    setFormValue((prev) => ({ ...prev, [field]: nextValue }));
  }

  function appendImageValueToFormData(
    data: FormData,
    key: "avatarFile" | "signatureFile",
    value: ImageUploaderValue,
  ) {
    if (value instanceof File) {
      data.append(key, value);
    }
  }

  function handleSubmit() {
    const data = new FormData();

    data.append("name", formValue.name.trim());
    data.append("lastname", formValue.lastname.trim());

    appendImageValueToFormData(data, "signatureFile", formValue.signature);

    startTransition(() => {
      formAction(data);
    });
  }

  return (
    <ProfileEditView
      value={formValue}
      state={state}
      onFieldChange={updateField}
      onSubmit={handleSubmit}
      isSubmitting={isLoading}
      onCancel={() => router.push(cancelPath)}
      changePasswordButton={<ChangePassword userId={profileUser?.id || ""} />}
    />
  );
}
