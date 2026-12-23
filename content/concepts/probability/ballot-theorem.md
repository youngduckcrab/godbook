---
title: 투표 정리
title_en: Ballot Theorem
aliases: [개표 정리, 베르트랑의 투표 정리, 끝까지 앞설 확률, ballot theorem, Bertrand's ballot problem, weak ballot theorem]
kind: theorem
field: probability
msc: ["60C05", "05A15", "60G50"]
level: undergrad
summary: A표 p 장과 B표 q 장을 아무 차례로나 한 장씩 셀 때, p 가 q 보다 크면 처음부터 끝까지 A가 앞설 확률은 (p − q)/(p + q)이고, p 가 q 이상이면 A가 한 번도 뒤지지 않을 확률은 (p + 1 − q)/(p + 1)이다. p 와 q 가 같을 때 뒤지지 않는 차례의 개수는 카탈란 수이다.
requires: [simple-walk-on-integers, binomial-coefficient, uniform-distribution, hook-length-formula-examples, walk-reflection-principle, real-number-arithmetic]
proof: full
sources:
  - ref: mathlib4-ballot-and-martingales
    loc: "BallotProblem.lean:10–30 (머리글), 40–42 (staysPositive), 71–72 (countedSequence), 178–186 (count_countedSequence), 239–253 (ballot_same, ballot_edge), 311–347 (ballot_problem'), 349–351 (ballot_problem)"
    checked: original
    note: "(2)의 앞부분이 ballot_problem 이고, 차례의 개수가 이항계수라는 것이 count_countedSequence 이다. ballot_same 은 p 와 q 가 같고 1 이상이면 확률이 0 이라는 것, ballot_edge 는 q = 0 이면 1 이라는 것이다. 출처는 끝에서부터 잰 합이 모두 양수라는 조건으로 진술하고, 첫 표로 경우를 나누는 귀납으로 증명한다. 이 항목은 앞에서부터 잰 합으로 진술하고, 차례를 뒤집어 걷기의 반사 원리의 처음 닿는 시각으로 증명한다. 출처는 확률을 [0, ∞] 의 원소로 적는다."
  - ref: pitters-second-arcsine-law-via-ballot
    loc: "Theorem 2 와 그 아래 문단 (p.2)"
    checked: original
    note: "Theorem 2 가 (2)의 앞부분이고 출처는 Bertrand 의 것이라고 적는다. 그 아래 문단이 (3)의 확률을 'weak version of the ballot theorem' 이라 부르며 적는다. 둘 다 증명 없이 적은 것이다."
  - ref: keller-trotter-applied-combinatorics
    loc: "The Ubiquitous Nature of Binomial Coefficients, 대각선을 넘지 않는 격자경로의 예, source/s_strings_bin-coeff.ptx:111–173"
    checked: original
    note: "(4)의 개수를 세는 예이다. 출처는 대각선을 넘지 않는 격자경로를 두 글자의 열로 적고, 처음 대각선을 넘은 곳 뒤의 글자를 바꾸는 전단사로 나쁜 열을 세어 뺀다. 두 글자를 1 과 −1 로 읽으면 (4)의 열이다. 이 항목은 맨 앞에 1 을 붙여 (2)로 옮긴다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.2절 연습문제 7 (p.16); 3.5 Catalan Numbers (p.66–68), Exercises 3.5 의 1, 3 (p.69)"
    checked: original
    note: "연습문제 7 은 앞에서부터 읽을 때 왼쪽 괄호가 오른쪽 괄호보다 적은 때가 없는 길이 2n 인 괄호열의 개수를 두 이항계수의 차로 구하게 한다. 왼쪽 괄호를 1, 오른쪽 괄호를 −1 로 읽으면 (4)의 열이고, 3.5절의 연습문제 1 이 그 차를 (4)의 꼴로 바꾼다. 연습문제 3 의 힌트는 첫 괄호와 그 짝을 떼어 나누는 것이고, 마지막 확인 질문이 처음과 끝을 떼는 것과 닮았다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathsf{W}_n$, 위치 $s_t(\omega)$, 확률 $P_n$, 경로의 개수 $N(n, k)$는 [[simple-walk-on-integers|정수 위의 단순 걷기]]의 것이다. 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이고, 균등 확률공간은 [[uniform-distribution|균등 분포]]의 것이다. 게임이론 강의의 투표 규칙과는 관계가 없는 정리이다.

**개표의 차례.** $p$, $q$를 $0$ 이상인 정수라 하고 $n = p + q$로 두자. $\omega \in \mathsf{W}_n$ 가운데 값 $1$을 정확히 $p$번 갖는 것 전체의 집합을 $\mathsf{B}_{p,q}$로 쓴다. $1$을 A표, $-1$을 B표로 읽으면 $\mathsf{B}_{p,q}$의 원소는 A표 $p$장과 B표 $q$장을 한 장씩 세는 차례이고, $s_t(\omega)$는 $t$장을 센 뒤 A표의 수에서 B표의 수를 뺀 것이다. $1 \le t \le n$인 모든 정수 $t$에서 $s_t(\omega) > 0$일 때 $\omega$에서 A가 **끝까지 앞선다**고 하고, $0 \le t \le n$인 모든 정수 $t$에서 $s_t(\omega) \ge 0$일 때 A가 **뒤지지 않는다**고 한다. 확률은 $\mathsf{B}_{p,q}$ 위의 균등 확률공간의 것이다.

다음이 성립한다.

1. (정한 위치에서 끝나는 경로) $\mathsf{B}_{p,q} = \{\omega \in \mathsf{W}_n : s_n(\omega) = p - q\}$이고, 이 집합은 원소를 $C(p + q, p)$개 갖는다. $n$, $k$가 자연수이면 $s_n(\omega) = k$이고 $1 \le t \le n$인 모든 정수 $t$에서 $s_t(\omega) > 0$인 $\omega \in \mathsf{W}_n$의 개수는 $\dfrac{k}{n}\,N(n, k)$이다.
2. (끝까지 앞설 확률) $p > q$이면 A가 끝까지 앞설 확률은
   $$
   \frac{p - q}{p + q}
   $$
   이다. $p = q \ge 1$이면 이 확률은 $0$이다.
3. (뒤지지 않을 확률) $p \ge q$이면 A가 뒤지지 않을 확률은
   $$
   \frac{p + 1 - q}{p + 1}
   $$
   이다.
4. (표의 수가 같을 때) $m$이 $0$ 이상인 정수이면 $\mathsf{B}_{m,m}$의 원소 가운데 A가 뒤지지 않는 것은
   $$
   \frac{1}{m + 1}\,C(2m, m)
   $$
   개이다. 이 수는 [[hook-length-formula-examples|두 행 분할, 훅 모양 분할과 카탈란 수]]의 (3)의 $m$번째 카탈란 수이다.
:::

:::english
The set $\mathsf{W}_n$, the positions $s_t(\omega)$, the probability $P_n$ and the numbers of paths $N(n, k)$ are as in the entry on the simple walk on the integers. The binomial coefficient $C(n, k)$ and uniform probability spaces are as in their entries. This theorem is unrelated to the voting rules of the course on game theory.

**Orders of counting.** Let $p$ and $q$ be nonnegative integers and put $n = p + q$. The set of all $\omega \in \mathsf{W}_n$ that take the value $1$ exactly $p$ times is written $\mathsf{B}_{p,q}$. Reading $1$ as a vote for A and $-1$ as a vote for B, an element of $\mathsf{B}_{p,q}$ is an order of counting $p$ votes for A and $q$ votes for B one at a time, and $s_t(\omega)$ is the number of votes for A minus the number of votes for B after $t$ votes. We say that A is **ahead throughout** in $\omega$ when $s_t(\omega) > 0$ for every integer $t$ with $1 \le t \le n$, and that A is **never behind** when $s_t(\omega) \ge 0$ for every integer $t$ with $0 \le t \le n$. Probabilities are those of the uniform probability space on $\mathsf{B}_{p,q}$.

The following hold.

1. (Paths ending at a given position) We have $\mathsf{B}_{p,q} = \{\omega \in \mathsf{W}_n : s_n(\omega) = p - q\}$, and this set has $C(p + q, p)$ elements. If $n$ and $k$ are natural numbers, the number of $\omega \in \mathsf{W}_n$ with $s_n(\omega) = k$ and $s_t(\omega) > 0$ for every integer $t$ with $1 \le t \le n$ is $\dfrac{k}{n}\,N(n, k)$.
2. (Probability of being ahead throughout) If $p > q$, the probability that A is ahead throughout is
   $$
   \frac{p - q}{p + q}.
   $$
   If $p = q \ge 1$, this probability is $0$.
3. (Probability of never being behind) If $p \ge q$, the probability that A is never behind is
   $$
   \frac{p + 1 - q}{p + 1}.
   $$
4. (Equal numbers of votes) If $m$ is a nonnegative integer, the number of elements of $\mathsf{B}_{m,m}$ in which A is never behind is
   $$
   \frac{1}{m + 1}\,C(2m, m).
   $$
   This is the $m$th Catalan number of (3) of the entry on two-row shapes, hook shapes and Catalan numbers.
:::

## 직관

A가 $60$표, B가 $40$표를 얻었다고 합시다. 개표함에서 표를 한 장씩 꺼낼 때 처음부터 끝까지 A가 앞설 확률은 $20/100$입니다. 확률이 득표율의 차와 같습니다. 끝의 차가 $20$표나 되는데도 확률이 $\tfrac15$밖에 되지 않는 것은, 표가 몇 장 되지 않는 처음 무렵에 비기거나 뒤집히기 쉽기 때문입니다. 첫 장이 B표일 확률만 해도 $\tfrac25$입니다.

경로의 말로 옮기면 "$0$에서 떠나 $k = p - q$에서 끝나면서 다시는 $0$에 닿지 않는 경로"를 세는 일입니다. 이 경로를 거꾸로 읽으면 "끝에 가서야 처음으로 $k$에 닿는 경로"가 됩니다. 처음 닿는 시각의 분포는 [[walk-reflection-principle|걷기의 반사 원리]]에서 이미 구했습니다.

비기는 것을 허락하는 (3)은 맨 앞에 A표 한 장을 더 붙이면 (2)로 바뀝니다. 한 표를 미리 갖고 시작하면 "뒤지지 않는다"가 "앞선다"가 됩니다.

(4)에서 $1$을 여는 괄호, $-1$을 닫는 괄호로 읽으면 뒤지지 않는 차례는 바르게 짝지은 괄호의 열입니다. 앞에서부터 어디까지 읽어도 닫는 괄호가 더 많지 않다는 것이 바르게 짝지었다는 뜻입니다.

## 증명

:::idea
경로의 차례를 뒤집어, 끝까지 $0$보다 위에 있다는 조건을 마지막 시각에 처음으로 끝 위치에 닿는다는 조건으로 바꿉니다. 비기는 것을 허락하는 경우는 앞에 $1$을 하나 붙여 옮깁니다.
:::

:::hint
$s_t(\overleftarrow{\omega}) = s_n(\omega) - s_{n-t}(\omega)$가 모든 $t \ge 1$에서 양수라는 것은 $\omega$의 위치에 관한 어떤 조건일까요?
:::

:::hint
A가 뒤지지 않는 $\mathsf{B}_{p,q}$의 열 앞에 $1$을 붙이면 어떤 집합의 어떤 열이 될까요? 거꾸로 A가 끝까지 앞서는 열의 첫 항은 무엇일까요?
:::

:::proof
[[simple-walk-on-integers|정수 위의 단순 걷기]]의 번호를 "걷기의 (1)"처럼 쓴다. 확률은 [[uniform-distribution|균등 분포]]의 (2)에 의해 원소의 개수의 비이다. 분수의 계산은 [[real-number-arithmetic]]의 것이다.

**1의 증명.** $\omega \in \mathsf{W}_n$이 $1$을 $j$번 가지면 $-1$을 $n - j$번 가지므로 $s_n(\omega) = 2j - n$이고, $n = p + q$이므로 이것이 $p - q = 2p - n$과 같은 것은 정확히 $j = p$일 때이다. 걷기의 (2)에 의해 그 개수는 $C(n, (n + p - q)/2) = C(p + q, p)$이다.

$n$, $k$를 자연수라 하고, $s_n(\omega) = k$이며 $1 \le t \le n$에서 $s_t(\omega) > 0$인 $\omega$ 전체의 집합을 $E$라 하자. 걷기의 (5)의 (ii)에 의해 $\overleftarrow{\omega} \in E$인 것은 정확히 $s_n(\omega) = k$이고 $1 \le t \le n$에서 $s_{n-t}(\omega) < s_n(\omega)$일 때, 곧 $s_n(\omega) = k$이고 $0 \le j < n$인 모든 $j$에서 $s_j(\omega) < k$일 때이다. $s_0(\omega) = 0 < k$이므로 걷기의 (1)의 (ii)에 의해, 뒤의 조건은 $0 \le j < n$인 모든 $j$에서 $s_j(\omega) \ne k$라는 것과 같다. 따라서 $|E|$는 처음 $k$에 닿는 시각이 $n$인 $\omega$의 개수이고, [[walk-reflection-principle|걷기의 반사 원리]]의 (4)에 의해 $\tfrac{k}{n} N(n, k)$이다.

**2의 증명.** $p > q$이면 $n = p + q$와 $k = p - q$는 자연수이다. (1)에 의해 A가 끝까지 앞서는 $\omega \in \mathsf{B}_{p,q}$는 $\tfrac{k}{n} N(n, k) = \tfrac{p - q}{p + q}\,|\mathsf{B}_{p,q}|$개이다. $p = q \ge 1$이면 $n \ge 1$이고 $s_n(\omega) = 0$이므로 끝까지 앞서는 $\omega$가 없다.

**3의 증명.** $p \ge q$이고 $n = p + q$라 하자. $\omega \in \mathsf{B}_{p,q}$ 앞에 $1$을 붙인 열을 $\omega' \in \mathsf{B}_{p+1,q}$라 하면 걷기의 (4)의 (i)에 의해 $0 \le t \le n$에서 $s_{t+1}(\omega') = 1 + s_t(\omega)$이다. 따라서 $\omega$에서 A가 뒤지지 않는 것은 정확히 $\omega'$에서 A가 끝까지 앞설 때이다. $\mathsf{B}_{p+1,q}$의 원소에서 A가 끝까지 앞서면 $s_1 > 0$이므로 첫 항이 $1$이고, 그 항을 떼면 $\mathsf{B}_{p,q}$의 원소가 된다. 그러므로 A가 뒤지지 않는 $\omega \in \mathsf{B}_{p,q}$의 개수 $c$는 A가 끝까지 앞서는 $\mathsf{B}_{p+1,q}$의 원소의 개수와 같고, $p + 1 > q$이므로 (2)에 의해
$$
c = \frac{p + 1 - q}{p + 1 + q}\,C(p + q + 1, p + 1)
$$
이다. [[binomial-coefficient|이항계수]]의 흡수 등식 (4)에 의해
$$
\begin{aligned}
&(p + 1)\,C(p + q + 1, p + 1) \\
&\quad = (p + q + 1)\,C(p + q, p)
\end{aligned}
$$
이므로 $c = \tfrac{p + 1 - q}{p + 1}\,C(p + q, p)$이고, $|\mathsf{B}_{p,q}| = C(p + q, p)$로 나누면 된다.

**4의 증명.** (3)의 $c$에 $p = q = m$을 넣는다. [[hook-length-formula-examples|두 행 분할, 훅 모양 분할과 카탈란 수]]의 (3)은 같은 식의 값을 $m$번째 카탈란 수라 한다.
:::

## 예시와 반례

:::example[A표 세 장과 B표 두 장]
차례는 $C(5, 3) = 10$가지입니다. A가 끝까지 앞서는 것은 AAABB와 AABAB 둘이고 (2)의 확률은 $\tfrac15$입니다. A가 뒤지지 않는 것은 AAABB, AABAB, AABBA, ABAAB, ABABA의 다섯이고 (3)의 확률은 $\tfrac{2}{4} = \tfrac12$입니다. AABBA는 네 장을 센 뒤 비기므로 뒤의 것에만 듭니다.
:::

:::example[카탈란 수의 처음 몇 값]
$m = 0, 1, 2, 3, 4, 5$에서 (4)의 수는 $1, 1, 2, 5, 14, 42$입니다. $m = 2$이면 뒤지지 않는 차례는 AABB와 ABAB이고, $\mathsf{B}_{2,2}$의 여섯 차례 가운데 $\tfrac13$입니다. $m = 0$이면 빈 열 하나뿐이고 조건은 $s_0 = 0 \ge 0$이므로 개수는 $1$입니다.
:::

:::counterexample[A표가 한 장, B표가 두 장일 때의 식]
$p \ge q$라는 가정을 빼고 $p = 1$, $q = 2$를 (3)의 식에 넣으면 $\tfrac{0}{2} = 0$이고, 실제로 $s_3 = -1$이므로 확률도 $0$입니다. 그러나 $p = 1$, $q = 3$이면 식의 값은 $-\tfrac12$이어서 확률이 아닙니다. $q > p$이면 A는 끝에서 뒤지므로 확률은 식과 관계없이 $0$입니다.
:::

## 확인 질문

:::check[B표가 하나도 없으면 두 확률은 얼마인가?]
$q = 0$이고 $p \ge 1$이면 (2)의 값은 $\tfrac{p}{p} = 1$, (3)의 값은 $\tfrac{p + 1}{p + 1} = 1$입니다. 차례는 A표만 늘어놓은 것 하나뿐입니다. $p = q = 0$이면 (3)의 값은 $1$이고, (2)는 이 경우를 말하지 않습니다.
:::

:::check[2m 장 가운데 표의 수가 같을 때, 마지막 한 장을 세기 전까지 A가 줄곧 앞설 차례는 몇 가지인가? 여기서 m 은 1 이상이다.]
마지막 장은 B표이고 그 앞의 $2m - 1$장은 A표 $m$장과 B표 $m - 1$장을 끝까지 앞서게 세는 차례입니다. (2)에 의해 $\tfrac{1}{2m - 1}\,C(2m - 1, m)$가지이고, $m = 1, 2, 3$에서 $1, 1, 2$입니다. 첫 장 A와 마지막 장 B를 떼면 $m - 1$장씩을 뒤지지 않게 세는 차례가 되므로 이 수는 $m - 1$번째 카탈란 수이기도 합니다.
:::
