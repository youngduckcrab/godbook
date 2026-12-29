---
title: 빈 격자삼각형
title_en: Empty Lattice Triangles
aliases: [격자삼각형, 기본 격자삼각형, 격자삼각형의 넓이, empty lattice triangle, primitive lattice triangle, elementary triangle, unimodular triangle]
kind: theorem
field: convex-geometry
msc: ["52C05", "11H06"]
level: undergrad
summary: "세 꼭짓점이 한 직선 위에 있지 않은 격자점인 삼각형의 넓이는 두 변 벡터가 만드는 행렬식의 절댓값의 절반이고 1/2 이상이다. 꼭짓점 말고는 격자점이 없는 것, 두 변 벡터가 ℤ² 의 ℤ-기저인 것, 넓이가 1/2 인 것은 서로 같은 말이다."
proof: full
requires: [function, injective-surjective-bijective, even-and-odd, prime-number, factorial, floor-function, real-number-arithmetic, order-properties-of-reals, absolute-value, real-function-space, linear-independence, matrix, matrix-vector-product, matrix-of-a-linear-map, invertible-matrix, determinant, determinant-and-invertibility, independence-and-basis-of-modules, geometric-simplex, convex-hull-of-a-set, extreme-point, jordan-measurable-set, volume-under-linear-map, volume-under-linear-map-examples, lattice-in-rn, lattice-points-on-a-segment]
sources:
  - ref: hol-light-polyhedra-and-pick
    loc: "PICK_ELEMENTARY_TRIANGLE, 100/pick.ml:343; PICK_ELEMENTARY_TRIANGLE_0, 100/pick.ml:242; INTEGRAL_BASIS_UNIMODULAR, 100/pick.ml:195"
    checked: original
    note: "출처의 정리는 격자점이 세 꼭짓점뿐인 볼록 껍질의 넓이가, 세 점이 한 직선 위에 있으면 0, 아니면 1/2 이라는 것이다. (3)의 (가)에서 (라)로 가는 방향이다. 좌표에서 바닥을 뺀 점과 그것을 1 에서 뺀 점 가운데 하나가 삼각형에 든다는 논법은 PICK_ELEMENTARY_TRIANGLE_0 의 증명에 있고, 이 항목도 같은 논법을 쓴다. 행렬식의 절댓값이 1 이라는 것을 출처는 INTEGRAL_BASIS_UNIMODULAR 에서 역사상의 행렬식도 정수라는 것으로 얻고, 이 항목은 격자의 여부피로 얻는다."
  - ref: afp-polytopes-and-pick
    loc: "elem_triangle_area_is_half, Elementary_Triangle_Area.thy:191; elem_triangle_integral_mat_bij, Elementary_Triangle_Area.thy:67; nonint_in_square_img_IMP_nonint_triangle_img, Elementary_Triangle_Area.thy:9"
    checked: original
    note: "출처는 격자점이 꼭짓점뿐인 삼각형을 elem_triangle 이라 부르고 넓이가 1/2 임을 증명한다. 두 변 벡터의 행렬이 정수점 전체를 정수점 전체로 옮기는 전단사라는 것을 거친다. 이 항목의 (3)에서는 (나)가 그 자리에 있다. 단위정사각형의 점을 좌표마다 1 에서 뺀 점으로 바꾸어 삼각형 안으로 옮기는 논법은 Elementary_Triangle_Area.thy:9 의 보조정리이다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.4절 Counting lattice points: Ehrhart theory, Proposition 5.4.3 앞의 문단 (p.91)"
    checked: original
    note: "출처는 한 꼭짓점에서 나머지 꼭짓점으로 가는 벡터들이 단체를 품는 아핀 부분공간의 격자의 기저일 때 그 격자 단체를 unimodular 라 한다. 삼각형에서는 (3)의 (나)이다."
  - ref: ferroni-higashitani-ehrhart-examples
    loc: "2.3절 Warm-up examples, Remark 2.6 과 각주 3 (p.7)"
    checked: original
    note: "출처는 꼭짓점 말고 격자점이 없는 단체를 empty simplex 라 한다. 빈 격자삼각형은 평면의 삼각형인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
격자점과 $\mathbb{Z}^2$은 [[lattice-points-on-a-segment|선분 위의 격자점]]의 것이고, 볼록 껍질 $\operatorname{conv}$는 [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 것이다. $\det$는 [[determinant|행렬식]], 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]], $\mathbb{Z}^2$의 $\mathbb{Z}$-기저는 [[lattice-in-rn|ℝⁿ 의 격자와 여부피]]의 것이다. $\mathbb{R}^2$에서는 $\operatorname{vol}$을 **넓이**라 부른다.

**격자삼각형.** $a, b, c \in \mathbb{Z}^2$에 대하여 $v = b - a$, $w = c - a$로 두고, 첫째 열이 $v$, 둘째 열이 $w$인 $2 \times 2$ 행렬을 $M$이라 하자. $\det M = v_1 w_2 - v_2 w_1$이다. $\det M \ne 0$일 때, 곧 $v$와 $w$가 [[linear-independence|일차독립]]일 때 $T = \operatorname{conv}\{a, b, c\}$를 $a$, $b$, $c$가 꼭짓점인 **격자삼각형**(lattice triangle)이라 한다. $T$에 드는 격자점이 $a$, $b$, $c$뿐인 격자삼각형을 **빈 격자삼각형**(empty lattice triangle)이라 한다.

$T$가 $a$, $b$, $c$가 꼭짓점인 격자삼각형일 때 다음이 성립한다.

1. (좌표와 꼭짓점) 모든 $x \in \mathbb{R}^2$는 실수 $s$, $t$로 $x = a + sv + tw$의 꼴로 정확히 한 가지로 쓰이고, $x \in T$인 것은 정확히 $s \ge 0$, $t \ge 0$, $s + t \le 1$일 때이다. $a$, $b$, $c$는 서로 다르고, $T$의 [[extreme-point|극점]] 전체의 집합은 $\{a, b, c\}$이다.
2. (넓이) $T$는 조르당 가측이고
   $$
   \operatorname{vol}(T) = \frac{|\det M|}{2}
   $$
   이다. $|\det M|$은 자연수이므로 $\operatorname{vol}(T) \ge \frac{1}{2}$이다.
3. (빈 격자삼각형) 다음 넷은 서로 같은 말이다.
   - (가) $T$는 빈 격자삼각형이다.
   - (나) $v$, $w$는 $\mathbb{Z}^2$의 $\mathbb{Z}$-기저이다. 곧 모든 $x \in \mathbb{Z}^2$는 정수 $p$, $q$로 $x = pv + qw$의 꼴로 정확히 한 가지로 쓰인다.
   - (다) $|\det M| = 1$이다.
   - (라) $\operatorname{vol}(T) = \frac{1}{2}$이다.
:::

:::english
Lattice points and $\mathbb{Z}^2$ are as in the entry on lattice points on a segment, and the convex hull $\operatorname{conv}$ is as in the entry on convex hulls of subsets. $\det$ is as in the entry on determinants, Jordan measurability and the volume $\operatorname{vol}$ are as in the entry on Jordan measurable sets, and a $\mathbb{Z}$-basis of $\mathbb{Z}^2$ is as in the entry on lattices in $\mathbb{R}^n$. In $\mathbb{R}^2$ we call $\operatorname{vol}$ the **area**.

**Lattice triangles.** For $a, b, c \in \mathbb{Z}^2$ put $v = b - a$, $w = c - a$, and let $M$ be the $2 \times 2$ matrix with first column $v$ and second column $w$. Then $\det M = v_1 w_2 - v_2 w_1$. When $\det M \ne 0$, that is, when $v$ and $w$ are linearly independent, $T = \operatorname{conv}\{a, b, c\}$ is called the **lattice triangle** with vertices $a$, $b$, $c$. A lattice triangle whose only lattice points are $a$, $b$, $c$ is called an **empty lattice triangle**.

Let $T$ be the lattice triangle with vertices $a$, $b$, $c$. The following hold.

1. (Coordinates and vertices) Every $x \in \mathbb{R}^2$ can be written in exactly one way as $x = a + sv + tw$ with real numbers $s$, $t$, and $x \in T$ exactly when $s \ge 0$, $t \ge 0$ and $s + t \le 1$. The points $a$, $b$, $c$ are distinct, and the set of all extreme points of $T$ is $\{a, b, c\}$.
2. (Area) $T$ is Jordan measurable and
   $$
   \operatorname{vol}(T) = \frac{|\det M|}{2}.
   $$
   Since $|\det M|$ is a natural number, $\operatorname{vol}(T) \ge \frac{1}{2}$.
3. (Empty lattice triangles) The following four are equivalent.
   - (가) $T$ is an empty lattice triangle.
   - (나) $v$, $w$ is a $\mathbb{Z}$-basis of $\mathbb{Z}^2$; that is, every $x \in \mathbb{Z}^2$ can be written in exactly one way as $x = pv + qw$ with integers $p$, $q$.
   - (다) $|\det M| = 1$.
   - (라) $\operatorname{vol}(T) = \frac{1}{2}$.
:::

## 직관

삼각형을 아무리 길고 가늘게 그려도, 꼭짓점이 격자점이면 넓이는 $\frac{1}{2}$ 아래로 내려가지 않습니다. 넓이의 두 배가 정수 네 개로 계산한 행렬식의 절댓값이기 때문입니다. 그리고 꼭짓점 말고 격자점이 하나도 없는 삼각형은 모두 이 가장 작은 넓이를 갖습니다.

타일에 비유해 봅시다. $v$와 $w$가 두 변인 평행사변형 타일을 평면에 빈틈없이 깔면 타일의 꼭짓점들은 모두 격자점입니다. 타일 안이나 변 위에 다른 격자점이 남아 있지 않다면 타일의 꼭짓점이 격자점 전부입니다. 이것이 (나)입니다. 평행사변형은 삼각형 $T$와 그것을 반 바퀴 돌린 삼각형으로 이루어지고, 반 바퀴 돌리기는 격자점을 격자점으로 옮깁니다. 그래서 타일에 남은 격자점이 있으면 $T$에도 있습니다. 삼각형 하나만 조사해도 되는 까닭이 이것입니다.

## 증명

:::idea
$T$는 넓이가 $\frac{1}{2}$인 삼각형 $\{(s, t) : s, t \ge 0,\ s + t \le 1\}$을 $M$으로 옮기고 평행이동한 것이다. (3)에서는 정수점의 좌표에서 정수 부분을 빼 평행사변형 안으로 옮기고, 필요하면 반 바퀴 돌려 $T$ 안으로 옮긴다.
:::

:::hint
$0 \le s, t < 1$이고 $sv + tw$가 정수점이라 합시다. $s + t \le 1$이면 $a + sv + tw$가 $T$의 격자점입니다. $s + t > 1$이면 어떤 점을 보면 될까요?
:::

:::hint
(나)와 (다)는 $T_M(\mathbb{Z}^2)$의 여부피와 $\mathbb{Z}^2$의 여부피를 견주면 됩니다.
:::

:::proof
$\det M$의 식은 [[determinant|행렬식]]의 (4)이고, $\det M \ne 0$과 $v$, $w$의 일차독립이 같은 말이라는 것은 [[determinant-and-invertibility|행렬식과 가역성]]의 (3)이다. [[matrix-vector-product|행렬과 벡터의 곱]]의 정의에 의해 $(s, t) \in \mathbb{R}^2$에서 $M(s, t) = sv + tw$이다.

**1의 증명.** $\det M \ne 0$이므로 $M$은 가역이고, 모든 $y \in \mathbb{R}^2$에 대하여 $M(s, t) = y$인 $(s, t)$가 정확히 하나, 곧 $M^{-1}y$이다. $y = x - a$에 쓰면 첫 주장이 나온다. $a$, $b$, $c$의 $(s, t)$는 각각 $(0, 0)$, $(1, 0)$, $(0, 1)$이므로 세 점은 서로 다르다. 볼록 껍질의 (1)의 (i)에 의해 $T$의 점은 $\lambda_a, \lambda_b, \lambda_c \ge 0$, $\lambda_a + \lambda_b + \lambda_c = 1$인 실수로
$$
\lambda_a a + \lambda_b b + \lambda_c c = a + \lambda_b v + \lambda_c w
$$
로 쓰이는 점이다. $s = \lambda_b$, $t = \lambda_c$로 두면 조건은 $s \ge 0$, $t \ge 0$, $1 - s - t \ge 0$이다.

$\mu_a + \mu_b + \mu_c = 0$이고 $\mu_a a + \mu_b b + \mu_c c = 0$인 실수가 있으면 $\mu_b v + \mu_c w = 0$이므로 $\mu_b = \mu_c = 0$이고 $\mu_a = 0$이다. 곧 $\{a, b, c\}$는 [[geometric-simplex|기하적으로 독립]]이고, 극점의 (5)의 (iii)에 의해 $T$의 극점은 정확히 $a$, $b$, $c$이다.

**2의 증명.** $\Delta_2 = \{(s, t) \in \mathbb{R}^2 : s \ge 0,\ t \ge 0,\ s + t \le 1\}$은 [[volume-under-linear-map-examples|선형사상과 부피의 예]]의 (4)의 (ii)에 의해 조르당 가측이고 넓이는 $(2!)^{-1} = \frac{1}{2}$이다. (1)에 의해 $T$는 $y$에서의 값이 $My + a$인 사상에 의한 $\Delta_2$의 상이다. [[matrix-of-a-linear-map|선형사상의 행렬]]에 의해 선형사상 $T_M$의 행렬은 $M$이므로, [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (4)에 의해 $T$는 조르당 가측이고 $\operatorname{vol}(T) = |\det M| \cdot \frac{1}{2}$이다. $v$, $w$의 값은 정수이므로 $\det M$은 정수이고([[even-and-odd]]에서 받아들인 사실), $0$이 아니므로 $|\det M| \ge 1$이다([[prime-number|소수]]의 (Z1)).

**3의 증명.** (2)에 의해 (다)와 (라)는 같은 말이다.

(가) $\Rightarrow$ (나). $T$가 빈 격자삼각형이고 $x \in \mathbb{Z}^2$라 하자. (1)을 점 $a + x$에 쓰면 $x = \alpha v + \beta w$인 실수 $\alpha$, $\beta$가 있다. $s = \alpha - \lfloor \alpha \rfloor$, $t = \beta - \lfloor \beta \rfloor$로 두면 [[floor-function|바닥 함수]]의 (3)에 의해 $0 \le s < 1$, $0 \le t < 1$이고,
$$
y = sv + tw = x - \lfloor \alpha \rfloor v - \lfloor \beta \rfloor w
$$
는 $\mathbb{Z}^2$의 점이다.

$s + t > 1$이라 하자. $y' = v + w - y = (1 - s)v + (1 - t)w$는 $\mathbb{Z}^2$의 점이고 $1 - s > 0$, $1 - t > 0$, $(1 - s) + (1 - t) < 1$이다. (1)에 의해 $a + y'$은 $T$의 격자점이므로 $a$, $b$, $c$ 가운데 하나이고, 좌표가 하나로 정해지므로 $(1 - s, 1 - t)$는 $(0, 0)$, $(1, 0)$, $(0, 1)$ 가운데 하나이다. 이 세 쌍에는 모두 $0$이 들어 있으므로 모순이다.

따라서 $s + t \le 1$이고, $a + y$는 $T$의 격자점이므로 $(s, t)$는 $(0, 0)$, $(1, 0)$, $(0, 1)$ 가운데 하나이다. $s < 1$이고 $t < 1$이므로 $s = t = 0$이다. 곧 $\alpha$와 $\beta$는 정수이고 $x$는 $v$, $w$의 정수 계수 결합이다. 계수가 하나로 정해진다는 것은 (1)이고, [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (2)에 의해 $v$, $w$는 $\mathbb{Z}^2$의 $\mathbb{Z}$-기저이다.

(나) $\Rightarrow$ (가). $x$가 $T$의 격자점이라 하고 (1)의 $s$, $t$로 $x = a + sv + tw$로 쓰자. $x - a \in \mathbb{Z}^2$이므로 $x - a = pv + qw$인 정수 $p$, $q$가 있고, (1)의 유일성에 의해 $s = p$, $t = q$이다. $s$, $t$는 $0$ 이상인 정수이고 $s + t \le 1$이므로 $(s, t)$는 $(0, 0)$, $(1, 0)$, $(0, 1)$ 가운데 하나이고, $x$는 $a$, $b$, $c$ 가운데 하나이다.

(나) $\Rightarrow$ (다). ℝⁿ 의 격자와 여부피의 (1)의 (iii)에 의해 $\mathbb{Z}^2$은 여부피가 $1$인 격자이다. $v$, $w$가 $\mathbb{Z}^2$의 $\mathbb{Z}$-기저이면 여부피의 정의에 의해 $|\det M| = \operatorname{covol}(\mathbb{Z}^2) = 1$이다.

(다) $\Rightarrow$ (나). 같은 (1)의 (iii)에 의해 $H = \{pv + qw : p, q \in \mathbb{Z}\} = T_M(\mathbb{Z}^2)$은 여부피가 $|\det M| = 1$인 격자이고 $v$, $w$는 $H$의 $\mathbb{Z}$-기저이다. $H$는 $\mathbb{Z}^2$의 부분군이고 여부피가 같으므로, 그 항목의 (2)의 (ii)에 의해 $H = \mathbb{Z}^2$이다.
:::

## 예시와 반례

:::example[길지만 비어 있는 삼각형]
$a = (0, 0)$, $b = (5, 3)$, $c = (3, 2)$이면 $\det M = 5 \cdot 2 - 3 \cdot 3 = 1$입니다. (3)에 의해 이 삼각형에는 꼭짓점 말고 격자점이 없고 넓이는 $\frac{1}{2}$입니다. 또 모든 정수점이 $(5, 3)$과 $(3, 2)$의 정수 계수 결합입니다. 예를 들어 $(1, 0) = 2(5, 3) - 3(3, 2)$이고 $(0, 1) = -3(5, 3) + 5(3, 2)$입니다.
:::

:::counterexample[안쪽에 격자점이 하나 있는 삼각형]
$a = (0, 0)$, $b = (2, 1)$, $c = (1, 2)$이면 $\det M = 4 - 1 = 3$이고 넓이는 $\frac{3}{2}$입니다. $(1, 1) = \frac{1}{3}b + \frac{1}{3}c$는 $T$의 격자점입니다. $v = (2, 1)$과 $w = (1, 2)$의 정수 계수 결합으로는 $(1, 1)$을 만들 수 없습니다. 계수가 $\frac{1}{3}$, $\frac{1}{3}$ 하나로 정해져 있기 때문입니다.
:::

:::counterexample[안쪽만 비어 있는 삼각형]
$a = (0, 0)$, $b = (2, 0)$, $c = (0, 1)$이면 $\det M = 2$이고 넓이는 $1$입니다. $T$의 격자점은 $(0, 0)$, $(1, 0)$, $(2, 0)$, $(0, 1)$이고, 모두 변 위에 있습니다. 빈 격자삼각형의 정의가 변 위의 격자점까지 금지한다는 것이 중요합니다.
:::

## 확인 질문

:::check[빈 격자삼각형의 변은 얼마든지 길 수 있나요?]
그렇습니다. 자연수 $n$에 대하여 $a = (0, 0)$, $b = (n, 1)$, $c = (n + 1, 1)$이면 $\det M = n - (n + 1) = -1$이므로 (3)에 의해 빈 격자삼각형입니다. $a$와 $b$를 잇는 변의 길이는 $n$보다 큽니다.
:::

:::check[$b - a = (1, 1)$, $c - a = (1, -1)$인 격자삼각형에는 꼭짓점이 아닌 격자점이 어디에 있나요?]
$\det M = 1 \cdot (-1) - 1 \cdot 1 = -2$이므로 넓이는 $1$이고, (3)에 의해 꼭짓점이 아닌 격자점이 있습니다. $a + (1, 0) = a + \frac{1}{2}v + \frac{1}{2}w$가 그것이고, $b$와 $c$를 잇는 변의 가운데 점입니다.
:::
