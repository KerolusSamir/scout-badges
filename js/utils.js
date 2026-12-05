/* Small shared helpers */

const MONTH_NAMES = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];

const pad = (n) => String(n).padStart(2, "0");

const monthNames = (group) => `${MONTH_NAMES[group.fromMonth - 1]} – ${MONTH_NAMES[group.toMonth - 1]}`;

const monthRange = (group) => `من شهر ${group.fromMonth} إلى شهر ${group.toMonth} (${monthNames(group)})`;
