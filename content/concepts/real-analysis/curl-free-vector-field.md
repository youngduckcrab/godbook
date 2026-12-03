---
title: 회전이 없는 벡터장
title_en: Curl-Free Vector Field
aliases: [회전이 없는 벡터장, 회전이 없다, 연속미분가능한 벡터장, curl-free vector field, curl-free, irrotational vector field, 퍼텐셜이 있으면 회전이 없다]
kind: definition
field: real-analysis
msc: ["26B12"]
level: undergrad
summary: "열린집합 U ⊆ ℝⁿ 위의 연속미분가능한 벡터장 F 가 모든 j, k 와 모든 점에서 ∂_k F_j = ∂_j F_k 를 만족하면 회전이 없다고 한다. 퍼텐셜이 있는 연속미분가능한 벡터장은 회전이 없고, 그 퍼텐셜은 두 번 연속미분가능하다. 그래서 한 점에서라도 조건이 어긋나면 그 점을 품는 어느 열린집합 위에서도 퍼텐셜이 없다. 회전이 없다는 것은 점마다의 조건이고 제한과 일차결합을 따라간다."
requires: [real-number-arithmetic, real-function-space, standard-basis, open-ball, open-set-in-metric-space, absolute-value, continuity-of-maps-into-rn, subspace-and-continuity, partial-derivative, continuously-differentiable-map, second-partial-derivatives, symmetry-of-mixed-partial-derivatives, vector-field-and-line-integral, potential-of-a-vector-field]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.3절 Path independence, 9.3.1소절 Path independent integrals, Theorem 9.3.6 의 가정과 그 뒤 문단 (p.87); Example 9.3.7 (p.88); 9.3.2소절 Vector fields, Definition 9.3.8 (p.88)"
    checked: original
    note: "출처 Theorem 9.3.6 은 별 모양 영역 위의 연속미분가능한 일차 미분형식 ω = ω₁ dx₁ + ⋯ + ω_n dx_n 이 모든 j, k 에서 ∂ω_j/∂x_k = ∂ω_k/∂x_j 를 만족하면 df = ω 인 두 번 연속미분가능한 f 가 있다고 하고, 그 뒤 문단에서 이 조건이 바로 이계 편도함수가 교환된다는 조건이며, df = ω 이고 f 가 두 번 연속미분가능하면 ∂ω_j/∂x_k = ∂²f/∂x_k∂x_j = ∂²f/∂x_j∂x_k = ∂ω_k/∂x_j 이므로 '조건은 분명히 필요하다'고 적는다. (3)은 이 필요조건을 벡터장으로 적은 것이고, 출처가 f 가 두 번 연속미분가능하다고 가정하는 것과 달리 F 가 연속미분가능하다는 것에서 퍼텐셜이 두 번 연속미분가능하다는 것을 이끌어 낸다. 출처는 이 조건에 이름을 붙이지 않는다. 9장(9.1절에서 10장 앞까지)에서 curl, irrotational, rotation, exact, closed 를, 책 전체에서 curl, irrotational, closed form 을 찾았고, 앞의 것들은 나오지 않으며 9장의 closed 는 닫힌 경로(closed path)에만 쓰인다. 이름 '회전이 없는'은 이 사이트가 붙인 것이다. 출처 Definition 9.3.8 은 벡터장을 연속함수 v : U → ℝⁿ 으로 정의한다. 출처 Example 9.3.7 은 ℝ² ∖ {(0, 0)} 위의 ω = −y/(x² + y²) dx + x/(x² + y²) dy 가 ∂/∂y(−y/(x² + y²)) = ∂/∂x(x/(x² + y²)) 를 만족하지만 df = ω 인 f 가 없다고 적는다. 이 항목은 그 예를 다루지 않는다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 이름의 부정 주장(curl, irrotational 0건)을 Lebl II 전체에서 다시 찾고, 붙이기 반례를 대입해 표본 확인했다."
added: 2026-12-03
---

:::statement
벡터장과 그 성분 $F_j$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이고, 퍼텐셜은 [[potential-of-a-vector-field|퍼텐셜]]의 것이다. $\mathbb{R}^n$의 원소는 [[real-function-space|실숫값 함수의 공간]]의 것이고, 편도함수 $\partial_j g$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이며, 사상과 실숫값 함수의 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이고, 이계 편도함수 $\partial_k \partial_j g$와 "두 번 연속미분가능"은 [[second-partial-derivatives|이계 편도함수]]의 것이다. 아래에서 $n$은 자연수, $U$는 $\mathbb{R}^n$의 열린집합이다.

**연속미분가능한 벡터장.** 사상 $F : U \to \mathbb{R}^n$이 연속미분가능하면 $F$는 연속이므로([[continuously-differentiable-map|연속미분가능한 사상]]의 (3)) $U$ 위의 벡터장이다. 이런 $F$를 $U$ 위의 **연속미분가능한 벡터장**이라 한다.

**회전이 없는 벡터장.** $F$가 $U$ 위의 연속미분가능한 벡터장이고, 모든 $j, k \in \{1, \dots, n\}$과 모든 $x \in U$에서
$$
\partial_k F_j(x) = \partial_j F_k(x)
$$
이면 $F$는 **회전이 없다**(curl-free)고 하고, $F$를 $U$ 위의 **회전이 없는 벡터장**이라 한다.

다음이 성립한다.

1. (연속미분가능의 판정) 사상 $F : U \to \mathbb{R}^n$에 대하여 다음 셋은 서로 같다.
   - (가) $F$는 $U$ 위의 연속미분가능한 벡터장이다.
   - (나) 모든 $j \in \{1, \dots, n\}$에서 성분 $F_j : U \to \mathbb{R}$가 연속미분가능하다.
   - (다) 모든 $j, k \in \{1, \dots, n\}$에서 $U$의 모든 점에서 $\partial_k F_j$가 있고, 함수 $\partial_k F_j : U \to \mathbb{R}$가 연속이다.
2. (보아야 할 식) $F$가 $U$ 위의 연속미분가능한 벡터장이라 하자.
   - (i) $F$가 회전이 없는 것은 정확히 $j < k$인 모든 $j, k \in \{1, \dots, n\}$과 모든 $x \in U$에서 $\partial_k F_j(x) = \partial_j F_k(x)$일 때이다.
   - (ii) $n = 1$이면 $F$는 회전이 없다.
   - (iii) $n = 2$이면 $F$가 회전이 없는 것은 정확히 모든 $x \in U$에서 $\partial_2 F_1(x) = \partial_1 F_2(x)$일 때이다.
   - (iv) $n = 3$이면 $F$가 회전이 없는 것은 정확히 모든 $x \in U$에서 다음 세 등식이 성립할 때이다.
     $$
     \begin{aligned}
     \partial_2 F_1(x) &= \partial_1 F_2(x), \\
     \partial_3 F_1(x) &= \partial_1 F_3(x), \\
     \partial_3 F_2(x) &= \partial_2 F_3(x)
     \end{aligned}
     $$
3. (퍼텐셜이 있으면 회전이 없다) $F$가 $U$ 위의 연속미분가능한 벡터장이고 $g$가 $F$의 퍼텐셜이면, $g$는 $U$ 위에서 두 번 연속미분가능하고, 모든 $j, k$와 $x \in U$에서 $\partial_k \partial_j g(x) = \partial_k F_j(x)$이며, $F$는 회전이 없다.
4. (제한과 점마다의 조건) $F$가 $U$ 위의 연속미분가능한 벡터장이라 하자.
   - (i) $V \subseteq U$가 열린집합이면 $F|_V$는 $V$ 위의 연속미분가능한 벡터장이고, 모든 $j, k$와 $x \in V$에서 $\partial_k (F|_V)_j(x) = \partial_k F_j(x)$이다. 특히 $F$가 회전이 없으면 $F|_V$도 회전이 없다.
   - (ii) $F$가 회전이 없는 것은 정확히 모든 $x \in U$에 대하여 $x \in V \subseteq U$이고 $F|_V$가 회전이 없는 열린집합 $V$가 있을 때이다.
5. (회전이 있으면 퍼텐셜이 없다) $F$가 $U$ 위의 연속미분가능한 벡터장이고, 어떤 $x \in U$와 $j, k$에서 $\partial_k F_j(x) \ne \partial_j F_k(x)$라 하자. 그러면 $x \in V \subseteq U$인 모든 열린집합 $V$에서 $F|_V$는 퍼텐셜을 갖지 않는다. 특히 $F$는 퍼텐셜을 갖지 않는다.
6. (일차결합) $F$, $G$가 $U$ 위의 회전이 없는 벡터장이고 $\alpha$, $\beta$가 실수이면, $x$에서의 값이 $\alpha F(x) + \beta G(x)$인 사상은 $U$ 위의 회전이 없는 벡터장이다.
:::

:::english
Let $U \subseteq \mathbb{R}^n$ be open. A continuously differentiable map $F : U \to \mathbb{R}^n$ is continuous, hence a vector field; call it a **continuously differentiable vector field**. Such an $F$ is **curl-free** if $\partial_k F_j(x) = \partial_j F_k(x)$ for all $j, k$ and all $x \in U$.

1. (Criterion) For $F : U \to \mathbb{R}^n$ the following are equivalent: $F$ is a continuously differentiable vector field; every component $F_j$ is continuously differentiable; every $\partial_k F_j$ exists on $U$ and is continuous.
2. (Equations to check) It suffices to check $j < k$. For $n = 1$ every such $F$ is curl-free; for $n = 2$ the condition is $\partial_2 F_1 = \partial_1 F_2$; for $n = 3$ it is three equations.
3. (A potential forces curl-freeness) If $F$ is a continuously differentiable vector field with a potential $g$, then $g$ is twice continuously differentiable, $\partial_k \partial_j g = \partial_k F_j$, and $F$ is curl-free.
4. (Restriction, pointwise nature) $F|_V$ is a continuously differentiable vector field with the same partial derivatives on every open $V \subseteq U$; $F$ is curl-free iff every point has an open neighbourhood in $U$ on which $F$ is curl-free.
5. (Curl obstructs potentials) If $\partial_k F_j(x) \ne \partial_j F_k(x)$ for some $x$, $j$, $k$, then $F|_V$ has no potential for any open $V$ with $x \in V \subseteq U$.
6. (Linear combinations) $\alpha F + \beta G$ is curl-free when $F$ and $G$ are.
:::

## 직관

퍼텐셜 $g$가 있으면 $F_j = \partial_j g$이므로 $\partial_k F_j$는 $g$를 $j$번째 변수로, 다음에 $k$번째 변수로 편미분한 것이고, $\partial_j F_k$는 그 순서를 바꾼 것입니다. 두 번 연속미분가능한 함수에서는 두 순서의 결과가 같습니다. 그러니 "$\partial_k F_j = \partial_j F_k$"는 벡터장이 어느 함수의 편도함수들을 늘어놓은 것이려면 반드시 지나가야 하는 검문소입니다((3)). 이 검문소는 편도함수만 계산하면 되므로, 퍼텐셜을 찾기 전에 "찾을 필요가 없다"는 것을 먼저 알려 줍니다((5)).

$n = 2$에서 $\partial_1 F_2 - \partial_2 F_1$은 흐름 속에 작은 바람개비를 꽂았을 때 그것을 돌리려는 정도로 읽을 수 있습니다. 이름 "회전이 없는"은 이 차가 어디서나 $0$이라는 뜻입니다. $n = 3$에서 세 차를 늘어놓은 벡터를 흔히 회전(curl)이라 부르지만, 이 사이트는 그 벡터를 따로 정의하지 않고 (2)의 등식들로만 씁니다.

거꾸로 검문소를 통과하면 퍼텐셜이 있는지는 이 항목이 다루지 않습니다.

## 증명

:::idea
(3)은 $F_j = \partial_j g$를 한 번 더 편미분한 것에 혼합 편도함수의 대칭을 쓰는 것입니다. 나머지는 편도함수가 열린집합 위의 국소적인 것이라는 것과 편도함수의 합·상수배 규칙입니다.
:::

:::proof
"연속 ($n$)", "편도 ($n$)", "연속미분 ($n$)", "퍼텐셜 ($n$)"은 차례로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]], [[partial-derivative|편도함수와 방향 미분계수]], [[continuously-differentiable-map|연속미분가능한 사상]], [[potential-of-a-vector-field|퍼텐셜]]의 번호이다.

**1의 증명.** (가)이면 $F$는 연속미분가능한 사상이고, 거꾸로 $F : U \to \mathbb{R}^n$이 연속미분가능한 사상이면 정의 앞의 문장에 의해 (가)이다. 연속미분 (2)에 의해 $F$가 연속미분가능한 것은 정확히 모든 $F_j$가 연속미분가능할 때이므로 (가)와 (나)는 같다. 연속미분 (1)의 마지막 문장에 의해 실숫값 함수 $F_j$가 연속미분가능한 것은 정확히 모든 $k$에서 $U$의 모든 점에서 $\partial_k F_j$가 있고 $\partial_k F_j : U \to \mathbb{R}$가 연속일 때이므로 (나)와 (다)는 같다.

**2의 증명.** (i): 회전이 없으면 특히 $j < k$인 쌍에서 등식이 성립한다. 거꾸로 $j < k$인 쌍에서 등식이 성립한다고 하자. $j, k \in \{1, \dots, n\}$이면 $j < k$, $j = k$, $k < j$ 가운데 하나이다. $j = k$이면 두 변이 같은 수 $\partial_j F_j(x)$이다. $k < j$이면 쌍 $(k, j)$에 가정을 쓴 $\partial_j F_k(x) = \partial_k F_j(x)$가 바라는 등식이다. (ii): $n = 1$이면 $j < k$인 $j, k \in \{1\}$이 없으므로 (i)에 의해 회전이 없다. (iii): $n = 2$이면 $j < k$인 쌍은 $(1, 2)$ 하나이다. (iv): $n = 3$이면 $j < k$인 쌍은 $(1, 2)$, $(1, 3)$, $(2, 3)$이다.

**3의 증명.** 퍼텐셜의 정의에 의해 $g$는 연속미분가능하고 모든 $x \in U$와 $j$에서 $\partial_j g(x) = F_j(x)$이다. 그래서 $U$의 모든 점에서 $\partial_j g$가 있고 함수 $\partial_j g : U \to \mathbb{R}$는 $F_j$이다. (1)의 (다)에 의해 $U$의 모든 점에서 $\partial_k F_j$가 있고 연속이다. [[second-partial-derivatives|이계 편도함수]]의 정의를 열린집합 $V = U$로 쓰면 모든 $x \in U$에서 $\partial_k \partial_j g(x) = \partial_k(\partial_j g)(x)$, 곧 $\partial_k F_j(x)$가 있고, 함수 $\partial_k \partial_j g = \partial_k F_j$는 연속이다. 또 $g$는 연속미분 (3)에 의해 연속이고, $\partial_j g = F_j$는 (1)의 (나)와 연속미분 (3)에 의해 연속이다. 따라서 $g$는 $U$ 위에서 두 번 연속미분가능하다. [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)에 의해 모든 $x \in U$에서
$$
\begin{aligned}
\partial_k F_j(x) &= \partial_k \partial_j g(x) \\
&= \partial_j \partial_k g(x) = \partial_j F_k(x)
\end{aligned}
$$
이므로 $F$는 회전이 없다.

**4의 증명.** (i): $x \in V$이면 편도 (1)의 (iii)에 의해 $\partial_k (F_j|_V)(x)$가 있고 $\partial_k F_j(x)$와 같다. $(F|_V)_j = F_j|_V$이므로 $\partial_k (F|_V)_j(x) = \partial_k F_j(x)$이다. 그래서 함수 $\partial_k (F|_V)_j : V \to \mathbb{R}$는 연속함수 $\partial_k F_j$를 $V$로 제한한 것이고 [[subspace-and-continuity]]의 (2)에 의해 연속이다. (1)의 (다)에 의해 $F|_V$는 $V$ 위의 연속미분가능한 벡터장이다. $F$가 회전이 없으면 $x \in V$에서 $\partial_k (F|_V)_j(x) = \partial_k F_j(x)$이고, 이것은 $\partial_j F_k(x) = \partial_j (F|_V)_k(x)$와 같다.

(ii): $F$가 회전이 없으면 모든 $x$에 $V = U$를 잡으면 된다. 거꾸로 그런 $V$가 점마다 있다고 하자. $x \in U$에서 $x \in V \subseteq U$이고 $F|_V$가 회전이 없는 열린집합 $V$를 잡으면, (i)에 의해 $\partial_k F_j(x) = \partial_k (F|_V)_j(x)$이고, 이것은 $\partial_j (F|_V)_k(x) = \partial_j F_k(x)$와 같다.

**5의 증명.** $V$가 $x \in V \subseteq U$인 열린집합이고 $F|_V$가 퍼텐셜 $h$를 갖는다고 하자. (4)의 (i)에 의해 $F|_V$는 $V$ 위의 연속미분가능한 벡터장이므로 (3)에 의해 회전이 없고, $\partial_k (F|_V)_j(x) = \partial_j (F|_V)_k(x)$이다. (4)의 (i)에 의해 이것은 $\partial_k F_j(x) = \partial_j F_k(x)$여서 가정과 어긋난다. $V = U$로 두면 마지막 문장이 나온다.

**6의 증명.** 사상을 $H$라 하면 [[real-function-space|실숫값 함수의 공간]]의 연산에 의해 $H_j(x) = \alpha F_j(x) + \beta G_j(x)$이다. 편도 (5)를 $F_j$와 $G_j$에 쓰면 $U$의 모든 점에서 $\partial_k H_j$가 있고
$$
\begin{aligned}
\partial_k H_j(x) &= \alpha\,\partial_k F_j(x) \\
&\quad + \beta\,\partial_k G_j(x)
\end{aligned}
$$
이다. 상수함수와 연속함수 $\partial_k F_j$, $\partial_k G_j$의 곱과 합이므로 연속 (2)에 의해 $\partial_k H_j$는 연속이고, (1)의 (다)에 의해 $H$는 연속미분가능한 벡터장이다. 위 식에 $F$, $G$의 등식 $\partial_k F_j(x) = \partial_j F_k(x)$, $\partial_k G_j(x) = \partial_j G_k(x)$를 넣으면 $\partial_k H_j(x) = \partial_j H_k(x)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[곱으로 만든 ℝ³ 의 벡터장]
$U = \mathbb{R}^3$에서 $F(x) = (x_2 x_3,\ x_1 x_3,\ x_1 x_2)$로 둡시다. [[partial-derivative|편도함수와 방향 미분계수]]의 (5)의 곱의 규칙과 (6)의 좌표 함수의 편도함수로 계산하면
$$
\begin{aligned}
\partial_2 F_1(x) &= x_3 = \partial_1 F_2(x), \\
\partial_3 F_1(x) &= x_2 = \partial_1 F_3(x), \\
\partial_3 F_2(x) &= x_1 = \partial_2 F_3(x)
\end{aligned}
$$
이고, 모든 $\partial_k F_j$는 좌표 함수이거나 상수함수 $0$이어서 연속입니다. (1)과 (2)의 (iv)에 의해 $F$는 회전이 없는 벡터장입니다. 실제로 $g(x) = x_1 x_2 x_3$으로 두면 $\partial_1 g(x) = x_2 x_3$, $\partial_2 g(x) = x_1 x_3$, $\partial_3 g(x) = x_1 x_2$이므로 $g$는 퍼텐셜이고, (3)이 말하는 대로 $g$는 두 번 연속미분가능합니다.
:::

:::example[한 직선 위에서만 등식이 맞는 벡터장]
$U = \mathbb{R}^2$에서 $F(x) = (0,\ x_1^2)$로 둡시다. $\partial_k F_1 = 0$, $\partial_1 F_2(x) = 2x_1$, $\partial_2 F_2(x) = 0$이고 모두 연속이므로 $F$는 연속미분가능한 벡터장입니다. 등식 $\partial_2 F_1(x) = \partial_1 F_2(x)$는 $0 = 2x_1$, 곧 $x_1 = 0$인 점에서만 성립합니다.

$V$가 공집합이 아닌 $\mathbb{R}^2$의 열린집합이면 $F|_V$는 퍼텐셜을 갖지 않습니다. $y \in V$를 잡고 $B(y, r) \subseteq V$인 $r > 0$을 잡읍시다. $y_1 \ne 0$이면 $z = y$로, $y_1 = 0$이면 $z = y + \tfrac{r}{2} e_1$로 둡니다. 뒤의 경우 $\lVert z - y \rVert = \tfrac{r}{2} < r$이므로 $z \in V$이고 $z_1 = \tfrac{r}{2} \ne 0$입니다. 어느 경우든 $z \in V$에서 $\partial_2 F_1(z) \ne \partial_1 F_2(z)$이므로 (5)에 의해 $F|_V$는 퍼텐셜을 갖지 않습니다. $x_1 = 0$인 점 $x$에서 등식이 성립해도, $x$를 품는 열린집합은 등식이 어긋나는 점도 품습니다.
:::

:::counterexample[퍼텐셜은 있지만 연속미분가능하지 않은 벡터장]
$U = \mathbb{R}^2$에서 $F(x) = (\lvert x_1 \rvert,\ 0)$으로 둡시다. 좌표 함수와 절댓값이 연속이므로 $F$는 연속이고 벡터장이며, $g(x) = \tfrac{1}{2} x_1 \lvert x_1 \rvert$는 그 퍼텐셜입니다. 실함수 $u(s) = \tfrac{1}{2} s \lvert s \rvert$의 $s$에서의 미분계수가 $\lvert s \rvert$이기 때문입니다. $s > 0$이고 $0 < \lvert \tau \rvert < s$이면 $s + \tau > 0$이어서 차분몫은
$$
\frac{(s + \tau)^2 - s^2}{2\tau} = s + \frac{\tau}{2}
$$
이고, $s < 0$이면 같은 계산으로 $-s - \tfrac{\tau}{2}$이며, $s = 0$이면 $\tfrac{\tau \lvert \tau \rvert}{2\tau} = \tfrac{\lvert \tau \rvert}{2}$입니다. 어느 경우든 $\tau \to 0$일 때 $\lvert s \rvert$로 갑니다. $g(x + \tau e_1) = u(x_1 + \tau)$이므로 $\partial_1 g(x) = \lvert x_1 \rvert = F_1(x)$이고, $g(x + \tau e_2) = g(x)$이므로 $\partial_2 g(x) = 0 = F_2(x)$입니다. [[potential-of-a-vector-field|퍼텐셜]]의 (1)에 의해 $g$는 퍼텐셜입니다.

그러나 $x_1 = 0$인 점에서 $\partial_1 F_1(x)$는 없습니다. 차분몫 $\tfrac{\lvert \tau \rvert}{\tau}$가 $\tau > 0$이면 $1$, $\tau < 0$이면 $-1$이기 때문입니다. 그래서 (1)에 의해 $F$는 연속미분가능한 벡터장이 아니고, 회전이 없는지 묻는 것부터 뜻이 없습니다. 같은 까닭으로 $\partial_1 \partial_1 g(x) = \partial_1 F_1(x)$도 없어서 $g$는 두 번 연속미분가능하지 않습니다. (3)의 "퍼텐셜은 두 번 연속미분가능하다"는 $F$가 연속미분가능하다는 가정에서 나온 것입니다.
:::

## 확인 질문

:::check[$U \subseteq \mathbb{R}^1$ 위의 연속미분가능한 벡터장은 모두 회전이 없는가?]
그렇습니다. (2)의 (ii)입니다. $n = 1$이면 등식은 $j = k = 1$인 $\partial_1 F_1(x) = \partial_1 F_1(x)$ 하나뿐이고 늘 참입니다.
:::

:::check[$U = \mathbb{R}^2$ 위의 $F(x) = (x_2,\ x_1)$은 회전이 없는가? 퍼텐셜이 있는가?]
$\partial_2 F_1(x) = 1 = \partial_1 F_2(x)$이고 모든 $\partial_k F_j$는 상수함수여서 연속이므로 (2)의 (iii)에 의해 회전이 없습니다. $g(x) = x_1 x_2$이면 $\partial_1 g(x) = x_2$, $\partial_2 g(x) = x_1$이므로 퍼텐셜도 있습니다.
:::

:::check[$F$가 회전이 없고, 연속미분가능한 벡터장 $G$는 어느 점에서 등식이 어긋나면 $F + G$는 회전이 없는가?]
아닙니다. $F + G$가 회전이 없다면 (6)을 $F + G$와 $F$, $\alpha = 1$, $\beta = -1$에 써서 $G = (F + G) - F$도 회전이 없게 되어 가정과 어긋납니다.
:::
