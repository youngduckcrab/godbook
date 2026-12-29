---
title: 비결정적 튜링 기계
title_en: Nondeterministic Turing Machines
aliases: [비결정적 기계, NTIME, 선택 단어, nondeterministic Turing machine, NTM, nondeterministic time, guess and verify]
kind: theorem
field: computer-science
msc: ["68Q15", "68Q10"]
level: undergrad
summary: 걸음마다 두 전이함수 가운데 하나를 골라 쓰는 기계를 비결정적 튜링 기계라 한다. 고르는 방법 가운데 하나라도 수용 상태에 이르면 입력을 수용한다. 이런 기계로 다항 시간에 결정되는 언어의 모임이 증명서로 정의한 NP 와 같다는 것을 증명한다.
requires: [turing-machine, time-and-space-of-a-turing-machine, building-turing-machines, polynomial-time-function, basic-polynomial-time-functions, class-np, formal-language, prime-number, well-ordering-principle, mathematical-induction]
proof: full
sources:
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Classes/NP/GuessVerify.lean:62 (IsVerifier.exists_decidesInTime), 95 (decidableInPolyTime_of_mem_NP); Complexity/Computability/Complexity/Classes/NP/Nondeterministic.lean:89 (mem_iff_exists_checkChoices), 144 (mem_NP_iff_decidableInPolyTime); Complexity/Computability/Machines/Turing/MultiTape/Complexity/Nondeterministic.lean:171 (Accepts), 192 (DecidesInTime); Complexity/Computability/Complexity/Classes/Time.lean:265 (NTIME), 284 (DTIME_subset_NTIME), 357 (mem_NP_iff_exists_mem_NTIME)"
    checked: original
    note: "출처의 기계는 한 배치에서 갈 수 있는 걸음의 집합을 정하고, 갈 곳이 없는 배치도 허용한다. 이 항목은 전이함수 둘로 정의하고, 여러 갈래의 기계를 (2)에서 이 꼴로 바꾼다. 증명서를 먼저 적고 확인한다는 길은 같다. (1)의 (iii)은 DTIME_subset_NTIME, (3)의 (ii)는 mem_NP_iff_decidableInPolyTime, (3)의 (iii)은 mem_NP_iff_exists_mem_NTIME 에 해당한다."
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "01_berechenbarkeit.tex:10, 51 (비결정적 튜링 기계); 02_komplexitaet.tex:21–25 (Zeitbedarf), 36–60 (DTIME, NTIME), 95 (NP)"
    checked: original
    note: "전이를 관계로 정의하고, 시간을 모든 계산이 끝나는 걸음 수로 잰다. NP 를 NTIME(n^k) 들의 합집합으로 정의한다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:24901 (NTIME), 24907–24941 (증명서로 정의한 것과 같음), 16379 (Nondeterministic Turing machine), 16417 (Nondeterminism collapses to determinism)"
    checked: original
    note: "두 정의가 같다는 정리와 증명이 있다. 고른 갈래의 번호를 차례로 적은 단어를 증명서로 삼는 방법이 같다. 16417 행의 정리는 시간을 재지 않고 비결정적 기계를 보통의 기계로 흉내 낸다."
  - ref: afp-cook-levin
    loc: "NP.thy:84–106 (비결정적 기계로 정의한 것과 같다는 설명)"
    checked: original
    note: "증명서로 정의한 NP 가 비결정적 기계로 정의한 것과 같다는 증명의 두 방향을 형식 증명 없이 글로 설명한다. 증명서의 글자를 선택으로 쓰는 것과 증명서를 먼저 고른 뒤 확인하는 것이 (3)의 증명과 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
튜링 기계, 전이함수의 조건 (가), (나), (다), 배치, 다음 배치 $M(c)$, 처음 배치 $I_M$, 자료 글자는 [[turing-machine|튜링 기계]]의 것이고, 입력 알파벳, 수, 다항식으로 유계, 수용 상태와 거부 상태, $\operatorname{DTIME}(T)$는 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 것이다. $\mathsf{NP}$는 [[class-np|증명서와 NP]], 단어는 [[formal-language|언어와 언어의 연산]]의 것이다. $T$는 수에서 수로 가는 함수이다.

**비결정적 튜링 기계.** 묶음 $N = (k, \Gamma, Q, q_0, \{q_+, q_-\}, \delta_0, \delta_1)$이 테이프가 $k$개인 **비결정적 튜링 기계**(nondeterministic Turing machine)라는 것은, $q_+ \ne q_-$이고 $a = 0, 1$에 대하여 $N_a = (k, \Gamma, Q, q_0, \{q_+, q_-\}, \delta_a)$가 튜링 기계라는 것이다. 배치, 멈춤 배치, 처음 배치 $I_N$, 자료 글자는 $N_0$의 것이다($N_1$의 것과 같다). $\{0, 1\}$ 위의 단어 $e$를 **선택 단어**라 하고, 배치 $c$에서 $e$를 따라간 배치 $N^e(c)$를
$$
\begin{aligned}
N^\varepsilon(c) &= c, \\
N^{ea}(c) &= N_a(N^e(c)) \\
&\quad (a \in \{0, 1\})
\end{aligned}
$$
로 정한다. 곧 $i$번째 걸음에서 $e$의 $i$번째 글자가 $a$이면 전이함수 $\delta_a$를 쓴다. 자료 글자의 단어 $x$에 대하여 $N^e(I_N(x))$의 상태가 $q_+$인 $e \in \{0, 1\}^*$가 있으면 $N$이 $x$를 **수용한다**(accepts)고 한다.

**시간.** $A$가 입력 알파벳이고 그 원소가 모두 $N$의 자료 글자이며 $L \subseteq A^*$라 하자. $N$이 $A$ 위의 언어 $L$을 **$T$ 시간 안에 결정한다**는 것은, 모든 $x \in A^*$에 대하여 $|e| = T(|x|)$인 모든 $e \in \{0, 1\}^*$에서 $N^e(I_N(x))$가 멈춤 배치이고, $x \in L$인 것은 정확히 $N$이 $x$를 수용할 때라는 것이다. $L \subseteq A^*$인 입력 알파벳 $A$와 수 $C$, 그리고 $A$ 위의 언어 $L$을 $C \cdot T(n) + C$ 시간 안에 결정하는 비결정적 튜링 기계가 있는 언어 $L$ 전체의 집합을 $\operatorname{NTIME}(T)$로 쓴다.

**갈래가 여럿인 기계.** $b \ge 1$일 때, 전이함수가 $\delta_1, \dots, \delta_b$로 $b$개인 묶음에 대해서도 $e \in \{1, \dots, b\}^*$를 써서 $N^e(c)$, 수용한다, $T$ 시간 안에 결정한다를 같은 문장으로 정한다. 이것을 **갈래가 $b$개인** 기계라 한다.

다음이 성립한다.

1. (선택 단어) $N$은 비결정적 튜링 기계, $c$는 $N$의 배치, $e, e' \in \{0, 1\}^*$라 하자.
   - (i) $N^{ee'}(c) = N^{e'}(N^e(c))$이다. $N^e(c)$가 멈춤 배치이면 $N^{ee'}(c) = N^e(c)$이다.
   - (ii) $N$이 $A$ 위의 언어 $L$을 $T$ 시간 안에 결정하고 $x \in A^*$, $t \ge T(|x|)$이면, $|e| = t$인 모든 $e$에서 $N^e(I_N(x))$는 멈춤 배치이고, $x \in L$인 것은 정확히 $|e| = t$이고 $N^e(I_N(x))$의 상태가 $q_+$인 $e$가 있을 때이다. 특히 모든 $n$에서 $T(n) \le T'(n)$이면 $N$은 $L$을 $T'$ 시간 안에 결정한다.
   - (iii) $\operatorname{DTIME}(T) \subseteq \operatorname{NTIME}(T)$이다.
2. (갈래의 개수) $b \ge 1$이고 $r \ge 1$이 $2^r \ge b$인 수라 하자. 갈래가 $b$개인 기계가 $A$ 위의 언어 $L$을 $T$ 시간 안에 결정하면, $L$을 $r \cdot T(n)$ 시간 안에 결정하는 비결정적 튜링 기계가 있다.
3. ($\mathsf{NP}$) $L \subseteq A^*$라 하자. 다음 셋은 서로 같다.
   - (i) $L \in \mathsf{NP}$이다.
   - (ii) 다항식으로 유계인 함수 $T$와, $A$ 위의 언어 $L$을 $T$ 시간 안에 결정하는 비결정적 튜링 기계가 있다.
   - (iii) $L \in \operatorname{NTIME}(n^d)$인 $d \ge 1$이 있다.
:::

:::english
Turing machines, the conditions (a), (b), (c) on transition functions (labelled (가), (나), (다) in Korean), configurations, the next configuration $M(c)$, the initial configuration $I_M$ and data letters are as in "Turing machine"; input alphabets, numbers, polynomially bounded functions, accepting and rejecting states and $\operatorname{DTIME}(T)$ are as in "time and space of a Turing machine". $\mathsf{NP}$ is as in "certificates and the class NP", and words as in "languages and operations on languages". $T$ is a function from numbers to numbers.

**Nondeterministic Turing machines.** A tuple $N = (k, \Gamma, Q, q_0, \{q_+, q_-\}, \delta_0, \delta_1)$ is a **nondeterministic Turing machine** with $k$ tapes if $q_+ \ne q_-$ and $N_a = (k, \Gamma, Q, q_0, \{q_+, q_-\}, \delta_a)$ is a Turing machine for $a = 0, 1$. Its configurations, halting configurations, initial configurations $I_N$ and data letters are those of $N_0$ (they are the same as those of $N_1$). A word $e$ over $\{0, 1\}$ is called a **choice word**, and the configuration $N^e(c)$ obtained from the configuration $c$ by following $e$ is defined by
$$
\begin{aligned}
N^\varepsilon(c) &= c, \\
N^{ea}(c) &= N_a(N^e(c)) \\
&\quad (a \in \{0, 1\}).
\end{aligned}
$$
That is, the $i$-th step uses the transition function $\delta_a$ if the $i$-th letter of $e$ is $a$. For a word $x$ of data letters, $N$ **accepts** $x$ if there is $e \in \{0, 1\}^*$ such that the state of $N^e(I_N(x))$ is $q_+$.

**Time.** Let $A$ be an input alphabet all of whose elements are data letters of $N$, and let $L \subseteq A^*$. $N$ **decides** the language $L$ over $A$ **in time $T$** if, for all $x \in A^*$, $N^e(I_N(x))$ is a halting configuration for every $e \in \{0, 1\}^*$ with $|e| = T(|x|)$, and $x \in L$ if and only if $N$ accepts $x$. The set of all languages $L$ for which there are an input alphabet $A$ with $L \subseteq A^*$, a number $C$ and a nondeterministic Turing machine deciding the language $L$ over $A$ in time $C \cdot T(n) + C$ is written $\operatorname{NTIME}(T)$.

**Machines with several branches.** For $b \ge 1$ and a tuple with $b$ transition functions $\delta_1, \dots, \delta_b$, the notions $N^e(c)$, accepting, and deciding in time $T$ are defined by the same sentences using $e \in \{1, \dots, b\}^*$. This is called a machine **with $b$ branches**.

The following hold.

1. (Choice words) Let $N$ be a nondeterministic Turing machine, $c$ a configuration of $N$, and $e, e' \in \{0, 1\}^*$.
   - (i) $N^{ee'}(c) = N^{e'}(N^e(c))$. If $N^e(c)$ is a halting configuration, then $N^{ee'}(c) = N^e(c)$.
   - (ii) If $N$ decides the language $L$ over $A$ in time $T$, $x \in A^*$ and $t \ge T(|x|)$, then $N^e(I_N(x))$ is a halting configuration for every $e$ with $|e| = t$, and $x \in L$ if and only if there is $e$ with $|e| = t$ such that the state of $N^e(I_N(x))$ is $q_+$. In particular, if $T(n) \le T'(n)$ for all $n$, then $N$ decides $L$ in time $T'$.
   - (iii) $\operatorname{DTIME}(T) \subseteq \operatorname{NTIME}(T)$.
2. (Number of branches) Let $b \ge 1$ and let $r \ge 1$ be a number with $2^r \ge b$. If a machine with $b$ branches decides the language $L$ over $A$ in time $T$, then there is a nondeterministic Turing machine deciding $L$ in time $r \cdot T(n)$.
3. ($\mathsf{NP}$) Let $L \subseteq A^*$. The following three are equivalent.
   - (i) $L \in \mathsf{NP}$.
   - (ii) There are a polynomially bounded function $T$ and a nondeterministic Turing machine deciding the language $L$ over $A$ in time $T$.
   - (iii) There is $d \ge 1$ with $L \in \operatorname{NTIME}(n^d)$.
:::

## 직관

미로에서 출구를 찾는다고 합시다. 갈림길마다 왼쪽과 오른쪽 가운데 하나를 골라야 합니다. 보통의 기계는 고르는 규칙이 하나로 정해져 있습니다. 비결정적 기계는 두 가지를 모두 허용하고, 고르는 방법 가운데 하나라도 출구에 이르면 "출구가 있다"고 답한 것으로 칩니다. 실제로 이렇게 움직이는 장치를 상상할 필요는 없습니다. "이렇게 고르면 출구에 이르는, 고르는 방법이 있다"라는 말을 기계의 언어로 적은 것뿐입니다.

고른 것을 차례로 적으면 $0$과 $1$의 단어가 됩니다. 이 선택 단어 $e$를 정하면 계산은 하나로 정해집니다. 그래서 비결정적 기계는 "입력 $x$와 단어 $e$를 받아 정해진 대로 움직이는 기계"와 같고, $x$를 수용한다는 것은 "잘 되는 $e$가 있다"입니다. 이것은 증명서의 정의와 같은 모양입니다. 선택 단어가 곧 증명서입니다.

거꾸로 증명서로 정의한 언어를 비결정적 기계로 결정하려면, 먼저 증명서를 한 글자씩 골라 적고 그다음에 적은 것을 확인합니다. 고르는 일은 앞부분에서만 하고 확인은 보통의 기계가 합니다. 몇 글자를 적을지는 미리 $1$의 줄로 적어 두고 하나씩 지나가며 셉니다.

시간은 모든 $e$에 대하여 잽니다. 운이 좋은 선택만 빨리 끝나서는 안 되고, 어떻게 골라도 정해진 시간 안에 끝나야 합니다. 이렇게 정하면 $T$가 어떤 함수인지, 계산할 수 있는 함수인지 따지지 않고도 정의가 됩니다. (3)의 증명에서도 $T$를 계산하지 않고, $T$ 이상이면서 계산하기 쉬운 $Cn^d + C$만 계산합니다.

## 증명

:::idea
선택 단어를 둘째 테이프에 적어 주면 비결정적 기계는 보통의 기계가 되므로, 선택 단어가 증명서이다. 거꾸로 증명서의 글자를 하나씩 골라 적고 검증기를 실행하면 비결정적 기계가 된다.
:::

:::hint
멈춤 배치는 어느 전이함수로도 바뀌지 않는다. 그러니 선택 단어는 뒤로 얼마든지 늘려도 된다.
:::

:::hint
전이함수가 여러 개이면 $0$, $1$을 $r$번 골라 그 가운데 하나를 정하고, 고른 것은 상태로 기억한다.
:::

:::hint
증명서를 고르기 전에 $1^{p(|x|)}$을 빈 테이프에 적어 둔다.
:::

:::proof
[[turing-machine|튜링 기계]]의 번호는 "TM", [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 번호는 "TS", [[building-turing-machines|튜링 기계 이어 붙이기]]의 번호는 "BT", [[polynomial-time-function|다항 시간 함수]]의 번호는 "PF"를 붙여 인용한다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다. 글자와 상태를 정수가 아닌 것으로 적은 것은 [[turing-machine|튜링 기계]]의 마지막 문단에 따라 옮긴 기계를 뜻한다.

**(1)** (i) 첫 식은 $|e'|$에 대한 [[mathematical-induction|귀납법]]이다. $e' = \varepsilon$이면 양쪽이 모두 $N^e(c)$이고, $N^{ee'a}(c) = N_a(N^{ee'}(c)) = N_a(N^{e'}(N^e(c))) = N^{e'a}(N^e(c))$이다. 멈춤 배치는 조건 (다)에 의해 $N_0$으로도 $N_1$로도 바뀌지 않으므로 둘째 말도 귀납법으로 나온다.

(ii) $|e| = t \ge T(|x|)$이면 $e = e_1 e_2$이고 $|e_1| = T(|x|)$이다. $N^{e_1}(I_N(x))$가 멈춤 배치이므로 (i)에 의해 $N^e(I_N(x))$도 그 배치이다. $x \in L$이면 $N^f(I_N(x))$의 상태가 $q_+$인 $f$가 있다. $|f| \ge t$이면 $f$의 처음 $t$글자를 $e$라 하고, $|f| < t$이면 $f$의 뒤에 $0$을 붙여 길이를 $t$로 만든 것을 $e$라 한다. 앞의 경우 $N^e(I_N(x))$는 멈춤 배치이므로 $N^f(I_N(x))$와 같고, 뒤의 경우 $N^f(I_N(x))$가 멈춤 배치이므로 $N^e(I_N(x))$와 같다. 어느 쪽이든 상태가 $q_+$이다. 거꾸로 그런 $e$가 있으면 $N$이 $x$를 수용하므로 $x \in L$이다.

(iii) 테이프가 $k$개이고 전이함수가 $\delta$인 기계가 $L$을 $C \cdot T(n) + C$ 시간 안에 결정하면 $\delta_0 = \delta_1 = \delta$로 둔다. $N^e(c)$는 그 기계로 $|e|$걸음을 간 배치이므로, 이 비결정적 튜링 기계는 $L$을 같은 시간 안에 결정한다.

**(2)** 주어진 기계를 $M$, 그 상태의 집합을 $Q$, 멈춤 상태의 집합을 $H = \{q_+, q_-\}$, 전이함수를 $\delta_1, \dots, \delta_b$라 하자. (1)의 (i)과 (ii)는 $M$에 대해서도 같은 증명으로 성립한다. $0$, $1$의 길이가 $r$인 단어는 $2^r \ge b$개이므로, 이런 단어 전체의 집합에서 $\{1, \dots, b\}$로 가는 전사 $g$가 있다. 기계 $N$의 상태는 $q \in Q - H$와 $|v| < r$인 $v \in \{0, 1\}^*$의 쌍 $(q, v)$와, $h \in H$에 대한 $(h, \varepsilon)$이다. 처음 상태는 $(q_0, \varepsilon)$, 수용 상태와 거부 상태는 $(q_+, \varepsilon)$과 $(q_-, \varepsilon)$이고 테이프와 글자는 $M$과 같다. $q \in Q - H$이고 $a \in \{0, 1\}$일 때 상태 $(q, v)$에서 전이함수 $\delta^N_a$는 다음과 같다.

- $|v| < r - 1$이면 글자와 머리를 그대로 두고 상태를 $(q, va)$로 바꾼다.
- $|v| = r - 1$이면 $\delta_{g(va)}$가 상태 $q$에서 하는 대로 글자를 쓰고 머리를 옮기며, 그 새 상태가 $q'$이면 상태를 $(q', \varepsilon)$으로 바꾼다.

멈춤 상태에서는 아무것도 바꾸지 않는다. 조건 (가)–(다)가 성립한다. $M$의 배치 $c = (q, \tau, p)$에 대하여 $c^* = ((q, \varepsilon), \tau, p)$로 두면, $|v| = r$일 때 $N^v(c^*) = (M^{g(v)}(c))^*$이다. $q \in Q - H$이면 앞의 두 줄에서 나오고, $q \in H$이면 양쪽이 모두 $c^*$이다. 따라서 $|v_1| = \cdots = |v_t| = r$이면 $t$에 대한 귀납법에 의해
$$
\begin{aligned}
&N^{v_1 \cdots v_t}(I_N(x)) \\
&\quad = (M^{g(v_1) \cdots g(v_t)}(I_M(x)))^*
\end{aligned}
$$
이다. $t = T(|x|)$로 두면 길이가 $rt$인 모든 선택 단어에서 멈춤 배치에 이른다. $M$이 $x$를 수용하면 (1)의 (ii)에 의해 길이가 $t$인 $f \in \{1, \dots, b\}^*$로 $q_+$에 이르고, $g$가 전사이므로 $f = g(v_1) \cdots g(v_t)$인 $v_1, \dots, v_t$가 있어 $N$도 $x$를 수용한다. 거꾸로 $N$이 $x$를 수용하면, 길이가 $rt$인 선택 단어로는 언제나 멈추므로 (1)의 (ii)의 증명에서와 같이 길이가 $rt$인 선택 단어로 $(q_+, \varepsilon)$에 이르고, 위의 식에 의해 $M$이 $x$를 수용한다.

**(3)** **(ii)와 (iii)이 같다.** (ii)의 $T$에 대하여 TS (2)의 (iv)의 $C, d \ge 1$로 $T(n) \le Cn^d + C$이므로 (1)의 (ii)에 의해 $L \in \operatorname{NTIME}(n^d)$이다. (iii)이면 어떤 입력 알파벳 $A'$ 위의 언어 $L$에 대하여 (ii)가 성립하므로, 아래의 "(ii)이면 (i)이다"를 $A'$에 써서 $L \in \mathsf{NP}$를 얻고, "(i)이면 (ii)이다"를 $A$에 쓰면 된다.

**(ii)이면 (i)이다.** $N = (k, \Gamma, Q, q_0, \{q_+, q_-\}, \delta_0, \delta_1)$이 $L$을 $T$ 시간 안에 결정하고 $T$가 다항식으로 유계라 하자. TS (2)의 (iv)에 의해 모든 $n$에서 $T(n) \le P(n) = Cn^d + C$인 $C, d \ge 1$이 있다. 테이프가 $k + 1$개인 보통의 튜링 기계 $M$을 만든다. 테이프 $1$에는 $x$, 테이프 $2$에는 선택 단어 $e$가 있고, $N$의 테이프 $1, 2, \dots, k$를 $M$의 테이프 $1, 3, \dots, k + 1$로 한다. 글자의 집합은 $\Gamma \cup \{0, 1\}$, 상태의 집합은 $Q$에 새 상태 $s$를 더한 것이고 처음 상태는 $s$, 수용 상태와 거부 상태는 $q_+$와 $q_-$이다. $M$의 전이함수는 다음과 같다.

- 상태 $s$에서는 글자를 그대로 두고 머리 $2$만 오른쪽으로 한 칸 옮기며 상태를 $q_0$으로 바꾼다.
- 상태가 $q \in Q - \{q_+, q_-\}$이고 머리 $2$가 $a \in \{0, 1\}$을 읽으며 나머지 머리가 $\Gamma$의 글자를 읽으면, 나머지 테이프에서 $\delta_a$가 하는 대로 하고 머리 $2$를 오른쪽으로 한 칸 옮긴다. 테이프 $2$의 글자는 그대로 둔다.
- 상태가 $q \in Q - \{q_+, q_-\}$이고 그 밖의 경우에는 글자와 머리를 그대로 두고 상태를 $q_-$로 바꾼다.

조건 (가)–(다)가 성립한다. $x \in A^*$, $e \in \{0, 1\}^*$이고 $e$의 처음 $j$글자를 $e_j$라 하자. $j \le |e|$에 대한 귀납법에 의해, $N^{e_i}(I_N(x))$가 $i < j$인 모든 $i$에서 멈춤 배치가 아니면, $I_M(x, e)$에서 $1 + j$걸음 뒤 $M$의 상태와 테이프 $2$가 아닌 테이프와 그 머리는 $N^{e_j}(I_N(x))$의 것이고 머리 $2$는 칸 $j + 1$에 있다. $N^{e_j}(I_N(x))$가 멈춤 배치인 $j \le |e|$가 있으면, 그런 가장 작은 $j$에 대하여 $M$은 $1 + j$걸음에 같은 상태로 멈춘다. 그런 $j$가 없으면 $1 + |e|$걸음 뒤에 머리 $2$가 $\square$를 읽고 다음 걸음에 $q_-$로 멈춘다. 어느 경우에나 $|e| + 2$걸음 안에 멈추고, (1)의 (i)에 의해 $M$이 $(x, e)$를 수용하는 것은 정확히 $N^e(I_N(x))$의 상태가 $q_+$일 때이다. 따라서 PF (5)의 (i)에 의해 관계
$$
\begin{aligned}
R_0 = \{&(x, e) \in A^* \times \{0, 1\}^* : \\
&N^e(I_N(x))\text{의 상태는 } q_+\}
\end{aligned}
$$
는 $\mathsf{P}$에 속한다. (1)의 (ii)를 $t = P(|x|)$로 쓰면, $x \in L$인 것은 정확히 $|e| = C|x|^d + C$이고 $R_0(x, e)$인 $e$가 있을 때이다. [[class-np|증명서와 NP]]의 (2)의 (i)에 의해 $L \in \mathsf{NP}$이다.

**(i)이면 (ii)이다.** [[class-np|증명서와 NP]]의 (2)의 (i)에 의해 $\mathsf{P}$에 속하는 $R \subseteq A^* \times \{0, 1\}^*$과 $p(n) = Cn^d + C$($C, d \ge 1$)가 있어, $x \in L$인 것은 정확히 $|y| = p(|x|)$이고 $R(x, y)$인 $y$가 있을 때이다. PF (5)의 (i)에 의해 $R$을 다항식으로 유계인 시간 안에 결정하는 기계 $M$이 있고, 그 시간은 TS (2)의 (iv)에 의해 다항 상한 $P_M$이라 해도 된다. $M$의 테이프를 $k \ge 2$개라 하자. [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 (2)의 (iv)와 PF (2)에 의해 $x$에서 $1^{p(|x|)}$을 값으로 하는 함수에는 걸음 수가 다항 상한 $P_1(|x|)$ 이하인 깨끗한 프로그램이 있다. 비결정적 튜링 기계 $N$의 테이프는 $M$의 테이프 $1, \dots, k$와, 테이프 $k + 1$과, 그 뒤에 둔 깨끗한 프로그램이 빌려 쓰는 테이프이다. $N$은 $n = |x|$인 $x$에서 다음을 차례로 한다.

**준비.** 테이프 $k + 1$에 $1^{p(n)}$을 적고 모든 머리를 칸 $0$에 둔다. BT (9)의 (i)로 머리를 끝으로 보내고($n + 2$걸음), PF (3)에 의해 깨끗한 프로그램을 테이프 $1$을 입력, 테이프 $k + 1$을 출력으로 하여 실행하고($P_1(n)$걸음 이하), BT (9)의 (ii)로 머리를 처음으로 보낸다(가장 긴 단어의 길이에 $1$을 더한 만큼이므로 $n + p(n) + 1$걸음 이하). 셋 다 한 걸음 이상을 쓰므로(가운데 것은 $p(n) \ge 1$이라 테이프를 바꾼다) 처음 상태가 멈춤 상태가 아니고, BT (1)의 흐름표로 이으면 셋을 차례로 하는 기계 $K$가 된다. $N$의 두 전이함수는 이 동안 모두 $K$의 것이다.

**고르기.** $K$의 멈춤 상태를 새 상태 $g_0$으로 바꾼다. 새 상태는 $g_0$, $g_1$, $g_2$ 셋이고, 아래에 적지 않은 테이프의 글자와 머리는 그대로 둔다.
- $g_0$에서는 머리 $2$와 머리 $k + 1$을 오른쪽으로 한 칸 옮기고 $g_1$로 간다.
- $g_1$에서 머리 $k + 1$이 $1$을 읽으면, $\delta_a$는($a = 0, 1$) 머리 $2$의 자리에 $a$를 쓰고 두 머리를 오른쪽으로 한 칸 옮기며 $g_1$에 머문다.
- $g_1$에서 머리 $k + 1$이 $\square$를 읽으면 두 머리를 왼쪽으로 한 칸 옮기고 $g_2$로 간다.
- $g_2$에서는 두 머리 가운데 ${\blacktriangleright}$를 읽지 않는 것을 왼쪽으로 한 칸 옮기고 $g_2$에 머문다. 둘 다 ${\blacktriangleright}$를 읽으면 머리를 그대로 두고 $M$의 처음 상태로 간다.
- $g_0$, $g_1$, $g_2$에서 여기에 적지 않은 글자를 읽으면 아무것도 쓰지 않고 거부 상태로 간다.

**확인.** $M$이 하는 대로 한다. 두 전이함수가 모두 $M$의 것이고, 테이프 $k + 1$과 그 뒤의 테이프는 그대로 둔다. 수용 상태와 거부 상태는 $M$의 것이다.

$g_1$에 처음 이르렀을 때 두 머리는 칸 $1$에 있다. $g_1$에서 $1$을 $p(n)$번 읽으며, 그동안의 선택 단어의 글자를 차례로 적은 단어를 $y$라 하면 테이프 $2$는 $\operatorname{tape}(y)$가 되고 두 머리는 칸 $p(n) + 1$에 이른다. 한 걸음 뒤 두 머리는 칸 $p(n)$에 있고, $p(n)$걸음 뒤 칸 $0$에 있으며, 한 걸음 더 가면 $M$의 처음 상태가 된다. 고르기에 드는 걸음은 $1 + p(n) + 1 + p(n) + 1 = 2p(n) + 3$이다. 이때 테이프 $1, \dots, k$와 그 머리는 $I_M(x, y)$의 것이므로, TM (5)의 (i)과 (ii)에 의해 그 뒤로 $N$은 $M$이 $(x, y)$에서 하는 계산을 따라가 $P_M(n + p(n))$걸음 안에 멈추고, 수용 상태로 멈추는 것은 정확히 $R(x, y)$일 때이다.

따라서 $N$은 어떤 선택 단어에서도
$$
\begin{aligned}
&(n + 2) + P_1(n) \\
&\quad + (n + p(n) + 1) \\
&\quad + (2p(n) + 3) \\
&\quad + P_M(n + p(n))
\end{aligned}
$$
걸음 안에 멈추고, 이 식은 TS (2)의 (ii)와 (iii)에 의해 $n$에 대하여 다항식으로 유계이다. 길이가 $p(n)$인 모든 $y \in \{0, 1\}^*$가 어떤 선택 단어에서 나오므로, $N$이 $x$를 수용하는 것은 정확히 $|y| = p(n)$이고 $R(x, y)$인 $y$가 있을 때, 곧 $x \in L$일 때이다.
:::

## 예시와 반례

:::example[한 글자를 골라 견주는 기계]
$A = \{0, 1\}$이고 $x$에 $1$이 나오는지를 묻는다고 합시다. 테이프가 하나인 비결정적 기계로, 처음에 머리를 칸 $1$로 옮긴 뒤 걸음마다 $\delta_0$은 "오른쪽으로 한 칸 간다", $\delta_1$은 "여기를 고른다. 읽는 글자가 $1$이면 $q_+$, 아니면 $q_-$로 간다"를 하게 합니다. 어느 쪽이든 $\square$를 읽으면 $q_-$로 갑니다. $x = 010$이면 선택 단어 $001$에서 첫 걸음에 칸 $1$로, 둘째 걸음에 칸 $2$로 가고, 셋째 걸음에 $1$을 읽고 $q_+$로 갑니다. 선택 단어 $01$로는 칸 $1$의 $0$을 골라 $q_-$로 가고, $00000$으로는 끝까지 가서 $\square$를 읽고 $q_-$로 갑니다. 그래도 $001$ 하나가 있으므로 $x$를 수용합니다. $x = 000$이면 어떻게 골라도 $q_+$에 이르지 못합니다. 모든 선택에서 $|x| + 2$걸음 안에 멈춥니다.
:::

:::example[갈래가 셋인 기계]
$b = 3$이면 $r = 2$로 $2^2 = 4 \ge 3$입니다. $g(00) = 1$, $g(01) = 2$, $g(10) = 3$, $g(11) = 3$으로 둡시다. $11$은 $10$과 같은 갈래를 뜻합니다. 새 기계는 두 걸음에 원래 기계의 한 걸음을 하므로 시간은 $2T(n)$입니다. 한 갈래를 두 번 세는 것은 "있다"는 말에 영향을 주지 않습니다.
:::

:::counterexample[수용 상태와 거부 상태를 맞바꾸면]
보통의 기계에서는 두 상태를 맞바꾸면 여집합을 결정합니다. 비결정적 기계에서는 그렇지 않습니다. 앞의 첫 예에서 $x = 010$은 선택 단어 $001$로 $q_+$에 이르고, 선택 단어 $01$로는 첫 글자 $0$을 골라 $q_-$에 이릅니다. 두 상태를 맞바꾸면 $01$이 $q_+$에 이르므로, 새 기계도 $010$을 수용합니다. "$q_+$에 이르는 선택이 있다"의 부정은 "모든 선택이 $q_-$에 이른다"이지 "$q_-$에 이르는 선택이 있다"가 아닙니다.
:::

:::counterexample[거의 모든 선택이 거부해도 수용한다]
길이가 $p$인 증명서 가운데 맞는 것이 하나뿐이면, 고르기를 하는 $2^p$가지 방법 가운데 하나만 수용 상태에 이릅니다. $p = 20$이면 $1048576$가지 가운데 하나입니다. 그래도 정의에 따라 수용합니다. 비결정적 기계는 동전을 던져 움직이는 기계가 아닙니다. 동전을 던져 고른다면 거의 언제나 틀린 답을 얻을 것입니다.
:::

## 확인 질문

:::check[T 시간 안에 결정한다는 것을 수용하는 선택에 대해서만 요구하면 무엇이 달라질까요?]
$x \notin L$이면 수용하는 선택이 없으므로 아무 요구도 하지 않게 되고, 그때 기계는 멈추지 않아도 됩니다. 이 항목의 정의는 모든 선택 단어에서 멈추기를 요구합니다. $T(n) = Cn^d + C$처럼 계산하기 쉬운 상한이 있으면 걸음을 세다가 시간이 다 되면 거부하게 만들 수 있어서 큰 차이가 없습니다. $T$를 계산하기 어려우면 그렇게 고칠 수 없습니다.
:::

:::check[(3)의 증명에서 기계가 T(n)을 계산하지 않아도 되는 까닭은 무엇일까요?]
선택 단어는 길어도 상관없기 때문입니다. 멈춘 뒤의 글자는 읽지 않으므로 $T(n)$ 이상이면 어떤 길이라도 됩니다((1)의 (ii)). 그래서 $T(n) \le Cn^d + C$인 $C$, $d$가 있다는 것만 알면 증명서의 길이를 $C|x|^d + C$로 정할 수 있습니다.
:::
