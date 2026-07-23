import { useUserStore } from "@/store/userStore";
import { useUser } from "@clerk/expo";
import { useSupabase } from "./useSupabase";
import { useEffect } from "react";

export const useUserSync = () => {
  const { user } = useUser();
  const setIsAdmin = useUserStore((state) => state.setIsAdmin);

  const authSupabase = useSupabase();
  useEffect(() => {
    if (!user) return;
    syncUser();
  }, [user]);

  const syncUser = async () => {
    const { data } = await authSupabase
      .from("users")
      .select("clerk_id, is_admin")
      .eq("clerk_id", user!.id)
      .single();

    if (data) {
      console.log("is admin in sync user",data)
      setIsAdmin(data.is_admin ?? false);
    }

    const { data: newUser } = await authSupabase
      .from("users")
      .upsert({
        clerk_id: user!.id,
        email: user!.emailAddresses[0].emailAddress,
        first_name: user!.firstName,
        last_name: user!.lastName,
        avatar_url: user!.imageUrl,
      })
      .select("is_admin")
      .single();


    if(newUser){
    setIsAdmin(newUser?.is_admin ?? false);

    }
  };
};
