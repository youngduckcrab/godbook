---
title: 극점의 예
title_en: Examples of Extreme Points
aliases: [극점의 예시, 닫혀 있지 않은 극점 집합, examples of extreme points]
kind: proposition
field: convex-geometry
msc: ["52A20"]
level: undergrad
summary: 정육면체를 일반화한 상자의 극점은 성분이 모두 0 이거나 1 인 점이고, 닫힌 공의 극점은 구면의 점 전체이다. 3 차원 공간의 원과 두 점의 볼록 껍질은 콤팩트 볼록집합이지만 극점 전체의 집합이 닫혀 있지 않다는 것을 증명하고, 차원이 2 이상인 공간의 반공간과 초평면에는 극점이 없다는 것을 보인다.
requires: [set-operations, finite-set, order-properties-of-reals, maximum-of-finite-set, real-function-space, linear-map, standard-basis, inner-product-space, standard-inner-product, norm-in-inner-product-space, open-ball, euclidean-metric-on-rn, interior-and-closure, closure-in-a-metric-space, closed-set, open-and-closed-sets-of-reals, continuity-criteria, continuity-of-maps-into-rn, compact-space, heine-borel-in-rn, square-root-exists, half-space, convex-set, convex-hull-of-a-set, convex-hull-of-compact-set, extreme-point, krein-milman-theorem-in-rn]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "2.3 Vertices, Extremal Points and Krein and Milman's Theorem, Definition 2.4 뒤의 문단, p.16, Figure 2.2, p.17; 4.1 Polyhedra, H-Polytopes and V-Polytopes, 표준 n-cube 를 정하는 문단, pp.45–46"
    checked: original
    note: "출처는 전체 공간의 차원이 3 이상이면 콤팩트 볼록집합의 극점 전체의 집합이 닫혀 있지 않을 수 있다고 적고 예는 들지 않는다. (3)이 그런 집합의 예이고 증명은 이 사이트가 썼다. 출처의 Figure 2.2 는 포물선의 호와 선분으로 둘러싸인 집합에서 호의 점이 모두 극점이라는 그림이다. (2)의 닫힌 공처럼 극점이 무한히 많은 예이다. 구간의 극점이 두 끝점이라는 것도 p.16 에 있고, 확인 질문 '직선 위의 반공간'은 끝점이 하나인 경우이다. 4.1절의 표준 n-cube 는 성분의 절댓값이 모두 1 이하인 점의 집합이고, (1)의 상자와 같은 종류의 집합이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle x, y \rangle$와 [[norm-in-inner-product-space|노름]] $\lVert x \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]와 그 거리위상을 준다. $x \in \mathbb{R}^n$의 $k$에서의 값은 $x_k$이고 $e_k$는 [[standard-basis|표준기저]]의 것이다. 볼록집합은 [[convex-set]]의 것이고, 볼록 껍질 $\operatorname{conv} S$는 [[convex-hull-of-a-set|부분집합의 볼록 껍질]], 극점 전체의 집합 $\operatorname{ext} K$는 [[extreme-point|볼록집합의 극점]]의 것이다. 콤팩트 부분집합은 [[compact-space]]의 것이고, 닫힌 공 $C(p, r)$는 [[open-ball]]의 것이다. 다음이 성립한다.

1. (상자) $K$를 모든 $k \in \{1, \dots, n\}$에서 $0 \le x_k \le 1$인 $x \in \mathbb{R}^n$ 전체의 집합이라 하고, $E$를 모든 $k$에서 $x_k = 0$이거나 $x_k = 1$인 $x \in \mathbb{R}^n$ 전체의 집합이라 하자. $K$는 콤팩트 볼록집합이고 $\operatorname{ext} K = E$, $K = \operatorname{conv} E$이다. 예컨대 $n = 2$이면 극점은 $(0, 0)$, $(1, 0)$, $(0, 1)$, $(1, 1)$이다.
2. (닫힌 공) $p \in \mathbb{R}^n$이고 $r > 0$이면 $\operatorname{ext} C(p, r) = \{x \in \mathbb{R}^n : \lVert x - p \rVert = r\}$이다.
3. (극점 전체의 집합이 닫혀 있지 않은 예) $\mathbb{R}^3$에서
   $$
   \begin{aligned}
   P &= \{x \in \mathbb{R}^3 : x_3 = 0, \\
   &\qquad (x_1 - 1)^2 + x_2^2 = 1\}, \\
   S &= P \cup \{e_3, -e_3\}, \\
   K &= \operatorname{conv} S
   \end{aligned}
   $$
   로 두자. $K$는 콤팩트 볼록집합이고 $0_{\mathbb{R}^3} \in P$이며 $\operatorname{ext} K = S - \{0_{\mathbb{R}^3}\}$이다. $\operatorname{ext} K$는 $\mathbb{R}^3$의 닫힌집합이 아니다.
4. (극점이 없거나 하나인 닫힌 볼록집합)
   - (i) $n \ge 2$이면 $\mathbb{R}^n$의 초평면과 닫힌 반공간([[half-space|초평면과 반공간]])에는 극점이 없다.
   - (ii) 모든 $k \in \{1, \dots, n\}$에서 $x_k \ge 0$인 $x \in \mathbb{R}^n$ 전체의 집합은 닫힌 볼록집합이고 그 극점은 $0_{\mathbb{R}^n}$ 하나이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product $\langle x, y \rangle$, the norm $\lVert x \rVert$, the Euclidean metric and its metric topology. The value of $x \in \mathbb{R}^n$ at $k$ is $x_k$, and $e_k$ belongs to the standard basis. Convex sets, the convex hull $\operatorname{conv} S$, the set $\operatorname{ext} K$ of all extreme points, compact subsets and closed balls $C(p, r)$ are as in the entries on these notions. The following hold.

1. (Box) Let $K$ be the set of all $x \in \mathbb{R}^n$ with $0 \le x_k \le 1$ for all $k \in \{1, \dots, n\}$, and let $E$ be the set of all $x \in \mathbb{R}^n$ such that for every $k$, $x_k = 0$ or $x_k = 1$. Then $K$ is a compact convex set, $\operatorname{ext} K = E$ and $K = \operatorname{conv} E$. For example, if $n = 2$, the extreme points are $(0, 0)$, $(1, 0)$, $(0, 1)$, $(1, 1)$.
2. (Closed ball) If $p \in \mathbb{R}^n$ and $r > 0$, then $\operatorname{ext} C(p, r) = \{x \in \mathbb{R}^n : \lVert x - p \rVert = r\}$.
3. (An example where the set of extreme points is not closed) In $\mathbb{R}^3$ let
   $$
   \begin{aligned}
   P &= \{x \in \mathbb{R}^3 : x_3 = 0, \\
   &\qquad (x_1 - 1)^2 + x_2^2 = 1\}, \\
   S &= P \cup \{e_3, -e_3\}, \\
   K &= \operatorname{conv} S.
   \end{aligned}
   $$
   Then $K$ is a compact convex set, $0_{\mathbb{R}^3} \in P$ and $\operatorname{ext} K = S - \{0_{\mathbb{R}^3}\}$. The set $\operatorname{ext} K$ is not closed in $\mathbb{R}^3$.
4. (Closed convex sets with no extreme point or exactly one)
   - (i) If $n \ge 2$, then hyperplanes and closed half-spaces of $\mathbb{R}^n$ have no extreme points.
   - (ii) The set of all $x \in \mathbb{R}^n$ with $x_k \ge 0$ for all $k \in \{1, \dots, n\}$ is a closed convex set, and its only extreme point is $0_{\mathbb{R}^n}$.
:::

## 직관

극점의 집합은 모양에 따라 아주 다르게 생겼습니다. 상자처럼 평평한 면으로 둘러싸인 집합에서는 꼭짓점만 극점이고, 공처럼 어디에서나 둥근 집합에서는 겉면의 점이 모두 극점입니다.

(3)의 집합은 접시 하나를 두 점으로 위아래에서 잡아당긴 모양입니다. 접시의 테두리가 원 $P$이고, 두 점 $e_3$과 $-e_3$은 테두리의 한 점인 원점의 바로 위와 아래에 있습니다. 원점은 테두리의 점이지만 두 점을 잇는 선분의 한가운데이기도 하므로 극점이 되지 못합니다. 테두리의 다른 점들은 그대로 극점으로 남습니다. 그래서 테두리를 따라 원점으로 다가가면 극점들이 극점이 아닌 점으로 다가갑니다.

이 때문에 "극점들의 극한은 극점이다"라고 생각하면 안 됩니다. 크레인–밀만 정리의 등식 $K = \operatorname{conv}(\operatorname{ext} K)$는 $\operatorname{ext} K$가 닫혀 있는지와 상관없이 성립합니다.

## 증명

:::idea
(1)은 $0 < x_k < 1$인 성분이 있으면 그 성분만 양쪽으로 움직일 수 있다는 것이다. (2)는 평행사변형 법칙이다. (3)에서는 $S$의 점마다 그 점에서만 최댓값을 갖는 선형함수를 찾는다. 원점에서는 그런 함수를 찾을 수 없고, 원점은 $e_3$과 $-e_3$의 중점이다.
:::

:::hint
(3)에서 $P$의 점 $w \ne 0_{\mathbb{R}^3}$에는 원의 중심 $e_1$에서 $w$를 향하는 벡터 $w - e_1$로 정한 함수 $\langle w - e_1, x \rangle$를 써 보세요. $e_3$과 $-e_3$에서 이 함수의 값은 얼마입니까?
:::

:::proof
**(1)의 증명.** $x$에서의 값이 $x_k$인 함수는 선형사상이고 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 연속이다. $K$는 이 함수들에 의한 $[0, 1]$의 역상 $n$개의 교집합이므로, 볼록집합의 (4)와 (2)의 (iii), (ii)에 의해 볼록이고, [[open-and-closed-sets-of-reals|실수의 열린집합과 닫힌집합의 예]]의 (2), [[continuity-criteria|연속의 판정]]의 (1), [[closed-set|위상공간의 닫힌집합]]의 (2)에 의해 닫힌집합이다. 모든 $x \in K$에서 $|x_k| \le 1$이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (2)와 (3)에 의해 $K$는 콤팩트이다.

$x \in E$이고 $v \in \mathbb{R}^n$, $x + v, x - v \in K$라 하자. $x_k = 1$이면 $1 + v_k \le 1$, $1 - v_k \le 1$이므로 $v_k = 0$이고, $x_k = 0$이면 $v_k \ge 0$, $-v_k \ge 0$이므로 $v_k = 0$이다. 따라서 $v = 0_{\mathbb{R}^n}$이고 극점의 (1)의 (c)에 의해 $x \in \operatorname{ext} K$이다. 거꾸로 $x \in K$, $x \notin E$이면 $0 < x_k < 1$인 $k$가 있다. $s = \min\{x_k, 1 - x_k\} > 0$, $v = se_k$로 두면 $x + v$와 $x - v$는 $k$에서의 값만 $x$와 다르고 그 값이 $0$ 이상 $1$ 이하이므로 $K$에 든다. $v \ne 0_{\mathbb{R}^n}$이므로 $x$는 극점이 아니다. 끝으로 [[krein-milman-theorem-in-rn|크레인–밀만 정리]]의 (1)에 의해 $K = \operatorname{conv} E$이다.

**(2)의 증명.** $C(p, r)$는 볼록집합의 (3)에 의해 볼록이다. $\lVert x - p \rVert = r$이고 $x + v, x - v \in C(p, r)$라 하자. $w = x - p$로 두면 노름의 (7)에 의해
$$
\begin{aligned}
2r^2 + 2\lVert v \rVert^2 &= \lVert w + v \rVert^2 + \lVert w - v \rVert^2 \\
&\le 2r^2
\end{aligned}
$$
이므로 $\lVert v \rVert = 0$이고 $v = 0_{\mathbb{R}^n}$이다. 따라서 $x$는 극점이다. $\lVert x - p \rVert < r$이면 $x$는 열린 공 $B(p, r) \subseteq C(p, r)$의 점이고, 열린 공은 열린집합이므로 [[interior-and-closure|내부와 폐포]]의 2에 의해 $x \in \operatorname{Int} C(p, r)$이다. 극점의 (7)에 의해 $x$는 극점이 아니다.

**(3)의 증명.** $x$에서의 값이 $x_3$인 함수와 $(x_1 - 1)^2 + x_2^2$인 함수는 ℝᵐ 값 함수의 연속의 (4)의 (i)과 (2)에 의해 연속이다. $P$는 $\{0\}$과 $\{1\}$의 역상의 교집합이므로 (1)에서와 같은 까닭으로 닫힌집합이다. $x \in P$이면 $|x_1 - 1| \le 1$, $|x_2| \le 1$이므로 모든 $k$에서 $|x_k| \le 2$이고, 하이네–보렐 정리의 (2)와 (3)에 의해 $P$는 콤팩트이다. [[compact-space|열린 덮개와 콤팩트 공간]]의 (8)의 (ii)와 (6)에 의해 $S$는 콤팩트이고, [[convex-hull-of-compact-set|콤팩트 집합과 열린집합의 볼록 껍질]]의 (1)에 의해 $K$는 콤팩트이다. $K$는 볼록 껍질의 (2)의 (i)에 의해 볼록이다. $(0 - 1)^2 + 0 = 1$이므로 $0_{\mathbb{R}^3} \in P$이다.

극점의 (5)의 (i)에 의해 $\operatorname{ext} K \subseteq S$이다. $0_{\mathbb{R}^3} = \tfrac{1}{2}\bigl(e_3 + (-e_3)\bigr)$이고 $e_3, -e_3 \in K$, $e_3 \ne -e_3$이므로 극점의 (1)의 (b)에 의해 $0_{\mathbb{R}^3} \notin \operatorname{ext} K$이다. $S$의 나머지 점이 극점임을 극점의 (5)의 (ii)로 보인다. 고정한 $c \in \mathbb{R}^3$에 대하여 $x$에서의 값이 $\langle c, x \rangle$인 함수는 [[inner-product-space|내적과 내적공간]]의 (1)에 의해 선형사상이다.

- $e_3$에는 $\langle e_3, x \rangle = x_3$을 쓴다. 값은 $e_3$에서 $1$, $-e_3$에서 $-1$, $P$의 점에서 $0$이다. $-e_3$에는 $\langle -e_3, x \rangle = -x_3$을 쓴다.
- $w \in P$, $w \ne 0_{\mathbb{R}^3}$이라 하고 $c = w - e_1$로 두자. $w \in P$이므로 $\lVert c \rVert = 1$이다. $x \in P$이면 $\lVert x - e_1 \rVert = 1$이고, 노름의 (5)에 의해
  $$
  \begin{aligned}
  \lVert w - x \rVert^2 &= \lVert c - (x - e_1) \rVert^2 \\
  &= 2 - 2\langle c, x - e_1 \rangle
  \end{aligned}
  $$
  이다. 따라서
  $$
  \langle c, x \rangle = \langle c, e_1 \rangle + 1 - \tfrac{1}{2}\lVert w - x \rVert^2
  $$
  이고, $x \in P$, $x \ne w$이면 $\langle c, x \rangle < \langle c, w \rangle$이다. $\langle c, w \rangle = \langle c, e_1 \rangle + 1 = (w_1 - 1) + 1 = w_1$이다. $w_1^2 + w_2^2 = 2w_1$이고 왼쪽은 $w \ne 0_{\mathbb{R}^3}$이므로 양수여서 $w_1 > 0$이다. $c$의 $3$에서의 값은 $0$이므로 $\langle c, e_3 \rangle = \langle c, -e_3 \rangle = 0 < \langle c, w \rangle$이다.

그러므로 $\operatorname{ext} K = S - \{0_{\mathbb{R}^3}\}$이다. $\operatorname{ext} K$가 닫힌집합이 아님을 보인다. $r > 0$이라 하고 $\delta = \min\bigl\{1, \tfrac{r^2}{4}\bigr\}$로 두자. $0 < \delta \le 1$이므로 $2\delta - \delta^2 > 0$이고 [[square-root-exists|제곱근의 존재]]의 (1)에 의해 $w = \bigl(\delta, \sqrt{2\delta - \delta^2}, 0\bigr)$이 정해진다. $(\delta - 1)^2 + 2\delta - \delta^2 = 1$이므로 $w \in P$이고 $w \ne 0_{\mathbb{R}^3}$이며
$$
\lVert w \rVert^2 = \delta^2 + 2\delta - \delta^2 = 2\delta < r^2
$$
이다. 곧 모든 $r > 0$에서 $B(0_{\mathbb{R}^3}, r)$에 $\operatorname{ext} K$의 점이 있으므로 [[closure-in-a-metric-space|거리공간의 폐포·내부·경계·집적점]]의 (1)에 의해 $0_{\mathbb{R}^3}$은 $\operatorname{ext} K$의 폐포에 든다. $0_{\mathbb{R}^3} \notin \operatorname{ext} K$이므로 내부와 폐포의 3에 의해 $\operatorname{ext} K$는 닫힌집합이 아니다.

**(4)의 증명.** (i) $a \in \mathbb{R}^n$, $a \ne 0_{\mathbb{R}^n}$이라 하자. $n \ge 2$이므로 $\langle a, v \rangle = 0$이고 $v \ne 0_{\mathbb{R}^n}$인 $v$가 있다. $a_1 = a_2 = 0$이면 $v = e_1$로, 아니면 $v = a_2 e_1 - a_1 e_2$로 두면 된다. $x$가 초평면 $H(a, \beta)$나 닫힌 반공간 $\{x : \langle a, x \rangle \le \beta\}$의 점이면 $\langle a, x + v \rangle = \langle a, x - v \rangle = \langle a, x \rangle$이므로 $x + v$와 $x - v$도 같은 집합에 든다. 극점의 (1)의 (c)에 의해 $x$는 극점이 아니다.

(ii) 이 집합 $K$는 닫힌 반공간 $\{x : \langle -e_k, x \rangle \le 0\}$ $n$개의 교집합이므로 닫힌 볼록집합이다. $v, -v \in K$이면 모든 $k$에서 $v_k \ge 0$, $-v_k \ge 0$이므로 $v = 0_{\mathbb{R}^n}$이고, $0_{\mathbb{R}^n}$은 극점이다. $x \in K$, $x \ne 0_{\mathbb{R}^n}$이면 $x + x = 2x$와 $x - x = 0_{\mathbb{R}^n}$이 $K$에 들고 $x \ne 0_{\mathbb{R}^n}$이므로 $x$는 극점이 아니다.
:::

## 예시와 반례

:::example[정육면체의 모서리 위의 점과 면 위의 점]
$n = 3$인 (1)의 상자에서 $x = \bigl(1, \tfrac{1}{2}, 0\bigr)$은 모서리 위의 점입니다. 둘째 성분만 양쪽으로 $\tfrac{1}{2}$까지 움직일 수 있고, 양 끝은 극점 $(1, 0, 0)$과 $(1, 1, 0)$입니다. $\bigl(1, \tfrac{1}{2}, \tfrac{1}{3}\bigr)$은 면 위의 점이고 두 성분을 움직일 수 있습니다. 두 점 모두 내부의 점이 아니지만 극점도 아닙니다.
:::

:::example[원점에 다가가는 극점들]
(3)에서 $w = \bigl(\tfrac{1}{5}, \tfrac{3}{5}, 0\bigr)$은 $\tfrac{16}{25} + \tfrac{9}{25} = 1$이므로 $P$의 점이고 극점입니다. $\bigl(\tfrac{1}{25}, \tfrac{7}{25}, 0\bigr)$도 $\tfrac{576}{625} + \tfrac{49}{625} = 1$이므로 극점이고 원점에 더 가깝습니다. 이렇게 원점에 다가가는 극점은 얼마든지 있지만 원점은 극점이 아닙니다.
:::

:::counterexample[두 점을 원의 중심 위아래로 옮긴 집합]
(3)에서 두 점을 $e_1 + e_3$과 $e_1 - e_3$으로 바꾸어 원의 중심 $e_1$ 위아래에 놓으면 사정이 다릅니다. 이때 두 점의 중점은 원의 중심이고 원 위의 점이 아닙니다. $P$의 모든 점 $w$에서 $c = w - e_1$로 두면 $\langle c, e_1 + e_3 \rangle = \langle c, e_1 - e_3 \rangle = \langle c, e_1 \rangle < \langle c, w \rangle$이므로 원점도 극점이고, 극점 전체의 집합은 원과 두 점의 합집합으로 닫힌집합입니다.
:::

## 확인 질문

:::check[대각선으로 자른 정사각형]
$n = 2$인 (1)의 정사각형 $K$에서 $x_1 + x_2 \le 1$인 점만 남기면 극점은 무엇입니까?

---

$(0, 0)$, $(1, 0)$, $(0, 1)$입니다. 남은 집합은 이 세 점의 볼록 껍질이고, 세 점은 기하적으로 독립이므로 극점의 (5)의 (iii)을 쓸 수 있습니다. $(1, 1)$은 잘려 나갔고, 자른 선 위의 다른 점들은 $(1, 0)$과 $(0, 1)$ 사이에 놓이므로 극점이 아닙니다.
:::

:::check[직선 위의 반공간]
(4)의 (i)에서 $n \ge 2$라는 가정을 빼고 $n = 1$로 두면 닫힌 반공간의 극점은 어떻게 됩니까?

---

극점이 하나 있습니다. $\mathbb{R}^1$의 닫힌 반공간은 $\{te_1 : t \le \gamma\}$나 $\{te_1 : t \ge \gamma\}$의 꼴이고, 극점의 (6)과 (8)에 의해 극점은 $\gamma e_1$뿐입니다. $\langle a, v \rangle = 0$인 $v \ne 0_{\mathbb{R}^1}$이 없어서 증명의 $v$를 잡을 수 없습니다.
:::
