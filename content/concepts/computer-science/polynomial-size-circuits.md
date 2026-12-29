---
title: 다항식 크기의 회로와 P/poly
title_en: Polynomial-Size Circuits and P/poly
aliases: [P/poly, 조언, 비균일 계산, 회로의 열, 계산을 회로로 펼치기, polynomial-size circuits, advice, non-uniform computation, circuit family]
kind: theorem
field: computer-science
msc: ["68Q06", "68Q15"]
level: undergrad
proof: full
summary: 길이마다 다항식 크기의 회로가 있는 언어의 모임을 P/poly 라 한다. 다항 시간에 결정되는 관계는 이런 회로를 가지며, 그 회로의 부호를 입력의 길이만 보고 다항 시간에 적을 수 있다. P/poly 는 길이마다 짧은 조언을 하나씩 받는 다항 시간 계산과 같고, 다항 시간 환원에 대하여 아래로 닫혀 있으며, 결정할 수 없는 언어도 원소로 갖는다.
requires: [boolean-circuit, computation-tableau, turing-machine, time-and-space-of-a-turing-machine, polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, polynomial-time-list-operations, polynomial-time-binary-arithmetic, polynomial-time-reduction, turing-machines-and-partial-recursive-functions, halting-problem, decidable-set-and-relation, formal-language, prime-number, well-ordering-principle, mathematical-induction]
sources:
  - ref: barak-introduction-tcs
    loc: "lec_03_computation.md:289 (#xorthreebits), 332; lec_11_running_time.md:574 (#nonuniformdef), 600 (#non-uniform-thm), 640–650, 702 (#obliviousnandtmthm), 747 (#nand-compiler), 783 (#characterizationofp), 804 (#adviceppoly), 831 (#Ppolyuncomputable)"
    checked: original
    note: "출처는 모든 길이에 회로가 있고 충분히 큰 길이에서 크기가 정해진 상한 이하라고 정의하며, 이 항목은 모든 길이에서 Cn^d + C 이하라고 정의한다. 출처는 머리의 자리가 입력에 달려 있지 않은 프로그램으로 먼저 바꾼 뒤 되풀이를 펼치고, 이 항목은 계산표의 칸마다 같은 회로를 놓는다. (2)와 (3)은 출처에서 풀이가 있는 연습문제이고, (5)는 출처도 정지 문제를 입력의 길이로 옮겨 얻는다. 예시 '1 의 개수가 홀수인 단어'는 출처의 XOR_n 과 같은 대상이다. 출처도 4n 걸음 이하로 계산해 보라고 하고(lec_03 의 332 줄), 되풀이를 펼치는 보기로 쓴다(lec_11 의 640–650 줄)."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Circuit/Boolean/PPoly.lean:71 (PPoly), 82 (mem_PPoly_iff_exists_circuits), 116 (of_slice_const); Complexity/Computability/Circuit/Boolean/MachineSimulation.lean:431 (acceptedWithin_mem_PPoly); Complexity/Computability/Circuit/Boolean/Advice.lean:72 (PPoly.of_advice), 250 (PPoly_eq_PAdvice)"
    checked: original
    note: "출처는 길이마다 가장 작은 회로의 크기가 다항식으로 유계인 것으로 정의한다. 출처의 기계는 테이프가 여러 개이고 상태와 머리의 자리와 칸의 글자를 따로 나타내지만, 이 항목은 테이프가 하나인 기계의 계산표를 쓴다. 길이를 정하면 답이 하나인 언어가 P/poly 에 속한다는 것도 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
회로, 크기, 회로의 부호 $\langle C \rangle$과 그 알파벳 $Q = \{0, 1, \dots, 6\}$, 언어의 길이 $n$인 부분을 계산한다는 것은 [[boolean-circuit|불 회로]]의 것이다. $\mathsf{FP}$와 $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], 수, 입력 알파벳, 다항식으로 유계, 시간 안에 결정한다는 것은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], $\le_{\mathrm{p}}$는 [[polynomial-time-reduction|다항 시간 환원]]의 것이다. 단어와 언어는 [[formal-language|언어와 언어의 연산]], 정지 집합 $\mathrm{K}$는 [[halting-problem|정지 문제]]의 것이다. $0^0 = 1$이다.

**$\mathsf{P/poly}$.** $L \subseteq \{0, 1\}^*$이라 하자. 다항식으로 유계인 함수 $s$가 있어, 모든 수 $n$에서 $L$의 길이 $n$인 부분을 계산하는 크기 $s(n)$ 이하의 회로가 있으면, $L$이 **다항식 크기의 회로를 갖는다**고 한다. 이런 언어 $L \subseteq \{0, 1\}^*$ 전체의 집합을 $\mathsf{P/poly}$라 한다. 이 정의는 $n$마다 회로가 있다는 것만 말하고, 회로를 하나씩 골라 늘어놓지 않는다.

**가장 작은 회로.** 두 단어의 **사전순**은 길이가 짧은 것을 앞에, 길이가 같으면 처음으로 다른 자리의 글자가 작은 것을 앞에 두는 순서이다. $L \in \mathsf{P/poly}$이면 $n$마다, $L$의 길이 $n$인 부분을 계산하는 크기가 가장 작은 회로 가운데 부호가 사전순으로 가장 앞인 것이 정확히 하나 있다. 이것을 $L$의 길이 $n$인 부분의 **가장 작은 회로**라 한다. 정의의 $s$가 무엇이든 그 크기는 $s(n)$ 이하이다.

다음이 성립한다.

1. (다항 시간 관계의 회로) $r \ge 1$이고 $R \subseteq (\{0, 1\}^*)^r$이 $\mathsf{P}$에 속한다고 하자. $\mathsf{FP}$의 원소인 함수 $c_R : (\{1\}^*)^r \to Q^*$와 수 $C_0$, $d_0$이 있어, 모든 수 $n_1, \dots, n_r$에 대하여 $n = n_1 + \cdots + n_r$로 둘 때 다음이 성립한다. $c_R(1^{n_1}, \dots, 1^{n_r})$은 입력이 $n$개, 출력이 $1$개이고 크기가 $C_0 n^{d_0} + C_0$ 이하인 회로 $C$의 부호이고, $|x_i| = n_i$인 모든 $x_1, \dots, x_r \in \{0, 1\}^*$에서
   $$
   \begin{aligned}
   &C(x_1 x_2 \cdots x_r) = 1\text{인 것은} \\
   &\text{정확히 } R(x_1, \dots, x_r)\text{일 때}
   \end{aligned}
   $$
   이다.
2. ($\mathsf{P}$의 언어) $L \subseteq \{0, 1\}^*$라 하자. $L \in \mathsf{P}$인 것은 정확히, 모든 $n$에서 $f(1^n)$이 $L$의 길이 $n$인 부분을 계산하는 회로의 부호인 함수 $f : \{1\}^* \to Q^*$가 $\mathsf{FP}$에 있을 때이다. $L \in \mathsf{P}$이면 $L \in \mathsf{P/poly}$이다.
3. (조언) $L \subseteq \{0, 1\}^*$에 대하여 다음 셋은 서로 같다.
   - (i) $L \in \mathsf{P/poly}$이다.
   - (ii) 입력 알파벳 $E$, $\mathsf{P}$에 속하는 $R \subseteq \{0, 1\}^* \times E^*$, 다항식으로 유계인 $p$가 있어, 모든 $n$에 대하여 다음을 만족하는 $a \in E^*$가 있다. $|a| \le p(n)$이고, 모든 $x \in \{0, 1\}^n$에서 $x \in L$인 것은 정확히 $R(x, a)$일 때이다.
   - (iii) $\mathsf{P}$에 속하는 $R \subseteq \{0, 1\}^* \times \{0, 1\}^*$과 수 $C, d \ge 1$이 있어, 모든 $n$에 대하여 다음을 만족하는 $a \in \{0, 1\}^*$가 있다. $|a| = C n^d + C$이고, 모든 $x \in \{0, 1\}^n$에서 $x \in L$인 것은 정확히 $R(x, a)$일 때이다.

   이런 $a$를 길이 $n$의 **조언**(advice)이라 한다. 조언은 $x$가 아니라 길이 $n$에만 달려 있다.
4. (다항 시간 환원) $L, J \subseteq \{0, 1\}^*$이고 $L \le_{\mathrm{p}} J$이며 $J \in \mathsf{P/poly}$이면 $L \in \mathsf{P/poly}$이다.
5. (단항 언어와 결정할 수 없는 언어)
   - (i) $L \subseteq \{1\}^*$이면 $L \in \mathsf{P/poly}$이다.
   - (ii) $U = \{1^x : x \in \mathrm{K}\}$는 $\mathsf{P/poly}$에 속한다. 그러나 $\{1\} \subseteq A$인 입력 알파벳 $A$와 함수 $T$를 어떻게 잡아도, $A$ 위의 언어 $U$를 $T$ 시간 안에 결정하는 튜링 기계는 없다. 특히 $U \notin \mathsf{P}$이다.
:::

:::english
Circuits, size, the code $\langle C \rangle$ of a circuit and its alphabet $Q = \{0, 1, \dots, 6\}$, and computing the part of a language of length $n$ are as in "Boolean circuits". $\mathsf{FP}$ and $\mathsf{P}$ are as in "polynomial-time functions"; numbers, input alphabets, polynomially bounded functions and deciding within a time as in "time and space of a Turing machine"; $\le_{\mathrm{p}}$ as in "polynomial-time reductions". Words and languages are as in "languages and operations on languages", and the halting set $\mathrm{K}$ as in "the halting problem". $0^0 = 1$.

**$\mathsf{P/poly}$.** Let $L \subseteq \{0, 1\}^*$. If there is a polynomially bounded function $s$ such that for every number $n$ there is a circuit of size at most $s(n)$ computing the part of $L$ of length $n$, we say that $L$ **has polynomial-size circuits**. The set of all such languages $L \subseteq \{0, 1\}^*$ is called $\mathsf{P/poly}$. This definition only says that a circuit exists for each $n$; it does not choose circuits one by one and list them.

**The smallest circuit.** In the **length-lexicographic order** of words, a shorter word comes first, and of two words of equal length the one with the smaller letter at the first position where they differ comes first. If $L \in \mathsf{P/poly}$, then for each $n$, among the circuits of smallest size computing the part of $L$ of length $n$ there is exactly one whose code comes first in this order. It is called the **smallest circuit** of the part of $L$ of length $n$. Whatever $s$ is in the definition, its size is at most $s(n)$.

The following hold.

1. (Circuits for polynomial-time relations) Let $r \ge 1$ and let $R \subseteq (\{0, 1\}^*)^r$ be in $\mathsf{P}$. There are a function $c_R : (\{1\}^*)^r \to Q^*$ in $\mathsf{FP}$ and numbers $C_0$, $d_0$ such that, for all numbers $n_1, \dots, n_r$, with $n = n_1 + \cdots + n_r$, the following holds. $c_R(1^{n_1}, \dots, 1^{n_r})$ is the code of a circuit $C$ with $n$ inputs, $1$ output and size at most $C_0 n^{d_0} + C_0$, and for all $x_1, \dots, x_r \in \{0, 1\}^*$ with $|x_i| = n_i$
   $$
   \begin{aligned}
   &C(x_1 x_2 \cdots x_r) = 1 \\
   &\text{exactly when } R(x_1, \dots, x_r).
   \end{aligned}
   $$
2. (Languages in $\mathsf{P}$) Let $L \subseteq \{0, 1\}^*$. Then $L \in \mathsf{P}$ exactly when there is a function $f : \{1\}^* \to Q^*$ in $\mathsf{FP}$ such that for every $n$, $f(1^n)$ is the code of a circuit computing the part of $L$ of length $n$. If $L \in \mathsf{P}$, then $L \in \mathsf{P/poly}$.
3. (Advice) For $L \subseteq \{0, 1\}^*$ the following three are equivalent.
   - (i) $L \in \mathsf{P/poly}$.
   - (ii) There are an input alphabet $E$, a relation $R \subseteq \{0, 1\}^* \times E^*$ in $\mathsf{P}$ and a polynomially bounded $p$ such that for every $n$ there is $a \in E^*$ with the following property. $|a| \le p(n)$, and for all $x \in \{0, 1\}^n$ we have $x \in L$ exactly when $R(x, a)$.
   - (iii) There are a relation $R \subseteq \{0, 1\}^* \times \{0, 1\}^*$ in $\mathsf{P}$ and numbers $C, d \ge 1$ such that for every $n$ there is $a \in \{0, 1\}^*$ with the following property. $|a| = C n^d + C$, and for all $x \in \{0, 1\}^n$ we have $x \in L$ exactly when $R(x, a)$.

   Such an $a$ is called an **advice** for length $n$. The advice depends only on the length $n$, not on $x$.
4. (Polynomial-time reductions) If $L, J \subseteq \{0, 1\}^*$, $L \le_{\mathrm{p}} J$ and $J \in \mathsf{P/poly}$, then $L \in \mathsf{P/poly}$.
5. (Unary languages and an undecidable language)
   - (i) If $L \subseteq \{1\}^*$, then $L \in \mathsf{P/poly}$.
   - (ii) $U = \{1^x : x \in \mathrm{K}\}$ is in $\mathsf{P/poly}$. However, for no input alphabet $A$ with $\{1\} \subseteq A$ and no function $T$ is there a Turing machine deciding the language $U$ over $A$ in time $T$. In particular $U \notin \mathsf{P}$.
:::

## 직관

시험을 보러 갈 때 쪽지 한 장을 가져가도 된다고 합시다. 다만 쪽지는 시험 문제를 보기 전에, 문제의 글자 수만 알고 적어야 합니다. 글자 수가 같은 문제에는 모두 같은 쪽지를 씁니다. 쪽지의 길이는 문제의 길이에 대한 다항식을 넘지 못하고, 시험장에서 쓰는 시간도 다항식 이하입니다. 이렇게 풀 수 있는 문제의 모임이 $\mathsf{P/poly}$이고, 쪽지가 (3)의 조언입니다. 길이 $n$인 입력을 위한 회로를 통째로 적은 것이 조언의 좋은 예입니다.

(1)은 튜링 기계의 계산을 회로로 펼치는 방법입니다. [[computation-tableau|계산표]]에서 칸 하나는 앞 줄의 세 칸으로 정해집니다. 이 규칙은 기계만의 것이고 입력의 길이와 상관없으므로, 칸 하나를 계산하는 회로의 크기는 정해진 수입니다. 표의 칸마다 같은 회로를 하나씩 놓고 앞 줄에 이어 붙이면 표 전체를 계산하는 회로가 됩니다. 칸의 개수가 다항식 이하이므로 전체 크기도 그렇습니다.

모든 칸에 크기가 같은 회로를 놓는 데에는 까닭이 있습니다. 그러면 몇 째 줄 몇 째 칸의 게이트가 몇 번인지를 곱셈과 덧셈으로 바로 알 수 있습니다. 회로의 부호를 처음부터 끝까지 규칙대로 적어 내려갈 수 있고, 그래서 $1^n$에서 회로의 부호를 주는 함수가 다항 시간에 계산됩니다.

(2)와 (5)를 함께 보면 $\mathsf{P}$와 $\mathsf{P/poly}$의 차이가 드러납니다. $\mathsf{P}$의 언어에서는 길이마다의 회로를 기계 하나가 다항 시간에 만들어 냅니다. $\mathsf{P/poly}$는 회로가 있기만 하면 되고, 그것을 어떻게 찾는지는 묻지 않습니다. 그래서 답이 길이에만 달린 언어는 그 답이 아무리 알기 어려워도 $\mathsf{P/poly}$에 들어갑니다. 길이마다 답 한 글자를 적어 두면 되기 때문입니다.

(4)에서는 조심할 것이 하나 있습니다. 길이가 같은 입력들도 환원한 뒤에는 길이가 서로 다를 수 있습니다. 그래서 나올 수 있는 길이마다 조언을 하나씩 모두 가져갑니다. 그 길이들은 다항식 이하이므로 모두 모아도 짧습니다.

## 증명

:::idea
(1)은 $R$을 테이프가 하나인 기계로 결정하고, 계산표의 칸을 $0$과 $1$의 단어로 적어 칸마다 같은 크기의 회로를 놓는다. 게이트의 번호가 줄, 칸, 칸 안의 차례에 대한 식이 되므로 부호를 목록 모으기로 적을 수 있다. (3)은 회로의 부호를 조언으로 쓰고, 거꾸로는 (1)의 회로에서 조언의 자리에 상수를 넣는다. (4)와 (5)는 (3)에서 나온다.
:::

:::hint[칸을 0과 1로 적기]
칸에 들어갈 수 있는 것이 $\kappa$가지이면, $i$번째 것을 $i$번째 자리만 $1$인 길이 $\kappa$인 단어로 적어 보세요. 첫 줄에서 입력 글자가 적힌 칸은 게이트 몇 가지로 만들 수 있나요?
:::

:::hint[조언의 길이 맞추기]
회로의 부호를 $0$, $1$로 옮긴 단어의 뒤에 $1$을 하나 적고 $0$을 채우면, 원래 단어를 되찾을 수 있나요?
:::

:::proof
[[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 번호는 "TS", [[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 번호는 "LO", [[boolean-circuit|불 회로]]의 번호는 "BC", [[computation-tableau|계산표와 국소 규칙]]의 번호는 "CT"를 붙여 인용한다. 글자 $\# = 2$, $\mathtt{;} = 4$와 ${\blacktriangleright}$, $\square$는 [[turing-machine|튜링 기계]]의 것이다. 합성, 경우 나누기, 논리 연산은 CL (1)–(4)에 의하며 다시 적지 않는다. 정수의 부등식은 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다.

**가장 작은 회로.** $L$의 길이 $n$인 부분을 계산하는 회로의 크기 전체의 집합은 공집합이 아니고 아래로 유계이므로 [[well-ordering-principle|정렬 원리]]의 3에 의해 가장 작은 원소가 있다. 이 크기의 회로의 부호 가운데 길이가 가장 짧은 것들만 남기고, 첫째 글자가 가장 작은 것들만, 이어서 둘째 글자가 가장 작은 것들만 남기는 일을 그 길이만큼 되풀이하면 단어가 하나 남는다. 이것이 사전순으로 가장 앞인 부호이고, BC (5)의 (i)에 의해 회로도 하나이다. 크기가 $s(n)$ 이하인 회로가 있으므로 가장 작은 크기는 $s(n)$ 이하이다.

**(1)** *기계.* $\langle \vec{x} \rangle = x_1 \# x_2 \# \cdots \# x_r$이라 하자. CL (8)의 (ii)에 의해 언어 $L_R = \{\langle \vec{x} \rangle : \vec{x} \in R\}$은 $\mathsf{P}$에 속한다. PF (5)의 (ii)와 TS (2)의 (iv)에 의해, $\{0, 1, \#\}$ 위의 언어 $L_R$을 $P(m) = C_1 m^{d_1} + C_1$ 시간 안에 결정하는 테이프가 $1$개인 기계 $M = (1, \Gamma, Q_M, q_0, H, \delta)$와 수 $C_1$, $d_1$이 있다. $M$의 수용 상태를 $q_+$라 하고, $\Delta$, $\nu$, $e = (\nu, \square)$, 국소 규칙 $F$를 CT의 것이라 하자.

$n_1, \dots, n_r$를 정하고 $n = n_1 + \cdots + n_r$, $N = n + r - 1$, $T = P(N)$, $W = N + T + 1$로 둔다. $|x_i| = n_i$이면 $|\langle \vec{x} \rangle| = N$이고, $W > N$이고 $W > T$이다. $\langle \vec{x} \rangle$에서 시작한 $M$의 시각 $T$까지의 폭 $W$인 계산표를 $a_{t,j}$라 하고 $a_{t,-1} = a_{t,W} = e$로 둔다. $0 \le t < T$, $0 \le j < W$에서 CT (5)에 의해
$$
\begin{aligned}
a_{t+1,j} = F(&a_{t,j-1}, a_{t,j}, \\
&a_{t,j+1})
\end{aligned}
$$
이다.

*칸을 적는 단어.* $\Delta$의 원소를 $c_1, \dots, c_\kappa$로 늘어놓고 $\beta(c_i) = 0^{i-1} 1 0^{\kappa - i}$로 둔다. $\beta$는 단사이므로 $l, a, a' \in \Delta$에서
$$
\begin{aligned}
&G(\beta(l)\beta(a)\beta(a')) \\
&\quad = \beta(F(l, a, a'))
\end{aligned}
$$
이고 이 꼴이 아닌 단어에서 $0^\kappa$인 함수 $G : \{0, 1\}^{3\kappa} \to \{0, 1\}^\kappa$가 있다. BC (4)의 회로가 $G$를 계산하며, 그 출력의 번호를 $o_1, \dots, o_\kappa$라 하자. 게이트의 열 끝에 $o_1 \vee o_1, \dots, o_\kappa \vee o_\kappa$를 붙이고 이 $\kappa$개를 출력으로 삼은 회로를 $D$라 하자. $D$도 $G$를 계산한다. $D$의 크기를 $b$, 게이트를 $h_1, \dots, h_b$라 하자. $b \ge \kappa$이다. $\kappa$, $b$, $h_1, \dots, h_b$는 $M$에서 정해지고 $n_1, \dots, n_r$에는 달려 있지 않다.

*블록.* $0 \le t \le T$, $-1 \le j \le W$인 쌍 $(t, j)$마다 게이트 $b$개를 놓고 **블록** $(t, j)$라 한다. 블록은 $t$가 작은 것부터, $t$가 같으면 $j$가 작은 것부터 놓는다. 한 줄에 블록이 $W + 2$개이므로
$$
\begin{aligned}
S(t, j) = n + \bigl(&t(W + 2) \\
&+ j + 1\bigr) b
\end{aligned}
$$
로 두면 블록 $(t, j)$의 $p$번째 게이트의 번호는 $S(t, j) + p$이다($1 \le p \le b$). 블록의 마지막 $\kappa$개 게이트의 번호를 $1 \le i \le \kappa$에서
$$
E(t, j, i) = S(t, j) + b - \kappa + i
$$
로 쓴다. 게이트는 다음과 같이 정한다.

- ($t = 0$이거나, $j = -1$이거나, $j = W$일 때) 처음 $b - \kappa$개는 상수 $0$이다. 번호 $E(t, j, i)$의 게이트는, $t = 0$이고 $1 \le j \le N$이며 $\langle \vec{x} \rangle$의 자리 $j$가 $\#$이 아니라 입력의 글자가 놓이는 자리일 때, 그 글자가 회로의 $k$번째 입력이라 하면 $c_i = (\nu, 0)$에서 $\neg k$, $c_i = (\nu, 1)$에서 $k \vee k$, 다른 $i$에서 상수 $0$이다. 그 밖의 $(t, j)$에서는 $a_{t,j}$가 $\vec{x}$와 상관없이 정해져 있고, 게이트는 $c_i = a_{t,j}$이면 상수 $1$, 아니면 상수 $0$이다. 이 값은 $j = -1$과 $j = W$에서 $e$이고, $t = 0$에서는 CT (4)에 의해 $j = 0$이면 $(q_0, {\blacktriangleright})$, 자리 $j$가 $\#$이면 $(\nu, \#)$, $N < j < W$이면 $(\nu, \square)$이다.
- ($t \ge 1$이고 $0 \le j < W$일 때) $p$번째 게이트는 $h_p$가 읽는 번호를 다음 $\rho$로 바꾼 것이다. $u \in \{0, 1, 2\}$, $1 \le i \le \kappa$에서 $\rho(u\kappa + i) = E(t - 1, j - 1 + u, i)$이고, $1 \le p \le b$에서 $\rho(3\kappa + p) = S(t, j) + p$이다.

*수용.* 블록의 게이트는 모두 $(T + 1)(W + 2)b$개이다. $S_0 = n + (T + 1)(W + 2)b$라 하자. 그 뒤에 상수 게이트 $0$을 하나 놓고, $0 \le j < W$, $1 \le i \le \kappa$인 $(j, i)$마다 $j$가 작은 것부터, $j$가 같으면 $i$가 작은 것부터 게이트를 하나씩 놓는다. $(j, i)$의 게이트의 번호는 $S_0 + 1 + j\kappa + i$이고 바로 앞의 번호는 $z = S_0 + j\kappa + i$이다. $c_i$의 첫째 성분이 $q_+$이면 $z \vee E(T, j, i)$를, 아니면 $z \vee z$를 놓는다. 마지막 게이트를 출력으로 한다. 이렇게 얻은 것을 $C$라 하자. 입력은 $n$개이고 크기는
$$
\begin{aligned}
s = {}&(T + 1)(W + 2)b \\
&+ 1 + W\kappa
\end{aligned}
$$
이다. 모든 게이트는 앞의 번호만 읽는다. $t \ge 1$인 블록에서는, $h_p$가 읽는 번호가 $3\kappa + p - 1$ 이하이고, $E(t-1, j-1+u, i)$는 앞줄의 블록의 번호이기 때문이다. 따라서 $C$는 회로이다.

*값.* $|x_i| = n_i$이고 $x = x_1 \cdots x_r$라 하자. $x$에서 번호 $E(t, j, 1), \dots, E(t, j, \kappa)$의 값을 이은 단어가 $\beta(a_{t,j})$임을 $t$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $j = -1$이거나 $j = W$이면 게이트의 정의이다. $t = 0$이고 자리 $j$의 글자가 $k$번째 입력이면, $a_{0,j} = (\nu, x(k))$이고 $c_i = (\nu, 0)$인 자리의 값은 $x(k) = 0$일 때만, $c_i = (\nu, 1)$인 자리의 값은 $x(k) = 1$일 때만 $1$이므로 성립한다. $t = 0$인 나머지 $j$에서는 게이트의 정의이다. $t \ge 1$이고 $0 \le j < W$라 하자. $1 \le i \le 3\kappa + b$에서 $C$의 번호 $\rho(i)$의 값을 $i$번째 글자로 하는 단어를 $w$라 하고, $y$를 $w$의 처음 $3\kappa$글자라 하자. 귀납 가정에 의해
$$
\begin{aligned}
y = {}&\beta(a_{t-1,j-1})\, \beta(a_{t-1,j}) \\
&\beta(a_{t-1,j+1})
\end{aligned}
$$
이다. $C$에 대한 BC (1)에 의해 번호 $S(t, j) + p$의 값은 그 게이트의 값이고, 그 게이트가 읽는 값은 $h_p$가 $w$에서 읽는 글자이다. 따라서 $w(3\kappa + p) = h_p[w]$이다. 이제 $D$에 대한 BC (1)에 의해 $w = V_D(y)$이고, $w$의 마지막 $\kappa$글자는 $D(y) = \beta(F(a_{t-1,j-1}, a_{t-1,j}, a_{t-1,j+1})) = \beta(a_{t,j})$이다.

마지막 부분의 게이트의 값은 상수 $0$에서 시작해, $c_i$의 첫째 성분이 $q_+$이고 $a_{T,j} = c_i$인 $(j, i)$를 처음 만나면 $1$이 되고 그 뒤로 $1$이다. 그러므로 $C(x) = 1$인 것은 시각 $T$의 줄에 첫째 성분이 $q_+$인 칸이 있다는 것이고, CT (6)의 (iii)에 의해 $M$이 $\langle \vec{x} \rangle$를 $T$걸음 안에 수용한다는 것이다. $M$은 $L_R$을 $P$ 시간 안에 결정하고 $T = P(N)$이므로 이것은 $R(\vec{x})$와 같다.

*부호.* $v = 1^{n_1} \# \cdots \# 1^{n_r}$라 하자. CL (8)의 (i)에 의해 $v$는 $(1^{n_1}, \dots, 1^{n_r})$의 $\mathsf{FP}$에 속하는 함수이다. $n$은 $v$에 $1$이 나오는 횟수이고 $N = |v|$이므로, BF (1)의 (iv)와 BF (2)의 (i), (ii), (iv)에 의해 $1^n$, $1^N$, $1^T$, $1^W$, $1^{S_0}$은 $v$의, $1^{S(t,j)}$와 $1^{E(t,j,i)}$는 $(1^t, 1^{j+1}, 1^i, v)$의 $\mathsf{FP}$에 속하는 함수이다. $b$, $\kappa$, $b - \kappa$는 정해진 수이다. $1 \le j \le N$일 때 자리 $j$에 입력의 글자가 놓이는 것은 $v(j) = 1$인 것과 같고, 그때 $k$는 $v$의 처음 $j$글자에 $1$이 나오는 횟수이다. $v(j)$와 $1^k$은 BF (3)의 (i), (ii)와 BF (1)의 (iv)로 얻는다.

블록 $(t, j)$의 $p$번째 게이트의 단어 $g(1^t, 1^{j+1}, 1^{p-1}, v)$를 생각하자. $p$는 $b$가지뿐이고, $p$를 정하면 게이트의 단어는 $t = 0$, $j = -1$, $j = 0$, $j = W$, $j > N$, $v(j) = \#$ 같은 조건으로 나눈 유한 개의 경우마다, 정해진 글자들 사이에 위의 $1$의 줄을 끼운 단어이다. 조건은 BF (4)의 (i)과 PF (6)의 (iv)에 의해 $\mathsf{P}$에 속하고, $b$보다 긴 $1^{p-1}$에서는 값을 $\varepsilon$으로 둔다. 따라서 $g \in \mathsf{FP}$이다. $t < T + 1$, $j + 1 < W + 2$, $p - 1 < b$에 대해 LO (2)의 (iii), (iv)를 쓰면, 블록의 게이트를 차례로 항으로 하고 $\mathtt{;}$으로 끝맺은 목록을 얻는다. 수용 부분의 게이트의 목록도 $j < W$, $i - 1 < \kappa$에 대해 LO (2)의 (ii), (iv)로 얻는다. $c_R(1^{n_1}, \dots, 1^{n_r}) = \langle C \rangle$은 항 $1^n$, 이 목록들과 항 $0$, 마지막 항 $1^{n+s}\mathtt{,}$를 LO (1)의 (iv)로 차례로 이은 것이므로 $c_R \in \mathsf{FP}$이다.

*크기.* PF (1)에 의해 다항식으로 유계인 $P'$이 있어 $|\langle C \rangle| \le P'(n)$이고, 다항식으로 유계의 정의에 의해 $P'(n) \le C_0 n^{d_0} + C_0$인 수 $C_0$, $d_0$이 있다. BC (5)의 (i)에 의해 $s \le |\langle C \rangle|$이다.

**(2)** $L \in \mathsf{P}$이면 $r = 1$, $R = L$로 (1)을 쓴다. $f = c_L$이 구하는 함수이고, 크기의 상한에서 $L \in \mathsf{P/poly}$이다. 거꾸로 이런 $f \in \mathsf{FP}$가 있으면, $x \in \{0, 1\}^*$에 대하여 $x \in L$인 것은 $\operatorname{eval}(f(1^{|x|}), x) = 1$인 것과 같다. BC (6)의 (i)과 BF (2)의 (i)에 의해 $L \in \mathsf{P}$이다.

**(3)** *(i)이면 (iii)이다.* $s$가 정의의 함수라 하자. TS (2)의 (iv)에 의해 $s$를 $C'n^{d'} + C'$ 꼴의 더 큰 함수로 바꾸어도 된다. $L$의 길이 $n$인 부분의 가장 작은 회로의 부호를 $e$라 하면 BC (5)의 (i)에 의해
$$
\begin{aligned}
|e| \le {}&(s(n) + 2) \\
&\cdot (2(n + s(n)) + 1)
\end{aligned}
$$
이다. 오른쪽을 $\ell(n)$이라 하면 TS (2)의 (i), (ii)에 의해 $3\ell(n) + 1$은 다항식으로 유계이고, TS (2)의 (iv)에 의해 수 $C, d \ge 1$이 있어 $q(n) = Cn^d + C$가 모든 $n$에서 $3\ell(n) + 1 \le q(n)$을 만족한다. $Q$의 원소는 $7$개이고 $\{0, 1\}^3$의 원소는 $8$개이므로 $Q$에서 $\{0, 1\}^3$으로 가는 단사 $\varphi$를 하나 정하고 BF (5)의 준동형 $\varphi : Q^* \to \{0, 1\}^*$과 $\operatorname{unblock}_\varphi$를 쓴다. $z \in \{0, 1\}^*$의 끝에 이어진 $0$을 모두 지우고 마지막 글자를 지운 단어를 $\eta(z)$라 하면, BF (3)의 (iv)와 BF (1)의 (ii)에 의해 $\eta \in \mathsf{FP}$이다. 관계 $R(x, z)$를 "$\operatorname{eval}(\operatorname{unblock}_\varphi(\eta(z)), x) = 1$이다"로 정하면 BC (6)의 (i)에 의해 $R \in \mathsf{P}$이다. $n$에 대하여
$$
a = \varphi(e)\, 1\, 0^{q(n) - 3|e| - 1}
$$
로 두면 $|a| = q(n)$이고 $\eta(a) = \varphi(e)$이다. 따라서 $x \in \{0, 1\}^n$에서 $R(x, a)$는 $e$를 부호로 하는 회로의 $x$에서의 출력이 $1$이라는 것, 곧 $x \in L$이다.

*(iii)이면 (ii)이다.* $E = \{0, 1\}$, $p(n) = Cn^d + C$로 두면 된다.

*(ii)이면 (i)이다.* [[polynomial-time-reduction|다항 시간 환원]]의 (6)의 (i)에 의해 $m \ge 1$과, $E$에서 $\{0, 1\}^m$으로 가는 단사 $\psi$가 있다. $R'(x, z)$를 "$z \in \psi(E^*)$이고 $R(x, \operatorname{unblock}_\psi(z))$이다"로 정하면 BF (5)의 (ii)에 의해 $R' \in \mathsf{P}$이다. $R'$에 $r = 2$로 (1)을 쓰고 그 $C_0$, $d_0$을 잡는다. $n$에 대하여 (ii)의 $a$가 있고, $a' = \psi(a)$는 길이가 $m|a| \le m p(n)$이며 $x \in \{0, 1\}^n$에서 $R'(x, a')$과 $R(x, a)$는 같다. $c_{R'}(1^n, 1^{|a'|})$을 부호로 하는 회로는 입력이 $n + |a'|$개이다. BC (3)의 (iv)로 뒤의 입력 $|a'|$개에 $a'$의 글자를 상수로 넣으면, 입력이 $n$개이고 $L$의 길이 $n$인 부분을 계산하는 회로를 얻는다. 그 크기는
$$
C_0 (n + m p(n))^{d_0} + C_0 + 2
$$
이하이고, 이것은 TS (2)의 (i)–(iii)에 의해 다항식으로 유계이다.

**(4)** $f$가 $L$을 $J$로 다항 시간에 환원한다고 하자. PF (1)과 TS (2)의 (iv)에 의해, $|f(x)| \le P(|x|)$이고 $P(m) = C' m^{d'} + C'$인 수 $C', d' \ge 1$이 있다. $J$에 대한 (3)의 (iii)의 관계를 $R$, 길이를 $q(m) = Cm^d + C$라 하자. $y \in \{0, 1, \#\}^*$에 대하여
$$
\begin{aligned}
&R'(x, y)\text{를 } R(f(x), \\
&\quad \operatorname{item}_\#(y, 1^{|f(x)| + 1}))
\end{aligned}
$$
로 정하면 LO (1)의 (iii)에 의해 $R' \in \mathsf{P}$이다. 수 $n$에 대하여, $0 \le l \le P(n)$마다 $J$의 길이 $l$의 조언 가운데 길이가 $q(l)$이고 사전순으로 가장 앞인 것을 $a_l$이라 하고
$$
y = [a_0, a_1, \dots, a_{P(n)}]_\#
$$
로 둔다. $x \in \{0, 1\}^n$이고 $l = |f(x)|$이면 $l \le P(n)$이고 $y$의 $l + 1$번째 항은 $a_l$이다. 따라서 $R'(x, y)$는 $R(f(x), a_l)$이고, 이것은 $f(x) \in J$, 곧 $x \in L$과 같다. TS (2)의 (iv)의 끝에 의해 $l \le P(n)$이면 $q(l) \le q(P(n))$이므로
$$
\begin{aligned}
|y| \le {}&(P(n) + 1) \\
&\cdot (q(P(n)) + 1)
\end{aligned}
$$
이고, TS (2)의 (i)–(iii)에 의해 오른쪽은 다항식으로 유계이다. $R'$과 $E = \{0, 1, \#\}$에 (3)의 (ii)를 쓰면 $L \in \mathsf{P/poly}$이다.

**(5)** (i) $R(x, z)$를 "$x \in \{1\}^*$이고 $z = 1$이다"로 정한다. $x \in \{1\}^*$은 $x = 1^{|x|}$과 같으므로 $R \in \mathsf{P}$이다. 길이 $n$에 대하여 $1^n \in L$이면 $a = 1$, 아니면 $a = 0$으로 둔다. $x \in \{0, 1\}^n$이고 $x \in L$이면 $x = 1^n \in L$이므로 $R(x, a)$이다. 거꾸로 $R(x, a)$이면 $x = 1^n$이고 $1^n \in L$이다. $|a| = 1$이므로 (3)의 (ii)에 의해 $L \in \mathsf{P/poly}$이다.

(ii) $U \subseteq \{1\}^*$이므로 (i)에 의해 $U \in \mathsf{P/poly}$이다. $A$ 위의 언어 $U$를 어떤 $T$ 시간 안에 결정하는 기계가 있다고 하자. TS (3)의 (ii)에 의해 $\{1\}$ 위의 언어 $U$를 결정하는 기계도 있고, [[turing-machines-and-partial-recursive-functions|튜링 기계와 부분 재귀 함수]]의 (5)에 의해 $\mathrm{K}$는 [[decidable-set-and-relation|결정가능 집합]]이다. 이것은 [[halting-problem|정지 문제]]의 (2)에 어긋난다. $U \in \mathsf{P}$이면 PF (5)의 (ii)에 의해 이런 기계가 있으므로 $U \notin \mathsf{P}$이다.
:::

## 예시와 반례

:::example[1 의 개수가 홀수인 단어]
$L$을 $0$과 $1$의 단어 가운데 $1$이 홀수 번 나오는 것 전체의 언어라 합시다. [[boolean-circuit|불 회로]]의 첫째 예시에 두 글자가 다른지 묻는 크기 $4$인 회로가 있습니다. $n \ge 2$이면 이 회로를 입력 $1$, $2$에 놓고, 그 출력과 입력 $3$에 다시 놓고, 이렇게 $n - 1$번 이어 붙입니다. 지금까지 나온 $1$의 개수가 홀수인지를 한 글자로 들고 가는 것입니다. 크기는 $4(n - 1)$입니다.

$n = 1$이면 입력을 그대로 내보내면 되므로 크기가 $0$이고, $n = 0$이면 $\varepsilon \notin L$이므로 상수 게이트 $0$ 하나가 필요합니다. 모든 $n$에서 $4n + 4$ 이하이므로 $L \in \mathsf{P/poly}$입니다. (1)이 주는 회로도 다항식 크기이지만, 이렇게 직접 만든 것이 훨씬 작습니다.
:::

:::example[블록의 번호]
(1)의 증명에서 $r = 1$, $n = 2$이고 $T = 1$이라 합시다. $N = 2$, $W = 4$이므로 줄마다 $j = -1, 0, 1, 2, 3, 4$의 블록 $6$개가 있고, 줄은 $t = 0, 1$의 두 개입니다. 블록 $(1, 0)$의 앞에는 블록이 $6 + 1 = 7$개 있으므로 $S(1, 0) = 2 + 7b$입니다. 이 블록이 읽는 것은 블록 $(0, -1)$, $(0, 0)$, $(0, 1)$의 마지막 $\kappa$개 게이트입니다. $j = -1$인 블록은 늘 $\beta(e)$를 내므로, 맨 왼쪽 칸을 다룰 때에도 다른 칸과 똑같은 식을 쓸 수 있습니다.
:::

:::counterexample[조언이 입력에 따라 달라도 되는 경우]
(3)에서 조언 $a$를 길이가 아니라 $x$마다 하나씩 정해도 된다고 하면 조건은 아무 뜻이 없어집니다. $L \subseteq \{0, 1\}^*$이 무엇이든 $x \in L$이면 $a = 1$, 아니면 $a = 0$으로 두고 $R(x, a)$를 "$a = 1$이다"로 정하면 되기 때문입니다. 조언은 길이가 같은 입력 $2^n$개에 함께 쓰여야 합니다.
:::

:::counterexample[길이가 2^n 인 조언]
(3)의 (ii)에서 $|a| \le p(n)$이라는 조건을 $|a| \le 2^n$으로 바꾸면 모든 언어 $L \subseteq \{0, 1\}^*$이 조건을 만족합니다. 길이 $n$인 단어 $x$를 [[polynomial-time-binary-arithmetic|이진 단어의 산술]]의 $\operatorname{val}(x)$가 작은 것부터 늘어놓고, $x \in L$이면 $1$, 아니면 $0$을 차례로 적은 길이 $2^n$인 단어를 $a$로 둡니다. $R(x, z)$는 "$z$의 $\operatorname{val}(x) + 1$번째 글자가 $1$이다"입니다. 그 항목의 (3)에 의해 $1^{\min(\operatorname{val}(x), |z|)}$을 다항 시간에 얻으므로 $R \in \mathsf{P}$입니다. 답을 모두 적어 둔 쪽지를 가져가는 셈입니다.
:::

## 확인 질문

:::check[크기의 상한을 $s(n) = n^2$으로 잡았을 때, 모든 $n$에서 $L$의 길이 $n$인 부분을 계산하는 크기 $s(n)$ 이하의 회로가 있을 수 있나요?]
없습니다. $n = 0$이면 $s(0) = 0$인데, 입력도 게이트도 없는 회로는 없습니다. 출력의 번호가 가리킬 것이 없기 때문입니다. $L$이 무엇이든 그렇습니다. 상한을 $Cn^d + C$ 꼴로 잡고 $C \ge 1$로 두면 이런 문제가 생기지 않습니다.
:::

:::check[(4)의 증명에서 $J$의 조언을 길이 $P(n)$의 것 하나만 가져가면 왜 안 되나요?]
$f(x)$의 길이가 $P(n)$보다 짧을 수 있고, $x$에 따라 다를 수도 있습니다. 예를 들어 $f$가 $x$의 끝에 이어진 $0$을 지우는 함수이면 $f(100) = 1$이고 $f(101) = 101$입니다. $J$의 길이 $3$의 조언은 길이 $3$인 단어에 대해서만 옳은 답을 준다고 되어 있으므로, 길이 $1$인 단어 $1$에는 쓸 수 없습니다. 그래서 $0$부터 $P(n)$까지의 조언을 목록으로 모아 가져가고 $|f(x)|$를 보고 하나를 꺼냅니다.
:::
