import { ScrollView, Text, View } from "react-native";
import { Newspaper } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const STUDENT_NAME = "Eastwood Tweneboah Osei";
const STUDENT_ID = "22040957";

export default function AboutScreen() {
  return (
    <SafeAreaView className="flex-1 bg-[#F7F7F4]" edges={["top", "left", "right"]}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 px-5 pb-8 pt-4">
          <View className="flex-row items-center gap-3">
            <View className="h-10 w-10 items-center justify-center rounded-full bg-[#166534]">
              <Newspaper color="#FFFFFF" size={21} strokeWidth={1.9} />
            </View>
            <Text className="text-[23px] font-black tracking-[2.5px] text-[#171717]">
              CAMPUS NEWS
            </Text>
          </View>

          <View className="my-6 h-px bg-[#D6D3D1]" />

          <Text className="text-xs font-bold tracking-[1.8px] text-[#166534]">
            ABOUT CAMPUS NEWS
          </Text>
          <Text className="mt-4 max-w-[350px] text-[17px] leading-7 text-[#44403C]">
            Campus News is a simple mobile application for browsing campus-style news and viewing individual stories.
          </Text>

          <View className="mt-7 rounded-2xl border border-[#E7E5E4] bg-white px-5 py-2">
            <InformationRow label="Course" value="DCIT 324" />
            <InformationRow label="Course Title" value="Mobile Application Development" />
            <InformationRow label="Application" value="Campus News" hideBorder />
          </View>

          <Text className="mt-8 text-xs font-bold tracking-[1.8px] text-[#166534]">
            DEVELOPER
          </Text>
          <View className="mt-3 rounded-2xl border border-[#E7E5E4] bg-white px-5 py-2">
            <InformationRow label="Name" value={STUDENT_NAME} />
            <InformationRow label="Student ID" value={STUDENT_ID} hideBorder />
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function InformationRow({ label, value, hideBorder = false }) {
  return (
    <View className={`py-4 ${hideBorder ? "" : "border-b border-[#F0EFED]"}`}>
      <Text className="text-[11px] font-bold uppercase tracking-[1.4px] text-[#78716C]">
        {label}
      </Text>
      <Text className="mt-1.5 text-[16px] font-medium leading-6 text-[#171717]">
        {value}
      </Text>
    </View>
  );
}
