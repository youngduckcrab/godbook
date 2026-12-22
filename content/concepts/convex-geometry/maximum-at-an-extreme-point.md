---
title: 극점에서의 최댓값
title_en: Maximum at an Extreme Point
aliases: [극점에서 최대, 선형함수의 최댓값과 극점, linear function attains its maximum at an extreme point]
kind: corollary
field: convex-geometry
msc: ["52A20", "90C05"]
level: undergrad
summary: 공집합이 아닌 콤팩트 볼록집합 위에서 선형함수는 어떤 극점에서 최댓값을 갖고, 최댓값을 갖는 점들은 정확히 최댓값을 갖는 극점들의 볼록 결합이다. 유한집합의 볼록 껍질 위에서는 최댓값을 그 유한집합에서만 찾으면 된다. 콤팩트라는 가정을 빼면 최댓값은 있어도 극점이 없을 수 있다는 것을 보인다.
requires: [cauchy-schwarz-inequality, set-operations, finite-set, image-of-finite-set, maximum-of-finite-set, order-properties-of-reals, vector-space, real-function-space, linear-map, inner-product-space, standard-inner-product, euclidean-metric-on-rn, continuity-of-maps-into-rn, compact-space, closed-subset-of-compact, heine-borel-in-rn, half-space, convex-set, convex-hull-of-a-set, extreme-point, krein-milman-theorem-in-rn]
proof: full
sources:
  - ref: mathlib4-convexity
    loc: "Analysis/Convex/KreinMilman.lean:62–78, 93–106"
    checked: original
    note: "출처는 크레인–밀만 정리의 증명 안에서, 콤팩트 볼록집합 위의 연속 선형함수가 가장 큰 값을 갖는 점들의 집합이 공집합이 아닌 콤팩트 집합이고 그 집합의 극점이 원래 집합의 극점이라는 것을 써서 그 값을 갖는 극점을 얻는다. (3)의 (i)이 같은 논법이다. 극점이 있다는 보조정리의 증명(62–78)도 선형함수가 가장 큰 값을 갖는 점들의 집합으로 줄이는 논법을 쓴다."
  - ref: gallier-convex-sets
    loc: "2.3 Vertices, Extremal Points and Krein and Milman's Theorem, Theorem 2.5 의 증명, pp.17–18"
    checked: original
    note: "출처는 받침 초평면 H 에 대하여 A ∩ H 의 극점 전체의 볼록 껍질이 A ∩ H 이고 그 극점이 A 의 극점이라는 것을 크레인–밀만 정리의 증명의 한 단계로 쓴다. (3)의 (ii)는 그 내용을 선형함수가 최댓값을 갖는 점들에 대한 말로 적은 것이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$V$는 [[vector-space|벡터공간]]이고 $f : V \to \mathbb{R}$는 [[linear-map|선형사상]]이다. 볼록집합은 [[convex-set]]의 것이고, 볼록 껍질 $\operatorname{conv} S$는 [[convex-hull-of-a-set|부분집합의 볼록 껍질]], 극점 전체의 집합 $\operatorname{ext} K$는 [[extreme-point|볼록집합의 극점]]의 것이다. $n$이 자연수이면 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle x, y \rangle$와 [[euclidean-metric-on-rn|유클리드 거리]], 그 거리위상을 준다. 다음이 성립한다.

1. (볼록 껍질 위의 부등식) $S \subseteq V$이고 $\beta$가 실수라 하자. 모든 $x \in \operatorname{conv} S$에서 $f(x) \le \beta$인 것은 정확히 모든 $s \in S$에서 $f(s) \le \beta$일 때이다. 두 부등식을 모두 $\ge$로 바꾸어도 성립한다.
2. (유한집합의 볼록 껍질) $A \subseteq V$가 공집합이 아닌 유한집합이라 하자. 모든 $x \in \operatorname{conv} A$에서 $f(x) \le f(p)$인 $p \in A$와, 모든 $x \in \operatorname{conv} A$에서 $f(q) \le f(x)$인 $q \in A$가 있다. 이때 $f(p) = \max\{f(a) : a \in A\}$이고 $f(q) = \min\{f(a) : a \in A\}$이다.
3. (콤팩트 볼록집합) $K \subseteq \mathbb{R}^n$이 공집합이 아닌 콤팩트 볼록집합이고 $c \in \mathbb{R}^n$이라 하자.
   - (i) 모든 $x \in K$에서 $\langle c, x \rangle \le \langle c, p \rangle$인 $p \in \operatorname{ext} K$가 있다.
   - (ii) $\beta = \langle c, p \rangle$, $F = \{x \in K : \langle c, x \rangle = \beta\}$로 두면 $F = \operatorname{conv}(F \cap \operatorname{ext} K)$이다. 곧 $x \in K$에서 $\langle c, x \rangle$가 최댓값 $\beta$인 것은 정확히 $x$가 $\langle c, \cdot \rangle$의 값이 $\beta$인 극점들의 볼록 결합일 때이다.
   - (iii) 모든 $x \in K$에서 $\langle c, q \rangle \le \langle c, x \rangle$인 $q \in \operatorname{ext} K$가 있다.
4. (콤팩트가 아닌 경우)
   - (i) $K = \{x \in \mathbb{R}^2 : x_1 \le 0\}$은 닫힌 볼록집합이고, $c = (1, 0)$이면 $\langle c, x \rangle$는 $K$에서 최댓값 $0$을 갖지만 $\operatorname{ext} K = \emptyset$이다.
   - (ii) $K = \{x \in \mathbb{R}^2 : x_1 \ge 0,\ x_2 \ge 0\}$은 닫힌 볼록집합이고 $(0, 0)$은 $K$의 극점이지만, $c = (1, 0)$이면 $\langle c, x \rangle$는 $K$에서 최댓값을 갖지 않는다.
:::

:::english
$V$ is a vector space and $f : V \to \mathbb{R}$ is a linear map. Convex sets, the convex hull $\operatorname{conv} S$ and the set $\operatorname{ext} K$ of all extreme points are as in the entries on these notions. For a natural number $n$, $\mathbb{R}^n$ carries the standard inner product $\langle x, y \rangle$, the Euclidean metric and its metric topology. The following hold.

1. (Inequalities on a convex hull) Let $S \subseteq V$ and let $\beta$ be a real number. Then $f(x) \le \beta$ for all $x \in \operatorname{conv} S$ exactly when $f(s) \le \beta$ for all $s \in S$. The same holds with both inequalities replaced by $\ge$.
2. (Convex hull of a finite set) Let $A \subseteq V$ be a nonempty finite set. There are $p \in A$ with $f(x) \le f(p)$ for all $x \in \operatorname{conv} A$, and $q \in A$ with $f(q) \le f(x)$ for all $x \in \operatorname{conv} A$. For these, $f(p) = \max\{f(a) : a \in A\}$ and $f(q) = \min\{f(a) : a \in A\}$.
3. (Compact convex sets) Let $K \subseteq \mathbb{R}^n$ be a nonempty compact convex set and $c \in \mathbb{R}^n$.
   - (i) There is $p \in \operatorname{ext} K$ with $\langle c, x \rangle \le \langle c, p \rangle$ for all $x \in K$.
   - (ii) Put $\beta = \langle c, p \rangle$ and $F = \{x \in K : \langle c, x \rangle = \beta\}$. Then $F = \operatorname{conv}(F \cap \operatorname{ext} K)$. That is, for $x \in K$, $\langle c, x \rangle$ is the maximum value $\beta$ exactly when $x$ is a convex combination of extreme points at which $\langle c, \cdot \rangle$ has the value $\beta$.
   - (iii) There is $q \in \operatorname{ext} K$ with $\langle c, q \rangle \le \langle c, x \rangle$ for all $x \in K$.
4. (Sets that are not compact)
   - (i) $K = \{x \in \mathbb{R}^2 : x_1 \le 0\}$ is a closed convex set, and for $c = (1, 0)$ the function $\langle c, x \rangle$ has the maximum $0$ on $K$, but $\operatorname{ext} K = \emptyset$.
   - (ii) $K = \{x \in \mathbb{R}^2 : x_1 \ge 0,\ x_2 \ge 0\}$ is a closed convex set and $(0, 0)$ is an extreme point of $K$, but for $c = (1, 0)$ the function $\langle c, x \rangle$ has no maximum on $K$.
:::

## 직관

다각형 모양의 종이를 벽에 비스듬히 대고 한 방향으로 밀어 가장 멀리 나간 곳을 찾는다고 합시다. 가장 멀리 나간 곳은 꼭짓점 하나이거나 변 하나 전체입니다. 어느 경우든 꼭짓점 가운데 가장 멀리 나간 것이 있습니다. (3)은 이 사실을 모든 콤팩트 볼록집합에 대해 말합니다.

이 사실이 쓸모 있는 까닭은 찾아볼 곳이 줄어들기 때문입니다. $\operatorname{conv} A$는 보통 무한집합이지만, $A$가 유한집합이면 그 위의 선형함수의 최댓값은 $A$의 점 유한 개의 값을 비교해서 얻습니다. 무게중심의 값은 값들의 가중 평균이고, 평균은 가장 큰 값을 넘지 못한다는 것이 (1)과 (2)의 전부입니다.

(3)은 최댓값을 갖는 점이 극점뿐이라고 말하지 않습니다. 변 하나 전체에서 최댓값이 나올 수 있습니다. (ii)는 그때도 최댓값을 갖는 점들이 최댓값을 갖는 극점들로 만들어진다고 말합니다.

## 증명

:::idea
(1)은 선형함수의 역상이 볼록이라는 것과 볼록 껍질이 가장 작은 볼록집합이라는 것이다. (3)은 최댓값을 갖는 점 전체의 집합 $F$가 다시 공집합이 아닌 콤팩트 볼록집합이므로 크레인–밀만 정리를 $F$에 쓰고, $F$의 극점이 $K$의 극점이라는 것을 쓴다.
:::

:::hint
$\{x \in V : f(x) \le \beta\}$는 볼록집합입니다. 이것이 $S$를 품으면 $\operatorname{conv} S$도 품습니다.
:::

:::proof
**(1)의 증명.** $\{r \in \mathbb{R} : r \le \beta\}$는 볼록집합의 (4)에 의해 $\mathbb{R}$의 볼록집합이고, 같은 항목의 (2)의 (iii)에 의해 그 역상 $D = \{x \in V : f(x) \le \beta\}$는 볼록이다. $S \subseteq D$이면 볼록 껍질의 (2)의 (ii)에 의해 $\operatorname{conv} S \subseteq D$이다. 거꾸로 $\operatorname{conv} S \subseteq D$이면 볼록 껍질의 (2)의 (i)에 의해 $S \subseteq \operatorname{conv} S \subseteq D$이다. $\ge$의 경우는 $x$에서의 값이 $-f(x)$인 선형사상과 $-\beta$에 지금의 결과를 쓴다.

**(2)의 증명.** $\{f(a) : a \in A\}$는 [[image-of-finite-set|유한집합의 상]]의 1에 의해 공집합이 아닌 유한집합이므로 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 1에 의해 최댓값과 최솟값을 갖는다. 그 값을 주는 $A$의 점을 차례로 $p$, $q$라 하고 (1)을 $S = A$와 $\beta = f(p)$, $\beta = f(q)$에 쓴다. $p \in A$에서 모든 $x \in \operatorname{conv} A$에 대하여 $f(x) \le f(p)$이면 $f(p)$는 $\{f(a) : a \in A\}$의 최댓값이고, $q$도 같다.

**(3)의 증명.** $x$에서의 값이 $\langle c, x \rangle$인 함수 $\ell : \mathbb{R}^n \to \mathbb{R}$는 [[inner-product-space|내적과 내적공간]]의 (1)에 의해 선형사상이고, [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)($a = 0_{\mathbb{R}^n}$)과 (5)에 의해 $x$에서의 값이 $x$인 함수 $K \to \mathbb{R}^n$은 연속이다. 따라서 같은 항목의 (3)에 의해 $\ell$의 $K$로의 제한은 연속이다. [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)에 의해 모든 $x \in K$에서 $\ell(x) \le \ell(x_0)$인 $x_0 \in K$가 있다. $\beta = \ell(x_0)$, $F = \{x \in K : \ell(x) = \beta\}$로 두면 $x_0 \in F$이다.

$F$는 콤팩트 볼록집합이다. $c = 0_{\mathbb{R}^n}$이면 $\ell$의 값은 모두 $0$이고 $F = K$이다. $c \ne 0_{\mathbb{R}^n}$이면 $F$는 $K$와 초평면 $H(c, \beta)$의 교집합이고, [[half-space|초평면과 반공간]]의 (1)에 의해 초평면은 닫힌 볼록집합이므로 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)와 볼록집합의 (2)의 (ii)에 의해 $F$는 콤팩트 볼록집합이다.

[[krein-milman-theorem-in-rn|크레인–밀만 정리]]의 (1)에 의해 $F = \operatorname{conv}(\operatorname{ext} F)$이고 $\operatorname{ext} F \ne \emptyset$이다. 극점의 (4)의 (ii)에 의해 $\operatorname{ext} F = F \cap \operatorname{ext} K$이다. 따라서 $p \in F \cap \operatorname{ext} K$가 있고, 이 $p$가 (i)을 만족한다. (i)을 만족하는 어떤 $p$를 잡아도 $\langle c, p \rangle$는 $K$에서의 최댓값 $\beta$이므로 (ii)의 $F$는 지금의 $F$이고, $F = \operatorname{conv}(F \cap \operatorname{ext} K)$이다. (iii)은 $c$ 대신 $-c$에 (i)을 쓴 것이다.

**(4)의 증명.** (i) $K$는 닫힌 반공간이므로 초평면과 반공간의 (1)에 의해 닫힌 볼록집합이고, $\langle c, x \rangle = x_1 \le 0$이며 $(0, 0) \in K$에서 값이 $0$이다. $x \in K$이면 $x + (0, 1)$과 $x - (0, 1)$도 $K$에 들므로 극점의 (1)의 (c)에 의해 $x$는 극점이 아니다.

(ii) $K$는 닫힌 반공간 두 개의 교집합이므로 닫힌 볼록집합이다. $v \in \mathbb{R}^2$이고 $v, -v \in K$이면 $v$의 두 성분은 $0$ 이상이고 $0$ 이하이므로 $v = (0, 0)$이다. 따라서 극점의 (1)의 (c)에 의해 $(0, 0)$은 극점이다. $x \in K$이면 $x + (1, 0) \in K$이고 $\langle c, x + (1, 0) \rangle = \langle c, x \rangle + 1$이므로 최댓값은 없다.
:::

## 예시와 반례

:::example[삼각형 위의 두 선형함수]
$A = \{(0, 0), (4, 0), (1, 3)\}$의 볼록 껍질 위에서 $f(x) = x_1 + 2x_2$의 값은 $A$의 점에서 차례로 $0$, $4$, $7$이므로 (2)에 의해 최댓값은 $(1, 3)$에서의 $7$이고 최솟값은 $(0, 0)$에서의 $0$입니다. $g(x) = x_1 + x_2$의 값은 $0$, $4$, $4$이므로 최댓값 $4$를 주는 점은 $(4, 0)$과 $(1, 3)$ 둘이고, (3)의 (ii)에 의해 두 점을 잇는 선분 전체가 최댓값을 갖는 점들의 집합입니다.
:::

:::example[원판 위의 선형함수]
$K = C(0_{\mathbb{R}^2}, 5)$, $c = (3, 4)$이면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $\langle c, x \rangle \le \lVert c \rVert \lVert x \rVert \le 25$이고, 등호는 $x = (3, 4)$에서 성립합니다. 극점이 무한히 많은 집합이므로 값을 하나씩 비교하는 방법은 쓸 수 없지만, 최댓값을 주는 점은 역시 극점입니다.
:::

:::counterexample[선형이 아닌 함수의 최댓값]
$K = \{x \in \mathbb{R} : 0 \le x \le 1\}$에서 $f(x) = x(1 - x)$는 선형이 아닙니다. $f(x) = \tfrac{1}{4} - \bigl(x - \tfrac{1}{2}\bigr)^2$이므로 최댓값은 $x = \tfrac{1}{2}$에서의 $\tfrac{1}{4}$이고, 극점 $0$과 $1$에서의 값은 둘 다 $0$입니다.
:::

## 확인 질문

:::check[극점이 아닌 점에서 갖는 최댓값]
$K$가 $\mathbb{R}^n$의 콤팩트 볼록집합이고, 극점이 아닌 $x \in K$에서 $\langle c, x \rangle$가 $K$ 위의 최댓값입니다. 최댓값을 갖는 극점은 적어도 몇 개입니까?

---

적어도 두 개입니다. (3)의 (ii)에 의해 $x$는 $F \cap \operatorname{ext} K$의 볼록 껍질에 듭니다. 이 집합의 점이 $p$ 하나뿐이면 볼록 껍질은 $\{p\}$이고 $x = p$가 되어 $x$가 극점이 아니라는 데 어긋납니다. $c$가 영벡터이면 $F = K$이고, 이때도 같은 결론입니다.
:::

:::check[상수를 더한 함수]
$f$가 선형사상이고 $g(x) = f(x) + r$($r$은 실수)이면 $g$는 $r \ne 0$일 때 선형사상이 아닙니다. (2)와 (3)의 결론은 $g$에 대해서도 성립합니까?

---

성립합니다. $g(x) \le g(p)$인 것은 정확히 $f(x) \le f(p)$인 것이므로 최댓값을 갖는 점이 $f$와 $g$에서 같습니다. 최댓값의 크기만 $r$만큼 다릅니다.
:::
