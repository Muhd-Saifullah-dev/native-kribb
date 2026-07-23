import { useAuth, useSignUp } from "@clerk/expo";
import { Link, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Toast from "react-native-toast-message";

export default function SignUp() {
  const { signUp, errors, fetchStatus } = useSignUp();
  const { isSignedIn } = useAuth();
  const router = useRouter();
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const isLoading = fetchStatus === "fetching";
  if (signUp.status === "complete" || isSignedIn) {
    return null;
  }
  const onSignupPress = async () => {
    const { error } = await signUp.password({
      emailAddress: email,
      password: password,
      firstName: firstname,
      lastName: lastname,
    });
    if (error) {
      Toast.show({
        type: "error",
        text1: "Signup Failed",
        text2: error.message || "Something went wrong",
      });
      return;
    }
    await signUp.verifications.sendEmailCode();

    Toast.show({
      type: "success",
      text1: "Success",
      text2: "Verification code sent to your email.",
    });
  };

 const onVerifyPress = async () => {
  const { error } = await signUp.verifications.verifyEmailCode({
    code,
  });

  if (error) {
    Toast.show({
      type: "error",
      text1: "Verification Failed",
      text2: error.message,
    });
    return;
  }

  await signUp.finalize({
    navigate: ({ decorateUrl }) => {
      router.replace(decorateUrl("/") as any);
    },
  });
};
  console.log("Status:", signUp.status);
  console.log("Unverified:", signUp.unverifiedFields);
  console.log("Missing:", signUp.missingFields);
  if (
    signUp.status === "missing_requirements" &&
    signUp.unverifiedFields.includes("email_address") &&
    signUp.missingFields.length === 0
  ) {
    return (
      <View className="flex-1 justify-center px-6 py-12">
        <Image
          source={require("../../assets/images/kribb.png")}
          className="w-32 h-16 mb-8"
          resizeMode="contain"
        />
        <Text className="text-xl font-bold text-gray-800 mb-2">
          Verify your account
        </Text>
        <Text className=" text-gray-500 mb-8">we sent a code to {email}</Text>

        <TextInput
          placeholder="Enter Verification code"
          className="w-full  border border-gray-300 rounded-xl px-4 py-3 mb-4 "
          placeholderTextColor="#9CA3AF"
          keyboardType="number-pad"
          value={code}
          onChangeText={setCode}
        />
        {errors.fields.code && (
          <Text className="text-red-500 mb-4">
            {errors.fields.code.message}
          </Text>
        )}
        <TouchableOpacity
          disabled={isLoading}
          className="w-full bg-blue-600 py-4 rounded-xl items-center mb-4"
          onPress={onVerifyPress}
        >
          {isLoading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-bold text-base">Verify</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => signUp.verifications.sendEmailCode()}
          className="py-2"
        >
          <Text className="text-blue-600">I need a new code</Text>
        </TouchableOpacity>
      </View>
    );
  }
  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      className="bg-white"
      keyboardShouldPersistTaps="handled"
    >
      <View className="flex-1 justify-center px-6 py-12">
        <Image
          source={require("../../assets/images/kribb.png")}
          className="w-32 h-16 mb-8"
          resizeMode="contain"
        />
        <Text className="text-xl font-bold text-gray-800 mb-2">
          Create account
        </Text>
        <Text className=" text-gray-500 mb-8">Find your dream home today</Text>
        <View className="flex-row gap-3 mb-4">
          <TextInput
            placeholder="First name"
            className="flex-1 border border-gray-300 rounded-xl px-4 py-3"
            placeholderTextColor="#9CA3AF"
            autoCapitalize="words"
            value={firstname}
            onChangeText={setFirstname}
          />
          <TextInput
            placeholder="Last name"
            className="flex-1 border border-gray-300 rounded-xl px-4 py-3"
            placeholderTextColor="#9CA3AF"
            autoCapitalize="words"
            value={lastname}
            onChangeText={setLastname}
          />
        </View>
        <TextInput
          placeholder="Email address"
          className="w-full border border-gray-300 rounded-xl px-4 py-3 mb-4"
          placeholderTextColor="#9CA3AF"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        {errors.fields.emailAddress && (
          <Text className="text-red-500 mb-4">
            {errors.fields.emailAddress.message}
          </Text>
        )}

        <TextInput
          placeholder="password"
          className="w-full border border-gray-300 rounded-xl px-4 py-3 mb-4"
          placeholderTextColor="#9CA3AF"

          value={password}
          onChangeText={setPassword}
          secureTextEntry={true}
        />
        {errors.fields.password && (
          <Text className="text-red-500 mb-4">
            {errors.fields.password.message}
          </Text>
        )}
        <TouchableOpacity
          disabled={isLoading}
          className="w-full bg-blue-600 py-4 rounded-xl items-center mb-4"
          onPress={onSignupPress}
        >
          {isLoading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-bold text-base">Sign Up</Text>
          )}
        </TouchableOpacity>
        <View className="flex-row justify-center ">
          <Text className="text-gray-500 ">Already have an account?</Text>
          <Link href={"/sign-in"}>
            <Text className="text-blue-600 font-semibold">Sign In</Text>
          </Link>
        </View>
        <View nativeID="clerk-captcha" />
      </View>
    </ScrollView>
  );
}
