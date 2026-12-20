package com.wangyangyuan.babyrecord

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import java.time.LocalDate
import java.time.LocalDateTime
import java.time.temporal.ChronoUnit
import java.util.UUID

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) { super.onCreate(savedInstanceState); setContent { BabyRecordApp() } }
}

data class Baby(val name:String="Baby", val birthDate:String=LocalDate.now().toString(), val sex:String="未选择", val birthHeight:String="", val birthWeight:String="", val height:String="", val weight:String="")
data class Entry(val id:String=UUID.randomUUID().toString(), val category:String, val type:String, val amount:String="", val unit:String="", val time:String=LocalDateTime.now().toString(), val note:String="")

@Composable fun BabyRecordApp() {
    var baby by remember { mutableStateOf(Baby()) }
    var entries by remember { mutableStateOf(listOf<Entry>()) }
    var tab by remember { mutableIntStateOf(0) }
    var showProfile by remember { mutableStateOf(true) }
    MaterialTheme {
        Scaffold(bottomBar={ NavigationBar { listOf("吃 Feeding","拉 Diaper","洗澡 Bath").forEachIndexed { i, label -> NavigationBarItem(selected=tab==i,onClick={tab=i},icon={},label={Text(label)}) } } }) { padding ->
            Column(Modifier.fillMaxSize().padding(padding).padding(16.dp)) {
                Row(Modifier.fillMaxWidth(), horizontalArrangement=Arrangement.SpaceBetween) { Text("Baby Record", style=MaterialTheme.typography.headlineSmall); TextButton(onClick={showProfile=true}) { Text("宝宝资料 ✎") } }
                val days = runCatching { ChronoUnit.DAYS.between(LocalDate.parse(baby.birthDate),LocalDate.now()).coerceAtLeast(0) }.getOrDefault(0)
                Text("${baby.name} · ${days}天 / ${days/30}个月")
                Spacer(Modifier.height(12.dp))
                when(tab) {
                    0 -> FeedingPage(onAdd={type,amount,unit,note->entries=entries+Entry(category="吃",type=type,amount=amount,unit=unit,note=note)}, entries=entries.filter{it.category=="吃"}, days=days)
                    1 -> DiaperPage(onAdd={type,note->entries=entries+Entry(category="拉",type=type,note=note)}, entries=entries.filter{it.category=="拉"})
                    else -> BathPage(onAdd={note->entries=entries+Entry(category="洗澡",type="洗澡",note=note)}, entries=entries.filter{it.category=="洗澡"})
                }
            }
            if(showProfile) ProfileDialog(baby,{baby=it;showProfile=false},{showProfile=false})
        }
    }
}

@Composable fun ProfileDialog(baby:Baby,onSave:(Baby)->Unit,onDismiss:()->Unit) {
    var name by remember { mutableStateOf(baby.name) }; var date by remember { mutableStateOf(baby.birthDate) }; var sex by remember { mutableStateOf(baby.sex) }
    var bh by remember { mutableStateOf(baby.birthHeight) }; var bw by remember { mutableStateOf(baby.birthWeight) }; var h by remember { mutableStateOf(baby.height) }; var w by remember { mutableStateOf(baby.weight) }
    AlertDialog(onDismissRequest=onDismiss,title={Text("宝宝资料")},text={Column(verticalArrangement=Arrangement.spacedBy(8.dp)) {
        Field("昵称",name){name=it}; Field("出生日期 YYYY-MM-DD",date){date=it}; Field("性别",sex){sex=it}; Field("出生身高 cm",bh){bh=it}; Field("出生体重 g",bw){bw=it}; Field("当前身高 cm",h){h=it}; Field("当前体重 g",w){w=it}
    }},confirmButton={TextButton(onClick={ if(runCatching{LocalDate.parse(date)}.isSuccess) onSave(Baby(name,date,sex,bh,bw,h,w)) }){Text("保存")}},dismissButton={TextButton(onClick=onDismiss){Text("取消")}})
}
@Composable fun Field(label:String,value:String,onChange:(String)->Unit){ OutlinedTextField(value,onChange,label={Text(label)},singleLine=true,modifier=Modifier.fillMaxWidth()) }

@Composable fun FeedingPage(onAdd:(String,String,String,String)->Unit,entries:List<Entry>,days:Long) {
    var type by remember { mutableStateOf("Formula 奶粉") }; var amount by remember { mutableStateOf("") }; var note by remember { mutableStateOf("") }
    Column(verticalArrangement=Arrangement.spacedBy(8.dp)) {
        Text("喂养记录",style=MaterialTheme.typography.titleLarge)
        Row(horizontalArrangement=Arrangement.spacedBy(6.dp)) { listOf("Breastfeeding 亲喂","Breastmilk 母乳","Formula 奶粉").forEach { TextButton(onClick={type=it}){Text(if(type==it) "✓ $it" else it)} } }
        Field(if(type.startsWith("Breastfeeding")) "时长（分钟）" else "奶量（mL）",amount){amount=it}; Field("备注",note){note=it}
        Button(onClick={onAdd(type,amount,if(type.startsWith("Breastfeeding"))"分钟" else "mL",note);amount="";note=""},modifier=Modifier.fillMaxWidth()){Text("记录本次喂养")}
        Text("喂养量参考（非医疗指令）",style=MaterialTheme.typography.titleMedium)
        Text(feedingAdvice(days)); Text("按宝宝饥饿/饱足信号、体重增长和医生建议调整；母乳亲喂无法准确换算奶量。")
        EntryList(entries)
    }
}
fun feedingAdvice(days:Long):String = when {
    days < 7 -> "出生第1周：通常按需喂养，常见每天约8–12次。奶量逐日增加，遵循产科/儿科指导。"
    days < 30 -> "1个月内：多为按需喂养。若瓶喂，单次量差异较大，记录实际摄入并关注尿布和体重。"
    days < 180 -> "1–6个月：母乳通常按需；配方奶量因月龄、体重和个体而异，不建议仅按年龄固定目标。"
    else -> "6个月以上：辅食逐步加入，奶仍是重要营养来源。请依据月龄、成长曲线及儿科建议安排。"
}
@Composable fun DiaperPage(onAdd:(String,String)->Unit,entries:List<Entry>) { var type by remember { mutableStateOf("尿 Pee") }; var note by remember { mutableStateOf("") }; Column(verticalArrangement=Arrangement.spacedBy(8.dp)){Text("尿布记录",style=MaterialTheme.typography.titleLarge); Row { listOf("尿 Pee","便便 Poop","尿+便 Both","换尿不湿 Change").forEach{TextButton(onClick={type=it}){Text(if(type==it)"✓ $it" else it)} } }; Field("备注（颜色、状态等）",note){note=it}; Button(onClick={onAdd(type,note);note=""},modifier=Modifier.fillMaxWidth()){Text("记录尿布")}; EntryList(entries) } }
@Composable fun BathPage(onAdd:(String)->Unit,entries:List<Entry>) { var note by remember { mutableStateOf("") }; Column(verticalArrangement=Arrangement.spacedBy(8.dp)){Text("洗澡记录",style=MaterialTheme.typography.titleLarge); Field("备注（用品/皮肤情况）",note){note=it}; Button(onClick={onAdd(note);note=""},modifier=Modifier.fillMaxWidth()){Text("记录现在洗澡")}; EntryList(entries) } }
@Composable fun EntryList(entries:List<Entry>) { Text("记录历史 (${entries.size})",style=MaterialTheme.typography.titleMedium); LazyColumn { items(entries.reversed()){e->Card(Modifier.fillMaxWidth().padding(vertical=4.dp)){Column(Modifier.padding(12.dp)){Text(e.type);Text(e.time.replace("T"," "));if(e.amount.isNotBlank())Text("${e.amount} ${e.unit}");if(e.note.isNotBlank())Text(e.note)}}} } }
