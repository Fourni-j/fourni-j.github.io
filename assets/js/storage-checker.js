(function () {
    "use strict";

    // "When does mine expire?" on the food storage guides: the day the food went in
    // plus the shortest fridge time of the USDA range, and an .ics reminder.
    const checker = document.getElementById("storage-checker");
    if (!checker) return;

    const data = checker.dataset;
    const lang = data.lang || "en-US";
    const dateOut = checker.querySelector(".fb-checker-date-out");
    const statusOut = checker.querySelector(".fb-checker-status");
    const ruleOut = checker.querySelector(".fb-checker-rule");
    const useByOut = checker.querySelector(".fb-checker-use-by");
    const calendar = checker.querySelector(".fb-checker-calendar");
    const calendarLabel = checker.querySelector(".fb-checker-calendar-label");
    const dateInput = checker.querySelector(".fb-checker-date");
    const otherRadio = checker.querySelector('input[name="checker-day"][value="other"]');

    const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const today = startOfDay(new Date());
    const addDays = (date, days) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
    const daysBetween = (from, to) => Math.round((to - from) / 86400000);
    const shortDate = (date) => date.toLocaleDateString(lang, { weekday: "short", month: "short", day: "numeric" });
    const weekday = (date) => date.toLocaleDateString(lang, { weekday: "long" });
    const fill = (template, values) => template.replace(/\{(\w+)\}/g, (match, key) => (key in values ? values[key] : match));
    const pad = (value) => String(value).padStart(2, "0");
    const icsDate = (date) => `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}`;
    const icsText = (text) => text.replace(/[\;,]/g, (match) => `\\${match}`).replace(/\n/g, "\\n");

    dateInput.max = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;

    function storedOn() {
        const day = checker.querySelector('input[name="checker-day"]:checked');
        if (day && day.value !== "other") return addDays(today, -Number(day.value));
        if (!dateInput.value) return null;
        const [year, month, date] = dateInput.value.split("-").map(Number);
        return new Date(year, month - 1, date);
    }

    function lastDay(start, type) {
        const amount = Number(type.dataset.amount);
        switch (type.dataset.unit) {
        case "week": return addDays(start, amount * 7);
        case "month": return new Date(start.getFullYear(), start.getMonth() + amount, start.getDate());
        default: return addDays(start, amount);
        }
    }

    function reminderFile(remindOn, last) {
        const title = fill(data.eventTitle, { date: shortDate(last) });
        const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
        return [
            "BEGIN:VCALENDAR",
            "VERSION:2.0",
            "PRODID:-//cafournier.com//FridgeBuddy storage guide//EN",
            "BEGIN:VEVENT",
            `UID:${stamp}-${Math.random().toString(36).slice(2)}@cafournier.com`,
            `DTSTAMP:${stamp}`,
            `DTSTART:${icsDate(remindOn)}T090000`,
            `DTEND:${icsDate(remindOn)}T091500`,
            `SUMMARY:${icsText(title)}`,
            `DESCRIPTION:${icsText(`${data.eventNote}\n${data.pageUrl}`)}`,
            `URL:${data.pageUrl}`,
            "BEGIN:VALARM",
            "ACTION:DISPLAY",
            `DESCRIPTION:${icsText(title)}`,
            "TRIGGER:PT0M",
            "END:VALARM",
            "END:VEVENT",
            "END:VCALENDAR"
        ].join("\r\n");
    }

    let calendarURL = null;

    function update() {
        const type = checker.querySelector('input[name="checker-type"]:checked');
        const start = storedOn();
        if (!type || !start) return;

        const last = lastDay(start, type);
        const left = daysBetween(today, last);
        dateOut.textContent = shortDate(last);
        statusOut.dataset.state = left > 1 ? "ok" : left >= 0 ? "soon" : "past";
        statusOut.textContent = left > 1 ? fill(data.leftMany, { n: left })
            : left === 1 ? data.leftOne
            : left === 0 ? data.leftZero
            : data.leftPast;
        ruleOut.textContent = fill(data.rule, { range: type.dataset.range });
        useByOut.hidden = type.dataset.useBy !== "true";

        calendar.hidden = left < 0;
        if (left < 0) return;
        const remindOn = left > 1 ? addDays(last, -1) : today;
        calendarLabel.textContent = left > 1 ? fill(data.calendar, { day: weekday(remindOn) }) : data.calendarToday;

        const file = reminderFile(remindOn, last);
        if (calendarURL) URL.revokeObjectURL(calendarURL);
        // iOS opens a text/calendar data URL in the Calendar sheet; other platforms download the file.
        const iOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
        if (iOS) {
            calendarURL = null;
            calendar.removeAttribute("download");
            calendar.href = `data:text/calendar;charset=utf-8,${encodeURIComponent(file)}`;
        } else {
            calendarURL = URL.createObjectURL(new Blob([file], { type: "text/calendar" }));
            calendar.href = calendarURL;
        }
    }

    dateInput.addEventListener("input", () => {
        otherRadio.checked = true;
        update();
    });
    otherRadio.addEventListener("change", () => {
        if (!dateInput.value) dateInput.focus();
    });
    checker.addEventListener("change", update);
    update();
})();
