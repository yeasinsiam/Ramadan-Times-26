import { Pressable, ScrollView, StatusBar, Text, View } from "react-native";
import { useEffect, useRef, useState } from "react";
import moment from "moment";
import { SafeAreaView } from "react-native-safe-area-context";
import { locale, strings } from "../i18n";

const makeDate = (ymd) => moment(ymd, "YYYY-MM-DD");
const makeTime = (ymd, time, meridiem) =>
  moment(`${ymd} ${time} ${meridiem}`, "YYYY-MM-DD h:mm A");

const ramadanTimes2026 = [
  {
    ramadan: 1,
    date: makeDate("2026-02-19"),
    sehriEnd: makeTime("2026-02-19", "5:13", "AM"),
    iftar: makeTime("2026-02-19", "6:00", "PM"),
  },
  {
    ramadan: 2,
    date: makeDate("2026-02-20"),
    sehriEnd: makeTime("2026-02-20", "5:12", "AM"),
    iftar: makeTime("2026-02-20", "6:00", "PM"),
  },
  {
    ramadan: 3,
    date: makeDate("2026-02-21"),
    sehriEnd: makeTime("2026-02-21", "5:12", "AM"),
    iftar: makeTime("2026-02-21", "6:01", "PM"),
  },
  {
    ramadan: 4,
    date: makeDate("2026-02-22"),
    sehriEnd: makeTime("2026-02-22", "5:11", "AM"),
    iftar: makeTime("2026-02-22", "6:01", "PM"),
  },
  {
    ramadan: 5,
    date: makeDate("2026-02-23"),
    sehriEnd: makeTime("2026-02-23", "5:10", "AM"),
    iftar: makeTime("2026-02-23", "6:02", "PM"),
  },
  {
    ramadan: 6,
    date: makeDate("2026-02-24"),
    sehriEnd: makeTime("2026-02-24", "5:09", "AM"),
    iftar: makeTime("2026-02-24", "6:02", "PM"),
  },
  {
    ramadan: 7,
    date: makeDate("2026-02-25"),
    sehriEnd: makeTime("2026-02-25", "5:09", "AM"),
    iftar: makeTime("2026-02-25", "6:03", "PM"),
  },
  {
    ramadan: 8,
    date: makeDate("2026-02-26"),
    sehriEnd: makeTime("2026-02-26", "5:08", "AM"),
    iftar: makeTime("2026-02-26", "6:03", "PM"),
  },
  {
    ramadan: 9,
    date: makeDate("2026-02-27"),
    sehriEnd: makeTime("2026-02-27", "5:07", "AM"),
    iftar: makeTime("2026-02-27", "6:04", "PM"),
  },
  {
    ramadan: 10,
    date: makeDate("2026-02-28"),
    sehriEnd: makeTime("2026-02-28", "5:06", "AM"),
    iftar: makeTime("2026-02-28", "6:04", "PM"),
  },
  {
    ramadan: 11,
    date: makeDate("2026-03-01"),
    sehriEnd: makeTime("2026-03-01", "5:06", "AM"),
    iftar: makeTime("2026-03-01", "6:05", "PM"),
  },
  {
    ramadan: 12,
    date: makeDate("2026-03-02"),
    sehriEnd: makeTime("2026-03-02", "5:05", "AM"),
    iftar: makeTime("2026-03-02", "6:05", "PM"),
  },
  {
    ramadan: 13,
    date: makeDate("2026-03-03"),
    sehriEnd: makeTime("2026-03-03", "5:04", "AM"),
    iftar: makeTime("2026-03-03", "6:06", "PM"),
  },
  {
    ramadan: 14,
    date: makeDate("2026-03-04"),
    sehriEnd: makeTime("2026-03-04", "5:03", "AM"),
    iftar: makeTime("2026-03-04", "6:06", "PM"),
  },
  {
    ramadan: 15,
    date: makeDate("2026-03-05"),
    sehriEnd: makeTime("2026-03-05", "5:02", "AM"),
    iftar: makeTime("2026-03-05", "6:07", "PM"),
  },
  {
    ramadan: 16,
    date: makeDate("2026-03-06"),
    sehriEnd: makeTime("2026-03-06", "5:01", "AM"),
    iftar: makeTime("2026-03-06", "6:07", "PM"),
  },
  {
    ramadan: 17,
    date: makeDate("2026-03-07"),
    sehriEnd: makeTime("2026-03-07", "5:00", "AM"),
    iftar: makeTime("2026-03-07", "6:08", "PM"),
  },
  {
    ramadan: 18,
    date: makeDate("2026-03-08"),
    sehriEnd: makeTime("2026-03-08", "4:59", "AM"),
    iftar: makeTime("2026-03-08", "6:08", "PM"),
  },
  {
    ramadan: 19,
    date: makeDate("2026-03-09"),
    sehriEnd: makeTime("2026-03-09", "4:58", "AM"),
    iftar: makeTime("2026-03-09", "6:09", "PM"),
  },
  {
    ramadan: 20,
    date: makeDate("2026-03-10"),
    sehriEnd: makeTime("2026-03-10", "4:58", "AM"),
    iftar: makeTime("2026-03-10", "6:09", "PM"),
  },
  {
    ramadan: 21,
    date: makeDate("2026-03-11"),
    sehriEnd: makeTime("2026-03-11", "4:57", "AM"),
    iftar: makeTime("2026-03-11", "6:09", "PM"),
  },
  {
    ramadan: 22,
    date: makeDate("2026-03-12"),
    sehriEnd: makeTime("2026-03-12", "4:56", "AM"),
    iftar: makeTime("2026-03-12", "6:10", "PM"),
  },
  {
    ramadan: 23,
    date: makeDate("2026-03-13"),
    sehriEnd: makeTime("2026-03-13", "4:55", "AM"),
    iftar: makeTime("2026-03-13", "6:10", "PM"),
  },
  {
    ramadan: 24,
    date: makeDate("2026-03-14"),
    sehriEnd: makeTime("2026-03-14", "4:54", "AM"),
    iftar: makeTime("2026-03-14", "6:11", "PM"),
  },
  {
    ramadan: 25,
    date: makeDate("2026-03-15"),
    sehriEnd: makeTime("2026-03-15", "4:53", "AM"),
    iftar: makeTime("2026-03-15", "6:11", "PM"),
  },
  {
    ramadan: 26,
    date: makeDate("2026-03-16"),
    sehriEnd: makeTime("2026-03-16", "4:52", "AM"),
    iftar: makeTime("2026-03-16", "6:12", "PM"),
  },
  {
    ramadan: 27,
    date: makeDate("2026-03-17"),
    sehriEnd: makeTime("2026-03-17", "4:51", "AM"),
    iftar: makeTime("2026-03-17", "6:12", "PM"),
  },
  {
    ramadan: 28,
    date: makeDate("2026-03-18"),
    sehriEnd: makeTime("2026-03-18", "4:50", "AM"),
    iftar: makeTime("2026-03-18", "6:12", "PM"),
  },
  {
    ramadan: 29,
    date: makeDate("2026-03-19"),
    sehriEnd: makeTime("2026-03-19", "4:49", "AM"),
    iftar: makeTime("2026-03-19", "6:13", "PM"),
  },
  {
    ramadan: 30,
    date: makeDate("2026-03-20"),
    sehriEnd: makeTime("2026-03-20", "4:48", "AM"),
    iftar: makeTime("2026-03-20", "6:13", "PM"),
  },
];

export default function Home() {
  const [lang, setLang] = useState("bn");
  const [now, setNow] = useState(moment());
  const baseNetworkMsRef = useRef(null);
  const baseLocalMsRef = useRef(null);

  const t = (key) => strings[lang][key] || key;

  const toBnDigits = (value) =>
    String(value).replace(/\d/g, (d) => locale.bn.digits[d]);
  const formatDateShort = (m) =>
    lang === "en"
      ? m.format("D MMMM")
      : `${toBnDigits(m.date())} ${locale.bn.monthsFull[m.month()]}`;
      
  const formatDateShortMonth = (m) =>
    lang === "en"
      ? m.format("D MMM")
      : `${toBnDigits(m.date())} ${locale.bn.monthsShort[m.month()]}`;
  const formatDateLong = (m) =>
    lang === "en"
      ? m.format("dddd, D MMMM")
      : `${locale.bn.weekdays[m.day()]}, ${toBnDigits(m.date())} ${locale.bn.monthsFull[m.month()]}`;

  const fetchNetworkTime = async () => {
    try {
      const response = await fetch("https://timeapi.io/api/Time/current/zone?timeZone=Asia/Dhaka");
      if (!response.ok) {
        throw new Error("Network time unavailable");
      }
      const data = await response.json();
      if (!data?.dateTime) {
        throw new Error("Invalid time payload");
      }
      const networkMs = new Date(data.dateTime).getTime();
      baseNetworkMsRef.current = networkMs;
      baseLocalMsRef.current = Date.now();
      setNow(moment(networkMs));
    } catch (error) {
      // Keep the last known network time; no device fallback.
    }
  };

  useEffect(() => {
    fetchNetworkTime();
    const syncTimer = setInterval(fetchNetworkTime, 5 * 60 * 1000);

    const tickTimer = setInterval(() => {

      if (baseNetworkMsRef.current && baseLocalMsRef.current) {
        const driftMs = Date.now() - baseLocalMsRef.current;
        setNow(moment(baseNetworkMsRef.current + driftMs));
      }else{
        setNow(moment())
      }
    }, 1000);

    return () => {
      clearInterval(syncTimer);
      clearInterval(tickTimer);
    };
  }, []);

  const today = now;
  const todayEntry = today
    ? ramadanTimes2026.find((item) => item.date.isSame(today, "day"))
    : null;
  const nextDayEntry = today
    ? ramadanTimes2026.find((item) => item.date.isSame(today.clone().add(1, "day"), "day"))
    : null;

  let upcomingLabel = null;
  let upcomingAt = null;

  if (todayEntry) {
    if (today.isBefore(todayEntry.sehriEnd)) {
      upcomingLabel = "sehriEnds";
      upcomingAt = todayEntry.sehriEnd;
    } else if (today.isBefore(todayEntry.iftar)) {
      upcomingLabel = "iftar";
      upcomingAt = todayEntry.iftar;
    } else if (nextDayEntry) {
      upcomingLabel = "sehriEnds";
      upcomingAt = nextDayEntry.sehriEnd;
    }
  }

  const upcomingDateLabel =
    upcomingAt && today
      ? upcomingAt.isSame(today, "day")
        ? "today"
        : "tomorrow"
      : null;

  const remainingText = upcomingAt ? moment.duration(upcomingAt.diff(today)) : null;
  const remainingHours = remainingText
    ? Math.max(0, Math.floor(remainingText.asHours()))
    : 0;
  const remainingMinutes = remainingText ? Math.max(0, remainingText.minutes()) : 0;
  const remainingSeconds = remainingText ? Math.max(0, remainingText.seconds()) : 0;
  const remainingPretty = remainingText
    ? `${String(remainingHours).padStart(2, "0")} : ${String(remainingMinutes).padStart(
        2,
        "0"
      )} : ${String(remainingSeconds).padStart(2, "0")}`
    : null;



  return (
    <SafeAreaView className="flex-1 bg-[#f4efe7] pt-6">
      <StatusBar barStyle="dark-content" />
      <ScrollView className="flex-1">
        <View className="px-4 pb-7">
          <View className="mb-5 rounded-[24px] border border-[#f1dcc3] bg-[#fff8ee] p-6 shadow-lg shadow-black/10">
            <View className="mb-2 flex-row items-center justify-between">
              <Text className="text-[14px] uppercase tracking-[2.5px] text-[#a36a2c]">
                {t("ramadanKareem")}
              </Text>
              {/* <View className="flex-row items-center rounded-[999px] border border-[#f1dcc3] bg-white/80">
                <Text className="px-2 py-1 text-[11px] text-[#7a5a3a]">
                  {t("language")}
                </Text>
                <Pressable
                  onPress={() => setLang("en")}
                  className={`px-3 py-1 ${lang === "en" ? "bg-[#f1dcc3]" : "bg-transparent"}`}
                >
                  <Text className="text-[11px] font-semibold text-[#5a3b1a]">EN</Text>
                </Pressable>
                <Pressable
                  onPress={() => setLang("bn")}
                  className={`px-3 py-1 ${lang === "bn" ? "bg-[#f1dcc3]" : "bg-transparent"}`}
                >
                  <Text className="text-[11px] font-semibold text-[#5a3b1a]">বাংলা</Text>
                </Pressable>
              </View> */}
            </View>
            <Text className="text-[28px] font-bold text-[#5a3b1a]">{t("title")}</Text>
            <Text className="mt-1 text-[18px] text-[#7a5a3a]">{t("location")}</Text>
            <View className="mt-5 flex-row items-center justify-between rounded-[18px] border border-[#f1dcc3] bg-white/80 px-4 py-4 shadow-md shadow-black/5">
              <View>
                <Text className="text-[11px] uppercase tracking-[1.5px] text-[#a36a2c]">
                  {t("today")}
                </Text>
                <Text className="text-[16px] font-semibold text-[#5a3b1a]">
                  {today ? formatDateLong(today) : t("fetching")}
                </Text>
              </View>
              {todayEntry ? (
                <View className="items-end">
                  <Text className="text-[11px] text-[#7a5a3a]">{t("sehri")}</Text>
                  <Text className="text-[16px] font-semibold text-[#5a3b1a]">
                    {todayEntry.sehriEnd.format("h:mm")}{" "}
                    <Text className="text-[11px]">{todayEntry.sehriEnd.format("A")}</Text>
                  </Text>
                  <Text className="mt-1 text-[11px] text-[#7a5a3a]">{t("iftar")}</Text>
                  <Text className="text-[16px] font-semibold text-[#7a4a1a]">
                    {todayEntry.iftar.format("h:mm")}{" "}
                    <Text className="text-[11px]">{todayEntry.iftar.format("A")}</Text>
                  </Text>
                </View>
              ) : (
                <Text className="text-[14px] text-[#7a5a3a]">{t("outsideRamadan")}</Text>
              )}
            </View>
          </View>

          <View className="mb-5 rounded-[22px] border border-[#f1dcc3] bg-white/80 p-5 shadow-md shadow-black/5">
            <Text className="text-[14px] uppercase tracking-[2px] text-[#a36a2c]">
              {t("upcoming")}
            </Text>
            {upcomingAt ? (
              <View className="mt-2 flex-row items-center justify-between">
                <View>
                  <Text className={`${upcomingDateLabel ? `text-[14px]` : "text-[18px]"} font-semibold text-[#5a3b1a]`}>
                    {upcomingDateLabel ? `${t(upcomingDateLabel)} · ` : ""}
                    {t(upcomingLabel)}
                  </Text>
                  {/* <Text className="text-[14px] text-[#7a5a3a]">
                    {upcomingDateLabel ? `${t(upcomingDateLabel)} · ` : ""}
                    </Text> */}
                  <Text className="text-[14px] text-[#7a5a3a]">
                    
                    {formatDateShortMonth(upcomingAt)}, {upcomingAt.format("h:mm A")}
                  </Text>
                </View>
                <View className="items-end">
                  <Text className="text-[14px] text-[#7a5a3a]">{t("remaining")}</Text>
                  <Text className="text-[30px] font-bold text-[#5a3b1a]">
                    {remainingPretty}
                  </Text>
                  <Text className="mt-1 text-[14px] text-[#7a5a3a]">
                    {t("now")}: {today ? today.format("h:mm:ss A") : "--:--:--"}
                  </Text>
                </View>
              </View>
            ) : (
              <Text className="mt-2 text-[16px] text-[#7a5a3a]">
                {t("noUpcoming")}
              </Text>
            )}
          </View>

          <View className="overflow-hidden rounded-[22px] border border-[#f1e3d3] bg-white shadow-lg shadow-black/10">
            <View className="flex-row items-center border-b border-[#f1dcc3] bg-[#f7ebdd] px-3 py-3">
              <Text className="w-[42px] text-center text-[14px] font-bold text-[#8a5a24]">
                {t("day")}
              </Text>
              <Text className="w-[70px] text-[14px] font-bold text-[#8a5a24]">
                {t("date")}
              </Text>
              <Text className="flex-1 text-right text-[14px] font-bold text-[#8a5a24]">
                {t("sehri")}
              </Text>
              <Text className="flex-1 text-right text-[14px] font-bold text-[#8a5a24]">
                {t("iftar")}
              </Text>
            </View>

            {ramadanTimes2026.map((item, index) => {
              const isToday = today ? item.date.isSame(today, "day") : false;

              return (
                <View
                  key={item.ramadan}
                  className={`flex-row items-center px-3 py-3 ${
                    isToday
                      ? "mx-2 my-1 rounded-[12px] border border-[#e7cbb0] bg-[#f3e2cf]"
                      : index % 2 === 0
                        ? "bg-[#fffdf9]"
                        : "bg-[#fff8f0]"
                  }`}
                >
                  <Text
                    className={`w-[42px] text-center text-[17px] ${
                      isToday ? "font-bold text-[#5a3b1a]" : "text-[#5a3b1a]"
                    }`}
                  >
                    {lang === "en" ? item.ramadan : toBnDigits(item.ramadan)}
                  </Text>
                  <Text
                    className={`w-[80px] whitespace-nowrap text-[17px] ${
                      isToday ? "font-semibold text-[#5a3b1a]" : "text-[#5a3b1a]"
                    }`}
                  >
                    {formatDateShort(item.date)}
                  </Text>
                  <Text
                    className={`flex-1 text-right text-[17px] ${
                      isToday ? "font-semibold text-[#5a3b1a]" : "text-[#5a3b1a]"
                    }`}
                  >
                    {item.sehriEnd.format("h:mm")}{" "}
                    <Text className="text-[11px]">{item.sehriEnd.format("A")}</Text>
                  </Text>
                  <Text
                    className={`flex-1 text-right text-[17px] font-bold ${
                      isToday ? "text-[#5a3b1a]" : "text-[#7a4a1a]"
                    }`}
                  >
                    {item.iftar.format("h:mm")}{" "}
                    <Text className="text-[11px]">{item.iftar.format("A")}</Text>
                  </Text>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}