---
title: 다항 시간 함수
title_en: Polynomial-Time Functions and the Class P
aliases: [다항 시간, FP, P, 다항 시간 언어, 다항 상한, 깨끗한 프로그램, polynomial time, class P, class FP, clean program]
kind: definition
field: computer-science
msc: ["68Q15"]
level: undergrad
summary: 입력의 길이의 다항식보다 많지 않은 걸음으로 계산되는 함수를 다항 시간 함수라 하고, 특성함수가 그런 함수인 언어의 모임을 P 라 한다. 다항 시간 함수는 언제나, 입력을 그대로 두고 답만 적은 뒤 빌려 쓴 테이프를 모두 비우는 깨끗한 프로그램으로 계산할 수 있다. 이 성질 덕분에 함수를 부품처럼 이을 수 있다.
requires: [turing-machine, time-and-space-of-a-turing-machine, building-turing-machines, single-tape-simulation, formal-language, reversal-and-homomorphisms-of-regular-languages, prime-number, well-ordering-principle, mathematical-induction]
sources:
  - ref: barak-introduction-tcs
    loc: "Polynomial and Exponential Time, lec_11_running_time.md:129 (#PandEXPdef), 144 (#diffdefofP)"
    checked: original
    note: "출처는 {0,1} 위의 한 자리 함수로 P 를 정의하고, 다항식 p(n) 걸음으로 정한 것과 n^c 걸음으로 정한 모임들의 합집합이 같다는 것을 풀이가 있는 연습문제로 둔다. (5)의 (ii)가 이에 해당한다. 이 항목은 여러 자리 함수와 단어를 값으로 하는 함수를 함께 정의한다."
  - ref: afp-cook-levin
    loc: "Basics.thy:1316 (computes_in_time); NP.thy:44–51 (DTIME, complexity_class_P)"
    checked: original
    note: "출처도 언어를 특성함수로 다룬다. 출처의 함수는 한 자리이다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Classes/P.lean:66 (P), 76 (mem_P_iff_exists_decidableInTimeAndSpace), 86 (mem_P_of_decidableInTimeAndSpace), 93 (empty_mem_P), 97 (univ_mem_P); Complexity/Computability/Machines/Turing/MultiTape/PolyTime.lean:57 (ComputableInPolyTime)"
    checked: original
    note: "출처도 P 를 특성함수가 다항 시간에 계산되는 것으로 정의하고, 기계가 결정한다는 것과 같음을 따로 증명한다. 출처의 다항 시간 계산은 시간과 공간을 함께 다항식으로 제한하지만, 공간에 조건이 없어도 P 에 속한다는 것이 86 행이다. 출처의 문제는 단어의 언어가 아니라 0, 1 의 단어로 부호화한 대상의 집합이다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "The Class P, theory-of-computation-notes.tex:24463 (The class P)"
    checked: original
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
튜링 기계, 자료 글자, 배치, 처음 배치 $I_M$, $\operatorname{tape}$, $\operatorname{out}$은 [[turing-machine|튜링 기계]]의 것이고, 수, 입력 알파벳, $A_1^* \times \cdots \times A_r^*$과 그 원소 $\vec{x}$의 길이 $|\vec{x}| = |x_1| + \cdots + |x_r|$, 시간 안에 계산하고 결정한다는 것, 특성함수, $\operatorname{DTIME}$, 다항식으로 유계는 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 것이다. $\mathcal{W}_k$, 프로그램, $V$ 위에서 걸음 수 $t$로 실행한다는 것은 [[building-turing-machines|튜링 기계 이어 붙이기]]의 것이다. 단어와 언어는 [[formal-language|언어와 언어의 연산]], $\operatorname{rev}$는 [[reversal-and-homomorphisms-of-regular-languages|뒤집기와 준동형]]의 것이다.

이 항목에서 $r \ge 0$이고 $A_1, \dots, A_r$, $A$는 입력 알파벳이다. $r = 0$이면 $A_1^* \times \cdots \times A_r^*$은 빈 열 $(\,)$ 하나로 된 집합이고 그 길이는 $0$이다. $r = 1$이면 $(x)$를 $x$와 같이 본다. $C, d \ge 1$인 수로 된 함수 $P(n) = C n^d + C$를 **다항 상한**이라 하자.

**다항 시간 함수.** 함수 $f : A_1^* \times \cdots \times A_r^* \to A^*$가 **다항 시간 함수**(polynomial-time function)라는 것은, 다항식으로 유계인 함수 $T$와, $A_1, \dots, A_r$의 원소를 모두 자료 글자로 갖고 테이프가 $k \ge 1$개($k \ge r$)인 튜링 기계 $M$이 있어, 모든 입력 $\vec{x}$에 대하여 $M$이 $I_M(\vec{x})$에서 $T(|\vec{x}|)$걸음 안에 멈추고 그때 마지막 테이프에서 읽는 단어가 $f(\vec{x})$라는 것이다. 다항 시간 함수 전체의 집합을 $\mathsf{FP}$로 쓴다. 자리의 수 $r$와 알파벳 $A_1, \dots, A_r$는 함수마다 다를 수 있다.

**다항 시간 관계와 $\mathsf{P}$.** $R \subseteq A_1^* \times \cdots \times A_r^*$의 특성함수 $\chi_R$은 $\vec{x} \in R$이면 단어 $1$, 아니면 단어 $0$을 값으로 하는 함수이다($r = 0$일 때도). $\chi_R \in \mathsf{FP}$이면 $R$을 **다항 시간 관계**라 하고 $R \in \mathsf{P}$로 쓴다. $r = 1$일 때 이런 언어의 모임이 **$\mathsf{P}$**(class P)이다. $\vec{x} \in R$을 $R(\vec{x})$로도 쓴다.

다음이 성립한다.

1. (출력의 길이) $f \in \mathsf{FP}$이면 다항 상한 $P$가 있어 모든 $\vec{x}$에서 $|f(\vec{x})| \le P(|\vec{x}|)$이다.
2. (깨끗한 프로그램) $f : A_1^* \times \cdots \times A_r^* \to A^*$가 함수라 하자. $k \ge r + 1$에 대하여
   $$
   \begin{aligned}
   V_k = \{&(x_1, \dots, x_r, \varepsilon, \dots, \varepsilon) \\
   &\in \mathcal{W}_k : x_i \in A_i^*\}
   \end{aligned}
   $$
   로 둔다. $f \in \mathsf{FP}$인 것은 정확히, 어떤 $k \ge r + 1$과 다항 상한 $P$에 대하여, $V_k$ 위에서
   $$
   \begin{aligned}
   &(x_1, \dots, x_r, \varepsilon, \dots, \varepsilon) \\
   &\text{를 } (x_1, \dots, x_r, f(\vec{x}), \varepsilon, \dots, \varepsilon) \text{로}
   \end{aligned}
   $$
   바꾸는 함수를 $P(|\vec{x}|)$ 이하의 걸음 수로 실행하는 프로그램이 있을 때이다. 이런 프로그램을 $f$의 **깨끗한 프로그램**(clean program)이라 하고, 테이프 $r + 2, \dots, k$를 빌려 쓰는 테이프라 한다.
3. (부품으로 쓰기) $f$의 깨끗한 프로그램이 (2)의 $k$와 $P$로 있고, $k' \ge k$이며, $j_1, \dots, j_r$, $o$, $s_1, \dots, s_{k-r-1}$이 $\{1, \dots, k'\}$의 서로 다른 원소라 하자. $B$가 입력 알파벳이고, $V \subseteq (B^*)^{k'}$의 모든 원소 $w$에서 $w_{j_i} \in A_i^*$($1 \le i \le r$)이고 $w_o = w_{s_1} = \cdots = w_{s_{k-r-1}} = \varepsilon$이라 하자. 그러면 $w_o$를 $f(w_{j_1}, \dots, w_{j_r})$로 바꾸고 나머지를 그대로 두는 함수는 $V$ 위에서 $P(|w_{j_1}| + \cdots + |w_{j_r}|)$ 이하의 걸음 수로 실행된다.
4. (공역과 제한) $f \in \mathsf{FP}$이고 $f$의 값이 모두 $B^*$의 원소인 입력 알파벳 $B$가 있으면, $f$를 $B^*$로 가는 함수로 보아도 $\mathsf{FP}$의 원소이다. $A_i' \subseteq A_i$($1 \le i \le r$)이면 $f$를 $A_1'^* \times \cdots \times A_r'^*$로 제한한 것도 $\mathsf{FP}$의 원소이다.
5. (결정한다) $T$는 다항식으로 유계인 함수를 뜻한다.
   - (i) $r \ge 1$일 때, $R \subseteq A_1^* \times \cdots \times A_r^*$이 $\mathsf{P}$에 속하는 것은 정확히 어떤 $T$에 대해 $R$을 $T$ 시간 안에 결정하는 튜링 기계가 있을 때이다.
   - (ii) $L \subseteq A^*$일 때 다음 셋은 서로 같다. $A$ 위의 언어 $L$이 $\mathsf{P}$에 속한다. $L \in \operatorname{DTIME}(n^d)$인 $d \ge 1$이 있다. 어떤 $T$에 대해 $A$ 위의 언어 $L$을 $T$ 시간 안에 결정하는, 테이프가 $1$개인 기계가 있다. 따라서 $L \in \mathsf{P}$는 $L \subseteq A^*$인 $A$를 어떻게 잡아도 같은 말이다.
   - (iii) $r = 1$이면, $f \in \mathsf{FP}$인 것은 정확히 어떤 $T$에 대해 $f$를 $T$ 시간 안에 계산하는, 테이프가 $1$개인 기계가 있을 때이다.
6. (처음의 예) 다음은 $\mathsf{FP}$ 또는 $\mathsf{P}$의 원소이다.
   - (i) 단어 $u \in A^*$를 정했을 때, 모든 $\vec{x}$에서 값이 $u$인 $r$자리 함수($r \ge 0$).
   - (ii) $1 \le i \le r$일 때 $\vec{x}$에서 값이 $x_i$인 함수.
   - (iii) $x \in A_1^*$, $y \in A_2^*$에서 값이 $xy$인 함수. $x \in A^*$에서 값이 $\operatorname{rev}(x)$인 함수.
   - (iv) 관계 $\{(x, y) \in A^* \times A^* : x = y\}$, 그리고 $A_1^* \times \cdots \times A_r^*$ 전체와 공집합. 특히 언어 $A^*$와 $\emptyset$.
:::

:::english
Turing machines, data letters, configurations, initial configurations $I_M$, $\operatorname{tape}$ and $\operatorname{out}$ are as in "Turing machine"; numbers, input alphabets, $A_1^* \times \cdots \times A_r^*$ and the length $|\vec{x}| = |x_1| + \cdots + |x_r|$ of its elements, computing and deciding within a time, characteristic functions, $\operatorname{DTIME}$ and polynomially bounded functions are as in "time and space of a Turing machine". $\mathcal{W}_k$, programs, and running on $V$ in $t$ steps are as in "building Turing machines from parts". Words and languages are as in "languages and operations on languages", $\operatorname{rev}$ as in "reversal and homomorphisms".

In this item $r \ge 0$ and $A_1, \dots, A_r$, $A$ are input alphabets. If $r = 0$, then $A_1^* \times \cdots \times A_r^*$ is the set whose only element is the empty sequence $(\,)$, of length $0$. If $r = 1$, we identify $(x)$ with $x$. A function $P(n) = C n^d + C$ with numbers $C, d \ge 1$ is called a **polynomial bound**.

**Polynomial-time functions.** A function $f : A_1^* \times \cdots \times A_r^* \to A^*$ is a **polynomial-time function** if there are a polynomially bounded function $T$ and a Turing machine $M$ with $k \ge 1$ tapes ($k \ge r$), having all elements of $A_1, \dots, A_r$ as data letters, such that for every input $\vec{x}$ the machine $M$ halts from $I_M(\vec{x})$ within $T(|\vec{x}|)$ steps and the word then read from the last tape is $f(\vec{x})$. The set of all polynomial-time functions is written $\mathsf{FP}$. The number $r$ of places and the alphabets $A_1, \dots, A_r$ may differ from function to function.

**Polynomial-time relations and $\mathsf{P}$.** The characteristic function $\chi_R$ of $R \subseteq A_1^* \times \cdots \times A_r^*$ has as value the word $1$ if $\vec{x} \in R$ and the word $0$ otherwise (also for $r = 0$). If $\chi_R \in \mathsf{FP}$, then $R$ is called a **polynomial-time relation**, written $R \in \mathsf{P}$. For $r = 1$ the collection of these languages is the **class $\mathsf{P}$**. We also write $R(\vec{x})$ for $\vec{x} \in R$.

The following hold.

1. (Length of the output) If $f \in \mathsf{FP}$, there is a polynomial bound $P$ with $|f(\vec{x})| \le P(|\vec{x}|)$ for all $\vec{x}$.
2. (Clean programs) Let $f : A_1^* \times \cdots \times A_r^* \to A^*$ be a function. For $k \ge r + 1$ put
   $$
   \begin{aligned}
   V_k = \{&(x_1, \dots, x_r, \varepsilon, \dots, \varepsilon) \\
   &\in \mathcal{W}_k : x_i \in A_i^*\}
   \end{aligned}
   $$
   Then $f \in \mathsf{FP}$ exactly when for some $k \ge r + 1$ and some polynomial bound $P$ there is a program that runs on $V_k$, in at most $P(|\vec{x}|)$ steps, the function replacing
   $$
   \begin{aligned}
   &(x_1, \dots, x_r, \varepsilon, \dots, \varepsilon) \\
   &\text{by } (x_1, \dots, x_r, f(\vec{x}), \varepsilon, \dots, \varepsilon).
   \end{aligned}
   $$
   Such a program is called a **clean program** for $f$, and tapes $r + 2, \dots, k$ are called its borrowed tapes.
3. (Use as a part) Let $f$ have a clean program with $k$ and $P$ as in (2), let $k' \ge k$, and let $j_1, \dots, j_r$, $o$, $s_1, \dots, s_{k-r-1}$ be distinct elements of $\{1, \dots, k'\}$. Let $B$ be an input alphabet, and suppose every element $w$ of $V \subseteq (B^*)^{k'}$ satisfies $w_{j_i} \in A_i^*$ ($1 \le i \le r$) and $w_o = w_{s_1} = \cdots = w_{s_{k-r-1}} = \varepsilon$. Then the function that replaces $w_o$ by $f(w_{j_1}, \dots, w_{j_r})$ and leaves everything else as it was is run on $V$ in at most $P(|w_{j_1}| + \cdots + |w_{j_r}|)$ steps.
4. (Codomain and restriction) If $f \in \mathsf{FP}$ and $B$ is an input alphabet such that all values of $f$ lie in $B^*$, then $f$ regarded as a function to $B^*$ is also in $\mathsf{FP}$. If $A_i' \subseteq A_i$ ($1 \le i \le r$), then the restriction of $f$ to $A_1'^* \times \cdots \times A_r'^*$ is also in $\mathsf{FP}$.
5. (Deciding) $T$ denotes a polynomially bounded function.
   - (i) For $r \ge 1$, $R \subseteq A_1^* \times \cdots \times A_r^*$ is in $\mathsf{P}$ exactly when for some $T$ there is a Turing machine that decides $R$ in time $T$.
   - (ii) For $L \subseteq A^*$ the following three are equivalent. The language $L$ over $A$ is in $\mathsf{P}$. There is $d \ge 1$ with $L \in \operatorname{DTIME}(n^d)$. For some $T$ there is a machine with $1$ tape that decides the language $L$ over $A$ in time $T$. Hence $L \in \mathsf{P}$ means the same for every choice of $A$ with $L \subseteq A^*$.
   - (iii) For $r = 1$, $f \in \mathsf{FP}$ exactly when for some $T$ there is a machine with $1$ tape that computes $f$ in time $T$.
6. (First examples) The following are in $\mathsf{FP}$ or $\mathsf{P}$.
   - (i) For a fixed word $u \in A^*$, the $r$-place function with value $u$ at every $\vec{x}$ ($r \ge 0$).
   - (ii) For $1 \le i \le r$, the function with value $x_i$ at $\vec{x}$.
   - (iii) The function with value $xy$ at $x \in A_1^*$, $y \in A_2^*$. The function with value $\operatorname{rev}(x)$ at $x \in A^*$.
   - (iv) The relation $\{(x, y) \in A^* \times A^* : x = y\}$, and the whole of $A_1^* \times \cdots \times A_r^*$ and the empty set. In particular the languages $A^*$ and $\emptyset$.
:::

## 직관

친구에게 방을 빌려 일을 했다고 합시다. 답만 얻으면 되는 사람은 방을 어질러 놓고 나가도 됩니다. 그러나 그 방을 다음 사람이 곧바로 써야 한다면, 책상 위의 서류는 제자리에 두고 쓰던 종이는 치우고 답이 적힌 종이 한 장만 남겨야 합니다. 다항 시간 함수의 정의는 앞의 경우를 말합니다. 마지막 테이프에서 답을 읽을 수만 있으면 됩니다. (2)는 언제든 뒤의 경우로 바꿀 수 있다고 말합니다. 치우는 데에도 다항식만큼의 걸음이면 충분합니다.

치우는 일이 저절로 되지는 않습니다. 기계가 멈춘 뒤의 테이프에는 글자, 빈칸, 다시 글자가 섞여 있을 수 있습니다. 빈칸을 만났다고 거기서 멈추면 그 너머에 남은 글자를 놓칩니다. 그래서 기계가 $\square$를 쓰려 할 때마다 "빈칸인 척하는 글자"를 대신 쓰게 합니다. 이 글자를 읽으면 $\square$를 읽은 것처럼 움직이게 하면 계산은 달라지지 않습니다. 이제 테이프에서 글자가 있는 부분에는 구멍이 없으므로, 처음 만나는 진짜 $\square$가 끝입니다.

정의에서 테이프의 개수나 다항식의 차수를 정하지 않은 것도 눈여겨볼 만합니다. (5)에 의하면 테이프를 하나로 줄여도 $\mathsf{P}$는 그대로입니다. "다항식으로 유계"라는 자가 넉넉해서 이런 차이를 모두 덮습니다.

## 성질의 증명

:::proof
[[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 번호는 "TS", [[building-turing-machines|튜링 기계 이어 붙이기]]의 번호는 "BT"를 붙여 인용한다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다. TS (2)의 (iv)에 의해 다항식으로 유계인 함수 $T$마다 다항 상한 $P$가 있어 모든 $n$에서 $T(n) \le P(n)$, $n \le P(n)$이고, 다항 상한은 $m \le n$이면 $P(m) \le P(n)$이다. 그래서 상한은 늘 다항 상한으로 잡을 수 있고, 다항 상한에 더 큰 수를 넣은 것으로 어림해도 된다.

**(1)** $r \ge 1$이면 TS (1)의 (i)에 의해 $|f(\vec{x})| \le |\vec{x}| + T(|\vec{x}|)$이고, TS (2)의 (i), (ii), (iv)에 의해 이것 이상인 다항 상한이 있다. $r = 0$이면 값이 하나뿐이므로 $C = |f(\,)| + 1$, $d = 1$로 둔다.

**(2) $\Rightarrow$.** $M = (k, \Gamma, Q, q_0, H, \delta)$가 다항 상한 $P_0$으로 정의의 조건을 만족하고 $n \le P_0(n)$이라 하자. 테이프가 $K = r + k + 2$개인 프로그램을 만든다. 테이프 $1, \dots, r$은 입력, $o = r + 1$은 출력, $m_i = r + 1 + i$($1 \le i \le k$)는 $M$의 테이프, $b = K$는 임시이다.

*가짜 빈칸.* $\square' \notin \Gamma$인 정수 $\square'$를 하나 정한다. $\Gamma' = \Gamma \cup \{\square'\}$이고 $\rho : \Gamma' \to \Gamma$는 $\rho(\square') = \square$, 다른 글자에서는 $\rho(a) = a$인 함수이다. $M'$은 상태와 처음 상태와 멈춤 상태가 $M$과 같고 글자의 집합이 $\Gamma'$이며, $q \notin H$에서 읽은 글자가 $a_1, \dots, a_k$이면 $\delta(q, (\rho(a_1), \dots, \rho(a_k))) = (q', b, d)$에 따라 $q'$으로 가고 $d$만큼 움직이고, $b_i = \square$이면 $\square'$를, 아니면 $b_i$를 쓰는 기계이다. $\rho$가 ${\blacktriangleright}$를 그대로 두므로 이것은 튜링 기계이다. $I_{M'}(\vec{x}) = I_M(\vec{x})$에서 시작하면, 걸음 수에 대한 [[mathematical-induction|귀납법]]으로 $M'$과 $M$은 같은 시각에 상태와 머리의 자리가 같고, $M'$의 테이프의 글자마다 $\rho$를 한 것이 $M$의 테이프이다.

$M$이 멈춘 시각을 $h \le P_0(n)$이라 하자. 그때 $M'$의 테이프 $i$를 $\tau'$, 머리의 자리를 $p$라 하고, $r < i \le k$이면 $x_i = \varepsilon$으로 둔다. $M'$은 $\square$를 쓰지 않으므로, $\tau'(j) = \square$인 것은 정확히 $j > |x_i|$이고 시각 $0, \dots, h - 1$에 머리가 칸 $j$에 있은 적이 없을 때이다. 머리는 칸 $0$에서 시작해 한 번에 한 칸까지 움직이므로, 이 시각들에 있던 칸은 $h \ge 1$일 때 $0$부터 어떤 $e$까지의 모든 칸이고, $h = 0$이면 없다($e = 0$으로 둔다). 따라서 $\tau' = \operatorname{tape}(w_i)$인 단어 $w_i$가 있고 그 길이는 $|x_i|$와 $e$ 가운데 크거나 같은 쪽이다. 여기서 $|w_i| \le n + h$이고, $p \le e + 1 \le |w_i| + 1$이다.

*이어 하기.* 다음 상자를 차례로 잇는다. 멈춤 상태가 여럿이면 모두 다음 상자로 보내고, 마지막 상자의 다음은 출구이다. 글자의 집합은 $A_1, \dots, A_r$의 원소, $\Gamma'$의 원소, $1$을 모두 포함하게 잡는다. 아래에서 $L = n + P_0(n)$이다.
- (a) $i = 1, \dots, r$의 순서로 테이프 $i$를 $b$를 빌려 $m_i$에 복사한다(BT (8)의 (iv)). $8n + 2r$걸음.
- (b) 테이프 $m_1, \dots, m_k$의 머리를 칸 $0$으로 보낸다(BT (9)의 (ii)를 BT (7)의 (i)로 옮긴 기계). $n + 1$걸음 이하.
- (c) $M'$을 테이프 $m_1, \dots, m_k$로 옮긴 기계(BT (7)의 (i)). $P_0(n)$걸음 이하.
- (d) 테이프 $m_1, \dots, m_k$에서 $\square$를 읽지 않는 머리는 오른쪽으로 한 칸 옮기고 $\square$를 읽는 머리는 그대로 두는 걸음을 되풀이하다가, 모두 $\square$를 읽으면 모두 왼쪽으로 한 칸 옮기고 멈추는 기계. 테이프 $m_i$의 머리는 $|w_i| + 1$ 이하인 칸에서 시작하므로 칸 $|w_i| + 1$에서 기다리다가 마지막에 칸 $|w_i|$로 간다. $L + 2$걸음 이하.
- (e) $m_k$를 $b$로 뒤집어 옮긴다(BT (8)의 (iii)). $3L + 1$걸음 이하.
- (f) $b$를 훑는다(BT (6)). 글자 $a$를 지울 때마다 $m_k$의 끝 글자를 보고(BT (4)), ${\blacktriangleright}$가 아니면 아무것도 하지 않고, ${\blacktriangleright}$이면 $a = \square'$일 때 $m_k$에 $1$을, 아닐 때 $o$에 $a$를 붙인다. 한 글자에 $1 + 1 + 2$걸음 이하이므로 $4L + 1$걸음 이하.
- (g) 테이프 $m_1, \dots, m_k$를 비운다(BT (8)의 (ii)). $k(L + 1)$걸음 이하.

BT (7), (9)와 튜링 기계의 (5)에 의해 옮긴 기계는 다른 테이프를 건드리지 않는다. (b)가 끝나면 테이프 $m_1, \dots, m_k$와 그 머리는 $I_{M'}(\vec{x})$의 것이다. (d)가 끝나면 모든 테이프가 더미 배치의 꼴이다. (e) 뒤에 $m_k$는 비고, (f)는 $w_k$의 글자를 처음부터 차례로 읽는다. $m_k$가 비어 있는 것은 아직 $\square'$를 읽지 않았다는 뜻이므로 $o$에는 $w_k$에서 첫 $\square'$ 앞까지의 글자가 적힌다. 이것이 $M$의 마지막 테이프에서 첫 $\square$ 앞까지의 글자, 곧 $f(\vec{x})$이다. (g)가 끝나면 테이프는 $(x_1, \dots, x_r, f(\vec{x}), \varepsilon, \dots, \varepsilon)$의 더미 배치이다. (b), (d)의 상자의 처음 상태는 멈춤 상태가 아니고 (e), (f), (g)의 상자도 그러하므로, 처음 상태가 멈춤 상태일 수 있는 (a)와 (c)의 다음은 늘 그렇지 않은 상자이다. 곧 BT (1)의 조건 (∗)가 성립한다. 걸음 수의 합은 $n$과 $P_0(n)$에 상수를 곱해 더한 것 이하이므로 TS (2)의 (ii), (iv)에 의해 어떤 다항 상한 이하이다.

**(2) $\Leftarrow$.** 깨끗한 프로그램이 있다고 하자. BT (7)로 테이프 $r + 1$과 $k$를 맞바꾼 프로그램은 $V_k$에서 테이프 $k$에 $f(\vec{x})$를 남긴다($k = r + 1$이면 맞바꿀 것이 없다). $r \ge 1$이면 BT (9)의 (iii)에 의해 $f$를 $P(n) + n + 2$ 시간 안에 계산하는 기계가 있다. $r = 0$이면 처음 배치 $I_M(\,)$은 모든 테이프가 $\operatorname{tape}(\varepsilon)$이고 머리가 칸 $0$에 있는 배치, 곧 $V_k$의 하나뿐인 원소의 더미 배치이므로 이 프로그램 자체가 정의의 조건을 만족한다.

**(3)** $\sigma(i) = j_i$($i \le r$), $\sigma(r + 1) = o$, $\sigma(r + 1 + l) = s_l$로 두면 $\sigma$는 단사이고, $w \in V$이면 $w \circ \sigma \in V_k$이다. BT (7)의 (ii)를 쓴다.

**(4)** 정의의 조건은 공역의 알파벳을 말하지 않고, 입력을 제한하면 같은 기계가 조건을 만족한다.

**(5)** (i) $\chi_R$을 $T$ 시간 안에 계산하는 기계가 있으면 TS (1)의 (iv)에 의해 $R$을 $2T(n) + 2$ 시간 안에 결정하는 기계가 있다. 거꾸로는 TS (1)의 (iii)이다. $2T(n) + 2$와 $T(n) + 2$는 TS (2)의 (i), (ii)에 의해 다항식으로 유계이다.

(ii) 첫째는 (i)에 의해 어떤 $T$에 대해 $A$ 위의 언어 $L$을 $T$ 시간 안에 결정하는 기계가 있다는 것과 같고, TS (3)의 (iii)에 의해 둘째와 같다. 이것은 [[single-tape-simulation|테이프 하나로 흉내 내기]]의 (6)의 (i)에 의해 셋째와 같다. 둘째 말에는 $A$가 나오지 않으므로 마지막 문장이 나온다.

(iii) 테이프가 $1$개인 기계가 있으면 정의에 의해 $f \in \mathsf{FP}$이다. 거꾸로는 테이프 하나로 흉내 내기의 (6)의 (i)이다.

**(6)** 깨끗한 프로그램을 적고 (2)를 쓴다. (i) $k = r + 1$이고 테이프 $r + 1$에 $u$를 붙인다. $2|u|$걸음이다(BT (8)의 (i)). (ii) $k = r + 2$이고 테이프 $r + 2$를 빌려 테이프 $i$를 테이프 $r + 1$에 복사한다. $8|x_i| + 2$걸음이다. (iii) 앞의 것은 $k = 4$이고 테이프 $4$를 빌려 테이프 $1$을, 이어서 테이프 $2$를 테이프 $3$에 복사한다. $8|\vec{x}| + 4$걸음이다. 뒤의 것은 $k = 3$이고 테이프 $1$을 테이프 $2$와 $3$으로 뒤집어 옮긴 뒤 테이프 $3$을 테이프 $1$로 뒤집어 옮긴다. 첫 일 뒤에 테이프 $2$와 $3$에 $\operatorname{rev}(x)$가 있고, 둘째 일은 테이프 $1$에 $\operatorname{rev}(\operatorname{rev}(x)) = x$를 되돌린다([[reversal-and-homomorphisms-of-regular-languages|뒤집기와 준동형]]의 (1)). $(5|x| + 1) + (3|x| + 1)$걸음이다. (iv) $k = 5$이고 BT (8)의 (v)를 $i = 1$, $j = 2$, $o = 3$, $s = 4$, $t = 5$로 쓴다. $13|\vec{x}| + 10$걸음 이하이다. 전체와 공집합의 특성함수는 값이 늘 $1$, 늘 $0$인 상수함수이다. 이 걸음 수들은 모두 TS (2)의 (iv)에 의해 다항 상한 이하이다.
:::

## 예시와 반례

:::example[입력을 그대로 두고 뒤집은 단어 적기]
$A = \{0, 1\}$, $x = 011$에서 (6)의 (iii)의 깨끗한 프로그램을 따라가 봅시다. 테이프 셋의 단어는 다음과 같이 바뀝니다.

| 한 일 | 걸음 | 단어 |
|---|---|---|
| (시작) | $0$ | $011,\ \varepsilon,\ \varepsilon$ |
| $1$을 $2, 3$으로 | $16$ | $\varepsilon,\ 110,\ 110$ |
| $3$을 $1$로 | $10$ | $011,\ 110,\ \varepsilon$ |

답은 테이프 $2$에 있고, 입력은 제자리에, 빌린 테이프 $3$은 다시 비어 있습니다.
:::

:::example[자리가 없는 함수]
$r = 0$인 함수는 값 하나를 정하는 것과 같습니다. 어떤 단어 $u$이든 (6)의 (i)에 의해 $\mathsf{FP}$의 원소입니다. 걸음 수는 $u$의 길이에 따라 커지지만, 입력이 하나뿐이므로 상수입니다.
:::

:::counterexample[구멍이 있는 테이프]
$x = 011$을 받아 둘째 글자만 $\square$로 바꾸고 멈추는 기계의 테이프에는 칸 $1$부터 $0, \square, 1$이 남습니다. $\operatorname{out}$은 $0$입니다. 이 기계 뒤에 "첫 $\square$까지 지우는" 부품을 바로 이으면 칸 $3$의 $1$이 남고, 다음 부품은 빈 테이프라고 믿은 곳에서 엉뚱한 글자를 만납니다. 가짜 빈칸을 쓰면 테이프의 단어는 $0\,\square'\,1$이고 셋째 글자까지 지워집니다.
:::

:::counterexample[답이 너무 긴 함수]
$x \in \{1\}^*$에서 값이 $1$을 $2^{|x|}$개 쓴 단어인 함수는 $\mathsf{FP}$의 원소가 아닙니다. (1)에 의하면 $2^n \le C n^d + C$인 $C$, $d$가 있어야 하는데 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 반례에서 본 대로 그런 수는 없습니다. 적을 답이 길다는 것만으로도 다항 시간을 넘습니다.
:::

## 확인 질문

:::check[깨끗한 프로그램이 멈춘 뒤 바로 다시 시작하면 어떻게 될까요?]
출력 테이프가 이미 $f(\vec{x})$라서 (2)의 집합 $V_k$ 밖에서 시작하게 됩니다($f(\vec{x}) \ne \varepsilon$일 때). 이때 무엇을 하는지는 정해져 있지 않습니다. 다시 쓰려면 먼저 출력 테이프를 비우거나 다른 테이프로 옮겨야 합니다.
:::

:::check[언어 L 이 P 에 속하면 그 여집합도 P 에 속할까요?]
그렇습니다. (5)의 (i)에 의해 $L$을 결정하는 기계가 있고, 수용 상태와 거부 상태를 맞바꾸면 여집합을 같은 시간 안에 결정합니다([[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 (1)의 (ii)).
:::
