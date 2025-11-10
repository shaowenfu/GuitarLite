import JianpuBirthday from "../assets/jianpu_birthday.svg?url";
import FingeringMi from "../assets/fingering_mi.svg?url";

export type FingeringPattern = {
  id: string;
  name: string;
  description: string;
  svg: string;
  tips: string;
};

export type Song = {
  id: string;
  title: string;
  defaultBpm: number;
  fingering: FingeringPattern;
};

const FINGERINGS: Record<string, FingeringPattern> = {
  mi: {
    id: "mi",
    name: "Mi 指型音阶",
    description: "蓝色为根音，按照图示完成音阶滑动。",
    svg: FingeringMi,
    tips: "保持手指弧度，用腕部力量帮助转换。",
  },
};

export const SONG_LIBRARY: Song[] = [
  {
    id: "happy-birthday",
    title: "生日快乐",
    defaultBpm: 90,
    fingering: FINGERINGS.mi,
  },
];
