---
title: 픽의 정리
title_en: Pick's Theorem
aliases: [픽의 공식, 격자다각형의 넓이, 볼록 격자다각형, Pick's theorem, Pick's formula, area of a lattice polygon]
kind: theorem
field: convex-geometry
msc: ["52C05", "52B20"]
level: undergrad
summary: "꼭짓점이 모두 격자점인 볼록다각형의 넓이는 내부의 격자점의 수에 경계의 격자점의 수의 절반을 더하고 1 을 뺀 값이다. 삼각형은 격자점의 수에 대한 귀납법으로, 일반적인 볼록다각형은 꼭짓점의 수에 대한 귀납법으로 증명한다."
proof: full
requires: [irrationality-of-square-root-of-nonsquare, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, sum-over-a-finite-set, maximum-of-finite-set, strong-induction, even-and-odd, real-number-arithmetic, order-properties-of-reals, real-function-space, matrix, determinant, determinant-of-product, determinant-and-invertibility, geometric-simplex, convex-hull-of-a-set, extreme-point, jordan-measurable-set, jordan-measurable-set-operations, volume-under-linear-map, compact-metric-closed-and-bounded, lattice-in-rn, polytope, relative-interior-of-a-polytope, polytopes-in-the-plane, lattice-points-on-a-segment, primitive-lattice-triangle]
sources:
  - ref: hol-light-polyhedra-and-pick
    loc: "PICK, 100/pick.ml:3079; PICK_TRIANGLE, 100/pick.ml:545; PICK_TRIANGLE_ALT, 100/pick.ml:409; TRIANGLE_ADDITIVE_DECOMPOSITION, 100/pick.ml:86"
    checked: original
    note: "출처의 PICK 은 꼭짓점이 정수점인 단순 닫힌 꺾은선의 안쪽 넓이에 대한 것이고, 이 항목의 (1)은 그 가운데 볼록다각형인 경우이다. 삼각형의 경우를 격자점의 수에 대한 귀납법으로 증명하고, 꼭짓점이 아닌 격자점 d 를 잡아 d 와 두 꼭짓점이 만드는 세 삼각형으로 나누는 것은 PICK_TRIANGLE_ALT 의 증명과 같다. 출처는 납작한 삼각형도 식에 넣어 세 조각을 언제나 함께 다루고 교집합의 넓이와 개수를 빼며, 이 항목은 납작한 조각을 빼고 격자점마다 무게를 견주어 센다. 볼록다각형에서 꼭짓점의 수로 귀납하는 단계는 polytopes-in-the-plane 의 것을 쓰므로 출처와 다르다."
  - ref: afp-polytopes-and-pick
    loc: "pick, Pick.thy:5733; pick_triangle_lemma, Pick.thy:1783"
    checked: original
    note: "출처의 정리도 단순 다각형에 대한 것이다. 삼각형에서 내부와 경계의 격자점의 수의 합에 대한 귀납법을 쓰고, 꼭짓점이 아닌 격자점이 변 위에 있을 때와 안쪽에 있을 때를 따로 다룬다. 이 항목의 (나)는 두 경우를 한 계산으로 묶는다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.4절 Counting lattice points: Ehrhart theory, 예 1 (Polygon) (p.91)"
    checked: original
    note: "출처는 격자다각형의 에르하르트 다항식을 적고 그것이 픽의 공식과 같은 말이라고 한 문장으로 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-29
---

:::statement
격자점과 $\mathbb{Z}^2$은 [[lattice-points-on-a-segment|선분 위의 격자점]]의 것이다. 볼록다각형, 상대 내부 $\operatorname{relint}$, $\operatorname{bd}$는 [[polytopes-in-the-plane|볼록다각형]]의 것이고, $\operatorname{ext} P$는 $P$의 꼭짓점 전체의 집합이다. 조르당 가측과 넓이 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이다.

**볼록 격자다각형.** $P \subseteq \mathbb{R}^2$가 볼록다각형이고 $\operatorname{ext} P \subseteq \mathbb{Z}^2$이면 $P$를 **볼록 격자다각형**(convex lattice polygon)이라 한다. [[primitive-lattice-triangle|빈 격자삼각형]]의 격자삼각형은 꼭짓점이 셋인 볼록 격자다각형과 같은 것이다. $P$에 드는 격자점은 유한 개이다.
$$
\begin{aligned}
I(P) &= |\mathbb{Z}^2 \cap \operatorname{relint} P|, \\
B(P) &= |\mathbb{Z}^2 \cap \operatorname{bd} P|
\end{aligned}
$$
로 둔다. $\operatorname{relint} P = \operatorname{Int} P$이므로 $I(P)$는 내부의 격자점의 수이고 $B(P)$는 변 위의 격자점의 수이다. $B(P) \ge |\operatorname{ext} P| \ge 3$이다.

$P$가 볼록 격자다각형이면 다음이 성립한다.

1. (픽의 정리) $P$는 조르당 가측이고
   $$
   \operatorname{vol}(P) = I(P) + \frac{B(P)}{2} - 1
   $$
   이다.
2. (격자점 전체의 수) $|\mathbb{Z}^2 \cap P| = \operatorname{vol}(P) + \frac{B(P)}{2} + 1$이다.
3. (넓이의 값) $2\operatorname{vol}(P)$는 자연수이고, $2\operatorname{vol}(P) \ge B(P) - 2 \ge |\operatorname{ext} P| - 2$이다.

볼록이 아닌 다각형은 이 항목에서 다루지 않는다.
:::

:::english
Lattice points and $\mathbb{Z}^2$ are as in the entry on lattice points on a segment. Convex polygons, the relative interior $\operatorname{relint}$ and $\operatorname{bd}$ are as in the entry on convex polygons, and $\operatorname{ext} P$ is the set of all vertices of $P$. Jordan measurability and the area $\operatorname{vol}$ are as in the entry on Jordan measurable sets.

**Convex lattice polygons.** If $P \subseteq \mathbb{R}^2$ is a convex polygon and $\operatorname{ext} P \subseteq \mathbb{Z}^2$, then $P$ is called a **convex lattice polygon**. The lattice triangles of the entry on empty lattice triangles are the same as the convex lattice polygons with three vertices. There are finitely many lattice points in $P$. Put
$$
\begin{aligned}
I(P) &= |\mathbb{Z}^2 \cap \operatorname{relint} P|, \\
B(P) &= |\mathbb{Z}^2 \cap \operatorname{bd} P|.
\end{aligned}
$$
Since $\operatorname{relint} P = \operatorname{Int} P$, $I(P)$ is the number of lattice points in the interior and $B(P)$ is the number of lattice points on the edges. We have $B(P) \ge |\operatorname{ext} P| \ge 3$.

If $P$ is a convex lattice polygon, the following hold.

1. (Pick's theorem) $P$ is Jordan measurable and
   $$
   \operatorname{vol}(P) = I(P) + \frac{B(P)}{2} - 1.
   $$
2. (The number of all lattice points) $|\mathbb{Z}^2 \cap P| = \operatorname{vol}(P) + \frac{B(P)}{2} + 1$.
3. (Values of the area) $2\operatorname{vol}(P)$ is a natural number, and $2\operatorname{vol}(P) \ge B(P) - 2 \ge |\operatorname{ext} P| - 2$.

Polygons that are not convex are not treated in this entry.
:::

## 직관

모눈종이에 꼭짓점이 교점인 볼록다각형을 그립니다. 자로 길이를 재지 않고 교점의 수만 세어도 넓이가 나옵니다. 안쪽의 교점은 하나에 $1$, 변 위의 교점은 하나에 $\frac{1}{2}$로 치고 모두 더한 뒤 $1$을 빼면 됩니다.

왜 그럴듯한지 먼저 봅시다. 교점마다 그 점을 중심으로 넓이가 $1$인 정사각형 타일을 하나씩 놓습니다. 안쪽 깊은 곳의 타일은 통째로 다각형에 들고, 변 위의 타일은 반쯤 듭니다. 그래서 넓이는 대략 $I + \frac{B}{2}$입니다. 꼭짓점에서는 타일이 반보다 적게 들기 때문에 이 값은 조금 큽니다. 그 차이가 다각형의 모양과 관계없이 언제나 $1$이라는 것이 정리의 내용입니다.

증명은 다각형을 잘라 가며 합니다. 두 조각을 다시 붙일 때 자른 자리 위의 교점은 조각마다 $\frac{1}{2}$씩 세어졌다가 합치면 안쪽의 교점 하나가 되므로 값이 맞습니다. 자른 선분의 양 끝에서만 셈이 남고, 그 몫이 조각이 하나 늘 때마다 $1$입니다. 식의 $-1$이 이것을 갚습니다.

넓이가 $0$으로 납작해진 도형에는 이 식을 쓸 수 없습니다. $(0, 0)$과 $(3, 0)$을 잇는 선분의 격자점 네 개를 모두 경계의 점으로 세면 식의 값은 $0 + \frac{4}{2} - 1 = 1$이지만 넓이는 $0$입니다. 점 하나에서는 식의 값이 $0 + \frac{1}{2} - 1 = -\frac{1}{2}$이 됩니다.

:::figure{name="pick-theorem" alt="꼭짓점이 (0, 0), (4, 0), (5, 2), (2, 4), (0, 3)인 오각형. 내부의 격자점 11개는 동그라미, 경계의 격자점 10개는 네모로 찍혀 있다."}
꼭짓점 $V$를 다른 격자점으로 옮기면 $I(P)$와 $B(P)$, 넓이가 함께 바뀝니다. 처음 값 $V = (5, 2)$가 아래 첫 예시의 오각형입니다.
:::

## 증명

:::idea
$\Phi(P) = 2I(P) + B(P) - 2$로 두고 $2\operatorname{vol}(P) = \Phi(P)$를 보인다. 두 양은 다각형을 나누면 똑같이 더해진다. 삼각형은 꼭짓점이 아닌 격자점 $p$를 써서 격자점이 더 적은 삼각형 둘이나 셋으로 나누고, 더 나눌 수 없으면 빈 격자삼각형이다. 꼭짓점이 넷 이상이면 삼각형을 하나 떼어 낸다.
:::

:::hint
격자점 $x$의 무게를 안쪽이면 $2$, 경계이면 $1$로 두면 무게의 합이 $2I(P) + B(P)$입니다. 삼각형을 나눌 때 점마다 무게가 어떻게 바뀌는지 보십시오.
:::

:::hint
삼각형 $T$의 꼭짓점이 $v_1, v_2, v_3$이고 $p = \pi_1 v_1 + \pi_2 v_2 + \pi_3 v_3$이면, $T$의 점 $x$에서 $p$를 될 수 있는 대로 많이 덜어 내 $x = \mu p + \nu_1 v_1 + \nu_2 v_2 + \nu_3 v_3$으로 쓰십시오.
:::

:::proof
**준비.** $P$는 [[polytope|다포체]]의 (1)의 (i)에 의해 콤팩트이므로 유계이고([[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합은 닫혀 있고 유계이다]]), $\mathbb{Z}^2$은 격자이므로 [[lattice-in-rn|ℝⁿ 의 격자와 여부피]]의 (3)에 의해 $\mathbb{Z}^2 \cap P$는 유한집합이다. $P$는 $\operatorname{relint} P$와 $\operatorname{bd} P$의 서로소인 합집합이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 $|\mathbb{Z}^2 \cap P| = I(P) + B(P)$이다. 꼭짓점은 볼록다각형의 (1)의 (i)과 (iv)에 의해 $\operatorname{bd} P$의 격자점이고, 그 수는 (1)의 (ii)에 의해 $3$ 이상이다. 격자삼각형은 다포체의 (3)의 (i)에 의해 $2$차원이고 극점이 셋이므로 볼록 격자다각형이다. 거꾸로 꼭짓점이 $a$, $b$, $c$ 셋인 볼록 격자다각형은 볼록다각형의 (2)에 의해 $b - a$와 $c - a$가 일차독립이므로 격자삼각형이다.

$\Phi(P) = 2I(P) + B(P) - 2$로 두고, $P$가 조르당 가측이며 $2\operatorname{vol}(P) = \Phi(P)$임을 보이면 (1)이 나온다.

**(가) $p$를 넣은 좌표.** $T$가 $v_1, v_2, v_3$이 꼭짓점인 격자삼각형이라 하자. 빈 격자삼각형의 (1)에 의해 $T$의 점은 합이 $1$이고 $0$ 이상인 실수 $\lambda_1, \lambda_2, \lambda_3$으로 $\sum_i \lambda_i v_i$의 꼴로 정확히 한 가지로 쓰인다. 이 수들이 [[geometric-simplex|무게중심 좌표]]이다. [[relative-interior-of-a-polytope|다포체의 상대 내부]]의 (2)에 의해 $x \in \operatorname{relint} T$인 것은 정확히 $\lambda_1, \lambda_2, \lambda_3 > 0$일 때이다.

$p$가 $T$의 격자점이고 꼭짓점이 아니라 하자. $p$의 무게중심 좌표를 $\pi_1, \pi_2, \pi_3$으로 쓰고 $J = \{i : \pi_i > 0\}$로 둔다. $J$의 원소가 하나이면 $p$가 꼭짓점이므로 $|J|$는 $2$이거나 $3$이다. $T$의 점 $x$에 대하여
$$
\begin{gathered}
x = \mu p + \nu_1 v_1 + \nu_2 v_2 + \nu_3 v_3, \\
\mu, \nu_1, \nu_2, \nu_3 \ge 0, \\
\mu + \nu_1 + \nu_2 + \nu_3 = 1, \\
\nu_j = 0 \text{인 } j \in J \text{가 있다}
\end{gathered}
$$
를 만족하는 실수 $\mu, \nu_1, \nu_2, \nu_3$이 정확히 하나씩 있다. 실제로 이런 수가 있으면 무게중심 좌표의 유일성에 의해 모든 $i$에서 $\lambda_i = \mu \pi_i + \nu_i$이다. 그러면 $i \in J$에서 $\mu \le \frac{\lambda_i}{\pi_i}$이고 $\nu_j = 0$인 $j \in J$에서는 등호이므로, $\mu$는 $i \in J$에서의 $\frac{\lambda_i}{\pi_i}$ 가운데 가장 작은 것이고 $\nu_i = \lambda_i - \mu \pi_i$이다. 거꾸로 $\mu$와 $\nu_i$를 이 식으로 정하면 $i \in J$에서 $\nu_i \ge 0$이고 $i \notin J$에서 $\nu_i = \lambda_i \ge 0$이며, 최솟값을 주는 $j \in J$에서 $\nu_j = 0$이다. 합이 $1$이라는 것은 $\sum_i \lambda_i = \sum_i \pi_i = 1$에서 나온다.

$x \in T$에서
$$
\begin{aligned}
&x \in \operatorname{relint} T \text{인 것은 정확히} \\
&\quad \mu > 0 \text{이고 모든 } k \notin J \text{에서 } \nu_k > 0
\end{aligned}
$$
일 때이다. $\mu = 0$이면 $\nu_j = 0$인 $j \in J$에서 $\lambda_j = 0$이다. $\mu > 0$이면 $i \in J$에서 $\lambda_i \ge \mu \pi_i > 0$이고, $k \notin J$에서 $\lambda_k = \nu_k$이다.

**(나) 삼각형을 나누기.** $i \in J$에 대하여 $T_i$를 $p$와, $i$가 아닌 두 첨수 $k$의 $v_k$가 꼭짓점인 삼각형이라 하자. 다음 셋을 보인다.

- (ㄱ) $T_i$는 격자삼각형이고 $2\operatorname{vol}(T_i) = \pi_i \cdot 2\operatorname{vol}(T)$이다. 따라서 $\sum_{i \in J} 2\operatorname{vol}(T_i) = 2\operatorname{vol}(T)$이다.
- (ㄴ) $T_i \subseteq T$이고 $v_i \notin T_i$이다. 따라서 $T_i$의 격자점은 $T$의 격자점보다 적다.
- (ㄷ) $\sum_{i \in J} \Phi(T_i) = \Phi(T)$이다.

(ㄱ) 꼭짓점의 번호를 바꾸어도 되므로 $i = 1$이라 하자. $v = v_2 - v_1$, $w = v_3 - v_1$로 두면 $p - v_1 = \pi_2 v + \pi_3 w$이므로
$$
\begin{aligned}
v_2 - p &= (1 - \pi_2)v - \pi_3 w, \\
v_3 - p &= -\pi_2 v + (1 - \pi_3)w
\end{aligned}
$$
이다. 열이 $v$, $w$인 행렬을 $M$이라 하면 열이 $v_2 - p$, $v_3 - p$인 행렬은 $M$과 계수의 행렬의 곱이므로, [[determinant-of-product|곱의 행렬식]]의 (1)에 의해 그 행렬식은
$$
\begin{aligned}
&\bigl((1 - \pi_2)(1 - \pi_3) - \pi_2\pi_3\bigr)\det M \\
&\quad = (1 - \pi_2 - \pi_3)\det M = \pi_1 \det M
\end{aligned}
$$
이다. $\pi_1 > 0$이고 $\det M \ne 0$이므로 $T_1$은 격자삼각형이고, 빈 격자삼각형의 (2)에 의해 $2\operatorname{vol}(T_1) = \pi_1 |\det M| = \pi_1 \cdot 2\operatorname{vol}(T)$이다. $\sum_{i \in J} \pi_i = 1$이므로 둘째 주장이 나온다.

(ㄴ) $T$는 볼록이고 $T_i$의 꼭짓점은 $T$의 점이므로 $T_i \subseteq T$이다. $T_i$의 점은 $p$와 $k \ne i$인 $v_k$의 볼록 결합이므로, $\nu_i = 0$으로 두면 그 계수가 (가)의 조건을 모두 만족한다. 거꾸로 (가)의 $\nu_i$가 $0$이면 $x$는 이 세 점의 볼록 결합이다. 곧 $x \in T$에 대하여
$$
x \in T_i \text{인 것은 정확히 } \nu_i = 0 \text{일 때}
$$
이고, 이때 $x$의 $T_i$에서의 무게중심 좌표는 $\mu$와 $k \ne i$인 $\nu_k$이다. $x = v_i$에서는 $\mu = 0$, $\nu_i = 1$이므로 $v_i \notin T_i$이다. [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $T_i$의 격자점의 수는 $T$의 것보다 작다.

(ㄷ) 격자점 $x \in T$의 무게 $\omega(x)$를 $x \in \operatorname{relint} T$이면 $2$, 아니면 $1$로 둔다. $i \in J$에서 $\omega_i(x)$를 $x \in \operatorname{relint} T_i$이면 $2$, $x \in \operatorname{bd} T_i$이면 $1$, $x \notin T_i$이면 $0$으로 둔다. $\mathbb{Z}^2 \cap T$ 위에서 $\omega$의 합은 $2I(T) + B(T)$이고 $\omega_i$의 합은 $2I(T_i) + B(T_i)$이다. $x$마다 $\sigma(x) = \sum_{i \in J} \omega_i(x)$를 $\omega(x)$와 견준다. $Z = \{i \in J : \nu_i = 0\}$으로 두면 (가)에 의해 $Z \ne \emptyset$이고, $x \in T_i$인 $i \in J$는 정확히 $Z$의 원소이다.

*$Z = \{i\}$일 때.* $i$가 아닌 $k \in J$에서는 $\nu_k > 0$이므로, $x \in \operatorname{relint} T_i$인 것은 정확히 $\mu > 0$이고 모든 $k \notin J$에서 $\nu_k > 0$일 때이다. 이것은 (가)에서 $x \in \operatorname{relint} T$인 조건과 같으므로 $\sigma(x) = \omega(x)$이다.

*$|Z| \ge 2$일 때.* $i \in Z$이면 $i$와 다른 $k \in Z$에서 $\nu_k = 0$이므로 $x \in \operatorname{bd} T_i$이다. 따라서 $\sigma(x) = |Z|$이다.

- $|Z| = 3$이면 $J = Z$이고 $x = p$이다. $p \in \operatorname{relint} T$이므로 $\sigma(x) = 3 = \omega(x) + 1$이다.
- $|Z| = 2$이면 $\{1, 2, 3\}$에서 $Z$에 들지 않는 하나를 $k$라 할 때 $x = \mu p + \nu_k v_k$, $\mu + \nu_k = 1$이고 $\sigma(x) = 2$이다. $\mu = 0$이면 $x = v_k$이고 $\omega(x) = 1$이다. $\mu > 0$이고 $\nu_k > 0$이면 (가)에 의해 $x \in \operatorname{relint} T$이므로 $\omega(x) = 2$이다. $\nu_k = 0$이면 $x = p$이다. 이것은 $k \in J$이면 $|Z| = 2$에 어긋나므로 $k \notin J$일 때만 생기고, 이때 (가)에 의해 $p \notin \operatorname{relint} T$이므로 $\omega(x) = 1$이다.

그러므로 $\sigma(x)$는 $\omega(x)$이거나 $\omega(x) + 1$이고, 뒤의 것인 $x$는 다음과 같다. $|J| = 3$이면 $p$와, $k = 1, 2, 3$에서의 $v_k$의 네 점이다($v_k$에서 $\nu_k = 1$이고 나머지는 $0$이므로 $|Z| = 2$이다). $|J| = 2$이면 $|Z| \ge 2$에서 $Z = J$이므로 $p$와, $k \notin J$인 하나의 $v_k$의 두 점이다. 어느 쪽이든 $2(|J| - 1)$개이고 모두 격자점이다. 따라서
$$
\begin{aligned}
&\sum_{i \in J} \bigl(2I(T_i) + B(T_i)\bigr) \\
&\quad = 2I(T) + B(T) + 2(|J| - 1)
\end{aligned}
$$
이고, 양변에서 $2|J|$를 빼면 (ㄷ)이다.

**(다) 삼각형에서의 증명.** 격자삼각형 $T$의 격자점의 수에 대한 [[strong-induction|강한 귀납법]]을 쓴다. 이 수는 $3$ 이상이다. $3$이면 $T$는 빈 격자삼각형이므로 빈 격자삼각형의 (3)에 의해 $2\operatorname{vol}(T) = 1$이고, $I(T) = 0$, $B(T) = 3$이므로 $\Phi(T) = 1$이다. $3$보다 크면 꼭짓점이 아닌 격자점 $p \in T$가 있다. (나)의 $T_i$는 격자점이 더 적은 격자삼각형이므로 귀납 가정에 의해 $2\operatorname{vol}(T_i) = \Phi(T_i)$이고, (ㄱ)과 (ㄷ)에 의해
$$
\begin{aligned}
2\operatorname{vol}(T) &= \sum_{i \in J} 2\operatorname{vol}(T_i) \\
&= \sum_{i \in J} \Phi(T_i) = \Phi(T)
\end{aligned}
$$
이다. $T$가 조르당 가측이라는 것은 빈 격자삼각형의 (2)이다.

**(라) 볼록다각형에서의 증명.** 꼭짓점의 수에 대한 귀납법을 쓴다. 셋이면 (다)이다. $P$의 꼭짓점이 $4$개 이상이라 하고, 볼록다각형의 (3)의 $u$, $v$, $w$, $P_1$, $P_2$, $D$와 (4)의 $D^\circ$를 잡자. 꼭짓점이 모두 $P$의 꼭짓점이므로 $P_1$과 $P_2$는 볼록 격자다각형이고 꼭짓점의 수는 $3$과 $|\operatorname{ext} P| - 1$이다. 귀납 가정에 의해 둘은 조르당 가측이고 $2\operatorname{vol}(P_i) = \Phi(P_i)$이다.

*넓이.* $D$는 $x$에서의 값이 $x_1(w - u) + u$인 아핀 사상에 의한 $[0, 1]^2$의 상이다. 선형사상 부분은 $(0, 1)$을 $0$으로 보내 가역이 아니므로 [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (4)에 의해 $D$의 부피는 $0$이다. $P = P_1 \cup P_2$, $P_1 \cap P_2 = D$이므로 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (2)와 (3)에 의해 $P$는 조르당 가측이고 $\operatorname{vol}(P) = \operatorname{vol}(P_1) + \operatorname{vol}(P_2)$이다.

*격자점의 수.* $D^\circ$의 격자점의 수를 $m$이라 하자. 볼록다각형의 (4)의 첫 식에서 세 집합은 둘씩 서로소이므로
$$
I(P) = I(P_1) + I(P_2) + m
$$
이다. $D^\circ \subseteq \operatorname{bd} P_i$이므로 $\operatorname{bd} P_i - D^\circ$의 격자점은 $B(P_i) - m$개이고, (4)의 둘째 식에서 두 집합의 교집합은 격자점 두 개로 된 $\{u, w\}$이므로 서로소인 합집합의 원소의 개수의 (3)에 의해
$$
\begin{aligned}
B(P) &= (B(P_1) - m) \\
&\quad + (B(P_2) - m) - 2
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
\Phi(P) &= 2I(P_1) + 2I(P_2) + 2m \\
&\quad + B(P_1) + B(P_2) \\
&\quad - 2m - 4 \\
&= \Phi(P_1) + \Phi(P_2) \\
&= 2\operatorname{vol}(P_1) + 2\operatorname{vol}(P_2) \\
&= 2\operatorname{vol}(P)
\end{aligned}
$$
이다. 이것으로 (1)이 증명되었다.

**2와 3의 증명.** (1)에 의해 $I(P) + B(P) = \operatorname{vol}(P) + \frac{B(P)}{2} + 1$이고 왼쪽이 격자점 전체의 수이다. 또 $2\operatorname{vol}(P) = 2I(P) + B(P) - 2$는 정수이고, $I(P) \ge 0$이므로 $B(P) - 2$ 이상이다. $B(P) \ge |\operatorname{ext} P| \ge 3$이므로 이것은 $1$ 이상이다.
:::

## 예시와 반례

:::example[오각형의 넓이]
$(0, 0)$, $(4, 0)$, $(5, 2)$, $(2, 4)$, $(0, 3)$이 꼭짓점인 볼록 격자다각형 $P$를 봅시다. 변마다 두 끝점의 차의 좌표는 차례로 $(4, 0)$, $(1, 2)$, $(-3, 2)$, $(-2, -1)$, $(0, -3)$이고 최대공약수는 $4, 1, 1, 1, 3$입니다. 변을 따라 돌며 도착하는 끝점을 빼고 세면 $B(P) = 10$입니다. 내부의 격자점은 $x_2 = 1$에서 $(1, 1), (2, 1), (3, 1), (4, 1)$, $x_2 = 2$에서 $(1, 2), (2, 2), (3, 2), (4, 2)$, $x_2 = 3$에서 $(1, 3), (2, 3), (3, 3)$이므로 $I(P) = 11$입니다. 따라서 넓이는 $11 + 5 - 1 = 15$입니다.
:::

:::example[증명의 (ㄷ)을 숫자로 보기]
$v_1 = (0, 0)$, $v_2 = (3, 0)$, $v_3 = (0, 3)$과 $p = (1, 1)$을 봅시다. $T$에서는 $I = 1$, $B = 9$이므로 $\Phi(T) = 9$이고 넓이는 $\frac{9}{2}$입니다. $p = \frac{1}{3}(v_1 + v_2 + v_3)$이므로 세 조각이 나오고, 조각마다 넓이는 $\frac{3}{2}$입니다. $p$, $v_1$, $v_2$의 삼각형에는 꼭짓점 말고 변 위의 $(1, 0)$, $(2, 0)$이 있어 $I = 0$, $B = 5$, $\Phi = 3$입니다. 나머지 둘도 $\Phi = 3$이고 $3 + 3 + 3 = 9$입니다.
:::

:::counterexample[꼭짓점이 격자점이 아닌 삼각형]
$(0, 0)$, $\left(\frac{1}{2}, 0\right)$, $\left(0, \frac{1}{2}\right)$이 꼭짓점인 삼각형의 격자점은 $(0, 0)$ 하나이고 경계에 있습니다. 식의 값은 $0 + \frac{1}{2} - 1 = -\frac{1}{2}$이지만 넓이는 $\frac{1}{8}$입니다. 꼭짓점이 모두 격자점이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[정삼각형의 세 꼭짓점이 모두 $\mathbb{Z}^2$의 점일 수 있나요?]
없습니다. 그런 정삼각형의 한 변의 길이를 $\ell$이라 하면 $\ell^2$은 두 정수의 제곱의 합이므로 자연수이고, 넓이는 $\frac{\sqrt{3}}{4}\ell^2$입니다. (3)에 의해 넓이의 두 배는 자연수이므로 $\sqrt{3}$이 유리수가 되어야 하는데, $3$은 제곱수가 아니므로 $\sqrt{3}$은 [[irrationality-of-square-root-of-nonsquare|무리수]]입니다.
:::

:::check[내부에 격자점이 하나도 없고 넓이가 $\frac{5}{2}$인 볼록 격자다각형의 변 위에는 격자점이 몇 개 있나요?]
$\frac{5}{2} = 0 + \frac{B}{2} - 1$이므로 $B = 7$입니다. 예를 들어 $(0, 0)$, $(5, 0)$, $(0, 1)$이 꼭짓점인 삼각형이 그렇습니다.
:::
