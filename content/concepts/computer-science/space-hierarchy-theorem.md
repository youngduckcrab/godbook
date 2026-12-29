---
title: 공간 위계 정리
title_en: Space Hierarchy Theorem
aliases: [공간 위계, 공간 대각 언어, NL 과 PSPACE, L 과 PSPACE, space hierarchy, deterministic space hierarchy, NL is not PSPACE, L is not PSPACE]
kind: theorem
field: computer-science
msc: ["68Q15", "68Q05"]
level: undergrad
summary: 자기 부호를 입력으로 받은 기계의 답을 정해진 칸 안에서만 지켜보고 뒤집는 언어는, 그 칸 수에 견주어 너무 작은 공간에서는 어떤 기계도 결정하지 못한다. 끝나지 않는 계산은 계수기로 끊는다. 이로부터 공간을 충분히 큰 지수로 늘리면 풀 수 있는 언어가 정말로 늘어난다는 것과 NL ≠ PSPACE, L ≠ PSPACE 를 증명한다.
requires: [time-hierarchy-theorem, code-of-a-turing-machine, clocked-universal-function, space-complexity-classes, iteration-in-bounded-space, savitch-theorem, reachability-is-nl-complete, single-tape-simulation, turing-machine, time-and-space-of-a-turing-machine, exponential-time, class-np, polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, polynomial-time-list-operations, formal-language, pigeonhole-principle, prime-power-divisors, prime-number, well-ordering-principle, mathematical-induction]
proof: full
sources:
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:31378 (Space hierarchy), 31473 (따름정리), 31485–31512 (SPACE(n) 과 SPACE(n²) 의 예), 31514 (NL 과 PSPACE), 31749–31752, 31766–31768 (연습문제), 33703–33737 (증명된 분리와 열린 물음)"
    checked: original
    note: "출처는 f 와 o(f) 를 가르는 더 정밀한 꼴을 말한다. 정해진 칸을 넘는 것과 끝나지 않는 것을 나누어 막고, 뒤의 것을 걸음 수의 계수기로 막는 짜임이 같다. 출처의 계수기는 n·2^f(n) 까지 세고, 이 항목은 배치의 부호의 길이로 정한 자리수의 계수기를 쓴다. NL ≠ PSPACE 를 새비치의 정리와 함께 끌어내는 길도 같다. 확인 질문의 DSPACE(n) 과 DSPACE(n²) 은 출처의 31485 줄의 예에서도 다룬다. 반례 '계수기를 떼면'은 걸음 수의 계수기가 정해진 칸 안에서 끝나지 않는 계산을 막는다는 31397–31400 줄의 설명과 같은 내용이다."
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "02_komplexitaet.tex:537 (Platzhierarchiesatz), 544 (증명), 589 (따름정리)"
    checked: original
    note: "출처의 정리는 s₂ 가 공간 구성 가능하고 s₂ ∈ Ω(log n), s₂ ∉ O(s₁) 이라는 가정에서 DSPACE(s₂) 가 DSPACE(s₁) 에 들어 있지 않다는 것이다. (1)에서 부등식을 얼마든지 긴 어떤 길이에서만 요구하는 것이 이 가정과 같은 꼴이다. 출처는 부호 앞에 0 을 붙여 늘이고, 이 항목은 뒤에 붙인다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Classes/Hierarchy/Space.lean:100 (spaceDiagonal), 175 (setOf_spaceDiagonal_mem_DSPACE), 228 (setOf_spaceDiagonal_notMem_DSPACE), 330 (L_ssubset_PSPACE), 344 (DSPACE_pow_ssubset_DSPACE_pow_succ)"
    checked: original
    note: "출처는 흉내의 배치를 적은 부호가 정해진 비트 수 안에 드는지를 보고, 이 항목은 기계가 쓴 칸을 센다. 출처는 지수 k 마다 DSPACE(n^k) 와 DSPACE(n^(k+1)) 이 다르다는 것까지 증명하고, 이 항목은 지수 c 마다 DSPACE(n^c) 와 다른 DSPACE(n^e) 가 있다는 것만 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
단어 $w \in \{0, 1\}^*$가 뜻하는 표준 기계 $M_w$는 [[code-of-a-turing-machine|튜링 기계의 부호]]의 것이다. 처음 배치 $I_M$, 멈춘 시각은 [[turing-machine|튜링 기계]], 수, 쓴 칸의 수, 다항식으로 유계는 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 것이다. $\ell(n)$, $\operatorname{DSPACE}$, $\mathsf{L}$, $\mathsf{NL}$, $\mathsf{PSPACE}$는 [[space-complexity-classes|공간 복잡도 모임]], 다항 공간 걸음은 [[iteration-in-bounded-space|정해진 공간 안의 되풀이와 재귀]], 공간 구성 가능은 [[savitch-theorem|새비치의 정리]]의 것이다. $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], $\mathsf{NP}$는 [[class-np|증명서와 NP]], $\mathsf{EXP}$는 [[exponential-time|지수 시간과 NP]], 단어와 언어는 [[formal-language|언어와 언어의 연산]]의 것이다. $S$와 $T$는 수에서 수로 가는 함수이다.

**칸 안에 수용한다.** $w, x \in \{0, 1\}^*$이고 $s$가 수라 하자. $M_w$가 $x$를 **$s$칸 안에 수용한다**는 것은, $M_w$가 $I_{M_w}(x)$에서 수용 상태로 멈추고 멈춘 시각까지 쓴 칸의 수가 $s$ 이하라는 것이다. $M_w$의 테이프는 하나이므로 입력을 읽느라 지나간 칸도 센다.

**공간 대각 언어.** 언어
$$
\begin{aligned}
D^{\mathrm{sp}}_S = \{&w \in \{0, 1\}^* : \\
&M_w\text{가 } w\text{를 } S(|w|)\text{칸} \\
&\text{안에 수용하지 않는다}\}
\end{aligned}
$$
를 $S$의 **공간 대각 언어**라 한다. $M_w$가 $w$를 거부할 때, $w$에서 멈추지 않을 때, 수용하지만 $S(|w|)$칸보다 많이 쓸 때에 $w \in D^{\mathrm{sp}}_S$이다.

다음이 성립한다.

1. (칸이 넉넉하면 벗어난다) 모든 수 $E$, $l_0$에 대하여
   $$
   E(l + T(l) + 1) \le S(l)
   $$
   이고 $l \ge l_0$인 수 $l$이 있다고 하자. 그러면 $D^{\mathrm{sp}}_S \notin \operatorname{DSPACE}(T)$이다.
2. (다항 공간에 든다) $w$에서 값이 $1^{S(|w|)}$인 함수가 $\{0, 1\}^*$ 위에서 다항 공간 걸음으로 얻어지면 $D^{\mathrm{sp}}_S \in \mathsf{PSPACE}$이다. 특히 $S$가 공간 구성 가능하고 다항식으로 유계이면 그렇다.
3. (다항 공간 안의 위계) $c \ge 1$이고 $S(n) = n^{c+1}$이라 하자. 그러면 $D^{\mathrm{sp}}_S \in \mathsf{PSPACE}$이고 $D^{\mathrm{sp}}_S \notin \operatorname{DSPACE}(n^c)$이다. 따라서 $\operatorname{DSPACE}(n^c) \subseteq \mathsf{PSPACE}$이고 $\operatorname{DSPACE}(n^c) \ne \mathsf{PSPACE}$이다. 또 $e > c$인 수 $e$가 있어 $\operatorname{DSPACE}(n^c) \subseteq \operatorname{DSPACE}(n^e)$이고 $\operatorname{DSPACE}(n^c) \ne \operatorname{DSPACE}(n^e)$이다.
4. (로그 공간과 다항 공간) $\mathsf{NL} \subseteq \mathsf{PSPACE}$이고 $\mathsf{NL} \ne \mathsf{PSPACE}$이다. $\mathsf{L} \subseteq \mathsf{PSPACE}$이고 $\mathsf{L} \ne \mathsf{PSPACE}$이다.
5. (사슬에서 갈라지는 곳) 포함 관계
   $$
   \begin{aligned}
   \mathsf{L} &\subseteq \mathsf{NL} \subseteq \mathsf{P} \subseteq \mathsf{NP} \\
   &\subseteq \mathsf{PSPACE} \subseteq \mathsf{EXP}
   \end{aligned}
   $$
   가 성립하고, $\mathsf{NL} \ne \mathsf{PSPACE}$이며 $\mathsf{P} \ne \mathsf{EXP}$이다. 그러므로 다음이 성립한다.
   - (i) $\mathsf{NL} \ne \mathsf{P}$, $\mathsf{P} \ne \mathsf{NP}$, $\mathsf{NP} \ne \mathsf{PSPACE}$ 가운데 적어도 하나가 성립한다.
   - (ii) $\mathsf{P} \ne \mathsf{NP}$, $\mathsf{NP} \ne \mathsf{PSPACE}$, $\mathsf{PSPACE} \ne \mathsf{EXP}$ 가운데 적어도 하나가 성립한다.

   사슬에서 이웃한 두 모임이 다른지는 다섯 곳 모두 알려지지 않았다.
:::

:::english
The standard machine $M_w$ denoted by a word $w \in \{0, 1\}^*$ is as in "codes of Turing machines". The initial configuration $I_M$ and the halting time are as in "Turing machine"; numbers, the number of cells used and polynomially bounded functions are as in "time and space of a Turing machine". $\ell(n)$, $\operatorname{DSPACE}$, $\mathsf{L}$, $\mathsf{NL}$ and $\mathsf{PSPACE}$ are as in "space complexity classes", polynomial-space steps as in "iteration and recursion in bounded space", and space-constructible functions as in "Savitch's theorem". $\mathsf{P}$ is as in "polynomial-time function", $\mathsf{NP}$ as in "certificates and the class NP", $\mathsf{EXP}$ as in "exponential time and NP", words and languages as in "languages and operations on languages". $S$ and $T$ are functions from numbers to numbers.

**Accepting within a number of cells.** Let $w, x \in \{0, 1\}^*$ and let $s$ be a number. $M_w$ **accepts $x$ within $s$ cells** if $M_w$ halts from $I_{M_w}(x)$ in the accepting state and the number of cells used up to the halting time is at most $s$. Since $M_w$ has a single tape, the cells visited in reading the input are counted too.

**Space diagonal languages.** The language
$$
\begin{aligned}
D^{\mathrm{sp}}_S = \{&w \in \{0, 1\}^* : \\
&M_w \text{ does not accept } w \\
&\text{within } S(|w|) \text{ cells}\}
\end{aligned}
$$
is called the **space diagonal language** of $S$. We have $w \in D^{\mathrm{sp}}_S$ when $M_w$ rejects $w$, when it does not halt on $w$, and when it accepts $w$ but uses more than $S(|w|)$ cells.

The following hold.

1. (Enough cells to escape) Suppose that for all numbers $E$, $l_0$ there is a number $l \ge l_0$ with
   $$
   E(l + T(l) + 1) \le S(l) .
   $$
   Then $D^{\mathrm{sp}}_S \notin \operatorname{DSPACE}(T)$.
2. (Membership in polynomial space) If the function with value $1^{S(|w|)}$ at $w$ is obtained on $\{0, 1\}^*$ by a polynomial-space step, then $D^{\mathrm{sp}}_S \in \mathsf{PSPACE}$. In particular this holds if $S$ is space-constructible and polynomially bounded.
3. (A hierarchy inside polynomial space) Let $c \ge 1$ and $S(n) = n^{c+1}$. Then $D^{\mathrm{sp}}_S \in \mathsf{PSPACE}$ and $D^{\mathrm{sp}}_S \notin \operatorname{DSPACE}(n^c)$. Hence $\operatorname{DSPACE}(n^c) \subseteq \mathsf{PSPACE}$ and $\operatorname{DSPACE}(n^c) \ne \mathsf{PSPACE}$. Moreover, there is a number $e > c$ with $\operatorname{DSPACE}(n^c) \subseteq \operatorname{DSPACE}(n^e)$ and $\operatorname{DSPACE}(n^c) \ne \operatorname{DSPACE}(n^e)$.
4. (Logarithmic and polynomial space) $\mathsf{NL} \subseteq \mathsf{PSPACE}$ and $\mathsf{NL} \ne \mathsf{PSPACE}$. $\mathsf{L} \subseteq \mathsf{PSPACE}$ and $\mathsf{L} \ne \mathsf{PSPACE}$.
5. (Where the chain splits) The inclusions
   $$
   \begin{aligned}
   \mathsf{L} &\subseteq \mathsf{NL} \subseteq \mathsf{P} \subseteq \mathsf{NP} \\
   &\subseteq \mathsf{PSPACE} \subseteq \mathsf{EXP}
   \end{aligned}
   $$
   hold, and $\mathsf{NL} \ne \mathsf{PSPACE}$ and $\mathsf{P} \ne \mathsf{EXP}$. Hence the following hold.
   - (i) At least one of $\mathsf{NL} \ne \mathsf{P}$, $\mathsf{P} \ne \mathsf{NP}$, $\mathsf{NP} \ne \mathsf{PSPACE}$ holds.
   - (ii) At least one of $\mathsf{P} \ne \mathsf{NP}$, $\mathsf{NP} \ne \mathsf{PSPACE}$, $\mathsf{PSPACE} \ne \mathsf{EXP}$ holds.

   For each of the five pairs of neighbours in the chain it is not known whether the two classes differ.
:::

## 직관

[[time-hierarchy-theorem|시간 위계 정리]]에서는 기계에게 자기 부호를 읽히고 정해진 걸음까지 지켜본 뒤 답을 뒤집었습니다. 여기서는 걸음 대신 칸을 정해 줍니다. 종이 한 장을 주고 그 안에서만 계산하게 하는 것과 같습니다. 종이 한 장이 $S(|w|)$칸이고, 지우고 다시 쓰는 것은 마음대로입니다.

걸음을 셀 때에는 없던 일이 하나 생깁니다. 시계는 언젠가 멎지만, 종이는 다 쓰지 않은 채로 계산이 영원히 이어질 수 있습니다. 지켜보는 쪽은 기계가 아직 계산하는 중인지, 끝나지 않을 계산에 빠졌는지 가려야 합니다. 종이 한 장에 적을 수 있는 내용은 유한 가지이므로, 그 가짓수보다 오래 계산했다면 똑같은 배치가 두 번 나온 것입니다. 정해진 규칙대로 움직이는 기계는 그 뒤로 같은 일을 되풀이합니다. 그래서 가짓수보다 큰 수까지 세는 계수기를 옆에 두고, 계수기가 끝까지 가면 "수용하지 않는다"고 판단합니다. 계수기는 이진법으로 적으므로 아주 큰 수까지 세면서도 자리를 조금만 차지합니다.

(1)의 부등식을 시간 위계 정리의 것과 견주어 보세요. 시간에서는 왼쪽에 제곱이 있었습니다. 테이프 여러 개를 하나로 옮기면 걸음 수가 제곱으로 늘 수 있기 때문입니다. 칸은 그렇게 늘지 않습니다. 나란한 테이프들을 테이프 하나의 칸마다 겹쳐 적으면 되기 때문입니다. 그래서 여기에는 제곱이 없습니다. $l$이 더해져 있는 것은 테이프가 하나인 기계에서는 입력이 놓인 칸도 세기 때문입니다.

## 증명

:::idea
$D^{\mathrm{sp}}_S$를 $T$만큼의 공간에서 결정하는 기계가 있으면 테이프가 하나인 표준 기계로 바꾸고, 부호를 길게 늘인 $w$를 넣어 어긋남을 얻는다. $D^{\mathrm{sp}}_S$가 $\mathsf{PSPACE}$에 속한다는 것은, $M_w$의 배치의 부호를 한 걸음씩 고치면서 옆의 계수기를 하나씩 올리는 되풀이로 보인다.
:::

:::hint
테이프가 하나인 기계가 $s$칸 안에서 움직이는 동안 나올 수 있는 배치는 몇 개 이하인가? 같은 배치가 두 번 나오면 그 뒤에는 어떤 일이 일어나는가?
:::

:::hint
되풀이는 세 가지 까닭으로 끝날 수 있다. $M_w$가 멈추었을 때, 머리가 $S(|w|)$칸을 벗어났을 때, 계수기가 끝까지 갔을 때이다. 경우마다 $w$가 $D^{\mathrm{sp}}_S$에 속하는지 정하라.
:::

:::hint
배치의 개수를 $2^{C S(n)}$ 꼴로 어림하면 $C$가 $M_w$의 글자 수에 달려 있다. 글자 수가 $|w| + 5$ 이하라는 것을 쓰면 모든 $w$에 통하는 계수기를 정할 수 있다.
:::

:::proof
[[turing-machine|튜링 기계]]의 번호는 "TM", [[code-of-a-turing-machine|튜링 기계의 부호]]의 번호는 "MD", [[clocked-universal-function|시계가 달린 보편 함수]]의 번호는 "CU", [[space-complexity-classes|공간 복잡도 모임]]의 번호는 "SC", [[iteration-in-bounded-space|정해진 공간 안의 되풀이와 재귀]]의 번호는 "IT", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF"를 붙여 인용한다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다루고, 지수법칙은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)이다.

**(1)** $D^{\mathrm{sp}}_S \in \operatorname{DSPACE}(T)$라 하자. SC (3)의 (iii)에 의해 수 $C$와, $\{0, 1\}$ 위의 언어 $D^{\mathrm{sp}}_S$를 $C \cdot T(n) + C$칸 안에 결정하는 기계 $M$이 있다. $M$의 테이프는 $2$개 이상이고 $M$은 입력을 고치지 않는다.

*테이프 하나로.* [[single-tape-simulation|테이프 하나로 흉내 내기]]의 (1)과 (4)에 의해, 테이프가 $1$개이고 모든 $x \in \{0, 1\}^*$에서 $M$과 같은 상태로 멈추며 멈출 때까지 쓴 칸이 $|x| + C \cdot T(|x|) + C + 3$ 이하인 기계 $M_1 = (1, \Gamma, Q, q_0, \{q_+, q_-\}, \delta)$가 있다. $0$과 $1$은 $M_1$의 자료 글자이고 $q_0$은 멈춤 상태가 아니다. 따라서 $Q$의 원소는 $3$개 이상이다.

*표준 기계로.* 쓰는 칸이 늘지 않게 상태와 글자의 이름만 바꾼다. $Q$의 원소가 $u$개일 때 $q_0$, $q_+$, $q_-$를 차례로 $1$, $2$, $3$으로 보내는 전단사 $\varphi : Q \to \{1, \dots, u\}$를 잡는다. ${\blacktriangleright}$, $\square$, $0$, $1$은 그대로 두고 $\Gamma$의 나머지 글자를 $2$ 이상인 서로 다른 정수로 보내는 단사 $\psi : \Gamma \to \mathbb{Z}$와, $\psi$의 값이 모두 $v - 3$ 이하인 $v \ge 5$를 잡는다. TM (4)의 $M_1^{\varphi, \psi}$의 글자의 집합은 $\Gamma' = \{-2, \dots, v - 3\}$에 포함된다. 그 전이함수를 $\Gamma'$으로 늘린다. 멈춤 상태가 아닌 $q$와 새 글자 $a$에서는 $(q, a)$의 값을 $(q, a, 0)$으로, 멈춤 상태에서는 튜링 기계의 전이함수의 조건 (다)에 따라 정한다. 새 글자는 ${\blacktriangleright}$가 아니므로 조건 (가), (나)도 성립한다. 이렇게 얻은 표준 기계를 $M'$이라 하자. $M'$은 두 항등함수로 $M_1^{\varphi, \psi}$를 품는다. $x \in \{0, 1\}^*$이면 $\psi \circ x = x$이므로, TM (4)와 TM (5)의 (i), (ii)에 의해 $I_{M'}(x)$에서 시작한 $M'$의 계산과 $I_{M_1}(x)$에서 시작한 $M_1$의 계산은 멈출 때까지 머리의 자리가 같고, 같은 시각에 대응하는 상태로 멈춘다. 그러므로 모든 $x \in \{0, 1\}^*$에서 $M'$은 $x \in D^{\mathrm{sp}}_S$이면 $x$를 수용하고 아니면 거부하며, $E = C + 3$으로 두면 쓴 칸은
$$
\begin{aligned}
&|x| + C \cdot T(|x|) + C + 3 \\
&\quad \le E(|x| + T(|x|) + 1)
\end{aligned}
$$
이하이다.

*자기 부호를 넣기.* 가정에 의해 $l \ge |\operatorname{desc}(M')|$이고 $E(l + T(l) + 1) \le S(l)$인 $l$이 있다. MD (4)에 의해 $|w| = l$이고 $M_w = M'$인 $w \in \{0, 1\}^*$가 있다. $M_w$가 $w$에서 쓴 칸은 $S(|w|)$ 이하이다. $w \in D^{\mathrm{sp}}_S$이면 $M_w$는 $w$를 수용하고, 쓴 칸이 $S(|w|)$ 이하이므로 $w \notin D^{\mathrm{sp}}_S$이다. $w \notin D^{\mathrm{sp}}_S$이면 $M_w$는 $w$를 거부하므로 $w \in D^{\mathrm{sp}}_S$이다. 어느 쪽이든 모순이다.

**(2)** 가정을 만족하는 $S$를 잡는다. IT (1)의 (i)에 의해 값 $1^{S(|w|)}$의 길이는 $|w|$의 다항 상한 이하이고, 모든 수는 $\{0, 1\}$ 위의 어떤 단어의 길이이므로 $S$는 다항식으로 유계이다. 수 $n$에 대하여
$$
\begin{aligned}
g(n) &= (n + 8)(n + S(n) + 2), \\
r(n) &= 2 g(n) + 1
\end{aligned}
$$
로 둔다. 둘 다 다항식으로 유계이다([[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 (2)). 아래에서 $w \in \{0, 1\}^*$, $n = |w|$이고 $S$, $g$, $r$는 $n$에서의 값을 줄여 쓴 것이다. $c_j = M_w^j(I_{M_w}(w))$라 하고 $c_j$의 머리의 자리를 $\pi_j$로 쓴다. $\pi_0 = 0$이다. $M_w$가 $w$를 $S$칸 안에 수용한다는 것은, $c_h$의 상태가 $2$인 $h$가 있고 $c_h$까지의 모든 배치에서 머리의 자리가 $S$보다 작다는 것이다. 멈춘 뒤에는 머리가 움직이지 않으므로 $h$를 멈춘 시각으로 잡지 않아도 뜻이 같다.

*부호의 길이.* $K$가 $n$ 이상 $n + S$ 이하이고 $\operatorname{conf}_K(c_j)$([[clocked-universal-function|시계가 달린 보편 함수]])가 정해진다고 하자. $M_w$의 상태와 글자는 MD (3)의 (ii)에 의해 각각 $n + 5$개 이하이고 $\pi_j \le K$이므로, 정의에서 길이를 세면
$$
\begin{aligned}
&|\operatorname{conf}_K(c_j)| \\
&\quad \le (n + 6) + (K + 2) \\
&\qquad + (K + 1)(n + 6) + 1 \\
&\quad \le (n + 8)(K + 2) \le g
\end{aligned}
$$
이다. 가운데 부등식은 양쪽의 차가 $K + 1 \ge 0$인 것이다. 상수 $6$과 $8$은 $w$에 달려 있지 않다.

*되풀이.* IT를 입력 알파벳 $\{0, 1\}$, $B = \{0, 1, \#, \mathtt{,}, \mathtt{;}\}$, $m = 3$으로 쓴다. 입력은 $w$이고, 고치는 단어는 배치의 부호를 두는 $e \in \{1, \mathtt{,}, \mathtt{;}\}^*$, 계수기 $y \in \{0, 1\}^*$, 칸 수를 적어 둔 $z \in \{1\}^*$이다. 이런 $(w, (e, y, z))$ 전체를 $D$라 한다. $e$에서 $\mathtt{;}$으로 끝맺은 목록의 첫째 항과 둘째 항을 $e^{(1)}$, $e^{(2)}$로 쓴다. $e = \operatorname{conf}_K(c)$이면 $e^{(1)}$의 길이는 $c$의 상태이고 $e^{(2)}$의 길이는 머리의 자리에 $1$을 더한 것이다. 다음 가운데 하나라도 성립하는 $D$의 원소 전체를 $R$이라 한다.
- (a) $e^{(1)}$이 $11$이거나 $111$이다.
- (b) $|e^{(2)}| > |z|$이다.
- (c) $y \in \{1\}^*$이다.

$D - R$에서 $(e, y, z)$를 $(\operatorname{step}(w, e), \operatorname{tick}(y), z)$로 바꾼다. $\operatorname{step}$은 CU (2)의 것이고 $\operatorname{tick}$은 $a_0 = 0$, $a_1 = 1$로 정한 IT (7)의 것이다. [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 (1)의 (iii), BF (4)의 (i), BF (6), CL (4)에 의해 $R$은 $\mathsf{P}$에 속하고, $\operatorname{step} \in \mathsf{FP}$이다. 이들을 CL (6)으로 $B$ 위의 단어로 늘려 IT (3)의 (iv)를 쓰면 다항 공간 걸음이다. $\operatorname{tick}(y)$는 IT (7)의 (ii)에 의해 그렇다. IT (4)의 (i)과 IT (1)의 (v)에 의해 $R$의 판정과 위의 바꾸기는 다항 공간 걸음이다.

*시작.* $e_0 = \operatorname{conf}_n(I_{M_w}(w))$, $y_0 = 0^r$, $z = 1^S$에서 시작한다. $w \in \{0, 1\}^*$는 $M_w$가 읽을 수 있으므로 $e_0$은 CU (1)과 CL (2)에 의해 $w$의 $\mathsf{FP}$ 함수이다. $z$는 가정에 의해 $w$에서 다항 공간 걸음으로 얻어진다. $w$와 $1^S$에서 $0^r$을 값으로 하는 함수는 BF (1)의 (iii)과 (2)의 (i), (ii), [[polynomial-time-function|다항 시간 함수]]의 (6), CL (1)에 의해 $\mathsf{FP}$의 원소이다. IT (3)의 (iv), IT (1)의 (v), IT (4)의 (i)에 의해 셋 모두 $w$에서 다항 공간 걸음으로 얻어진다.

$j$번 바꾼 뒤의 세 단어를 $(e_j, y_j, z)$라 하자. IT (7)의 (i)에 의해 $y_0, \dots, y_{2^r - 1}$은 길이가 $r$인 서로 다른 단어이고 $y_{2^r - 1} = 1^r$이다. 따라서 되풀이는 어떤 $p \le 2^r - 1$번 만에 끝난다. $p$는 $(w, (e_p, y_p, z)) \in R$인 가장 작은 수이다.

*도중의 길이.* $0 \le j \le p$이면 $n \le K_j \le n + S$인 $K_j$가 있어 $e_j = \operatorname{conf}_{K_j}(c_j)$임을 $j$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $K_0 = n$이다. $j < p$에서 성립하면 (b)가 성립하지 않으므로 $\pi_j + 1 \le S$이고, TM (3)의 (i)에 의해 $\pi_{j+1} \le S$이다. CU (2)에 의해 $K_{j+1}$은 $K_j$와 $\pi_{j+1}$ 가운데 크거나 같은 쪽이고, 이것은 $n + S$ 이하이다. 그러므로 $|e_j| \le g$이고, 세 단어의 길이의 합은 늘 $g + r + S$ 이하이다. 이것은 $n$의 다항 상한 이하이므로, 시작하는 $(w, (e_0, y_0, z))$ 전체 위에서 되풀이의 결과는 IT (5)의 (ii)에 의해 다항 공간 걸음으로 실행된다.

*끝났을 때.* 다음을 보인다.

> (∗) $M_w$가 $w$를 $S$칸 안에 수용하는 것은 정확히 $e_p^{(1)} = 11$이고 $|e_p^{(2)}| \le |z|$일 때이다.

$j < p$이면 $c_j$는 멈춤 배치가 아니고 $\pi_j < S$이다. 경우를 나눈다.
- $\pi_p \ge S$일 때. 머리가 이미 $S$칸을 벗어났고 그 전에 멈추지 않았으므로 $M_w$는 $w$를 $S$칸 안에 수용하지 않는다. $|e_p^{(2)}| = \pi_p + 1 > |z|$이므로 (∗)의 오른쪽도 거짓이다.
- $\pi_p < S$이고 $c_p$의 상태가 $2$일 때. $c_p$까지 머리의 자리가 모두 $S$보다 작으므로 $M_w$는 $w$를 $S$칸 안에 수용한다. (∗)의 오른쪽도 참이다.
- $\pi_p < S$이고 $c_p$의 상태가 $3$일 때. $M_w$는 $w$를 거부하고, $e_p^{(1)} = 111$이다. 양쪽 모두 거짓이다.
- $\pi_p < S$이고 $c_p$가 멈춤 배치가 아닐 때. (a)와 (b)가 성립하지 않으므로 (c)가 성립하고, $p = 2^r - 1$이다. (∗)의 오른쪽은 거짓이다. $M_w$가 $w$에서 멈추지 않음을 보이면 된다. $K = n + S$로 두고 $0 \le j \le p$인 $j$마다 $\operatorname{conf}_K(c_j)$를 생각한다. $K \ge K_j$이므로 칸 $K$ 다음은 모두 빈칸이고 이 부호는 정해진다. 길이가 $g$ 이하이므로 뒤에 $\#$을 붙여 길이를 $g$로 맞춘다. 부호에는 $\#$이 나오지 않으므로 이렇게 얻은 단어는 $c_j$를 정한다. 이 단어들은 원소가 $4$개인 $\{1, \mathtt{,}, \mathtt{;}, \#\}$ 위의 길이 $g$인 단어이고, 그런 단어는 IT (7)의 (i)에 의해 $4^g = 2^{2g}$개이다. $j$는 $p + 1 = 2^r = 2 \cdot 2^{2g}$개이므로 [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 $c_i = c_j$이고 $0 \le i < j \le p$인 $i$, $j$가 있다. $M_w$가 시각 $h$에 멈춘다고 하자. $c_0, \dots, c_p$는 멈춤 배치가 아니므로 $h > p \ge j$이다. TM (1)에 의해
  $$
  \begin{aligned}
  c_{h - (j - i)} &= M_w^{h - j}(c_i) \\
  &= M_w^{h - j}(c_j) = c_h
  \end{aligned}
  $$
  이다. 그런데 $h - (j - i) < h$이므로 $h$가 멈춘 시각이라는 것에 어긋난다.

*판정.* (∗)의 오른쪽 조건은 $R$에서처럼 $\mathsf{P}$에 속하므로 다항 공간 걸음으로 판정된다. 단어 셋 $(\varepsilon, \varepsilon, \varepsilon)$에서 시작해 $(e_0, y_0, z)$를 만들고, 되풀이를 하고, 마지막에 첫 단어를 (∗)의 오른쪽이 참이면 $0$, 거짓이면 $1$로, 나머지 두 단어를 $\varepsilon$으로 바꾼다. IT (1)의 (iii), (v), (vi)과 IT (4)의 (i)에 의해 이 전체는 다항 공간 걸음으로 실행된다. 이 일을 하는 프로그램은 $w$의 테이프 말고는 모두 빈 더미 배치에서 시작해, $w \in D^{\mathrm{sp}}_S$의 특성함수의 값이 첫 단어의 테이프에 있고 나머지 테이프는 다시 빈 더미 배치로 끝난다. 정의에 의해 이것은 $D^{\mathrm{sp}}_S$가 $\{0, 1\}^*$ 위에서 다항 공간 걸음으로 판정된다는 것이다. IT (4)의 (iii)에 의해 $D^{\mathrm{sp}}_S \in \mathsf{PSPACE}$이다.

*공간 구성 가능한 $S$.* 정의에 의해 $1^{S(|w|)}$은 $\{0, 1\}^*$ 위에서 $S$-공간 걸음으로 얻어지고, $S$가 다항식으로 유계이면 IT (4)의 (ii)에 의해 이것은 다항 공간 걸음이다.

**(3)** [[savitch-theorem|새비치의 정리]]의 (1)의 (ii)에 의해 $n^{c+1}$은 공간 구성 가능하고, 다항식으로 유계이므로 (2)에 의해 $D^{\mathrm{sp}}_S \in \mathsf{PSPACE}$이다.

$T(n) = n^c$으로 (1)의 가정을 확인한다. $E$, $l_0$이 수라 하고 $l = 3E + l_0 + 1$로 둔다. $l \ge l_0$이고, $1 \le l \le l^c$이므로
$$
\begin{aligned}
E(l + l^c + 1) &\le 3E \cdot l^c \\
&\le l \cdot l^c = S(l)
\end{aligned}
$$
이다. (1)에 의해 $D^{\mathrm{sp}}_S \notin \operatorname{DSPACE}(n^c)$이다.

$\operatorname{DSPACE}(n^c) \subseteq \mathsf{PSPACE}$는 $\mathsf{PSPACE}$의 정의이고, $D^{\mathrm{sp}}_S$가 있으므로 둘은 같지 않다. 다시 정의에 의해 $D^{\mathrm{sp}}_S \in \operatorname{DSPACE}(n^d)$인 $d \ge 1$이 있다. $e$를 $c$와 $d$ 가운데 크거나 같은 쪽이라 하자. $c, d, e \ge 1$이므로 모든 수 $n$에서 $n^c \le n^e$이고 $n^d \le n^e$이다($n = 0$이면 모두 $0$이다). SC (3)의 (i)에 의해 $\operatorname{DSPACE}(n^c)$과 $\operatorname{DSPACE}(n^d)$은 $\operatorname{DSPACE}(n^e)$의 부분집합이다. $D^{\mathrm{sp}}_S$는 $\operatorname{DSPACE}(n^e)$에 속하고 $\operatorname{DSPACE}(n^c)$에 속하지 않으므로 두 모임이 다르고, $e \ne c$, 곧 $e > c$이다.

**(4)** 새비치의 정리의 (4)에 의해 $\mathsf{NL} \subseteq \operatorname{DSPACE}(n)$이다. $c = 1$인 (3)에 의해 $\operatorname{DSPACE}(n) \subseteq \mathsf{PSPACE}$이고, $\mathsf{PSPACE}$에는 $\operatorname{DSPACE}(n)$에 속하지 않는 언어가 있다. 이 언어는 $\mathsf{NL}$에도 속하지 않는다. SC (6)에 의해 $\mathsf{L} \subseteq \mathsf{NL}$이므로 $\mathsf{L}$에도 속하지 않는다.

**(5)** $\mathsf{L} \subseteq \mathsf{NL} \subseteq \mathsf{P}$는 [[reachability-is-nl-complete|도달 문제의 NL 완전성]]의 (5), $\mathsf{P} \subseteq \mathsf{NP}$는 [[class-np|증명서와 NP]]의 (4), $\mathsf{NP} \subseteq \mathsf{PSPACE}$는 IT (8)의 (iii), $\mathsf{PSPACE} \subseteq \mathsf{EXP}$는 SC (6)이다. $\mathsf{NL} \ne \mathsf{PSPACE}$는 (4), $\mathsf{P} \ne \mathsf{EXP}$는 [[time-hierarchy-theorem|시간 위계 정리]]의 (3)이다. (i)의 셋이 모두 거짓이면 $\mathsf{NL} = \mathsf{P} = \mathsf{NP} = \mathsf{PSPACE}$가 되어 (4)에 어긋난다. (ii)의 셋이 모두 거짓이면 $\mathsf{P} = \mathsf{NP} = \mathsf{PSPACE} = \mathsf{EXP}$가 되어 $\mathsf{P} \ne \mathsf{EXP}$에 어긋난다.
:::

## 예시와 반례

:::example[되풀이가 끝나는 세 까닭]
$S(n) = n^2$이라 하고, 글자가 $-2, \dots, 2$이고 상태가 $1, 2, 3$이며 읽은 글자를 그대로 다시 쓰는 표준 기계 셋을 생각합니다.
- $M$은 빈칸이 아니면 오른쪽으로 가고, 빈칸을 읽으면 그 자리에서 수용합니다. $w = \operatorname{desc}(M)$은 길이가 $194$입니다. $M$은 칸 $0$부터 칸 $195$까지 $196$칸을 쓰고 수용합니다. $196 \le 194^2$이므로 $w \notin D^{\mathrm{sp}}_S$입니다. (2)의 되풀이는 (a)로 끝납니다.
- $M'$은 무엇을 읽든 상태 $1$로 오른쪽으로 갑니다. $w' = \operatorname{desc}(M')$도 길이가 $194$입니다. 머리가 칸 $194^2$에 이르면 (b)로 끝나고, $w' \in D^{\mathrm{sp}}_S$입니다.
- $M''$은 무엇을 읽든 상태 $1$로 제자리에 머뭅니다. $w'' = \operatorname{desc}(M'')$은 길이가 $184$입니다. $M''$은 칸을 하나만 쓰면서 멈추지 않습니다. (a)와 (b)는 끝내 성립하지 않고, 계수기가 (c)로 끝냅니다. $w'' \in D^{\mathrm{sp}}_S$입니다.
:::

:::example[계수기의 자리수]
위의 $w''$에서 $n = 184$이고 $S = 184^2 = 33856$입니다. 증명의 수를 계산하면
$$
\begin{aligned}
g &= 192 \cdot 34042 = 6536064, \\
r &= 2g + 1 = 13072129
\end{aligned}
$$
입니다. 계수기는 $2^{13072129} - 1$번이나 올라간 뒤에야 끝까지 가지만, 차지하는 자리는 $13072129$개뿐입니다. 걸음 수로 재면 엄청나게 오래 걸리는 계산이 칸 수로 재면 다항식 안에 드는 것입니다. $M''$은 첫 걸음 뒤에 이미 처음과 같은 배치가 되므로 이 기계 하나를 위해서는 이렇게 오래 셀 까닭이 없습니다. 계수기는 어떤 $w$에서도 모자라지 않게 넉넉히 잡은 것입니다.
:::

:::counterexample[계수기를 떼면]
(2)의 되풀이에서 조건 (c)를 지우고 (a)와 (b)만 두면, 바로 앞의 $w''$에서 되풀이가 끝나지 않습니다. 공간 안에 결정한다는 정의는 모든 입력에서 멈출 것을 요구하므로, 이렇게 고친 절차는 $D^{\mathrm{sp}}_S$를 결정하지 않습니다. 칸의 수만 막아서는 계산이 끝나지 않습니다.
:::

:::counterexample[칸을 두 배로 늘렸을 때]
공간을 늘리기만 하면 언제나 새 언어가 생기는 것은 아닙니다. 모든 $n$에서 $n \le 2n$이고 $2n \le 2 \cdot n + 2$이므로 [[space-complexity-classes|공간 복잡도 모임]]의 (3)의 (i)에 의해 $\operatorname{DSPACE}(2n) = \operatorname{DSPACE}(n)$입니다. (1)도 여기에서는 아무것도 말하지 않습니다. $S(l) = 2l$, $T(l) = l$이면 $E = 1$에서 이미 $l + T(l) + 1 = 2l + 1 > S(l)$이기 때문입니다.
:::

## 확인 질문

:::check[(3)의 진술만으로 DSPACE(n) 과 DSPACE(n²) 이 다르다는 것을 알 수 있을까요?]
알 수 없습니다. (3)은 $c = 1$일 때 $\operatorname{DSPACE}(n) \ne \operatorname{DSPACE}(n^e)$인 $e > 1$이 있다고만 말하고, $e$가 얼마인지는 말하지 않습니다. $S(n) = n^2$인 공간 대각 언어가 $\operatorname{DSPACE}(n)$에 속하지 않는 것은 맞지만, 그 언어를 결정하는 데 드는 칸을 (2)는 다항식으로만 어림했습니다. 흉내에 드는 칸을 더 아껴 세는 증명이 따로 있어야 합니다.
:::

:::check[S 를 (3)의 것이라 하고, 어떤 표준 기계 M 이 S 의 공간 대각 언어를 결정한다고 합시다. M 은 자기를 뜻하는 단어 w 에서 어떻게 움직일까요?]
$w$를 수용하고, $S(|w|)$칸보다 많이 씁니다. $M$이 $w$를 거부한다면 $w \notin D^{\mathrm{sp}}_S$이므로, 정의에 의해 $M_w = M$이 $w$를 $S(|w|)$칸 안에 수용해야 합니다. 이것은 거부한다는 것에 어긋납니다. 그러므로 $M$은 $w$를 수용하고 $w \in D^{\mathrm{sp}}_S$입니다. 다시 정의에 의해 수용할 때까지 쓴 칸이 $S(|w|)$보다 많습니다. 이런 단어 $w$는 길이가 $|\operatorname{desc}(M)|$ 이상인 모든 길이에 있습니다.
:::
