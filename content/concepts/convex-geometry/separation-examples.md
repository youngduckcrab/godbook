---
title: 분리 정리의 예
title_en: Examples for the Separation Theorems
aliases: [분리와 받침 초평면의 예, examples of separating hyperplanes, examples of supporting hyperplanes]
kind: proposition
field: convex-geometry
msc: ["52A20"]
level: undergrad
summary: 삼각형과 점을 엄격하게 분리하는 벡터를 가장 가까운 점으로 계산하고, 열린 원판과 반평면처럼 분리되지만 엄격하게는 분리되지 않는 경우를 본다. 정사각형의 모서리와 변에서 받침 초평면을 모두 구하고, 닫힌 공의 받침 초평면이 점마다 하나라는 것을 보인다. 구면과 그 중심은 분리되지 않는다.
requires: [set, subset, function, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, projection-onto-a-closed-convex-set, half-space, supporting-hyperplane-theorem, cauchy-schwarz-inequality, heine-borel-in-rn, compact-space]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "2.3 Vertices, Extremal Points and Krein and Milman's Theorem, Definition 2.2 뒤의 문단 p.15, Figure 2.1, Definition 2.3 과 뒤의 문단 p.16; 3.1 Separation Theorems and Farkas Lemma, 첫 문단, p.23"
    checked: original
    note: "출처는 받침 초평면이 볼록이 아니면 없을 수 있고, 하나가 아닐 수 있다고 적으며, 경계점에서 받침 초평면이 하나뿐이면 그 점을 매끄럽다(smooth)고 하고, 받침 초평면 전체의 교집합이 한 점이면 꼭짓점(vertex)이라 한다. (3)의 모서리는 출처의 뜻으로 꼭짓점이고, (3)의 (ii)의 점과 (4)의 점은 매끄러운 점이다. Figure 2.1 은 모서리의 점에서 받침 직선이 여럿인 그림이다. 3.1절의 첫 문단은 서로소인 두 볼록집합이 두 열린 반평면에 하나씩 들지 않을 수 있다고 적고, (2)의 두 집합이 그런 쌍이다."
  - ref: habring-convex-optimization
    loc: "2.1 convex sets, Figure 2.3, p.19"
    checked: original
    note: "볼록이 아니면 분리가 안 될 수 있다는 그림이 있다. (5)는 그런 집합의 예이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle x, y \rangle$와 [[norm-in-inner-product-space|노름]] $\lVert x \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]와 그 거리위상을 준다. 닫힌 공 $C(p, r)$와 열린 공 $B(p, r)$는 [[open-ball]]의 것이다. $\operatorname{near}_K(x)$는 [[projection-onto-a-closed-convex-set|닫힌 볼록집합으로의 사영]]의 것이고, "분리한다"와 "엄격하게 분리한다"는 [[half-space|초평면과 반공간]]의 것이며, 받침 초평면은 [[supporting-hyperplane-theorem|받침 초평면 정리]]의 것이다. 다음이 성립한다.

1. (삼각형과 점) $\mathbb{R}^2$에서 $T = \{y : y_1 \ge 0,\ y_2 \ge 0,\ y_1 + y_2 \le 1\}$이고 $x = (1, 2)$라 하자. $\operatorname{near}_T(x) = (0, 1)$이고, $a = (1, 1)$은 $T$와 $\{x\}$를 엄격하게 분리하며, 모든 $y \in T$에서 $\langle a, y \rangle \le 1 < 3 = \langle a, x \rangle$이다.
2. (엄격하지 않은 분리) $\mathbb{R}^2$에서 $e_1 = (1, 0)$은 $B(0_{\mathbb{R}^2}, 1)$과 $\{y : y_1 \ge 1\}$을 분리하고, 두 집합은 서로소이다. 그러나 두 집합을 엄격하게 분리하는 벡터는 없다.
3. (정사각형의 받침 초평면) $\mathbb{R}^2$에서 $Q = \{x : 0 \le x_1 \le 1,\ 0 \le x_2 \le 1\}$이고 $a \ne 0_{\mathbb{R}^2}$이라 하자.
   - (i) 모든 $x \in Q$에서 $\langle a, x \rangle \le \langle a, (1, 1) \rangle$인 것은 정확히 $a_1 \ge 0$이고 $a_2 \ge 0$일 때이다.
   - (ii) $0 < s < 1$이면, 모든 $x \in Q$에서 $\langle a, x \rangle \le \langle a, (1, s) \rangle$인 것은 정확히 $a_1 > 0$이고 $a_2 = 0$일 때이다.
4. (닫힌 공의 받침 초평면) $p, z \in \mathbb{R}^n$, $r > 0$이고 $\lVert z - p \rVert = r$라 하자. $a \in \mathbb{R}^n$이 영벡터가 아닐 때, 모든 $x \in C(p, r)$에서 $\langle a, x \rangle \le \langle a, z \rangle$인 것은 정확히 $a = s(z - p)$인 실수 $s > 0$이 있을 때이다. 따라서 $C(p, r)$의 $z$에서의 받침 초평면은 하나뿐이고 $H(z - p, \langle z - p, z \rangle)$이다.
5. (볼록이 아닌 집합) $S = \{x \in \mathbb{R}^n : \lVert x \rVert = 1\}$과 $\{0_{\mathbb{R}^n}\}$은 서로소인 콤팩트 집합이지만, $S$와 $\{0_{\mathbb{R}^n}\}$을 분리하는 벡터는 없고 $\{0_{\mathbb{R}^n}\}$과 $S$를 분리하는 벡터도 없다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product $\langle x, y \rangle$, the norm $\lVert x \rVert$, and the euclidean metric with its metric topology. The closed ball $C(p, r)$ and the open ball $B(p, r)$ are as in the entry on open balls, $\operatorname{near}_K(x)$ is as in the entry on projection onto a closed convex set, "separates" and "strictly separates" are as in the entry on hyperplanes and half-spaces, and supporting hyperplanes are as in the entry on the supporting hyperplane theorem. The following hold.

1. (A triangle and a point) In $\mathbb{R}^2$ let $T = \{y : y_1 \ge 0,\ y_2 \ge 0,\ y_1 + y_2 \le 1\}$ and $x = (1, 2)$. Then $\operatorname{near}_T(x) = (0, 1)$, the vector $a = (1, 1)$ strictly separates $T$ and $\{x\}$, and $\langle a, y \rangle \le 1 < 3 = \langle a, x \rangle$ for all $y \in T$.
2. (Separation that is not strict) In $\mathbb{R}^2$ the vector $e_1 = (1, 0)$ separates $B(0_{\mathbb{R}^2}, 1)$ and $\{y : y_1 \ge 1\}$, and the two sets are disjoint. But no vector strictly separates them.
3. (Supporting hyperplanes of a square) In $\mathbb{R}^2$ let $Q = \{x : 0 \le x_1 \le 1,\ 0 \le x_2 \le 1\}$ and $a \ne 0_{\mathbb{R}^2}$.
   - (i) $\langle a, x \rangle \le \langle a, (1, 1) \rangle$ for all $x \in Q$ if and only if $a_1 \ge 0$ and $a_2 \ge 0$.
   - (ii) If $0 < s < 1$, then $\langle a, x \rangle \le \langle a, (1, s) \rangle$ for all $x \in Q$ if and only if $a_1 > 0$ and $a_2 = 0$.
4. (Supporting hyperplanes of a closed ball) Let $p, z \in \mathbb{R}^n$, $r > 0$ and $\lVert z - p \rVert = r$. For nonzero $a \in \mathbb{R}^n$, we have $\langle a, x \rangle \le \langle a, z \rangle$ for all $x \in C(p, r)$ if and only if $a = s(z - p)$ for some real number $s > 0$. Hence $C(p, r)$ has exactly one supporting hyperplane at $z$, namely $H(z - p, \langle z - p, z \rangle)$.
5. (Sets that are not convex) $S = \{x \in \mathbb{R}^n : \lVert x \rVert = 1\}$ and $\{0_{\mathbb{R}^n}\}$ are disjoint compact sets, but no vector separates $S$ and $\{0_{\mathbb{R}^n}\}$, and no vector separates $\{0_{\mathbb{R}^n}\}$ and $S$.
:::

## 직관

(3)과 (4)는 뾰족한 점과 매끄러운 점의 차이를 보여 줍니다. 정사각형의 모서리에서는 바닥을 기울일 여유가 있어서 받침 초평면이 여럿입니다. 모서리에 닿는 두 변의 바깥 방향 $(1, 0)$과 $(0, 1)$, 그리고 그 사이의 모든 방향이 답입니다. 변의 안쪽 점과 공의 경계점에서는 그런 여유가 없어 초평면이 하나로 정해집니다.

(5)에서 구면 $S$는 원점을 사방에서 둘러싸고 있습니다. 어느 방향으로 보아도 원점보다 앞에 있는 점과 뒤에 있는 점이 $S$에 있으므로 원점을 한쪽으로 떼어 낼 수 없습니다. $n = 1$이면 $S$는 두 점 $e_1$, $-e_1$이고 까닭은 같습니다.

## 증명

:::idea
(1)은 가장 가까운 점의 판정에 넣어 본다. (2)는 두 집합에 거리가 얼마든지 작은 점의 쌍이 있다는 것을 쓴다. (3)은 정사각형의 점 몇 개를 넣어 필요한 조건을 얻는다. (4)는 $a$ 방향으로 가장 멀리 나아간 공의 점을 넣고 코시–슈바르츠 부등식의 등호 조건을 쓴다.
:::

:::hint
(4)에서 $x = p + r\lVert a \rVert^{-1}a$를 넣으면 $\langle a, z - p \rangle \ge r\lVert a \rVert$입니다. 코시–슈바르츠 부등식은 $\langle a, z - p \rangle$에 대해 무엇이라고 말합니까?
:::

:::proof
**(1)의 증명.** $T$는 닫힌 반공간 세 개의 교집합이므로 초평면과 반공간의 (1)에 의해 닫힌 볼록집합이다. $w = (0, 1) \in T$이고 $x - w = (1, 1)$이다. $y \in T$이면 $\langle x - w, y - w \rangle = y_1 + y_2 - 1 \le 0$이므로 닫힌 볼록집합으로의 사영의 (2)에 의해 $w = \operatorname{near}_T(x)$이다. $\langle a, y \rangle = y_1 + y_2 \le 1$이고 $\langle a, x \rangle = 3$이다.

**(2)의 증명.** $x \in B(0_{\mathbb{R}^2}, 1)$이면 $x_1 \le |x_1| \le \lVert x \rVert < 1$이다. 따라서 두 집합은 서로소이고 $e_1$이 분리한다. $0 < \varepsilon < 1$이면 $(1 - \varepsilon, 0)$은 앞의 집합에, $(1, 0)$은 뒤의 집합에 들고 둘 사이의 거리는 $\varepsilon$이므로, 초평면과 반공간의 (4)의 (ii)에 의해 엄격하게 분리하는 벡터는 없다.

**(3)의 증명.** (i) $a_1, a_2 \ge 0$이면 $x \in Q$에서 $a_1 x_1 + a_2 x_2 \le a_1 + a_2$이다. 거꾸로 부등식이 모든 $x \in Q$에서 성립하면 $x = (0, 1)$과 $x = (1, 0)$에서 차례로 $a_1 \ge 0$, $a_2 \ge 0$을 얻는다.

(ii) $a_1 > 0$, $a_2 = 0$이면 $x \in Q$에서 $a_1 x_1 \le a_1$이다. 거꾸로 부등식이 모든 $x \in Q$에서 성립하면 $x = (1, 1)$에서 $a_2(1 - s) \le 0$, $x = (1, 0)$에서 $-a_2 s \le 0$이므로 $a_2 = 0$이다. $x = (0, s)$에서 $a_1 \ge 0$이고, $a \ne 0_{\mathbb{R}^2}$이므로 $a_1 > 0$이다.

**(4)의 증명.** $a = s(z - p)$이고 $s > 0$이라 하자. $x \in C(p, r)$이면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해
$$
\begin{aligned}
\langle a, x - p \rangle &\le s\lVert z - p \rVert \lVert x - p \rVert \le sr^2 \\
&= \langle a, z - p \rangle
\end{aligned}
$$
이므로 $\langle a, x \rangle \le \langle a, z \rangle$이다. 거꾸로 모든 $x \in C(p, r)$에서 $\langle a, x \rangle \le \langle a, z \rangle$라 하자. $x = p + r\lVert a \rVert^{-1}a$는 $C(p, r)$의 점이므로 $r\lVert a \rVert = \langle a, x - p \rangle \le \langle a, z - p \rangle$이다. 코시–슈바르츠 부등식의 (2)에 의해 $\langle a, z - p \rangle \le \lVert a \rVert \lVert z - p \rVert = r\lVert a \rVert$이므로 등호가 성립하고, $z - p \ne 0_{\mathbb{R}^n}$이므로 같은 항목의 (3)에 의해 $s = \langle a, z - p \rangle \lVert z - p \rVert^{-2}$에 대하여 $a = s(z - p)$이다. $\langle a, z - p \rangle = r\lVert a \rVert > 0$이므로 $s > 0$이다.

$z \in C(p, r)$이므로 $z$는 $C(p, r)$의 폐포의 점이고, $z$에서의 받침 초평면은 위의 $a$에 대한 $H(a, \langle a, z \rangle)$들이다. $a = s(z - p)$이면 초평면과 반공간의 (2)에 의해 이것은 $H(z - p, \langle z - p, z \rangle)$와 같다.

**(5)의 증명.** $S$는 닫힌 볼록집합으로의 사영의 (5)의 (i)에 의해 닫힌집합이고 $C(0_{\mathbb{R}^n}, 1)$의 부분집합이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이다. [[compact-space|열린 덮개와 콤팩트 공간]]의 (8)의 (ii)에 의해 한 점 집합도 콤팩트이다. $\lVert 0_{\mathbb{R}^n} \rVert = 0 \ne 1$이므로 둘은 서로소이다. $a \ne 0_{\mathbb{R}^n}$이라 하고 $u = \lVert a \rVert^{-1}a$로 두면 $u, -u \in S$이고
$$
\langle a, -u \rangle < 0 = \langle a, 0_{\mathbb{R}^n} \rangle < \langle a, u \rangle
$$
이다. 오른쪽 부등식 때문에 $a$는 $S$와 $\{0_{\mathbb{R}^n}\}$을 분리하지 않고, 왼쪽 부등식 때문에 $\{0_{\mathbb{R}^n}\}$과 $S$를 분리하지 않는다.
:::

## 예시와 반례

:::example[중심이 원점인 원의 접선]
$\mathbb{R}^2$에서 $p = 0_{\mathbb{R}^2}$, $r = 5$, $z = (3, 4)$이면 (4)의 받침 초평면은 $H(z, \langle z, z \rangle)$, 곧 직선 $3x_1 + 4x_2 = 25$입니다. 이것은 $z$에서 원 $x_1^2 + x_2^2 = 25$에 그은 접선입니다.
:::

:::counterexample[원의 일부만 남긴 집합]
(5)에서 $S$ 대신 $S' = \{x \in \mathbb{R}^2 : \lVert x \rVert = 1,\ x_1 > 0\}$을 보면 $S'$도 볼록이 아니지만 $(1, 0)$이 $\{0_{\mathbb{R}^2}\}$과 $S'$을 분리합니다. 볼록이 아니라고 해서 늘 분리되지 않는 것은 아닙니다. 볼록이 아니면 분리된다는 보장이 없을 뿐입니다.
:::

## 확인 질문

:::check[모서리의 받침 초평면이 주는 교집합]
(3)의 (i)의 모든 $a$에 대한 닫힌 반공간 $\{x : \langle a, x \rangle \le \langle a, (1, 1) \rangle\}$의 교집합은 무엇입니까?

---

$\{x : x_1 \le 1,\ x_2 \le 1\}$입니다. $a = (1, 0)$과 $a = (0, 1)$이 이 두 부등식을 주고, $a_1, a_2 \ge 0$인 다른 $a$의 부등식은 이 둘에 $0$ 이상인 수를 곱해 더한 것입니다. 정사각형보다 큰 집합입니다. 나머지 두 부등식은 다른 점에서의 받침 초평면이 줍니다.
:::

:::check[분리하는 벡터를 모두 구하기]
(2)의 두 집합을 분리하는 벡터는 $e_1$의 양수배뿐입니까?

---

그렇습니다. $a$가 두 집합을 분리하면 $(1, 0)$이 뒤의 집합의 점이므로 모든 $x \in B(0_{\mathbb{R}^2}, 1)$에서 $\langle a, x \rangle \le \langle a, (1, 0) \rangle = a_1$입니다. $0 < t < 1$일 때 $x = t\lVert a \rVert^{-1}a$를 넣으면 $t\lVert a \rVert \le a_1$이고, $t$는 $1$에 얼마든지 가까이 잡을 수 있으므로 $\lVert a \rVert \le a_1$입니다. 따라서 $a_2 = 0$이고 $a_1 > 0$입니다.
:::
