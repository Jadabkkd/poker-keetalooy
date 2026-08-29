import moment from "moment-timezone";

export const DateToString = (date: Date, format: string = "DD/MM/YYYY") => {
    return moment(date).tz("Asia/Bangkok").format(format);
};

// ฟังก์ชันใหม่สำหรับดึงเฉพาะเวลา
export const TimeToString = (date: Date, format: string = "HH:mm") => {
    return moment(date).tz("Asia/Bangkok").format(format);
};