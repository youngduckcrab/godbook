---
title: 공간 복잡도 모임
title_en: Space Complexity Classes
aliases: [DSPACE, NSPACE, PSPACE, NPSPACE, NL, 로그 공간, 다항 공간, 배치의 개수, logarithmic space, polynomial space, configuration counting]
kind: definition
field: computer-science
msc: ["68Q15", "68Q25"]
level: undergrad
summary: 입력을 읽기만 하는 기계가 작업 테이프에서 쓰는 칸의 수로 언어를 나누어 L, NL, PSPACE, NPSPACE 를 정의한다. 칸이 정해지면 배치가 유한 개뿐이라는 것에서 멈추는 계산의 걸음 수를 누르고, L 은 P 에, P 는 PSPACE 에, PSPACE 는 EXP 에 들어 있음을 증명한다.
requires: [turing-machine, time-and-space-of-a-turing-machine, nondeterministic-turing-machine, building-turing-machines, formal-language, polynomial-time-binary-arithmetic, polynomial-time-function, exponential-time, prime-power-divisors, number-of-functions, number-of-elements-is-unique, pigeonhole-principle, prime-number, well-ordering-principle, mathematical-induction]
sources:
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Classes/Space/Basic.lean:53 (DSPACE), 92 (DSPACE_subset_of_le_mul_add); Complexity/Computability/Complexity/Classes/Space.lean:116 (mem_PSPACE_iff_exists_mem_DSPACE), 129 (NPSPACE), 134 (P_subset_PSPACE), 141 (PSPACE_subset_NPSPACE); Complexity/Computability/Complexity/Classes/Space/Time.lean:43 (DTIME_subset_DSPACE), 53 (exists_mem_DTIME_of_mem_DSPACE)"
    checked: original
    note: "출처의 NPSPACE 는 모든 갈래가 멈추기를 요구한다. 이 항목의 NSPACE 는 멈추지 않는 갈래를 허락한다. (5)의 둘은 Time.lean 의 두 정리에 해당한다. 출처는 배치의 개수로 걸음 수를 (n + 2) 2^(c s(n)) 의 꼴로 누르고, 이 항목은 n + 2 를 지수로 옮겨 적는다."
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "02_komplexitaet.tex:27–63 (Platzbedarf, DSPACE, NSPACE), 83–100 (L, PSPACE), 350–376 (NTIME(f) ⊆ DSPACE(f)), 381–386 (NSPACE(f) ⊆ DTIME(2^O(f)))"
    checked: original
    note: "출처는 f(n) ≥ n 일 때 시간을 공간으로 누른다. 이 항목의 (5)의 (i)은 입력을 읽는 만큼만 옮겨 적어 그 조건을 두지 않는다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:28857–28927 (공간, DSPACE, NSPACE, PSPACE, NPSPACE, 배치의 개수), 28964–28989 (풀이 예), 29203–29206 (연습문제), 30318–30418 (읽기만 하는 입력 테이프, L 과 NL, 배치의 개수와 다항 시간), 30454–30498 (풀이 예), 30717–30719, 30732–30736, 30738–30740 (연습문제)"
    checked: original
    note: "같은 모형으로 L 과 NL 을 정의하고 배치의 개수를 센다. 출처의 비결정적 기계는 모든 갈래에서 멈춘다. 예시 '개수를 견주는 데는 로그 공간이면 된다'는 두 개의 이진 계수기로 같은 언어를 결정하는 출처의 풀이 예, 연습문제와 같은 대상이다. L 이 여집합에 닫혀 있다는 연습문제는 (3)의 (iv)의 한 경우이고, 확인 질문 'L 이 P 에 들어 있다는 증명에서 칸의 수가 로그의 상수배라는 것은 어디에서 쓰였나요?'는 배치의 개수에서 다항식 상한을 구하는 출처의 연습문제와 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
튜링 기계, 배치, 처음 배치 $I_M$, 자료 글자는 [[turing-machine|튜링 기계]]의 것이고, 수, 입력 알파벳, 수용 상태와 거부 상태, $\operatorname{DTIME}(T)$, 다항식으로 유계, 입력을 고치지 않는다는 것, 입력 테이프와 작업 테이프, 쓴 공간은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 것이다. 비결정적 튜링 기계 $N$과 $N_0$, $N_1$, 선택 단어, $N^e(c)$, 수용한다는 것은 [[nondeterministic-turing-machine|비결정적 튜링 기계]]의 것이다. 단어와 언어는 [[formal-language|언어와 언어의 연산]], 이진 표기 $\operatorname{bin}(n)$은 [[polynomial-time-binary-arithmetic|이진 단어의 산술]], $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], $\mathsf{EXP}$는 [[exponential-time|지수 시간]]의 것이다. $A$는 입력 알파벳, $s$는 수에서 수로 가는 함수이고, 다른 조건은 두지 않는다.

**$\ell(n)$.** 수 $n$에 대하여 $n < 2^r$인 가장 작은 수 $r$를 $\ell(n)$으로 쓴다.

**공간 안에 결정한다.** $M$이 테이프가 $k \ge 2$개이고 입력을 고치지 않으며 멈춤 상태의 집합이 $\{q_+, q_-\}$인 튜링 기계이고, $A$의 원소가 모두 $M$의 자료 글자이며 $L \subseteq A^*$라 하자. $M$이 $A$ 위의 언어 $L$을 **$s$칸 안에 결정한다**(decides within space $s$)는 것은 모든 $x \in A^*$에서 다음이 성립한다는 것이다. $M$은 $I_M(x)$에서 멈추고, $x \in L$이면 수용하고 $x \notin L$이면 거부하며, 모든 시각에 쓴 공간이 $s(|x|)$ 이하이다.

**비결정적 기계의 공간.** $N$이 테이프가 $k \ge 2$개인 비결정적 튜링 기계라 하자. $N_0$과 $N_1$이 모두 입력을 고치지 않으면 $N$이 **입력을 고치지 않는다**고 한다. $x \in A^*$와 선택 단어 $e$에 대하여, $e$의 앞부분 $e'$마다 $N^{e'}(I_N(x))$에서 테이프 $i$의 머리의 자리를 보고 그 가운데 가장 큰 것에 $1$을 더한 수를 $u_i(e)$라 하고, $u_2(e) + \cdots + u_k(e)$를 $N$이 $x$에서 **$e$를 따라가며 쓴 공간**이라 한다. $N$이 $A$ 위의 언어 $L \subseteq A^*$를 **$s$칸 안에 수용한다**(accepts within space $s$)는 것은, $N$이 입력을 고치지 않고 $A$의 원소가 모두 자료 글자이며 모든 $x \in A^*$에서 다음이 성립한다는 것이다. 모든 선택 단어 $e$에 대하여 $e$를 따라가며 쓴 공간이 $s(|x|)$ 이하이고, $x \in L$인 것은 정확히 $N$이 $x$를 수용할 때이다. 아무리 긴 선택 단어를 따라가도 멈추지 않는 갈래가 있어도 된다.

**모임.** $L \subseteq A^*$인 어떤 입력 알파벳 $A$와 수 $C$에 대하여 $A$ 위의 언어 $L$을 $C \cdot s(n) + C$칸 안에 결정하는 기계가 있는 언어 $L$ 전체의 모임을 $\operatorname{DSPACE}(s)$로, 그만한 칸 안에 수용하는 비결정적 기계가 있는 언어 $L$ 전체의 모임을 $\operatorname{NSPACE}(s)$로 쓴다. $s(n)$이 $\ell(n)$이면 $\operatorname{DSPACE}(\ell)$로, $n^d$이면 $\operatorname{DSPACE}(n^d)$으로 쓰고, $\operatorname{NSPACE}$도 같다.
- $\mathsf{L} = \operatorname{DSPACE}(\ell)$이고 $\mathsf{NL} = \operatorname{NSPACE}(\ell)$이다. 이 안에 드는 것을 **로그 공간**(logarithmic space)이라 한다.
- 어떤 $d \ge 1$에 대하여 $L \in \operatorname{DSPACE}(n^d)$인 언어 $L$ 전체의 모임을 $\mathsf{PSPACE}$, $L \in \operatorname{NSPACE}(n^d)$인 언어 $L$ 전체의 모임을 $\mathsf{NPSPACE}$라 한다. 이 안에 드는 것을 **다항 공간**(polynomial space)이라 한다.

다음이 성립한다.

1. ($\ell$의 크기)
   - (i) $\ell(n) = |\operatorname{bin}(n)|$이다. $\ell(0) = 0$, $\ell(1) = 1$이고, $m \le n$이면 $\ell(m) \le \ell(n)$이다. $\ell(n) \le n$이고 $\ell(n + 1) \le \ell(n) + 1$이다.
   - (ii) $n + 1 \le 2^{\ell(n)} \le 2n + 1$이다.
   - (iii) $\ell(n)^2 \le 4n + 2$이다.
2. (입력을 고치지 않는 계산) $M$은 테이프가 $k \ge 2$개인 기계이고 $A$의 원소가 모두 $M$의 자료 글자라 하자. 모든 $x \in A^*$에 대하여, $I_M(x)$에서 시작한 계산의 모든 시각에 테이프 $1$이 $\operatorname{tape}(x)$이고 그 머리의 자리가 $|x| + 1$ 이하라고 하자. 그러면 전이함수만 다르고 입력을 고치지 않는 기계 $M'$이 있어, 모든 $x \in A^*$와 모든 시각에서 $M'$의 배치가 $M$의 배치와 같다. 비결정적 기계 $N$에서도, 모든 $x \in A^*$와 모든 선택 단어 $e$에서 $N^e(I_N(x))$의 테이프 $1$이 $\operatorname{tape}(x)$이고 그 머리의 자리가 $|x| + 1$ 이하이면 그런 $N'$이 있어 $N'^e(I_N(x)) = N^e(I_N(x))$이다.
3. (모임의 성질)
   - (i) 수 $D$가 있어 모든 $n$에서 $s(n) \le D \cdot s'(n) + D$이면 $\operatorname{DSPACE}(s) \subseteq \operatorname{DSPACE}(s')$이고 $\operatorname{NSPACE}(s) \subseteq \operatorname{NSPACE}(s')$이다.
   - (ii) $\operatorname{DSPACE}(s) \subseteq \operatorname{NSPACE}(s)$이다.
   - (iii) (알파벳) $L \in \operatorname{DSPACE}(s)$이고 $L \subseteq B^*$인 입력 알파벳 $B$가 있으면, 수 $C$와, $B$ 위의 언어 $L$을 $C \cdot s(n) + C$칸 안에 결정하는 기계가 있다. $\operatorname{NSPACE}(s)$와 수용하는 비결정적 기계에 대해서도 같다.
   - (iv) $L_1, L_2 \in \operatorname{DSPACE}(s)$이고 $L_1, L_2 \subseteq A^*$이면 $A^* - L_1$, $L_1 \cup L_2$, $L_1 \cap L_2$도 $\operatorname{DSPACE}(s)$에 속한다.
   - (v) $L \subseteq A^*$일 때 $L \in \mathsf{PSPACE}$인 것은 정확히, 다항식으로 유계인 어떤 $s$에 대하여 $A$ 위의 언어 $L$을 $s$칸 안에 결정하는 기계가 있을 때이다. $\mathsf{NPSPACE}$와 수용하는 비결정적 기계에 대해서도 같다.
4. (배치의 개수) $N$이 입력을 고치지 않는 비결정적 기계이고 테이프가 $k$개, 글자의 집합이 $\Gamma$, 상태의 집합이 $Q$라 하자. $x$는 자료 글자의 단어, $n = |x|$, $S$는 수라 하자. 테이프 $1$이 $\operatorname{tape}(x)$이고 그 머리의 자리가 $n + 1$ 이하이며, $2 \le i \le k$인 모든 $i$에서 테이프 $i$의 머리의 자리가 $S$보다 작고 $j \ge S$인 칸 $j$의 글자가 $\square$인 $N$의 배치 전체의 집합을 $\mathcal{K}_S(x)$로 쓴다.
   - (i) 선택 단어 $e$를 따라가며 쓴 공간이 $S$ 이하이면, $e$의 모든 앞부분 $e'$에서 $N^{e'}(I_N(x)) \in \mathcal{K}_S(x)$이다.
   - (ii) $\mathcal{K}_S(x)$는 유한집합이고 그 원소의 개수는
     $$
     \begin{aligned}
     &|Q| \cdot (n + 2) \cdot S^{k-1} \\
     &\quad \cdot |\Gamma|^{(k-1)S}
     \end{aligned}
     $$
     이하이다. $N$만으로 정해지는 수 $C_0$이 있어, 모든 $x$와 $S$에서 이 수는 $2^{C_0 (S + \ell(n)) + C_0}$ 이하이다.
   - (iii) 입력을 고치지 않는 결정적 기계 $M$이 $I_M(x)$에서 멈추고 모든 시각에 쓴 공간이 $S$ 이하이면, $N_0 = N_1 = M$으로 본 $\mathcal{K}_S(x)$에 대하여 멈춘 시각은 $|\mathcal{K}_S(x)|$보다 작다.
   - (iv) 모든 선택 단어를 따라가며 쓴 공간이 $S$ 이하이고 $N$이 $x$를 수용하면, $|e| < |\mathcal{K}_S(x)|$이고 $N^e(I_N(x))$의 상태가 $q_+$인 $e$가 있다.
5. (시간과 공간) $T$도 수에서 수로 가는 함수라 하자.
   - (i) $\operatorname{DTIME}(T) \subseteq \operatorname{DSPACE}(T)$이다.
   - (ii) $L \in \operatorname{DSPACE}(s)$이고 $L \subseteq A^*$이면 수 $C$와, $A$ 위의 언어 $L$을 $2^{C(s(n) + \ell(n)) + C}$ 시간 안에 결정하는 기계가 있다. 모든 $n$에서 $s(n) \ge \ell(n)$이면 이 시간을 $2^{C s(n) + C}$으로 잡을 수 있다.
6. (포함 관계) 다음이 성립한다.
   $$
   \begin{aligned}
   &\mathsf{L} \subseteq \mathsf{P} \subseteq \mathsf{PSPACE} \subseteq \mathsf{EXP}, \\
   &\mathsf{L} \subseteq \mathsf{NL} \subseteq \mathsf{NPSPACE}, \\
   &\mathsf{PSPACE} \subseteq \mathsf{NPSPACE}
   \end{aligned}
   $$

$\mathsf{L} = \mathsf{P}$인지, $\mathsf{L} = \mathsf{NL}$인지, $\mathsf{P} = \mathsf{PSPACE}$인지, $\mathsf{PSPACE} = \mathsf{EXP}$인지는 알려지지 않았다.
:::

:::english
Turing machines, configurations, the initial configuration $I_M$ and data letters are as in "Turing machine"; numbers, input alphabets, accepting and rejecting states, $\operatorname{DTIME}(T)$, polynomially bounded functions, machines that do not modify their input, input tapes and work tapes, and the space used are as in "time and space of a Turing machine". Nondeterministic Turing machines $N$ with $N_0$ and $N_1$, choice words, $N^e(c)$ and acceptance are as in "nondeterministic Turing machine". Words and languages are as in "languages and operations on languages", the binary representation $\operatorname{bin}(n)$ as in "arithmetic on binary words", $\mathsf{P}$ as in "polynomial-time functions" and $\mathsf{EXP}$ as in "exponential time". $A$ is an input alphabet and $s$ is a function from numbers to numbers; no other condition is imposed on $s$.

**$\ell(n)$.** For a number $n$, the least number $r$ with $n < 2^r$ is written $\ell(n)$.

**Deciding within a space bound.** Let $M$ be a Turing machine with $k \ge 2$ tapes that does not modify its input and has the set of halting states $\{q_+, q_-\}$, let all elements of $A$ be data letters of $M$, and let $L \subseteq A^*$. $M$ **decides** the language $L$ over $A$ **within space $s$** if the following holds for all $x \in A^*$: $M$ halts from $I_M(x)$, accepting if $x \in L$ and rejecting if $x \notin L$, and the space used is at most $s(|x|)$ at every time.

**Space of a nondeterministic machine.** Let $N$ be a nondeterministic Turing machine with $k \ge 2$ tapes. If neither $N_0$ nor $N_1$ modifies its input, we say that $N$ **does not modify its input**. For $x \in A^*$ and a choice word $e$, let $u_i(e)$ be one more than the largest head position on tape $i$ in the configurations $N^{e'}(I_N(x))$ for the prefixes $e'$ of $e$, and call $u_2(e) + \cdots + u_k(e)$ the **space used by $N$ on $x$ along $e$**. $N$ **accepts** the language $L \subseteq A^*$ over $A$ **within space $s$** if $N$ does not modify its input, all elements of $A$ are data letters, and the following holds for all $x \in A^*$: the space used along every choice word $e$ is at most $s(|x|)$, and $x \in L$ if and only if $N$ accepts $x$. There may be branches that never halt, however long a choice word is followed.

**Classes.** The class of all languages $L$ such that, for some input alphabet $A$ with $L \subseteq A^*$ and some number $C$, a machine decides the language $L$ over $A$ within space $C \cdot s(n) + C$ is written $\operatorname{DSPACE}(s)$, and the class of all languages $L$ accepted by a nondeterministic machine within such a space is written $\operatorname{NSPACE}(s)$. If $s(n)$ is $\ell(n)$ we write $\operatorname{DSPACE}(\ell)$, if it is $n^d$ we write $\operatorname{DSPACE}(n^d)$, and similarly for $\operatorname{NSPACE}$.
- $\mathsf{L} = \operatorname{DSPACE}(\ell)$ and $\mathsf{NL} = \operatorname{NSPACE}(\ell)$. This is called **logarithmic space**.
- The class of all languages $L$ with $L \in \operatorname{DSPACE}(n^d)$ for some $d \ge 1$ is $\mathsf{PSPACE}$, and the class of all languages $L$ with $L \in \operatorname{NSPACE}(n^d)$ for some $d \ge 1$ is $\mathsf{NPSPACE}$. This is called **polynomial space**.

The following hold.

1. (Size of $\ell$)
   - (i) $\ell(n) = |\operatorname{bin}(n)|$. We have $\ell(0) = 0$, $\ell(1) = 1$, and $\ell(m) \le \ell(n)$ if $m \le n$. Moreover $\ell(n) \le n$ and $\ell(n + 1) \le \ell(n) + 1$.
   - (ii) $n + 1 \le 2^{\ell(n)} \le 2n + 1$.
   - (iii) $\ell(n)^2 \le 4n + 2$.
2. (Computations that do not modify the input) Let $M$ be a machine with $k \ge 2$ tapes and let all elements of $A$ be data letters of $M$. Suppose that for all $x \in A^*$, at every time of the computation from $I_M(x)$, tape $1$ is $\operatorname{tape}(x)$ and its head position is at most $|x| + 1$. Then there is a machine $M'$, differing only in its transition function, that does not modify its input and whose configuration equals that of $M$ for all $x \in A^*$ and at all times. Likewise for a nondeterministic machine $N$: if for all $x \in A^*$ and all choice words $e$ tape $1$ of $N^e(I_N(x))$ is $\operatorname{tape}(x)$ and its head position is at most $|x| + 1$, there is such an $N'$ with $N'^e(I_N(x)) = N^e(I_N(x))$.
3. (Properties of the classes)
   - (i) If there is a number $D$ with $s(n) \le D \cdot s'(n) + D$ for all $n$, then $\operatorname{DSPACE}(s) \subseteq \operatorname{DSPACE}(s')$ and $\operatorname{NSPACE}(s) \subseteq \operatorname{NSPACE}(s')$.
   - (ii) $\operatorname{DSPACE}(s) \subseteq \operatorname{NSPACE}(s)$.
   - (iii) (Alphabets) If $L \in \operatorname{DSPACE}(s)$ and $B$ is an input alphabet with $L \subseteq B^*$, then there are a number $C$ and a machine deciding the language $L$ over $B$ within space $C \cdot s(n) + C$. The same holds for $\operatorname{NSPACE}(s)$ and accepting nondeterministic machines.
   - (iv) If $L_1, L_2 \in \operatorname{DSPACE}(s)$ and $L_1, L_2 \subseteq A^*$, then $A^* - L_1$, $L_1 \cup L_2$ and $L_1 \cap L_2$ also belong to $\operatorname{DSPACE}(s)$.
   - (v) For $L \subseteq A^*$, $L \in \mathsf{PSPACE}$ if and only if for some polynomially bounded $s$ there is a machine deciding the language $L$ over $A$ within space $s$. The same holds for $\mathsf{NPSPACE}$ and accepting nondeterministic machines.
4. (Number of configurations) Let $N$ be a nondeterministic machine that does not modify its input, with $k$ tapes, set of letters $\Gamma$ and set of states $Q$. Let $x$ be a word of data letters, $n = |x|$, and $S$ a number. The set of all configurations of $N$ in which tape $1$ is $\operatorname{tape}(x)$ with head position at most $n + 1$ and, for all $i$ with $2 \le i \le k$, the head position on tape $i$ is less than $S$ and every cell $j \ge S$ contains $\square$, is written $\mathcal{K}_S(x)$.
   - (i) If the space used along a choice word $e$ is at most $S$, then $N^{e'}(I_N(x)) \in \mathcal{K}_S(x)$ for all prefixes $e'$ of $e$.
   - (ii) $\mathcal{K}_S(x)$ is a finite set and its number of elements is at most
     $$
     \begin{aligned}
     &|Q| \cdot (n + 2) \cdot S^{k-1} \\
     &\quad \cdot |\Gamma|^{(k-1)S}.
     \end{aligned}
     $$
     There is a number $C_0$ depending only on $N$ such that this is at most $2^{C_0 (S + \ell(n)) + C_0}$ for all $x$ and $S$.
   - (iii) If a deterministic machine $M$ that does not modify its input halts from $I_M(x)$ and the space used is at most $S$ at every time, then the halting time is less than $|\mathcal{K}_S(x)|$, where $\mathcal{K}_S(x)$ is taken for $N_0 = N_1 = M$.
   - (iv) If the space used along every choice word is at most $S$ and $N$ accepts $x$, then there is $e$ with $|e| < |\mathcal{K}_S(x)|$ such that the state of $N^e(I_N(x))$ is $q_+$.
5. (Time and space) Let $T$ also be a function from numbers to numbers.
   - (i) $\operatorname{DTIME}(T) \subseteq \operatorname{DSPACE}(T)$.
   - (ii) If $L \in \operatorname{DSPACE}(s)$ and $L \subseteq A^*$, then there are a number $C$ and a machine deciding the language $L$ over $A$ in time $2^{C(s(n) + \ell(n)) + C}$. If $s(n) \ge \ell(n)$ for all $n$, this time can be taken to be $2^{C s(n) + C}$.
6. (Inclusions) The following hold.
   $$
   \begin{aligned}
   &\mathsf{L} \subseteq \mathsf{P} \subseteq \mathsf{PSPACE} \subseteq \mathsf{EXP}, \\
   &\mathsf{L} \subseteq \mathsf{NL} \subseteq \mathsf{NPSPACE}, \\
   &\mathsf{PSPACE} \subseteq \mathsf{NPSPACE}
   \end{aligned}
   $$

It is not known whether $\mathsf{L} = \mathsf{P}$, whether $\mathsf{L} = \mathsf{NL}$, whether $\mathsf{P} = \mathsf{PSPACE}$, or whether $\mathsf{PSPACE} = \mathsf{EXP}$.
:::

## 직관

도서관에서 두꺼운 책을 펴 놓고 물음에 답한다고 합시다. 책은 얼마든지 다시 넘겨 볼 수 있지만 책에 적어서는 안 되고, 적을 수 있는 것은 손에 든 메모지뿐입니다. 이때 메모지가 얼마나 커야 하는지가 공간입니다. 책의 두께는 메모지의 크기에 넣지 않습니다. 그래서 책 전체를 옮겨 적을 수 없을 만큼 작은 메모지로도 할 수 있는 일이 있는지 물을 수 있습니다.

$\ell(n)$은 $n$을 이진법으로 적는 데 드는 자릿수입니다. 책이 백만 글자여도 $\ell(1000000) = 20$이므로, 메모지에 스무 자리면 "지금 몇 번째 글자를 보고 있는지"를 적을 수 있습니다. 로그 공간은 이런 쪽수 메모를 정해진 개수만큼 적을 수 있는 크기입니다. 모임 $\mathsf{L}$의 이름은 언어를 나타내는 $L$과 글자가 비슷하지만 다른 것입니다.

시간과 공간은 성질이 다릅니다. 지나간 시간은 다시 쓸 수 없지만, 메모지는 지우고 다시 쓸 수 있습니다. 그래서 작은 공간으로도 아주 오래 계산할 수 있습니다. 그래도 한없이 오래 하지는 못합니다. 메모지가 한 장이면 거기 적을 수 있는 내용이 유한 가지이고, 책을 펴 놓은 자리도 유한 가지입니다. 같은 내용과 같은 자리로 돌아오면 그 뒤로는 똑같은 일이 되풀이되므로, 언젠가 멈추는 계산이라면 같은 모습이 두 번 나올 수 없습니다. 이것이 (4)이고, 공간으로 시간을 누르는 (5)의 (ii)가 여기에서 나옵니다. 칸이 하나 늘 때마다 적을 수 있는 내용은 몇 배가 되므로 걸음 수의 상한은 칸 수의 지수함수입니다.

거꾸로 시간으로 공간을 누르는 (5)의 (i)은 머리가 한 걸음에 한 칸만 가기 때문에 성립합니다. 다만 조심할 것이 하나 있습니다. 시간을 잴 때의 기계는 입력 테이프에도 쓸 수 있지만, 공간을 잴 때의 기계는 그럴 수 없습니다. 입력을 처음에 모두 옮겨 적으면 $n$칸이 드는데, $T(n)$이 $n$보다 작으면 그만한 칸이 없습니다. 그래서 읽을 때마다 한 글자씩 옮겨 적습니다.

비결정적인 기계는 갈래마다 칸의 수를 잽니다. 시간을 잴 때와 달리 멈추지 않는 갈래를 허락합니다. 그런 갈래는 수용하지 않는 갈래일 뿐이고, 칸을 더 쓰지도 않습니다. 이렇게 정하면 길을 찾아 헤매는 기계가 제자리를 도는 갈래를 따로 막지 않아도 됩니다.

$s(n)$이 $\ell(n)$보다 작아도 정의는 뜻이 있습니다. 다만 그때는 (5)의 (ii)에서 지수에 $\ell(n)$이 따로 남습니다. 메모지에 아무것도 적지 않아도 책을 펴 놓은 자리가 $n + 2$가지이기 때문입니다.

## 성질의 증명

:::proof
[[turing-machine|튜링 기계]]의 번호는 "TM", [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 번호는 "TS", [[building-turing-machines|튜링 기계 이어 붙이기]]의 번호는 "BT"를 붙여 인용한다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다. 지수법칙과 $2^n$의 크기는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)과 (2)이다. $n + 1 \le 2^n$인 것은 $n$에 대한 [[mathematical-induction|귀납법]]으로 $2^{n+1} = 2^n + 2^n \ge (n + 1) + 1$에서 나온다. 따라서 $n < 2^n$이고, $n < 2^r$인 $r$가 있으므로 정렬 원리에 의해 $\ell(n)$이 있다.

**(1)** (i) [[polynomial-time-binary-arithmetic|이진 단어의 산술]]의 (1)의 (iii)에 의해 $|\operatorname{bin}(n)| \le r$인 것은 정확히 $n < 2^r$일 때이다. 따라서 $n < 2^r$인 가장 작은 $r$는 $|\operatorname{bin}(n)|$이다. $0 < 2^0$이므로 $\ell(0) = 0$이고, $1 < 2^0$은 거짓이고 $1 < 2^1$이므로 $\ell(1) = 1$이다. $m \le n$이면 $m \le n < 2^{\ell(n)}$이므로 $\ell(m) \le \ell(n)$이다. $n < 2^n$이므로 $\ell(n) \le n$이다. $n + 1 \le 2^{\ell(n)} < 2^{\ell(n) + 1}$이므로 $\ell(n + 1) \le \ell(n) + 1$이다.

(ii) 왼쪽은 $n < 2^{\ell(n)}$이다. $n = 0$이면 $2^{\ell(0)} = 1$이다. $n \ge 1$이면 $\ell(n) \ge 1$이고, $\ell(n) - 1$은 $n < 2^r$인 $r$가 아니므로 $2^{\ell(n) - 1} \le n$이다. 따라서 $2^{\ell(n)} \le 2n$이다.

(iii) 모든 수 $r$에서 $r^2 \le 2^{r+1}$임을 귀납법으로 보인다. $r = 0$이면 $0 \le 2$이다. $r^2 \le 2^{r+1}$이면 $2r + 1 \le 2(r + 1) \le 2 \cdot 2^r$이므로 $(r + 1)^2 = r^2 + 2r + 1 \le 2^{r+1} + 2^{r+1} = 2^{r+2}$이다. $r = \ell(n)$으로 두면 (ii)에 의해 $\ell(n)^2 \le 2 \cdot 2^{\ell(n)} \le 2(2n + 1)$이다.

**(2)** $M$의 전이함수가 $\delta$라 하자. $\delta(q, a) = (q', b, m)$이 "$b_1 = a_1$이고, $a_1 = \square$이면 $m_1 \le 0$이다"를 만족하면 $\delta'(q, a) = \delta(q, a)$로, 아니면 $\delta'(q, a) = (q, a, (0, \dots, 0))$으로 정한다. $\delta'$은 TM의 조건 (가)–(다)를 만족하고, $\delta'$을 전이함수로 하는 $M'$은 입력을 고치지 않는다. $I_M(x)$에서 시작한 $M$의 계산의 배치 $c$에서 쓰이는 줄 $(q, a)$를 보자. 테이프 $1$의 머리의 자리를 $p$라 하면 $a_1$은 $\operatorname{tape}(x)$의 칸 $p$의 글자이고, $M(c)$에서도 테이프 $1$은 $\operatorname{tape}(x)$이므로 $b_1 = a_1$이다. $a_1 = \square$이면 $p \ge |x| + 1$이고, $M(c)$에서 머리의 자리 $p + m_1$이 $|x| + 1$ 이하이므로 $m_1 \le 0$이다. 따라서 쓰이는 줄에서는 $\delta' = \delta$이고, 시각에 대한 귀납법으로 $M'$의 배치는 $M$의 배치와 같다. $N$에서는 $\delta_0$과 $\delta_1$을 따로 이렇게 고친다. 배치 $N^e(I_N(x))$에서 $N_a$가 쓰는 줄에 대하여 $N^{ea}(I_N(x))$에 대한 가정을 쓰면 같은 논증이 되고, $|e|$에 대한 귀납법으로 끝난다.

**(3)** (i) $C \cdot s(n) + C \le CD \cdot s'(n) + (CD + C)$이므로 $C' = CD + C$로 두면 이것은 $C' s'(n) + C'$ 이하이다.

(ii) $M$에서 두 전이함수를 모두 $M$의 것으로 한 비결정적 기계 $N$은 모든 $e$에서 $N^e(c) = M^{|e|}(c)$이다. $e$를 따라가며 쓴 공간은 $M$이 시각 $|e|$까지 쓴 공간이고, $N$이 $x$를 수용하는 것은 $M$이 $x$를 수용하는 것과 같다.

(iii) $N = (k, \Gamma, Q, q_0, \{q_+, q_-\}, \delta_0, \delta_1)$이 $A$ 위의 언어 $L$을 $C s(n) + C$칸 안에 수용한다고 하자. 글자의 집합을 $\Gamma \cup B$로 하고 새 상태 $p_1$, $p_2$를 더해 처음 상태를 $p_1$로 한다. $a = 0, 1$에서 전이함수를 다음과 같이 정한다. 적지 않은 머리는 움직이지 않고, 모든 머리는 읽은 글자를 그대로 쓴다.

| 상태 | 테이프 $1$의 글자 | 새 상태 | 테이프 $1$의 머리 |
|---|---|---|---|
| $p_1$ | ${\blacktriangleright}$ 또는 $A \cap B$의 원소 | $p_1$ | $+1$ |
| $p_1$ | $\square$ | $p_2$ | $-1$ |
| $p_1$ | 그 밖의 글자 | $q_-$ | $0$ |
| $p_2$ | ${\blacktriangleright}$가 아닌 글자 | $p_2$ | $-1$ |
| $p_2$ | ${\blacktriangleright}$ | $q_0$ | $0$ |

$q \in Q$일 때는 읽은 글자가 모두 $\Gamma$의 원소이면 $\delta_a$를 쓰고, $\Gamma$에 없는 글자가 있으면 상태와 글자와 머리를 모두 그대로 둔다. 이 기계는 입력을 고치지 않는다. $x \in B^*$라 하자. $A$에 속하지 않는 글자가 $x$에 있으면 $p_1$에서 처음 만난 그런 글자에서 $q_-$로 멈춘다. $x \notin A^*$이므로 $x \notin L$이고 맞는 답이다. 이때까지 작업 테이프의 머리는 칸 $0$에 있으므로 쓴 공간은 $k - 1$이다. $x \in A^*$이면 두 전이함수가 같은 줄로 움직여 정해진 시각 $t_0$에 상태가 $q_0$이고 테이프와 머리가 $I_N(x)$와 같은 배치에 이른다. $x = \varepsilon$이면 칸 $0$, $1$, $0$을 차례로 본다. 그 뒤로는 $N$과 같이 움직인다. 앞의 $t_0$걸음에는 작업 테이프의 머리가 칸 $0$에 있으므로 쓴 공간은 $N$이 쓴 공간과 같고, 이 기계가 $x$를 수용하는 것은 $N$이 수용하는 것과 같다. 어느 경우에나 쓴 공간은 $(C + k) s(n) + (C + k)$ 이하이다. 결정적 기계에서는 전이함수가 하나인 같은 구성을 쓰면, $x \in A^*$에서 멈추는 것과 답이 그대로이다.

(iv) $A^* - L_1$은 (iii)으로 $A$ 위의 언어 $L_1$을 결정하는 기계를 얻고 수용 상태와 거부 상태를 맞바꾸면 된다. 쓴 공간은 그대로이다. 합집합을 보자. (iii)에 의해 $i = 1, 2$에서 $A$ 위의 언어 $L_i$를 $C_i s(n) + C_i$칸 안에 결정하는 기계 $M_i$가 있고, 테이프는 $k_i$개라 하자. 테이프가 $k = k_1 + k_2 - 1$개인 기계를 만든다. $M_1$은 테이프 $1, \dots, k_1$에서, $M_2$는 테이프 $1, k_1 + 1, \dots, k$에서 하도록 BT (7)의 (i)로 옮긴다. $R$은 테이프 $1$의 머리가 ${\blacktriangleright}$를 읽을 때까지 왼쪽으로 옮기고 멈추는 기계이다(처음 상태는 멈춤 상태가 아니다). BT (1)로 다음 흐름표를 잇는다. $M_1$이 수용하면 수용하는 출구로, 거부하면 $R$로 가고, $R$ 다음은 $M_2$이고, $M_2$가 수용하면 수용하는 출구, 거부하면 거부하는 출구로 간다. $M_1$과 $M_2$의 처음 상태가 멈춤 상태이더라도 그다음은 출구이거나 $R$이므로 BT (1)의 조건 (∗)가 성립한다. TM (5)의 (i)에 의해 $M_1$이 도는 동안 테이프 $k_1 + 1, \dots, k$는 처음과 같다. 그래서 $R$ 뒤의 배치는 $I_{M_2}(x)$ 위에 있고, $M_2$가 옳게 답한다. 쓴 칸의 수는 테이프 $2, \dots, k_1$에서 모두 더해 $C_1 s(n) + C_1$ 이하, 나머지 작업 테이프에서 $C_2 s(n) + C_2$ 이하이다. TS (4)의 (iv)에 의해 테이프 $1$은 늘 $\operatorname{tape}(x)$이고 머리는 $n + 1$ 이하인 칸에 있다. (2)에 의해 입력을 고치지 않는 기계로 바꾼다. 교집합은 $L_1 \cap L_2 = A^* - ((A^* - L_1) \cup (A^* - L_2))$이다.

(v) $L \in \operatorname{DSPACE}(n^d)$이면 (iii)에 의해 $A$ 위의 언어 $L$을 $C n^d + C$칸 안에 결정하는 기계가 있고 $C n^d + C$은 다항식으로 유계이다. 거꾸로 $s$가 다항식으로 유계이면 TS (2)의 (iv)의 $C, d \ge 1$이 있어 $s(n) \le C n^d + C$이므로 $L \in \operatorname{DSPACE}(n^d)$이다. 비결정적 기계에서도 같다.

**(4)** (i) $|e'|$에 대한 귀납법으로, $N^{e'}(I_N(x))$에서 테이프 $1$은 $\operatorname{tape}(x)$이고 머리는 $n + 1$ 이하이다. 한 걸음에 쓰는 기계가 $N_0$이든 $N_1$이든 테이프 $1$의 글자를 그대로 두고, 칸 $n + 1$의 글자 $\square$를 읽으면 오른쪽으로 가지 않기 때문이다. $2 \le i \le k$라 하자. 테이프 $i$의 칸은 그 칸에 머리가 있을 때만 바뀌므로(TM (3)의 (i)을 걸음마다 쓴다), $j \ge u_i(e)$인 칸 $j$는 $e$의 앞부분을 따라가는 동안 처음 글자 그대로이다. 이런 $j$는 $1$ 이상이므로 그 글자는 $\square$이다. 머리의 자리는 $u_i(e)$보다 작다. $u_i(e) \le u_2(e) + \cdots + u_k(e) \le S$이므로 배치는 $\mathcal{K}_S(x)$의 원소이다.

(ii) $\mathcal{K}_S(x)$의 배치에 다음 수들을 차례로 적은 열을 대응시킨다. 상태, 테이프 $1$의 머리의 자리, 테이프 $2, \dots, k$의 머리의 자리, 그리고 테이프 $2, \dots, k$의 칸 $0, \dots, S - 1$의 글자. 테이프 $1$과 나머지 칸은 정해져 있으므로 이 대응은 단사이다. 자리마다 들어갈 수 있는 값은 차례로 $|Q|$개, $n + 2$개, $S$개($k - 1$번), $|\Gamma|$개($(k-1)S$번)이다. [[number-of-functions|함수의 개수]]의 (4)와 [[number-of-elements-is-unique]]의 (3)에 의해 원하는 상한을 얻는다. $S = 0$이면 $k \ge 2$이므로 상한은 $0$이고, 머리의 자리가 $0$보다 작은 배치는 없으므로 $\mathcal{K}_0(x)$는 공집합이다.

$|Q| \le 2^{|Q|}$, $S \le 2^S$, $|\Gamma| \le 2^{|\Gamma|}$이고, (1)의 (ii)에 의해 $n + 2 \le 2(n + 1) \le 2^{\ell(n) + 1}$이다. 따라서 상한은 $2$의
$$
\begin{aligned}
&|Q| + \ell(n) + 1 \\
&\quad + (k - 1)S + |\Gamma|(k - 1)S
\end{aligned}
$$
제곱 이하이고, $C_0 = |Q| + 1 + (k - 1)(1 + |\Gamma|)$로 두면 이 지수는 $C_0(S + \ell(n)) + C_0$ 이하이다.

(iii) 멈춘 시각을 $h$라 하자. 시각 $0, 1, \dots, h$의 배치는 (i)에 의해 $\mathcal{K}_S(x)$의 원소이다. $0 \le t < t' \le h$이고 시각 $t$와 $t'$의 배치가 같으면, TM (1)에 의해 시각 $t + (h - t')$의 배치는 시각 $h$의 배치와 같아 멈춤 배치이다. $t + h - t' < h$이므로 $h$가 가장 작다는 것에 어긋난다. 따라서 $h + 1$개의 배치가 모두 다르고, [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 $h + 1 \le |\mathcal{K}_S(x)|$이다.

(iv) $N^e(I_N(x))$의 상태가 $q_+$인 $e$ 가운데 길이가 가장 작은 것을 잡는다. $e$의 서로 다른 두 앞부분 $e'$, $e''$($|e'| < |e''|$)을 따라간 배치가 같다고 하자. $e = e'' f$로 쓰면 비결정적 튜링 기계의 (1)의 (i)에 의해 $N^{e'f}(I_N(x)) = N^f(N^{e'}(I_N(x))) = N^{e''f}(I_N(x))$이고 $|e'f| < |e|$이므로 어긋난다. 따라서 $e$의 앞부분 $|e| + 1$개를 따라간 배치는 모두 다르고, (i)에 의해 $\mathcal{K}_S(x)$의 원소이다. 비둘기집 원리의 (2)에 의해 $|e| + 1 \le |\mathcal{K}_S(x)|$이다.

**(5)** (i) $M = (k, \Gamma, Q, q_0, \{q_+, q_-\}, \delta)$가 $A$ 위의 언어 $L$을 $T_1(n) = C T(n) + C$ 시간 안에 결정한다고 하자. $k \ge 1$이고 $M$은 테이프 $1$에도 쓸 수 있다. 테이프가 $k + 1$개인 기계 $M'$을 만든다. $M'$의 테이프 $1$은 입력이고, 테이프 $i + 1$은 $M$의 테이프 $i$를 맡는다. $\square' \notin \Gamma$인 정수 $\square'$를 글자로 더하고, $M$이 테이프 $1$에 $\square$를 쓸 때 $M'$은 테이프 $2$에 $\square'$를 쓴다. 테이프 $2$에서 $\square$는 "아직 옮겨 적지 않았다"는 뜻이다. 새 처음 상태 $q_s$에서는 테이프 $1$의 머리만 오른쪽으로 한 칸 옮기고 $q_0$으로 간다. $q \in Q - \{q_+, q_-\}$에서 $M'$은 다음과 같이 움직인다. 테이프 $1$, $2$에서 읽은 글자를 $a_0$, $a_1$이라 하고, $M$이 보았을 글자 $\hat{a}$를
$$
\hat{a} = \begin{cases}
\square & (a_1 = \square') \\
a_0 & (a_1 = \square) \\
a_1 & (\text{그 밖})
\end{cases}
$$
로 정한다. 다른 테이프의 글자와 $\hat{a}$에 $\delta$를 써서 상태, 쓸 글자($\square$ 대신 $\square'$를 쓰는 것은 테이프 $2$에서만), 테이프 $2, \dots, k + 1$의 머리의 움직임을 정한다. 테이프 $1$의 머리는 $a_1 = \square$이고 $a_0 \ne \square$이면 오른쪽으로 한 칸 가고, 아니면 그대로 있는다. $a_1 = \square$이고 $a_0 = {\blacktriangleright}$인 줄과, 테이프 $2$가 아닌 테이프에서 $\square'$를 읽는 줄은 배치를 바꾸지 않는 것으로 채운다. 아래에서 보듯 이런 줄은 쓰이지 않는다. 이것은 튜링 기계이고 입력을 고치지 않는다.

$x \in A^*$, $n = |x|$라 하고, $M$의 $I_M(x)$에서의 계산에서 시각 $t$에 테이프 $1$의 머리의 자리를 $p^t$라 하자. $r_0 = 0$이고, $t \ge 1$이면 $r_t$는 $p^0, \dots, p^{t-1}$ 가운데 가장 큰 것에 $1$을 더한 수라 하자. 머리는 칸 $0$에서 시작해 한 번에 한 칸까지 움직이므로 $p^t \le r_t$이고, 시각 $t$ 전에 머리가 있던 칸은 정확히 $0, \dots, r_t - 1$이다. $M$이 시각 $t$ 전에 멈추지 않았으면, $M'$의 시각 $t + 1$의 배치에서 다음이 성립한다는 것을 $t$에 대한 귀납법으로 보인다.
- 상태는 $M$의 시각 $t$의 상태이고, 테이프 $3, \dots, k + 1$과 그 머리는 $M$의 테이프 $2, \dots, k$와 그 머리와 같으며, 테이프 $2$의 머리의 자리는 $p^t$이다.
- 테이프 $2$의 칸 $j$는, $1 \le j < r_t$이면 $M$의 테이프 $1$의 칸 $j$의 글자에서 $\square$를 $\square'$로 바꾼 것이고, $j \ge r_t$이고 $j \ge 1$이면 $\square$이다.
- 테이프 $1$의 머리의 자리는 $r_t \le 1$이면 $1$이고, 아니면 $r_t$와 $n + 1$ 가운데 작은 것이다.

$t = 0$이면 $q_s$의 한 걸음 뒤이고 성립한다. $t$에서 성립하고 $M$이 시각 $t$에 멈춤 상태가 아니라 하자. $p^t < r_t$이면 $a_1 \ne \square$이고 $\hat{a}$는 $M$이 읽는 글자이다. 이때 $r_{t+1} = r_t$이고 테이프 $1$의 머리는 그대로이다. $p^t = r_t = 0$이면 $a_1 = {\blacktriangleright} = \hat{a}$이고, $r_{t+1} = 1$이며 테이프 $1$의 머리는 칸 $1$에 그대로 있다. $p^t = r_t \ge 1$이면 $a_1 = \square$이고, $M$의 테이프 $1$의 칸 $r_t$는 시각 $t$ 전에 머리가 있은 적이 없어 $\operatorname{tape}(x)$의 글자 그대로이다. $r_t \le n$이면 $a_0$은 그 칸의 글자 $x(r_t)$이고, $r_t \ge n + 1$이면 $a_0 = \square$도 그 칸의 글자이다. 따라서 $\hat{a}$는 $M$이 읽는 글자이다. 쓴 뒤에는 $r_{t+1} = r_t + 1$이고, 테이프 $1$의 머리는 $r_t \le n$이면 $r_t + 1$로 가고 아니면 $n + 1$에 머문다. 어느 경우에나 새로 쓴 칸 $p^t$에는 $M$이 쓴 글자가 $\square$를 $\square'$로 바꾸어 적히므로 시각 $t + 1$에서도 성립한다.

그러므로 $M'$은 $M$보다 한 걸음 늦게 같은 상태로 멈춘다. $M$의 머리의 자리는 시각 $T_1(n)$까지 $T_1(n)$ 이하이므로(TM (3)의 (i)), $M'$이 쓴 공간은 $k(T_1(n) + 1)$ 이하이고, 이것은 $C' T(n) + C'$($C' = k(C + 1)$) 이하이다.

(ii) (3)의 (iii)에 의해 $A$ 위의 언어 $L$을 $S(n) = C_1 s(n) + C_1$칸 안에 결정하는 $M$이 있다. (4)의 (ii)와 (iii)에 의해 $M$은 길이가 $n$인 입력에서 $2^{C_0(S(n) + \ell(n)) + C_0}$걸음 안에 멈춘다. $C = C_0(C_1 + 1) + C_0$으로 두면 지수는 $C(s(n) + \ell(n)) + C$ 이하이다. $s(n) \ge \ell(n)$이면 $s(n) + \ell(n) \le 2s(n)$이므로 $C$를 $2C$로 바꾼다.

**(6)** $\mathsf{L} \subseteq \mathsf{P}$: $L \in \mathsf{L}$이고 $L \subseteq A^*$이면 (5)의 (ii)를 $s = \ell$로 써서 $2^{C \ell(n) + C}$ 시간 안에 결정하는 기계를 얻는다. (1)의 (ii)에 의해 이것은 $2^C (2^{\ell(n)})^C \le 2^C (2n + 1)^C$ 이하이고 TS (2)의 (i), (ii)에 의해 다항식으로 유계이다. [[polynomial-time-function|다항 시간 함수]]의 (5)의 (i)에 의해 $L \in \mathsf{P}$이다.

$\mathsf{P} \subseteq \mathsf{PSPACE}$: 다항 시간 함수의 (5)의 (ii)에 의해 $L \in \operatorname{DTIME}(n^d)$인 $d \ge 1$이 있고, (5)의 (i)에 의해 $L \in \operatorname{DSPACE}(n^d)$이다.

$\mathsf{PSPACE} \subseteq \mathsf{EXP}$: $L \in \operatorname{DSPACE}(n^d)$이고 $L \subseteq A^*$이면, (5)의 (ii)에 의해 $S(n) = C(n^d + \ell(n)) + C$일 때 $A$ 위의 언어 $L$을 $2^{S(n)}$ 시간 안에 결정하는 기계가 있다. $\ell(n) \le n$이므로 $S$는 다항식으로 유계이고, $2^{S(n)} \le 1 \cdot 2^{S(n)} + 1$이다. [[exponential-time|지수 시간]]의 (2)의 (i)에 의해 $L \in \mathsf{EXP}$이다.

$\mathsf{L} \subseteq \mathsf{NL}$과 $\mathsf{PSPACE} \subseteq \mathsf{NPSPACE}$는 (3)의 (ii)이고, $\mathsf{NL} \subseteq \operatorname{NSPACE}(n) \subseteq \mathsf{NPSPACE}$는 $\ell(n) \le n$과 (3)의 (i)이다.
:::

## 예시와 반례

:::example[칸을 하나만 쓰는 기계]
$A = \{0, 1\}$이고 $L$을 $1$이 짝수 번 나오는 단어의 언어라 합시다. 입력을 왼쪽부터 한 번 읽으며 지금까지 읽은 $1$의 개수가 짝수인지 홀수인지를 상태로 기억하고, $\square$를 만나면 답합니다. 작업 테이프는 하나이고 그 머리는 칸 $0$에서 움직이지 않으므로 쓴 공간은 늘 $1$입니다. 따라서 $s(n) = 0$에 대하여 $L \in \operatorname{DSPACE}(s)$입니다. $C \cdot s(n) + C$의 뒤에 있는 $C$가 이 한 칸을 맡습니다.
:::

:::example[개수를 견주는 데는 로그 공간이면 된다]
$\{0^m 1^m : m \ge 0\}$은 $\mathsf{L}$에 속합니다. 입력을 읽으며 $0$이 모두 $1$보다 앞에 있는지를 상태로 확인하고, $0$의 개수와 $1$의 개수를 두 작업 테이프에 이진수로 셉니다. 셀 때마다 $1$을 더하는 데에는 그 수의 자릿수보다 두 칸 많은 칸이면 충분합니다. 세는 수는 $n$ 이하이므로 칸은 $\ell(n)$의 상수배에 상수를 더한 것 이하입니다. 마지막에 두 단어가 같은지 봅니다. $n = 6$이고 입력이 $000111$이면 두 테이프에 모두 $11$이 남습니다.
:::

:::example[작은 메모지로 오래 계산하기]
작업 테이프에 길이 $\ell(n)$인 $0$의 줄을 적고, 이것을 이진수로 보아 $1$씩 더하며 모든 자리가 $1$이 될 때까지 가는 기계를 생각합시다. 칸은 $\ell(n)$에 상수를 더한 만큼만 쓰지만 $1$을 더하는 일을 $2^{\ell(n)} - 1$번, 곧 (1)의 (ii)에 의해 $n$번 이상 합니다. 줄의 길이를 $\ell(n)$의 세 배로 하면 $n^3$번 이상입니다. 그래도 (6)의 $\mathsf{L} \subseteq \mathsf{P}$에 의해 걸음 수는 다항식으로 유계입니다.
:::

:::counterexample[입력에 쓸 수 있게 하면 칸의 뜻이 달라진다]
공간을 셀 때 입력 테이프를 세지 않으면서 입력 테이프에 쓰는 것을 허락하면, $n$칸을 공짜로 쓰게 됩니다. 두 번째 테이프의 머리는 칸 $0$에 두고 [[turing-machine-examples|튜링 기계의 예]]의 한 테이프로 회문을 알아보는 기계를 테이프 $1$에서 돌리면, 작업 테이프에서 쓴 칸은 $1$이지만 실제로는 입력을 지워 가며 $n$칸을 메모지로 씁니다. 그래서 공간을 재는 기계에는 입력을 고치지 않는다는 조건이 붙습니다.
:::

:::counterexample[멈추지 않는 갈래가 있는 기계]
비결정적 기계 $N$이 처음 상태에서 $\delta_0$으로는 아무것도 바꾸지 않고 같은 상태에 머물고, $\delta_1$로는 $q_+$로 간다고 합시다. $0$만으로 된 선택 단어를 따라가면 아무리 길어도 멈추지 않습니다. 그래도 $N$은 모든 입력을 수용하고 작업 테이프에서 한 칸만 쓰므로, $A^*$를 $1$칸 안에 수용합니다. 시간 안에 결정한다는 정의로는 이 기계가 어떤 $T$에 대해서도 $A^*$를 결정하지 못합니다.
:::

## 확인 질문

:::check[칸을 정해 두면 배치가 유한 개인데, 왜 결정적인 기계도 멈추지 않을 수 있을까요?]
같은 배치로 돌아오면 그때부터 같은 배치들을 끝없이 되풀이합니다. 배치가 유한 개라는 것은 언젠가 되풀이가 시작된다는 뜻이지 멈춘다는 뜻이 아닙니다. (4)의 (iii)은 멈추는 계산에 대한 말입니다. 거꾸로 $|\mathcal{K}_S(x)|$걸음이 지나도 멈추지 않으면 영원히 멈추지 않는다는 것을 알 수 있습니다.
:::

:::check[L 이 P 에 들어 있다는 증명에서 칸의 수가 로그의 상수배라는 것은 어디에서 쓰였나요?]
$2^{C\ell(n) + C}$이 다항식으로 유계라는 데에서 쓰였습니다. $2^{\ell(n)} \le 2n + 1$이므로 지수에 $\ell(n)$의 상수배가 있으면 $n$의 다항식이 됩니다. 칸이 $n$개이면 같은 방법으로는 $2^{Cn}$ 꼴의 상한이 나올 뿐이고, 그것은 다항식으로 유계가 아닙니다.
:::
