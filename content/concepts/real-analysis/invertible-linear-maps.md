---
title: 가역 선형사상의 집합과 역의 연속
title_en: The Set of Invertible Linear Maps and Continuity of the Inverse
aliases: [가역 선형사상, 가역 선형사상의 집합은 열려 있다, 역사상의 연속, invertible linear map, inverse is continuous]
kind: theorem
field: real-analysis
msc: ["47A05", "26B99"]
level: undergrad
summary: "ℝⁿ 에서 ℝⁿ 으로의 가역 선형사상 A 에 대하여 ‖A − B‖ < 1/‖A⁻¹‖ 인 선형사상 B 는 가역이고, ‖A − B‖ ≤ 1/(2‖A⁻¹‖) 이면 ‖B⁻¹‖ ≤ 2‖A⁻¹‖ 이며 ‖B⁻¹ − A⁻¹‖ ≤ 2‖A⁻¹‖²‖A − B‖ 이다. 따라서 가역 선형사상 전체의 집합은 열린집합이고 역을 취하는 함수는 연속이다."
requires: [function, injective-surjective-bijective, inverse-function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, vector-space-basic-properties, linear-map, linear-map-examples, linear-maps-form-a-vector-space, composition-of-linear-maps, isomorphism, dimension, injective-iff-surjective-equal-dimension, matrix-vector-product, matrix-of-a-linear-map, invertible-matrix, norm-in-inner-product-space, triangle-inequality-for-norm, metric-space, metric-space-examples, open-ball, open-set-in-metric-space, continuous-map, continuity-in-metric-spaces, composition-of-continuous-maps, lipschitz-map, continuity-of-maps-into-rn, operator-norm, operator-norm-properties]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.2절 8.2.1소절 Norms, Proposition 8.2.6 과 그 각주, 그 뒤의 ℝ¹ 의 예와 증명 (pp.23–24); 8.2.4소절 연습문제 8.2.16 (p.33)"
    checked: original
    note: "출처 Proposition 8.2.6(pp.23–24)은 유한차원 노름 공간 X 위의 가역 연산자 전체 GL(X) 에 대해 (i) A ∈ GL(X) 이고 ‖A − B‖ < 1/‖A⁻¹‖ 이면 B ∈ GL(X), 특히 GL(X) 는 열려 있다, (ii) A 를 A⁻¹ 로 보내는 함수는 GL(X) 위에서 연속이다를 진술한다. 증명은 x = A⁻¹((A − B)x) + A⁻¹Bx 의 어림으로 B 가 단사임을 보이고 차원으로 전사를 얻으며, ‖A − B‖ < 1/(2‖A⁻¹‖) 이면 ‖B⁻¹‖ ≤ 2‖A⁻¹‖ 이고 B⁻¹ − A⁻¹ = A⁻¹(A − B)B⁻¹ 에서 ‖B⁻¹ − A⁻¹‖ ≤ 2‖A⁻¹‖²‖A − B‖ 를 얻은 뒤 'as B tends to A' 로 연속을 말한다. 이 항목은 같은 길을 따르되, (3)의 어림을 일반의 ‖A − B‖ < 1/‖A⁻¹‖ 에서 ‖B⁻¹‖ ≤ ‖A⁻¹‖(1 − ‖A⁻¹‖‖A − B‖)⁻¹ 로 적고, 연속은 극한 대신 연산자 노름의 성질 (5)의 (i)로 판정한다. 출처는 ‖A⁻¹‖ 로 나누면서 ‖A⁻¹‖ > 0 을 적지 않는다. 이 항목은 (2)에서 그것을 보인다. 이름 GL(X) 와 기호를 두지 않고 '가역 선형사상 전체의 집합'이라 말로 쓴다. 반례 '역의 연산자 노름이 끝없이 커지는 사상들'은 출처 연습문제 8.2.16 b)(p.33: ‖A − B‖ < 1/‖A⁻¹‖ 인 B 들 위에서 ‖B⁻¹‖ 이 유계가 아님을 보여라)와 같은 발상이다. 출처의 ℝ¹ 의 예(p.24: a 가 0 이 아니면 가역이고 a 를 1/a 로 보내는 것이 연속)는 ℝ¹ 위의 사상을 수로 본다."
  - ref: trench-real-analysis
    loc: "6.2 Continuity and Differentiability of Transformations, 연습문제 6.2.9 (d), trench_real_analysis.tex:27994–27998, 연습문제 6.2.19, tex:28121–28128; 6.1 Linear Transformations and Matrices, 연습문제 6.1.22, tex:26990–27019"
    checked: original
    note: "출처 연습문제 6.2.19 는 A 가 nonsingular 이면 모든 X, Y 에서 |L(X) − L(Y)| ≥ |X − Y|/‖A⁻¹‖ 를 보이라고 한다. 이 항목 (2)의 둘째 부등식과 같은 내용이다(‖·‖ 는 출처에서 가장 작은 상수로 정한 행렬의 노름이다). 연습문제 6.2.9 (d)(tex:27994: A 가 nonsingular 이면 m(A)M(A⁻¹) = 1, 여기서 m(A) 는 |AX|/|X| 의 최솟값, M(A⁻¹) 은 |A⁻¹X|/|X| 의 최댓값)는 (2)의 둘째 부등식이 말하는 m(A) ≥ 1/‖A⁻¹‖ 을 등식으로 진술한 것이다. 연습문제 6.1.22 는 콤팩트 집합 위에서 성분이 연속이고 점마다 nonsingular 인 행렬 A(X) 에 대해 A⁻¹(X)A(Y) − I 의 성분이 고르게 작아짐을 보이라고 한다. 이 항목 (6)이 다루는 '점마다 가역인 연속 함수의 역'과 같은 대상이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(평균값 부등식의 φ(b) = φ(a) 경우를 출처 원문과 대조, 뒤 단원이 쓸 진술 경로 확인). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]의 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 연산자 노름 $\lVert \cdot \rVert_{\mathrm{op}}$은 [[operator-norm|선형사상의 연산자 노름]]의 것이고, [[linear-maps-form-a-vector-space|선형사상의 공간]] $L(\mathbb{R}^n, \mathbb{R}^n)$에는 [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (4)의 연산자 노름 거리 $d_{\mathrm{op}}$를 준다. 동형사상과 역함수 $T^{-1}$은 [[isomorphism|동형사상]]의 것이고, $i_{\mathbb{R}^n}$은 항등함수이다. 행렬의 가역은 [[invertible-matrix|가역행렬과 역행렬]]의 것이다. 연속과 "$p$에서 연속"은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다.

**가역 선형사상.** $T \in L(\mathbb{R}^n, \mathbb{R}^n)$이 **가역**(invertible)이라는 것은 정확히 $T$가 동형사상일 때, 곧 함수 $T : \mathbb{R}^n \to \mathbb{R}^n$이 전단사일 때이다. 이때 [[isomorphism|동형사상]]의 (2)에 의해 $T^{-1} \in L(\mathbb{R}^n, \mathbb{R}^n)$이고 $T \circ T^{-1} = T^{-1} \circ T = i_{\mathbb{R}^n}$이며, $T^{-1}$도 가역이다.

다음이 성립한다.

1. (가역의 판정) $T \in L(\mathbb{R}^n, \mathbb{R}^n)$에 대하여 다음 넷은 서로 같다. (가) $T$는 가역이다. (나) $T$는 단사이다. (다) $0_{\mathbb{R}^n}$이 아닌 모든 $x$에서 $Tx \ne 0_{\mathbb{R}^n}$이다. (라) 행렬 $[T]$는 가역이다.
2. (역의 어림) $A$가 가역이면 $0 < \lVert A^{-1} \rVert_{\mathrm{op}}$이고, 모든 $x \in \mathbb{R}^n$에서 $\lVert x \rVert \le \lVert A^{-1} \rVert_{\mathrm{op}} \lVert Ax \rVert$이다.
3. (가까운 사상은 가역) $A$가 가역이고 $B \in L(\mathbb{R}^n, \mathbb{R}^n)$이 $\lVert A - B \rVert_{\mathrm{op}} < 1/\lVert A^{-1} \rVert_{\mathrm{op}}$을 만족하면 $B$는 가역이다. 이때 $q = \lVert A^{-1} \rVert_{\mathrm{op}} \lVert A - B \rVert_{\mathrm{op}}$으로 두면 $0 \le q < 1$이고
   $$
   \lVert B^{-1} \rVert_{\mathrm{op}} \le \lVert A^{-1} \rVert_{\mathrm{op}}\,(1 - q)^{-1}
   $$
   이다. 특히 $\lVert A - B \rVert_{\mathrm{op}} \le 1/(2\lVert A^{-1} \rVert_{\mathrm{op}})$이면 $B$는 가역이고 $\lVert B^{-1} \rVert_{\mathrm{op}} \le 2\lVert A^{-1} \rVert_{\mathrm{op}}$이다.
4. (역의 차) $A$와 $B$가 가역이면 $B^{-1} - A^{-1} = A^{-1} \circ (A - B) \circ B^{-1}$이고
   $$
   \begin{aligned}
   &\lVert B^{-1} - A^{-1} \rVert_{\mathrm{op}} \\
   &\quad \le \lVert A^{-1} \rVert_{\mathrm{op}} \lVert A - B \rVert_{\mathrm{op}} \lVert B^{-1} \rVert_{\mathrm{op}}
   \end{aligned}
   $$
   이다. 특히 $A$가 가역이고 $\lVert A - B \rVert_{\mathrm{op}} \le 1/(2\lVert A^{-1} \rVert_{\mathrm{op}})$이면 $\lVert B^{-1} - A^{-1} \rVert_{\mathrm{op}} \le 2\lVert A^{-1} \rVert_{\mathrm{op}}^2 \lVert A - B \rVert_{\mathrm{op}}$이다.
5. (열린집합과 역의 연속) 가역 선형사상 전체의 집합은 $(L(\mathbb{R}^n, \mathbb{R}^n), d_{\mathrm{op}})$의 열린집합이다. 이 집합에 부분공간 거리([[metric-space-examples]]의 (3))를 주면, 이 집합에서 $L(\mathbb{R}^n, \mathbb{R}^n)$으로 가고 $B$에서의 값이 $B^{-1}$인 함수는 연속이다.
6. (점마다 가역인 함수의 역) $(X, d_X)$가 거리공간이고 $p \in X$이며, $F : X \to L(\mathbb{R}^n, \mathbb{R}^n)$이 $p$에서 연속이고 모든 $x \in X$에서 $F(x)$가 가역이라 하자. 그러면 $x$에서의 값이 $F(x)^{-1}$인 함수 $X \to L(\mathbb{R}^n, \mathbb{R}^n)$은 $p$에서 연속이다. 따라서 $F$가 연속이면 이 함수도 연속이다.
:::

:::english
Let $n$ be a natural number. Give $\mathbb{R}^n$ the norm $\lVert \cdot \rVert$ of the standard inner product. The operator norm $\lVert \cdot \rVert_{\mathrm{op}}$ is as in the entry on the operator norm of a linear map, and $L(\mathbb{R}^n, \mathbb{R}^n)$ carries the operator norm metric $d_{\mathrm{op}}$ of (4) of the entry on properties of the operator norm. Isomorphisms and inverse functions $T^{-1}$ are as in the entry on isomorphisms, and $i_{\mathbb{R}^n}$ is the identity function. Invertibility of matrices is as in the entry on invertible matrices. Continuity and continuity at $p$ are as in the entry on continuous maps between topological spaces.

**Invertible linear maps.** $T \in L(\mathbb{R}^n, \mathbb{R}^n)$ is called **invertible** exactly when $T$ is an isomorphism, that is, when the function $T : \mathbb{R}^n \to \mathbb{R}^n$ is a bijection. Then by (2) of the entry on isomorphisms, $T^{-1} \in L(\mathbb{R}^n, \mathbb{R}^n)$, $T \circ T^{-1} = T^{-1} \circ T = i_{\mathbb{R}^n}$, and $T^{-1}$ is also invertible.

The following hold.

1. (Criteria for invertibility) For $T \in L(\mathbb{R}^n, \mathbb{R}^n)$ the following four are equivalent. (a) $T$ is invertible. (b) $T$ is injective. (c) $Tx \ne 0_{\mathbb{R}^n}$ for every $x$ other than $0_{\mathbb{R}^n}$. (d) The matrix $[T]$ is invertible.
2. (Bound from the inverse) If $A$ is invertible, then $0 < \lVert A^{-1} \rVert_{\mathrm{op}}$ and $\lVert x \rVert \le \lVert A^{-1} \rVert_{\mathrm{op}} \lVert Ax \rVert$ for every $x \in \mathbb{R}^n$.
3. (Nearby maps are invertible) If $A$ is invertible and $B \in L(\mathbb{R}^n, \mathbb{R}^n)$ satisfies $\lVert A - B \rVert_{\mathrm{op}} < 1/\lVert A^{-1} \rVert_{\mathrm{op}}$, then $B$ is invertible. Setting $q = \lVert A^{-1} \rVert_{\mathrm{op}} \lVert A - B \rVert_{\mathrm{op}}$, we have $0 \le q < 1$ and
   $$
   \lVert B^{-1} \rVert_{\mathrm{op}} \le \lVert A^{-1} \rVert_{\mathrm{op}}\,(1 - q)^{-1}.
   $$
   In particular, if $\lVert A - B \rVert_{\mathrm{op}} \le 1/(2\lVert A^{-1} \rVert_{\mathrm{op}})$, then $B$ is invertible and $\lVert B^{-1} \rVert_{\mathrm{op}} \le 2\lVert A^{-1} \rVert_{\mathrm{op}}$.
4. (Difference of inverses) If $A$ and $B$ are invertible, then $B^{-1} - A^{-1} = A^{-1} \circ (A - B) \circ B^{-1}$ and
   $$
   \begin{aligned}
   &\lVert B^{-1} - A^{-1} \rVert_{\mathrm{op}} \\
   &\quad \le \lVert A^{-1} \rVert_{\mathrm{op}} \lVert A - B \rVert_{\mathrm{op}} \lVert B^{-1} \rVert_{\mathrm{op}}.
   \end{aligned}
   $$
   In particular, if $A$ is invertible and $\lVert A - B \rVert_{\mathrm{op}} \le 1/(2\lVert A^{-1} \rVert_{\mathrm{op}})$, then $\lVert B^{-1} - A^{-1} \rVert_{\mathrm{op}} \le 2\lVert A^{-1} \rVert_{\mathrm{op}}^2 \lVert A - B \rVert_{\mathrm{op}}$.
5. (Open set and continuity of the inverse) The set of all invertible linear maps is an open set of $(L(\mathbb{R}^n, \mathbb{R}^n), d_{\mathrm{op}})$. Giving this set the subspace metric, the function from it to $L(\mathbb{R}^n, \mathbb{R}^n)$ whose value at $B$ is $B^{-1}$ is continuous.
6. (Inverse of a pointwise invertible function) Let $(X, d_X)$ be a metric space and $p \in X$, and suppose $F : X \to L(\mathbb{R}^n, \mathbb{R}^n)$ is continuous at $p$ and $F(x)$ is invertible for every $x \in X$. Then the function $X \to L(\mathbb{R}^n, \mathbb{R}^n)$ whose value at $x$ is $F(x)^{-1}$ is continuous at $p$. Hence if $F$ is continuous, so is this function.
:::

## 직관

가역인 사상은 $0$이 아닌 벡터를 $0$으로 보내지 않습니다. (2)는 그 정도를 수로 적은 것입니다. $A$는 벡터의 길이를 $1/\lVert A^{-1} \rVert_{\mathrm{op}}$배보다 더 작게 줄이지 못하므로, $\lVert Ax \rVert$는 늘 $\lVert x \rVert / \lVert A^{-1} \rVert_{\mathrm{op}}$ 이상입니다. 그러니 $A$를 그보다 적게, 곧 연산자 노름으로 $1/\lVert A^{-1} \rVert_{\mathrm{op}}$보다 작게 흔든 $B$도 $0$이 아닌 벡터를 $0$으로 보낼 수 없고, 가역입니다((3)).

비유로 말하면, 천장이 바닥에서 적어도 $h$만큼 높이 있을 때 바닥을 $h$보다 덜 들어 올리면 바닥은 천장에 닿지 않습니다. $h$가 단위벡터 $x$에서의 $\lVert Ax \rVert$의 하계 $1/\lVert A^{-1} \rVert_{\mathrm{op}}$이고, 바닥을 들어 올린 정도가 $\lVert A - B \rVert_{\mathrm{op}}$이며, "닿는다"가 어떤 $0$이 아닌 $x$에서 $Bx = 0$이 되는 것입니다.

(4)는 두 역의 차를 두 사상의 차로 누르므로, $B$가 $A$에 가까워지면 $B^{-1}$도 $A^{-1}$에 가까워집니다. 다만 그 배수 $\lVert A^{-1} \rVert_{\mathrm{op}} \lVert B^{-1} \rVert_{\mathrm{op}}$는 $B$가 비가역 사상에 다가가면 커질 수 있어서, 연속은 점마다의 것이고, 가역 사상 전체에서 하나의 $\delta$가 통하는 고른 어림은 되지 않을 수 있습니다(아래 반례의 $\mathbb{R}^2$에서는 되지 않습니다).

## 증명

:::idea
$x = A^{-1}((A - B)x) + A^{-1}(Bx)$에 [[operator-norm|연산자 노름]]의 어림을 쓰면 $\lVert Bx \rVert$가 $\lVert x \rVert$의 양수배 이상이 되어 $B$가 단사이고, 차원이 같으므로 전사이다. 역의 차는 $A^{-1} \circ (A - B) \circ B^{-1}$로 쓰고, 연속은 이 어림으로 판정한다.
:::

:::hint
$\lVert x \rVert \le \lVert A^{-1} \rVert_{\mathrm{op}} \lVert A - B \rVert_{\mathrm{op}} \lVert x \rVert + \lVert A^{-1} \rVert_{\mathrm{op}} \lVert Bx \rVert$를 얻은 뒤 $x$ 대신 $B^{-1}y$를 넣어 봅니다.
:::

:::hint
$A^{-1}((A - B)(B^{-1}y)) = A^{-1}(A(B^{-1}y)) - A^{-1}(B(B^{-1}y))$입니다. 역의 연속은 [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (5)의 (i)로, $\theta$를 거리의 상수배로 잡습니다.
:::

:::proof
"연산자 노름 (n)"은 [[operator-norm|선형사상의 연산자 노름]]의 번호, "성질 (n)"은 [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 번호, "순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이다. 실수의 계산 (K…)은 [[real-number-arithmetic|실수의 계산 법칙]]의 것이고, 벡터의 계산은 [[vector-space-basic-properties|벡터공간의 기본 성질]]의 (B…)로 한다. 선형사상의 같음은 [[function|함수]]의 같음, 곧 모든 점에서 값이 같다는 것으로 보인다.

**가역의 정의 뒤의 문장.** $T$가 동형사상이면 [[isomorphism|동형사상]]의 (2)에 의해 $T^{-1}$은 선형사상이고 동형사상이다. [[inverse-function|역함수]]의 정의에 의해 $T \circ T^{-1}$과 $T^{-1} \circ T$는 항등함수이다.

**(1).** (가)에서 (나): 전단사는 단사이다([[injective-surjective-bijective|단사, 전사, 전단사]]). (나)에서 (다): $x \ne 0_{\mathbb{R}^n}$이면 [[linear-map|선형사상]]의 (T1)에 의해 $T0_{\mathbb{R}^n} = 0_{\mathbb{R}^n}$이므로, 단사에 의해 $Tx \ne 0_{\mathbb{R}^n}$이다. (다)에서 (나): $Tx = Ty$이면 (T2)에 의해 $T(x - y) = 0_{\mathbb{R}^n}$이므로 (다)의 대우에 의해 $x - y = 0_{\mathbb{R}^n}$이고 (B12)에 의해 $x = y$이다. (나)에서 (가): [[dimension|차원]]의 (4)에 의해 $\mathbb{R}^n$은 유한차원이고, 정의역과 공역이 같으므로 [[injective-iff-surjective-equal-dimension|차원이 같은 공간 사이의 선형사상]]에 의해 단사인 $T$는 동형사상이다. (가)와 (라): [[matrix-of-a-linear-map|선형사상의 행렬]]의 (1)에 의해 $T = T_{[T]}$이고([[matrix-vector-product|행렬과 벡터의 곱]]의 (2)의 사상), [[invertible-matrix|가역행렬과 역행렬]]의 (2)에 의해 $[T]$가 가역인 것은 정확히 $T_{[T]}$가 동형사상일 때이다.

**(2).** $n \ge 1$이므로 $e_1 \ne 0_{\mathbb{R}^n}$이고, $A^{-1}$도 가역이므로 (1)에 의해 $A^{-1}e_1 \ne 0_{\mathbb{R}^n}$이다. 따라서 $A^{-1}$은 [[linear-map-examples|영사상]] $o$가 아니고 연산자 노름 (3)에 의해 $0 < \lVert A^{-1} \rVert_{\mathrm{op}}$이다. $x \in \mathbb{R}^n$이면 $x = A^{-1}(Ax)$이므로 연산자 노름 (2)에 의해 $\lVert x \rVert \le \lVert A^{-1} \rVert_{\mathrm{op}} \lVert Ax \rVert$이다.

**(3).** 간단히 $a = \lVert A^{-1} \rVert_{\mathrm{op}}$로 쓰면 (2)에 의해 $0 < a$이다. 연산자 노름 (1)에 의해 $0 \le \lVert A - B \rVert_{\mathrm{op}}$이므로 순서 (4)의 (iv)에 의해 $0 \le q$이고, 가정 $\lVert A - B \rVert_{\mathrm{op}} < a^{-1}$에 순서 (4)의 (i)로 $a$를 곱하면 $q < aa^{-1} = 1$이다.

$x \in \mathbb{R}^n$이라 하자. 성질 (1)과 선형성 (T-합)에 의해 $A^{-1}((A - B)x) + A^{-1}(Bx) = A^{-1}(Ax - Bx + Bx) = A^{-1}(Ax) = x$이다. [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (1)과 연산자 노름 (2)를 두 번 쓰면
$$
\begin{aligned}
\lVert x \rVert &\le a \lVert (A - B)x \rVert + a\lVert Bx \rVert \\
&\le q\lVert x \rVert + a\lVert Bx \rVert
\end{aligned}
$$
이고((K2)), 순서 (2)의 (ii)에 의해 $(1 - q)\lVert x \rVert \le a\lVert Bx \rVert$이다(이것을 아래에서 (☆)라 부른다). $x \ne 0_{\mathbb{R}^n}$이면 [[norm-in-inner-product-space|노름]]의 (1)에 의해 $0 < \lVert x \rVert$이고 $0 < 1 - q$(순서 (3)의 (i))이므로 왼쪽은 양수이고, 따라서 $0 < a\lVert Bx \rVert$, 곧 $\lVert Bx \rVert \ne 0$이며 노름의 (1)에 의해 $Bx \ne 0_{\mathbb{R}^n}$이다. (1)의 (다)에서 (가)에 의해 $B$는 가역이다.

$y \in \mathbb{R}^n$이면 (☆)를 $x = B^{-1}y$에 쓰면 $B(B^{-1}y) = y$이므로 $(1 - q)\lVert B^{-1}y \rVert \le a\lVert y \rVert$이고, 순서 (6)의 (i)과 (4)의 (iii)으로 양변에 $(1 - q)^{-1}$을 곱하면 $\lVert B^{-1}y \rVert \le (a(1 - q)^{-1})\lVert y \rVert$이다. 연산자 노름 (2)의 둘째 문장에 의해 $\lVert B^{-1} \rVert_{\mathrm{op}} \le a(1 - q)^{-1}$이다.

끝으로 $\lVert A - B \rVert_{\mathrm{op}} \le (2a)^{-1}$이면, $(2a)^{-1} < a^{-1}$(순서 (6)의 (ii), $a < 2a$)이므로 앞의 결론이 쓰이고, $q \le a(2a)^{-1} = \tfrac{1}{2}$이므로 $\tfrac{1}{2} \le 1 - q$이고 순서 (6)의 (ii)(또는 등호)에 의해 $(1 - q)^{-1} \le 2$이다. 순서 (4)의 (iii)에 의해 $\lVert B^{-1} \rVert_{\mathrm{op}} \le 2a$이다.

**(4).** $y \in \mathbb{R}^n$이면 성질 (1)과 선형성에 의해
$$
\begin{aligned}
&A^{-1}((A - B)(B^{-1}y)) \\
&\quad = A^{-1}(A(B^{-1}y)) \\
&\qquad - A^{-1}(B(B^{-1}y)) \\
&\quad = B^{-1}y - A^{-1}y
\end{aligned}
$$
이고, 오른쪽은 성질 (1)에 의해 $(B^{-1} - A^{-1})y$이다. 두 사상은 모든 점에서 값이 같으므로 $B^{-1} - A^{-1} = A^{-1} \circ ((A - B) \circ B^{-1})$이다([[composition-of-linear-maps|선형사상의 합성]]의 (1)에 의해 합성은 모두 선형사상이다). 성질 (3)의 (i)을 두 번 쓰고 순서 (4)의 (iii)을 쓰면 부등식이 나온다. 끝 문장은 (3)의 $\lVert B^{-1} \rVert_{\mathrm{op}} \le 2a$를 넣은 것이다((K1), (K2)).

**(5).** 가역 선형사상 전체의 집합을 이 증명에서 $\mathcal{V}$라 하자. $A \in \mathcal{V}$이면 (2)에 의해 $r = 1/\lVert A^{-1} \rVert_{\mathrm{op}}$은 양수이고, (3)과 성질 (2)의 셋째 식에 의해 $d_{\mathrm{op}}(A, B) < r$인 모든 $B$는 $\mathcal{V}$에 든다. 곧 [[open-ball|열린 공]] $B(A, r)$이 $\mathcal{V}$에 포함되므로, [[open-set-in-metric-space|거리공간의 열린집합]]의 정의에 의해 $\mathcal{V}$는 열린집합이다.

역의 연속은 (6)을 $X = \mathcal{V}$(부분공간 거리), $F$를 포함함수에 쓴 것이다. [[lipschitz-map|립시츠 사상]]의 (6)의 (ii)와 (3)에 의해 포함함수 $\mathcal{V} \to L(\mathbb{R}^n, \mathbb{R}^n)$은 연속이고, 그 값 $F(B) = B$는 모두 가역이다.

**(6).** $A = F(p)$로 두고 $a = \lVert A^{-1} \rVert_{\mathrm{op}}$이라 하자. (2)에 의해 $(2a)^{-1}$은 양수이다. $F$가 $p$에서 연속이므로 [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)의 (c)에 의해 양수 $\delta_0$이 있어 $d_X(x, p) < \delta_0$이면 $d_{\mathrm{op}}(F(x), A) < (2a)^{-1}$이다([[metric-space|거리공간]]의 (iii)으로 점의 자리를 바꾸었다). 그런 $x$에서 (4)를 $B = F(x)$에 쓰면
$$
\begin{aligned}
&d_{\mathrm{op}}(F(x)^{-1}, A^{-1}) \\
&\quad \le 2a^2\, d_{\mathrm{op}}(F(x), A) = \theta(x)
\end{aligned}
$$
이다. 여기서 $\theta : X \to \mathbb{R}$는 $x$에서의 값이 $2a^2\, d_{\mathrm{op}}(F(x), A)$인 함수이다. 거리공간의 연속의 (3)과 [[composition-of-continuous-maps|연속함수의 합성]]의 (2)에 의해 $x$에서의 값이 $d_{\mathrm{op}}(F(x), A)$인 함수는 $p$에서 연속이고, [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)에 의해 그 상수배 $\theta$도 $p$에서 연속이며, 거리공간의 (1)에 의해 $\theta(p) = 2a^2 \cdot 0 = 0$이다((K9)). 성질 (5)의 (i)에 의해 $x$에서의 값이 $F(x)^{-1}$인 함수는 $p$에서 연속이다. 끝 문장은 모든 점에서 앞 문장을 쓴 것이다(거리공간의 연속의 (2)).
:::

## 예시와 반례

:::example[2I 에 가까운 사상]
$A = 2i_{\mathbb{R}^2}$로 두면 $A^{-1} = \tfrac{1}{2}i_{\mathbb{R}^2}$이고, [[operator-norm|연산자 노름]]의 (4)와 [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (2)의 동차성에 의해 $\lVert A^{-1} \rVert_{\mathrm{op}} = \tfrac{1}{2}$입니다. 그래서 (3)에 의해 $\lVert A - B \rVert_{\mathrm{op}} < 2$인 모든 $B$가 가역이고, $\lVert A - B \rVert_{\mathrm{op}} \le 1$이면 $\lVert B^{-1} \rVert_{\mathrm{op}} \le 1$입니다.

$(1, 1)$, $(2, 2)$ 성분이 $2$, $(1, 2)$ 성분이 $1$, $(2, 1)$ 성분이 $0$인 행렬 $M$으로 $B = T_M$이라 합시다. $(A - B)x = (2x_1, 2x_2) - (2x_1 + x_2, 2x_2) = (-x_2, 0)$이므로 $\lVert (A - B)x \rVert = |x_2| \le \lVert x \rVert$이고 $(A - B)e_2 = -e_1$입니다. 연산자 노름의 (2)와 (5)의 (i)에 의해 $\lVert A - B \rVert_{\mathrm{op}} = 1$이므로 $B$는 가역이고 $\lVert B^{-1} \rVert_{\mathrm{op}} \le 1$이며, (4)에 의해 $\lVert B^{-1} - A^{-1} \rVert_{\mathrm{op}} \le 2 \cdot \tfrac{1}{4} \cdot 1 = \tfrac{1}{2}$입니다. 실제로 $B^{-1}y = (\tfrac{1}{2}y_1 - \tfrac{1}{4}y_2, \tfrac{1}{2}y_2)$이고($B$에 넣어 보면 $(y_1 - \tfrac{1}{2}y_2 + \tfrac{1}{2}y_2, y_2) = y$), $(B^{-1} - A^{-1})y = (-\tfrac{1}{4}y_2, 0)$이어서 같은 방법으로 $\lVert B^{-1} - A^{-1} \rVert_{\mathrm{op}} = \tfrac{1}{4}$입니다.
:::

:::counterexample[역의 연산자 노름이 끝없이 커지는 사상들]
$0 < s < 1$인 실수 $s$마다 $A_s$를 $\mathbb{R}^2$에서 $A_sx = (x_1, sx_2)$인 선형사상(대각성분이 $1$, $s$인 대각행렬의 사상)으로 둡시다. $A_s$는 가역이고 $A_s^{-1}y = (y_1, s^{-1}y_2)$입니다. $\lVert A_s^{-1}y \rVert^2 = y_1^2 + s^{-2}y_2^2 \le s^{-2}\lVert y \rVert^2$이고($1 < s^{-1}$) $A_s^{-1}e_2 = s^{-1}e_2$이므로 $\lVert A_s^{-1} \rVert_{\mathrm{op}} = s^{-1}$입니다. 한편 $P x = (x_1, 0)$인 비가역 사상 $P$와의 거리는 $(A_s - P)x = (0, sx_2)$이므로 $d_{\mathrm{op}}(A_s, P) = s$입니다.

그래서 이 사상들에서는 $s$가 작아질수록 $A_s$가 비가역 사상 $P$에 가까워지고 $\lVert A_s^{-1} \rVert_{\mathrm{op}} = s^{-1}$은 어떤 수로도 누를 수 없습니다. 역을 취하는 함수는 (5)에 의해 연속이지만, 가역 사상 전체 위에서 "$d_{\mathrm{op}}(B, B') \le \delta$이면 $d_{\mathrm{op}}(B^{-1}, B'^{-1}) \le \varepsilon$"인 $\delta$ 하나를 모든 $B$, $B'$에 통하게 잡을 수는 없습니다. 예를 들어 $B = A_s$, $B' = A_{s/2}$이면 $d_{\mathrm{op}}(B, B') = s/2$이지만 $d_{\mathrm{op}}(B^{-1}, B'^{-1}) = s^{-1}$입니다(같은 계산으로 $(B^{-1} - B'^{-1})y = (0, -s^{-1}y_2)$).
:::

## 확인 질문

:::check[가역 선형사상 $A$의 역이 $\lVert A^{-1} \rVert_{\mathrm{op}} = \tfrac{1}{4}$이면, $\lVert A - B \rVert_{\mathrm{op}}$이 얼마보다 작은 $B$는 모두 가역인가? 또 $\lVert A - B \rVert_{\mathrm{op}} \le 2$이면 $\lVert B^{-1} \rVert_{\mathrm{op}}$은 얼마 이하인가?]
(3)에 의해 $\lVert A - B \rVert_{\mathrm{op}} < 4$이면 가역입니다. $\lVert A - B \rVert_{\mathrm{op}} \le 2 = 1/(2 \cdot \tfrac{1}{4})$이면 (3)의 끝 문장에 의해 $\lVert B^{-1} \rVert_{\mathrm{op}} \le 2 \cdot \tfrac{1}{4} = \tfrac{1}{2}$입니다.
:::

:::check[가역 선형사상 $A$와 $\lVert A - B \rVert_{\mathrm{op}} \le 1/(4\lVert A^{-1} \rVert_{\mathrm{op}})$인 $B$에 대하여 $\lVert B^{-1} \rVert_{\mathrm{op}}$을 $\lVert A^{-1} \rVert_{\mathrm{op}}$으로 어림하면?]
$q = \lVert A^{-1} \rVert_{\mathrm{op}} \lVert A - B \rVert_{\mathrm{op}} \le \tfrac{1}{4}$이므로 $1 - q \ge \tfrac{3}{4}$이고, (3)의 부등식에 의해 $\lVert B^{-1} \rVert_{\mathrm{op}} \le \tfrac{4}{3}\lVert A^{-1} \rVert_{\mathrm{op}}$입니다.
:::
