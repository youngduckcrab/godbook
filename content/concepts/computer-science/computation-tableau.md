---
title: 계산표와 국소 규칙
title_en: Computation Tableaux and the Local Rule
aliases: [계산표, 국소 규칙, 튜링 기계의 계산표, 계산표의 줄, computation tableau, tableau of a Turing machine, local rule]
kind: lemma
field: computer-science
msc: ["68Q15", "68Q04"]
level: undergrad
summary: 테이프가 하나인 튜링 기계의 계산을 시각마다 한 줄씩 적은 표에서, 다음 줄의 칸 하나는 앞 줄의 왼쪽, 가운데, 오른쪽 세 칸만으로 정해진다. 표의 폭이 입력의 길이와 걸음 수보다 크면 첫 줄과 이 규칙이 표 전체를 정하고, 마지막 줄만 보면 기계가 어떤 상태로 멈췄는지 알 수 있다.
requires: [turing-machine, time-and-space-of-a-turing-machine, well-ordering-principle, prime-number, double-counting, mathematical-induction]
proof: full
sources:
  - ref: barak-introduction-tcs
    loc: "lec_07_other_models.md:490 (증명의 핵심), 506 (#configtmdef), 540–547 (#nextstepfunctionlem 과 증명의 생각), 1309 (#nextstepfunctionlemex)"
    checked: original
    note: "칸마다 글자와, 머리가 있으면 상태를 함께 적는 것과 세 칸이 다음 칸을 정한다는 진술이 이 항목의 (1)과 같다. 출처는 증명을 연습문제로 남기고 생각만 적으며, 줄의 바깥은 머리가 없는 빈칸으로 본다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:26811 (def:tableau), 26928 (def:window), 26937 (lem:windows), 27206–27213 (창의 폭), 27243–27246 (연습문제)"
    checked: original
    note: "출처는 비결정 기계의 계산 가지 하나를 양 끝을 # 로 두른 격자로 적고, 상태를 글자와 다른 칸에 둔다. 그래서 두 줄 여섯 칸의 창이 맞는지를 묻는다. 이 항목은 결정 기계만 다루고 상태와 글자를 한 칸에 적어, 다음 칸을 함수의 값으로 얻는다. 반례 '폭이 걸음 수보다 작은 경우'는 표 전체의 폭을 줄인 것이고, 창의 폭을 줄이면 안 된다는 출처의 주의와 연습문제는 칸 하나를 정하는 데 볼 칸의 개수에 대한 것이다."
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "Komplexität, 02_komplexitaet.tex:1199–1290 (Satz von Cook 의 증명. 1262 부터 네 칸의 규칙, 1282 부터 계산의 행렬)"
    checked: original
    note: "출처도 앞 줄의 세 칸과 다음 줄의 한 칸으로 된 네 칸의 규칙을 쓴다. 기계가 정해진 걸음 뒤에 머리를 제자리에 두고 끝나는 상태가 하나라고 가정하지만, 이 항목에는 그런 가정이 없고 멈춘 뒤의 줄은 되풀이된다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/CookLevin/Tableau.lean:13–60 (설명), 72 (Var), 93–154 (절들)"
    checked: original
    note: "출처는 테이프가 여럿인 기계의 상태, 머리의 자리, 칸의 글자를 저마다 변수로 두고 걸음을 절로 적는다. 이 항목은 테이프 하나의 칸에 상태까지 함께 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
튜링 기계, 배치, 테이프, 머리, 걸음, 다음 배치 $M(c)$, 처음 배치 $I_M(x)$, 자료 글자, 멈춘 시각은 [[turing-machine|튜링 기계]]의 것이고, 수용 상태와 수는 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 것이다.

$M = (1, \Gamma, Q, q_0, H, \delta)$를 테이프가 하나인 튜링 기계라 하자. 길이 $1$인 열을 그 값으로 적어 전이함수를 $\delta(q, g) = (q', g', \mu)$로 쓴다($q, q' \in Q$, $g, g' \in \Gamma$, $\mu \in \{-1, 0, 1\}$). 배치도 $c = (q, \tau, p)$로 쓴다. $q$는 상태, $\tau$는 테이프, $p$는 머리의 자리이다.

**칸의 내용.** $Q$의 가장 큰 원소에 $1$을 더한 정수를 $\nu$라 하자. $\nu \notin Q$이고 $\nu$는 "머리가 없다"는 표시로 쓴다.
$$
\Delta = (Q \cup \{\nu\}) \times \Gamma
$$
로 둔다. $\Delta$는 원소가 $(|Q| + 1)|\Gamma|$개인 유한집합이다. $y \in Q$인 $(y, g) \in \Delta$를 **머리 칸**, $(\nu, g)$를 **머리 없는 칸**이라 한다. $\Delta$의 원소는 정수의 순서쌍이고 튜링 기계의 글자로 쓰지 않는다. 이 항목에서 $\Delta$의 원소를 늘어놓은 것은 유한집합에 값을 갖는 함수일 뿐이다. $e = (\nu, \square)$로 둔다.

배치 $c = (q, \tau, p)$와 정수 $j$에 대하여 $\operatorname{cell}_c(j) \in \Delta$를 다음으로 정한다.
$$
\operatorname{cell}_c(j) =
\begin{cases}
(q, \tau(j)) & (j = p) \\
(\nu, \tau(j)) & (j \ge 0,\ j \ne p) \\
e & (j < 0)
\end{cases}
$$

**국소 규칙.** 함수 $F : \Delta \times \Delta \times \Delta \to \Delta$를 다음으로 정하고 $M$의 **국소 규칙**(local rule)이라 한다. $F(l, a, r)$에서 $l$은 왼쪽, $a$는 가운데, $r$는 오른쪽 칸이다.
- (가) $a = (y, g)$가 머리 칸이고 $\delta(y, g) = (q', g', \mu)$이면, $\mu = 0$일 때 $F(l, a, r) = (q', g')$이고 $\mu \ne 0$일 때 $F(l, a, r) = (\nu, g')$이다.
- (나) $a = (\nu, g)$이고 $l$이 $\delta(l) = (q', g', 1)$인 머리 칸이면 $F(l, a, r) = (q', g)$이다.
- (다) $a = (\nu, g)$이고 (나)의 경우가 아니며 $r$가 $\delta(r) = (q', g', -1)$인 머리 칸이면 $F(l, a, r) = (q', g)$이다.
- (라) $a = (\nu, g)$이고 (나)와 (다)의 경우가 아니면 $F(l, a, r) = (\nu, g)$이다.

**줄.** $W \ge 1$이 정수일 때 $\{0, 1, \dots, W - 1\}$에서 $\Delta$로 가는 함수를 폭 $W$인 **줄**이라 한다. $0 \le j < W$에서 값이 $\operatorname{cell}_c(j)$인 줄을 $\operatorname{line}_W(c)$로 쓴다. 폭 $W$인 줄 $a$에 대하여, $j < 0$과 $j \ge W$에서 $a(j) = e$로 정하고, $0 \le j < W$에서 값이 $F(a(j-1), a(j), a(j+1))$인 폭 $W$인 줄을 $F_W(a)$로 쓴다.

**계산표.** $x$를 $M$의 자료 글자의 단어, $n = |x|$, $T \ge 0$을 수, $W \ge 1$을 정수라 하고 $M^t(I_M(x)) = (q^t, \tau^t, p^t)$로 쓴다. 여기서 $t$는 번호이다. $0 \le t \le T$, $0 \le j < W$에서
$$
a_{t,j} = \operatorname{cell}_{M^t(I_M(x))}(j)
$$
인 배열을 $x$에서 시작한 $M$의, 시각 $T$까지의 폭 $W$인 **계산표**(computation tableau)라 한다. 시각 $t$의 줄은 $\operatorname{line}_W(M^t(I_M(x)))$이다.

다음이 성립한다.

1. (국소 규칙) $M$의 모든 배치 $c$와 모든 정수 $j$에서 다음이 성립한다.
   $$
   \begin{aligned}
   &\operatorname{cell}_{M(c)}(j) \\
   &= F\bigl(\operatorname{cell}_c(j-1), \operatorname{cell}_c(j), \\
   &\qquad\ \operatorname{cell}_c(j+1)\bigr)
   \end{aligned}
   $$
2. (유한한 폭) $c = (q, \tau, p)$가 $p < W$이고 $j \ge W$인 모든 $j$에서 $\tau(j) = \square$인 배치이면, $\operatorname{line}_W(M(c)) = F_W(\operatorname{line}_W(c))$이다. 이런 배치 $c$는 $\operatorname{line}_W(c)$에서 하나로 정해진다.
3. (충분한 폭) $W > n$이고 $W > T$이면, $0 \le t \le T$인 모든 $t$에서 $M^t(I_M(x))$는 (2)의 가정을 만족한다. 예를 들어 $W = n + T + 1$이면 된다.
4. (첫 줄) $W > n$이면 다음이 성립한다.
   $$
   \begin{aligned}
   a_{0,0} &= (q_0, {\blacktriangleright}), \\
   a_{0,j} &= (\nu, x(j)) & &(1 \le j \le n), \\
   a_{0,j} &= (\nu, \square) & &(n < j < W)
   \end{aligned}
   $$
5. (첫 줄과 규칙이 표를 정한다) $W > n$이고 $W > T$라 하자. $0 \le t \le T$마다 폭 $W$인 줄 $b_t$가 있어 $b_0$이 (4)의 첫 줄이고 $0 \le t < T$에서 $b_{t+1} = F_W(b_t)$이면, 모든 $t$와 $j$에서 $b_t(j) = a_{t,j}$이다. 거꾸로 계산표의 줄들은 이 조건을 만족한다.
6. (표에서 읽는 것) $W > n$이고 $W > T$, $0 \le t \le T$라 하자.
   - (i) 시각 $t$의 줄에 머리 칸은 정확히 하나 있다. 그것은 $a_{t,p^t} = (q^t, \tau^t(p^t))$이다.
   - (ii) $M$이 $I_M(x)$에서 시각 $h \le t$에 멈추면, 시각 $h$부터 $T$까지의 줄은 모두 같다.
   - (iii) $q \in H$라 하자. $M$이 $I_M(x)$에서 $t$걸음 안에 멈추고 멈춘 상태가 $q$인 것은 정확히, $a_{t,j} = (q, g)$인 $0 \le j < W$와 $g \in \Gamma$가 있을 때이다. 특히 $M$에 수용 상태 $q_+$와 거부 상태가 정해져 있으면, $M$이 $x$를 $T$걸음 안에 수용하는 것은 정확히 시각 $T$의 줄에 첫째 성분이 $q_+$인 칸이 있을 때이다.
:::

:::english
Turing machines, configurations, tapes, heads, steps, the next configuration $M(c)$, the initial configuration $I_M(x)$, data letters and the halting time are as in "Turing Machine"; accepting states and numbers are as in "Time and Space of a Turing Machine".

Let $M = (1, \Gamma, Q, q_0, H, \delta)$ be a Turing machine with one tape. Writing a sequence of length $1$ as its value, we write the transition function as $\delta(q, g) = (q', g', \mu)$ ($q, q' \in Q$, $g, g' \in \Gamma$, $\mu \in \{-1, 0, 1\}$). A configuration is likewise written $c = (q, \tau, p)$, where $q$ is the state, $\tau$ the tape and $p$ the position of the head.

**Contents of cells.** Let $\nu$ be the integer obtained by adding $1$ to the largest element of $Q$. Then $\nu \notin Q$, and $\nu$ is used as the mark for "no head here". Put
$$
\Delta = (Q \cup \{\nu\}) \times \Gamma.
$$
$\Delta$ is a finite set with $(|Q| + 1)|\Gamma|$ elements. An element $(y, g) \in \Delta$ with $y \in Q$ is called a **head cell**, and $(\nu, g)$ is called a **headless cell**. The elements of $\Delta$ are ordered pairs of integers and are not used as letters of Turing machines. In this entry an arrangement of elements of $\Delta$ is merely a function with values in a finite set. Put $e = (\nu, \square)$.

For a configuration $c = (q, \tau, p)$ and an integer $j$, define $\operatorname{cell}_c(j) \in \Delta$ by
$$
\operatorname{cell}_c(j) =
\begin{cases}
(q, \tau(j)) & (j = p) \\
(\nu, \tau(j)) & (j \ge 0,\ j \ne p) \\
e & (j < 0).
\end{cases}
$$

**The local rule.** Define a function $F : \Delta \times \Delta \times \Delta \to \Delta$ as follows and call it the **local rule** of $M$. In $F(l, a, r)$, $l$ is the left cell, $a$ the middle cell and $r$ the right cell.
- (a) If $a = (y, g)$ is a head cell and $\delta(y, g) = (q', g', \mu)$, then $F(l, a, r) = (q', g')$ when $\mu = 0$ and $F(l, a, r) = (\nu, g')$ when $\mu \ne 0$.
- (b) If $a = (\nu, g)$ and $l$ is a head cell with $\delta(l) = (q', g', 1)$, then $F(l, a, r) = (q', g)$.
- (c) If $a = (\nu, g)$, case (b) does not apply, and $r$ is a head cell with $\delta(r) = (q', g', -1)$, then $F(l, a, r) = (q', g)$.
- (d) If $a = (\nu, g)$ and neither (b) nor (c) applies, then $F(l, a, r) = (\nu, g)$.

**Lines.** For an integer $W \ge 1$, a function from $\{0, 1, \dots, W - 1\}$ to $\Delta$ is called a **line** of width $W$. The line whose value at $0 \le j < W$ is $\operatorname{cell}_c(j)$ is written $\operatorname{line}_W(c)$. For a line $a$ of width $W$, put $a(j) = e$ for $j < 0$ and $j \ge W$, and write $F_W(a)$ for the line of width $W$ whose value at $0 \le j < W$ is $F(a(j-1), a(j), a(j+1))$.

**The computation tableau.** Let $x$ be a word of data letters of $M$, $n = |x|$, $T \ge 0$ a number and $W \ge 1$ an integer, and write $M^t(I_M(x)) = (q^t, \tau^t, p^t)$. Here $t$ is an index. The array with
$$
a_{t,j} = \operatorname{cell}_{M^t(I_M(x))}(j)
$$
for $0 \le t \le T$, $0 \le j < W$ is called the **computation tableau** of width $W$ of $M$ started on $x$, up to time $T$. The line at time $t$ is $\operatorname{line}_W(M^t(I_M(x)))$.

The following hold.

1. (Local rule) For every configuration $c$ of $M$ and every integer $j$ the following holds.
   $$
   \begin{aligned}
   &\operatorname{cell}_{M(c)}(j) \\
   &= F\bigl(\operatorname{cell}_c(j-1), \operatorname{cell}_c(j), \\
   &\qquad\ \operatorname{cell}_c(j+1)\bigr)
   \end{aligned}
   $$
2. (Finite width) If $c = (q, \tau, p)$ is a configuration with $p < W$ and $\tau(j) = \square$ for all $j \ge W$, then $\operatorname{line}_W(M(c)) = F_W(\operatorname{line}_W(c))$. Such a configuration $c$ is uniquely determined by $\operatorname{line}_W(c)$.
3. (Sufficient width) If $W > n$ and $W > T$, then $M^t(I_M(x))$ satisfies the hypothesis of (2) for every $t$ with $0 \le t \le T$. For example, $W = n + T + 1$ suffices.
4. (The first line) If $W > n$, the following holds.
   $$
   \begin{aligned}
   a_{0,0} &= (q_0, {\blacktriangleright}), \\
   a_{0,j} &= (\nu, x(j)) & &(1 \le j \le n), \\
   a_{0,j} &= (\nu, \square) & &(n < j < W)
   \end{aligned}
   $$
5. (The first line and the rule determine the tableau) Let $W > n$ and $W > T$. If for each $0 \le t \le T$ there is a line $b_t$ of width $W$ such that $b_0$ is the first line in (4) and $b_{t+1} = F_W(b_t)$ for $0 \le t < T$, then $b_t(j) = a_{t,j}$ for all $t$ and $j$. Conversely, the lines of the computation tableau satisfy this condition.
6. (What the tableau shows) Let $W > n$, $W > T$ and $0 \le t \le T$.
   - (i) The line at time $t$ contains exactly one head cell. It is $a_{t,p^t} = (q^t, \tau^t(p^t))$.
   - (ii) If $M$ started from $I_M(x)$ halts at time $h \le t$, then the lines from time $h$ to time $T$ are all equal.
   - (iii) Let $q \in H$. $M$ started from $I_M(x)$ halts within $t$ steps in the state $q$ if and only if there are $0 \le j < W$ and $g \in \Gamma$ with $a_{t,j} = (q, g)$. In particular, if an accepting state $q_+$ and a rejecting state of $M$ are specified, $M$ accepts $x$ within $T$ steps if and only if the line at time $T$ contains a cell whose first component is $q_+$.
:::

## 직관

경기장에서 파도타기를 하는 관중을 떠올려 봅시다. 한 사람이 다음 순간에 일어설지는 자기와 양옆 사람만 보면 압니다. 경기장 전체를 볼 필요가 없습니다. 튜링 기계의 계산도 그렇습니다. 머리는 한 걸음에 한 칸만 움직이고 자기가 있는 칸만 고칩니다. 그래서 다음 순간에 칸 $j$에 무엇이 있을지는 지금 칸 $j - 1$, $j$, $j + 1$만 보면 압니다.

이 말이 맞으려면 칸에 글자만 적어서는 안 됩니다. 머리가 어디 있는지, 상태가 무엇인지도 표에서 보여야 합니다. 그래서 머리가 있는 칸에는 글자 옆에 상태를 함께 적습니다. 나머지 칸에는 "머리가 없다"는 표시 $\nu$를 적습니다. 이렇게 하면 배치 하나가 줄 하나가 되고, 계산 전체는 줄을 시각 차례로 쌓은 네모난 표가 됩니다.

국소 규칙 $F$는 네 가지 경우뿐입니다. 머리가 있던 칸은 새 글자로 바뀌고, 머리가 떠났으면 상태가 지워집니다. 머리가 없던 칸은 글자가 그대로이고, 왼쪽의 머리가 오른쪽으로 오거나 오른쪽의 머리가 왼쪽으로 오면 새 상태가 적힙니다. $F$는 기계 $M$에서만 정해지고 입력 $x$나 시각 $t$, 칸 $j$에는 달려 있지 않습니다. 이 점이 가장 중요합니다. 아무리 긴 계산이라도 크기가 정해진 규칙 하나를 되풀이한 것입니다.

테이프는 끝이 없지만 표는 유한해야 합니다. $T$걸음 안에는 머리가 칸 $T$보다 멀리 갈 수 없으므로, 폭이 입력의 길이와 $T$보다 크면 바깥에는 늘 머리 없는 빈칸만 있습니다. 왼쪽 바깥도 똑같이 $e$로 둡니다. 왼쪽 끝 기호에서는 머리가 왼쪽으로 가지 않으므로 칸 $-1$에 머리가 올 일이 없습니다.

기계가 $T$보다 일찍 멈춰도 따로 할 일이 없습니다. 멈춤 상태에서는 전이함수가 아무것도 바꾸지 않아서 같은 줄이 되풀이됩니다. 그래서 언제 멈췄는지 몰라도 마지막 줄만 보면 수용했는지 알 수 있습니다.

## 증명

:::idea
한 걸음에서 바뀌는 것은 머리가 있던 칸의 글자, 머리의 자리, 상태뿐이다. 칸 $j$를 머리의 자리 $p$에서 본 위치에 따라 $j = p$, $j = p + 1$, $j = p - 1$, 나머지로 나누어 $F$의 정의와 맞춘다. 나머지는 이 규칙을 시각에 대해 되풀이하고, 머리가 한 걸음에 한 칸씩만 간다는 것으로 폭을 잡는 일이다.
:::

:::hint[1. M(c) 의 칸을 식으로 적기]
$c = (q, \tau, p)$이고 $\delta(q, \tau(p)) = (q', g', \mu)$일 때 $M(c)$의 칸 $j$의 첫째 성분이 $q'$인 $j$는 어느 것인가? 둘째 성분이 $c$에서와 다를 수 있는 $j$는 어느 것인가?
:::

:::hint[2. 칸 -1 과 칸 W]
$p = 0$이면 $\mu$의 값으로 무엇이 가능한가? 머리가 칸 $W - 1$에서 오른쪽으로 가도 (2)의 등식이 폭 $W$ 안에서 성립하는 까닭은 무엇인가?
:::

:::hint[3. 멈춘 상태 읽기]
시각 $t$의 상태가 멈춤 상태이면 멈춘 시각은 $t$ 이하이다. 멈춘 시각의 상태와 시각 $t$의 상태는 같은가?
:::

:::proof
[[turing-machine|튜링 기계]]의 번호는 "TM"을 붙여 인용하고, 전이함수의 세 조건은 "TM의 (가)", "TM의 (나)", "TM의 (다)"로 적는다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다. $q_0 \in Q$이고 $Q$는 정수의 유한집합이므로 [[well-ordering-principle|정렬 원리]]의 (4)에 의해 $Q$의 가장 큰 원소가 있고 $\nu$가 정해진다. $\Delta$의 원소의 개수는 [[double-counting|두 가지로 세기]]의 (4)에 의한다.

**(1)** $c = (q, \tau, p)$, $g = \tau(p)$, $\delta(q, g) = (q', g', \mu)$라 하자. $M(c) = (q', \tau', p + \mu)$이고, $\tau'(p) = g'$이며 $j \ge 0$, $j \ne p$이면 $\tau'(j) = \tau(j)$이다. TM (1)에 의해 $M(c)$는 배치이므로 $p + \mu \ge 0$이다. $\bar{\tau}(j)$를 $j \ge 0$이면 $\tau(j)$, $j < 0$이면 $\square$라 하자. 그러면 $\operatorname{cell}_c(j)$의 둘째 성분은 $\bar{\tau}(j)$이고, 첫째 성분은 $j = p$이면 $q$, 아니면 $\nu$이다. 마찬가지로 $\operatorname{cell}_{M(c)}(j)$의 첫째 성분은 $j = p + \mu$이면 $q'$, 아니면 $\nu$이고, 둘째 성분은 $j = p$이면 $g'$, 아니면 $\bar{\tau}(j)$이다. $l = \operatorname{cell}_c(j - 1)$, $a = \operatorname{cell}_c(j)$, $r = \operatorname{cell}_c(j + 1)$로 두고 경우를 나눈다.

$j = p$인 경우. $a = (q, g)$는 머리 칸이고 $F$의 (가)이다. $\mu = 0$이면 $F(l, a, r) = (q', g')$이고 $p + \mu = j$이므로 $\operatorname{cell}_{M(c)}(j)$도 $(q', g')$이다. $\mu \ne 0$이면 두 값이 모두 $(\nu, g')$이다.

$j = p + 1$인 경우. $a = (\nu, \bar{\tau}(j))$이고 $l = (q, g)$는 머리 칸이다. $\mu = 1$이면 (나)에 의해 $F(l, a, r) = (q', \bar{\tau}(j))$이고, $p + \mu = j$이므로 $\operatorname{cell}_{M(c)}(j)$와 같다. $\mu \ne 1$이면 (나)가 아니고, $r = \operatorname{cell}_c(p + 2)$는 머리 칸이 아니므로 (다)도 아니다. (라)에 의해 값은 $(\nu, \bar{\tau}(j))$이고, $p + \mu \ne j$이므로 $\operatorname{cell}_{M(c)}(j)$와 같다.

$j = p - 1$인 경우. $a = (\nu, \bar{\tau}(j))$이고 $l = \operatorname{cell}_c(p - 2)$는 머리 칸이 아니며 $r = (q, g)$는 머리 칸이다. $\mu = -1$이면 (다)에 의해 $F(l, a, r) = (q', \bar{\tau}(j))$이고, $p + \mu = j$이므로 $\operatorname{cell}_{M(c)}(j)$와 같다. $\mu \ne -1$이면 (라)에 의해 값은 $(\nu, \bar{\tau}(j))$이고, $p + \mu \ne j$이므로 $\operatorname{cell}_{M(c)}(j)$와 같다. $p = 0$이면 $j = -1$인데, 이때는 $p + \mu \ge 0$에서 $\mu \ne -1$이므로 뒤의 경우이다.

$j$가 $p - 1$, $p$, $p + 1$이 아닌 경우. $l$, $a$, $r$는 모두 머리 칸이 아니므로 (라)에 의해 값은 $(\nu, \bar{\tau}(j))$이다. $\mu \in \{-1, 0, 1\}$이므로 $j \ne p + \mu$이고, $\operatorname{cell}_{M(c)}(j)$도 $(\nu, \bar{\tau}(j))$이다.

**(2)** $a = \operatorname{line}_W(c)$라 하자. $j < 0$이면 $\operatorname{cell}_c(j) = e$이다. $j \ge W$이면 $j \ne p$이고 $\tau(j) = \square$이므로 역시 $\operatorname{cell}_c(j) = e$이다. 따라서 줄의 바깥에서 $e$로 정한 $a(j)$는 모든 정수 $j$에서 $\operatorname{cell}_c(j)$와 같다. $0 \le j < W$에서 (1)을 쓰면 $F_W(a)(j) = \operatorname{cell}_{M(c)}(j)$이다. $M(c)$의 머리가 칸 $W$에 있어도 이 등식은 성립한다.

$p$는 $a(j)$가 머리 칸인 하나뿐인 $0 \le j < W$이고, $q$는 그 칸의 첫째 성분이다. $\tau(j)$는 $0 \le j < W$이면 $a(j)$의 둘째 성분이고 $j \ge W$이면 $\square$이다. 그러므로 $c$는 $a$에서 정해진다.

**(3)** 처음 머리의 자리가 $0$이므로 TM (3)의 (i)에 의해 $p^t \le t \le T < W$이다. $j \ge W$이면 $j > T \ge t$이고 $j > n$이므로 TM (3)의 (iii)에 의해 $\tau^t(j) = \square$이다. $n, T \ge 0$이므로 $n + T + 1$은 $n$보다도 $T$보다도 크다.

**(4)** $I_M(x)$의 상태는 $q_0$, 머리의 자리는 $0$이고 테이프는 칸 $0$에 ${\blacktriangleright}$, $1 \le j \le n$인 칸 $j$에 $x(j)$, 나머지 칸에 $\square$가 적힌 것이다. $\operatorname{cell}$의 정의에 넣으면 된다.

**(5)** 계산표의 시각 $t$의 줄을 $a_t$로 쓰자. (4)에 의해 $a_0$은 첫 줄이고, $0 \le t < T$이면 (3)에 의해 $M^t(I_M(x))$에 (2)를 쓸 수 있으므로 $a_{t+1} = F_W(a_t)$이다. 이것이 뒤의 말이다. 앞의 말은 $t$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $b_0 = a_0$이고, $t < T$에서 $b_t = a_t$이면 $b_{t+1} = F_W(b_t) = F_W(a_t) = a_{t+1}$이다.

**(6)** (i) (3)에 의해 $0 \le p^t < W$이고, $\operatorname{cell}$의 정의에 의해 시각 $t$의 줄에서 첫째 성분이 $Q$의 원소인 칸은 $j = p^t$뿐이다.

(ii) TM (2)의 (i)에 의해 $s \ge h$이면 $M^s(I_M(x)) = M^h(I_M(x))$이다.

(iii) $a_{t,j} = (q, g)$인 $j$와 $g$가 있다는 것은 $q \in Q$이므로 (i)에 의해 $q^t = q$라는 것과 같다. $M$이 시각 $h \le t$에 상태 $q$로 멈추면 (ii)와 같은 까닭으로 $q^t = q^h = q$이다. 거꾸로 $q^t = q \in H$이면 $M^t(I_M(x))$가 멈춤 배치이므로 멈춘 시각 $h$가 있고 $h \le t$이다. 다시 TM (2)의 (i)에 의해 $q^h = q^t = q$이다. 마지막 말은 $t = T$, $q = q_+$로 쓴 것이다.
:::

## 예시와 반례

:::example[마지막 글자가 1 인지 보는 기계의 계산표]
자료 글자가 $0$, $1$이고 상태가 $1$, $2$, $3$, $4$인 기계를 봅시다. 처음 상태는 $1$, 수용 상태는 $2$, 거부 상태는 $3$입니다. 전이표는 다음과 같습니다.

| 상태 | 읽은 글자 | 다음 상태 | 쓰는 글자 | 움직임 |
|---|---|---|---|---|
| $1$ | ${\blacktriangleright}$, $0$, $1$ | $1$ | 그대로 | $1$ |
| $1$ | $\square$ | $4$ | $\square$ | $-1$ |
| $4$ | $1$ | $2$ | $1$ | $0$ |
| $4$ | ${\blacktriangleright}$, $0$, $\square$ | $3$ | 그대로 | $0$ |

입력 $01$에서 $T = 5$, $W = 6$인 계산표는 다음과 같습니다. 머리 없는 칸 $(\nu, g)$는 글자 $g$만 적었습니다. $\nu = 5$입니다.

| $t$ | 칸 $0$ | 칸 $1$ | 칸 $2$ | 칸 $3$ | 칸 $4$ | 칸 $5$ |
|---|---|---|---|---|---|---|
| $0$ | $(1, {\blacktriangleright})$ | $0$ | $1$ | $\square$ | $\square$ | $\square$ |
| $1$ | ${\blacktriangleright}$ | $(1, 0)$ | $1$ | $\square$ | $\square$ | $\square$ |
| $2$ | ${\blacktriangleright}$ | $0$ | $(1, 1)$ | $\square$ | $\square$ | $\square$ |
| $3$ | ${\blacktriangleright}$ | $0$ | $1$ | $(1, \square)$ | $\square$ | $\square$ |
| $4$ | ${\blacktriangleright}$ | $0$ | $(4, 1)$ | $\square$ | $\square$ | $\square$ |
| $5$ | ${\blacktriangleright}$ | $0$ | $(2, 1)$ | $\square$ | $\square$ | $\square$ |

시각 $4$의 칸 $2$는 시각 $3$의 칸 $1$, $2$, $3$에서 정해집니다. 가운데는 머리 없는 $1$이고, 왼쪽에는 머리가 없으며, 오른쪽은 $\delta(1, \square) = (4, \square, -1)$인 머리 칸입니다. $F$의 (다)에 의해 $(4, 1)$입니다. 마지막 줄에 첫째 성분이 $2$인 칸이 있으므로 기계는 $01$을 $5$걸음 안에 수용합니다.
:::

:::example[빈 단어와 T = 0]
$x = \varepsilon$이면 $n = 0$이고 첫 줄은 $(q_0, {\blacktriangleright})$ 뒤에 $(\nu, \square)$만 이어집니다. $T = 0$이면 $W = 1$로도 충분하고, 그때 표는 칸 하나 $(q_0, {\blacktriangleright})$입니다. 처음 상태 $q_0$이 수용 상태이면 이 칸 하나로 수용했다는 것을 읽을 수 있습니다. 처음 상태가 멈춤 상태인 기계는 시각 $0$에 멈추기 때문입니다. 그때 $T$를 키우면 같은 줄이 되풀이됩니다.
:::

:::counterexample[폭이 걸음 수보다 작은 경우]
앞의 기계와 입력 $01$에서 $T = 5$, $W = 3$으로 두면 $W > n = 2$이지만 $W > T$가 아닙니다. 첫 줄에서 시작해 $F_3$을 되풀이하면 시각 $2$까지는 앞의 표를 폭 $3$으로 자른 것과 같습니다. 시각 $2$의 머리 칸 $(1, 1)$은 칸 $2$에 있고 오른쪽으로 움직이므로, 시각 $3$의 줄에는 머리 칸이 없습니다. 그 뒤로는 규칙의 (라)만 쓰여 같은 줄이 되풀이됩니다. 기계는 $01$을 수용하지만 이 배열에는 상태 $2$가 나오지 않습니다. 줄 밖으로 나간 머리는 돌아오지 않는 것입니다.
:::

:::counterexample[글자만 적은 표]
칸에 글자만 적고 머리의 자리와 상태를 적지 않으면 세 칸이 다음 칸을 정하지 못합니다. 어떤 상태에서 $0$을 읽으면 $1$로 바꾸고 멈추는 기계가 그 상태에 있고, 칸 $j - 1$, $j$, $j + 1$의 글자가 모두 $0$이라고 합시다. 머리가 칸 $j$에 있으면 다음 글자는 $1$이고, 머리가 다른 칸에 있으면 다음 글자는 $0$입니다. 세 글자는 같은데 다음 글자가 다릅니다.
:::

## 확인 질문

:::check[앞의 예에서 시각 1 의 칸 1 은 어느 세 칸과 규칙의 어느 경우로 정해질까요?]
시각 $0$의 칸 $0$, $1$, $2$인 $(1, {\blacktriangleright})$, $(\nu, 0)$, $(\nu, 1)$입니다. 왼쪽이 $\delta(1, {\blacktriangleright}) = (1, {\blacktriangleright}, 1)$인 머리 칸이므로 (나)에 의해 $(1, 0)$입니다.
:::

:::check[국소 규칙 F 는 세 칸이 모두 머리 칸인 경우에도 값이 정해져 있습니다. 계산표에 그런 세 칸이 나올까요?]
나오지 않습니다. $\operatorname{cell}_c$의 정의에 의해 배치 하나에 머리 칸은 하나뿐입니다. $F$를 모든 세 칸에서 정한 것은 정의역을 유한집합 $\Delta \times \Delta \times \Delta$ 전체로 두어 다루기 쉽게 하려는 것이고, 어느 배치에서도 나란히 나오지 않는 세 칸에서의 값은 무엇으로 정해도 (1)이 성립합니다.
:::

:::check[시각 T 의 줄에 멈춤 상태가 적힌 칸이 없으면 무엇을 알 수 있을까요?]
$M$이 $T$걸음 안에 멈추지 않았다는 것입니다. $T$걸음 안에 어떤 상태 $q \in H$로 멈췄다면 (6)의 (iii)에 의해 첫째 성분이 $q$인 칸이 있어야 합니다. 더 기다리면 멈추는지는 이 표만으로 알 수 없습니다.
:::
