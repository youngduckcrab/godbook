---
title: 테이프 하나로 흉내 내기
title_en: Simulating Many Tapes with One
aliases: [한 테이프 기계, 트랙, 여러 테이프를 하나로, 한 테이프 모의, single-tape Turing machine, tracks, multitape to single-tape]
kind: theorem
field: computer-science
msc: ["68Q04", "68Q15"]
level: undergrad
proof: full
summary: 테이프가 여러 개인 튜링 기계가 하는 일은 테이프가 하나인 기계도 한다. 멈추는지, 어느 상태로 멈추는지, 마지막 테이프에서 읽는 단어가 무엇인지가 모두 같고, 걸음 수는 많아야 제곱의 상수배로 늘며, 쓰는 칸은 거의 늘지 않는다. 입력이 여러 개이면 구분하는 글자로 이은 단어 하나를 입력으로 받는다.
requires: [turing-machine, time-and-space-of-a-turing-machine, building-turing-machines, turing-machine-examples, formal-language, prime-number, well-ordering-principle, mathematical-induction]
sources:
  - ref: cutesurtr-theory-of-computation-notes
    loc: "Robustness: Multitape, Nondeterministic, and Enumerators, theory-of-computation-notes.tex:16252 (Multitape collapses to one tape); Measuring Time; Big-O and the Class TIME, 24250 (Multitape simulation costs at most a square)"
    checked: original
    note: "출처는 테이프들의 내용을 구분하는 글자로 이어 한 테이프에 늘어놓고, 머리가 있는 글자에 점을 찍는다. 이 항목은 한 칸에 테이프마다의 글자를 겹쳐 적는다."
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "Grundlagen, Turingmaschinen, 01_berechenbarkeit.tex:155–168 (Äquivalenz von Einband- und Mehrband-TM)"
    checked: original
    note: "출처의 증명은 테이프 하나를 2k 개의 트랙으로 나누어 k 개의 트랙에 글자를, k 개의 트랙에 머리의 자리를 적는다고 적는다. 이 항목의 겹쳐 적기도 같다."
  - ref: afp-cook-levin
    loc: "Oblivious_2_Tape.thy:1 (Existence of two-tape oblivious Turing machines), 140 (Encoding multiple tapes into one), 424 (Construction of the simulator Turing machine), 7615 (Shrinking the Turing machine to two tapes)"
    checked: original
    note: "출처는 테이프가 여러 개인 기계를 테이프가 둘인 기계로 흉내 내며, 테이프마다의 글자와 머리의 자리를 나타내는 표시를 묶어 한 글자로 만들어 한 칸에 적는다. 한 칸에 겹쳐 적는 것이 이 항목과 같다. 출처의 목적은 머리의 움직임이 입력의 길이로만 정해지는 기계를 얻는 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
튜링 기계, 자료 글자, 처음 배치 $I_M$, 멈춘 시각, $\operatorname{tape}$, $\operatorname{out}$은 [[turing-machine|튜링 기계]]의 것이고, 입력 알파벳, 시간 안에 계산하고 결정한다는 것, 쓴 칸의 수 $u_i(t)$, 입력을 고치지 않는다는 것과 그때의 공간은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 것이다. 단어는 [[formal-language|언어와 언어의 연산]]의 것이다. $0$ 이상인 정수를 수라 한다.

$M = (k, \Gamma, Q, q_0, H, \delta)$가 튜링 기계라 하자. 그러면 테이프가 $1$개이고 멈춤 상태의 집합이 $H$, 처음 상태가 $H$의 원소가 아니며, $M$의 자료 글자를 모두 자료 글자로 갖는 튜링 기계 $M_1$이 있어, $M$의 자료 글자의 모든 단어 $x$에서 다음이 성립한다. $n = |x|$이다.

1. (멈춤) $M_1$이 $I_{M_1}(x)$에서 멈추는 것은 정확히 $M$이 $I_M(x)$에서 멈출 때이고, 그때 두 기계의 멈춘 상태가 같다.
2. (출력) $M$이 $I_M(x)$에서 멈추고 그때의 마지막 테이프가 $\tau_k$이면, $M_1$이 멈출 때의 테이프는 $\operatorname{tape}(\operatorname{out}(\tau_k))$이다.
3. (시간) $M$이 $I_M(x)$에서 시각 $h$에 멈추면, $M_1$은 $I_{M_1}(x)$에서 $(2k + 5)(n + h + 1)^2$걸음 안에 멈춘다.
4. (칸) $M$이 $I_M(x)$에서 시각 $h$에 멈추고 $u_1(h), \dots, u_k(h)$ 가운데 가장 큰 것이 $s$이면, $M_1$이 멈출 때까지 쓴 칸의 수는 $n + 2$와 $s + 1$ 가운데 크거나 같은 쪽 이하이다. 특히 $M$이 입력을 고치지 않고 시각 $h$까지 쓴 공간이 $S$이면 $n + S + 3$ 이하이다.

입력이 여러 개일 때는 다음이 성립한다.

5. (구분하는 글자) $1 \le r \le k$이고 $A_1, \dots, A_r$는 $M$의 자료 글자로 된 입력 알파벳, $B$는 이들을 모두 포함하는 입력 알파벳이라 하자. $c \in B$는 어느 $A_i$의 원소도 아니고, $q_* \in H$라 하자. 테이프가 $1$개이고 멈춤 상태의 집합이 $H$, 처음 상태가 $H$의 원소가 아니며 $B$의 원소를 자료 글자로 갖는 기계 $M_2$가 있어 다음이 성립한다. $y \in B^*$이고 $m = |y|$라 하자.
   - (i) $y = x_1 c x_2 c \cdots c x_r$($x_i \in A_i^*$)이면, $M_2$가 $I_{M_2}(y)$에서 멈추는 것은 정확히 $M$이 $I_M(x_1, \dots, x_r)$에서 멈출 때이고, 그때 멈춘 상태가 같고 $M_2$의 테이프는 $\operatorname{tape}(\operatorname{out}(\tau_k))$이다. $M$의 멈춘 시각이 $h$이면 $M_2$는 $(2k + 7)(3m + h + 5)^2$걸음 안에 멈춘다. $M$이 테이프마다 쓴 칸의 수가 $s$ 이하이면 $M_2$가 쓴 칸의 수는 $m + 3$과 $s + 1$ 가운데 크거나 같은 쪽 이하이다.
   - (ii) $y$가 이 꼴이 아니면 $M_2$는 $(2k + 7)(2m + 3)^2$걸음 안에 상태 $q_*$로 멈춘다. 이때 쓴 칸의 수는 $m + 3$ 이하이다.
6. (결정과 계산) $T$는 수에서 수로 가는 함수라 하자.
   - (i) $M$이 언어 $L \subseteq A^*$를 $T$ 시간 안에 결정하면 $M_1$은 $L$을 $(2k + 5)(n + T(n) + 1)^2$ 시간 안에 결정한다. $M$이 $f : A^* \to B^*$를 $T$ 시간 안에 계산하면 $M_1$은 $f$를 같은 시간 안에 계산한다. $T$가 다항식으로 유계이면 이 시간도 다항식으로 유계이다.
   - (ii) (5)에서 $M$이 $R \subseteq A_1^* \times \cdots \times A_r^*$를 $T$ 시간 안에 결정하고 $q_*$가 거부 상태이며, $a \le b$이면 늘 $T(a) \le T(b)$라 하자. 그러면 $M_2$는 $B$ 위의 언어 $\{x_1 c \cdots c x_r : (x_1, \dots, x_r) \in R\}$을 $(2k + 7)(3m + T(m) + 5)^2$ 시간 안에 결정한다. 여기서 $m$은 입력의 길이이다.
:::

:::english
Turing machines, data letters, initial configurations $I_M$, halting times, $\operatorname{tape}$ and $\operatorname{out}$ are as in "Turing machine"; input alphabets, computing and deciding within a time, the number $u_i(t)$ of cells used, machines that do not change their input and their space are as in "time and space of a Turing machine". Words are as in "languages and operations on languages". Integers $\ge 0$ are called numbers.

Let $M = (k, \Gamma, Q, q_0, H, \delta)$ be a Turing machine. Then there is a Turing machine $M_1$ with $1$ tape, set of halting states $H$, initial state not in $H$, and all data letters of $M$ among its data letters, such that the following hold for all words $x$ of data letters of $M$. Here $n = |x|$.

1. (Halting) $M_1$ halts from $I_{M_1}(x)$ exactly when $M$ halts from $I_M(x)$, and then the two machines halt in the same state.
2. (Output) If $M$ halts from $I_M(x)$ with last tape $\tau_k$, then the tape of $M_1$ when it halts is $\operatorname{tape}(\operatorname{out}(\tau_k))$.
3. (Time) If $M$ halts from $I_M(x)$ at time $h$, then $M_1$ halts from $I_{M_1}(x)$ within $(2k + 5)(n + h + 1)^2$ steps.
4. (Cells) If $M$ halts from $I_M(x)$ at time $h$ and the largest of $u_1(h), \dots, u_k(h)$ is $s$, then the number of cells $M_1$ uses until it halts is at most the larger of $n + 2$ and $s + 1$. In particular, if $M$ does not change its input and the space used up to time $h$ is $S$, it is at most $n + S + 3$.

For several inputs the following hold.

5. (A separating letter) Let $1 \le r \le k$, let $A_1, \dots, A_r$ be input alphabets of data letters of $M$, and let $B$ be an input alphabet containing them all. Let $c \in B$ belong to none of the $A_i$, and let $q_* \in H$. There is a machine $M_2$ with $1$ tape, set of halting states $H$, initial state not in $H$, and the elements of $B$ among its data letters, such that the following hold. Let $y \in B^*$ and $m = |y|$.
   - (i) If $y = x_1 c x_2 c \cdots c x_r$ with $x_i \in A_i^*$, then $M_2$ halts from $I_{M_2}(y)$ exactly when $M$ halts from $I_M(x_1, \dots, x_r)$, and then the halting states are the same and the tape of $M_2$ is $\operatorname{tape}(\operatorname{out}(\tau_k))$. If the halting time of $M$ is $h$, then $M_2$ halts within $(2k + 7)(3m + h + 5)^2$ steps. If $M$ uses at most $s$ cells on each tape, then $M_2$ uses at most as many cells as the larger of $m + 3$ and $s + 1$.
   - (ii) If $y$ is not of this form, then $M_2$ halts in state $q_*$ within $(2k + 7)(2m + 3)^2$ steps, and the number of cells used is at most $m + 3$.
6. (Deciding and computing) Let $T$ be a function from numbers to numbers.
   - (i) If $M$ decides a language $L \subseteq A^*$ in time $T$, then $M_1$ decides $L$ in time $(2k + 5)(n + T(n) + 1)^2$. If $M$ computes $f : A^* \to B^*$ in time $T$, then $M_1$ computes $f$ in the same time. If $T$ is polynomially bounded, so is this time.
   - (ii) In (5), let $M$ decide $R \subseteq A_1^* \times \cdots \times A_r^*$ in time $T$, let $q_*$ be the rejecting state, and let $T(a) \le T(b)$ whenever $a \le b$. Then $M_2$ decides the language $\{x_1 c \cdots c x_r : (x_1, \dots, x_r) \in R\}$ over $B$ in time $(2k + 7)(3m + T(m) + 5)^2$, where $m$ is the length of the input.
:::

## 직관

투명한 종이 띠 $k$장에 적힌 것을 한 장에 옮긴다고 생각해 봅시다. 띠들을 나란히 겹쳐 놓으면 칸 $j$마다 글자가 $k$개 보입니다. 이 $k$개를 한 글자로 치면 테이프 하나로 충분합니다. 글자의 종류는 많아지지만 여전히 유한 개입니다. 머리가 $k$개라는 것은 "여기에 $i$번째 머리가 있다"는 표시를 글자에 함께 적어 해결합니다.

문제는 머리들이 서로 멀리 떨어져 있을 수 있다는 것입니다. 기계 하나의 머리는 하나뿐이므로, $M$의 한 걸음을 흉내 내려면 왼쪽 끝에서 오른쪽 끝까지 가면서 표시된 글자들을 읽어 상태에 모으고, 돌아오면서 표시된 곳을 고칩니다. 쓰인 부분의 길이가 $n + h$쯤이므로 한 걸음에 왕복 $2(n + h)$쯤이 들고, $h$걸음이면 제곱쯤이 됩니다.

예를 들어 $k = 2$이고 두 테이프가 $\operatorname{tape}(01)$, $\operatorname{tape}(1)$이며 머리의 자리가 $2$와 $1$이면, 겹쳐 적은 테이프는 다음과 같습니다. 점을 찍은 것이 머리가 있는 글자입니다.

| 칸 | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| 테이프 $1$의 글자 | | $0$ | $\dot{1}$ | |
| 테이프 $2$의 글자 | | $\dot{1}$ | $\square$ | |
| $M_1$의 글자 | ${\blacktriangleright}$ | 한 글자 | 한 글자 | $\square$ |

칸 $0$은 ${\blacktriangleright}$라서 표시를 적을 수 없습니다. 칸 $0$에 있는 머리들은 상태에 기억합니다.

## 증명

:::idea
한 칸에 $k$개의 글자와 머리의 표시를 겹쳐 적는다. $M$의 한 걸음마다 오른쪽으로 훑으며 읽고 왼쪽으로 훑으며 고친다. 겹쳐 적은 구간의 길이는 $n$과 머리가 지금까지 간 가장 먼 자리 가운데 큰 쪽이다.
:::

:::hint
왼쪽으로 훑으며 고칠 때, 왼쪽으로 가는 머리의 표시는 상태에 들고 다음 칸에 적으면 된다. 오른쪽으로 가는 머리의 표시는 어떻게 하면 좋을까?
:::

:::hint
입력이 여러 개이면 먼저 테이프가 $k + 1$개인 기계로 입력을 나누고, 그 기계를 한 테이프로 옮긴다.
:::

:::proof
정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다.

**$M_1$의 글자.** $g_i \in \Gamma - \{{\blacktriangleright}\}$와 $e_i \in \{0, 1\}$로 된 $(g_1, \dots, g_k; e_1, \dots, e_k)$를 **겹친 글자**라 한다. $M_1$의 글자의 집합은 $\Gamma$와 겹친 글자 전체의 합집합이다. 겹친 글자와 아래에 나오는 상태는 [[turing-machine|튜링 기계]]의 마지막 문단대로, $\Gamma$의 원소와 $H$의 원소를 그대로 두는 단사로 옮긴 정수를 뜻한다. 특히 겹친 글자는 $\square$도 ${\blacktriangleright}$도 아니다. 모든 $g_i = \square$, 모든 $e_i = 0$인 겹친 글자도 $\square$와 다른 글자이다.

$(q, \tau, p)$가 $M$의 배치이고, 모든 $i$에서 $p_i \le K$이며 $j > K$이면 $\tau_i(j) = \square$인 수 $K$에 대하여, 다음 테이프를 $\langle \tau, p \rangle_K$로 쓴다. 칸 $0$에 ${\blacktriangleright}$가 있고, $1 \le j \le K$이면 칸 $j$에 $g_i = \tau_i(j)$이고 $p_i = j$일 때만 $e_i = 1$인 겹친 글자가 있고, $j > K$이면 $\square$가 있다. $p_i = 0$인 $i$ 전체의 집합을 $Z(p)$로 쓴다.

**준비.** $M_1$은 칸 $0$에서 오른쪽으로 가면서 글자 $a$를 $(a, \square, \dots, \square; 0, \dots, 0)$으로 바꾸고, $\square$를 만나면 왼쪽으로 한 칸 간 뒤 칸 $0$까지 글자를 바꾸지 않고 돌아오고, ${\blacktriangleright}$를 읽으면 움직이지 않고 상태 $[q_0, \{1, \dots, k\}]$로 간다. 오른쪽으로 $n + 1$걸음, 왼쪽으로 $n + 1$걸음, 마지막에 한 걸음이므로 $2n + 3$걸음이고, 테이프는 $\langle \tau, p \rangle_n$이 된다($\tau$, $p$는 $I_M(x)$의 것). 머리는 칸 $n + 1$까지 간다.

**한 걸음.** $M$의 배치 $(q, \tau, p)$에서 $q \notin H$이고 $M_1$이 상태 $[q, Z(p)]$, 테이프 $\langle \tau, p \rangle_K$, 머리의 자리 $0$이라 하자. $M_1$은 다음과 같이 한다.
- *읽기.* 상태에 글자 $k$개의 열 $a$를 들고 오른쪽으로 간다. 처음에 $a_i = {\blacktriangleright}$로 두고, $e_i = 1$인 글자를 지날 때 $a_i$를 $g_i$로 바꾼다. 칸 $K + 1$에서 $\square$를 읽으면 $a$는 $M$이 읽는 글자의 열이다. $i \in Z(p)$이면 표시를 만나지 않으므로 $a_i = {\blacktriangleright}$ 그대로이다. 여기까지 $K + 1$걸음이다. $\delta(q, a) = (q', b, m)$을 상태에 기억하고 왼쪽으로 한 칸 간다.
- *고치기.* 왼쪽으로 가면서 상태에 집합 $C$를 든다. $C$는 바로 오른쪽 칸에서 왼쪽으로 오는 머리의 번호의 집합이고 처음에는 비어 있다. 칸 $j \ge 1$에서 겹친 글자를 읽으면 $D = \{i : e_i = 1\}$이라 하고, $i \in D$이면 $g_i$를 $b_i$로 바꾸고, $m_i = 0$인 $i \in D$와 $C$의 원소에만 표시를 남긴다. 새 $C$는 $\{i \in D : m_i = -1\}$이다. $\{i \in D : m_i = 1\}$이 비어 있으면 왼쪽으로 한 칸 간다. 비어 있지 않으면 **돌아가기**를 한다. 오른쪽으로 한 칸 가서 그 칸의 글자에 이 번호들의 표시를 더하고(그 칸이 $\square$이면 모든 $g_i = \square$인 겹친 글자로 보고 표시를 적는다), 왼쪽으로 한 칸 돌아와서, 글자를 바꾸지 않고 왼쪽으로 한 칸 더 간다. 이미 고친 칸을 다시 고치지는 않는다.
- *칸 $0$.* ${\blacktriangleright}$를 읽으면 $Z' = C \cup \{i \in Z(p) : m_i = 0\}$으로 둔다. $\{i \in Z(p) : m_i = 1\}$이 비어 있으면 움직이지 않고 상태 $[q', Z']$으로 간다. 비어 있지 않으면 오른쪽으로 한 칸 가서 칸 $1$에 이 번호들의 표시를 더하고(칸 $1$이 $\square$이면, 곧 $K = 0$이면 모든 $g_i = \square$인 겹친 글자로 보고 표시를 적는다), 왼쪽으로 한 칸 돌아오면서 상태 $[q', Z']$으로 간다.

$i \in Z(p)$이면 $a_i = {\blacktriangleright}$이므로 $b_i = {\blacktriangleright}$이고 $m_i \ge 0$이다. $i \notin Z(p)$이면 $b_i \ne {\blacktriangleright}$이다. 따라서 $M$의 다음 배치를 $(q', \tau', p')$이라 하면, 끝난 뒤의 상태는 $[q', Z(p')]$, 머리의 자리는 $0$이고 테이프는 $\langle \tau', p' \rangle_{K'}$이다. 여기서 $K'$은 $K$와 $p'_1, \dots, p'_k$ 가운데 가장 큰 것이고 $K$ 또는 $K + 1$이다.

걸음 수를 센다. 읽기에 $K + 1$걸음, 왼쪽으로 돌아서는 데 $1$걸음, 칸 $K, \dots, 1$에서 $K$걸음과 돌아가기마다 $2$걸음, 칸 $0$에서 $1$걸음 또는 $2$걸음이다. 칸 $0$에서 $2$걸음이 드는 것은 $m_i = 1$인 $i \in Z(p)$가 있을 때이고, 칸 $j \ge 1$에서 돌아가기를 하는 것은 $m_i = 1$이고 $p_i = j$인 $i$가 있을 때이므로, 칸 $0$의 추가 $1$걸음과 돌아가기의 추가 걸음을 모두 더해도 $2k$ 이하이다. 합은 $2K + 3 + 2k$ 이하이다. 머리는 칸 $K + 1$까지만 간다.

**마무리.** $q \in H$일 때의 상태 $[q, Z]$에서, $M_1$은 오른쪽으로 가면서 겹친 글자를 $g_k$로 바꾸다가, $g_k = \square$인 글자를 처음 만나면 그 뒤로는 겹친 글자를 모두 $\square$로 바꾼다. $\square$를 읽으면 움직이지 않고 상태 $q$로 가서 멈춘다. 겹친 구간이 칸 $K$까지이면 $K + 2$걸음이다. 남은 테이프는 칸 $1$부터 $\tau_k$의 첫 $\square$ 앞까지의 글자가 있고 나머지는 $\square$이므로 $\operatorname{tape}(\operatorname{out}(\tau_k))$이다.

**(1), (2)** $M$의 $t$걸음 뒤의 배치를 $c_t = (q^t, \tau^t, p^t)$라 하자($t$는 번호이다). 준비와 한 걸음의 결과에 의해, $q^0, \dots, q^{t-1}$이 모두 $H$의 원소가 아니면 $M_1$은 어떤 시각에 상태 $[q^t, Z(p^t)]$, 머리의 자리 $0$, 테이프 $\langle \tau^t, p^t \rangle_{K_t}$인 배치에 이른다. 여기서 $K_t$는 $n$과 $p_i^s$($1 \le i \le k$, $0 \le s \le t$) 가운데 가장 큰 것이다. 이것은 $t$에 대한 [[mathematical-induction|귀납법]]이다. $M$이 시각 $h$에 멈추면 $t = h$에서 마무리를 하고 상태 $q^h$로 멈춘다. $M$이 멈추지 않으면 $M_1$은 모든 $t$에서 이런 배치를 지나고, 한 걸음마다 적어도 한 걸음이 들며 이 배치들의 상태는 $H$의 원소가 아니므로, [[turing-machine|튜링 기계]]의 (2)에 의해 멈추지 않는다.

**(3)** 튜링 기계의 (3)의 (i)에 의해 $p_i^s \le s$이므로 $t \le h$에서 $K_t \le n + h$이다. $X = n + h + 1$이라 하자. 걸음 수는
$$
\begin{aligned}
&(2n + 3) \\
&\quad + h(2(n + h) + 2k + 3) \\
&\quad + (n + h + 2)
\end{aligned}
$$
이하이다. $2n + 3 \le 3X$, $n + h + 2 \le 2X$이고, $2(n + h) + 2k + 3 \le (2k + 3) X$이므로 합은
$$
\begin{aligned}
&(5 + (2k + 3)h) X \\
&\quad \le (2k + 5)(h + 1) X \\
&\quad \le (2k + 5) X^2
\end{aligned}
$$
이하이다.

**(4)** $M_1$의 머리는 준비에서 칸 $n + 1$까지, 한 걸음과 마무리에서 칸 $K_t + 1$까지 간다($t \le h$). $K_h$는 $n$과 $s - 1$ 가운데 크거나 같은 쪽이고 $K_t \le K_h$이다. 따라서 쓴 칸의 수는 $n + 2$와 $s + 1$ 가운데 크거나 같은 쪽 이하이다. $M$이 입력을 고치지 않으면 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 (4)의 (iv)에 의해 $u_1(h) \le n + 2$이고, $i \ge 2$이면 $u_i(h) \le S$이므로 $s + 1$은 $n + 3$과 $S + 1$ 가운데 크거나 같은 쪽 이하이다.

**(5)** 테이프가 $k + 1$개인 다음 기계 $P$를 만든다. 멈춤 상태는 $g$와 $e$이고, 말하지 않은 테이프에서는 읽은 글자를 그대로 쓰고 움직이지 않는다.
- 첫 걸음에 모든 머리를 오른쪽으로 한 칸 옮기고 상태 $s_1$로 간다.
- 상태 $s_i$($1 \le i \le r$)에서 테이프 $1$의 글자가 $a \in A_i$이면 테이프 $i + 1$에 $a$를 쓰고 두 머리를 오른쪽으로 한 칸 옮기고 $s_i$에 머문다. $c$이고 $i < r$이면 테이프 $1$의 머리만 오른쪽으로 옮기고 $s_{i+1}$로 간다. $\square$이고 $i = r$이면 움직이지 않고 상태 $b$로 간다. 나머지 경우에는 움직이지 않고 $e$로 멈춘다.
- 상태 $b$에서 테이프 $2, \dots, k + 1$의 머리가 모두 ${\blacktriangleright}$를 읽으면 움직이지 않고 $g$로 멈춘다. 아니면 이 가운데 ${\blacktriangleright}$를 읽지 않는 머리만 왼쪽으로 한 칸 옮기고 $b$에 머문다.

$y = x_1 c \cdots c x_r$이면($c$가 $A_i$의 원소가 아니므로 이렇게 쓰는 방법은 하나이다) $P$는 $m + 2$걸음 뒤에 상태 $b$에 있고, $1 \le i \le r$이면 테이프 $i + 1$은 $\operatorname{tape}(x_i)$이고 그 머리는 칸 $|x_i| + 1$에, $r < i \le k$이면 머리가 칸 $1$에 있다. $N$을 $|x_1|, \dots, |x_r|$ 가운데 가장 큰 것이라 하면 $N + 2$걸음을 더 들여 테이프 $2, \dots, k + 1$의 머리가 모두 칸 $0$인 배치로 상태 $g$에서 멈춘다. $N \le m$이므로 $P$의 걸음 수는 $2m + 4$ 이하이다. $y$가 이 꼴이 아니면 $P$는 맞지 않는 첫 글자나 입력의 끝에서 $m + 2$걸음 안에 $e$로 멈춘다.

$\sigma(i) = i + 1$로 [[building-turing-machines|튜링 기계 이어 붙이기]]의 (7)의 (i)의 $M^\sigma$를 글자의 집합이 $\Gamma \cup B$가 되도록 만들고, 상자가 $P$와 $M^\sigma$이고 출구의 집합이 $H$인 흐름표를 잡는다. $P$가 $g$로 멈추면 $M^\sigma$로, $e$로 멈추면 $q_*$로 가고, $M^\sigma$가 $q \in H$로 멈추면 $q$로 간다. $P$의 처음 상태는 멈춤 상태가 아니므로 (∗)가 성립한다. 상자의 이름과 출구가 겹치지 않도록 상자의 번호는 $H$의 원소가 아닌 정수로 잡는다(이름을 바꾸어도 같은 말이다). 이어 붙이기의 (1)이 주는 기계를 $\hat{M}$이라 하자. $P$가 $g$로 멈춘 배치에서 테이프 $2, \dots, k + 1$과 그 머리는 $I_M(x_1, \dots, x_r)$의 테이프 $1, \dots, k$와 그 머리와 같으므로, 튜링 기계의 (5)에 의해 $\hat{M}$은 그 뒤로 $M$과 같은 상태로 멈추거나 $M$과 함께 멈추지 않고, 마지막 테이프도 $M$의 것과 같다. 멈춘 시각은 $h + 2m + 4$ 이하이다.

$M_2$를 $\hat{M}$에 대한 (1)–(4)의 한 테이프 기계로 둔다. $\hat{M}$의 테이프는 $k + 1$개이므로 (3)에 의해 걸음 수는 $(2k + 7)(m + (h + 2m + 4) + 1)^2$ 이하이다. $\hat{M}$이 테이프 $1$에서 쓴 칸은 $m + 2$개, 다른 테이프에서 쓴 칸은 $m + 2$와 $s$ 가운데 크거나 같은 쪽 이하이므로 칸의 수는 (4)에서 나온다. $y$가 바른 꼴이 아니면 $\hat{M}$은 $m + 2$걸음 안에 $q_*$로 멈추고 테이프마다 $m + 2$칸 이하를 쓰므로, (3)과 (4)에서 (ii)가 나온다.

**(6)** (i) (1), (2), (3)에서 $h \le T(n)$으로 두면 된다. $M_1$의 마지막 테이프는 하나뿐인 테이프이고 $\operatorname{out}(\operatorname{tape}(u)) = u$이다. 마지막 문장은 튜링 기계의 시간과 공간의 (2)에서 나온다. (ii) $y = x_1 c \cdots c x_r$이면 $(x_1, \dots, x_r)$의 길이는 $m - (r - 1) \le m$이므로 $h \le T(m)$이고, (5)의 (i)을 쓴다. $y$가 이 꼴이 아니면 (5)의 (ii)에 의해 거부하고, $2m + 3 \le 3m + T(m) + 5$이다.
:::

## 예시와 반례

:::example[두 테이프로 회문을 판정하는 기계를 한 테이프로]
[[turing-machine-examples|튜링 기계의 예]]의 $M_2$는 회문을 $3n + 4$ 시간 안에 결정하고 테이프가 $2$개입니다. (6)의 (i)이 주는 한 테이프 기계의 시간은 $9(4n + 5)^2$입니다. 같은 항목의 $M_3$은 처음부터 한 테이프로 만들었고 $1 + \frac{(n+1)(n+2)}{2}$걸음이었습니다. 둘 다 $n$의 이차식입니다. 정리는 어느 기계에나 쓸 수 있는 대신 상수가 큽니다.
:::

:::example[입력 둘을 쉼표로 잇기]
$A_1 = A_2 = \{0, 1\}$이고 $c$를 쉼표(정수 $3$)로 하면 두 단어 $01$과 $\varepsilon$은 $y = 01\mathtt{,}$로, $\varepsilon$과 $01$은 $y = \mathtt{,}01$로 적힙니다. 쉼표가 없는 $01$이나 둘인 $0\mathtt{,}1\mathtt{,}$는 어느 쌍에도 해당하지 않으므로 $M_2$는 $q_*$로 멈춥니다.
:::

:::counterexample[구분하는 글자가 입력에도 나오면]
$c = 1$로 하면 $y = 0\,1\,1\,0$이 $(0, 10)$에서 왔는지 $(01, 0)$에서 왔는지 알 수 없습니다. 두 단어를 $1$로 이으면 둘 다 $0110$이기 때문입니다. 그래서 (5)는 $c$가 $A_i$의 원소가 아니라고 가정합니다.
:::

:::counterexample[칸 0 의 머리를 상태에 적지 않으면]
머리가 모두 칸 $0$에 있는 처음 배치에서 겹친 글자에는 표시가 하나도 없습니다. 표시만 보는 기계는 "머리가 칸 $0$에 있다"와 "표시를 잃어버렸다"를 구별하지 못합니다. $Z(p)$를 상태에 두면 오른쪽 끝까지 가서 표시를 못 만난 머리가 ${\blacktriangleright}$를 읽는다는 것을 바르게 알 수 있습니다.
:::

## 확인 질문

:::check[테이프가 3개이고 글자가 □, ▶, 0, 1 인 기계에서 겹친 글자는 몇 가지일까요?]
글자마다 $\square, 0, 1$의 $3$가지와 표시 $2$가지가 있으므로 테이프마다 $6$가지, 모두 $6^3 = 216$가지입니다.
:::

:::check[M 이 시각 0 에 멈추고 입력이 빈 단어이면 M₁ 은 몇 걸음에 멈출까요?]
준비에 $2 \cdot 0 + 3 = 3$걸음, 마무리에 $0 + 2 = 2$걸음이 들어 $5$걸음입니다. (3)의 상한 $(2k + 5) \cdot 1$은 $k = 1$일 때 $7$이므로 상한 안에 있습니다.
:::
