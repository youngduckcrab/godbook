---
title: 튜링 기계의 시간과 공간
title_en: Time and Space of a Turing Machine
aliases: [시간 안에 계산한다, 언어를 결정하는 기계, 수용, 거부, DTIME, 다항식으로 유계, 입력을 고치지 않는 기계, running time, decide a language, polynomially bounded, work space]
kind: definition
field: computer-science
msc: ["68Q15", "68Q04"]
level: undergrad
summary: 기계가 함수를 T 시간 안에 계산한다는 것과 언어를 T 시간 안에 결정한다는 것, 언어의 모임 DTIME(T), 다항식으로 유계인 함수, 기계가 쓰는 공간을 정의한다. 결정과 특성함수의 계산이 서로 바뀐다는 것, 다항식으로 유계인 함수가 합과 곱과 합성에 닫혀 있다는 것, DTIME 이 상수배와 알파벳의 선택에 흔들리지 않는다는 것, 공간이 시간으로 눌린다는 것을 증명한다.
requires: [turing-machine, formal-language, prime-power-divisors, prime-number, well-ordering-principle, mathematical-induction, disjoint-union-count]
sources:
  - ref: afp-cook-levin
    loc: "Basics.thy:1290 (running_time), 1316 (computes_in_time), 1711 (big_oh), 1778 (big_oh_poly), 1809 (big_oh_poly_le), 1814 (big_oh_poly_sum), 1848 (big_oh_poly_prod), 1883 (big_oh_poly_offset), 1911 (big_oh_poly_composition)"
    checked: original
    note: "출처는 둘째 테이프를 출력 테이프로 정하고, 이 항목은 마지막 테이프로 정한다. 출처는 충분히 큰 n 에서 C·n^d 이하인 것을 다항식 유계로 정의하고, big_oh_poly_offset 에서 모든 n 에 b + c·n^d 이하인 꼴로 바꾼다. 이 항목은 뒤의 꼴을 정의로 삼는다. (2)의 (i), (ii), (iii)은 big_oh_poly_le, big_oh_poly_sum, big_oh_poly_prod, big_oh_poly_composition 에 해당한다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Classes/Time.lean:159 (DTIME), 190 (setOf_mem_DTIME_of_computableInO), 207 (DTIME_mono_of_le_mul_add), 217 (computableInO_indicator_of_mem_DTIME), 341 (mem_P_iff_exists_mem_DTIME)"
    checked: original
    note: "출처는 DTIME 을 c₁·t(n) + c₂ 걸음으로 정의하고 두 상수를 따로 둔다. 이 항목은 상수 C 하나를 두 자리에 쓴다. 출처에서 n 은 대상을 0, 1 의 단어로 부호화한 것의 길이이고, 답은 기계가 출력하는 참·거짓이며, 테이프 글자는 두 글자로 고정한다. 이 항목은 수용 상태와 거부 상태로 답한다. (3)의 (i)은 DTIME_mono_of_le_mul_add, (3)의 (iii)은 mem_P_iff_exists_mem_DTIME 에 해당한다. 190 행과 217 행은 특성함수가 O(t) 시간에 계산되는 것과 DTIME 에 속하는 것을 잇는 정리이고, 멈춤 상태로 답하는 기계를 다루는 (1)의 (iii), (iv)와는 다르다."
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "Grundlagen, 02_komplexitaet.tex:22–36 (Zeitbedarf, Platzbedarf), 40–70 (Komplexitätsklassen)"
    checked: original
    note: "출처의 DTIME(t)는 max{t(n), n + 1} 걸음 안에 결정되는 언어의 모임이고 상수배를 허용하지 않는다. 이 항목은 C·T(n) + C 걸음을 허용한다."
  - ref: barak-introduction-tcs
    loc: "Formally defining running time, lec_11_running_time.md:71, #time-TM-def; 같은 파일:129, #PandEXPdef"
    checked: original
    note: "출처는 충분히 큰 n 에서만 T(n) 이하를 요구한다. 이 항목은 모든 입력에서 요구한다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "Measuring Time; Big-O and the Class TIME, theory-of-computation-notes.tex:23992 (Running time), 24197 (Time complexity class); The Class P, 24501 (Composition of polynomial bounds); Space, PSPACE, and Savitch's Theorem, 28857 (Space complexity)"
    checked: original
    note: "공간에서 입력 테이프를 읽기만 하게 하고 세지 않는 것이 이 항목과 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
튜링 기계, 배치, 처음 배치 $I_M$, 멈춘 시각, $\operatorname{tape}$, $\operatorname{out}$, 자료 글자는 [[turing-machine|튜링 기계]]의 것이고, 알파벳, 단어와 그 길이, 언어는 [[formal-language|언어와 언어의 연산]]의 것이다. $0$ 이상인 정수를 수라 하고, 수에서의 거듭제곱 $n^d$($d \ge 0$, $n^0 = 1$, 특히 $0^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이다. **입력 알파벳**은 $\square$와 ${\blacktriangleright}$를 원소로 갖지 않는 알파벳이다. $r \ge 1$이고 $A_1, \dots, A_r$, $A$는 입력 알파벳이라 하자. $A_1^* \times \cdots \times A_r^*$은 $x_i \in A_i^*$인 단어의 열 $\vec{x} = (x_1, \dots, x_r)$ 전체의 집합이고, $n = |x_1| + \cdots + |x_r|$를 $\vec{x}$의 **길이**라 한다. 아래에서 $S$, $T$는 수에서 수로 가는 함수이다.

**시간 안에 계산한다.** 튜링 기계 $M$의 테이프가 $k \ge r$개이고 $A_1, \dots, A_r$의 원소가 모두 $M$의 자료 글자라 하자. $M$이 함수 $f : A_1^* \times \cdots \times A_r^* \to A^*$를 **$T$ 시간 안에 계산한다**(computes in time $T$)는 것은, 길이가 $n$인 모든 입력 $\vec{x}$에 대하여 $M$이 $I_M(\vec{x})$에서 $T(n)$걸음 안에 멈추고 그때 마지막 테이프 $k$에서 읽는 단어가 $f(\vec{x})$라는 것이다.

**시간 안에 결정한다.** 멈춤 상태의 집합이 서로 다른 두 상태로 된 $H = \{q_+, q_-\}$이고 그 가운데 $q_+$를 **수용 상태**, $q_-$를 **거부 상태**로 정한 기계가 $q_+$로 멈추면 입력을 **수용한다**(accepts)고 하고 $q_-$로 멈추면 **거부한다**(rejects)고 한다. 그런 기계 $M$(테이프가 $k \ge r$개, $A_i$의 원소가 자료 글자)이 $R \subseteq A_1^* \times \cdots \times A_r^*$를 **$T$ 시간 안에 결정한다**(decides in time $T$)는 것은, 길이가 $n$인 모든 입력 $\vec{x}$에 대하여 $M$이 $I_M(\vec{x})$에서 $T(n)$걸음 안에 멈추고, $\vec{x} \in R$이면 수용하고 $\vec{x} \notin R$이면 거부한다는 것이다. $r = 1$이면 $R$은 $A_1$ 위의 언어이다. $\vec{x} \in R$이면 길이 $1$인 단어 $1$, $\vec{x} \notin R$이면 길이 $1$인 단어 $0$을 값으로 하는 함수 $\chi_R : A_1^* \times \cdots \times A_r^* \to \{0, 1\}^*$을 $R$의 **특성함수**라 한다.

**$\operatorname{DTIME}(T)$.** $L \subseteq A^*$인 입력 알파벳 $A$와 수 $C$, 그리고 $A$ 위의 언어 $L$을 $C \cdot T(n) + C$ 시간 안에 결정하는 튜링 기계가 있는 언어 $L$ 전체의 집합을 $\operatorname{DTIME}(T)$로 쓴다. $T(n)$이 $n^d$이면 $\operatorname{DTIME}(n^d)$으로, $n$이면 $\operatorname{DTIME}(n)$으로 쓴다.

**다항식으로 유계.** 수 $C$, $d$가 있어 모든 수 $n$에서 $T(n) \le C n^d + C$이면 $T$가 **다항식으로 유계**(polynomially bounded)라 한다.

**공간.** $M$의 배치 $c$에서 시작한 계산에서 $s$걸음 뒤 테이프 $i$의 머리의 자리를 $p_i^s$라 할 때, $p_i^0, p_i^1, \dots, p_i^t$ 가운데 가장 큰 것에 $1$을 더한 수를 $u_i(t)$로 쓰고 테이프 $i$에서 **시각 $t$까지 쓴 칸의 수**라 한다. 테이프가 $k \ge 2$개인 기계 $M$이 **입력을 고치지 않는다**는 것은, $\delta(q, a) = (q', b, m)$일 때 늘 $b_1 = a_1$이고, $a_1 = \square$이면 $m_1 \le 0$이라는 것이다. 이때 테이프 $1$을 **입력 테이프**, 나머지를 **작업 테이프**라 하고, $u_2(t) + \cdots + u_k(t)$를 **시각 $t$까지 쓴 공간**(space)이라 한다.

다음이 성립한다.

1. (계산과 결정) $R \subseteq A_1^* \times \cdots \times A_r^*$라 하자.
   - (i) 테이프가 $k$개인 기계가 $f$를 $T$ 시간 안에 계산하고 $\vec{x}$의 길이가 $n$이라 하자. $k > r$이면 $|f(\vec{x})| \le T(n)$이고, $k = r$이면 $|f(\vec{x})|$는 $|x_r|$와 $T(n)$ 가운데 크거나 같은 쪽 이하이다.
   - (ii) $T$ 시간 안에 $R$을 결정하는 기계에서 수용 상태와 거부 상태를 맞바꾸면 $(A_1^* \times \cdots \times A_r^*) - R$을 $T$ 시간 안에 결정하는 기계가 된다.
   - (iii) 테이프가 $k$개인 기계가 $R$을 $T$ 시간 안에 결정하면, 테이프가 $k + 1$개인 어떤 기계가 $\chi_R$을 $T(n) + 2$ 시간 안에 계산한다.
   - (iv) 테이프가 $k$개인 기계가 $\chi_R$을 $T$ 시간 안에 계산하면, 테이프가 $k$개인 어떤 기계가 $R$을 $2T(n) + 2$ 시간 안에 결정한다.
2. (다항식으로 유계인 함수)
   - (i) 상수함수와 $n^d$은 다항식으로 유계이다. $S$가 다항식으로 유계이고 수 $N$이 있어 $n \ge N$인 모든 $n$에서 $T(n) \le S(n)$이면 $T$도 다항식으로 유계이다.
   - (ii) $S$와 $T$가 다항식으로 유계이면 $S(n) + T(n)$과 $S(n) \cdot T(n)$도 다항식으로 유계이다.
   - (iii) $S$와 $T$가 다항식으로 유계이면 $T(S(n))$도 다항식으로 유계이다.
   - (iv) $T$가 다항식으로 유계이면 $C, d \ge 1$인 수가 있어 $P(n) = C n^d + C$가 모든 $n$에서 $T(n) \le P(n)$과 $n \le P(n)$을 만족한다. 수 $C$, $d$가 무엇이든 $m \le n$이면 $C m^d + C \le C n^d + C$이다.
3. ($\operatorname{DTIME}$)
   - (i) 수 $D$가 있어 모든 $n$에서 $S(n) \le D \cdot T(n) + D$이면 $\operatorname{DTIME}(S) \subseteq \operatorname{DTIME}(T)$이다.
   - (ii) (알파벳) $L \subseteq A^*$이고 $A$ 위의 언어 $L$을 $T$ 시간 안에 결정하는 기계가 있다고 하자. $B$가 $L \subseteq B^*$인 입력 알파벳이면 $B$ 위의 언어 $L$을 $T(n) + 2n + 3$ 시간 안에 결정하는 기계가 있다. $B \subseteq A$이면 $T$ 시간 안에 결정하는 기계가 있다.
   - (iii) $L \subseteq B^*$이고 $B$가 입력 알파벳이라 하자. 다항식으로 유계인 함수 $T$와, $B$ 위의 언어 $L$을 $T$ 시간 안에 결정하는 기계가 있는 것은 정확히 $L \in \operatorname{DTIME}(n^d)$인 $d \ge 1$이 있을 때이다.
4. (공간) $M$은 테이프가 $k$개인 기계이고 $\vec{x} \in A_1^* \times \cdots \times A_r^*$, $r \le k$이며 $A_i$의 원소는 $M$의 자료 글자라 하자. $I_M(\vec{x})$에서 시작한 계산에서 다음이 성립한다.
   - (i) $u_i(t) \le t + 1$이다. $u_i(t) \le u_i(t + 1) \le u_i(t) + 1$이다. $M$이 시각 $h$에 멈추면 $t \ge h$에서 $u_i(t) = u_i(h)$이다.
   - (ii) $s \le t$이고 $j \ge u_i(t)$이면 $s$걸음 뒤 테이프 $i$의 칸 $j$의 글자는 처음과 같다. 특히 $i > r$이고 $j \ge u_i(t)$이면 그 글자는 $\square$이다.
   - (iii) $M$이 입력을 고치지 않고 $T(n)$걸음 안에 멈추면, 쓴 공간은 모든 시각에서 $(k - 1)(T(n) + 1)$ 이하이다.
   - (iv) $M$이 입력을 고치지 않으면 테이프 $1$은 늘 $\operatorname{tape}(x_1)$이고 그 머리의 자리는 늘 $0$ 이상 $|x_1| + 1$ 이하이다.
:::

:::english
Turing machines, configurations, the initial configuration $I_M$, halting times, $\operatorname{tape}$, $\operatorname{out}$ and data letters are as in "Turing machine"; alphabets, words and their lengths, and languages are as in "languages and operations on languages". Integers $\ge 0$ are called numbers, and powers $n^d$ of numbers ($d \ge 0$, $n^0 = 1$, in particular $0^0 = 1$) are as in "divisors of a prime power". An **input alphabet** is an alphabet that contains neither $\square$ nor ${\blacktriangleright}$. Let $r \ge 1$ and let $A_1, \dots, A_r$, $A$ be input alphabets. $A_1^* \times \cdots \times A_r^*$ is the set of all sequences of words $\vec{x} = (x_1, \dots, x_r)$ with $x_i \in A_i^*$, and $n = |x_1| + \cdots + |x_r|$ is called the **length** of $\vec{x}$. Below, $S$ and $T$ are functions from numbers to numbers.

**Computing within a time.** Let $M$ be a Turing machine with $k \ge r$ tapes such that all elements of $A_1, \dots, A_r$ are data letters of $M$. $M$ **computes** a function $f : A_1^* \times \cdots \times A_r^* \to A^*$ **in time $T$** if, for every input $\vec{x}$ of length $n$, $M$ halts from $I_M(\vec{x})$ within $T(n)$ steps and the word then read from the last tape $k$ is $f(\vec{x})$.

**Deciding within a time.** Consider a machine whose set of halting states is $H = \{q_+, q_-\}$ with two distinct states, of which $q_+$ is designated the **accepting state** and $q_-$ the **rejecting state**. It **accepts** the input if it halts in $q_+$ and **rejects** it if it halts in $q_-$. Such a machine $M$ (with $k \ge r$ tapes and the elements of the $A_i$ among its data letters) **decides** $R \subseteq A_1^* \times \cdots \times A_r^*$ **in time $T$** if, for every input $\vec{x}$ of length $n$, $M$ halts from $I_M(\vec{x})$ within $T(n)$ steps, accepting if $\vec{x} \in R$ and rejecting if $\vec{x} \notin R$. For $r = 1$, $R$ is a language over $A_1$. The function $\chi_R : A_1^* \times \cdots \times A_r^* \to \{0, 1\}^*$ whose value is the word $1$ of length $1$ if $\vec{x} \in R$ and the word $0$ of length $1$ if $\vec{x} \notin R$ is the **characteristic function** of $R$.

**$\operatorname{DTIME}(T)$.** $\operatorname{DTIME}(T)$ is the set of all languages $L$ for which there are an input alphabet $A$ with $L \subseteq A^*$, a number $C$, and a Turing machine deciding the language $L$ over $A$ in time $C \cdot T(n) + C$. If $T(n)$ is $n^d$ or $n$, we write $\operatorname{DTIME}(n^d)$ or $\operatorname{DTIME}(n)$.

**Polynomially bounded.** $T$ is **polynomially bounded** if there are numbers $C$, $d$ with $T(n) \le C n^d + C$ for all numbers $n$.

**Space.** In the computation from a configuration $c$ of $M$, let $p_i^s$ be the position of the head of tape $i$ after $s$ steps. The largest of $p_i^0, p_i^1, \dots, p_i^t$ plus $1$ is written $u_i(t)$ and called the **number of cells used up to time $t$** on tape $i$. A machine $M$ with $k \ge 2$ tapes **does not change its input** if, whenever $\delta(q, a) = (q', b, m)$, we have $b_1 = a_1$, and $m_1 \le 0$ if $a_1 = \square$. Then tape $1$ is called the **input tape** and the others the **work tapes**, and $u_2(t) + \cdots + u_k(t)$ is the **space used up to time $t$**.

The following hold.

1. (Computing and deciding) Let $R \subseteq A_1^* \times \cdots \times A_r^*$.
   - (i) Let a machine with $k$ tapes compute $f$ in time $T$ and let $\vec{x}$ have length $n$. If $k > r$ then $|f(\vec{x})| \le T(n)$; if $k = r$ then $|f(\vec{x})|$ is at most the larger of $|x_r|$ and $T(n)$.
   - (ii) Exchanging the accepting and rejecting states of a machine deciding $R$ in time $T$ gives a machine deciding $(A_1^* \times \cdots \times A_r^*) - R$ in time $T$.
   - (iii) If a machine with $k$ tapes decides $R$ in time $T$, then some machine with $k + 1$ tapes computes $\chi_R$ in time $T(n) + 2$.
   - (iv) If a machine with $k$ tapes computes $\chi_R$ in time $T$, then some machine with $k$ tapes decides $R$ in time $2T(n) + 2$.
2. (Polynomially bounded functions)
   - (i) Constant functions and $n^d$ are polynomially bounded. If $S$ is polynomially bounded and there is a number $N$ with $T(n) \le S(n)$ for all $n \ge N$, then $T$ is polynomially bounded.
   - (ii) If $S$ and $T$ are polynomially bounded, so are $S(n) + T(n)$ and $S(n) \cdot T(n)$.
   - (iii) If $S$ and $T$ are polynomially bounded, so is $T(S(n))$.
   - (iv) If $T$ is polynomially bounded, there are numbers $C, d \ge 1$ such that $P(n) = C n^d + C$ satisfies $T(n) \le P(n)$ and $n \le P(n)$ for all $n$. For any numbers $C$, $d$, if $m \le n$ then $C m^d + C \le C n^d + C$.
3. ($\operatorname{DTIME}$)
   - (i) If there is a number $D$ with $S(n) \le D \cdot T(n) + D$ for all $n$, then $\operatorname{DTIME}(S) \subseteq \operatorname{DTIME}(T)$.
   - (ii) (Alphabets) Let $L \subseteq A^*$ and suppose that some machine decides the language $L$ over $A$ in time $T$. If $B$ is an input alphabet with $L \subseteq B^*$, some machine decides the language $L$ over $B$ in time $T(n) + 2n + 3$. If $B \subseteq A$, some machine does so in time $T$.
   - (iii) Let $L \subseteq B^*$ with $B$ an input alphabet. There are a polynomially bounded function $T$ and a machine deciding the language $L$ over $B$ in time $T$ exactly when $L \in \operatorname{DTIME}(n^d)$ for some $d \ge 1$.
4. (Space) Let $M$ be a machine with $k$ tapes, $\vec{x} \in A_1^* \times \cdots \times A_r^*$, $r \le k$, and let the elements of the $A_i$ be data letters of $M$. The following hold in the computation from $I_M(\vec{x})$.
   - (i) $u_i(t) \le t + 1$, and $u_i(t) \le u_i(t + 1) \le u_i(t) + 1$. If $M$ halts at time $h$, then $u_i(t) = u_i(h)$ for $t \ge h$.
   - (ii) If $s \le t$ and $j \ge u_i(t)$, then after $s$ steps the letter in cell $j$ of tape $i$ is the same as at the beginning. In particular, if $i > r$ and $j \ge u_i(t)$, that letter is $\square$.
   - (iii) If $M$ does not change its input and halts within $T(n)$ steps, then the space used is at most $(k - 1)(T(n) + 1)$ at all times.
   - (iv) If $M$ does not change its input, then tape $1$ is always $\operatorname{tape}(x_1)$, and the position of its head is always at least $0$ and at most $|x_1| + 1$.
:::

## 직관

같은 문제를 푸는 두 방법을 견주려면 비용을 재야 합니다. 튜링 기계에서는 걸음의 수가 시간이고, 머리가 간 칸의 수가 공간입니다. 입력이 길면 오래 걸리는 것이 당연하므로, 시간은 숫자 하나가 아니라 입력의 길이 $n$의 함수 $T(n)$으로 말합니다. "$T$ 시간 안에"는 길이가 $n$인 모든 입력에서, 곧 가장 오래 걸리는 입력에서도 $T(n)$걸음을 넘지 않는다는 뜻입니다.

기계의 답을 읽는 방법은 둘입니다. 예, 아니오만 필요하면 멈춘 상태를 보고, 단어가 필요하면 마지막 테이프를 읽습니다. (1)은 예, 아니오의 경우에 두 방법이 거의 같다는 것입니다. 상태로 답하는 기계에는 답을 적을 테이프를 하나 붙이면 되고, 테이프에 답을 적는 기계는 멈추기 전에 머리를 왼쪽 끝으로 데려가 적힌 답을 읽으면 됩니다. 머리는 한 걸음에 한 칸만 가므로 돌아가는 데 드는 걸음은 그때까지 쓴 시간보다 많지 않습니다.

상수배를 무시하는 까닭은, 상수가 기계를 어떻게 정의했는지에 따라 바뀌기 때문입니다. 테이프를 하나 더 주거나 글자를 늘리면 걸음 수가 몇 배씩 달라집니다. (3)의 (i)은 $\operatorname{DTIME}(T)$가 그런 차이를 보지 않는다는 것입니다.

다항식으로 유계라는 말은 상수뿐 아니라 지수도 보지 않습니다. 그래서 (2)처럼 더하고 곱하고 겹쳐 써도 그 안에 머뭅니다. 특히 (iii)이 중요합니다. 한 계산의 결과를 다른 계산의 입력으로 넘기면 시간이 $T(S(n))$ 꼴로 나오기 때문입니다.

공간을 셀 때 입력 테이프를 빼는 것은, 입력보다 훨씬 적은 공간만 쓰는 계산을 말하기 위해서입니다. 대신 입력 테이프를 메모지로 쓰지 못하도록 고치지 못하게 하고, 입력이 끝난 곳을 지나 멀리 가지도 못하게 합니다.

## 성질의 증명

:::proof
정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다. 양수를 곱하면 부등호가 유지된다는 것은 (Z3)이고, $0$을 곱하면 양변이 $0$이므로 $0$ 이상인 수를 곱해도 $\le$가 유지된다. $u_i(t)$에 쓰는 최대 원소는 [[well-ordering-principle|정렬 원리]]의 (4)가 준다. "튜링 기계의 (3)"은 [[turing-machine|튜링 기계]] 항목의 (3)을 뜻하고, 다른 번호도 같다. 아래에서 새로 만드는 기계의 상태와 글자의 집합은 유한집합 둘의 합집합이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 3에 의해 유한하다.

**(1)** (i) 튜링 기계의 (3)의 (iii)에 의해, 시각 $h \le T(n)$에 테이프 $k$에서 읽는 단어의 길이는 $k > r$이면 $0$과 $h$ 가운데 크거나 같은 쪽, $k = r$이면 $|x_r|$와 $h$ 가운데 크거나 같은 쪽 이하이다.

(ii) 두 멈춤 상태의 역할만 바꾸었으므로 계산은 그대로이다.

(iii) $R$을 결정하는 기계를 $M = (k, \Gamma, Q, q_0, \{q_+, q_-\}, \delta)$라 하자. $e$를 $Q$의 원소가 아닌 정수, $e_1$, $e_0$을 $Q \cup \{e\}$의 원소가 아닌 서로 다른 정수라 하고, 테이프가 $k + 1$개, 글자의 집합이 $\Gamma \cup \{0, 1\}$, 상태의 집합이 $Q \cup \{e_1, e_0, e\}$, 처음 상태가 $q_0$, 멈춤 상태의 집합이 $\{e\}$인 기계 $M^+$를 다음과 같이 정한다.
- 상태 $q \in Q - \{q_+, q_-\}$에서 테이프 $1, \dots, k$의 글자가 모두 $\Gamma$의 원소이면, 그 테이프들에서는 $\delta$를 따르고 테이프 $k + 1$에서는 읽은 글자를 그대로 쓰고 움직이지 않는다.
- 상태 $q_+$에서는 모든 글자를 그대로 쓰고 테이프 $k + 1$의 머리만 오른쪽으로 한 칸 옮기고 $e_1$로 간다. 상태 $q_-$에서는 같은 일을 하고 $e_0$으로 간다.
- 상태 $e_1$에서 테이프 $k + 1$의 글자가 ${\blacktriangleright}$가 아니면 그 자리에 $1$을 쓰고, 상태 $e_0$에서는 같은 경우에 $0$을 쓴다. 다른 테이프의 글자는 그대로 쓰고, 머리는 모두 움직이지 않고 $e$로 간다.
- 나머지 경우에는 모든 글자를 그대로 쓰고 머리를 움직이지 않고 $e$로 간다.

(가), (나), (다)가 성립하므로 $M^+$는 튜링 기계이다. $\varphi$를 $Q$의 원소를 그대로 보내는 함수, $\sigma$를 $\sigma(i) = i$로 두면 $M^+$는 $(\varphi, \sigma)$로 $M$을 품는다. $I_{M^+}(\vec{x})$는 $I_M(\vec{x})$ 위에 있다. $M$이 시각 $h \le T(n)$에 멈춘다고 하자. 튜링 기계의 (5)에 의해 $M^+$는 $h$걸음 뒤에 $\vec{x} \in R$이면 상태 $q_+$, 아니면 상태 $q_-$에 있고, 테이프 $k + 1$은 $\operatorname{tape}(\varepsilon)$, 그 머리는 칸 $0$에 있다. 그다음 두 걸음에 머리가 칸 $1$로 가서 $1$ 또는 $0$을 쓰고 멈춘다. 이 테이프에서 읽는 단어는 $\chi_R(\vec{x})$이고 멈춘 시각은 $h + 2 \le T(n) + 2$이다.

(iv) $\chi_R$을 계산하는 기계를 $M = (k, \Gamma, Q, q_0, H, \delta)$라 하자. $\ell$, $e$, $q_+$, $q_-$를 $Q$의 원소가 아닌 서로 다른 네 정수라 하고, $\varphi : Q \to (Q - H) \cup \{\ell, e, q_+, q_-\}$를 $q \notin H$이면 $\varphi(q) = q$, $q \in H$이면 $\varphi(q) = \ell$로 정한다. 테이프가 $k$개, 글자의 집합이 $\Gamma$, 상태의 집합이 $(Q - H) \cup \{\ell, e, q_+, q_-\}$, 처음 상태가 $\varphi(q_0)$, 멈춤 상태의 집합이 $\{q_+, q_-\}$인 기계 $M'$을 다음과 같이 정한다. 여기서 "$\ell$에서"부터는 모든 테이프에 읽은 글자를 그대로 쓰고, 테이프 $k$ 밖의 머리는 움직이지 않는다.
- $q \in Q - H$에서 $\delta(q, a) = (q', b, m)$이면 $M'$은 $b$를 쓰고 $m$만큼 움직이고 상태 $\varphi(q')$으로 간다.
- $\ell$에서 테이프 $k$의 글자가 ${\blacktriangleright}$가 아니면 그 머리를 왼쪽으로 한 칸 옮기고 $\ell$에 머문다. ${\blacktriangleright}$이면 오른쪽으로 한 칸 옮기고 $e$로 간다.
- $e$에서 테이프 $k$의 글자가 $1$이면 $q_+$로, $1$이 아니면 $q_-$로 가고, 머리는 움직이지 않는다.

$M'$은 $\varphi$와 $\sigma(i) = i$로 $M$을 품고, $I_{M'}(\vec{x})$는 $I_M(\vec{x})$ 위에 있다. $M$이 시각 $h \le T(n)$에 멈춘다고 하자. 튜링 기계의 (5)에 의해 $h$걸음 뒤 $M'$은 상태 $\ell$에 있고 테이프와 머리의 자리는 $M$의 것과 같다. 테이프 $k$의 머리의 자리를 $p$라 하면 튜링 기계의 (3)의 (i)에 의해 $p \le h$이다. 테이프에서 ${\blacktriangleright}$가 적힌 칸은 칸 $0$뿐이므로 $M'$은 $p$걸음에 칸 $0$으로 가고, 한 걸음 더 들여 칸 $1$로 가서 상태가 $e$가 되고, 한 걸음 더 들여 멈춘다. 테이프 $k$에서 읽는 단어가 $\chi_R(\vec{x})$이고 길이가 $1$이므로 칸 $1$의 글자는 $\vec{x} \in R$이면 $1$, 아니면 $0$이다. 따라서 $M'$은 $R$을 결정하고, 멈춘 시각은 $h + p + 2 \le 2T(n) + 2$이다.

**(2)** 거듭제곱의 계산은 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 (1)을 쓴다. 먼저 두 가지를 보인다.

(a) $m \le n$이면 $m^d \le n^d$이다. $d$에 대한 [[mathematical-induction|귀납법]]이다. $d = 0$이면 양변이 $1$이고, $m^{d+1} = m^d \cdot m \le n^d \cdot m \le n^d \cdot n = n^{d+1}$이다. 특히 $n \ge 1$이면 $n^d \ge 1^d = 1$이다.

(b) $d \le e$이면 모든 $n$에서 $n^d \le n^e + 1$이다. $n = 0$이면 $n^d$은 $0$ 또는 $1$이므로 성립한다. $n \ge 1$이면 (a)에 의해 $n^{e-d} \ge 1$이므로 $n^d \le n^d \cdot n^{e-d} = n^e$이다.

(i) 상수함수 $T(n) = a$는 $T(n) \le a \cdot n^0 + a$이고, $n^d \le 1 \cdot n^d + 1$이다. $n \ge N$인 모든 $n$에서 $T(n) \le S(n) \le Cn^d + C$라 하자. $n < N$인 모든 $n$에서 $T(n) \le K$인 수 $K$가 있다. $N$에 대한 귀납법으로, $N = 0$이면 $K = 0$이면 되고, $N$에서 $K$이면 $N + 1$에서는 $K + T(N)$이면 된다. 그러면 모든 $n$에서 $T(n) \le (C + K) n^d + (C + K)$이다.

(ii) 모든 $n$에서 $S(n) \le C n^d + C$, $T(n) \le D n^e + D$라 하고, $m$을 $d$와 $e$ 가운데 크거나 같은 쪽이라 하자. (b)에 의해
$$
\begin{aligned}
S(n) + {}&T(n) \\
&\le C(n^m + 1) + C \\
&\quad + D(n^m + 1) + D \\
&\le 2(C + D) n^m + 2(C + D)
\end{aligned}
$$
이다. 또 $n^d \le n^{d+e} + 1$이고 $n^e \le n^{d+e} + 1$이므로
$$
\begin{aligned}
S(n)&T(n) \\
&\le CD (n^d + 1)(n^e + 1) \\
&= CD (n^{d+e} + n^d + n^e + 1) \\
&\le 3CD n^{d+e} + 3CD
\end{aligned}
$$
이다.

(iii) $T(n) \le C n^d + C$이므로 $T(S(n)) \le C \cdot S(n)^d + C$이다. $S(n)^0 = 1$은 (i)에 의해 다항식으로 유계이고, $S(n)^{j+1} = S(n)^j \cdot S(n)$이므로 (ii)와 귀납법에 의해 $S(n)^d$도 다항식으로 유계이다. 상수를 곱하고 더한 것은 (i), (ii)에 의해, 그보다 작거나 같은 $T(S(n))$은 (i)에 의해 다항식으로 유계이다.

(iv) $T(n) \le C_0 n^{d_0} + C_0$이라 하자. $d = d_0 + 1$, $C = 2C_0 + 1$로 둔다. (b)에 의해 $T(n) \le C_0 (n^d + 1) + C_0 \le C n^d + C$이고, $n = n^1 \le n^d + 1 \le C n^d + C$이다. 뒤 문장은 (a)이다.

**(3)** (i) $L \in \operatorname{DTIME}(S)$이고 어떤 기계가 $L$을 $C \cdot S(n) + C$ 시간 안에 결정하면
$$
\begin{aligned}
C \cdot {}&S(n) + C \\
&\le CD \cdot T(n) + CD + C \\
&\le (CD + C) T(n) + (CD + C)
\end{aligned}
$$
이므로 같은 기계가 $L \in \operatorname{DTIME}(T)$를 보여 준다.

(ii) $M$이 $A$ 위의 언어 $L$을 $T$ 시간 안에 결정한다고 하자. $B \subseteq A$이면 $B^* \subseteq A^*$이므로 $M$은 $B$ 위의 언어 $L$도 $T$ 시간 안에 결정한다. 일반의 경우를 보자. $L \subseteq A^* \cap B^*$이므로 $L$의 단어의 글자는 모두 $A \cap B$의 원소이다. $M = (k, \Gamma, Q, q_0, \{q_+, q_-\}, \delta)$라 하고, $g$와 $\ell$을 $Q$의 원소가 아닌 서로 다른 정수라 하자. 글자의 집합이 $\Gamma \cup B$, 상태의 집합이 $Q \cup \{g, \ell\}$, 처음 상태가 $g$이고 멈춤 상태가 $M$과 같은 기계 $M'$을 다음과 같이 정한다. $g$와 $\ell$에서는 모든 테이프에 읽은 글자를 그대로 쓰고, 테이프 $1$ 밖의 머리는 움직이지 않는다.
- $g$에서 테이프 $1$의 글자가 ${\blacktriangleright}$이거나 $A \cap B$의 원소이면 그 머리를 오른쪽으로 한 칸 옮기고 $g$에 머문다. $\square$이면 왼쪽으로 한 칸 옮기고 $\ell$로 간다. 그 밖의 글자이면 움직이지 않고 $q_-$로 간다.
- $\ell$에서 테이프 $1$의 글자가 ${\blacktriangleright}$가 아니면 그 머리를 왼쪽으로 한 칸 옮기고 $\ell$에 머문다. ${\blacktriangleright}$이면 움직이지 않고 $q_0$으로 간다.
- $q \in Q - \{q_+, q_-\}$에서 읽은 글자가 모두 $\Gamma$의 원소이면 $\delta$를 따른다. 나머지 경우에는 글자를 그대로 쓰고 움직이지 않고 $q_-$로 간다.

길이가 $n$인 $x \in B^*$를 입력으로 한다. $x$에 $A \cap B$의 원소가 아닌 글자가 있으면 $x \notin L$이고, 그런 첫 글자가 칸 $j \le n$에 있으면 $M'$은 $j$걸음에 칸 $j$로 가서 한 걸음 더 들여 거부한다. 멈춘 시각은 $j + 1 \le n + 1$이다. 없으면 $M'$은 $n + 1$걸음에 칸 $n + 1$로 가고, 한 걸음에 칸 $n$으로 돌아와 상태가 $\ell$이 되고, $n$걸음에 칸 $0$으로 가고, 한 걸음에 상태가 $q_0$이 된다. 여기까지 $2n + 3$걸음이고, 이때의 배치는 상태와 테이프와 머리의 자리가 $I_M(x)$의 것과 같다. 그다음은 튜링 기계의 (5)를 $Q$의 원소를 그대로 보내는 $\varphi$와 $\sigma(i) = i$에 써서, $M'$은 $M$이 멈출 때까지 $M$과 같은 상태를 지나고 $M$이 이른 $q_+$나 $q_-$에서 멈춘다. $x \in A^*$이므로 답은 $x \in L$인지와 맞고, 멈춘 시각은 $T(n) + 2n + 3$ 이하이다.

(iii) $B$ 위의 언어 $L$이 다항식으로 유계인 $T$의 시간 안에 결정되면, (2)의 (iv)의 $C$, $d$로 $T(n) \le C n^d + C$이므로 $L \in \operatorname{DTIME}(n^d)$이다. 거꾸로 $L \in \operatorname{DTIME}(n^d)$이면 어떤 $A$ 위의 언어 $L$이 $C n^d + C$ 시간 안에 결정되고, (ii)에 의해 $B$ 위의 언어 $L$이 $C n^d + C + 2n + 3$ 시간 안에 결정된다. 이 함수는 (2)의 (i), (ii)에 의해 다항식으로 유계이다.

**(4)** (i) 머리가 모두 칸 $0$에서 시작하므로 튜링 기계의 (3)의 (i)에 의해 $p_i^s \le s$이고, $u_i(t) \le t + 1$이다. $u_i(t + 1)$은 $u_i(t)$와 $p_i^{t+1} + 1$ 가운데 크거나 같은 쪽이고, $p_i^{t+1} + 1 \le p_i^t + 2 \le u_i(t) + 1$이다. 시각 $h$에 멈추면 튜링 기계의 (2)에 의해 $s \ge h$에서 $p_i^s = p_i^h$이다.

(ii) 모든 $s' \le t$에서 $p_i^{s'} < u_i(t) \le j$이므로 머리는 시각 $t$까지 칸 $j$에 온 적이 없다. 튜링 기계의 (3)의 (i)을 시각 $0, 1, \dots, s - 1$에 차례로 쓰면 칸 $j$의 글자는 처음과 같다. $i > r$이면 처음 테이프가 $\operatorname{tape}(\varepsilon)$이고, $j \ge u_i(t) \ge 1$이므로 칸 $j$의 글자는 $\square$이다.

(iii) 멈춘 시각을 $h \le T(n)$이라 하면 (i)에 의해 모든 $t$에서 $u_i(t) \le u_i(h) \le T(n) + 1$이고, 작업 테이프는 $k - 1$개이다.

(iv) 늘 $b_1 = a_1$이므로 테이프 $1$은 바뀌지 않는다. 머리의 자리에 관한 말은 걸음에 대한 귀납법으로 보인다. 처음에는 $0$이다. 어떤 시각의 자리가 $|x_1|$ 이하이면 다음 자리는 $|x_1| + 1$ 이하이다. 자리가 $|x_1| + 1$이면 그 칸의 글자가 $\square$이므로 $m_1 \le 0$이고 다음 자리도 $|x_1| + 1$ 이하이다.
:::

## 예시와 반례

:::example[상수 시간에 결정되는 언어]
$1$로 시작하는 $\{0, 1\}$ 위의 단어 전체의 언어를 $L$이라 합시다. 테이프가 $1$개인 기계가 처음 상태에서 ${\blacktriangleright}$를 읽으면 오른쪽으로 한 칸 가고 상태 $s$가 되고, $s$에서 $1$을 읽으면 $q_+$로, $0$이나 $\square$를 읽으면 $q_-$로 가게 하면 됩니다. 모든 입력에서 $2$걸음에 멈춥니다. 따라서 $T$가 늘 $0$인 함수일 때에도 $L \in \operatorname{DTIME}(T)$입니다. 정의의 $C \cdot T(n) + C$에서 더하는 $C$가 $2$걸음을 맡기 때문입니다.
:::

:::example[0 과 1 을 맞바꾸는 함수]
[[turing-machine|튜링 기계]]의 예 '0 과 1 을 맞바꾸는 기계'는 테이프가 $1$개이므로 테이프 $1$이 입력 테이프이면서 마지막 테이프입니다. 이 기계는 $\{0, 1\}^*$에서 $\{0, 1\}^*$로 가는, $0$과 $1$을 맞바꾸는 함수를 $n + 2$ 시간 안에 계산합니다. 입력 $011$에서 $5$걸음 뒤에 읽는 단어가 $100$입니다. 이 기계는 입력을 고치므로 이 기계의 공간은 말하지 않습니다.
:::

:::counterexample[2의 거듭제곱은 다항식으로 유계가 아니다]
$T(n) = 2^n$이 다항식으로 유계라고 해 봅시다. 모든 $n$에서 $2^n \le C n^d + C$인 $C$, $d$가 있습니다. $n = 2^m$($m \ge 0$)을 넣으면 $n^d = 2^{md} \ge 1$이고 $C \le 2^C$이므로

$$
2^{2^m} \le 2C \cdot 2^{md} \le 2^{C + 1 + md}
$$

입니다. 따라서 모든 $m$에서 $2^m \le C + 1 + md$입니다. 그런데 $m \ge 4$이면 $2^m \ge m^2$입니다. $m = 4$에서 양쪽이 $16$이고, $2^m \ge m^2$이면 $2^{m+1} \ge 2m^2 \ge (m + 1)^2$이기 때문입니다. 마지막 부등식은 $2m^2 - (m + 1)^2 = m(m - 2) - 1 \ge 7$에서 나옵니다. $m = C + d + 5$로 두면

$$
\begin{aligned}
2^m \ge m^2 &= m(C + 5) + md \\
&> C + 1 + md
\end{aligned}
$$

이므로 모순입니다.
:::

:::counterexample[알파벳이 다르면 같은 기계를 쓸 수 없다]
$\{0, 1\}$ 위의 언어 $L = \{0, 1\}^*$은 첫 걸음에 무엇을 읽든 $q_+$로 가는 기계가 결정합니다. 같은 집합 $L$을 $\{0, 1, 2\}$ 위의 언어로 보면 글자 $2$가 나오는 단어를 거부해야 합니다. 그런데 $2$도 자료 글자로 갖는 이런 기계는 입력 $2$를 수용하므로 $\{0, 1, 2\}$ 위의 언어 $L$을 결정하지 않습니다. 그래서 (3)의 (ii)는 입력을 한 번 훑어 다른 글자가 있는지 먼저 보고, 그 값으로 $2n + 3$걸음을 더 씁니다.
:::

## 확인 질문

:::check[T(n) = n² + 3n + 7 이 다항식으로 유계라는 것을 보이는 C 와 d 를 찾아볼까요?]
정수 $n \ge 0$에서 $n \le n^2$이므로 $T(n) \le 4n^2 + 7 \le 7n^2 + 7$입니다. $C = 7$, $d = 2$이면 됩니다.
:::

:::check[어떤 기계가 언어 L 의 단어에서는 q₊ 로 멈추고 다른 단어에서는 멈추지 않는다면, 이 기계는 L 을 결정할까요?]
$L = A^*$이 아니면 결정하지 않습니다. 결정한다는 것은 모든 입력에서 정해진 걸음 안에 멈추라는 것이므로, $L$에 없는 단어에서도 멈추고 $q_-$에 이르러야 합니다.
:::
