---
title: 볼록집합의 극점
title_en: Extreme Point of a Convex Set
aliases: [극점, extreme point, extremal point]
kind: definition
field: convex-geometry
msc: ["52A20"]
level: undergrad
summary: 볼록집합의 점 가운데 그 집합의 서로 다른 두 점 사이에 놓이지 않는 점이 극점이다. 중점으로 하는 판정과 점 하나를 뺀 집합의 볼록성으로 하는 판정이 정의와 같다는 것, 선형함수가 가장 큰 값을 갖는 점들의 집합의 극점은 원래 집합의 극점이라는 것, 볼록 껍질의 극점은 처음 집합의 점이라는 것, 내부의 점은 극점이 아니라는 것을 증명한다.
requires: [set, set-operations, function, image-and-preimage, finite-set, injective-surjective-bijective, real-number-arithmetic, order-properties-of-reals, upper-bound-and-supremum, vector-space, vector-space-over-a-field, real-function-space, subspace, linear-map, standard-basis, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, interior-and-closure, closure-in-a-metric-space, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, geometric-simplex, convex-set, convex-hull-of-a-set]
sources:
  - ref: gallier-convex-sets
    loc: "2.3 Vertices, Extremal Points and Krein and Milman's Theorem, Definition 2.4 와 뒤의 세 문단, p.16; 2.1 Convex Sets, p.12"
    checked: original
    note: "출처는 아핀공간의 공집합이 아닌 볼록집합 A 와 a ∈ ∂A 에 대하여, A 에서 a 를 뺀 집합이 여전히 볼록이면 a 를 'extremal (or extreme)' 이라 한다. 차집합의 기호는 p.16 의 인쇄본에 빠져 있고, 같은 정의를 말로 적은 p.12 에서는 S − {a} 로 적혀 있다. 이 항목은 두 점 사이에 놓이지 않는다는 꼴을 정의로 삼고, 출처의 꼴은 (1)의 (d)이다. Definition 2.4 는 a ∈ ∂A 라고만 적고 a ∈ A 를 적지 않으며, 이 항목은 x ∈ K 인 점에만 말한다. 출처는 A 에 포함되고 두 끝점이 서로 다른 닫힌 선분 가운데 어느 것에도 들지 않는 a ∈ ∂A 는 extremal 이라고도 적는다. 출처의 vertex 는 그 점에서의 받침 초평면 전체의 교집합이 한 점인 경계점이고(Definition 2.3), extremal 과 다른 개념이다."
  - ref: gallier-convex-sets
    loc: "2.3 Vertices, Extremal Points and Krein and Milman's Theorem, Lemma 2.4 앞 문단, p.16, Theorem 2.5 의 증명, p.17"
    checked: original
    note: "출처는 직선의 콤팩트이고 한 점이 아닌 구간에 극점이 두 개, 곧 두 끝점이 있다고 적는다. (6)은 ℝ 의 볼록집합 전체에 대한 진술이다. Theorem 2.5 의 증명은 A 의 받침 초평면 H 에 대하여 A ∩ H 의 극점 전체가 A 의 극점 전체와 H 의 교집합이라는 것을 'easily verified' 라고 적는다. (4)의 (ii)가 그 내용이다."
  - ref: mathlib4-convexity
    loc: "Analysis/Convex/KreinMilman.lean:24–26, 95–106"
    checked: original
    note: "출처는 선형함수가 가장 큰 값을 갖는 점들의 집합을 exposed subset 이라 부르고, 그 극점이 원래 집합의 극점이라는 것을 다른 파일의 정리로 인용해 쓴다. (4)의 (ii)와 같은 내용이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$V$는 [[vector-space|벡터공간]]이고 $0_V$는 그 영벡터이다. 볼록집합은 [[convex-set|볼록집합]]의 것이고, 볼록 계수와 볼록 껍질 $\operatorname{conv} S$는 [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 것이다. $n$이 자연수이면 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|유클리드 거리]]와 그 거리위상을 준다.

**극점.** $K \subseteq V$가 볼록이라 하자. $x \in K$가 $K$의 **극점**(extreme point)인 것은 정확히, $y, z \in K$이고 $0 < t < 1$인 실수 $t$에 대하여 $x = (1 - t)y + tz$이면 언제나 $y = z$일 때이다. 이때 $x = y = z$이다. $K$의 극점 전체의 집합을 $\operatorname{ext} K$로 쓴다. 정의에 의해 $\operatorname{ext} K \subseteq K$이다.

다음이 성립한다. 아래에서 $K \subseteq V$는 볼록집합이다.

1. (판정) $x \in K$에 대하여 다음 넷은 서로 같은 말이다.
   - (a) $x$는 $K$의 극점이다.
   - (b) $y, z \in K$이고 $x = \tfrac{1}{2}(y + z)$이면 $y = z$이다.
   - (c) $v \in V$이고 $x + v \in K$, $x - v \in K$이면 $v = 0_V$이다.
   - (d) $K - \{x\}$는 볼록이다.
2. (작은 경우와 부분공간) $\operatorname{ext} \emptyset = \emptyset$이고, $x \in V$이면 $\operatorname{ext}\{x\} = \{x\}$이다. $U$가 $V$의 [[subspace|부분공간]]이고 $U \ne \{0_V\}$이면 $\operatorname{ext} U = \emptyset$이다.
3. (볼록 결합으로 쓰인 극점) $x \in \operatorname{ext} K$이고, $I$는 공집합이 아닌 유한집합, $p : I \to K$는 함수, $t$는 $I$ 위의 볼록 계수이며 $x = \sum_{i \in I} t(i)\,p(i)$라 하자. 그러면 $t(j) > 0$인 모든 $j \in I$에서 $p(j) = x$이다.
4. (선형함수가 가장 큰 값을 갖는 점들) $f : V \to \mathbb{R}$가 [[linear-map|선형사상]]이고 $\beta$가 실수이며 모든 $x \in K$에서 $f(x) \le \beta$라 하자. $F = \{x \in K : f(x) = \beta\}$로 두면 다음이 성립한다.
   - (i) $F$는 볼록이다.
   - (ii) $\operatorname{ext} F = F \cap \operatorname{ext} K$이다. 특히 $F$의 극점은 $K$의 극점이다.
5. (볼록 껍질의 극점) $S \subseteq V$라 하자.
   - (i) $\operatorname{ext}(\operatorname{conv} S) \subseteq S$이다. 특히 $S$가 유한집합이면 $\operatorname{conv} S$의 극점은 유한 개이다.
   - (ii) $a \in S$이고 $f : V \to \mathbb{R}$가 선형사상이며 $a$와 다른 모든 $s \in S$에서 $f(s) < f(a)$이면, $a$와 다른 모든 $x \in \operatorname{conv} S$에서 $f(x) < f(a)$이고 $a \in \operatorname{ext}(\operatorname{conv} S)$이다.
   - (iii) $V = \mathbb{R}^n$이고 $A \subseteq \mathbb{R}^n$이 [[geometric-simplex|기하적으로 독립]]인 공집합이 아닌 유한집합이면 $\operatorname{ext}(\operatorname{conv} A) = A$이다.
6. ($\mathbb{R}$의 볼록집합) $V = \mathbb{R}$이면, $x \in K$가 $K$의 극점인 것은 정확히 $x$가 $K$의 최댓값이거나 $K$의 최솟값일 때이다.
7. (내부의 점) $V = \mathbb{R}^n$이면 $\operatorname{Int} K$의 점은 $K$의 극점이 아니다. 따라서 $K$가 열린집합이면 $\operatorname{ext} K = \emptyset$이다.
8. (단사인 선형사상과 평행이동) $W$가 벡터공간이고 $T : V \to W$가 [[injective-surjective-bijective|단사]]인 선형사상이며 $b \in W$라 하자. $D = \{Tx + b : x \in K\}$는 $W$의 볼록집합이고 $\operatorname{ext} D = \{Tx + b : x \in \operatorname{ext} K\}$이다.
:::

:::english
$V$ is a vector space with zero vector $0_V$. Convex sets are as in the entry on convex sets, and convex coefficients and the convex hull $\operatorname{conv} S$ are as in the entry on the convex hull of a set. For a natural number $n$, $\mathbb{R}^n$ carries the Euclidean metric and its metric topology.

**Extreme points.** Let $K \subseteq V$ be convex. A point $x \in K$ is an **extreme point** of $K$ exactly when, for all $y, z \in K$ and all real $t$ with $0 < t < 1$, $x = (1 - t)y + tz$ implies $y = z$. In that case $x = y = z$. The set of all extreme points of $K$ is written $\operatorname{ext} K$. By definition $\operatorname{ext} K \subseteq K$.

The following hold, where $K \subseteq V$ is a convex set.

1. (Criteria) For $x \in K$ the following four are equivalent.
   - (a) $x$ is an extreme point of $K$.
   - (b) If $y, z \in K$ and $x = \tfrac{1}{2}(y + z)$, then $y = z$.
   - (c) If $v \in V$ and $x + v \in K$, $x - v \in K$, then $v = 0_V$.
   - (d) $K - \{x\}$ is convex.
2. (Small cases and subspaces) $\operatorname{ext} \emptyset = \emptyset$, and $\operatorname{ext}\{x\} = \{x\}$ for $x \in V$. If $U$ is a subspace of $V$ and $U \ne \{0_V\}$, then $\operatorname{ext} U = \emptyset$.
3. (An extreme point written as a convex combination) Let $x \in \operatorname{ext} K$, let $I$ be a nonempty finite set, $p : I \to K$ a function and $t$ convex coefficients on $I$ with $x = \sum_{i \in I} t(i)\,p(i)$. Then $p(j) = x$ for every $j \in I$ with $t(j) > 0$.
4. (Points where a linear function is largest) Let $f : V \to \mathbb{R}$ be a linear map and $\beta$ a real number with $f(x) \le \beta$ for all $x \in K$. For $F = \{x \in K : f(x) = \beta\}$ the following hold.
   - (i) $F$ is convex.
   - (ii) $\operatorname{ext} F = F \cap \operatorname{ext} K$. In particular, extreme points of $F$ are extreme points of $K$.
5. (Extreme points of a convex hull) Let $S \subseteq V$.
   - (i) $\operatorname{ext}(\operatorname{conv} S) \subseteq S$. In particular, if $S$ is finite, then $\operatorname{conv} S$ has only finitely many extreme points.
   - (ii) If $a \in S$ and $f : V \to \mathbb{R}$ is a linear map with $f(s) < f(a)$ for all $s \in S$ other than $a$, then $f(x) < f(a)$ for all $x \in \operatorname{conv} S$ other than $a$, and $a \in \operatorname{ext}(\operatorname{conv} S)$.
   - (iii) If $V = \mathbb{R}^n$ and $A \subseteq \mathbb{R}^n$ is a nonempty finite set that is geometrically independent, then $\operatorname{ext}(\operatorname{conv} A) = A$.
6. (Convex sets in $\mathbb{R}$) If $V = \mathbb{R}$, then $x \in K$ is an extreme point of $K$ exactly when $x$ is the maximum of $K$ or the minimum of $K$.
7. (Interior points) If $V = \mathbb{R}^n$, then no point of $\operatorname{Int} K$ is an extreme point of $K$. Hence $\operatorname{ext} K = \emptyset$ if $K$ is open.
8. (Injective linear maps and translations) Let $W$ be a vector space, $T : V \to W$ an injective linear map and $b \in W$. Then $D = \{Tx + b : x \in K\}$ is a convex subset of $W$ and $\operatorname{ext} D = \{Tx + b : x \in \operatorname{ext} K\}$.
:::

## 직관

삼각형 모양의 판을 생각해 봅시다. 판 안쪽의 점은 양쪽으로 조금씩 움직여도 판 위에 있습니다. 꼭짓점이 아닌 변 위의 점은 변을 따라서는 양쪽으로 움직일 수 있습니다. 꼭짓점에서는 어느 방향을 골라도 그 방향과 반대 방향 가운데 적어도 한쪽에서 판을 벗어납니다. (1)의 (c)가 이 관찰을 그대로 적은 것이고, 이런 점이 극점입니다.

정의에서는 비율 $t$가 $0$과 $1$ 사이의 아무 값이어도 되지만, (1)의 (b)에 의해 중점만 확인하면 충분합니다. 한 점이 선분의 끝이 아닌 곳에 놓여 있으면, 그 점을 가운데에 둔 더 짧은 선분을 그 안에서 찾을 수 있기 때문입니다.

(4)는 볼록집합을 한 방향으로 가장 멀리 간 곳에서 자르는 조작입니다. $f$의 값이 가장 큰 점들만 남긴 집합 $F$에서 극점을 찾으면 그것은 저절로 원래 집합의 극점입니다. $F$의 점이 $K$의 두 점의 중점이면, 두 점에서의 $f$의 값은 $\beta$를 넘지 못하면서 평균이 $\beta$이므로 둘 다 $\beta$이고, 두 점도 $F$에 들기 때문입니다. 그래서 극점을 찾는 문제를 더 작은 집합으로 옮길 수 있습니다.

(5)의 (i)은 볼록 껍질을 만들 때 새 극점이 생기지 않는다는 말입니다. 거꾸로 $S$의 점이 모두 $\operatorname{conv} S$의 극점이 되는 것은 아닙니다. 다른 점들 사이에 놓인 점은 빠집니다.

구면에서 위도가 끝나는 두 점을 극점이라 부르기도 하지만 그것은 다른 말입니다. 여기서 극점은 늘 볼록집합의 극점입니다.

## 증명

:::idea
(1)은 (a), (d), (b), (c)를 돌아가며 보인다. 중점이 아닌 비율을 중점으로 바꾸는 것은 $x$에서 $z - y$ 방향으로 $\min\{t, 1 - t\}$배만큼 양쪽으로 움직여 보는 것이다. (3)은 볼록 결합에서 한 점을 떼어 두 점의 볼록 결합으로 만드는 계산이고, (5)의 (i)은 (3)에서 바로 나온다. (4)와 (8)은 (b)로 확인한다.
:::

:::hint
$x = (1 - t)y + tz$이고 $0 < t < 1$일 때, $s$가 작은 양수이면 $x + s(z - y)$와 $x - s(z - y)$를 다시 $y$와 $z$의 볼록 결합으로 쓸 수 있습니다. $s$는 얼마까지 됩니까?
:::

:::hint
(5)의 (ii)에서 $x = \sum_{s \in A} t(s)\,s$이면 $f(a) - f(x) = \sum_{s \in A} t(s)\bigl(f(a) - f(s)\bigr)$이고 오른쪽의 항은 모두 $0$ 이상입니다.
:::

:::proof
실숫값 함수의 합에 관한 번호는 [[sum-over-a-finite-set|유한집합 위의 합]](아래에서 "실수의 합")의 것이고, $V$에서의 합에 관한 번호는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]](아래에서 "군의 합")의 것이다. [[vector-space-over-a-field|체 위의 벡터공간]]의 (2)에 의해 $V$에 군의 합 (6)의 (ii)를 쓸 수 있다. 정의에서 $y = z$이면 $x = (1 - t)y + ty = y$이므로 $x = y = z$이다.

**(1)의 증명.** (a)이면 (d)임을 보인다. $y, z \in K - \{x\}$이고 $0 \le t \le 1$이라 하자. $w = (1 - t)y + tz$는 $K$가 볼록이므로 $K$에 든다. $w = x$라 하자. $t = 0$이면 $w = y$, $t = 1$이면 $w = z$이므로 $y \ne x$, $z \ne x$에 어긋난다. $0 < t < 1$이면 (a)에 의해 $x = y = z$이므로 역시 어긋난다. 따라서 $w \in K - \{x\}$이다.

(d)이면 (b)임을 보인다. $y, z \in K$, $x = \tfrac{1}{2}(y + z)$이고 $y \ne z$라 하자. $y = x$이면 $z = 2x - y = x = y$가 되므로 $y \ne x$이고, 같은 계산으로 $z \ne x$이다. 곧 $y, z \in K - \{x\}$이고, (d)에 의해 그 중점 $x$도 $K - \{x\}$에 든다. 이것은 모순이다.

(b)이면 (c)임을 보인다. $x + v, x - v \in K$이면 $x = \tfrac{1}{2}\bigl((x + v) + (x - v)\bigr)$이므로 (b)에 의해 $x + v = x - v$이고, $2v = 0_V$, 곧 $v = 0_V$이다.

(c)이면 (a)임을 보인다. $y, z \in K$, $0 < t < 1$, $x = (1 - t)y + tz$라 하고 $s = \min\{t, 1 - t\}$로 두자. $s > 0$이고
$$
\begin{aligned}
&x + s(z - y) \\
&\quad = (1 - (t + s))y + (t + s)z, \\
&x - s(z - y) \\
&\quad = (1 - (t - s))y + (t - s)z
\end{aligned}
$$
이다. $0 \le t - s$이고 $t + s \le 1$이므로 두 점은 $y$와 $z$의 볼록 결합이고 $K$에 든다. (c)에 의해 $s(z - y) = 0_V$이고, $s \ne 0$이므로 $y = z$이다.

**(2)의 증명.** 공집합에는 점이 없으므로 $\operatorname{ext} \emptyset = \emptyset$이다. $\{x\}$는 볼록집합의 (2)의 (i)에 의해 볼록이고, 그 두 점은 언제나 같으므로 (b)가 성립한다. $U$가 부분공간이면 같은 번호에 의해 볼록이다. $v \in U$, $v \ne 0_V$를 하나 잡으면 모든 $x \in U$에서 $x + v, x - v \in U$이므로 (1)의 (c)가 성립하지 않는다.

**(3)의 증명.** $j \in I$이고 $t(j) > 0$이라 하자. $J = I - \{j\}$, $\lambda = \sum_{i \in J} t(i)$로 두면 실수의 합 (5)의 (ii)와 (1)의 (iii), 군의 합 (7)의 (ii)와 (1)의 (iii)에 의해
$$
\begin{aligned}
1 &= t(j) + \lambda, \\
x &= t(j)\,p(j) + \sum_{i \in J} t(i)\,p(i)
\end{aligned}
$$
이고, 실수의 합 (4)의 (ii)에 의해 $\lambda \ge 0$이다.

$\lambda = 0$이면 $t(j) = 1$이다. $k \in J$이면 실수의 합 (5)의 (iii)을 $\{k\} \subseteq J$에 써서 $0 \le t(k) \le \lambda = 0$이므로 $J$에서 $t$의 값은 모두 $0$이고, 군의 합 (4)의 (iii)에 의해 $x = p(j)$이다.

$\lambda > 0$이면 실수의 합 (1)의 (ii)에 의해 $J \ne \emptyset$이고, $i \in J$에서의 값이 $\lambda^{-1}t(i)$인 함수는 실수의 합 (4)의 (i)에 의해 $J$ 위의 볼록 계수이다. $w = \sum_{i \in J} \lambda^{-1}t(i)\,p(i)$로 두면 볼록 껍질의 (3)의 (iii)에 의해 $w \in K$이고, 군의 합 (6)의 (ii)에 의해 $x = (1 - \lambda)p(j) + \lambda w$이다. $t(j) > 0$이므로 $0 < \lambda < 1$이고, $x$가 극점이므로 $p(j) = w = x$이다.

**(4)의 증명.** (i) $\{\beta\}$는 $\mathbb{R}$의 볼록집합이므로 볼록집합의 (2)의 (i), (iii), (ii)에 의해 $F = K \cap f^{-1}(\{\beta\})$는 볼록이다.

(ii) $x \in F \cap \operatorname{ext} K$라 하자. $y, z \in F$이고 $x = \tfrac{1}{2}(y + z)$이면 $y, z \in K$이므로 (1)의 (b)에 의해 $y = z$이다. 따라서 $x \in \operatorname{ext} F$이다. 거꾸로 $x \in \operatorname{ext} F$이고 $y, z \in K$, $x = \tfrac{1}{2}(y + z)$라 하자. $f$가 선형이므로
$$
\begin{aligned}
&\bigl(\beta - f(y)\bigr) + \bigl(\beta - f(z)\bigr) \\
&\quad = 2\beta - 2f(x) = 0
\end{aligned}
$$
이고 두 괄호는 $0$ 이상이므로 둘 다 $0$이다. 곧 $y, z \in F$이고, $x$가 $F$의 극점이므로 $y = z$이다. 따라서 $x \in \operatorname{ext} K$이다.

**(5)의 증명.** (i) $\operatorname{conv} S$는 볼록 껍질의 (2)의 (i)에 의해 $S$를 품는 볼록집합이다. $x \in \operatorname{ext}(\operatorname{conv} S)$이면 공집합이 아닌 유한집합 $A \subseteq S$와 $A$ 위의 볼록 계수 $t$가 있어 $x = \sum_{a \in A} t(a)\,a$이다. 합이 $1$이므로 실수의 합 (4)의 (iii)에 의해 $t(a) \ne 0$인 $a \in A$가 있고, $t(a) > 0$이다. $K = \operatorname{conv} S$, $I = A$, $p(a) = a$로 (3)을 쓰면 $x = a \in S$이다.

(ii) $x \in \operatorname{conv} S$이고 $x = \sum_{s \in A} t(s)\,s$라 하자. 여기서 $A \subseteq S$는 공집합이 아닌 유한집합이고 $t$는 $A$ 위의 볼록 계수이다. $f$는 덧셈군 사이의 준동형이므로 군의 합 (5)의 (i)과 (2)의 (ii), 실수의 합 (4)의 (i)에 의해
$$
\begin{aligned}
&f(a) - f(x) \\
&\quad = \sum_{s \in A} t(s)\bigl(f(a) - f(s)\bigr)
\end{aligned}
$$
이고 항은 모두 $0$ 이상이다. 따라서 $f(x) \le f(a)$이다. $f(x) = f(a)$이면 실수의 합 (5)의 (iii)을 한 점 집합에 써서 항이 모두 $0$이다. $s \ne a$이면 $f(a) - f(s) > 0$이므로 $t(s) = 0$이다. $t$의 합이 $1$이므로 $a \in A$이고, 군의 합 (4)의 (iv)와 실수의 합 (5)의 (iii)에 의해 $t(a) = 1$, $x = t(a)\,a = a$이다. 곧 $x \ne a$이면 $f(x) < f(a)$이다.

그러므로 $K = \operatorname{conv} S$, $\beta = f(a)$에 (4)를 쓰면 $F = \{a\}$이고, (2)와 (4)의 (ii)에 의해 $\{a\} = \operatorname{ext} F = F \cap \operatorname{ext} K$이다. 곧 $a \in \operatorname{ext}(\operatorname{conv} S)$이다.

(iii) (i)에 의해 $A \subseteq \operatorname{ext}(\operatorname{conv} A)$를 보이면 된다. $a \in A$이고 $a = \tfrac{1}{2}(y + z)$, $y, z \in \operatorname{conv} A$라 하자. 볼록 껍질의 (1)의 (i)에 의해 $y = \sum_{b \in A} t(b)\,b$, $z = \sum_{b \in A} t'(b)\,b$인 $A$ 위의 볼록 계수 $t$, $t'$이 있다. 값이 $\tfrac{1}{2}(t(b) + t'(b))$인 함수도 $A$ 위의 볼록 계수이고 $a$를 나타내므로, 기하적 단체의 (2)의 (i)에 의해 $a$가 아닌 모든 $b \in A$에서 $\tfrac{1}{2}(t(b) + t'(b)) = 0$이다. $t(b), t'(b) \ge 0$이므로 $t(b) = t'(b) = 0$이고, 합이 $1$이므로 $t(a) = t'(a) = 1$이다. 따라서 $y = z$이고, (1)의 (b)에 의해 $a$는 극점이다.

**(6)의 증명.** $x$가 $K$의 최댓값이라 하자. $y, z \in K$이고 $x = \tfrac{1}{2}(y + z)$이면 $(x - y) + (x - z) = 0$이고 두 괄호는 $0$ 이상이므로 $y = z = x$이다. $x$가 최솟값이면 $(y - x) + (z - x) = 0$으로 같은 결론을 얻는다. 따라서 (1)의 (b)에 의해 $x$는 극점이다. 거꾸로 $x \in K$가 최댓값도 최솟값도 아니면 $y < x < z$인 $y, z \in K$가 있다. $t = (x - y)(z - y)^{-1}$로 두면 $0 < t < 1$이고 $x = (1 - t)y + tz$이며 $y \ne z$이므로 $x$는 극점이 아니다.

**(7)의 증명.** $x \in \operatorname{Int} K$이면 [[closure-in-a-metric-space|거리공간의 폐포·내부·경계·집적점]]의 (2)에 의해 $B(x, r) \subseteq K$인 $r > 0$이 있다. [[standard-basis|표준기저]]의 첫째 항 $e_1$에 대하여 $v = \tfrac{r}{2}e_1$로 두면, [[norm-in-inner-product-space|노름]]의 (3)과 (8)에 의해 $\lVert v \rVert = \tfrac{r}{2} < r$이므로 $x + v, x - v \in K$이고 $v \ne 0_{\mathbb{R}^n}$이다. (1)의 (c)에 의해 $x$는 극점이 아니다. $K$가 열린집합이면 [[interior-and-closure|내부와 폐포]]의 3에 의해 $\operatorname{Int} K = K$이므로 극점이 없다.

**(8)의 증명.** 볼록집합의 (2)의 (iii)과 (iv)에 의해 $D$는 볼록이다. $x \in K$라 하자. $y, z \in K$에 대하여
$$
\begin{aligned}
&\tfrac{1}{2}\bigl((Ty + b) + (Tz + b)\bigr) \\
&\quad = T\bigl(\tfrac{1}{2}(y + z)\bigr) + b
\end{aligned}
$$
이고 $T$는 단사이므로, $Tx + b$가 $Ty + b$와 $Tz + b$의 중점인 것은 정확히 $x = \tfrac{1}{2}(y + z)$인 것이며, $Ty + b = Tz + b$인 것은 정확히 $y = z$인 것이다. $D$의 점은 모두 $Ty + b$($y \in K$)의 꼴이므로 (1)의 (b)에 의해 $Tx + b \in \operatorname{ext} D$인 것은 정확히 $x \in \operatorname{ext} K$인 것이다.
:::

## 예시와 반례

:::example[구간의 극점]
(6)을 구간에 써 봅시다. $[0, 1]$은 최솟값 $0$과 최댓값 $1$을 가지므로 $\operatorname{ext}[0, 1] = \{0, 1\}$입니다. $[0, 1)$에는 최댓값이 없으므로 극점은 $0$ 하나이고, $(0, 1)$에는 극점이 없습니다. $\{x \in \mathbb{R} : x \ge 0\}$은 유계가 아니지만 극점 $0$이 있습니다. 끝점이라도 집합에 들지 않으면 극점이 아닙니다.
:::

:::example[평면의 삼각형]
$A = \{(0, 0), (1, 0), (0, 1)\} \subseteq \mathbb{R}^2$은 기하적으로 독립이므로 (5)의 (iii)에 의해 $\operatorname{conv} A$의 극점은 정확히 이 세 점입니다. 점 $\bigl(\tfrac{1}{3}, \tfrac{1}{3}\bigr)$을 더한 집합 $S$의 볼록 껍질은 같은 삼각형이고, 더한 점은 극점이 아닙니다. 곧 (5)의 (i)의 포함은 이 $S$에서 등호가 아닙니다.
:::

:::counterexample[한쪽으로만 움직여 본 검사]
(1)의 (c)에서 $x + v \in K$만 요구하면 다른 조건이 됩니다. $K = [0, 1]$, $x = 0$, $v = \tfrac{1}{2}$이면 $x + v \in K$이지만 $x - v \notin K$입니다. $0$은 극점인데도 한쪽 방향으로는 $K$ 안에서 움직일 수 있습니다.
:::

:::counterexample[단사가 아닌 선형사상으로 옮긴 삼각형]
(8)에서 단사라는 가정을 빼 봅시다. $T : \mathbb{R}^2 \to \mathbb{R}$를 $T(x_1, x_2) = x_1$로 정하면 $T$는 선형사상입니다. $A = \{(0, 0), (2, 0), (1, 1)\}$은 기하적으로 독립이므로 $(1, 1)$은 $\operatorname{conv} A$의 극점이지만, 볼록 껍질의 (4)에 의해 상은 $\operatorname{conv}\{0, 2, 1\} = [0, 2]$이고 $T(1, 1) = 1$은 $[0, 2]$의 극점이 아닙니다.
:::

## 확인 질문

:::check[극점 하나를 뺀 집합의 극점]
$K = [0, 1]$에서 극점 $1$을 빼면 볼록집합 $[0, 1)$이 됩니다. 새 집합에서는 $1$ 대신 다른 점이 극점이 됩니까?

---

되지 않습니다. $[0, 1)$에는 최댓값이 없으므로 (6)에 의해 극점은 $0$뿐입니다. $1$에 아무리 가까운 점 $x < 1$을 잡아도 $x$와 $1$ 사이에 $[0, 1)$의 점이 더 있어서 $x$는 두 점 사이에 놓입니다.
:::

:::check[극점의 볼록 결합]
$x$가 $K$의 극점이고 $x = \tfrac{1}{3}p + \tfrac{2}{3}q + 0 \cdot r$이며 $p, q, r \in K$입니다. $p$, $q$, $r$에 대해 무엇을 말할 수 있습니까?

---

(3)에 의해 $p = q = x$입니다. $r$의 계수는 $0$이므로 $r$에 대해서는 $K$의 점이라는 것 말고는 알 수 있는 것이 없습니다.
:::
