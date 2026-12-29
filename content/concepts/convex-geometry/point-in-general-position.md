---
title: 어느 벽에도 놓이지 않는 점
title_en: A Point on None of Finitely Many Walls
aliases: [유한 개의 벽을 피하는 점, generic point, point in general position, perturbation of a point]
kind: lemma
field: convex-geometry
msc: ["52B05", "52A20"]
level: undergrad
summary: "다포체에서 상수가 아닌 아핀 함수가 유한 개 있으면, 다포체의 어느 점의 가까이에도 상대 내부에 들면서 어느 함수의 값도 0 이 아닌 점이 있다. 방향공간의 기저를 s 의 거듭제곱으로 섞은 곡선을 따라가면 함수의 값이 s 의 다항식이 되고, 다항식의 근은 유한 개라는 데서 나온다."
requires: [standard-inner-product, euclidean-metric-on-rn, polytope, direction-space-of-a-convex-set, relative-interior-of-a-polytope, faces-by-active-inequalities, convex-function, linear-map, basis, norm-in-inner-product-space, cauchy-schwarz-inequality, triangle-inequality-for-norm, maximum-of-finite-set, disjoint-union-count, polynomial-ring, evaluation-homomorphism, integral-domain, factor-theorem-for-polynomials]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "7.1 절 Definition 7.2 와 Proposition 7.3, p.116–117"
    checked: original
    note: "출처의 Proposition 7.3 은 y 를 y + (λ, λ², …, λ^d) 로 조금 옮기면 다포체의 패싯에 대하여 general position 인 직선을 얻는다는 것이고, 다항식의 근이 유한 개라는 것으로 증명한다. 이 항목은 같은 방법을 점에 쓴다. 출처의 다포체는 내부가 공집합이 아니고, 이 항목은 표준기저 대신 방향공간의 기저를 써서 차원이 낮은 다포체도 다룬다. 출처의 Definition 7.2 는 점에 대해서는 패싯을 품는 초평면 어디에도 들지 않는 것을, 직선에 대해서는 그 초평면 어느 것과도 평행하지 않고 서로 다른 점에서 만나는 것을 general position 이라 한다."
  - ref: koppe-verdoolaege-half-open
    loc: "2.2 절, p.7; 2.3 절, 식 (21)–(23)과 그 뒤 문단, p.9"
    checked: original
    note: "출처는 유한 개의 원뿔의 패싯을 모두 피하는 벡터를 원뿔을 생성하는 벡터들의 합에 γ 의 거듭제곱을 섞은 꼴로 잡는다. 이 항목의 (3)의 곡선과 같은 발상이다. 2.3 절에서는 내적이 γ 의 다항식이라 근이 유한 개라는 것으로 알맞은 γ 가 있음을 보인다. 이 항목의 증명도 다항식의 근의 개수를 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert x \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $P \subseteq \mathbb{R}^n$은 [[polytope|다포체]]이고, $\operatorname{Dir} P$와 $d = \dim P$는 [[direction-space-of-a-convex-set|방향공간과 차원]], $\operatorname{relint} P$는 [[relative-interior-of-a-polytope|상대 내부]]이다. $p \in \mathbb{R}^n$에 대하여 $p + \operatorname{Dir} P = \{p + u : u \in \operatorname{Dir} P\}$로 쓴다. 아핀 함수는 [[convex-function|볼록함수]]의 것으로, [[linear-map|선형사상]] $L : \mathbb{R}^n \to \mathbb{R}$와 실수 $b$로 $\beta(x) = Lx + b$인 함수 $\beta : \mathbb{R}^n \to \mathbb{R}$이다. 다음이 성립한다.

1. (다포체에서 상수가 아닌 아핀 함수) $\beta(x) = Lx + b$가 아핀 함수이고 $p \in P$라 하자. 다음 셋은 서로 같은 말이다.
   - (a) $\beta$는 $P$에서 상수가 아니다. 곧 $\beta(x) \ne \beta(y)$인 $x, y \in P$가 있다.
   - (b) $Lu \ne 0$인 $u \in \operatorname{Dir} P$가 있다.
   - (c) $\beta$는 $p + \operatorname{Dir} P$에서 상수가 아니다.
2. (상대 내부의 둘레) $q_0 \in \operatorname{relint} P$이면, $\lVert u \rVert < \rho$인 모든 $u \in \operatorname{Dir} P$에서 $q_0 + u \in \operatorname{relint} P$인 실수 $\rho > 0$이 있다.

아래에서 $J$는 유한집합이고, $j \in J$마다 $P$에서 상수가 아닌 아핀 함수 $\beta_j : \mathbb{R}^n \to \mathbb{R}$가 정해져 있다. $J = \emptyset$이어도 된다. $d = 0$이면 $P$에서 상수가 아닌 함수가 없으므로 $J = \emptyset$이다.

3. (벽을 피하는 곡선) $d \ge 1$이고 $q_0 \in \operatorname{relint} P$이며 $u_1, \dots, u_d$가 $\operatorname{Dir} P$의 [[basis|기저]]라 하자. 실수 $s$에 대하여
   $$
   \begin{aligned}
   q(s) = q_0 &+ s u_1 + s^2 u_2 \\
   &+ \cdots + s^d u_d
   \end{aligned}
   $$
   로 두면, 다음을 만족하는 실수 $s_0 > 0$이 있다: $0 < s < s_0$인 모든 $s$에서 $q(s) \in \operatorname{relint} P$이고, 모든 $j \in J$에서 $\beta_j(q(s)) \ne 0$이며, $\lVert q(s) - q_0 \rVert \le s\,(\lVert u_1 \rVert + \cdots + \lVert u_d \rVert)$이다.
4. (어느 점의 가까이에서나) $x \in P$이고 $\delta > 0$이면, $q \in \operatorname{relint} P$이고 $\lVert q - x \rVert < \delta$이며 모든 $j \in J$에서 $\beta_j(q) \ne 0$인 점 $q$가 있다. 특히 $P$는 $j \in J$에 대한 집합 $\{y \in P : \beta_j(y) = 0\}$들의 합집합이 아니다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product, its norm $\lVert x \rVert$ and the Euclidean metric. $P \subseteq \mathbb{R}^n$ is a polytope, $\operatorname{Dir} P$ and $d = \dim P$ are its direction space and dimension, and $\operatorname{relint} P$ is its relative interior. For $p \in \mathbb{R}^n$ write $p + \operatorname{Dir} P = \{p + u : u \in \operatorname{Dir} P\}$. Affine functions are those of the entry on convex functions: functions $\beta : \mathbb{R}^n \to \mathbb{R}$ with $\beta(x) = Lx + b$ for a linear map $L : \mathbb{R}^n \to \mathbb{R}$ and a real number $b$. The following hold.

1. (Affine functions not constant on the polytope) Let $\beta(x) = Lx + b$ be an affine function and $p \in P$. The following three are equivalent.
   - (a) $\beta$ is not constant on $P$. That is, there are $x, y \in P$ with $\beta(x) \ne \beta(y)$.
   - (b) There is $u \in \operatorname{Dir} P$ with $Lu \ne 0$.
   - (c) $\beta$ is not constant on $p + \operatorname{Dir} P$.
2. (Around a point of the relative interior) If $q_0 \in \operatorname{relint} P$, there is a real number $\rho > 0$ such that $q_0 + u \in \operatorname{relint} P$ for all $u \in \operatorname{Dir} P$ with $\lVert u \rVert < \rho$.

Below, $J$ is a finite set, and for each $j \in J$ an affine function $\beta_j : \mathbb{R}^n \to \mathbb{R}$ not constant on $P$ is given. $J = \emptyset$ is allowed. If $d = 0$, no function is nonconstant on $P$, so $J = \emptyset$.

3. (A curve avoiding the walls) Let $d \ge 1$, let $q_0 \in \operatorname{relint} P$ and let $u_1, \dots, u_d$ be a basis of $\operatorname{Dir} P$. For real $s$ put
   $$
   \begin{aligned}
   q(s) = q_0 &+ s u_1 + s^2 u_2 \\
   &+ \cdots + s^d u_d.
   \end{aligned}
   $$
   Then there is a real number $s_0 > 0$ with the following property: for all $s$ with $0 < s < s_0$ we have $q(s) \in \operatorname{relint} P$, $\beta_j(q(s)) \ne 0$ for all $j \in J$, and $\lVert q(s) - q_0 \rVert \le s\,(\lVert u_1 \rVert + \cdots + \lVert u_d \rVert)$.
4. (Near any point) If $x \in P$ and $\delta > 0$, there is a point $q \in \operatorname{relint} P$ with $\lVert q - x \rVert < \delta$ and $\beta_j(q) \ne 0$ for all $j \in J$. In particular, $P$ is not the union of the sets $\{y \in P : \beta_j(y) = 0\}$ for $j \in J$.
:::

## 직관

방에 얇은 칸막이를 유한 개 세워도 방이 칸막이로 꽉 차지는 않습니다. 어느 자리에서든 조금만 비켜서면 어떤 칸막이에도 닿지 않는 자리가 있습니다. 여기서 칸막이, 곧 벽은 $\beta_j$의 값이 $0$인 점들의 집합입니다. $\beta_j$가 $P$에서 상수가 아니라는 조건은 벽이 $P$를 통째로 덮지 않는다는 것을 보장합니다.

비켜서는 방향을 아무렇게나 잡으면 어떤 벽을 따라 걷게 될 수도 있습니다. (3)은 방향을 하나로 정하지 않고 휘어진 길을 씁니다. $s$, $s^2$, $s^3$처럼 서로 다른 거듭제곱으로 섞으면, 길 위에서 $\beta_j$의 값은 $s$의 다항식이고 이 다항식은 $0$이 아닙니다. 근은 유한 개뿐이므로 출발점의 바로 가까이에는 근이 없습니다.

## 증명

:::idea
$\beta_j(q(s))$는 상수항이 $\beta_j(q_0)$이고 $X^k$의 계수가 $L_j u_k$인 다항식의 $s$에서의 값이다. $u_1, \dots, u_d$가 $\operatorname{Dir} P$를 생성하므로 어떤 $k$에서 $L_j u_k \ne 0$이고, 다항식은 $0$이 아니다. 양수인 근들보다 작은 $s$를 잡으면 된다.
:::

:::hint
(2)는 $P$를 부등식으로 적어 상대 내부의 (1)을 씁니다. 늘 등호인 부등식의 계수 벡터는 $\operatorname{Dir} P$와 직교합니다.
:::

:::hint
(4)에서 $x$가 상대 내부의 점이 아니면, 먼저 상대 내부의 점 쪽으로 $\tfrac{1}{2}\delta$보다 적게 움직입니다.
:::

:::proof
**(1)의 증명.** (a)이면 $u = x - y \in \operatorname{Dir} P$이고 $Lu = \beta(x) - \beta(y) \ne 0$이므로 (b)이다. (b)이면 $\beta(p + u) - \beta(p) = Lu \ne 0$이므로 (c)이다. (a)가 아니면 모든 $x, y \in P$와 실수 $s$에서 $L(s(x - y)) = s(\beta(x) - \beta(y)) = 0$이므로 $L$은 $\operatorname{Dir} P$에서 $0$이고, $\beta$는 $p + \operatorname{Dir} P$에서 상수 $\beta(p)$이다. 곧 (c)가 아니다.

**(2)의 증명.** $P$를 모든 $i \in \{1, \dots, l\}$에서 $\langle r_i, x \rangle \le b_i$인 $x \in \mathbb{R}^n$ 전체의 집합으로 적는다. $P$의 모든 점에서 등호인 $i$ 전체의 집합을 $I(P)$라 하자([[faces-by-active-inequalities|등호로 정하는 면]]). $i \in I(P)$이고 $x, y \in P$이면 $\langle r_i, x - y \rangle = 0$이므로 모든 $u \in \operatorname{Dir} P$에서 $\langle r_i, u \rangle = 0$이다. $i \notin I(P)$이면 상대 내부의 (1)에 의해 $\langle r_i, q_0 \rangle < b_i$이다. $I(P)$에 들지 않는 $i$가 없으면 $\rho = 1$로 두고, 있으면
$$
\rho = \min\Bigl\{\frac{b_i - \langle r_i, q_0 \rangle}{1 + \lVert r_i \rVert} : i \notin I(P)\Bigr\}
$$
으로 둔다. $\rho > 0$이다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 1과 5).

$u \in \operatorname{Dir} P$이고 $\lVert u \rVert < \rho$라 하자. $i \in I(P)$이면 $\langle r_i, q_0 + u \rangle = b_i$이다. $i \notin I(P)$이면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해
$$
\begin{aligned}
\langle r_i, u \rangle &\le \lVert r_i \rVert\,\lVert u \rVert \\
&\le \lVert r_i \rVert\,\rho \\
&< (1 + \lVert r_i \rVert)\,\rho \\
&\le b_i - \langle r_i, q_0 \rangle
\end{aligned}
$$
이므로 $\langle r_i, q_0 + u \rangle < b_i$이다. 따라서 $q_0 + u \in P$이고, 상대 내부의 (1)에 의해 $q_0 + u \in \operatorname{relint} P$이다.

**(3)의 증명.** $\beta_j(x) = L_j x + b_j$로 쓰고
$$
f_j = \beta_j(q_0) + \sum_{k=1}^{d} (L_j u_k)\,X^k \in \mathbb{R}[X]
$$
로 둔다([[polynomial-ring|다항식환]]). $L_j$가 선형이므로 [[evaluation-homomorphism|대입한 값]]으로 읽으면 모든 실수 $s$에서 $\beta_j(q(s)) = f_j(s)$이다. (1)에 의해 $L_j u \ne 0$인 $u \in \operatorname{Dir} P$가 있고 $u$는 $u_1, \dots, u_d$의 일차결합이므로, $L_j u_k \ne 0$인 $k$가 있다. 따라서 $f_j \ne 0$이다. $\mathbb{R}$은 정역이므로([[integral-domain|정역]]의 (2)) [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)에 의해 $f_j$의 근은 유한 개이다.

$M = \lVert u_1 \rVert + \cdots + \lVert u_d \rVert$라 하고 (2)의 $\rho$를 잡는다. $1$과 $\rho(1 + M)^{-1}$, 그리고 $j \in J$에 대한 $f_j$의 양수인 근 전체로 된 집합은 공집합이 아닌 유한집합이고([[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)을 되풀이해 쓴다) 원소가 모두 양수이므로 그 최솟값 $s_0$은 양수이다. $0 < s < s_0$이라 하자. $s < 1$이므로 $k \ge 1$이면 $s^k \le s$이고, [[triangle-inequality-for-norm|노름의 삼각부등식]]의 5에 의해
$$
\begin{aligned}
\lVert q(s) - q_0 \rVert &\le \sum_{k=1}^{d} s^k \lVert u_k \rVert \\
&\le sM < \rho
\end{aligned}
$$
이다. $q(s) - q_0 \in \operatorname{Dir} P$이므로 (2)에 의해 $q(s) \in \operatorname{relint} P$이다. $s$는 어느 $f_j$의 근도 아니므로 $\beta_j(q(s)) = f_j(s) \ne 0$이다.

**(4)의 증명.** $d = 0$이면 $P = \{x\}$이고 $\operatorname{relint} P = P$이며 $J = \emptyset$이므로 $q = x$로 둔다. $d \ge 1$이라 하자. $\operatorname{relint} P$의 점 $\bar{x}$를 잡고(상대 내부의 (2)) $e = \lVert \bar{x} - x \rVert$라 하자. $\varepsilon$을 $1$과 $\delta\,(2(1 + e))^{-1}$ 가운데 크지 않은 쪽으로 두고 $q_0 = (1 - \varepsilon)x + \varepsilon\bar{x}$라 하면, 상대 내부의 (5)의 (i)에 의해 $q_0 \in \operatorname{relint} P$이고 $\lVert q_0 - x \rVert = \varepsilon e < \tfrac{1}{2}\delta$이다. $\operatorname{Dir} P$의 기저 $u_1, \dots, u_d$를 하나 잡아 이 $q_0$에 (3)을 쓴다. $0 < s < s_0$이고 $s(\lVert u_1 \rVert + \cdots + \lVert u_d \rVert) < \tfrac{1}{2}\delta$인 $s$를 잡으면 $q = q(s)$는 $\operatorname{relint} P$의 점이고 모든 $\beta_j(q) \ne 0$이며
$$
\begin{aligned}
\lVert q - x \rVert &\le \lVert q - q_0 \rVert + \lVert q_0 - x \rVert \\
&< \delta
\end{aligned}
$$
이다. 이 $q$는 $P$의 점이면서 어느 $\{y \in P : \beta_j(y) = 0\}$에도 들지 않는다.
:::

## 예시와 반례

:::example[정사각형의 두 대각선]
$P = [0, 1]^2$에서 $\beta_1(x) = x_1 - x_2$, $\beta_2(x) = x_1 + x_2 - 1$로 두면 벽은 두 대각선입니다. 두 벽이 만나는 점 $q_0 = \bigl(\tfrac{1}{2}, \tfrac{1}{2}\bigr)$에서 $u_1 = (1, 0)$, $u_2 = (0, 1)$로 길을 만들면 $q(s) = \bigl(\tfrac{1}{2} + s,\ \tfrac{1}{2} + s^2\bigr)$이고 $\beta_1(q(s)) = s - s^2$, $\beta_2(q(s)) = s + s^2$입니다. $0 < s < 1$이면 둘 다 $0$이 아니고, $0 < s < \tfrac{1}{2}$이면 $q(s)$는 $P$의 내부에 있습니다. 여기서는 $s_0 = \tfrac{1}{2}$로 두면 됩니다.
:::

:::counterexample[곧은 길은 벽에 머물 수 있다]
앞의 예에서 $q_0$을 떠나 $u_1 + u_2 = (1, 1)$ 방향으로 곧게 가면 모든 $s$에서 $\beta_1(q_0 + s(1, 1)) = 0$입니다. 곧은 길을 쓰려면 모든 $j$에서 $L_j u \ne 0$이거나 $\beta_j(q_0) \ne 0$인 방향 $u$를 먼저 찾아야 합니다.
:::

:::counterexample[공간에서는 상수가 아니지만 다포체에서는 상수인 함수]
$P = \operatorname{conv}\{(0, 0), (1, 0)\} \subseteq \mathbb{R}^2$이고 $\beta(x) = x_2$라 합시다. $\beta$는 $\mathbb{R}^2$에서 상수가 아니지만 $P$의 모든 점에서 값이 $0$이므로, $P$에는 $\beta(q) \ne 0$인 점 $q$가 없습니다. 그래서 조건은 $\mathbb{R}^n$이 아니라 $P$에서 상수가 아니라는 것입니다.
:::

:::counterexample[벽이 무한히 많을 때]
$P = [0, 1] \subseteq \mathbb{R}$이고 $a \in [0, 1]$마다 $\beta_a(x) = x - a$라 합시다. 함수마다 $P$에서 상수가 아니지만, $P$의 점 $q$는 $\beta_q(q) = 0$이므로 모든 벽을 피하지 못합니다. $J$가 유한집합이라는 조건은 뺄 수 없습니다.
:::

## 확인 질문

:::check[선분 위의 벽]
$\dim P = 1$이고 $J$의 원소가 $k$개입니다. $P$의 점 가운데 어느 $\beta_j$의 값이 $0$인 것은 많아야 몇 개입니까?

---

$k$개입니다. $P = \operatorname{conv}\{x, y\}$이고 $x \ne y$라 하면 $P$의 점은 $x + s(y - x)$이고($0 \le s \le 1$) $\beta_j$의 값은 $\beta_j(x) + s(\beta_j(y) - \beta_j(x))$입니다. $\beta_j$가 $P$에서 상수가 아니므로 $\beta_j(y) \ne \beta_j(x)$이고, 이 값이 $0$인 $s$는 많아야 하나입니다.
:::

:::check[두 함수의 값이 서로 다른 점]
$\beta$, $\gamma$가 아핀 함수이고 $\beta - \gamma$가 $P$에서 상수가 아닙니다. $P$의 상대 내부에 $\beta(q) \ne \gamma(q)$인 점 $q$가 있습니까?

---

있습니다. $\beta - \gamma$도 아핀 함수이고 $P$에서 상수가 아니므로, 이 함수 하나에 (4)를 쓰면 $\beta(q) - \gamma(q) \ne 0$인 $q \in \operatorname{relint} P$가 있습니다.
:::
