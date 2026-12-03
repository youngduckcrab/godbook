---
title: 퍼텐셜 붙이기
title_en: Gluing Potentials
aliases: [퍼텐셜 붙이기, 퍼텐셜을 붙인다, gluing potentials, gluing of potentials]
kind: theorem
field: real-analysis
msc: ["26B12"]
level: undergrad
summary: "열린집합 U₁, U₂ ⊆ ℝⁿ 의 합집합 위의 벡터장 F 에 대하여, U₁ 과 U₂ 위의 퍼텐셜 g₁, g₂ 의 차가 교집합에서 상수 c 이면 U₁ 에서 g₁, U₂ 에서 g₂ + c 인 함수가 F 의 퍼텐셜이다. 교집합이 연결 열린집합(공집합 포함)이면 그 차는 늘 상수이므로 퍼텐셜이 붙는다. 교집합이 연결이 아니어도 차는 교집합의 연결 성분마다 상수이다."
requires: [function, real-number-arithmetic, real-function-space, standard-basis, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, convex-set, continuity-of-maps-into-rn, subspace-and-continuity, partial-derivative, connected-space, connected-component, vector-field-and-line-integral, zero-derivative-on-connected-open-set, potential-of-a-vector-field, polygonal-connectedness-of-open-sets, curl-free-vector-field]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.3절 Path independence, 9.3.1소절 Path independent integrals 의 path connected 정의 (p.83); 9.3.3소절 Exercises, Exercise 9.3.6, Exercise 9.3.7 의 Hint 3, Exercise 9.3.8 (p.89)"
    checked: original
    note: "출처 Exercise 9.3.6 은 U₁ ∩ U₂ 가 공집합이 아니고 path connected 인 ℝⁿ 의 두 열린집합과, 두 번 연속미분가능하고 U₁ ∩ U₂ 에서 df₁ = df₂ 인 f₁ : U₁ → ℝ, f₂ : U₂ → ℝ 에 대하여, U₁ 에서 dF = df₁ 이고 U₂ 에서 dF = df₂ 인 twice differentiable 함수 F : U₁ ∪ U₂ → ℝ 가 있음을 보이게 한다. 가정은 twice continuously differentiable 이고 결론은 twice differentiable 로, 두 낱말이 다르다. (2)는 이 연습문제를 벡터장으로 적은 것이다. 합집합 위의 벡터장 F 를 두고 g₁, g₂ 가 그 제한의 퍼텐셜이라고 하는 것은 교집합에서 df₁ = df₂ 라는 가정과 같은 내용이다. 이 항목은 교집합이 공집합인 경우를 넣고, 두 번 연속미분가능을 가정하지 않으며, F 가 연속미분가능하면 붙인 퍼텐셜이 두 번 연속미분가능하다는 것을 (5)로 따로 진술한다. 출처의 path connected 는 조각마다 매끄러운 경로로 정의한 것이고(9.3.1소절), 열린집합에서 그것이 연결과 같다는 것은 출처 Exercise 9.3.8 이 묻는다. 이 항목은 '연결 열린집합'을 쓴다. 출처 Exercise 9.3.7 의 Hint 3 은 곡선 둘레에서 퍼텐셜을 만드는 데 앞 연습문제(9.3.6)를 쓰라고 한다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 이름의 부정 주장(curl, irrotational 0건)을 Lebl II 전체에서 다시 찾고, 붙이기 반례를 대입해 표본 확인했다."
added: 2026-12-03
---

:::statement
벡터장은 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이고, 퍼텐셜은 [[potential-of-a-vector-field|퍼텐셜]]의 것이며, 연결 열린집합은 [[zero-derivative-on-connected-open-set|연결 열린집합에서 도함수가 0 인 사상]]의 것이다. 연결 성분은 [[connected-component|연결 성분]]의 것이고, $\mathbb{R}^n$의 부분집합에는 부분공간 위상을 준다. 아래에서 $n$은 자연수이고 $U_1$, $U_2$는 $\mathbb{R}^n$의 열린집합이며, $U = U_1 \cup U_2$, $W = U_1 \cap U_2$로 둔다. $U$와 $W$는 $\mathbb{R}^n$의 열린집합이다. $F$는 $U$ 위의 벡터장이고, $i = 1, 2$에서 $F|_{U_i}$는 $U_i$ 위의 벡터장이다.

1. (차가 상수이면 붙는다) $g_1$이 $F|_{U_1}$의 퍼텐셜이고 $g_2$가 $F|_{U_2}$의 퍼텐셜이며, 실수 $c$가 모든 $x \in W$에서 $g_1(x) = g_2(x) + c$를 만족한다고 하자. 함수 $G : U \to \mathbb{R}$를 $x \in U_1$이면 $G(x) = g_1(x)$, $x \in U_2 - U_1$이면 $G(x) = g_2(x) + c$로 정하면, 모든 $x \in U_2$에서 $G(x) = g_2(x) + c$이고, $G$는 $F$의 퍼텐셜이다.
2. (교집합이 연결 열린집합이면 붙는다) $g_1$이 $F|_{U_1}$의 퍼텐셜이고 $g_2$가 $F|_{U_2}$의 퍼텐셜이며 $W$가 연결 열린집합이면, 모든 $x \in W$에서 $g_1(x) = g_2(x) + c$인 실수 $c$가 있다. 따라서 (1)의 $G$는 $F$의 퍼텐셜이고, 특히 $F$는 퍼텐셜을 갖는다. $W = \emptyset$이면 어느 실수 $c$든 이 조건을 만족한다.
3. (퍼텐셜이 있다는 것과 같은 말) $F$가 퍼텐셜을 갖는 것은 정확히 $F|_{U_1}$의 퍼텐셜 $g_1$과 $F|_{U_2}$의 퍼텐셜 $g_2$로서 모든 $x \in W$에서 $g_1(x) = g_2(x)$인 것이 있을 때이다.
4. (연결 성분마다 상수) $g_1$이 $F|_{U_1}$의 퍼텐셜이고 $g_2$가 $F|_{U_2}$의 퍼텐셜이라 하자. $x \in W$이고 $C$가 $W$에서 $x$를 포함하는 연결 성분이면, $C$는 연결 열린집합이고, 모든 $y \in C$에서
   $$
   g_1(y) - g_2(y) = g_1(x) - g_2(x)
   $$
   이다.
5. (두 번 연속미분가능) $F$가 [[curl-free-vector-field|회전이 없는 벡터장]]의 뜻으로 $U$ 위의 연속미분가능한 벡터장이면, (1)의 $G$는 $U$ 위에서 두 번 연속미분가능하다.
:::

:::english
Let $U_1$, $U_2 \subseteq \mathbb{R}^n$ be open, $U = U_1 \cup U_2$, $W = U_1 \cap U_2$, and $F$ a vector field on $U$.

1. (Constant difference glues) If $g_i$ is a potential of $F|_{U_i}$ and $g_1 = g_2 + c$ on $W$ for a real $c$, then the function $G$ equal to $g_1$ on $U_1$ and to $g_2 + c$ on $U_2 - U_1$ equals $g_2 + c$ on all of $U_2$ and is a potential of $F$.
2. (Connected intersection) If $W$ is a connected open set (possibly empty), such a $c$ always exists, so $F$ has a potential; if $W = \emptyset$ every $c$ works.
3. (Characterization) $F$ has a potential iff $F|_{U_1}$ and $F|_{U_2}$ have potentials that agree on $W$.
4. (Constant on components) For potentials $g_1$, $g_2$ of $F|_{U_1}$, $F|_{U_2}$, the difference $g_1 - g_2$ is constant on every connected component of $W$, and each component is a connected open set.
5. (Twice differentiable) If $F$ is a continuously differentiable vector field, the potential $G$ in (1) is twice continuously differentiable.
:::

## 직관

두 지역의 높이를 따로 잰 지도 두 장이 있다고 합시다. 두 지도는 해수면을 따로 정했을 수 있으므로, 겹치는 곳에서 한 지도의 높이가 다른 지도의 높이보다 늘 $c$만큼 높을 수 있습니다. 그 차가 겹치는 곳 전체에서 같은 $c$이면 둘째 지도의 높이에 모두 $c$를 더해 두 지도를 한 장으로 이어 붙일 수 있습니다((1)).

겹치는 곳이 한 덩어리이면 차는 저절로 한 상수입니다. 두 지도가 같은 기울기를 그리므로 그 차는 기울기가 $0$인 함수이고, 한 덩어리 위에서 기울기가 $0$인 함수는 상수이기 때문입니다((2)). 겹치는 곳이 여러 덩어리이면 차는 덩어리마다 상수이지만 덩어리마다 다른 상수일 수 있고((4)), 그때는 이 방법으로 두 지도를 이을 수 없습니다(아래 반례).

## 증명

:::idea
붙인 함수의 편도함수는 각 점을 품는 $U_1$이나 $U_2$ 안에서만 계산하면 되므로 $g_1$이나 $g_2 + c$의 편도함수와 같습니다. 연결 열린집합에서 두 퍼텐셜의 차가 상수라는 것을 교집합에, 또는 교집합의 연결 성분에 씁니다.
:::

:::proof
"편도 ($n$)", "퍼텐셜 ($n$)"은 차례로 [[partial-derivative|편도함수와 방향 미분계수]], [[potential-of-a-vector-field|퍼텐셜]]의 번호이다.

**머리말의 사실.** $x \in U$이면 어떤 $i$에서 $x \in U_i$이고, $U_i$가 열린집합이므로 $B(x, r) \subseteq U_i \subseteq U$인 $r > 0$이 있다. 그래서 $U$는 열린집합이다. $x \in W$이면 $B(x, r_1) \subseteq U_1$, $B(x, r_2) \subseteq U_2$인 $r_1, r_2 > 0$이 있고, $r$을 둘 가운데 작은 것으로 두면 $B(x, r)$는 두 공의 부분집합이므로 $B(x, r) \subseteq W$이다. 그래서 $W$는 열린집합이다. $F$는 연속이므로 [[subspace-and-continuity]]의 (2)에 의해 $F|_{U_i}$는 연속이고 $U_i$ 위의 벡터장이다.

**1의 증명.** $U$의 점은 $U_1$에 들거나 $U_2 - U_1$에 들고 둘 다에 들지는 않으므로 $G$는 함수이다. $x \in U_2$라 하자. $x \in U_1$이면 $x \in W$이므로 $G(x) = g_1(x) = g_2(x) + c$이고, $x \notin U_1$이면 정의에 의해 $G(x) = g_2(x) + c$이다. 그래서 $G|_{U_1} = g_1$이고 $G|_{U_2}$는 $x$에서의 값이 $g_2(x) + c$인 함수이며, 퍼텐셜 (2)의 (i)에 의해 이 함수는 $F|_{U_2}$의 퍼텐셜이다.

$x \in U$이고 $j \in \{1, \dots, n\}$이라 하자. $x \in U_i$인 $i$를 잡으면, $G|_{U_i}$는 $F|_{U_i}$의 퍼텐셜이므로 $\partial_j (G|_{U_i})(x)$가 있고 $(F|_{U_i})_j(x) = F_j(x)$이다. $U_i$는 $U$에 포함된 열린집합이고 $x \in U_i$이므로, 편도 (1)의 (iii)에 의해 $\partial_j G(x)$가 있고 $\partial_j G(x) = F_j(x)$이다. 퍼텐셜 (1)의 (나)에 의해 $G$는 $F$의 퍼텐셜이다.

**2의 증명.** 퍼텐셜 (3)의 (ii)를 $F|_{U_1}$과 열린집합 $W \subseteq U_1$에 쓰면 $g_1|_W$는 $(F|_{U_1})|_W = F|_W$의 퍼텐셜이고, 같은 까닭으로 $g_2|_W$도 $F|_W$의 퍼텐셜이다. $W$는 연결 열린집합이므로 퍼텐셜 (2)의 (ii)에 의해 모든 $x \in W$에서 $g_1(x) = g_2(x) + c$인 실수 $c$가 있다. 나머지는 (1)이다. $W = \emptyset$이면 조건은 따질 점이 없으므로 모든 실수 $c$에서 성립한다.

**3의 증명.** $G$가 $F$의 퍼텐셜이면 퍼텐셜 (3)의 (ii)에 의해 $g_1 = G|_{U_1}$, $g_2 = G|_{U_2}$는 각각 $F|_{U_1}$, $F|_{U_2}$의 퍼텐셜이고, $x \in W$에서 $g_1(x) = G(x) = g_2(x)$이다. 거꾸로 그런 $g_1$, $g_2$가 있으면 (1)을 $c = 0$으로 쓴다.

**4의 증명.** $W$는 $\mathbb{R}^n$의 열린집합이므로 [[polygonal-connectedness-of-open-sets|열린집합의 꺾은선 연결]]의 (3)의 (ii)에 의해 $C$는 $\mathbb{R}^n$의 열린집합이다. [[connected-component|연결 성분]]의 (1)에 의해 $x \in C$이고 $C$는 $W$의 연결 부분집합이며, [[connected-space|연결공간]]의 (3)에 의해 $\mathbb{R}^n$의 연결 부분집합이다. 그래서 $C$는 연결 열린집합이고 $C \subseteq W$이다. (2)의 증명에서처럼 퍼텐셜 (3)의 (ii)를 쓰면 $g_1|_C$와 $g_2|_C$는 둘 다 $F|_C$의 퍼텐셜이므로, 퍼텐셜 (2)의 (ii)에 의해 모든 $y \in C$에서 $g_1(y) = g_2(y) + c'$인 실수 $c'$이 있다. $y = x$로 두면 $c' = g_1(x) - g_2(x)$이다.

**5의 증명.** (1)에 의해 $G$는 $F$의 퍼텐셜이므로 [[curl-free-vector-field|회전이 없는 벡터장]]의 (3)에 의해 $G$는 $U$ 위에서 두 번 연속미분가능하다. $\blacksquare$
:::

## 예시와 반례

:::example[띠에서 겹치는 두 반평면]
$n = 2$, $U_1 = \{x \in \mathbb{R}^2 : x_1 < 1\}$, $U_2 = \{x \in \mathbb{R}^2 : x_1 > 0\}$으로 둡시다. $x_1 < 1$이면 $r = 1 - x_1$로 두고, $y \in B(x, r)$이면 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 $\lvert y_1 - x_1 \rvert \le \lVert y - x \rVert < r$이어서 $y_1 < 1$입니다. 그래서 $U_1$은 열린집합이고, 같은 방법으로 $U_2$도 열린집합입니다. $U = \mathbb{R}^2$이고 $W = \{x : 0 < x_1 < 1\}$입니다. $y$, $z \in W$이고 $0 \le t \le 1$이면 $(1 - t)y_1 + tz_1$은 $0$보다 크고 $1$보다 작으므로 $W$는 볼록이고, [[convex-set|볼록집합]]의 (5)에 의해 연결 열린집합입니다.

$F(x) = (x_2,\ x_1)$로 두고, $U_1$ 위의 $g_1(x) = x_1 x_2$와 $U_2$ 위의 $g_2(x) = x_1 x_2 + 3$을 봅시다. $\partial_1 g_i(x) = x_2$, $\partial_2 g_i(x) = x_1$이므로 둘 다 퍼텐셜입니다. $W$에서 $g_1(x) = g_2(x) - 3$이므로 $c = -3$이고, (1)의 $G$는 $U_1$에서 $x_1 x_2$, $U_2 - U_1$에서 $(x_1 x_2 + 3) - 3 = x_1 x_2$입니다. 곧 모든 $x \in \mathbb{R}^2$에서 $G(x) = x_1 x_2$입니다.
:::

:::counterexample[교집합이 두 조각인 붙이기]
$n = 2$, $U_1 = \{x : -2 < x_2 < 2\}$, $U_2 = \{x : x_2 > 1\} \cup \{x : x_2 < -1\}$로 둡시다(앞 예시와 같은 방법으로 셋 다 열린집합이고, $U_2$는 두 열린집합의 합집합입니다). $U = \mathbb{R}^2$이고 $W = \{x : 1 < x_2 < 2\} \cup \{x : -2 < x_2 < -1\}$입니다. $F$를 영벡터장으로 두고, $U_1$ 위의 $g_1$은 값이 $0$인 상수함수, $U_2$ 위의 $g_2$는 $x_2 > 1$인 점에서 $0$, $x_2 < -1$인 점에서 $1$인 함수로 둡니다. $g_2$는 두 열린집합 각각의 위에서 상수이므로 [[partial-derivative|편도함수와 방향 미분계수]]의 (1)의 (iii)과 (6)의 (i)에 의해 모든 편도함수가 $0$이고, $F|_{U_2}$의 퍼텐셜입니다.

$g_1 - g_2$는 $W$의 위쪽 조각에서 $0$, 아래쪽 조각에서 $-1$이므로, 모든 $x \in W$에서 $g_1(x) = g_2(x) + c$인 $c$가 없습니다. 이 $g_1$, $g_2$로는 (1)을 쓸 수 없고, (2)에서 $W$가 연결이라는 가정을 뺄 수 없습니다. 그래도 이 $F$에는 퍼텐셜(상수함수 $0$)이 있습니다. $g_2$ 대신 $U_2$ 위의 상수함수 $0$을 고르면 (3)의 조건이 맞습니다. 교집합이 연결이 아닐 때 퍼텐셜이 있는지는 이 항목이 정하지 않습니다.
:::

## 확인 질문

:::check[$W = \emptyset$이면 (1)의 $G$는 어떤 함수이고, $c$에 따라 달라지는가?]
$W = \emptyset$이면 $U_2 - U_1 = U_2$이므로 $G$는 $U_1$에서 $g_1$, $U_2$에서 $g_2 + c$입니다. (2)에 의해 어느 $c$든 $G$는 퍼텐셜이고, $U_2 \ne \emptyset$이면 $c$가 다를 때 $G$도 다릅니다. 예를 들어 $U_1 = B(0_{\mathbb{R}^n}, 1)$, $U_2 = B(3e_1, 1)$이면 $\lVert x - 3e_1 \rVert \ge 3 - \lVert x \rVert > 2$이므로 $W = \emptyset$입니다.
:::

:::check[(1)에서 $g_2$를 그대로 두고 $g_1$ 쪽을 옮겨 붙일 수 있는가?]
있습니다. $W$에서 $g_2(x) = g_1(x) + (-c)$이므로 (1)을 $U_1$과 $U_2$의 자리를 바꾸어 쓰면, $U_2$에서 $g_2$이고 $U_1$에서 $g_1 - c$인 퍼텐셜이 나옵니다. 그것은 (1)의 $G$에서 $c$를 뺀 함수입니다.
:::
