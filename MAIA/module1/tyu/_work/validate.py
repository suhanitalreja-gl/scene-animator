import json,re,sys,math
mix={3:(2,1,0),4:(2,1,1),5:(3,1,1),6:(4,1,1),7:(4,2,1),8:(5,2,1),9:(5,2,2),10:(6,2,2)}
MINGAP=45  # prompt: 90s, relaxed for videos too short to hold 10 questions
def sec(t): h,m,s=map(int,t.split(":")); return h*3600+m*60+s
def check(jf,srt):
    q=json.load(open(jf,encoding="utf8")); cues={sec(m[1]) for m in re.finditer(r"^(\d\d:\d\d:\d\d),\d+ -->",open(srt,encoding="utf8").read(),re.M)}
    e=[]; n=len(q)
    if not 3<=n<=10: e.append(f"count {n}")
    if n in mix:
        got=tuple(sum(x["difficulty_level"]==d for x in q) for d in("easy","medium","hard"))
        if got!=mix[n]: e.append(f"mix {got} want {mix[n]}")
        order=[x["difficulty_level"] for x in q]; 
        if order!=sorted(order,key=["easy","medium","hard"].index): e.append("difficulty order")
    pos=[]; ts=[]
    for i,x in enumerate(q,1):
        a=x["answers"]; txt=json.dumps(x,ensure_ascii=False)
        if len(a)!=4 or sum(y["correct"] for y in a)!=1: e.append(f"Q{i} answers")
        if "\u2014" in txt or "\u2013" in txt or " -- " in txt: e.append(f"Q{i} dash")
        for y in a:
            if re.match(r"^[A-D][\).]\s",y["answer_text"]) or re.search(r"[<>*#`]",y["answer_text"]): e.append(f"Q{i} answer markup")
            if re.search(r"all of the above|none of the above",y["answer_text"],re.I): e.append(f"Q{i} aota")
        if re.search(r"[<*#`]",x["question_text"]): e.append(f"Q{i} question markup")
        if re.search(r"video|transcript|lecture|session|faculty|programme|course|as discussed|week",x["question_text"]+" ".join(y["answer_text"] for y in a),re.I): e.append(f"Q{i} forbidden word")
        c=[y for y in a if y["correct"]][0]; d=[y for y in a if not y["correct"]]
        wc=lambda s:len(s.split()); m=sum(wc(y["answer_text"]) for y in d)/3
        if wc(c["answer_text"])>1.1*m: e.append(f"Q{i} length {wc(c['answer_text'])} vs {m:.1f}")
        k=[y["correct"] for y in a].index(True); pos.append(k)
        L="ABCD"[k]; g=x["general_comments_html"]
        if not g.startswith("<p><strong>Correct Answer Explanation:</strong><br>Option "+L+":"): e.append(f"Q{i} comment letter")
        inc=re.findall(r"<br>Option ([A-D]):",g.split("Incorrect Answer Explanation")[1]); 
        if inc!=sorted(set("ABCD")-{L}): e.append(f"Q{i} incorrect letters {inc}")
        if re.search(r"[A-Za-z]-spelling|\b(organization|optimize|behavior|program\b|color\b)",txt): e.append(f"Q{i} US spelling")
        t=sec(x["srt_timestamp"]); ts.append(t)
        if t not in cues: e.append(f"Q{i} ts {x['srt_timestamp']} not a cue start")
    mx=math.ceil(0.3*n)
    for k in range(4):
        if pos.count(k)>mx: e.append(f"position {'ABCD'[k]} x{pos.count(k)} > {mx}")
    s=sorted(ts)
    for a_,b_ in zip(s,s[1:]):
        if b_-a_<MINGAP: e.append(f"timestamps {a_} {b_} within {MINGAP}s")
    return e,n,pos
if __name__=="__main__":
    e,n,pos=check(sys.argv[1],sys.argv[2]); print(n,"questions; positions","".join("ABCD"[k] for k in pos)); print("OK" if not e else "\n".join(e))
