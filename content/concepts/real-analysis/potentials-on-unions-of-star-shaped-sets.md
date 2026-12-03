---
title: 별 모양 열린집합 둘의 합집합 위의 퍼텐셜
title_en: Potentials on Unions of Two Star-Shaped Open Sets
aliases: [별 모양 열린집합 둘의 합집합 위의 퍼텐셜, 별 모양 열린집합의 합집합, potentials on unions of star-shaped sets]
kind: theorem
field: real-analysis
msc: ["26B12"]
level: undergrad
summary: "U₁, U₂ 가 ℝⁿ 의 별 모양 열린집합이고 교집합 W 가 연결 열린집합(공집합 포함)이면, 합집합 위의 연속미분가능하고 회전이 없는 벡터장은 퍼텐셜을 갖는다. 그 퍼텐셜은 U₁ 에서 기준점 p₁ 에서 가는 선분의 선적분이고 U₂ 에서 p₂ 에서 가는 선분의 선적분에 상수 c 를 더한 것이며, 두 번 연속미분가능하다. W 가 공집합이 아니면 c 는 W 의 한 점에서의 차로 정해지고, 합집합은 연결이며, 퍼텐셜은 상수 차이를 빼고 하나뿐이다."
requires: [real-number-arithmetic, real-function-space, standard-basis, euclidean-metric-on-rn, metric-space, inner-product-space, standard-inner-product, open-ball, open-set-in-metric-space, convex-set, riemann-integral, partial-derivative, connected-space, chain-of-connected-sets, zero-derivative-on-connected-open-set, vector-field-and-line-integral, curve-on-a-closed-interval, potential-of-a-vector-field, curl-free-vector-field, gluing-potentials, star-shaped-open-set-in-rn, poincare-lemma, local-potentials]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.3절 Path independence, 9.3.1소절 Path independent integrals, Theorem 9.3.6 (p.87); 9.3.3소절 Exercises, Exercise 9.3.6, Exercise 9.3.7 의 Hint 2, Hint 3 (p.89)"
    checked: original
    note: "출처 Exercise 9.3.6 은 U₁ ∩ U₂ 가 공집합이 아니고 path connected 인 ℝⁿ 의 두 열린집합과, 두 번 연속미분가능하고 U₁ ∩ U₂ 에서 df₁ = df₂ 인 f₁ : U₁ → ℝ, f₂ : U₂ → ℝ 에 대하여, U₁ 에서 dF = df₁ 이고 U₂ 에서 dF = df₂ 인 twice differentiable 함수 F : U₁ ∪ U₂ → ℝ 가 있음을 보이게 한다. 이 항목은 U₁, U₂ 를 별 모양 열린집합으로 두어 f₁, f₂ 에 해당하는 퍼텐셜을 출처 Theorem 9.3.6(p.87)으로 얻고, 그 연습문제의 결론을 퍼텐셜 붙이기로 얻는다. 교집합의 path connected 대신 연결 열린집합을 쓰고 교집합이 공집합인 경우를 넣는다. 출처 Exercise 9.3.7(곡선 둘레의 열린집합에서 퍼텐셜을 찾는 문제)의 Hint 2 는 곡선을 유한 개의 공으로 차례로 덮되 k 번째 공이 (k − 1) 번째 공하고만 만나게 하라고 하고, Hint 3 은 앞 연습문제(9.3.6)를 보라고 한다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 출처 증명의 빈틈에 대한 메모(직사각형을 정하지 않음, 두 번 연속미분가능을 보이지 않음)를 Lebl II Theorem 9.3.6 원문과 대조해 표본 확인했다."
added: 2026-12-03
---

:::statement
벡터장, 선적분 $\int_\gamma F$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이고, 선분 곡선 $\sigma_{p,x}$는 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 것이다. 연속미분가능한 벡터장과 회전이 없는 벡터장은 [[curl-free-vector-field|회전이 없는 벡터장]]의 것이고, 퍼텐셜은 [[potential-of-a-vector-field|퍼텐셜]]의 것이며, 연결 열린집합은 [[zero-derivative-on-connected-open-set|연결 열린집합에서 도함수가 0 인 사상]]의 것이다. 별 모양과 기준점, 별 모양 열린집합은 [[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 것이다.

아래에서 $n$은 자연수이고, $U_1$은 $p_1$에 대해 별 모양인 $\mathbb{R}^n$의 열린집합, $U_2$는 $p_2$에 대해 별 모양인 $\mathbb{R}^n$의 열린집합이며, $U = U_1 \cup U_2$, $W = U_1 \cap U_2$로 둔다. $F$는 $U$ 위의 연속미분가능한 벡터장이고 회전이 없다.

1. (두 조각의 퍼텐셜) $i = 1, 2$에서 모든 $x \in U_i$에 대하여 $\sigma_{p_i, x}$는 $U_i$ 안의 곡선이고,
   $$
   g_i(x) = \int_{\sigma_{p_i, x}} F
   $$
   로 정한 함수 $g_i : U_i \to \mathbb{R}$는 $F|_{U_i}$의 퍼텐셜이며 $g_i(p_i) = 0$이다.
2. (교집합이 연결 열린집합이면 퍼텐셜이 있다) $W$가 연결 열린집합이라 하자($W = \emptyset$이어도 된다). 그러면 모든 $x \in W$에서 $g_1(x) = g_2(x) + c$인 실수 $c$가 있다. 이런 $c$를 하나 잡고 함수 $G : U \to \mathbb{R}$를 $x \in U_1$이면 $G(x) = g_1(x)$, $x \in U_2 - U_1$이면 $G(x) = g_2(x) + c$로 정하면, 모든 $x \in U_2$에서 $G(x) = g_2(x) + c$이고, $G$는 $F$의 퍼텐셜이며, $U$ 위에서 두 번 연속미분가능하다. 특히 $F$는 퍼텐셜을 갖는다.
3. (교집합이 공집합이 아닐 때) $W$가 연결 열린집합이고 $W \ne \emptyset$이라 하자. 그러면 다음이 성립한다.
   - (i) (2)의 $c$는 하나뿐이고, 모든 $q \in W$에서 $c = g_1(q) - g_2(q)$이다.
   - (ii) $U$는 연결 열린집합이다.
   - (iii) 함수 $h : U \to \mathbb{R}$가 $F$의 퍼텐셜인 것은 정확히 모든 $x \in U$에서 $h(x) = G(x) + k$인 실수 $k$가 있을 때이다.
:::

:::english
Vector fields, line integrals, segment curves $\sigma_{p,x}$, continuously differentiable and curl-free vector fields, potentials, connected open sets, star-shapedness and star-shaped open sets are those of the cited entries. Let $n$ be a natural number, let $U_1$ be an open subset of $\mathbb{R}^n$ star-shaped with respect to $p_1$, let $U_2$ be an open subset star-shaped with respect to $p_2$, and put $U = U_1 \cup U_2$, $W = U_1 \cap U_2$. Let $F$ be a continuously differentiable, curl-free vector field on $U$.

1. (Potentials on the two pieces) For $i = 1, 2$ and every $x \in U_i$, $\sigma_{p_i, x}$ is a curve in $U_i$, and the function $g_i : U_i \to \mathbb{R}$ given by $g_i(x) = \int_{\sigma_{p_i, x}} F$ is a potential of $F|_{U_i}$ with $g_i(p_i) = 0$.
2. (A connected intersection gives a potential) Suppose $W$ is a connected open set (possibly $W = \emptyset$). Then there is a real number $c$ with $g_1(x) = g_2(x) + c$ for all $x \in W$. Fix such a $c$ and define $G : U \to \mathbb{R}$ by $G(x) = g_1(x)$ for $x \in U_1$ and $G(x) = g_2(x) + c$ for $x \in U_2 - U_1$. Then $G(x) = g_2(x) + c$ for all $x \in U_2$, $G$ is a potential of $F$, and $G$ is twice continuously differentiable on $U$. In particular $F$ has a potential.
3. (Nonempty intersection) Suppose $W$ is a connected open set and $W \ne \emptyset$. Then: (i) the $c$ in (2) is unique, and $c = g_1(q) - g_2(q)$ for every $q \in W$; (ii) $U$ is a connected open set; (iii) a function $h : U \to \mathbb{R}$ is a potential of $F$ exactly when there is a real $k$ with $h(x) = G(x) + k$ for all $x \in U$.
:::

## 직관

[[poincare-lemma|푸앵카레 보조정리]]는 별 모양 열린집합 하나 위에서 퍼텐셜을 만듭니다. 별 모양이 아닌 열린집합이라도 별 모양 열린집합 두 개로 덮이면, 두 조각에서 따로 만든 퍼텐셜 $g_1$, $g_2$를 [[gluing-potentials|퍼텐셜 붙이기]]로 이어 붙일 수 있는지 물을 수 있습니다. 두 퍼텐셜은 기준점 $p_1$, $p_2$에서 각각 $0$이 되게 만든 것이라 겹치는 곳에서 같을 까닭이 없지만, 겹치는 곳 $W$가 연결이면 그 차가 하나의 상수 $c$이므로 $g_2$에 $c$를 더해 맞추면 됩니다.

회전이 없다는 조건은 두 조각 각각에서 퍼텐셜을 만드는 데((1)) 쓰이고, $W$가 연결이라는 조건은 차가 상수 하나라는 데((2)) 쓰입니다. $W$가 공집합이면 맞출 것이 없어 어느 $c$든 되고, 그래서 퍼텐셜이 상수 하나의 차이로 정해지지는 않습니다(아래 확인 질문). 이 항목은 $W$가 연결이 아닐 때에 대해서는 아무것도 말하지 않습니다.

## 증명

:::idea
두 조각에 푸앵카레 보조정리를 쓰고, 교집합이 연결 열린집합이라는 가정으로 퍼텐셜 붙이기를 씁니다. 교집합이 공집합이 아니면 두 연결 조각이 만나므로 합집합도 연결이고, 그러면 퍼텐셜은 상수 차이를 빼고 하나입니다.
:::

:::proof
"별 ($n$)", "푸앵카레 ($n$)", "국소 ($n$)", "붙이기 ($n$)", "퍼텐셜 ($n$)", "회전 ($n$)"은 차례로 [[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]], [[poincare-lemma|푸앵카레 보조정리]], [[local-potentials|국소 퍼텐셜]], [[gluing-potentials|퍼텐셜 붙이기]], [[potential-of-a-vector-field|퍼텐셜]], [[curl-free-vector-field|회전이 없는 벡터장]]의 번호이다.

**1의 증명.** $i$를 고정하자. 회전 (4)의 (i)에 의해 $F|_{U_i}$는 $U_i$ 위의 회전이 없는 벡터장이다. $U_i$는 $p_i$에 대해 별 모양이므로 푸앵카레 (1)에 의해 $x \in U_i$이면 $\sigma_{p_i, x}$는 $U_i$ 안의 곡선이고, $x$에서의 값이 $\int_{\sigma_{p_i, x}} F|_{U_i}$인 함수는 $F|_{U_i}$의 퍼텐셜이며 $p_i$에서 $0$이다. $\sigma_{p_i, x}$의 모든 점에서 $F|_{U_i}$와 $F$의 값이 같으므로, [[vector-field-and-line-integral|벡터장의 선적분]]의 정의에 의해 $\int_{\sigma_{p_i, x}} F|_{U_i} = \int_{\sigma_{p_i, x}} F$이다. 그래서 그 함수는 $g_i$이다.

**2의 증명.** (1)에 의해 $g_1$은 $F|_{U_1}$의 퍼텐셜이고 $g_2$는 $F|_{U_2}$의 퍼텐셜이다. $W$가 연결 열린집합이므로 붙이기 (2)에 의해 모든 $x \in W$에서 $g_1(x) = g_2(x) + c$인 실수 $c$가 있다. 그런 $c$를 하나 잡으면 붙이기 (1)에 의해 모든 $x \in U_2$에서 $G(x) = g_2(x) + c$이고 $G$는 $F$의 퍼텐셜이다. $F$는 $U$ 위의 연속미분가능한 벡터장이므로 붙이기 (5)에 의해 $G$는 $U$ 위에서 두 번 연속미분가능하다.

**3의 증명.** (i) $c$가 (2)의 조건을 만족하고 $q \in W$이면 $g_1(q) = g_2(q) + c$이므로 $c = g_1(q) - g_2(q)$이다. $W$의 점 $q$를 하나 잡으면, (2)의 조건을 만족하는 실수는 모두 같은 수 $g_1(q) - g_2(q)$이므로 하나뿐이다. 그리고 그 하나뿐인 $c$가 모든 $q \in W$에서 $c = g_1(q) - g_2(q)$를 만족한다.

(ii) 붙이기의 진술 첫머리에서처럼 $U$는 $\mathbb{R}^n$의 열린집합이다. 별 (2)에 의해 $U_1$과 $U_2$는 $\mathbb{R}^n$의 연결 부분집합이고, $W \ne \emptyset$이므로 $U_1 \cap U_2 \ne \emptyset$이다. 따라서 $A_1 = U_1$, $A_2 = U_2$는 $\{1, 2\}$ 위의 연결집합의 사슬을 이루고, [[chain-of-connected-sets|연결집합의 사슬]]의 (2)에 의해 $U_1 \cup U_2 = U$는 $\mathbb{R}^n$의 연결 부분집합이다. 그래서 $U$는 연결 열린집합이다.

(iii) $h$가 $F$의 퍼텐셜이면, (ii)에 의해 $U$가 연결 열린집합이고 $G$도 $F$의 퍼텐셜이므로 퍼텐셜 (2)의 (ii)에 의해 모든 $x \in U$에서 $h(x) = G(x) + k$인 실수 $k$가 있다. 거꾸로 그런 $k$가 있으면 퍼텐셜 (2)의 (i)에 의해 $h$는 $F$의 퍼텐셜이다. $\blacksquare$
:::

## 예시와 반례

:::example[겹치는 두 공 위에서 맞춘 상수]
$n = 2$, $e_1 = (1, 0)$이라 하고 $U_1 = B((0, 0), 1)$, $U_2 = B(e_1, 1)$, $F(x) = (x_2,\ x_1)$이라 합시다. [[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 (1)에 의해 두 공은 그 모든 점에 대해 별 모양이므로 $p_1 = (0, 0)$, $p_2 = (\tfrac12, \tfrac12)$로 잡을 수 있습니다. $p_2$와 $e_1$ 사이의 거리는 $\sqrt{1/4 + 1/4} = \sqrt{1/2} < 1$이므로 $p_2 \in U_2$입니다.

$W = U_1 \cap U_2$는 [[convex-set|볼록집합]]의 (3)에 의해 볼록인 두 공의 교집합이므로 그 (2)의 (ii)에 의해 볼록이고, 그 (5)에 의해 연결 부분집합입니다. [[gluing-potentials|퍼텐셜 붙이기]]의 진술 첫머리에서처럼 $W$는 열린집합이기도 하므로 연결 열린집합이고, 점 $(\tfrac12, 0)$이 두 공에 모두 들므로 $W \ne \emptyset$입니다.

성분 $F_1$, $F_2$는 좌표 함수이므로 [[partial-derivative|편도함수와 방향 미분계수]]의 (6)의 (ii)에 의해 편도함수 $\partial_k F_j$는 모두 상수이고, [[curl-free-vector-field|회전이 없는 벡터장]]의 (1)에 의해 $F$는 연속미분가능한 벡터장입니다. $h(x) = x_1 x_2$로 두면 [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)의 (ii)에 의해 $\partial_1 h(x) = x_2$, $\partial_2 h(x) = x_1$이므로 [[potential-of-a-vector-field|퍼텐셜]]의 (1)에 의해 $h$는 $F$의 퍼텐셜이고, 그 (3)의 (ii)에 의해 $h|_{U_i}$는 $F|_{U_i}$의 퍼텐셜입니다. 퍼텐셜이 있으므로 [[curl-free-vector-field|회전이 없는 벡터장]]의 (3)에 의해 $F$는 회전이 없고, [[poincare-lemma|푸앵카레 보조정리]]의 (3)에 의해 $g_i = h|_{U_i} - h(p_i)$입니다. 곧
$$
\begin{aligned}
g_1(x) &= x_1 x_2, \\
g_2(x) &= x_1 x_2 - \tfrac14
\end{aligned}
$$
입니다. (3)의 (i)에 의해 $q = (\tfrac12, 0)$에서 $c = g_1(q) - g_2(q) = 0 - (-\tfrac14) = \tfrac14$이고, 이렇게 맞춘 $G$는 $U$의 모든 점에서 $x_1 x_2$입니다. 두 기준점에서 각각 $0$이 되게 만든 퍼텐셜이 $W$에서 $\tfrac14$만큼 어긋나 있던 것을 $c$가 맞춘 것입니다.
:::

## 확인 질문

:::check[교집합이 공집합인 두 공 위의 영 벡터장에서 퍼텐셜은 상수 차이를 빼고 하나인가?]
아닙니다. $n = 2$, $e_1 = (1, 0)$, $U_1 = B((0, 0), 1)$, $U_2 = B(3e_1, 1)$이라 합시다. $x$가 두 공에 모두 들면 [[metric-space]]의 정의의 대칭성과 거리의 삼각부등식에 의해 $d((0, 0), 3e_1) \le d((0, 0), x) + d(x, 3e_1) < 2$인데, [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (2)에 의해 $d((0, 0), 3e_1) = d(3e_1, (0, 0)) = \lVert 3e_1 \rVert = \sqrt{3^2 + 0^2} = 3$이므로 모순입니다. 그래서 $W = \emptyset$이고, $W$는 연결 열린집합입니다.

$F$를 $U$ 위의 영 벡터장이라 하면 [[partial-derivative|편도함수와 방향 미분계수]]의 (6)의 (i)에 의해 편도함수가 모두 $0$이므로 [[curl-free-vector-field|회전이 없는 벡터장]]의 (1)에 의해 연속미분가능하고 회전이 없습니다. [[vector-field-and-line-integral|벡터장의 선적분]]의 정의에서 피적분함수는 [[inner-product-space|내적공간]]의 (2)에 의해 $0$이므로 [[riemann-integral|리만 적분]]의 (5)에 의해 $g_1$, $g_2$는 영함수입니다. (2)에 의해 $c = 0$으로 붙인 $G_0$과 $c = 1$로 붙인 $G_1$이 모두 퍼텐셜인데, $G_1 - G_0$은 $U_1$에서 $0$, $U_2$에서 $1$이라 상수가 아닙니다. 그래서 (3)의 (iii)에서 $W \ne \emptyset$을 뺄 수 없습니다.
:::

:::check[$U_1 = U_2$이면 (2)의 $c$는 무엇인가?]
$U_1 = U_2$이면 $W = U_1$은 별 모양 열린집합이므로 [[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 (2)에 의해 연결 열린집합이고 공집합이 아닙니다. (3)의 (i)에서 $q = p_1$로 두면 $c = g_1(p_1) - g_2(p_1) = -g_2(p_1)$입니다. 곧 $c$는 $p_2$에서 $p_1$로 가는 선분의 선적분의 부호를 바꾼 값 $-\int_{\sigma_{p_2, p_1}} F$이고, $p_1 = p_2$이면 $c = 0$입니다.
:::
