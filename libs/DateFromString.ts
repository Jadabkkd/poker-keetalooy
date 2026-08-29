import moment from "moment";

export const dateFromString = (value: string): Date | null => {
    const formats = [
        "DD/MM/YYYY HH:mm",
        "DD/MM/YYYY",
        "YYYY-MM-DD HH:mm",
        "YYYY-MM-DD",
        "YYYY-MM-DDTHH:mm:ss",
        "MM/DD/YYYY",
        "D/M/YYYY"
    ];

    const date = moment(value, formats, true);

    if (!date.isValid()) {
        return null;
    }

    return date.utc().toDate();
};