package com.wangyangyuan.babyrecord

import android.content.Context
import android.os.Bundle
import org.json.JSONArray
import org.json.JSONObject
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import java.time.LocalDate
import java.time.LocalDateTime
import java.time.format.DateTimeFormatter
import java.time.temporal.ChronoUnit
import java.time.Duration
import java.util.UUID
import kotlinx.coroutines.delay

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { BabyRecordApp() }
    }
}

data class Baby(
    val name: String = "Baby",
    val birthDate: String = LocalDate.now().toString(),
    val sex: String = "未设置 / Not set",
    val birthHeight: String = "",
    val birthWeight: String = "",
    val height: String = "",
    val weight: String = ""
)

data class Entry(
    val id: String = UUID.randomUUID().toString(),
    val category: String,
    val type: String,
    val amount: String = "",
    val unit: String = "",
    val time: String = LocalDateTime.now().toString(),
    val note: String = ""
)

data class DailyStats(
    val feedingCount: Int = 0,
    val bottleMilkMl: Int = 0,
    val diaperCount: Int = 0,
    val bathCount: Int = 0,
    val expressedMilkMl: Int = 0,
    val formulaMilkMl: Int = 0,
    val peeCount: Int = 0,
    val poopCount: Int = 0,
    val diaperChangeCount: Int = 0
)

fun entryDate(entry: Entry): LocalDate? =
    runCatching { LocalDateTime.parse(entry.time).toLocalDate() }.getOrNull()

fun summarizeDay(entries: List<Entry>, date: LocalDate): DailyStats {
    val dayEntries = entries.filter { entryDate(it) == date }
    val feeding = dayEntries.filter { it.category == "FEEDING" }
    val diaper = dayEntries.filter { it.category == "DIAPER" }
    val bath = dayEntries.count { it.category == "BATH" }

    fun amountFor(matches: (Entry) -> Boolean = { true }): Int =
        feeding.filter { it.unit == "mL" && matches(it) }
            .sumOf { (it.amount.toDoubleOrNull() ?: 0.0).toInt() }

    return DailyStats(
        feedingCount = feeding.size,
        bottleMilkMl = amountFor(),
        diaperCount = diaper.size,
        bathCount = bath,
        expressedMilkMl = amountFor {
            it.type.contains("母乳") || it.type.contains("breast milk", ignoreCase = true)
        },
        formulaMilkMl = amountFor {
            it.type.contains("配方奶") || it.type.contains("Formula", ignoreCase = true)
        },
        peeCount = diaper.count { it.type.contains("尿") || it.type.contains("Pee", true) },
        poopCount = diaper.count { it.type.contains("便") || it.type.contains("Poop", true) },
        diaperChangeCount = diaper.count { it.type.contains("更换") || it.type.contains("change", true) }
    )
}

/** Local-only storage. Profile and records stay on this phone; there is no cloud upload. */
class BabyRecordStore(context: Context) {
    private val preferences = context.getSharedPreferences("baby_record_local", Context.MODE_PRIVATE)

    fun loadBaby(): Baby {
        return runCatching {
            val raw = preferences.getString("baby_profile", null)
            if (raw.isNullOrBlank()) {
                Baby()
            } else {
                val value = JSONObject(raw)
                Baby(
                    name = value.optString("name", "Baby"),
                    birthDate = value.optString("birthDate", LocalDate.now().toString()),
                    sex = value.optString("sex", "未设置 / Not set"),
                    birthHeight = value.optString("birthHeight", ""),
                    birthWeight = value.optString("birthWeight", ""),
                    height = value.optString("height", ""),
                    weight = value.optString("weight", "")
                )
            }
        }.getOrDefault(Baby())
    }

    fun loadEntries(): List<Entry> = runCatching {
        val raw = preferences.getString("care_entries", "[]") ?: "[]"
        val array = JSONArray(raw)
        buildList {
            for (index in 0 until array.length()) {
                val value = array.optJSONObject(index) ?: continue
                add(
                    Entry(
                        id = value.optString("id", UUID.randomUUID().toString()),
                        category = value.optString("category", ""),
                        type = value.optString("type", ""),
                        amount = value.optString("amount", ""),
                        unit = value.optString("unit", ""),
                        time = value.optString("time", LocalDateTime.now().toString()),
                        note = value.optString("note", "")
                    )
                )
            }
        }
    }.getOrDefault(emptyList())

    fun save(baby: Baby, entries: List<Entry>) {
        val profile = JSONObject()
            .put("name", baby.name)
            .put("birthDate", baby.birthDate)
            .put("sex", baby.sex)
            .put("birthHeight", baby.birthHeight)
            .put("birthWeight", baby.birthWeight)
            .put("height", baby.height)
            .put("weight", baby.weight)

        val records = JSONArray()
        entries.forEach { entry ->
            records.put(
                JSONObject()
                    .put("id", entry.id)
                    .put("category", entry.category)
                    .put("type", entry.type)
                    .put("amount", entry.amount)
                    .put("unit", entry.unit)
                    .put("time", entry.time)
                    .put("note", entry.note)
            )
        }

        preferences.edit()
            .putString("baby_profile", profile.toString())
            .putString("care_entries", records.toString())
            .apply()
    }
}

@Composable
fun BabyRecordApp() {
    val context = LocalContext.current
    val store = remember(context) { BabyRecordStore(context.applicationContext) }
    var baby by remember { mutableStateOf(store.loadBaby()) }
    var entries by remember { mutableStateOf(store.loadEntries()) }
    var tab by remember { mutableIntStateOf(0) }
    var showProfile by remember {
        mutableStateOf(baby.birthDate == LocalDate.now().toString() && baby.name == "Baby")
    }
    var showCalendar by remember { mutableStateOf(false) }
    var today by remember { mutableStateOf(LocalDate.now()) }

    LaunchedEffect(baby, entries) { store.save(baby, entries) }

    // Refresh the dashboard at local midnight, even when the app stays open.
    LaunchedEffect(Unit) {
        while (true) {
            val now = LocalDateTime.now()
            val nextMidnight = now.toLocalDate().plusDays(1).atStartOfDay()
            val waitMillis = Duration.between(now, nextMidnight).toMillis().coerceAtLeast(1000L)
            delay(waitMillis)
            today = LocalDate.now()
        }
    }

    val todayStats = remember(entries, today) { summarizeDay(entries, today) }
    val days = runCatching {
        ChronoUnit.DAYS.between(LocalDate.parse(baby.birthDate), today).coerceAtLeast(0)
    }.getOrDefault(0)

    MaterialTheme {
        Scaffold(
            bottomBar = {
                NavigationBar {
                    val labels = listOf("喂养 / Feeding", "尿布 / Diaper", "洗澡 / Bath")
                    labels.forEachIndexed { index, label ->
                        NavigationBarItem(
                            selected = tab == index,
                            onClick = { tab = index },
                            icon = {},
                            label = { Text(label) },
                            alwaysShowLabel = true
                        )
                    }
                }
            }
        ) { padding ->
            Column(Modifier.fillMaxSize().padding(padding).padding(horizontal = 16.dp, vertical = 10.dp)) {
                Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                    Text("宝宝记录 / Baby Record", style = MaterialTheme.typography.headlineSmall)
                    TextButton(onClick = { showProfile = true }) { Text("资料 / Profile") }
                }

                val displayName = baby.name.ifBlank { "宝宝 / Baby" }
                Text("$displayName  ·  ${ageLabel(days)}", style = MaterialTheme.typography.bodyMedium)
                if (baby.height.isNotBlank() || baby.weight.isNotBlank()) {
                    Text(
                        "当前 Current: ${baby.height.ifBlank { "—" }} cm  ·  ${baby.weight.ifBlank { "—" }} kg",
                        style = MaterialTheme.typography.bodySmall
                    )
                }
                Spacer(Modifier.height(8.dp))
                DailySummaryCard(stats = todayStats, onOpenCalendar = { showCalendar = true })
                Spacer(Modifier.height(8.dp))

                when (tab) {
                    0 -> FeedingPage(
                        onAdd = { type, amount, unit, note ->
                            entries = entries + Entry(category = "FEEDING", type = type, amount = amount, unit = unit, note = note)
                        },
                        entries = entries.filter { it.category == "FEEDING" },
                        days = days
                    )
                    1 -> DiaperPage(
                        onAdd = { type, note -> entries = entries + Entry(category = "DIAPER", type = type, note = note) },
                        entries = entries.filter { it.category == "DIAPER" }
                    )
                    else -> BathPage(
                        onAdd = { note -> entries = entries + Entry(category = "BATH", type = "洗澡 / Bath", note = note) },
                        entries = entries.filter { it.category == "BATH" }
                    )
                }
            }

            if (showProfile) {
                ProfileDialog(
                    baby = baby,
                    onSave = { baby = it; showProfile = false },
                    onDismiss = { showProfile = false }
                )
            }
            if (showCalendar) {
                CalendarDialog(
                    entries = entries,
                    initialDate = today,
                    onDismiss = { showCalendar = false }
                )
            }
        }
    }
}

@Composable
fun DailySummaryCard(stats: DailyStats, onOpenCalendar: () -> Unit) {
    Card(Modifier.fillMaxWidth()) {
        Column(
            Modifier.fillMaxWidth().padding(horizontal = 10.dp, vertical = 7.dp),
            verticalArrangement = Arrangement.spacedBy(5.dp)
        ) {
            Row(
                Modifier.fillMaxWidth(),
                verticalAlignment = androidx.compose.ui.Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Text("今日统计 / Today's summary", style = MaterialTheme.typography.titleSmall)
                TextButton(onClick = onOpenCalendar, contentPadding = PaddingValues(horizontal = 5.dp, vertical = 0.dp)) {
                    Text("月历 / Calendar")
                }
            }
            Row(Modifier.fillMaxWidth()) {
                SummaryMetric("喂养 / Feeds", stats.feedingCount.toString(), Modifier.weight(1f))
                SummaryMetric("奶量 / Milk", "${stats.bottleMilkMl} mL", Modifier.weight(1f))
                SummaryMetric("尿布 / Diapers", stats.diaperCount.toString(), Modifier.weight(1f))
                SummaryMetric("洗澡 / Baths", stats.bathCount.toString(), Modifier.weight(1f))
            }
            Text(
                "奶量仅统计瓶喂母乳和配方奶；按手机本地时间 00:00 分日。\n" +
                    "Milk total counts bottle-fed breast milk and formula only; each day starts at local midnight.",
                style = MaterialTheme.typography.labelSmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
        }
    }
}

@Composable
fun SummaryMetric(label: String, value: String, modifier: Modifier = Modifier) {
    Column(
        modifier.padding(horizontal = 2.dp),
        horizontalAlignment = androidx.compose.ui.Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(1.dp)
    ) {
        Text(value, style = MaterialTheme.typography.titleMedium, maxLines = 1)
        Text(
            label,
            style = MaterialTheme.typography.labelSmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant,
            maxLines = 2,
            textAlign = androidx.compose.ui.text.style.TextAlign.Center
        )
    }
}

@Composable
fun CalendarDayContent(date: LocalDate, stats: DailyStats, hasData: Boolean) {
    Column(horizontalAlignment = androidx.compose.ui.Alignment.CenterHorizontally) {
        Text(date.dayOfMonth.toString(), style = MaterialTheme.typography.bodyMedium)
        Text(
            if (hasData) "${stats.feedingCount}·${stats.diaperCount}·${stats.bathCount}" else "—",
            style = MaterialTheme.typography.labelSmall,
            maxLines = 1
        )
    }
}

@Composable
fun CalendarDialog(
    entries: List<Entry>,
    initialDate: LocalDate,
    onDismiss: () -> Unit
) {
    var visibleMonth by remember(initialDate) { mutableStateOf(initialDate.withDayOfMonth(1)) }
    var selectedDate by remember(initialDate) { mutableStateOf(initialDate) }
    val daysInMonth = visibleMonth.lengthOfMonth()
    val firstOffset = visibleMonth.dayOfWeek.value - 1
    val calendarCells = remember(visibleMonth) {
        buildList<LocalDate?> {
            repeat(firstOffset) { add(null) }
            for (day in 1..daysInMonth) add(visibleMonth.withDayOfMonth(day))
            while (size % 7 != 0) add(null)
        }
    }
    val selectedStats = remember(entries, selectedDate) { summarizeDay(entries, selectedDate) }
    val selectedEntries = remember(entries, selectedDate) {
        entries.filter { entryDate(it) == selectedDate }.sortedByDescending { it.time }
    }
    val monthName = visibleMonth.month.name.lowercase().replaceFirstChar { it.titlecase() }

    androidx.compose.ui.window.Dialog(onDismissRequest = onDismiss) {
        Card(
            Modifier.fillMaxWidth().heightIn(max = 720.dp),
            shape = MaterialTheme.shapes.extraLarge
        ) {
            Column(
                Modifier.fillMaxWidth().verticalScroll(rememberScrollState()).padding(15.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Row(
                    Modifier.fillMaxWidth(),
                    verticalAlignment = androidx.compose.ui.Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Column(Modifier.weight(1f)) {
                        Text("每日统计月历 / Daily Calendar", style = MaterialTheme.typography.titleMedium)
                        Text(
                            "每天从 00:00 开始计算 / Day boundary: 00:00",
                            style = MaterialTheme.typography.labelSmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                    TextButton(onClick = onDismiss, contentPadding = PaddingValues(4.dp)) {
                        Text("关闭 / Close")
                    }
                }

                Row(
                    Modifier.fillMaxWidth(),
                    verticalAlignment = androidx.compose.ui.Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    TextButton(
                        onClick = {
                            visibleMonth = visibleMonth.minusMonths(1)
                            selectedDate = visibleMonth
                        }
                    ) { Text("‹ 上月 / Prev") }
                    Text(
                        "${visibleMonth.year}年 ${visibleMonth.monthValue}月 / $monthName",
                        style = MaterialTheme.typography.titleSmall
                    )
                    TextButton(
                        onClick = {
                            visibleMonth = visibleMonth.plusMonths(1)
                            selectedDate = visibleMonth
                        }
                    ) { Text("下月 / Next ›") }
                }

                Row(Modifier.fillMaxWidth()) {
                    listOf("一/M", "二/T", "三/W", "四/T", "五/F", "六/S", "日/S").forEach { weekday ->
                        Text(
                            weekday,
                            Modifier.weight(1f),
                            textAlign = androidx.compose.ui.text.style.TextAlign.Center,
                            style = MaterialTheme.typography.labelSmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                }

                calendarCells.chunked(7).forEach { week ->
                    Row(Modifier.fillMaxWidth()) {
                        week.forEach { date ->
                            val cellModifier = Modifier.weight(1f).padding(1.dp).height(54.dp)
                            if (date == null) {
                                Spacer(cellModifier)
                            } else {
                                val stats = summarizeDay(entries, date)
                                val isSelected = date == selectedDate
                                val hasData = stats.feedingCount + stats.diaperCount + stats.bathCount > 0
                                if (isSelected) {
                                    FilledTonalButton(
                                        onClick = { selectedDate = date },
                                        modifier = cellModifier,
                                        contentPadding = PaddingValues(1.dp),
                                        shape = MaterialTheme.shapes.small
                                    ) {
                                        CalendarDayContent(date, stats, hasData)
                                    }
                                } else {
                                    TextButton(
                                        onClick = { selectedDate = date },
                                        modifier = cellModifier,
                                        contentPadding = PaddingValues(1.dp),
                                        shape = MaterialTheme.shapes.small
                                    ) {
                                        CalendarDayContent(date, stats, hasData)
                                    }
                                }
                            }
                        }
                    }
                }

                Text(
                    "喂养 · 尿布 · 洗澡 / Feeds · Diapers · Baths",
                    style = MaterialTheme.typography.labelSmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
                HorizontalDivider()
                Text(
                    "${selectedDate.format(DateTimeFormatter.ofPattern("yyyy-MM-dd"))} 统计 / Daily totals",
                    style = MaterialTheme.typography.titleSmall
                )
                Row(Modifier.fillMaxWidth()) {
                    SummaryMetric("喂养 / Feeds", selectedStats.feedingCount.toString(), Modifier.weight(1f))
                    SummaryMetric("瓶喂奶量 / Milk", "${selectedStats.bottleMilkMl} mL", Modifier.weight(1f))
                    SummaryMetric("尿布 / Diapers", selectedStats.diaperCount.toString(), Modifier.weight(1f))
                    SummaryMetric("洗澡 / Baths", selectedStats.bathCount.toString(), Modifier.weight(1f))
                }
                Text(
                    "瓶喂母乳 ${selectedStats.expressedMilkMl} mL · 配方奶 ${selectedStats.formulaMilkMl} mL\n" +
                        "Expressed milk ${selectedStats.expressedMilkMl} mL · Formula ${selectedStats.formulaMilkMl} mL",
                    style = MaterialTheme.typography.bodySmall
                )
                Text(
                    "尿液 ${selectedStats.peeCount} · 便便 ${selectedStats.poopCount} · 换尿布 ${selectedStats.diaperChangeCount}\n" +
                        "Pee ${selectedStats.peeCount} · Poop ${selectedStats.poopCount} · Changes ${selectedStats.diaperChangeCount}",
                    style = MaterialTheme.typography.bodySmall
                )
                Text("记录明细 / Entries", style = MaterialTheme.typography.titleSmall)
                if (selectedEntries.isEmpty()) {
                    Text("这一天没有记录 / No records for this day", style = MaterialTheme.typography.bodySmall)
                } else {
                    selectedEntries.take(20).forEach { entry ->
                        Column(
                            Modifier.fillMaxWidth().padding(vertical = 2.dp),
                            verticalArrangement = Arrangement.spacedBy(1.dp)
                        ) {
                            val time = runCatching {
                                LocalDateTime.parse(entry.time).format(DateTimeFormatter.ofPattern("HH:mm"))
                            }.getOrDefault("")
                            Text("$time  ·  ${entry.type}", style = MaterialTheme.typography.bodySmall)
                            if (entry.amount.isNotBlank()) {
                                Text("${entry.amount} ${entry.unit}", style = MaterialTheme.typography.labelSmall)
                            }
                            if (entry.note.isNotBlank()) {
                                Text(entry.note, style = MaterialTheme.typography.labelSmall)
                            }
                        }
                        HorizontalDivider(color = MaterialTheme.colorScheme.surfaceVariant)
                    }
                    if (selectedEntries.size > 20) {
                        Text(
                            "仅显示最近 20 条 / Showing the latest 20 entries",
                            style = MaterialTheme.typography.labelSmall
                        )
                    }
                }
                Button(onClick = onDismiss, modifier = Modifier.fillMaxWidth()) {
                    Text("完成 / Done")
                }
            }
        }
    }
}

@Composable
fun ProfileDialog(baby: Baby, onSave: (Baby) -> Unit, onDismiss: () -> Unit) {
    var name by remember(baby) { mutableStateOf(baby.name) }
    var date by remember(baby) { mutableStateOf(baby.birthDate) }
    var sex by remember(baby) { mutableStateOf(baby.sex) }
    var birthHeight by remember(baby) { mutableStateOf(baby.birthHeight) }
    var birthWeight by remember(baby) { mutableStateOf(baby.birthWeight) }
    var height by remember(baby) { mutableStateOf(baby.height) }
    var weight by remember(baby) { mutableStateOf(baby.weight) }
    var dateError by remember { mutableStateOf(false) }

    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text("宝宝资料 / Baby Profile") },
        text = {
            Column(
                Modifier.fillMaxWidth().heightIn(max = 480.dp).verticalScroll(rememberScrollState()),
                verticalArrangement = Arrangement.spacedBy(7.dp)
            ) {
                Field("宝宝昵称 / Baby's name", name) { name = it }
                Field("出生日期 / Date of birth (YYYY-MM-DD)", date) { date = it; dateError = false }
                if (dateError) {
                    Text("日期格式应为 YYYY-MM-DD / Please enter a valid date.", color = MaterialTheme.colorScheme.error)
                }
                Text("性别 / Sex", style = MaterialTheme.typography.labelLarge)
                Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                    listOf("男孩 / Boy", "女孩 / Girl", "未设置 / Not set").forEach { option ->
                        FilterChip(selected = sex == option, onClick = { sex = option }, label = { Text(option) })
                    }
                }
                Field("出生身长 / Birth length (cm)", birthHeight) { birthHeight = it }
                Field("出生体重 / Birth weight (kg)", birthWeight) { birthWeight = it }
                Divider()
                Text("最新测量值 / Latest measurements", style = MaterialTheme.typography.titleSmall)
                Field("当前身长 / Current length (cm)", height) { height = it }
                Field("当前体重 / Current weight (kg)", weight) { weight = it }
            }
        },
        confirmButton = {
            TextButton(onClick = {
                if (runCatching { LocalDate.parse(date) }.isSuccess) {
                    onSave(Baby(name.trim(), date, sex, birthHeight, birthWeight, height, weight))
                } else {
                    dateError = true
                }
            }) { Text("保存 / Save") }
        },
        dismissButton = { TextButton(onClick = onDismiss) { Text("取消 / Cancel") } }
    )
}

@Composable
fun Field(label: String, value: String, onChange: (String) -> Unit) {
    OutlinedTextField(
        value = value,
        onValueChange = onChange,
        label = { Text(label) },
        singleLine = true,
        modifier = Modifier.fillMaxWidth()
    )
}

@Composable
fun FeedingPage(onAdd: (String, String, String, String) -> Unit, entries: List<Entry>, days: Long) {
    var type by remember { mutableStateOf("亲喂母乳 / Direct breastfeeding") }
    var amount by remember { mutableStateOf("") }
    var note by remember { mutableStateOf("") }
    val directFeed = type.startsWith("亲喂母乳")

    Column(Modifier.fillMaxSize(), verticalArrangement = Arrangement.spacedBy(7.dp)) {
        Text("喂养记录 / Feeding Log", style = MaterialTheme.typography.titleLarge)
        Text("喂养方式 / Feeding method", style = MaterialTheme.typography.labelLarge)
        Column(verticalArrangement = Arrangement.spacedBy(2.dp)) {
            listOf(
                "亲喂母乳 / Direct breastfeeding",
                "瓶喂母乳 / Expressed breast milk",
                "配方奶 / Formula"
            ).forEach { option ->
                FilterChip(selected = type == option, onClick = { type = option }, label = { Text(option) })
            }
        }
        Field(
            if (directFeed) "喂养时长（分钟） / Duration (minutes)" else "摄入量（mL） / Amount (mL)",
            amount
        ) { amount = it }
        Field("备注 / Notes", note) { note = it }
        Button(
            onClick = {
                onAdd(type, amount, if (directFeed) "分钟 / min" else "mL", note)
                amount = ""
                note = ""
            },
            modifier = Modifier.fillMaxWidth()
        ) { Text("保存喂养记录 / Save Feeding") }

        Card(Modifier.fillMaxWidth()) {
            Column(Modifier.padding(10.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                Text("喂养参考 / Feeding Guidance", style = MaterialTheme.typography.titleSmall)
                Text(feedingAdvice(days), style = MaterialTheme.typography.bodySmall)
                Text(
                    "上方毫升数主要是配方奶瓶喂的一般参考，不是必须完成的目标；瓶喂母乳也应按宝宝信号调整。亲喂母乳不必强行换算成 mL。请结合体重增长和儿科医生建议。\\n" +
                        "The mL figures above are general formula bottle-feeding references, not targets. Adjust expressed milk feeds to your baby's cues too. Do not convert direct breastfeeding into mL. Follow growth and your pediatrician's advice.",
                    style = MaterialTheme.typography.bodySmall
                )
            }
        }
        EntryList(entries, Modifier.weight(1f))
    }
}

fun ageStageLabel(days: Long): String = when {
    days < 7 -> "第 1 周 / Week 1"
    days < 14 -> "第 2 周 / Week 2"
    days < 21 -> "第 3 周 / Week 3"
    days < 30 -> "第 4 周 / Week 4"
    days < 60 -> "1–2 个月 / 1–2 months"
    days < 90 -> "2–3 个月 / 2–3 months"
    days < 120 -> "3–4 个月 / 3–4 months"
    days < 150 -> "4–5 个月 / 4–5 months"
    days < 180 -> "5–6 个月 / 5–6 months"
    days < 365 -> "6–12 个月 / 6–12 months"
    else -> "${days / 30} 个月以上 / ${days / 30}+ months"
}

fun feedingAdvice(days: Long): String = when {
    days < 7 ->
        "第 1 周：出生最初几天，配方奶瓶喂可先提供约 30–60 mL/次，通常每天 8–12 次；按饥饿信号调整。\n" +
            "Week 1: In the first days, offer about 30–60 mL (1–2 oz) of formula per feed, often 8–12 feeds in 24 hours. Follow hunger cues."
    days < 14 ->
        "第 2 周：继续按需喂养；母乳宝宝可能每 2–4 小时进食，也可能出现短时间频繁吃奶。瓶喂量会逐步增加。\n" +
            "Week 2: Continue responsive feeding. Breastfed babies may feed every 2–4 hours, with occasional cluster feeding. Bottle amounts gradually increase."
    days < 21 ->
        "第 3 周：继续观察饥饿和饱足信号；配方奶宝宝常逐渐形成约每 3–4 小时一次的节奏，但个体差异很大。\n" +
            "Week 3: Watch hunger and fullness cues. Formula-fed babies often move toward feeds every 3–4 hours, but patterns vary."
    days < 30 ->
        "第 4 周：奶量通常仍在逐步增加；到第 1 个月末，配方奶常见约 90–120 mL/次。不要强迫喝完。\n" +
            "Week 4: Intake is still increasing. By the end of month 1, formula feeds are commonly around 90–120 mL (3–4 oz). Do not force a bottle."
    days < 60 ->
        "1–2 个月：配方奶每次摄入量通常比新生儿期增加；接近 2 个月时，有些宝宝每次约 150 mL。按宝宝体重和信号调整。\n" +
            "1–2 months: Formula feeds usually increase from newborn amounts. Around 2 months, some babies take about 150 mL (5 oz) per feed. Adjust to your baby."
    days < 90 ->
        "2–3 个月：继续按需喂养；配方奶每次约 150 mL 可作为常见参考，但不应把它当作固定目标。\n" +
            "2–3 months: Continue responsive feeding. About 150 mL (5 oz) may be a common formula-feed reference, not a required target."
    days < 120 ->
        "3–4 个月：随着胃容量和体重增长，瓶喂量可能逐渐增加；到约 4 个月时，常见参考约 180 mL/次。\n" +
            "3–4 months: Bottle amounts may gradually increase with growth. Around 4 months, a common reference is about 180 mL (6 oz) per feed."
    days < 150 ->
        "4–5 个月：继续根据饥饿、饱足信号和成长情况调整，不必为了达到某个数字而喂完奶瓶。\n" +
            "4–5 months: Adjust feeds to hunger/fullness cues and growth. Do not aim for a number or make your baby finish the bottle."
    days < 180 ->
        "5–6 个月：接近 6 个月时，一些配方奶宝宝每次约 180–240 mL；是否开始辅食请结合发育准备情况咨询儿科医生。\n" +
            "5–6 months: Near 6 months, some formula-fed babies take about 180–240 mL (6–8 oz) per feed. Discuss readiness for solids with your pediatrician."
    else ->
        "6 个月及以上：宝宝准备好后逐步添加辅食，继续母乳或配方奶；随着辅食增加，奶量和次数可能变化。\n" +
            "6 months and older: Gradually introduce solids when developmentally ready and continue breast milk or formula. Milk amounts and frequency may change as solids increase."
}

@Composable
fun DiaperPage(onAdd: (String, String) -> Unit, entries: List<Entry>) {
    var type by remember { mutableStateOf("尿液 / Pee") }
    var note by remember { mutableStateOf("") }

    Column(Modifier.fillMaxSize(), verticalArrangement = Arrangement.spacedBy(8.dp)) {
        Text("尿布记录 / Diaper Log", style = MaterialTheme.typography.titleLarge)
        Text("选择记录类型 / Select record type", style = MaterialTheme.typography.labelLarge)
        Column(verticalArrangement = Arrangement.spacedBy(2.dp)) {
            listOf("尿液 / Pee", "便便 / Poop", "尿液 + 便便 / Both", "更换尿布 / Diaper change").forEach { option ->
                FilterChip(selected = type == option, onClick = { type = option }, label = { Text(option) })
            }
        }
        Field("备注（颜色、状态等） / Notes (color, condition, etc.)", note) { note = it }
        Button(
            onClick = { onAdd(type, note); note = "" },
            modifier = Modifier.fillMaxWidth()
        ) { Text("保存尿布记录 / Save Diaper Record") }
        EntryList(entries, Modifier.weight(1f))
    }
}

@Composable
fun BathPage(onAdd: (String) -> Unit, entries: List<Entry>) {
    var note by remember { mutableStateOf("") }

    Column(Modifier.fillMaxSize(), verticalArrangement = Arrangement.spacedBy(8.dp)) {
        Text("洗澡记录 / Bath Log", style = MaterialTheme.typography.titleLarge)
        Text(
            "点击下方按钮即可记录当前时间。\nTap the button below to save the current time.",
            style = MaterialTheme.typography.bodyMedium
        )
        Field("备注（用品、皮肤情况等） / Notes (products, skin, etc.)", note) { note = it }
        Button(
            onClick = { onAdd(note); note = "" },
            modifier = Modifier.fillMaxWidth()
        ) { Text("记录洗澡 / Save Bath") }
        EntryList(entries, Modifier.weight(1f))
    }
}

@Composable
fun EntryList(entries: List<Entry>, modifier: Modifier = Modifier) {
    Text("记录历史 / History (${entries.size})", style = MaterialTheme.typography.titleMedium)
    if (entries.isEmpty()) {
        Text("暂无记录 / No records yet", style = MaterialTheme.typography.bodySmall)
    } else {
        LazyColumn(modifier.fillMaxWidth()) {
            items(entries.reversed(), key = { it.id }) { entry ->
                Card(Modifier.fillMaxWidth().padding(vertical = 3.dp)) {
                    Column(Modifier.padding(11.dp), verticalArrangement = Arrangement.spacedBy(3.dp)) {
                        Text(entry.type, style = MaterialTheme.typography.titleSmall)
                        val timeText = runCatching {
                            LocalDateTime.parse(entry.time).format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm"))
                        }.getOrDefault(entry.time.replace("T", " "))
                        Text(timeText, style = MaterialTheme.typography.bodySmall)
                        if (entry.amount.isNotBlank()) {
                            Text("${entry.amount} ${entry.unit}", style = MaterialTheme.typography.bodyMedium)
                        }
                        if (entry.note.isNotBlank()) Text(entry.note, style = MaterialTheme.typography.bodyMedium)
                    }
                }
            }
        }
    }
}

fun ageLabel(days: Long): String =
    "$days 天 / $days days · ${ageStageLabel(days)}"
