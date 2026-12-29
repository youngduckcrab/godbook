---
title: 리브의 사면체
title_en: Reeve Tetrahedra
aliases: [리브 사면체, 3차원에는 격자점의 수로 부피를 정하는 공식이 없다, Reeve tetrahedron, Reeve simplex, empty lattice tetrahedra of large volume]
kind: theorem
field: convex-geometry
msc: ["52C07", "52B20"]
level: undergrad
summary: "자연수 r 마다 (0,0,0), (1,0,0), (0,1,0), (1,1,r) 이 꼭짓점인 사면체는 꼭짓점 넷 말고는 격자점이 없지만 부피는 r/6 이다. 그래서 3차원에서는 내부와 경계의 격자점의 수만으로 부피를 정할 수 없다."
proof: full
requires: [function, finite-set, factorial, real-number-arithmetic, order-properties-of-reals, real-function-space, standard-basis, matrix, matrix-vector-product, matrix-of-a-linear-map, determinant, determinant-and-invertibility, invertible-matrix, euclidean-metric-on-rn, open-ball, interior-and-closure, boundary, convex-hull-of-a-set, jordan-measurable-set, volume-under-linear-map, volume-under-linear-map-examples, lattice-points-on-a-segment, primitive-lattice-triangle]
sources:
  - ref: ferroni-higashitani-ehrhart-examples
    loc: "2.3절 Warm-up examples, Example 2.4 와 Remark 2.6 (p.7)"
    checked: original
    note: "출처의 리브 사면체는 넷째 꼭짓점이 (1, q, q + 1) 이다(q 는 0 이상인 정수). 이 항목의 넷째 꼭짓점 (1, 1, r) 은 출처의 것과 다르고, Remark 2.6 에서 넷째 꼭짓점을 (1, p, q + 1) 로 바꾼 족의 p = 1, r = q + 1 인 경우이다. Example 2.4 가 적은 에르하르트 다항식의 가장 높은 차수의 계수 (q + 1)/6 이 부피이고, r = q + 1 로 읽으면 (4)의 값과 같다. Remark 2.6 은 p 와 q + 1 이 서로소이면 꼭짓점 말고 격자점이 없다는 것을 화이트의 정리로 인용한다. Example 2.4 는 식을 증명 없이 적고, 이 항목은 격자점과 부피를 (1)–(4)에서 직접 계산한다. 꼭짓점 말고 격자점이 없는 단체를 출처는 empty simplex 라 한다(p.7 의 각주 3)."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
격자점과 $\mathbb{Z}^3$은 [[lattice-points-on-a-segment|선분 위의 격자점]]의 것이고, 볼록 껍질 $\operatorname{conv}$는 [[convex-hull-of-a-set|부분집합의 볼록 껍질]], 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이다. $e_1, e_2, e_3$은 $\mathbb{R}^3$의 [[standard-basis|표준기저]]이고, $\mathbb{R}^3$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. 내부 $\operatorname{Int}$는 [[interior-and-closure|내부와 폐포]]의 것이고 경계 $\partial$은 [[boundary|경계]]의 것이다.

자연수 $r$에 대하여 $u_r = (1, 1, r) \in \mathbb{R}^3$으로 두고
$$
R_r = \operatorname{conv}\{0, e_1, e_2, u_r\}
$$
를 **리브의 사면체**(Reeve tetrahedron)라 한다. 다음이 성립한다.

1. (부등식) $R_r$은 다음 네 부등식을 모두 만족하는 $x \in \mathbb{R}^3$ 전체의 집합이다.
   $$
   \begin{gathered}
   x_3 \ge 0, \quad x_1 - \frac{x_3}{r} \ge 0, \\
   x_2 - \frac{x_3}{r} \ge 0, \\
   x_1 + x_2 - \frac{x_3}{r} \le 1
   \end{gathered}
   $$
2. (격자점) $R_r$의 격자점은 $0$, $e_1$, $e_2$, $u_r$의 네 개뿐이다.
3. (내부와 경계) 이 네 점은 모두 $\partial R_r$에 든다. 곧 $\operatorname{Int} R_r$의 격자점은 $0$개이고 $\partial R_r$의 격자점은 $4$개이다.
4. (부피) $R_r$은 조르당 가측이고 $\operatorname{vol}(R_r) = \frac{r}{6}$이다.
5. (부피의 공식이 없다) 모든 자연수 $r$에서
   $$
   \begin{aligned}
   \operatorname{vol}(R_r) = F\bigl(&|\mathbb{Z}^3 \cap \operatorname{Int} R_r|, \\
   &|\mathbb{Z}^3 \cap \partial R_r|\bigr)
   \end{aligned}
   $$
   인 함수 $F : \mathbb{Z} \times \mathbb{Z} \to \mathbb{R}$는 없다.
:::

:::english
Lattice points and $\mathbb{Z}^3$ are as in the entry on lattice points on a segment, the convex hull $\operatorname{conv}$ is as in the entry on convex hulls of subsets, and Jordan measurability and the volume $\operatorname{vol}$ are as in the entry on Jordan measurable sets. $e_1, e_2, e_3$ is the standard basis of $\mathbb{R}^3$, and $\mathbb{R}^3$ carries the Euclidean metric. The interior $\operatorname{Int}$ and the boundary $\partial$ are as in the corresponding entries.

For a natural number $r$ put $u_r = (1, 1, r) \in \mathbb{R}^3$ and call
$$
R_r = \operatorname{conv}\{0, e_1, e_2, u_r\}
$$
a **Reeve tetrahedron**. The following hold.

1. (Inequalities) $R_r$ is the set of all $x \in \mathbb{R}^3$ satisfying the following four inequalities.
   $$
   \begin{gathered}
   x_3 \ge 0, \quad x_1 - \frac{x_3}{r} \ge 0, \\
   x_2 - \frac{x_3}{r} \ge 0, \\
   x_1 + x_2 - \frac{x_3}{r} \le 1
   \end{gathered}
   $$
2. (Lattice points) The only lattice points of $R_r$ are the four points $0$, $e_1$, $e_2$, $u_r$.
3. (Interior and boundary) These four points all lie in $\partial R_r$. That is, $\operatorname{Int} R_r$ contains $0$ lattice points and $\partial R_r$ contains $4$.
4. (Volume) $R_r$ is Jordan measurable and $\operatorname{vol}(R_r) = \frac{r}{6}$.
5. (No formula for the volume) There is no function $F : \mathbb{Z} \times \mathbb{Z} \to \mathbb{R}$ such that
   $$
   \begin{aligned}
   \operatorname{vol}(R_r) = F\bigl(&|\mathbb{Z}^3 \cap \operatorname{Int} R_r|, \\
   &|\mathbb{Z}^3 \cap \partial R_r|\bigr)
   \end{aligned}
   $$
   for every natural number $r$.
:::

## 직관

평면에서는 꼭짓점 말고 격자점이 없는 격자삼각형의 넓이가 언제나 $\frac{1}{2}$입니다([[primitive-lattice-triangle|빈 격자삼각형]]의 (3)). 공간에서도 비슷한 일이 있을 것 같지만, 리브의 사면체가 그 기대를 깨뜨립니다.

바닥의 삼각형 $0, e_1, e_2$는 그대로 두고 넷째 꼭짓점만 $(1, 1)$ 위로 높이 끌어올린다고 생각해 봅시다. 높이가 $r$배가 되면 부피도 $r$배가 됩니다. 그런데 사면체는 위로 갈수록 가늘어지며 비스듬히 뻗어서, 격자점이 줄지어 서 있는 세로 직선들과는 꼭짓점에서만 만납니다. 정수인 $(x_1, x_2)$ 위의 세로 직선은 $(0, 0)$, $(1, 0)$, $(0, 1)$, $(1, 1)$ 위의 네 개만 사면체에 닿고, 저마다 한 점에서만 닿습니다. 그래서 아무리 높이 끌어올려도 새 격자점이 들어오지 않습니다.

## 증명

:::idea
$x = \alpha e_1 + \beta e_2 + \gamma u_r$로 쓰면 $R_r$의 조건은 $\alpha, \beta, \gamma \ge 0$, $\alpha + \beta + \gamma \le 1$이다. $x_1 = \alpha + \gamma$와 $x_2 = \beta + \gamma$가 정수라는 것만으로 $x$가 네 점 가운데 하나로 정해진다.
:::

:::hint
$0 \le \alpha + \gamma \le 1$이고 $0 \le \beta + \gamma \le 1$입니다. $x_1$과 $x_2$가 정수이면 될 수 있는 쌍은 넷뿐입니다.
:::

:::proof
첫째, 둘째, 셋째 열이 $e_1$, $e_2$, $u_r$인 $3 \times 3$ 행렬을 $M$이라 하자. [[determinant|행렬식]]의 (4)에 의해 $\det M = 1 \cdot (1 \cdot r - 0 \cdot 1) = r \ne 0$이므로 $M$은 가역이고([[determinant-and-invertibility|행렬식과 가역성]]의 (1)), 모든 $x \in \mathbb{R}^3$은 실수 $\alpha$, $\beta$, $\gamma$로
$$
x = M(\alpha, \beta, \gamma) = \alpha e_1 + \beta e_2 + \gamma u_r
$$
의 꼴로 정확히 한 가지로 쓰인다. 값을 견주면 $x_1 = \alpha + \gamma$, $x_2 = \beta + \gamma$, $x_3 = r\gamma$이므로
$$
\begin{gathered}
\gamma = \frac{x_3}{r}, \quad \alpha = x_1 - \frac{x_3}{r}, \\
\beta = x_2 - \frac{x_3}{r}, \\
\alpha + \beta + \gamma = x_1 + x_2 - \frac{x_3}{r}
\end{gathered}
$$
이다.

**1의 증명.** 네 점 $0, e_1, e_2, u_r$은 서로 다르다. 볼록 껍질의 (1)의 (i)에 의해 $R_r$의 점은 합이 $1$이고 $0$ 이상인 실수 $\lambda, \alpha, \beta, \gamma$로 $\lambda 0 + \alpha e_1 + \beta e_2 + \gamma u_r$로 쓰이는 점이다. $\lambda = 1 - \alpha - \beta - \gamma$이므로 이것은 $\alpha, \beta, \gamma \ge 0$이고 $\alpha + \beta + \gamma \le 1$이라는 것과 같다. $r > 0$이므로 $\gamma \ge 0$은 $x_3 \ge 0$과 같고, 나머지는 위의 식을 넣은 것이다.

**2의 증명.** 네 점은 모두 $R_r$의 격자점이다. 거꾸로 $x$가 $R_r$의 격자점이라 하자. $\alpha, \beta, \gamma \ge 0$이고 $\alpha + \beta + \gamma \le 1$이므로 $0 \le x_1 = \alpha + \gamma \le 1$, $0 \le x_2 = \beta + \gamma \le 1$이다. $x_1$과 $x_2$는 정수이므로 각각 $0$이거나 $1$이다.

- $x_1 = 0$이고 $x_2 = 0$이면 $\alpha + \gamma = 0$이고 $\beta + \gamma = 0$이다. 세 수는 $0$ 이상이므로 모두 $0$이고 $x = 0$이다.
- $x_1 = 1$이고 $x_2 = 0$이면 $\beta = \gamma = 0$이고 $\alpha = 1$이므로 $x = e_1$이다.
- $x_1 = 0$이고 $x_2 = 1$이면 $\alpha = \gamma = 0$이고 $\beta = 1$이므로 $x = e_2$이다.
- $x_1 = 1$이고 $x_2 = 1$이면 $\alpha = \beta = 1 - \gamma$이고 $1 \ge \alpha + \beta + \gamma = 2 - \gamma$이므로 $\gamma \ge 1$이다. $\gamma \le 1$이므로 $\gamma = 1$, $\alpha = \beta = 0$이고 $x = u_r$이다.

**3의 증명.** $R_r$의 점 $p$를 중심으로 하는 모든 [[open-ball|열린 공]]에 $R_r$에 들지 않는 점이 있으면, $p$의 모든 근방이 $R_r$과도($p$ 자신) $\mathbb{R}^3 - R_r$과도 만나므로 $p \in \partial R_r$이고 $p \notin \operatorname{Int} R_r$이다. $\delta > 0$이라 하자. $p$가 $0$, $e_1$, $e_2$ 가운데 하나이면 $p - \delta e_3$의 셋째 좌표는 $-\delta < 0$이므로 (1)에 의해 $R_r$에 들지 않는다. $p = u_r$이면 $u_r + \delta e_1$에서 $x_1 + x_2 - \frac{x_3}{r} = 1 + \delta > 1$이므로 역시 $R_r$에 들지 않는다. 두 점은 $p$에서 거리 $\delta$만큼 떨어져 있고 $\delta$는 아무 양수나 되므로 네 점은 모두 경계의 점이고 내부의 점이 아니다. $\operatorname{Int} R_r \subseteq R_r$이므로 (2)에 의해 $\operatorname{Int} R_r$에는 격자점이 없다.

$\partial R_r$에 다른 격자점이 없다는 것을 보이려면 $\partial R_r \subseteq R_r$이면 된다. $q \notin R_r$이라 하자. $f_1(x) = -x_3$, $f_2(x) = \frac{x_3}{r} - x_1$, $f_3(x) = \frac{x_3}{r} - x_2$, $f_4(x) = x_1 + x_2 - \frac{x_3}{r} - 1$로 두면, (1)에 의해 어떤 $i$에서 $\eta = f_i(q) > 0$이다. $f_i$에서 좌표에 곱한 수의 절댓값은 모두 $1$ 이하이고 두 점의 좌표의 차는 거리를 넘지 않으므로, $q$와의 거리가 $\frac{\eta}{4}$보다 작은 $x$에서 $f_i(x) \ge \eta - \frac{3\eta}{4} > 0$이고 $x \notin R_r$이다. 곧 $q$의 한 근방이 $R_r$과 만나지 않으므로 $q \notin \partial R_r$이다. 따라서 $\partial R_r$의 격자점은 (2)의 네 점뿐이다.

**4의 증명.** [[volume-under-linear-map-examples|선형사상과 부피의 예]]의 (4)의 (ii)에 의해 $\Delta_3 = \{y \in \mathbb{R}^3 : y_1, y_2, y_3 \ge 0,\ y_1 + y_2 + y_3 \le 1\}$은 조르당 가측이고 부피는 $(3!)^{-1} = \frac{1}{6}$이다. (1)의 증명에 의해 $R_r$은 $y$를 $My$로 보내는 선형사상 $T_M$에 의한 $\Delta_3$의 상이고, 이 선형사상의 행렬은 $M$이다([[matrix-of-a-linear-map|선형사상의 행렬]]). [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (3)에 의해 $R_r$은 조르당 가측이고 $\operatorname{vol}(R_r) = |\det M| \cdot \frac{1}{6} = \frac{r}{6}$이다.

**5의 증명.** 그런 $F$가 있다고 하자. (3)에 의해 모든 자연수 $r$에서 $\operatorname{vol}(R_r) = F(0, 4)$이다. 그러면 (4)에 의해 $\frac{1}{6} = \operatorname{vol}(R_1) = F(0, 4) = \operatorname{vol}(R_2) = \frac{1}{3}$이 되어 모순이다.
:::

## 예시와 반례

:::example[높이가 7 인 사면체의 단면]
$r = 7$일 때 높이 $x_3 = 3$에서 자른 단면을 봅시다. (1)의 부등식은 $x_1 \ge \frac{3}{7}$, $x_2 \ge \frac{3}{7}$, $x_1 + x_2 \le \frac{10}{7}$입니다. 이 단면은 $\left(\frac{3}{7}, \frac{3}{7}\right)$, $\left(1, \frac{3}{7}\right)$, $\left(\frac{3}{7}, 1\right)$이 꼭짓점인 직각삼각형이고, $x_1$과 $x_2$가 둘 다 정수인 점은 없습니다. 두 좌표가 모두 $1$ 이하인 양수이므로 둘 다 $1$이어야 하는데, 그러면 합이 $\frac{10}{7}$을 넘기 때문입니다.
:::

:::counterexample[격자점의 수만으로 부피를 짐작하기]
$R_1$과 $R_{600}$은 격자점이 똑같이 네 개이고 모두 꼭짓점입니다. 그러나 부피는 $\frac{1}{6}$과 $100$입니다. 평면에서는 꼭짓점 말고 격자점이 없는 두 격자삼각형의 넓이가 언제나 같다는 것과 다릅니다.
:::

## 확인 질문

:::check[세 벡터 $e_1$, $e_2$, $u_r$의 정수 계수 결합으로 $\mathbb{Z}^3$의 모든 점을 만들 수 있는 것은 $r$이 얼마일 때인가요?]
$r = 1$일 때뿐입니다. $e_3 = \alpha e_1 + \beta e_2 + \gamma u_r$이면 셋째 좌표에서 $r\gamma = 1$이므로 $\gamma = \frac{1}{r}$이고, 이것이 정수인 것은 $r = 1$일 때뿐입니다. $r = 1$이면 $e_3 = u_1 - e_1 - e_2$이므로 모든 정수점이 나옵니다. $r \ge 2$이면 $R_r$은 꼭짓점 말고 격자점이 없는데도 세 변 벡터가 $\mathbb{Z}^3$을 만들지 못합니다.
:::

:::check[$R_r$을 $2$배로 늘린 집합 $\{2x : x \in R_r\}$에 $(1, 1, 1)$이 드는 것은 $r$이 얼마일 때인가요?]
$\frac{1}{2}(1, 1, 1)$이 $R_r$에 드는지 보면 됩니다. (1)의 부등식은 $\frac{1}{2} \ge 0$, $\frac{1}{2} - \frac{1}{2r} \ge 0$(두 번), $1 - \frac{1}{2r} \le 1$이고, 모든 자연수 $r$에서 성립합니다. 따라서 언제나 듭니다. 늘리면 꼭짓점이 아닌 격자점이 나타날 수 있습니다.
:::
