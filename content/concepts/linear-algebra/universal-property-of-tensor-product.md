---
title: 텐서곱의 보편 성질
title_en: Universal Property of the Tensor Product
aliases: [텐서곱의 보편 성질, universal property of the tensor product, 쌍선형사상의 선형화]
kind: theorem
field: linear-algebra
msc: ["15A69"]
level: undergrad
summary: "체 F 위의 유한차원 벡터공간 V, W 와 아무 벡터공간 U 에 대하여, 쌍선형사상 β : V × W → U 마다 모든 순수 텐서에서 T(v ⊗ w) = β(v, w) 인 선형사상 T : V ⊗ W → U 가 정확히 하나 있다. 거꾸로 선형사상 T 마다 (v, w) 에서 T(v ⊗ w) 를 내는 사상은 쌍선형이고, 이 두 대응은 V × W 에서 U 로의 쌍선형사상 전체와 L(V ⊗ W, U) 사이의 서로 역인 동형사상이다. 두 선형사상은 순수 텐서에서 값이 같으면 같다."
requires: [function, function-composition, inverse-function, field, vector-space-over-a-field, basis-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, dual-space, bilinear-map-over-a-field, tensor-product-of-vector-spaces]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "8장 Dual spaces and tensors, 5.2.1 Lifting a multilinear function to a linear transformation on the tensor product 의 Proposition 5.4, 그 뒤 Remark 와 증명(p.242–243), 5.2.2 Dual of a tensor product(p.243); 7장 Bilinear and quadratic forms, Exercises 1.2(p.199)"
    checked: original
    note: "출처 Proposition 5.4 는 모든 다중선형 함수 F 에 대하여 F(v₁, …, v_p) = T v₁ ⊗ … ⊗ v_p 인 선형사상 T 가 하나뿐으로 있다고 진술하고, 그 뒤 Remark 는 거꾸로 선형사상 T 에서 만든 F 가 다중선형이라고 한다. 이 항목의 (1)과 (2)가 p = 2 인 경우이다. 출처의 증명은 기저 (5.5) 위에서 T 를 정하고 '선형으로 늘린' 뒤 좌표 전개로 (5.6)을 확인한다. 이 항목은 T 를 계수의 식 Σ B(b_i^∨, c_j^∨) β(b_i, c_j) 로 바로 정해 같은 확인을 한다. 출처의 증명은 (5.6)을 확인하는 데서 끝나고 유일성을 다루는 문장이 없다. 이 항목은 유일성을 (4)로 따로 진술해 증명한다. 5.2.2 는 Proposition 5.4 와 Remark 로 다중선형 범함수와 텐서곱 위의 선형 범함수 사이에 '자연스러운 일대일 대응' 이 있다고 하는데, 이 항목의 (3)에서 U = F 로 둔 경우이다. 이 항목의 (3)은 그 대응이 선형이라는 것까지 진술한다. 7장 Exercises 1.2(p.199)의 ℝ² 위의 쌍선형 형식 L(x, y) = det[x, y] 는 예시 'ℚ² 위의 넓이 꼴 쌍선형 범함수'의 β(x, y) = x₁y₂ − x₂y₁ 과 같은 식이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "1.10절 Tensor products, Problem 1.49 (a)(p.18)"
    checked: original
    note: "출처 Problem 1.49 (a)는 V × W → U 쌍선형사상과 V ⊗ W → U 선형사상 사이의 자연스러운 전단사를 만들라는 문제이다. 이 항목의 (3)이 이 전단사이고, 출처의 텐서곱은 몫공간으로 정의되어 있다(Definition 1.48)."
  - ref: singh-representation-theory-of-finite-groups
    loc: "7장 Constructing New Representations, 7.6 Tensor Product of two Representations 의 첫 문단(p.33)과 Exercise 7.6(p.34)"
    checked: original
    note: "출처는 텐서곱을 '보편 성질(universal property)' 로 정의한다. 쌍선형사상 φ : M × M′ → T 를 가진 (T, φ) 가 텐서곱이라는 것은 모든 쌍선형사상 β : M × M′ → P 에 대하여 β = β̃φ 인 선형사상 β̃ 가 하나뿐으로 있다는 것이다. 이 항목의 이름은 이것을 따랐고, (1)과 (4)가 이 사이트의 텐서곱과 (v, w) 를 v ⊗ w 로 보내는 사상이 이 성질을 가진다는 것이다. Exercise 7.6 은 같은 존재를 보이라 하고 'Bil_k(V × V′, ?) = End_k(V ⊗ V′, ?)' 라고 적는데, 이 항목의 (3)과 같은 주장이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음. 대각합 진술 (6)(7)과 차원 진술을 보완"
updated: 2026-12-20
---

:::statement
$F$는 [[field|체]]이고 $V$, $W$는 $F$ 위의 유한차원 [[vector-space-over-a-field|벡터공간]], $U$는 $F$ 위의 벡터공간이다. 텐서곱 $V \otimes W$와 순수 텐서 $v \otimes w$는 [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 것이고, 쌍선형사상과 그 연산은 [[bilinear-map-over-a-field|쌍선형사상]]의 것이며, 선형사상의 공간 $L(V \otimes W, U)$와 그 연산은 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다. 쌍대기저 $b_i^\vee$는 [[dual-space|쌍대공간과 쌍대기저]]의 것이다. $b_1, \dots, b_n$은 $V$의 기저, $c_1, \dots, c_m$은 $W$의 기저이다.

1. (보편 성질) $\beta : V \times W \to U$가 쌍선형사상이면, 모든 $v \in V$, $w \in W$에서
   $$
   T(v \otimes w) = \beta(v, w)
   $$
   인 선형사상 $T : V \otimes W \to U$가 정확히 하나 있다. 이것을 $T_\beta$로 쓴다. 모든 $B \in V \otimes W$에서
   $$
   \begin{aligned}
   &T_\beta(B) \\
   &\quad = \sum_{i=1}^{n} \sum_{j=1}^{m} B(b_i^\vee, c_j^\vee)\, \beta(b_i, c_j)
   \end{aligned}
   $$
   이다. $T_\beta$는 기저를 고르는 것에 따라 달라지지 않는다.
2. (거꾸로) $T \in L(V \otimes W, U)$이면 $(v, w)$에서의 값이 $T(v \otimes w)$인 함수 $V \times W \to U$는 쌍선형사상이다.
3. (대응은 동형사상이다) $\beta$에서의 값이 $T_\beta$인 사상은 $V \times W$에서 $U$로의 쌍선형사상 전체에서 $L(V \otimes W, U)$로의 동형사상이다. 그 역사상은 $T$를 (2)의 쌍선형사상으로 보내는 사상이다. 곧 모든 쌍선형사상 $\beta$, $\gamma$와 $\alpha \in F$에서 $T_{\beta + \gamma} = T_\beta + T_\gamma$, $T_{\alpha\beta} = \alpha T_\beta$이고, 모든 $T \in L(V \otimes W, U)$는 정확히 하나의 쌍선형사상 $\beta$로 $T = T_\beta$로 쓰이며 그 $\beta$는 $\beta(v, w) = T(v \otimes w)$이다.
4. (순수 텐서에서 같으면 같다) 선형사상 $S, T : V \otimes W \to U$가 모든 $i \in \{1, \dots, n\}$, $j \in \{1, \dots, m\}$에서 $S(b_i \otimes c_j) = T(b_i \otimes c_j)$이면 $S = T$이다. 특히 모든 $v \in V$, $w \in W$에서 $S(v \otimes w) = T(v \otimes w)$이면 $S = T$이다.
:::

:::english
Let $F$ be a field, let $V$, $W$ be finite-dimensional vector spaces over $F$, and let $U$ be a vector space over $F$. Let $b_1, \dots, b_n$ be a basis of $V$ and $c_1, \dots, c_m$ a basis of $W$.

1. (Universal property) If $\beta : V \times W \to U$ is a bilinear map, there is exactly one linear map $T : V \otimes W \to U$ with
   $$
   T(v \otimes w) = \beta(v, w)
   $$
   for all $v \in V$, $w \in W$. It is written $T_\beta$. For every $B \in V \otimes W$,
   $$
   \begin{aligned}
   &T_\beta(B) \\
   &\quad = \sum_{i=1}^{n} \sum_{j=1}^{m} B(b_i^\vee, c_j^\vee)\, \beta(b_i, c_j).
   \end{aligned}
   $$
   $T_\beta$ does not depend on the choice of bases.
2. (Conversely) If $T \in L(V \otimes W, U)$, then the function $V \times W \to U$ whose value at $(v, w)$ is $T(v \otimes w)$ is bilinear.
3. (The correspondence is an isomorphism) The map whose value at $\beta$ is $T_\beta$ is an isomorphism from the space of all bilinear maps $V \times W \to U$ onto $L(V \otimes W, U)$, and its inverse sends $T$ to the bilinear map of (2). That is, $T_{\beta + \gamma} = T_\beta + T_\gamma$ and $T_{\alpha\beta} = \alpha T_\beta$ for all bilinear maps $\beta$, $\gamma$ and $\alpha \in F$, and every $T \in L(V \otimes W, U)$ can be written as $T = T_\beta$ for exactly one bilinear map $\beta$, namely $\beta(v, w) = T(v \otimes w)$.
4. (Agreement on pure tensors) If linear maps $S, T : V \otimes W \to U$ satisfy $S(b_i \otimes c_j) = T(b_i \otimes c_j)$ for all $i \in \{1, \dots, n\}$, $j \in \{1, \dots, m\}$, then $S = T$. In particular, if $S(v \otimes w) = T(v \otimes w)$ for all $v \in V$, $w \in W$, then $S = T$.
:::

## 직관

텐서곱은 "쌍선형인 것을 선형으로 바꾸는 공간"입니다. 두 변수의 곱셈 $\beta(v, w)$는 $(v, w)$에 대해 선형이 아니지만, 곱 $v \otimes w$를 먼저 만들어 두면 그 뒤는 선형사상 하나 $T_\beta$로 끝납니다. 기저로 보면 $T_\beta$는 $b_i \otimes c_j$를 $\beta(b_i, c_j)$로 보내는 선형사상이고, 순수 텐서 $v \otimes w$의 계수가 좌표의 곱이므로 $T_\beta(v \otimes w)$는 두 좌표로 전개한 $\beta(v, w)$와 같아집니다.

거꾸로 텐서곱에서 나가는 선형사상을 순수 텐서에만 대 보면 쌍선형사상이 됩니다. 두 방향이 서로를 되돌리므로, "$V \times W$에서의 쌍선형사상"과 "$V \otimes W$에서의 선형사상"은 같은 정보입니다((3)). 그래서 텐서곱에서 나가는 선형사상을 만들 때는 순수 텐서에서의 값을 쌍선형으로 정해 주기만 하면 됩니다. 순수 텐서에 주는 값이 쌍선형이 아니면 사상이 생기지 않습니다(아래 반례).

## 증명

:::idea
$T_\beta$를 기저 계수의 식으로 직접 정하고, 순수 텐서에서는 그 식이 두 좌표로 전개한 $\beta(v, w)$가 된다는 것을 확인한다. 유일성은 $b_i \otimes c_j$가 $V \otimes W$의 모든 원소를 계수로 적는다는 것에서 나온다.
:::

:::hint
$T_\beta(v \otimes w)$의 식에 [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (4)의 계수 $b_i^\vee(v)\,c_j^\vee(w)$를 넣고 [[bilinear-map-over-a-field|쌍선형사상]]의 (2)를 거꾸로 쓴다.
:::

:::hint
(3)의 선형성은 두 선형사상 $T_{\beta + \gamma}$와 $T_\beta + T_\gamma$가 순수 텐서에서 같은 값을 갖는다는 것과 (1)의 유일성으로 보인다.
:::

:::proof
**(4)** $B \in V \otimes W$이면 [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (2)의 (i)에 의해 $B = \sum_{i} \sum_{j} B(b_i^\vee, c_j^\vee)\, (b_i \otimes c_j)$이다. [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)을 바깥 합과 안쪽 합에 차례로 쓰면
$$
S(B) = \sum_{i=1}^{n} \sum_{j=1}^{m} B(b_i^\vee, c_j^\vee)\, S(b_i \otimes c_j)
$$
이고 $T(B)$도 같은 식에 $T(b_i \otimes c_j)$를 넣은 것이다. 가정에 의해 두 식이 같으므로 $S = T$이다. 둘째 문장은 $v = b_i$, $w = c_j$로 둔 경우이다.

**(1)** 주어진 식으로 함수 $T : V \otimes W \to U$를 정한다. *선형*: $B, B' \in V \otimes W$, $\alpha \in F$이면 쌍선형 범함수의 연산이 값마다이므로 $(B + \alpha B')(b_i^\vee, c_j^\vee) = B(b_i^\vee, c_j^\vee) + \alpha B'(b_i^\vee, c_j^\vee)$이다. [[vector-space-over-a-field|체 위의 벡터공간]]의 (4)의 (iii)과 (iv)를 안쪽 합과 바깥 합에 차례로 쓰면 $T(B + \alpha B') = T(B) + \alpha T(B')$이다. $\alpha = 1$로 두면 덧셈의 조건이 나온다. 또 $0 \in V \otimes W$의 계수는 모두 $0$이므로 같은 항목의 (4)의 (v)에 의해 $T(0) = 0_U$이고, $B = 0$으로 두면 $T(\alpha B') = \alpha T(B')$가 나온다. *순수 텐서에서의 값*: $v \in V$, $w \in W$이면 [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (4)에 의해 $(v \otimes w)(b_i^\vee, c_j^\vee) = b_i^\vee(v)\, c_j^\vee(w)$이므로
$$
\begin{aligned}
&T(v \otimes w) \\
&\quad = \sum_{i=1}^{n} \sum_{j=1}^{m} b_i^\vee(v)\, c_j^\vee(w)\, \beta(b_i, c_j) \\
&\quad = \beta\Bigl(\sum_{i=1}^{n} b_i^\vee(v)\, b_i,\ \sum_{j=1}^{m} c_j^\vee(w)\, c_j\Bigr) \\
&\quad = \beta(v, w)
\end{aligned}
$$
이다. 둘째 등호는 [[bilinear-map-over-a-field|쌍선형사상]]의 (2)이고, 셋째 등호는 [[dual-space|쌍대공간과 쌍대기저]]의 (2)의 (iii)이다. *유일성*: $T'$도 조건을 만족하는 선형사상이면 모든 $i$, $j$에서 $T'(b_i \otimes c_j) = \beta(b_i, c_j) = T(b_i \otimes c_j)$이므로 (4)에 의해 $T' = T$이다. 다른 기저로 같은 식을 써서 만든 사상도 같은 조건을 만족하므로 유일성에 의해 $T$와 같다.

**(2)** [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (1)에 의해 $(v, w)$에서의 값이 $v \otimes w$인 함수는 쌍선형사상 $V \times W \to V \otimes W$이다. [[bilinear-map-over-a-field|쌍선형사상]]의 (3)을 이 쌍선형사상과 $A = i_V$, $B = i_W$, $C = T$에 쓰면, $(v, w)$에서의 값이 $T(i_V v \otimes i_W w) = T(v \otimes w)$인 함수가 쌍선형사상이다.

**(3)** 이 사상을 $\Phi$라 하자. $L(V \otimes W, U)$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (1)에 의해 $F$ 위의 벡터공간이고, 쌍선형사상 전체는 [[bilinear-map-over-a-field|쌍선형사상]]의 (1)에 의해 $F$ 위의 벡터공간이다. *선형*: $T_\beta + T_\gamma$는 선형사상이고 모든 순수 텐서에서 그 값은 $\beta(v, w) + \gamma(v, w) = (\beta + \gamma)(v, w)$이므로, (1)의 유일성에 의해 $T_{\beta + \gamma} = T_\beta + T_\gamma$이다. 같은 방법으로 $\alpha T_\beta$의 $v \otimes w$에서의 값이 $\alpha\beta(v, w) = (\alpha\beta)(v, w)$이므로 $T_{\alpha\beta} = \alpha T_\beta$이다. *단사*: $T_\beta = T_\gamma$이면 모든 $(v, w)$에서 $\beta(v, w) = T_\beta(v \otimes w) = T_\gamma(v \otimes w) = \gamma(v, w)$이므로 $\beta = \gamma$이다. *전사와 역사상*: $T \in L(V \otimes W, U)$이고 $\beta$가 (2)의 쌍선형사상, 곧 $\beta(v, w) = T(v \otimes w)$이면, $T$ 자신이 (1)의 조건을 만족하므로 유일성에 의해 $T_\beta = T$이다. 따라서 $\Phi$는 전단사이고 동형사상이며, $\Phi(\beta) = T$를 만족하는 $\beta$는 단사이므로 이 $\beta$ 하나뿐이다. 곧 역사상은 $T$를 (2)의 쌍선형사상으로 보낸다([[inverse-function|역관계와 역함수]]).
:::

## 예시와 반례

:::example[ℚ² 위의 넓이 꼴 쌍선형 범함수]
$F = U = \mathbb{Q}$, $V = W = \mathbb{Q}^2$이고 $\beta(x, y) = x_1 y_2 - x_2 y_1$이라 하자. 표준기저로 $\beta(e_1, e_2) = 1$, $\beta(e_2, e_1) = -1$, $\beta(e_1, e_1) = \beta(e_2, e_2) = 0$이므로 (1)의 식은
$$
T_\beta(B) = B(e_1^\vee, e_2^\vee) - B(e_2^\vee, e_1^\vee)
$$
이다. $B = (e_1 + e_2) \otimes (e_1 - e_2)$이면 계수는 $B(e_1^\vee, e_2^\vee) = 1 \cdot (-1) = -1$, $B(e_2^\vee, e_1^\vee) = 1 \cdot 1 = 1$이므로 $T_\beta(B) = -2$이다. 직접 계산한 $\beta(e_1 + e_2, e_1 - e_2) = 1 \cdot (-1) - 1 \cdot 1 = -2$와 같다.
:::

:::example[V 와 쌍대공간의 텐서곱에서 범함수의 값을 매기기]
$V$가 유한차원이면 $V^\vee$도 유한차원이고([[dual-space|쌍대공간과 쌍대기저]]의 (3)), $(v, f) \in V \times V^\vee$에서의 값이 $f(v)$인 함수는 쌍선형 범함수이다($f$가 선형이고, $V^\vee$의 연산이 값마다이므로 $f$에 대해서도 선형이다). (1)에 의해 모든 $v \in V$, $f \in V^\vee$에서 $T(v \otimes f) = f(v)$인 선형사상 $T : V \otimes V^\vee \to F$가 하나 있다. 기저 $b_1, \dots, b_n$과 쌍대기저로는 $T(b_i \otimes b_j^\vee) = b_j^\vee(b_i)$이므로, $i = j$이면 $1$, 아니면 $0$이다.
:::

:::counterexample[순수 텐서에 주는 값이 쌍선형이 아닌 예]
$F = \mathbb{Q}$, $V = \mathbb{Q}^2$, $W = \mathbb{Q}$이고, "순수 텐서 $v \otimes w$를 $v$의 첫째 좌표 $v_1$로 보낸다"는 규칙으로 함수 $V \otimes W \to \mathbb{Q}$를 정하려 한다고 하자. [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (1)에 의해 $e_1 \otimes 2 = (2e_1) \otimes 1$인데, 이 원소를 왼쪽 꼴로 읽으면 규칙의 값이 $1$이고 오른쪽 꼴로 읽으면 $2$이다. 그래서 이 규칙은 함수조차 정하지 않는다. $(v, w)$에서의 값이 $v_1$인 함수는 $w$에 대해 선형이 아니므로(예를 들어 $v = e_1$에서 $w$를 $2$배 해도 값은 $1$ 그대로이다) 쌍선형사상이 아니고, (1)이 적용되지 않는다.
:::

## 확인 질문

:::check[$\beta$가 영함수이면 $T_\beta$는 무엇인가?]
(1)의 식에서 모든 $\beta(b_i, c_j)$가 $0_U$이므로 $T_\beta$는 영사상 $o$이다. (3)의 동형사상이 영벡터를 영벡터로 보낸다는 것과도 맞는다.
:::

:::check[$U = F$이면 (3)은 무엇과 무엇의 동형을 말하는가?]
$V \times W$ 위의 쌍선형 범함수 전체와 $L(V \otimes W, F)$, 곧 텐서곱의 쌍대공간 $(V \otimes W)^\vee$의 동형이다([[dual-space|쌍대공간과 쌍대기저]]의 정의).
:::

:::check[$V = \{0_V\}$이면 $T_\beta$는 무엇인가?]
[[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (2)의 (iv)에 의해 $V \otimes W = \{0\}$이므로 $T_\beta$는 $0$을 $0_U$로 보내는 사상 하나뿐이다. 이때 $\beta$도 [[bilinear-map-over-a-field|쌍선형사상]]의 (2)에 의해 영함수이다.
:::
