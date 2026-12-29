---
title: 에르고딕인 보측변환과 아닌 보측변환
title_en: Ergodic and Non-Ergodic Examples
aliases: [에르고딕 변환의 예, 유한집합의 에르고딕 변환, 유리수 회전, 에르고딕이 아닌 정상 확률, ergodic maps on finite sets, rational rotation, mixture of Bernoulli measures]
kind: theorem
field: dynamical-systems
msc: ["37A25", "37A05"]
level: undergrad
summary: "유한집합의 보측변환은 확률이 양수인 점들이 한 궤도를 이룰 때만 에르고딕이고, 유리수만큼의 회전은 에르고딕이 아님을 증명한다. 또 역상이 자신과 같은 집합이 공집합과 전체뿐인데도 에르고딕이 아닌 시프트를 만든다."
requires: [ergodic-map, measure-preserving-map, measure-preserving-map-examples, poincare-recurrence-theorem, stationary-measure-on-sequences, probability-on-infinite-sequences, set-algebra-probability, set-algebra-probability-from-a-measure-space, algebra-of-intervals-in-unit-interval, iterates-of-a-map, floor-function]
proof: full
sources:
  - ref: kocsard-ergodic-theory
    loc: "Exercise 8.4 (p.45), Corollary 8.7 (p.48)"
    checked: original
    note: "출처는 유리수만큼의 회전이 에르고딕이 아니라는 것을 연습문제로 둔다. (3)은 그것을 집합 하나로 보인 것이다. Corollary 8.7 은 보존되는 확률이 에르고딕이 아닌 것과, 보존되는 서로 다른 두 확률의 가중 평균으로 적히는 것이 같다는 정리이다. 출처의 에르고딕은 역상이 자신과 같은 가측집합에 관한 정의이다. (4)의 확률도 서로 다른 두 베르누이 확률의 평균이고, 에르고딕이 아니라는 것은 상관을 계산해 보인다. (4)의 증명은 이 사이트에서 짠 것이다."
  - ref: ryzhikov-ergodic-transformations
    loc: "p.2 의 회전 T_a 의 예"
    checked: original
    note: "출처는 a 만큼의 회전이 르베그 측도에 대하여 에르고딕인 것은 정확히 a 가 무리수일 때라고 적고 증명은 실마리만 준다. (3)은 유리수인 쪽이다."
  - ref: mathlib4-ergodic-theory
    loc: "AddCircle.ergodic_add_left (Dynamics/Ergodic/AddCircleAdd.lean:29), ergodic_add_right (:32)"
    checked: original
    note: "원에서 a 를 더하는 사상이 에르고딕인 것은 정확히 a 의 위수가 무한할 때라는 정리이다. (3)은 a 의 위수가 유한한 경우에 해당한다. 출처의 에르고딕은 불변집합으로 정한 것이다."
  - ref: shi-ergodic-theory-notes
    loc: "Week 6, Theorem 6.2 와 증명 (p.12)"
    checked: original
    note: "출처는 콤팩트 거리공간의 연속사상에서, 보존되는 확률이 에르고딕인 것은 정확히 보존되는 확률들의 집합의 극점일 때라고 증명한다. (4)의 확률은 서로 다른 두 확률의 평균이어서 극점이 아니다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
집합대수 확률공간은 [[set-algebra-probability|집합대수와 그 위의 확률]], 보측변환과 $T^{-k}(A)$는 [[measure-preserving-map|보측변환]], 에르고딕은 [[ergodic-map|에르고딕 보측변환]], 점의 궤도 $\{T^k(x) : k \ge 0\}$은 [[iterates-of-a-map|함수의 반복과 궤도]]의 것이다. 회전 $R_\alpha$와 $q$배 사상 $T_q$는 [[measure-preserving-map-examples|보측변환의 예]]의 것이고, $([0, 1), \mathcal{I}, \lambda)$는 [[algebra-of-intervals-in-unit-interval|단위구간의 구간들의 집합대수]]의 확률공간이다. $S^{\mathbb{N}}$, $\mathcal{C}_S$, 낱말, $[u]$는 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 것이고, $\operatorname{shift}$, 정상인 일관된 함수, $p$가 정하는 확률, 이산 확률 $\rho$에 대한 $p_\rho$는 [[stationary-measure-on-sequences|무한 열 위의 정상인 확률과 시프트]]의 것이다.

1. (유한집합) $X$가 공집합이 아닌 유한집합이고 함수 $m : X \to \mathbb{R}$의 값이 모두 $0$ 이상이고 합이 $1$이며 $P(A) = \sum_{x \in A} m(x)$라 하자. $T$를 $(X, \mathscr{P}(X), P)$의 보측변환이라 하고 $Y = \{x \in X : m(x) > 0\}$으로 둔다. $T$가 전단사라고 가정하지 않는다.
   - (i) $x \in Y$이면 $T^d(x) = x$인 자연수 $d$가 있고, $x$의 궤도의 모든 점에서 $m$의 값은 $m(x)$이다.
   - (ii) $T$가 에르고딕인 것은 정확히 $Y$가 어떤 점의 궤도일 때이다. 이때 $Y$의 모든 점에서 $m$의 값은 $\frac{1}{|Y|}$이다.
   - (iii) $P$가 고른 확률이면 $T$는 전단사이고, $T$가 에르고딕인 것은 정확히 $X$ 전체가 한 점의 궤도일 때이다.
2. (항등함수) 집합대수 확률공간 $(X, \mathcal{A}, \mu)$에서 항등함수가 에르고딕인 것은 정확히 $\mathcal{A}$의 모든 원소의 확률이 $0$이거나 $1$일 때이다.
3. (유리수만큼의 회전) $p$가 정수이고 $q$가 자연수이면, $R_{p/q}$는 $([0, 1), \mathcal{I}, \lambda)$에서 에르고딕이 아니다. 실제로
   $$
   A = \bigcup_{j=0}^{q-1} \Bigl[\frac{j}{q},\ \frac{2j + 1}{2q}\Bigr)
   $$
   은 $R_{p/q}^{-1}(A) = A$이고 $\lambda(A) = \frac{1}{2}$이다. $p$와 $q$가 서로소라고 가정하지 않으며, $p = 0$이어도 되고 $q = 1$이어도 된다.
4. (역상이 자신과 같은 집합으로는 보이지 않는 경우)
   - (i) $S$가 글자의 집합이고 $A \in \mathcal{C}_S$이며 $\operatorname{shift}^{-1}(A) = A$이면 $A = \emptyset$이거나 $A = S^{\mathbb{N}}$이다.
   - (ii) $S = \{1, 2\}$이고 $\rho_1(1) = \frac{1}{3}$, $\rho_1(2) = \frac{2}{3}$, $\rho_2(1) = \frac{2}{3}$, $\rho_2(2) = \frac{1}{3}$이라 하자. 모든 낱말 $u$에서 $p(u) = \frac{1}{2}\bigl(p_{\rho_1}(u) + p_{\rho_2}(u)\bigr)$로 정한 $p$는 정상인 일관된 함수이다.
   - (iii) $\mu$를 (ii)의 $p$가 정하는 확률이라 하면, $\mu([1]) = \frac{1}{2}$이고 모든 자연수 $k$에서
     $$
     \mu([1] \cap \operatorname{shift}^{-k}([1])) = \frac{5}{18}
     $$
     이다. 따라서 $\operatorname{shift}$는 $(S^{\mathbb{N}}, \mathcal{C}_S, \mu)$의 보측변환이지만 에르고딕이 아니다.

   곧 집합대수에서는 "$T^{-1}(A) = A$인 모든 $A \in \mathcal{A}$의 확률이 $0$이거나 $1$이다"가 성립해도 $T$가 에르고딕이 아닐 수 있다.
:::

:::english
Set-algebra probability spaces, measure-preserving maps and $T^{-k}(A)$, ergodic maps, the orbit $\{T^k(x) : k \ge 0\}$ of a point, the rotation $R_\alpha$, the times $q$ map $T_q$, the probability space $([0, 1), \mathcal{I}, \lambda)$, the objects $S^{\mathbb{N}}$, $\mathcal{C}_S$, words and $[u]$, the map $\operatorname{shift}$, stationary consistent functions, the probability determined by $p$, and $p_\rho$ for a discrete probability $\rho$ are as defined earlier on this site.

1. (Finite sets) Let $X$ be a nonempty finite set, let $m : X \to \mathbb{R}$ have values at least $0$ with sum $1$, and let $P(A) = \sum_{x \in A} m(x)$. Let $T$ be a measure-preserving map of $(X, \mathscr{P}(X), P)$ and put $Y = \{x \in X : m(x) > 0\}$. We do not assume that $T$ is bijective.
   - (i) If $x \in Y$, then there is a natural number $d$ with $T^d(x) = x$, and $m$ has the value $m(x)$ at every point of the orbit of $x$.
   - (ii) $T$ is ergodic if and only if $Y$ is the orbit of some point. In this case $m$ has the value $\frac{1}{|Y|}$ at every point of $Y$.
   - (iii) If $P$ is the uniform probability, then $T$ is bijective, and $T$ is ergodic if and only if all of $X$ is the orbit of one point.
2. (The identity) On a set-algebra probability space $(X, \mathcal{A}, \mu)$ the identity map is ergodic if and only if every element of $\mathcal{A}$ has probability $0$ or $1$.
3. (Rotations by rational numbers) If $p$ is an integer and $q$ is a natural number, then $R_{p/q}$ is not ergodic on $([0, 1), \mathcal{I}, \lambda)$. Indeed, the set
   $$
   A = \bigcup_{j=0}^{q-1} \Bigl[\frac{j}{q},\ \frac{2j + 1}{2q}\Bigr)
   $$
   satisfies $R_{p/q}^{-1}(A) = A$ and $\lambda(A) = \frac{1}{2}$. We do not assume that $p$ and $q$ are coprime, and $p = 0$ and $q = 1$ are allowed.
4. (Not visible through sets equal to their preimage)
   - (i) If $S$ is a set of letters, $A \in \mathcal{C}_S$ and $\operatorname{shift}^{-1}(A) = A$, then $A = \emptyset$ or $A = S^{\mathbb{N}}$.
   - (ii) Let $S = \{1, 2\}$, $\rho_1(1) = \frac{1}{3}$, $\rho_1(2) = \frac{2}{3}$, $\rho_2(1) = \frac{2}{3}$, $\rho_2(2) = \frac{1}{3}$. The function $p$ given by $p(u) = \frac{1}{2}\bigl(p_{\rho_1}(u) + p_{\rho_2}(u)\bigr)$ for every word $u$ is a stationary consistent function.
   - (iii) If $\mu$ is the probability determined by the $p$ of (ii), then $\mu([1]) = \frac{1}{2}$ and for every natural number $k$
     $$
     \mu([1] \cap \operatorname{shift}^{-k}([1])) = \frac{5}{18}.
     $$
     Hence $\operatorname{shift}$ is a measure-preserving map of $(S^{\mathbb{N}}, \mathcal{C}_S, \mu)$ but is not ergodic.

   That is, on a set algebra $T$ may fail to be ergodic even if every $A \in \mathcal{A}$ with $T^{-1}(A) = A$ has probability $0$ or $1$.
:::

## 직관

회전목마가 두 대 있는 놀이공원에서는 한 회전목마에 탄 사람이 아무리 오래 돌아도 다른 쪽 자리에 앉지 못합니다. (1)은 유한집합에서 에르고딕이라는 말이 바로 "회전목마가 하나뿐"이라는 뜻이라고 말합니다. 확률이 $0$인 점은 어디로 움직여도 상관이 없으므로, 확률이 양수인 점들만 보고 셉니다. (2)의 항등함수에서는 점마다 제자리에 있고, (3)의 유리수만큼의 회전에서는 $[0, 1)$을 $q$등분한 칸들이 통째로 자리를 바꾸므로 칸의 앞쪽 절반에 있던 점은 언제나 어떤 칸의 앞쪽 절반에 있습니다.

(1)–(3)에서 에르고딕이 아닌 까닭은 모두 $T^{-1}(A) = A$인 집합 $A$로 드러납니다. (4)는 그렇지 않은 예입니다. 앞면이 나올 확률이 $\tfrac{1}{3}$인 동전과 $\tfrac{2}{3}$인 동전 가운데 하나를 고르게 뽑아, 그 동전을 끝없이 던진다고 합시다. 어느 동전을 뽑았는지는 끝까지 바뀌지 않으므로 앞면의 비율은 뽑은 동전에 따라 다른 값으로 갑니다. 그런데 유한 번의 결과만으로 정해지는 사건으로는 "첫째 동전을 뽑았다"를 정확히 적을 수 없습니다. $\mathcal{C}_S$에는 두 경우를 가르는 집합이 없고, 그 대신 상관이 $\tfrac{1}{4}$이 아니라 $\tfrac{5}{18}$이라는 사실이 두 경우가 섞여 있음을 알려 줍니다. [[ergodic-map|에르고딕 보측변환]]에서 정의를 상관의 평균으로 적은 까닭이 이 예에서 드러납니다.

## 증명

:::idea
(1)은 푸앵카레의 재귀 정리로 확률이 양수인 점이 모두 제자리로 돌아온다는 것부터 본다. (3)의 $A$는 $q$배 사상에 의한 $[0, \tfrac{1}{2})$의 역상이다. (4)의 (i)은 앞 $n$자리로 정해지는 집합이 뒤로 $n$칸 밀어도 그대로이면 아무 자리에도 기대지 않는다는 것이다.
:::

:::hint
(4)의 (i): $x \in A$이고 $y$가 아무 열일 때, 앞 $n$자리는 $y$와 같고 그 뒤에 $x$가 이어지는 열을 보라.
:::

:::proof
[[ergodic-map|에르고딕 보측변환]]의 번호는 "에르고딕의 (n)"으로 인용한다.

**(1)** (i) $x \in Y$라 하자. $P(\{x\}) > 0$이므로 [[poincare-recurrence-theorem|푸앵카레의 재귀 정리]]의 (2)에 의해 $T^d(x) = x$인 자연수 $d$가 있다. 모든 $y \in X$에서 $y \in T^{-1}(\{T(y)\})$이므로 $m(T(y)) = P(T^{-1}(\{T(y)\})) \ge m(y)$이다. 따라서
$$
\begin{aligned}
m(x) &\le m(T(x)) \le \cdots \\
&\le m(T^d(x)) = m(x)
\end{aligned}
$$
이고 모두 등호이다. $T^d(x) = x$이므로 $x$의 궤도는 $\{x, T(x), \dots, T^{d-1}(x)\}$이고, 그 모든 점에서 $m$의 값은 $m(x)$이다.

(ii) $T$가 에르고딕이라 하자. $m$의 합이 $1$이므로 $Y \ne \emptyset$이다. $x \in Y$를 하나 잡고 그 궤도를 $O$라 하자. (i)에 의해 $O \subseteq Y$이다. $T(O) \subseteq O$이므로 $O \subseteq T^{-1}(O)$이고, $P(T^{-1}(O)) = P(O)$이므로 $T^{-1}(O) - O$의 확률은 $0$이다. 에르고딕의 (4)의 (iii)에 의해 $P(O)$는 $0$이거나 $1$인데 $P(O) \ge m(x) > 0$이므로 $P(O) = 1$이다. 따라서 $O$ 밖의 점에서 $m$의 값은 $0$이고 $Y = O$이다.

거꾸로 $Y$가 $x$의 궤도라 하자. $x = T^0(x) \in Y$이므로 (i)에 의해 $T^d(x) = x$인 자연수 $d$가 있고, 그 가운데 가장 작은 것을 다시 $d$라 하자. $0 \le i < j < d$이고 $T^i(x) = T^j(x)$이면, 양쪽에 $T^{d-j}$을 쓴 $T^{d-j+i}(x) = x$에서 $0 < d - j + i < d$이므로 $d$를 잡은 방법과 어긋난다. 따라서 $Y$는 서로 다른 $d$개의 점 $x, T(x), \dots, T^{d-1}(x)$의 집합이고, (i)에 의해 그 모든 점에서 $m$의 값은 $\frac{1}{d}$이다. $T^i(x)$는 $i$를 $d$로 나눈 나머지만으로 정해지므로, $y \in Y$이면 $T^d(y) = y$이고 $y, T(y), \dots, T^{d-1}(y)$에는 $Y$의 모든 점이 한 번씩 나온다.

$B \subseteq X$라 하고 $b = |B \cap Y|$, $c_k = P(B \cap T^{-k}(B))$라 하자. $P(B) = \frac{b}{d}$이다. $c_k$는 $T^k(y) \in B$인 $y \in B \cap Y$의 개수를 $d$로 나눈 것이다. $B \cap Y$의 점 $y$마다 $0 \le k < d$이고 $T^k(y) \in B$인 $k$는 $b$개이므로
$$
\sum_{k=0}^{d-1} c_k = \frac{b^2}{d} = d\,P(B)^2
$$
이다. 또 $c_{k+d} = c_k$이다. 자연수 $n$을 $n = ld + r$($0 \le r < d$)로 쓰면 $\sum_{k=0}^{n-1} c_k$는 $l d\,P(B)^2$과 $0$ 이상 $1$ 이하인 수 $r$개의 합이므로
$$
\begin{aligned}
&\Bigl| \frac{1}{n} \sum_{k=0}^{n-1} c_k - P(B)^2 \Bigr| \\
&\quad \le \frac{r}{n} \le \frac{d}{n}
\end{aligned}
$$
이다. 에르고딕의 (2)의 (b)에 의해 $T$는 에르고딕이다.

(iii) $T$가 전단사라는 것은 [[measure-preserving-map-examples|보측변환의 예]]의 (3)의 (ii)이다. 모든 점에서 $m > 0$이므로 $Y = X$이고 (ii)를 쓴다.

**(2)** 모든 $A \in \mathcal{A}$에서 항등함수에 의한 $A$의 역상은 $A$이다. 항등함수가 에르고딕이면 에르고딕의 (4)의 (iii)에 의해 $\mu(A)$는 $0$이거나 $1$이다. 역은 에르고딕의 (5)이다.

**(3)** $T_q$에 의한 $[0, \frac{1}{2})$의 역상이 $A$이고 $\lambda(A) = \frac{1}{2}$이다([[measure-preserving-map-examples|보측변환의 예]]의 (2)의 (i), (ii)). $x \in [0, 1)$이면 $q R_{p/q}(x)$는 $qx + p$에서 $q$의 정수배를 뺀 수이므로 $qx$와의 차가 정수이다. 두 수에서 [[floor-function|바닥 함수]]의 값을 뺀 것은 같고, $T_q(R_{p/q}(x)) = T_q(x)$이다. 따라서 $R_{p/q}(x) \in A$인 것은 정확히 $x \in A$일 때이다. $\lambda(A)$가 $0$도 $1$도 아니므로 에르고딕의 (4)의 (iii)에 의해 $R_{p/q}$는 에르고딕이 아니다.

**(4)** (i) $A$가 앞 $n$자리로 정해진다고 하자. $\operatorname{shift}^{-1}(A) = A$를 $n$번 쓰면 $\operatorname{shift}^{-n}(A) = A$이다. $A \ne \emptyset$이라 하고 $x \in A$를 하나 잡자. $y \in S^{\mathbb{N}}$이 아무 원소일 때 $z = (y_1, \dots, y_n, x_1, x_2, \dots)$라 하면 $\operatorname{shift}^n(z) = x \in A$이므로 $z \in \operatorname{shift}^{-n}(A) = A$이다. $y$와 $z$는 앞 $n$자리가 같으므로 $y \in A$이다. 곧 $A = S^{\mathbb{N}}$이다.

(ii) $p_{\rho_1}$과 $p_{\rho_2}$는 정상인 일관된 함수이다([[stationary-measure-on-sequences|무한 열 위의 정상인 확률과 시프트]]의 (3)의 (i)). $p$의 값은 $0$ 이상 $1$ 이하이고 빈 낱말에서 $1$이다. $p(u) = \sum_{a \in S} p(ua)$와 $p(u) = \sum_{a \in S} p(au)$는 $p_{\rho_1}$과 $p_{\rho_2}$의 같은 등식을 더해 $2$로 나눈 것이다. $S$가 유한집합이므로 합은 두 항의 합이다.

(iii) 같은 항목의 (2)에 의해 $\operatorname{shift}$는 보측변환이다. $\mu([1]) = \frac{1}{2}(\frac{1}{3} + \frac{2}{3}) = \frac{1}{2}$이다. $k \ge 1$이면 $[1] \cap \operatorname{shift}^{-k}([1])$은 첫째 글자와 $k + 1$번째 글자가 $1$인 열의 집합이고, $v \in S^{k-1}$에 대한 $[1v1]$들의 서로소인 합집합이다. $i$가 $1$이거나 $2$일 때
$$
\begin{aligned}
&\sum_{v \in S^{k-1}} p_{\rho_i}(1v1) \\
&\quad = \rho_i(1)^2 \sum_{v \in S^{k-1}} p_{\rho_i}(v) = \rho_i(1)^2
\end{aligned}
$$
이다(같은 항목의 (3)의 (i)과 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 (2)의 (i)). 그러므로 $\mu([1] \cap \operatorname{shift}^{-k}([1])) = \frac{1}{2}(\frac{1}{9} + \frac{4}{9}) = \frac{5}{18}$이다. $k = 0$에서의 값은 $\frac{1}{2}$이므로
$$
\begin{aligned}
&\frac{1}{n} \sum_{k=0}^{n-1} \mu([1] \cap \operatorname{shift}^{-k}([1])) \\
&\quad = \frac{5}{18} + \frac{1}{n}\Bigl(\frac{1}{2} - \frac{5}{18}\Bigr)
\end{aligned}
$$
은 $\frac{5}{18}$로 수렴한다. 이 수는 $\mu([1])^2 = \frac{1}{4}$이 아니므로 $\operatorname{shift}$는 에르고딕이 아니다. 끝 문장은 (i)과 $\mu(\emptyset) = 0$, $\mu(S^{\mathbb{N}}) = 1$에서 나온다.
:::

## 예시와 반례

:::example[같은 전단사, 다른 확률]
$X = \{0, 1, 2, 3, 4\}$에서 $T$가 $0$과 $1$을 맞바꾸고 $2, 3, 4$를 차례로 돌린다고 합시다. $T$가 보존하는 확률에서 $m$은 두 궤도 위에서 저마다 상수입니다((1)의 (i)). 거꾸로 $m$이 그렇다면 점마다 역상이 같은 궤도의 점 하나이므로 $T$는 보측변환입니다. $\{0, 1\}$에 $\tfrac{1}{2}$씩, 나머지에 $0$을 주면 $Y = \{0, 1\}$이 한 궤도이므로 $T$는 에르고딕입니다. $\{2, 3, 4\}$에 $\tfrac{1}{3}$씩 주어도 그렇습니다. 고른 확률이면 $Y = X$에 궤도가 둘 있으므로 에르고딕이 아닙니다. 고른 확률이 아닐 때에는 전체가 한 궤도가 아니어도 에르고딕일 수 있습니다. 에르고딕인지는 $T$만이 아니라 확률에도 달려 있습니다.
:::

:::example[유리수만큼의 회전에서 $q = 1$과 $q = 3$]
$q = 1$이면 $R_{p/q}$는 항등함수이고 (3)의 $A$는 $[0, \tfrac{1}{2})$입니다. $\alpha = \tfrac{1}{3}$이면 $A = [0, \tfrac{1}{6}) \cup [\tfrac{1}{3}, \tfrac{1}{2}) \cup [\tfrac{2}{3}, \tfrac{5}{6})$이고, $R_{1/3}$은 세 구간을 차례로 다음 구간으로 옮깁니다. $\alpha = \tfrac{2}{6}$으로 적어 $q = 6$으로 두면 길이가 $\tfrac{1}{12}$인 구간 여섯 개로 된 다른 집합이 나옵니다. 이것도 $R_{1/3}$에 의한 역상이 자신과 같습니다.
:::

:::counterexample[동전마다 다른 비율]
(4)의 $\mu$에서 시간 평균 $\operatorname{Av}_n \chi_{[1]}$은 처음 $n$개의 글자 가운데 $1$의 비율입니다. $\int \chi_{[1]}\,d\mu = \tfrac{1}{2}$이지만, 이 비율은 $\tfrac{1}{2}$로 평균수렴하지 않습니다. 실제로 $f_0 = \chi_{[1]} - \tfrac{1}{2}$라 하면 $k \ge 1$에서 $\langle f_0 \circ \operatorname{shift}^k, f_0 \rangle = \tfrac{5}{18} - \tfrac{1}{4} = \tfrac{1}{36}$이고, $k = 0$에서는 $\tfrac{1}{4}$입니다. $\lVert \operatorname{Av}_n f_0 \rVert_2^2$을 전개하면 $n$개의 항에서 $\tfrac{1}{4}$, 나머지 $n^2 - n$개의 항에서 $\tfrac{1}{36}$이 나오므로
$$
\begin{aligned}
&\bigl\lVert \operatorname{Av}_n \chi_{[1]} - \tfrac{1}{2} \bigr\rVert_2^2 \\
&\quad = \tfrac{1}{36} + \tfrac{1}{n}\bigl(\tfrac{1}{4} - \tfrac{1}{36}\bigr)
\end{aligned}
$$
입니다. 극한 $\tfrac{1}{36}$은 $\tfrac{1}{6}$의 제곱이고, $\tfrac{1}{6}$은 두 동전의 $\tfrac{1}{3}$, $\tfrac{2}{3}$이 $\tfrac{1}{2}$에서 떨어진 거리입니다.
:::

## 확인 질문

:::check[일곱 점을 한 바퀴 도는 $T$에 고른 확률을 주면 $T^3$은 에르고딕인가? 여섯 점이면 어떤가?]
점을 $0$부터 $6$까지, $T$를 $x$에서 $7$로 나눈 나머지로 본 $x + 1$로 가는 함수라 합시다. $T^3$에 의한 $0$의 궤도는 $0, 3, 6, 2, 5, 1, 4$로 전체이므로 (1)의 (iii)에 의해 에르고딕입니다. 여섯 점이면 $T^3$에 의한 $0$의 궤도는 $\{0, 3\}$이고 다른 점의 궤도도 모두 두 점이므로 에르고딕이 아닙니다.
:::

:::check[(4)의 $\mu$에서 $A \in \mathcal{C}_S$와 $\operatorname{shift}^{-1}(A)$가 확률 $0$만큼만 다르면 $A$는 무엇인가?]
이때에도 $\emptyset$이거나 $S^{\mathbb{N}}$입니다. (4)의 $p$는 모든 낱말에서 양수이므로, $\mathcal{C}_S$의 원소 가운데 확률이 $0$인 것은 $\emptyset$뿐입니다. 따라서 $A - \operatorname{shift}^{-1}(A)$와 $\operatorname{shift}^{-1}(A) - A$가 모두 공집합이고, (4)의 (i)을 쓸 수 있습니다. 조건을 "확률 $0$만큼 달라도 된다"로 넓혀도 $\mathcal{C}_S$ 안에서는 에르고딕이 아닌 것이 드러나지 않습니다.
:::
