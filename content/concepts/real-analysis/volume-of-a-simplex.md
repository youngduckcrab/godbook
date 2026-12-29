---
title: 단체의 부피
title_en: Volume of a Simplex
aliases: [사면체의 부피, 행렬식과 단체의 부피, 꼭짓점으로 구하는 부피, simplex volume formula, volume of a tetrahedron]
kind: theorem
field: real-analysis
msc: ["26B15", "52A38"]
level: undergrad
summary: "d차원 공간에서 점 d + 1 개의 볼록 껍질의 부피는, 한 점에서 나머지 점으로 가는 벡터를 열로 놓은 행렬식의 절댓값을 d! 로 나눈 것이다. 행렬식이 0 인 것은 점들이 기하적으로 독립이 아닌 것과 같고, 그때 부피는 0 이다. 점이 모두 격자점이고 행렬식이 0 이 아니면 부피의 d! 배는 자연수이다."
requires: [standard-basis, convex-hull-of-a-set, geometric-simplex, polytope, direction-space-of-a-convex-set, jordan-measurable-set, volume-under-linear-map, volume-under-linear-map-examples, determinant, determinant-and-invertibility, one-sided-inverse-of-square-matrix, matrix-vector-product, matrix-of-a-linear-map, linear-independence, dimension-of-subspace, factorial, lattice-points-on-a-segment, primitive-lattice-triangle, determinant-over-a-commutative-ring]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.7절 Proposition 10.7.1, p.134; 10.6절 Exercise 10.6.5, p.133"
    checked: original
    note: "Exercise 10.6.5 는 꼭짓점의 좌표로 삼각형의 넓이를 적는 식을 그린 정리로 보이라고 하고, (1)의 d = 2 인 경우이다. Proposition 10.7.1 은 선형사상이 직사각형(상자)의 부피를 행렬식의 절댓값만큼 바꾼다는 것이고, 증명은 기본행렬에서 보이면 된다고 하고 연습으로 남긴다. 이 항목은 같은 사실을 단체에 써서 모든 차원에서 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$d$는 자연수이고 $v_0, v_1, \dots, v_d \in \mathbb{R}^d$이다. 이 가운데 같은 점이 있어도 된다. $k$번째 열이 $v_k - v_0$인 $d \times d$ 행렬을 $M$이라 하고
$$
T = \operatorname{conv}\{v_0, v_1, \dots, v_d\}
$$
로 두자. $\operatorname{conv}$는 [[convex-hull-of-a-set|볼록 껍질]], $\det$는 [[determinant|행렬식]], 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이고, $d!$은 [[factorial|계승]]이다. 다음이 성립한다.

1. (부피) $T$는 조르당 가측이고
   $$
   \operatorname{vol}(T) = \frac{|\det M|}{d!}
   $$
   이다. 특히 $|\det M|$은 $v_0, \dots, v_d$에 번호를 붙이는 순서에 상관없다.
2. (행렬식이 0 인 경우) 다음 넷은 서로 같은 말이다.
   - (가) $\det M \ne 0$이다.
   - (나) $v_0, \dots, v_d$는 서로 다르고 집합 $\{v_0, \dots, v_d\}$는 [[geometric-simplex|기하적으로 독립]]이다.
   - (다) $\dim T = d$이다.
   - (라) $\operatorname{vol}(T) > 0$이다.
3. (격자점인 경우) $v_0, \dots, v_d$가 모두 [[lattice-points-on-a-segment|격자점]]이면 $d!\operatorname{vol}(T) = |\det M|$은 $0$ 이상인 정수이다. 따라서 $\det M \ne 0$이면 $\operatorname{vol}(T) \ge \frac{1}{d!}$이다.
:::

:::english
$d$ is a natural number and $v_0, v_1, \dots, v_d \in \mathbb{R}^d$. Some of these points may coincide. Let $M$ be the $d \times d$ matrix whose $k$-th column is $v_k - v_0$ and put
$$
T = \operatorname{conv}\{v_0, v_1, \dots, v_d\}.
$$
$\operatorname{conv}$ is the convex hull, $\det$ the determinant, Jordan measurability and the volume $\operatorname{vol}$ are those of the entry on Jordan measurable sets, and $d!$ is the factorial. The following hold.

1. (Volume) $T$ is Jordan measurable and
   $$
   \operatorname{vol}(T) = \frac{|\det M|}{d!}.
   $$
   In particular, $|\det M|$ does not depend on the order in which $v_0, \dots, v_d$ are numbered.
2. (When the determinant is zero) The following four are equivalent.
   - (a) $\det M \ne 0$.
   - (b) $v_0, \dots, v_d$ are distinct and the set $\{v_0, \dots, v_d\}$ is geometrically independent.
   - (c) $\dim T = d$.
   - (d) $\operatorname{vol}(T) > 0$.
3. (Lattice points) If $v_0, \dots, v_d$ are all lattice points, then $d!\operatorname{vol}(T) = |\det M|$ is an integer at least $0$. Hence if $\det M \ne 0$, then $\operatorname{vol}(T) \ge \frac{1}{d!}$.
:::

## 직관

$v_0$에서 나머지 꼭짓점으로 가는 $d$개의 벡터는 평행육면체를 만들고, 그 부피는 행렬식의 절댓값입니다. 단체는 이 평행육면체의 한 귀퉁이를 잘라 낸 것입니다. 평면에서는 평행사변형의 절반이 삼각형이고, 공간에서는 평행육면체의 $\frac{1}{6}$이 사면체입니다. $d$차원에서는 이 비가 $\frac{1}{d!}$입니다.

모든 단체는 원점과 $e_1, \dots, e_d$를 꼭짓점으로 하는 단체를 아핀 사상으로 옮긴 것입니다. 아핀 사상은 부피를 모두 같은 비율로 바꾸므로, 이 단체 하나의 부피만 알면 됩니다.

## 증명

:::idea
$x$를 $Mx + v_0$으로 보내는 사상은 $0, e_1, \dots, e_d$를 $v_0, v_1, \dots, v_d$로 보낸다. 표준적인 단체의 부피 $\frac{1}{d!}$과 선형사상이 부피를 바꾸는 비율 $|\det M|$을 곱한다.
:::

:::hint
$x_1, \dots, x_d \ge 0$이고 $x_1 + \cdots + x_d \le 1$인 점을 $0, e_1, \dots, e_d$의 볼록 결합으로 적어 봅니다.
:::

:::proof
**(1)의 증명.** 모든 $k$에서 $x_k \ge 0$이고 $x_1 + \cdots + x_d \le 1$인 $x \in \mathbb{R}^d$ 전체의 집합을 $\Delta_d$라 하자. [[volume-under-linear-map-examples|선형사상과 부피의 예]]의 (4)의 (ii)에 의해 $\Delta_d$는 조르당 가측이고 $\operatorname{vol}(\Delta_d) = \frac{1}{d!}$이다. $x \in \Delta_d$이면 $x_0 = 1 - x_1 - \cdots - x_d$로 둘 때
$$
x = x_0 \cdot 0 + x_1 e_1 + \cdots + x_d e_d
$$
이고 계수는 $0$ 이상이며 합이 $1$이다($e_k$는 [[standard-basis|표준기저]]). 거꾸로 $0, e_1, \dots, e_d$의 볼록 결합은 $\Delta_d$에 든다. 따라서 $\Delta_d = \operatorname{conv}\{0, e_1, \dots, e_d\}$이다.

$x$에서의 값이 $Mx + v_0$인 함수를 $\theta : \mathbb{R}^d \to \mathbb{R}^d$라 하자. $\theta$는 아핀 사상이고 $\theta(0) = v_0$이며, $Me_k$는 $M$의 $k$번째 열이므로 $\theta(e_k) = v_k$이다([[matrix-vector-product|행렬과 벡터의 곱]]의 3). [[polytope|다포체]]의 (4)의 (i)에 의해 $\theta(\Delta_d) = \operatorname{conv}\{v_0, \dots, v_d\} = T$이다. $x$를 $Mx$로 보내는 선형사상의 행렬은 $M$이므로([[matrix-of-a-linear-map|선형사상의 행렬]]의 2) [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (4)에 의해 $T$는 조르당 가측이고 $\operatorname{vol}(T) = |\det M| \cdot \frac{1}{d!}$이다. $T$는 번호를 붙이는 순서에 상관없으므로 $|\det M| = d!\operatorname{vol}(T)$도 그렇다.

**(2)의 증명.** (1)에 의해 (가)와 (라)는 같은 말이다. $\det M \ne 0$인 것은 정확히 $M$이 가역일 때이고([[determinant-and-invertibility|행렬식과 가역성]]의 1), 이것은 정확히 $M$의 열 $v_1 - v_0, \dots, v_d - v_0$이 [[linear-independence|일차독립]]일 때이다([[one-sided-inverse-of-square-matrix|정사각행렬의 한쪽 역]]의 (가), (바)). 다포체의 (3)의 (i)에 의해 $\operatorname{Dir} T$는 이 $d$개의 벡터가 생성하는 부분공간이고 $\dim T$는 그 [[direction-space-of-a-convex-set|차원]]이다. $d$개의 벡터가 생성하는 부분공간의 차원이 $d$인 것은 정확히 그 벡터들이 일차독립일 때이므로([[dimension-of-subspace|부분공간의 차원]]의 4), 이것은 (다)와 같은 말이다.

(나)와 같은 말임을 보인다. 실수 $c_0, \dots, c_d$가 $\sum_{k=0}^{d} c_k = 0$이고 $\sum_{k=0}^{d} c_k v_k = 0$이면 $\sum_{k=1}^{d} c_k (v_k - v_0) = 0$이다. 거꾸로 $\sum_{k=1}^{d} c_k (v_k - v_0) = 0$이면 $c_0 = -c_1 - \cdots - c_d$로 두어 앞의 두 식을 얻는다. 따라서 $v_1 - v_0, \dots, v_d - v_0$이 일차독립인 것은 정확히 앞의 두 식을 만족하는 $c_0, \dots, c_d$가 모두 $0$인 것뿐일 때이다. $v_j = v_k$이고 $j \ne k$이면 $c_j = 1$, $c_k = -1$이고 나머지가 $0$인 것이 두 식을 만족하므로 이때 $v_0, \dots, v_d$는 서로 다르다. 서로 다르면 이 조건은 집합 $\{v_0, \dots, v_d\}$가 기하적으로 독립이라는 것이다.

**(3)의 증명.** $M$의 성분은 모두 정수이다. [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4)를 정수를 실수로 보는 환 준동형 $\mathbb{Z} \to \mathbb{R}$에 쓰고 (5)를 쓰면, $\det M$은 $\mathbb{Z}$ 위의 행렬로 계산한 행렬식과 같으므로 정수이다. (1)에 의해 $d!\operatorname{vol}(T) = |\det M|$이다. $0$이 아닌 정수의 절댓값은 $1$ 이상이다.
:::

## 예시와 반례

:::example[선분과 삼각형]
$d = 1$이면 $M$은 성분이 $v_1 - v_0$ 하나인 행렬이고 부피는 선분의 길이 $|v_1 - v_0|$입니다. $d = 2$이면 부피는 $\tfrac{1}{2}|\det M|$이고, 꼭짓점이 격자점인 삼각형에서는 [[primitive-lattice-triangle|빈 격자삼각형]]의 (2)와 같은 식입니다. 예컨대 $(0, 0)$, $(1, 2)$, $(2, 1)$이면 $\det M = 1 \cdot 1 - 2 \cdot 2 = -3$이고 넓이는 $\tfrac{3}{2}$입니다.
:::

:::example[정육면체의 꼭짓점 넷으로 만든 사면체]
$v_0 = (0, 0, 0)$, $v_1 = (1, 1, 0)$, $v_2 = (1, 0, 1)$, $v_3 = (0, 1, 1)$이면
$$
\det \begin{pmatrix} 1 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 1 \end{pmatrix} = -2
$$
이므로 부피는 $\tfrac{2}{6} = \tfrac{1}{3}$입니다. 단위 정육면체에서 이 사면체를 빼면 네 귀퉁이에 사면체가 남고, 귀퉁이 하나의 부피는 $\tfrac{1}{6}$입니다. $\tfrac{1}{3} + 4 \cdot \tfrac{1}{6} = 1$이 되어 맞습니다.
:::

:::counterexample[꼭짓점이 하나 더 많은 경우]
정사각형 $[0, 1]^2$의 꼭짓점은 $4$개입니다. 이 가운데 $(0, 0)$, $(1, 0)$, $(0, 1)$만 써서 (1)의 식을 계산하면 $\tfrac{1}{2}$이지만 정사각형의 넓이는 $1$입니다. (1)은 점이 $d + 1$개일 때의 식이고, 꼭짓점이 더 많은 다포체의 부피는 단체로 나누어 더해야 합니다.
:::

## 확인 질문

:::check[한 평면에 놓인 네 점]
$\mathbb{R}^3$의 네 점 $(0, 0, 0)$, $(1, 0, 1)$, $(0, 1, 1)$, $(1, 1, 2)$의 볼록 껍질의 부피는 얼마입니까?

---

넷째 점은 둘째 점과 셋째 점의 합이므로 $M$의 열은 일차독립이 아니고 $\det M = 0$입니다. 부피는 $0$입니다. 네 점은 모두 평면 $x_3 = x_1 + x_2$에 있습니다.
:::

:::check[꼭짓점을 두 배로 늘리면]
단체의 모든 꼭짓점의 좌표를 $t > 0$배 하면 부피는 몇 배가 됩니까?

---

$M$의 모든 성분이 $t$배가 되므로 $\det M$은 $t^d$배가 되고, 부피도 $t^d$배가 됩니다.
:::
