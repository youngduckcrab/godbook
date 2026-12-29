---
title: 스콜렘의 구성과 슈타이너 삼중계의 존재
title_en: Skolem Construction and the Existence of Steiner Triple Systems
aliases: [스콜렘 구성, Skolem construction, 슈타이너 삼중계의 존재 정리, 커크먼의 정리, existence of Steiner triple systems]
kind: theorem
field: combinatorics
msc: ["05B07", "20N05"]
level: undergrad
summary: 자연수 m마다 점이 6m + 1개인 슈타이너 삼중계를 식으로 만든다. 보스의 구성과 합치면, 3 이상인 정수 v에 대하여 위수 v인 슈타이너 삼중계가 있는 것은 정확히 v를 6으로 나눈 나머지가 1이거나 3일 때이다.
requires: [set, set-operations, cartesian-product, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, disjoint-union-count, double-counting, binomial-coefficient, number-of-subsets-of-given-size, prime-number, well-ordering-principle, even-and-odd, division-theorem, congruence-modulo-n, integers-modulo-n, block-design, steiner-triple-system, bose-construction]
proof: full
sources:
  - ref: potapov-perfect-combinatorial-structures
    loc: "18.2절 Theorem 18.1 과 그 증명 가운데 n 을 6으로 나눈 나머지가 1인 경우, p.192–194. 16.6절 Symmetric Latin Squares, Theorem 16.10, p.169–170"
    checked: original
    note: "Theorem 18.1 이 (3)이다. 블록의 세 종류가 같다. 출처는 필요한 연산이 있다는 것을 Theorem 16.10 에서 가져오고, 이 항목은 나머지와 절반으로 바로 준다. 두 점을 담은 블록이 하나뿐이라는 것은 출처에서는 어떤 쌍이 셋째 종류의 블록에만 드는지 따져서, 이 항목에서는 블록의 개수를 세어 얻는다. 출처는 위수 1 을 따로 말하지 않고, 이 항목은 v ≥ 3 으로 둔다. Theorem 16.10 의 증명이 처음에 놓는 2 × 2 방진(p.169)은 '점이 일곱 개일 때'의 연산의 표와 같다."
  - ref: dukes-lamken-kirkman-subdesigns
    loc: "1절 Introduction, p.1"
    checked: original
    note: "(3)의 조건이 필요하고 충분하다는 것을 문헌을 들어 적는다. 출처의 위수는 1 부터이다."
  - ref: havlicek-lenz-small-witt-design
    loc: "1절 Introduction, p.1"
    checked: original
    note: "S(2, 3, v) 가 있는 것은 정확히 v 를 6으로 나눈 나머지가 1이나 3일 때라는 것, 곧 (3)을 커크먼이 1847년에 증명했다고 적는다. 증명은 싣지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$m$이 자연수이고 $N = \{0, 1, \dots, 2m - 1\}$이라 하자. $\mathbb{Z}_3$과 그 원소 $[a]$는 [[integers-modulo-n|법 n의 정수]]의 것이고, $i \in \mathbb{Z}_3$에 대하여 $i + 1$은 $i + [1]$을 뜻한다. $\operatorname{STS}(v)$는 위수 $v$인 [[steiner-triple-system|슈타이너 삼중계]]이고, $\mathscr{P}_2(N)$은 원소가 $2$개인 $N$의 부분집합 전체의 집합이다([[number-of-subsets-of-given-size|원소가 k개인 부분집합의 개수]]).

$x, y \in N$에 대하여 $s$를 정수 $x + y$를 $2m$으로 나눈 나머지라 하고
$$
x \circ y = \begin{cases} \frac{s}{2} & (s\text{가 짝수}) \\ \frac{s - 1}{2} + m & (s\text{가 홀수}) \end{cases}
$$
로 정한다. 이 기호 $\circ$는 이 항목에서 쓰는 연산이고 함수의 합성이 아니다.

1. (연산의 성질) $x, y \in N$이면 $x \circ y \in N$이고 $x \circ y = y \circ x$이다. 모든 $x, z \in N$에 대하여 $x \circ y = z$인 $y \in N$이 정확히 하나 있다. $0 \le x < m$이면 $x \circ x = x$이고 $(x + m) \circ (x + m) = x$이다.
2. (구성) $\infty$를 $N \times \mathbb{Z}_3$의 원소가 아닌 대상이라 하고 $X = (N \times \mathbb{Z}_3) \cup \{\infty\}$라 하자. 다음 세 종류의 부분집합 전체의 집합을 $\mathcal{L}$이라 하자.
   - $0 \le x < m$인 정수 $x$마다 $A_x = \{x\} \times \mathbb{Z}_3$
   - $0 \le x < m$인 정수 $x$와 $i \in \mathbb{Z}_3$마다
     $$
     \begin{aligned}
     &C_{x, i} \\
     &\quad = \{\infty,\ (x + m, i), \\
     &\qquad\quad (x, i + 1)\}
     \end{aligned}
     $$
   - $\{x, y\} \in \mathscr{P}_2(N)$과 $i \in \mathbb{Z}_3$마다
     $$
     \begin{aligned}
     &B_{\{x, y\}, i} \\
     &\quad = \{(x, i),\ (y, i), \\
     &\qquad\quad (x \circ y,\ i + 1)\}
     \end{aligned}
     $$

   그러면 $(X, \mathcal{L})$은 $\operatorname{STS}(6m + 1)$이다.
3. (존재) $v \ge 3$인 정수 $v$에 대하여, $\operatorname{STS}(v)$가 있는 것은 정확히 $v \equiv 1 \pmod 6$이거나 $v \equiv 3 \pmod 6$일 때이다. 가장 작은 경우 $v = 3$은 블록이 하나인 삼중계이다. $v = 1$도 $1 \equiv 1 \pmod 6$이지만, 슈타이너 삼중계는 $v \ge 3$에서만 정했으므로 이 문장에 들어 있지 않다.
:::

:::english
Let $m$ be a natural number and $N = \{0, 1, \dots, 2m - 1\}$. The set $\mathbb{Z}_3$ and its elements $[a]$ are those of the integers modulo $n$, and for $i \in \mathbb{Z}_3$, $i + 1$ means $i + [1]$. $\operatorname{STS}(v)$ denotes a Steiner triple system of order $v$, and $\mathscr{P}_2(N)$ is the set of all subsets of $N$ with $2$ elements.

For $x, y \in N$ let $s$ be the remainder of the integer $x + y$ on division by $2m$ and define
$$
x \circ y = \begin{cases} \frac{s}{2} & (s \text{ even}) \\ \frac{s - 1}{2} + m & (s \text{ odd}). \end{cases}
$$
The symbol $\circ$ denotes this operation in this item, not composition of functions.

1. (Properties of the operation) If $x, y \in N$, then $x \circ y \in N$ and $x \circ y = y \circ x$. For all $x, z \in N$ there is exactly one $y \in N$ with $x \circ y = z$. If $0 \le x < m$, then $x \circ x = x$ and $(x + m) \circ (x + m) = x$.
2. (Construction) Let $\infty$ be an object that is not an element of $N \times \mathbb{Z}_3$, and let $X = (N \times \mathbb{Z}_3) \cup \{\infty\}$. Let $\mathcal{L}$ be the set of all subsets of the following three kinds.
   - $A_x = \{x\} \times \mathbb{Z}_3$ for each integer $x$ with $0 \le x < m$
   - for each integer $x$ with $0 \le x < m$ and each $i \in \mathbb{Z}_3$,
     $$
     \begin{aligned}
     &C_{x, i} \\
     &\quad = \{\infty,\ (x + m, i), \\
     &\qquad\quad (x, i + 1)\}
     \end{aligned}
     $$
   - for each $\{x, y\} \in \mathscr{P}_2(N)$ and each $i \in \mathbb{Z}_3$,
     $$
     \begin{aligned}
     &B_{\{x, y\}, i} \\
     &\quad = \{(x, i),\ (y, i), \\
     &\qquad\quad (x \circ y,\ i + 1)\}
     \end{aligned}
     $$

   Then $(X, \mathcal{L})$ is an $\operatorname{STS}(6m + 1)$.
3. (Existence) For an integer $v \ge 3$, an $\operatorname{STS}(v)$ exists if and only if $v \equiv 1 \pmod 6$ or $v \equiv 3 \pmod 6$. The smallest case $v = 3$ is the triple system with a single block. Although $1 \equiv 1 \pmod 6$, the case $v = 1$ is not covered by this statement, since Steiner triple systems were defined only for $v \ge 3$.
:::

## 직관

[[bose-construction|보스의 구성]]은 층마다 방이 홀수 개일 때 두 번호의 평균을 썼습니다. 이번에는 방이 짝수 개라서 평균이 잘 맞지 않습니다. $x \circ x = x$를 모든 $x$에서 바랄 수 없고, 앞쪽 절반의 번호에서만 성립하게 할 수 있습니다. 뒤쪽 번호 $x + m$에서는 $(x + m) \circ (x + m)$이 앞쪽 번호 $x$로 내려옵니다.

보스의 구성을 그대로 따라 하면 두 가지가 어긋납니다. 뒤쪽 번호의 세로 블록은 쓸 수 없고, 아래층 방 $x + m$과 바로 위층 방 $x$를 함께 담은 블록이 없습니다. 짝이 맞지 않는 사람들이 남은 셈입니다. 여기에 새 점 $\infty$를 하나 들여 그 두 방과 묶습니다. 짝을 짓지 못한 두 사람 사이에 사회자가 한 명씩 앉아 세 명을 채우는 것과 같고, 사회자는 모든 자리에 같은 사람 $\infty$입니다. 이렇게 하면 $\infty$는 모든 방과 한 번씩 만납니다. 뒤쪽 번호의 방은 아래층으로서 한 번, 앞쪽 번호의 방은 위층으로서 한 번 나오기 때문입니다.

뒤쪽 번호의 세로 방 둘은 어떻게 될까요? $x + m$과 평균이 $x + m$이 되는 짝 $y$는 $x + m$ 자신이 아니므로, 셋째 종류의 블록이 저절로 이 둘을 담습니다.

## 증명

:::idea
나머지 $s$를 $x \circ y$로 보내는 것은 $N$을 섞는 전단사이다. 두 점을 담은 블록이 적어도 하나 있다는 것을 경우로 나누어 보이고 블록의 개수를 센다.
:::

:::hint
$x$를 고정하고 $y$가 $N$을 한 번씩 지나면 $x + y$를 $2m$으로 나눈 나머지는 무엇을 지납니까?
:::

:::hint
$x \ne z$이고 $x \circ y = z$를 풀었더니 $y = x$가 나왔다면, $x$는 앞쪽 절반과 뒤쪽 절반 가운데 어디에 있습니까?
:::

:::proof
$N$은 원소가 $2m$개이다.

**(1).** 함수 $h : N \to N$을 $s$가 짝수이면 $h(s) = \frac{s}{2}$, 홀수이면 $h(s) = \frac{s - 1}{2} + m$으로 정하자. 짝수 $s = 2j$($0 \le j < m$)의 값은 $j$이고 홀수 $s = 2j + 1$($0 \le j < m$)의 값은 $j + m$이므로, $h$의 값은 $N$에 들고 $N$의 모든 원소는 꼭 한 번씩 값이 된다. 곧 $h$는 전단사이다. $x + y = y + x$이므로 $x \circ y = y \circ x$이다.

$x, z \in N$이라 하자. $x \circ y = z$인 것은 $x + y$를 $2m$으로 나눈 나머지가 $h(s) = z$인 하나뿐인 $s \in N$과 같다는 것이다. 이것은 $y \equiv s - x \pmod{2m}$과 같고, [[division-theorem|나눗셈 정리]]에 의해 그런 $y \in N$은 정확히 하나이다.

$0 \le x < m$이면 $x + x = 2x < 2m$이므로 나머지는 $2x$이고 $x \circ x = x$이다. $(x + m) + (x + m) = 2x + 2m$의 나머지도 $2x$이므로 $(x + m) \circ (x + m) = x$이다.

**(2).** $x \circ y = y \circ x$이므로 $B_{\{x, y\}, i}$는 $x$와 $y$를 적는 순서와 관계없이 정해진다. 세 종류의 첨수에 서로 다른 표를 붙여 모은 유한집합을 $T$라 하면 $\mathcal{L}$은 $T$로 첨수가 붙은 족의 블록 전체의 집합이다. [[steiner-triple-system|슈타이너 삼중계]]의 (4)의 세 조건을 확인하자. $v = |X| = 6m + 1 \ge 7$이다.

(가) $|A_x| = 3$이다. $C_{x, i}$와 $B_{\{x, y\}, i}$의 세 점은 $i \ne i + 1$, $x \ne y$와 $\infty$의 뜻에서 서로 다르다.

(나) 서로 다른 두 점을 잡는다. $\mathbb{Z}_3$의 서로 다른 두 원소는 한쪽이 다른 쪽에 $[1]$을 더한 것이다.
- $\infty$와 $(z, j)$: $z \ge m$이면 둘 다 $C_{z - m, j}$에 든다. $z < m$이면 $j = i + 1$인 $i \in \mathbb{Z}_3$을 잡아 $C_{z, i}$에 든다.
- $(x, i)$와 $(z, i)$, $x \ne z$: 둘 다 $B_{\{x, z\}, i}$에 든다.
- $(x, i)$와 $(x, j)$, $i \ne j$: $x < m$이면 둘 다 $A_x$에 든다. $x \ge m$이라 하고 두 점의 이름을 바꾸어 $j = i + 1$이라 하자. (1)에 의해 $x \circ y = x$인 $y \in N$이 있다. $x \circ x = x - m \ne x$이므로 $y \ne x$이고, 두 점은 $B_{\{x, y\}, i}$에 든다.
- $(x, i)$와 $(z, j)$, $x \ne z$, $i \ne j$: 두 점의 이름을 바꾸어 $j = i + 1$이라 하자. (1)에 의해 $x \circ y = z$인 $y \in N$이 있다. $y \ne x$이면 두 점은 $B_{\{x, y\}, i}$에 든다. $y = x$이면 $x \circ x = z \ne x$이므로 (1)에 의해 $x \ge m$이고 $z = x - m$이다. 이때 두 점은 $(z + m, i)$, $(z, i + 1)$이므로 $C_{z, i}$에 든다.

(다) 원소가 $k$개인 부분집합의 개수의 (1)과 [[binomial-coefficient|이항계수]]의 (2), (4)에 의해 $2\,|\mathscr{P}_2(N)| = 2m(2m - 1)$이므로 $|\mathscr{P}_2(N)| = m(2m - 1)$이다. 따라서
$$
\begin{aligned}
6\,|T| &= 6\bigl(m + 3m + 3m(2m - 1)\bigr) \\
&= 6m(6m + 1) = v(v - 1)
\end{aligned}
$$
이다.

**(3).** 필요하다는 것은 슈타이너 삼중계의 (3)이다. 거꾸로 $v \ge 3$이고 $v \equiv 3 \pmod 6$이면 [[bose-construction|보스의 구성]]에 의해 있고, $v = 3$은 그 구성에서 $m = 0$인 경우이다. $v \ge 3$이고 $v \equiv 1 \pmod 6$이면 $v = 6m + 1$인 정수 $m$이 있고 $v \ge 3$에서 $m \ge 1$이므로 (2)에 의해 있다.
:::

## 예시와 반례

:::example[점이 일곱 개일 때]
$m = 1$이면 $N = \{0, 1\}$이고 $0 \circ 0 = 0$, $0 \circ 1 = 1 \circ 0 = 1$, $1 \circ 1 = 0$입니다. 점 $(a, [i])$를 $a_i$로 적으면 블록은 다음 일곱 개입니다.
$$
\begin{aligned}
&\{0_0, 0_1, 0_2\}, \\
&\{\infty, 1_0, 0_1\},\ \{\infty, 1_1, 0_2\}, \\
&\{\infty, 1_2, 0_0\}, \\
&\{0_0, 1_0, 1_1\},\ \{0_1, 1_1, 1_2\}, \\
&\{0_2, 1_2, 1_0\}
\end{aligned}
$$
세로 방 $1_0$과 $1_1$은 블록 $\{0_0, 1_0, 1_1\}$에 함께 듭니다.
:::

:::counterexample[새 점을 들이지 않으면]
$m = 1$에서 $\infty$를 빼고 점 여섯 개만 생각하면 $1_0$과 $0_1$을 담은 블록이 없습니다. $1 \circ y = 0$을 풀면 $y = 1$이어서 서로 다른 두 방의 짝이 되지 못하기 때문입니다. 다른 방법으로 블록을 골라도 점 여섯 개로는 되지 않습니다. $6$은 $6$으로 나눈 나머지가 $1$도 $3$도 아닙니다.
:::

## 역사와 맥락

(3)은 Potapov 의 강의록에 커크먼(Kirkman)의 이름으로 실려 있습니다. 같은 강의록은 그 증명에 쓴 두 구성을 보스(Bose)와 스콜렘(Skolem)이 만들었다고 적습니다.

## 확인 질문

:::check[$20$ 이상 $40$ 이하인 $v$ 가운데 $\operatorname{STS}(v)$가 있는 것은 무엇입니까?]
$6$으로 나눈 나머지가 $1$이거나 $3$인 수이므로 $21$, $25$, $27$, $31$, $33$, $37$, $39$입니다.
:::

:::check[$m = 2$일 때 $3 \circ 3$, $1 \circ 2$, $2 \circ 3$은 얼마입니까?]
$2m = 4$입니다. $3 + 3 = 6$의 나머지는 $2$이므로 $3 \circ 3 = 1$이고, $(x + m) \circ (x + m) = x$에서 $x = 1$로 둔 것과 맞습니다. $1 + 2 = 3$은 홀수이므로 $1 \circ 2 = 1 + 2 = 3$입니다. $2 + 3 = 5$의 나머지는 $1$이므로 $2 \circ 3 = 0 + 2 = 2$입니다.
:::
