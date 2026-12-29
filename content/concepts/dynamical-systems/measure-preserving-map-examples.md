---
title: 보측변환의 예
title_en: Examples of Measure-Preserving Maps
aliases: [단위구간의 회전, b배 사상, 2배 사상, 유한집합의 치환과 고른 확률, rotation of the unit interval, times b map, doubling map, permutation as a measure-preserving map]
kind: theorem
field: dynamical-systems
msc: ["37A05", "37E10", "37E05"]
level: undergrad
summary: "단위구간에서 일정한 수를 더해 소수 부분을 취하는 회전과 자연수 b 를 곱해 소수 부분을 취하는 b배 사상이 구간의 길이를 보존한다는 것을 구간의 역상을 구해 증명하고 그 반복을 적는다. 유한집합에서는 고른 확률을 보존하는 함수가 전단사와 같다는 것을 증명한다."
requires: [measure-preserving-map, algebra-of-intervals-in-unit-interval, set-algebra-probability, set-algebra-probability-from-a-measure-space, floor-function, circle-rotation, circle-from-interval, iterates-of-a-map, inverse-function, mathematical-induction, step-function]
proof: full
sources:
  - ref: kocsard-ergodic-theory
    loc: 4.1절 (p.15), 4.2절 (p.15–16), 4.4절 (p.17)
    checked: original
    note: "출처의 4.1절은 주기점의 궤도의 점마다 같은 무게를 준 확률이 보존된다고 적는다. (3)에서 T 가 X 의 점들을 한 바퀴 돌리고 확률이 고른 경우가 이것이다. 구간의 사상은 출처가 닫힌구간 [0, 1] 위의 르베그 측도에서 다룬다. 4.2절은 k 를 곱해 소수 부분을 취하는 사상에서 부분구간의 역상이 길이가 1/k 배인 k 개의 서로소인 구간이라는 것으로, 4.4절은 회전에서 닫힌구간의 역상을 세 경우로 나누어 적는 것으로 구간의 측도가 보존됨을 보이고, 모든 보렐 집합으로는 측도의 유일성 정리(Theorem 4.1)로 넘어간다. 이 항목은 구간 유한 개의 합집합만 다루므로 유한 가법성으로 끝난다."
  - ref: ryzhikov-ergodic-transformations
    loc: p.2 의 회전 T_a 의 예
    checked: original
    note: "출처는 [0, 1) 에서 x 를 x + a 의 소수 부분으로 보내는 변환을 들고, 르베그 측도에 대하여 에르고딕인 것은 정확히 a 가 무리수일 때라고 적는다. 이 항목의 (1)이 다루는 것은 같은 변환이 길이를 보존한다는 것이다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: 12절, 식 (12.10)과 Exercise 12.3 (p.115)
    checked: original
    note: "출처는 2배 사상이 역을 갖지 않지만 르베그 측도를 보존한다고 적고, 구간에서의 확인을 연습문제(Exercise 12.3)로 둔다. (2)는 같은 확인을 b 배 사상에서 왼쪽 끝을 담고 오른쪽 끝을 담지 않는 구간으로 한 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
보측변환과 반복의 역상 $T^{-k}(A)$는 [[measure-preserving-map|보측변환]]의 것이고, $[0, 1)$의 구간 유한 개의 합집합 전체 $\mathcal{I}$와 길이 $\lambda$는 [[algebra-of-intervals-in-unit-interval|단위구간의 구간들의 집합대수]]의 것이다. $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 값이고 반복 $T^n$은 [[iterates-of-a-map|함수의 반복과 궤도]]의 것이다. $a \le b$인 실수에 대한 $[a, b)$는 [[step-function|계단함수와 그 적분]]의 것이고 $a = b$이면 공집합이다.

**단위구간의 회전.** 실수 $\alpha$에 대하여 $x \in [0, 1)$에서의 값이
$$
R_\alpha(x) = x + \alpha - \lfloor x + \alpha \rfloor
$$
인 함수 $R_\alpha : [0, 1) \to [0, 1)$을 $\alpha$만큼의 **회전**(rotation)이라 한다.

**b배 사상.** 자연수 $b$에 대하여 $x \in [0, 1)$에서의 값이
$$
T_b(x) = bx - \lfloor bx \rfloor
$$
인 함수 $T_b : [0, 1) \to [0, 1)$을 **$b$배 사상**(times $b$ map)이라 한다.

다음이 성립한다. 아래에서 $\alpha$, $\alpha'$은 실수, $b$, $b'$은 자연수, $n$은 $0$ 이상인 정수이다.

1. (회전)
   - (i) $\beta = \alpha - \lfloor \alpha \rfloor$라 하면 $0 \le \beta < 1$이고 $R_\alpha = R_\beta$이다. $x < 1 - \beta$이면 $R_\alpha(x) = x + \beta$, $x \ge 1 - \beta$이면 $R_\alpha(x) = x + \beta - 1$이다. $0 \le c \le d \le 1$이면
     $$
     \begin{aligned}
     B_0 &= [c - \beta, d - \beta) \cap [0, 1), \\
     B_1 &= [1 + c - \beta, 1 + d - \beta) \\
     &\quad \cap [0, 1)
     \end{aligned}
     $$
     로 둔 두 집합은 서로소이고, $R_\alpha^{-1}([c, d)) = B_0 \cup B_1$이며, $B_0$과 $B_1$의 길이의 합은 $d - c$이다.
   - (ii) $R_\alpha$는 $([0, 1), \mathcal{I}, \lambda)$의 보측변환이다.
   - (iii) $R_\alpha \circ R_{\alpha'} = R_{\alpha + \alpha'}$이고 $R_\alpha^n = R_{n\alpha}$이다. $R_\alpha$는 전단사이고 역함수는 $R_{-\alpha}$이다. $R_\alpha = R_{\alpha'}$인 것은 정확히 $\alpha - \alpha' \in \mathbb{Z}$일 때이다. 특히 $R_\alpha$가 항등함수인 것은 정확히 $\alpha \in \mathbb{Z}$일 때이다.
   - (iv) [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 함수 $e$와 [[circle-rotation|원의 회전]] $\operatorname{rot}_\alpha$에 대하여 모든 $x \in [0, 1)$에서 $e(R_\alpha(x)) = \operatorname{rot}_\alpha(e(x))$이다.
2. (b배 사상)
   - (i) $0 \le c \le d \le 1$이면
     $$
     \begin{aligned}
     &T_b^{-1}([c, d)) \\
     &\quad = \bigcup_{j=0}^{b-1} \Bigl[\frac{j + c}{b},\ \frac{j + d}{b}\Bigr)
     \end{aligned}
     $$
     이고, 오른쪽의 $b$개의 구간은 서로소이며 길이가 모두 $(d - c)/b$이다.
   - (ii) $T_b$는 $([0, 1), \mathcal{I}, \lambda)$의 보측변환이다.
   - (iii) $T_b \circ T_{b'} = T_{bb'}$이고 $T_b^n = T_{b^n}$이다. $T_1$은 항등함수이다. $T_b$는 전사이고, $b \ge 2$이면 단사가 아니다.
3. (유한집합) $X$가 공집합이 아닌 유한집합이고 $T : X \to X$가 함수라 하자.
   - (i) 함수 $m : X \to \mathbb{R}$의 값이 모두 $0$ 이상이고 합이 $1$이며 $P(A) = \sum_{x \in A} m(x)$라 하자. $T$가 $(X, \mathscr{P}(X), P)$의 보측변환인 것은 정확히 모든 $x \in X$에서 $\sum_{y \in T^{-1}(\{x\})} m(y) = m(x)$일 때이다.
   - (ii) $P$가 [[set-algebra-probability-from-a-measure-space|집합대수 확률공간과 측도공간의 일치]]의 (6)의 고른 확률이면, $T$가 보측변환인 것은 정확히 $T$가 전단사일 때이다.
:::

:::english
Measure-preserving maps and the preimages $T^{-k}(A)$ under iterates are as in the entry on measure-preserving maps, and the family $\mathcal{I}$ of all finite unions of intervals of $[0, 1)$ and the length $\lambda$ are as in the entry on the algebra of intervals in the unit interval. $\lfloor x \rfloor$ is the value of the floor function, and the iterates $T^n$ are as in the entry on iterates and orbits. For real numbers $a \le b$, $[a, b)$ is as in the entry on step functions, and it is empty if $a = b$.

**Rotations of the unit interval.** For a real number $\alpha$, the function $R_\alpha : [0, 1) \to [0, 1)$ whose value at $x \in [0, 1)$ is
$$
R_\alpha(x) = x + \alpha - \lfloor x + \alpha \rfloor
$$
is called the **rotation** by $\alpha$.

**Times $b$ maps.** For a natural number $b$, the function $T_b : [0, 1) \to [0, 1)$ whose value at $x \in [0, 1)$ is
$$
T_b(x) = bx - \lfloor bx \rfloor
$$
is called the **times $b$ map**.

The following hold. Below, $\alpha$, $\alpha'$ are real numbers, $b$, $b'$ are natural numbers and $n$ is an integer $\ge 0$.

1. (Rotations)
   - (i) If $\beta = \alpha - \lfloor \alpha \rfloor$, then $0 \le \beta < 1$ and $R_\alpha = R_\beta$. If $x < 1 - \beta$, then $R_\alpha(x) = x + \beta$; if $x \ge 1 - \beta$, then $R_\alpha(x) = x + \beta - 1$. If $0 \le c \le d \le 1$, then the two sets
     $$
     \begin{aligned}
     B_0 &= [c - \beta, d - \beta) \cap [0, 1), \\
     B_1 &= [1 + c - \beta, 1 + d - \beta) \\
     &\quad \cap [0, 1)
     \end{aligned}
     $$
     are disjoint, $R_\alpha^{-1}([c, d)) = B_0 \cup B_1$, and the lengths of $B_0$ and $B_1$ add up to $d - c$.
   - (ii) $R_\alpha$ is a measure-preserving map of $([0, 1), \mathcal{I}, \lambda)$.
   - (iii) $R_\alpha \circ R_{\alpha'} = R_{\alpha + \alpha'}$ and $R_\alpha^n = R_{n\alpha}$. $R_\alpha$ is a bijection with inverse $R_{-\alpha}$. $R_\alpha = R_{\alpha'}$ if and only if $\alpha - \alpha' \in \mathbb{Z}$. In particular, $R_\alpha$ is the identity function if and only if $\alpha \in \mathbb{Z}$.
   - (iv) For the function $e$ of the entry on the circle obtained by gluing the endpoints of a closed interval and the rotation $\operatorname{rot}_\alpha$ of the circle, $e(R_\alpha(x)) = \operatorname{rot}_\alpha(e(x))$ for every $x \in [0, 1)$.
2. (Times $b$ maps)
   - (i) If $0 \le c \le d \le 1$, then
     $$
     \begin{aligned}
     &T_b^{-1}([c, d)) \\
     &\quad = \bigcup_{j=0}^{b-1} \Bigl[\frac{j + c}{b},\ \frac{j + d}{b}\Bigr),
     \end{aligned}
     $$
     and the $b$ intervals on the right are pairwise disjoint, each of length $(d - c)/b$.
   - (ii) $T_b$ is a measure-preserving map of $([0, 1), \mathcal{I}, \lambda)$.
   - (iii) $T_b \circ T_{b'} = T_{bb'}$ and $T_b^n = T_{b^n}$. $T_1$ is the identity function. $T_b$ is surjective, and it is not injective if $b \ge 2$.
3. (Finite sets) Let $X$ be a nonempty finite set and let $T : X \to X$ be a function.
   - (i) Let $m : X \to \mathbb{R}$ be a function with values $\ge 0$ whose sum is $1$, and let $P(A) = \sum_{x \in A} m(x)$. $T$ is a measure-preserving map of $(X, \mathscr{P}(X), P)$ if and only if $\sum_{y \in T^{-1}(\{x\})} m(y) = m(x)$ for every $x \in X$.
   - (ii) If $P$ is the uniform probability of (6) of the entry on the agreement of set-algebra probability spaces with measure spaces, then $T$ is a measure-preserving map if and only if $T$ is a bijection.
:::

## 직관

둘레가 $1$인 고리를 $\alpha$만큼 돌리면 고리 위의 호는 길이가 그대로인 호로 옮겨 갑니다. 고리를 한 점에서 끊어 $[0, 1)$로 펴면, 끊은 자리를 지나는 호가 두 조각으로 나뉘어 보일 뿐입니다. (1)의 (i)의 $B_0$과 $B_1$이 그 두 조각입니다.

$b$배 사상은 구간을 $b$배로 늘인 뒤 길이 $1$씩 잘라 $b$겹으로 포갭니다. 한 점 위에 $b$개의 점이 겹치지만, 늘이면서 각 겹의 밀도는 $1/b$이 되었으므로 모두 합치면 처음과 같습니다. 십진법으로는 $T_{10}$이 소수의 첫 자리를 지우는 일입니다. 예를 들어 $0.725$는 $0.25$로 갑니다. 첫 자리로 올 수 있는 숫자가 열 개여서 한 점으로 가는 점도 열 개입니다.

## 증명

:::idea
$\mathcal{I}$의 원소는 서로소인 구간 유한 개의 합집합이므로, 구간 하나의 역상과 그 길이만 셈하면 된다. 반복의 식은 "$[0, 1)$의 두 수의 차가 정수이면 두 수는 같다"는 것에서 나온다.
:::

:::hint
회전에서는 $x + \beta$가 $1$보다 작은 경우와 $1$ 이상인 경우를 나눈다. $b$배 사상에서는 $j = \lfloor bx \rfloor$의 값으로 나눈다.
:::

:::hint
회전의 길이 계산에서는 모든 실수 $t$에서 $\max\{t, 0\} + \min\{t, 0\} = t$라는 것을 쓴다.
:::

:::proof
$[0, 1)$의 두 수의 차가 정수이면 그 정수는 $-1$보다 크고 $1$보다 작으므로 $0$이다. 이 사실을 사실 (∗)이라 하자. 모든 실수 $t$에서 $0 \le t - \lfloor t \rfloor < 1$이므로([[floor-function|바닥 함수]]의 (3)) $R_\alpha$와 $T_b$의 값은 $[0, 1)$에 있고, $R_\alpha(x) - (x + \alpha)$와 $T_b(x) - bx$는 정수이다.

**(1)** (i) $0 \le \beta < 1$이고, $R_\alpha(x) - R_\beta(x)$는 $\alpha - \beta = \lfloor \alpha \rfloor$에 정수를 더한 것이므로 (∗)에 의해 $R_\alpha = R_\beta$이다. $0 \le x + \beta < 2$이므로 $\lfloor x + \beta \rfloor$는 $x < 1 - \beta$이면 $0$, 아니면 $1$이다. 이것이 둘째 문장이다.

$x \in [0, 1)$이라 하자. $x < 1 - \beta$이면 $R_\alpha(x) \in [c, d)$인 것은 정확히 $x \in [c - \beta, d - \beta)$일 때이다. $x \ge 1 - \beta$이면 정확히 $x \in [c - \beta + 1, d - \beta + 1)$일 때이다. 거꾸로 $x \in [c - \beta, d - \beta)$이면 $d \le 1$이므로 $x < 1 - \beta$이고, $x \in [c - \beta + 1, d - \beta + 1)$이면 $c \ge 0$이므로 $x \ge 1 - \beta$이다. 따라서 역상은 $B_0 \cup B_1$이고 $B_0$과 $B_1$는 서로소이다. $c' = c - \beta$, $d' = d - \beta$라 하면 $d' \le 1$이고 $c' + 1 \ge 0$이므로
$$
\begin{aligned}
B_0 &= [\max\{c', 0\},\ \max\{d', 0\}), \\
B_1 &= [1 + \min\{c', 0\}, \\
&\qquad 1 + \min\{d', 0\})
\end{aligned}
$$
이다. 모든 실수 $t$에서 $\max\{t, 0\} + \min\{t, 0\} = t$이므로 두 길이의 합은 $d' - c' = d - c$이다.

(ii) (i)의 두 집합은 $0 \le p \le q \le 1$인 $[p, q)$이므로 $\mathcal{I}$의 원소이고, 확률의 유한 가법성에 의해 $R_\alpha^{-1}([c, d)) \in \mathcal{I}$이며 그 길이는 $d - c = \lambda([c, d))$이다. $\mathcal{I}$의 모든 원소는 서로소인 유한 개의 $[c, d)$($0 \le c < d \le 1$)의 합집합이므로([[algebra-of-intervals-in-unit-interval|단위구간의 구간들의 집합대수]]의 (1)의 (iii)) [[measure-preserving-map|보측변환]]의 (2)에 의해 $R_\alpha$는 보측변환이다.

(iii) $R_\alpha(R_{\alpha'}(x))$와 $R_{\alpha + \alpha'}(x)$는 둘 다 $x + \alpha + \alpha'$에 정수를 더한 $[0, 1)$의 수이므로 (∗)에 의해 같다. $R_0$은 항등함수이므로 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $R_\alpha^n = R_{n\alpha}$이고, $R_\alpha \circ R_{-\alpha} = R_{-\alpha} \circ R_\alpha = R_0$이므로 $R_\alpha$는 전단사이고 역함수는 $R_{-\alpha}$이다([[inverse-function|역함수]]). $\alpha - \alpha' \in \mathbb{Z}$이면 (∗)에 의해 $R_\alpha = R_{\alpha'}$이다. 거꾸로 $R_\alpha(0) = R_{\alpha'}(0)$이면 $\alpha$와 $\alpha'$의 차는 정수이다. 끝 문장은 $\alpha' = 0$인 경우이다.

(iv) [[circle-rotation|원의 회전]]의 (6)의 (ii)이다.

**(2)** (i) $x \in [0, 1)$이라 하고 $j = \lfloor bx \rfloor$라 하면 $0 \le bx < b$이므로 $0 \le j \le b - 1$이다. $T_b(x) = bx - j \in [c, d)$이면 $x \in \bigl[\frac{j + c}{b}, \frac{j + d}{b}\bigr)$이다. 거꾸로 $0 \le j \le b - 1$인 어떤 정수 $j$에서 $j + c \le bx < j + d$이면 $j \le bx < j + 1$이므로 $\lfloor bx \rfloor = j$이고(바닥 함수의 (1)) $T_b(x) = bx - j \in [c, d)$이다. 또 이때 $0 \le x < 1$이다. $j$번째 구간은 $\bigl[\frac{j}{b}, \frac{j + 1}{b}\bigr)$의 부분집합이므로 이 구간들은 서로소이고, 길이는 $\frac{d - c}{b}$이다.

(ii) (i)에 의해 $T_b^{-1}([c, d)) \in \mathcal{I}$이고 그 길이는 $b \cdot \frac{d - c}{b} = d - c$이다. 나머지는 (1)의 (ii)와 같다.

(iii) $T_{b'}(x) = b'x - k$인 정수 $k$가 있으므로 $T_b(T_{b'}(x))$와 $T_{bb'}(x)$는 둘 다 $bb'x$에 정수를 더한 $[0, 1)$의 수이고, (∗)에 의해 같다. $x \in [0, 1)$이면 $\lfloor x \rfloor = 0$이므로 $T_1$은 항등함수이고, 귀납법으로 $T_b^n = T_{b^n}$이다. $y \in [0, 1)$이면 $T_b(y/b) = y$이므로 전사이고, $b \ge 2$이면 $0$과 $1/b$은 서로 다른 $[0, 1)$의 수인데 $T_b(0) = T_b(1/b) = 0$이다.

**(3)** (i) $(X, \mathscr{P}(X), P)$는 집합대수 확률공간이다([[set-algebra-probability-from-a-measure-space|집합대수 확률공간과 측도공간의 일치]]의 (6)). $P(\{x\}) = m(x)$이고 $P(T^{-1}(\{x\})) = \sum_{y \in T^{-1}(\{x\})} m(y)$이므로, $T$가 보측변환이면 등식이 성립한다. 거꾸로 등식이 성립하면, $X$의 모든 부분집합은 한 점으로 된 집합 유한 개의 서로소인 합집합이므로 보측변환의 (2)를 한 점으로 된 집합 전체에 쓴다.

(ii) $m(x) = 1/|X|$이므로 (i)의 등식은 $|T^{-1}(\{x\})| = 1$이라는 것이다. 모든 $x$에서 이것이 성립하는 것은 정확히 모든 $x$에 대하여 $T(y) = x$인 $y$가 하나씩 있을 때, 곧 $T$가 전단사일 때이다.
:::

## 예시와 반례

:::example[회전에서 끊어지는 구간]
$\alpha = \tfrac{7}{4}$라 합시다. $\beta = \tfrac{3}{4}$이므로 $x < \tfrac{1}{4}$이면 $R_\alpha(x) = x + \tfrac{3}{4}$, $x \ge \tfrac{1}{4}$이면 $R_\alpha(x) = x - \tfrac{1}{4}$입니다. $[\tfrac{1}{2}, \tfrac{7}{8})$의 역상은 (1)의 (i)에 의해
$$
\begin{aligned}
&\bigl([-\tfrac{1}{4}, \tfrac{1}{8}) \cap [0, 1)\bigr) \cup \bigl([\tfrac{3}{4}, \tfrac{9}{8}) \cap [0, 1)\bigr) \\
&\qquad = [0, \tfrac{1}{8}) \cup [\tfrac{3}{4}, 1)
\end{aligned}
$$
이고 길이는 $\tfrac{1}{8} + \tfrac{1}{4} = \tfrac{3}{8} = \tfrac{7}{8} - \tfrac{1}{2}$입니다. $4\alpha = 7$은 정수이므로 $R_\alpha^4$은 항등함수이고, 모든 점은 네 번 만에 제자리로 돌아옵니다.
:::

:::example[3배 사상의 역상과 궤도]
$b = 3$이면 $T_3^{-1}([0, \tfrac{1}{2})) = [0, \tfrac{1}{6}) \cup [\tfrac{1}{3}, \tfrac{1}{2}) \cup [\tfrac{2}{3}, \tfrac{5}{6})$이고 길이는 $3 \cdot \tfrac{1}{6} = \tfrac{1}{2}$입니다. $x = \tfrac{1}{8}$에서는 $T_3(\tfrac{1}{8}) = \tfrac{3}{8}$, $T_3(\tfrac{3}{8}) = \tfrac{9}{8} - 1 = \tfrac{1}{8}$이므로 두 점을 번갈아 지납니다. $T_3^2 = T_9$로 셈해도 $\tfrac{9}{8} - 1 = \tfrac{1}{8}$입니다.
:::

:::counterexample[절반으로 줄이는 함수]
$H(x) = \tfrac{x}{2}$로 정한 함수 $H : [0, 1) \to [0, 1)$은 단사이고 $\mathcal{I}$의 원소의 역상도 $\mathcal{I}$의 원소이지만 보측변환이 아닙니다. $H$의 값은 모두 $[0, \tfrac{1}{2})$에 있으므로 $H^{-1}([0, \tfrac{1}{2})) = [0, 1)$이고, 길이가 $\tfrac{1}{2}$에서 $1$로 바뀝니다.
:::

:::counterexample[구간을 뒤집는 함수]
$F(0) = 0$이고 $0 < x < 1$이면 $F(x) = 1 - x$라 합시다. $F$는 전단사이고, $0$을 뺀 곳에서는 구간을 길이가 같은 구간으로 뒤집습니다. 그러나 $([0, 1), \mathcal{I}, \lambda)$의 보측변환은 아닙니다. $F^{-1}([0, \tfrac{1}{2}))$은 $0$과 $\tfrac{1}{2} < x < 1$인 $x$ 전체로 된 집합인데, 이것은 $\mathcal{I}$의 원소가 아니기 때문입니다. $\mathcal{I}$의 원소가 $0$을 담으면 $0$을 왼쪽 끝으로 하는 구간 조각도 담아야 하지만, $0 < x \le \tfrac{1}{2}$인 $x$는 이 집합에 없습니다. 보측변환인지는 길이만이 아니라 역상이 집합대수에 드는지에도 달려 있습니다.
:::

## 확인 질문

:::check[$X = \{1, 2, 3\}$이고 $T(1) = 1$, $T(2) = T(3) = 2$이면 $T$가 보측변환이 되는 확률이 $\mathscr{P}(X)$ 위에 있는가?]
있습니다. (3)의 (i)의 등식은 점 $1$에서 $m(1) = m(1)$, 점 $2$에서 $m(2) + m(3) = m(2)$, 점 $3$에서 $0 = m(3)$입니다. 따라서 $m(3) = 0$이면 되고, $m(1) = m(2) = \tfrac{1}{2}$이 한 예입니다. $T$는 전단사가 아니므로 고른 확률은 보존하지 않습니다.
:::

:::check[$b \ge 2$이면 $\lambda(T_b(A)) = \lambda(A)$인가?]
그렇지 않을 수 있습니다. $A = [0, \tfrac{1}{b})$이면 $T_b(A) = [0, 1)$이므로 길이가 $\tfrac{1}{b}$에서 $1$로 커집니다. 보측변환의 정의가 말하는 것은 역상의 길이입니다.
:::
