---
title: 음함수 정리
title_en: Implicit Function Theorem
aliases: [다변수 음함수 정리, 음함수의 존재, implicit function theorem]
kind: theorem
field: real-analysis
msc: ["26B10"]
level: undergrad
summary: "ℝⁿ⁺ᵐ 의 열린집합 위의 연속미분가능한 사상 f 가 p ⌢ q 에서 0 이고 전미분의 뒤 m 개 변수 부분 A_y 가 가역이면, p 를 품는 열린집합 W 와 q 를 품는 열린집합 W′ 과 연속미분가능한 g : W → W′ 이 있어, W 의 각 x 에서 f(x ⌢ y) = 0 인 W′ 의 점 y 는 g(x) 하나뿐이다. g 의 전미분은 W 의 모든 점에서 −A_y⁻¹A_x 의 꼴이다."
requires: [function, image-and-preimage, real-number-arithmetic, order-properties-of-reals, linear-map, linear-map-examples, standard-basis, matrix-of-a-linear-map, metric-space-examples, open-ball, open-ball-is-open, open-set-in-metric-space, topology-examples, continuous-map, continuity-in-metric-spaces, continuity-agrees-with-analysis, composition-of-continuous-maps, euclidean-metric-on-rn, continuity-of-maps-into-rn, rn-identifications-and-concatenation, total-derivative, differentiation-rules-in-rn, chain-rule-for-total-derivative, partial-derivative, jacobian-matrix, continuously-differentiable-map, continuously-differentiable-rules, invertible-linear-maps, linear-implicit-function-theorem, inverse-function-theorem]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.5절 Inverse and implicit function theorems, 8.5.1소절 Implicit function theorem, 둘째 문단 (pp.54–55), Theorem 8.5.6 과 그 뒤 문단 (p.55), Figure 8.13 (p.56), 증명 (pp.55–57), Example 8.5.7 뒤 문단과 Remark 8.5.8 (p.57); 8.5.2소절 연습문제 8.5.1 (p.58)"
    checked: original
    note: "출처 Theorem 8.5.6(p.55)은 U ⊂ ℝⁿ⁺ᵐ 이 열려 있고 f : U → ℝᵐ 이 C¹ 이며 f(p, q) = 0 이고 ∂(f₁, …, fₘ)/∂(y₁, …, yₘ)(p, q) ≠ 0 이면 p ∈ W, q ∈ W′, W × W′ ⊂ U 인 열린집합과 C¹ 사상 g : W → W′ 이 있어 g(p) = q 이고 g(x) 가 f(x, g(x)) = 0 인 W′ 의 유일한 점이며, g′(p) = −(A_y)⁻¹A_x 라는 것으로 (1), (2)와 같은 진술이다. 출처는 바로 뒤에서 그 조건이 det(A_y) ≠ 0, 곧 A_y 가 가역이라는 뜻이라 적는다. 이 항목은 가정을 A_y 가 가역이라는 것으로만 두고, 순서쌍 (x, y) 와 곱 W × W′ 대신 이어 붙인 벡터 x ⌢ y 와 집합 {x ⌢ y : x ∈ W, y ∈ W′} 으로 쓴다. 증명의 길은 출처와 같다: F(x, y) = (x, f(x, y)) 에 역함수 정리를 쓰고, 역 G 의 뒤 m 개 성분에 s = 0 을 넣어 g 를 얻는다. 출처의 증명은 'It is clear that F is C¹'(p.55)이라고만 적는다. 이 항목은 그것을 연속미분가능한 사상의 규칙의 (2), (5), (8)로 보이고, F 의 전미분이 선형 음함수 정리의 (3)의 Â 임을 전미분의 규칙의 (5)로 보인다. 출처는 G(V) 가 열려 있으므로 W̃ × W′ ⊂ G(V) 인 열린집합이 있다고 하고(p.56) 'Take W := {x ∈ W̃ : G₂(x, 0) ∈ W′}' 로 W 를 정한다. 여기서 G 는 F 의 국소 역이고 그 정의역은 F 의 상 V 이므로, G₂(x, 0) 은 (x, 0) ∈ V 인 x 에서만 뜻이 있다. 이 항목은 W 를 x ⌢ 0 이 F 의 상에 드는 x 가운데에서 잡고, W 가 열려 있다는 것을 ε–δ 로 보인다. 도함수는 출처가 p 에서만 x 를 f(x, g(x)) 로 보내는 영사상을 연쇄법칙으로 미분해 구하고(p.57), 이 항목은 같은 계산을 W 의 모든 점에서 하여 (3)을 얻는다. 그때 A_y 가 가역으로 남는 것은 역함수 정리의 (2)와 선형 음함수 정리의 (3)에서 나온다. (4)는 m = 1 인 꼴이고, 출처가 정리 뒤에 적는 'If n = m = 1, the condition is ∂f/∂y(p, q) ≠ 0'(p.55)을 n 개 변수로 넓힌 것과 같다. 출처 Example 8.5.7 뒤 문단(p.57: 'An interesting, and sometimes useful, observation from the proof')은 증명에서 f(x, g(x)) = s 를 0 근처의 모든 s 에 대해 풀었다고 적는다. 이 항목은 그것을 진술에 두지 않는다. 출처의 Remark 8.5.8(p.57: 여러 번 연속미분가능한 판)은 증명 없이 적혀 있고, 이 항목은 싣지 않는다. 예시 '평면의 원 위에서 둘째 좌표를 풀기'는 출처 8.5.1소절 둘째 문단(p.55: x² + y² − 1 = 0 은 원 위의 점 가까이에서 세로 접선이 아니면 y 를 x 로 풀 수 있다)과 연습문제 8.5.1(p.58: 단위원 위의 점 근처에서 y 를 x 로 풀어라)과 같은 대상을 반지름 5 의 원에서 본 것이다. 출처 Figure 8.13(p.56)도 f(x, y) = x² + y² − 1 과 제1사분면의 점 (p, q) 로 정리를 그린다. 반례 '둘째 좌표에 의존하지 않는 식'은 출처 p.54 의 'there is generally no solution when f(x, y) does not actually depend on y' 와 같은 발상이다."
  - ref: trench-real-analysis
    loc: "6.4 The Implicit Function Theorem, 절 첫머리의 구면 문단, trench_real_analysis.tex:29960–29996; Theorem 6.4.1 과 그 증명, tex:30052–30296; Corollary 6.4.2, tex:30336–30360; Example 6.4.1, tex:30363–30387; 연습문제 6.4.2, tex:30903–30908"
    checked: original
    note: "출처 Theorem 6.4.1(tex:30052)은 F_U(X₀, U₀) 가 nonsingular 이면 (X₀, U₀) 의 근방 M 위에서 F_U 가 nonsingular 이고, X₀ 의 근방 N 위에서 G(X₀) = U₀, (X, G(X)) ∈ M, F(X, G(X)) = 0 인 연속미분가능한 G 가 유일하게 있으며, N 의 모든 X 에서 G′(X) = −[F_U(X, G(X))]⁻¹F_X(X, G(X)) 라는 것이다. 마지막 식이 이 항목의 (3)이다. 출처의 유일성은 (X, G₁(X)) ∈ M 인 함수 G₁ 에 대한 것이고, 이 항목의 (1)은 W′ 의 점 y 하나하나에 대한 것이다. 출처의 증명은 Φ(X, U) = (X, F(X, U)) 에 Corollary 6.3.5 를 쓰고, Φ′ 의 행렬식이 det(F_U) 라는 것을 블록 꼴 [I 0; F_X F_U](tex:30131)에서 첫 행의 여인수 전개를 되풀이해 보이며(tex:30138–30158), 'Since Φ leaves the X part … fixed, a local inverse of Φ must also have this property' 로 역의 꼴을 정한다. 이 항목은 행렬식 대신 선형 음함수 정리의 (3)을 쓰고, 역의 앞부분이 x 라는 것을 이어 붙인 벡터의 분해의 유일성으로 보인다. 출처는 Φ(X₀, U₀) = (X₀, 0) 이 열린집합 M̂ = Φ(M) 에 드므로 X ∈ N 이면 (X, 0) ∈ M̂ 인 X₀ 의 근방 N 이 있다고 연습문제 6.4.2(tex:30903: (X₀, U₀) 의 근방 N₁ 에 대해 X ∈ N 이면 (X, U₀) ∈ N₁ 인 X₀ 의 근방 N 이 있음을 보여라)를 들어 적고(tex:30207–30210), 이것은 이 항목이 W 를 x ⌢ 0 이 F 의 상에 드는 x 가운데에서 잡는 것과 같은 발상이다. Corollary 6.4.2(tex:30336)는 실숫값 f 하나의 식에 대한 꼴로 (4)와 같은 내용이고, 그 진술은 앞에 정하지 않은 S 를 'contained in S' 로 쓴다. 예시 '평면의 원 위에서 둘째 좌표를 풀기'는 출처 Example 6.4.1(tex:30363: 구면 1 − x² − y² − u² = 0 에서 u 를 (x, y) 로 풀고 편도함수를 구한다)과 같은 발상이다. 출처 6.4절 첫머리(tex:29960–29996)는 1 − x² − y² − u² = 0 의 연속해가 ±√(1 − x² − y²) 의 둘이고 한 내부점에서의 값을 정하면 하나로 정해진다고 적는데, 예시에서 점 q = 4e₁ 로 g 를 정하는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(예의 계산 재확인, 출처 빈틈 메모). 자기 검토에서 경계 경우의 일반 문장 4건과 loc 넷을 고쳤다."
added: 2026-12-02
---

:::statement
$m$, $n$은 자연수이다. $\mathbb{R}^n$ 등에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고, 열린집합은 [[open-set-in-metric-space]]의 것이다. 이어 붙인 벡터 $x \frown y$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 것이다. 미분가능과 전미분 $Df(z)$는 [[total-derivative|전미분]]의 것이고, 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이며, 성분 함수 $f_k$와 편도함수 $\partial_j$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이다. $L(\mathbb{R}^{n+m}, \mathbb{R}^m)$의 원소 $A$의 두 부분 $A_x \in L(\mathbb{R}^n, \mathbb{R}^m)$, $A_y \in L(\mathbb{R}^m, \mathbb{R}^m)$은 [[linear-implicit-function-theorem|선형 음함수 정리]]의 것이고, 가역과 역은 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 것이다. 아래에서 $U$는 $\mathbb{R}^{n+m}$의 열린집합이고, $f : U \to \mathbb{R}^m$은 연속미분가능하며, $z \in U$이면 $Df(z)$의 두 부분을 $Df(z)_x$, $Df(z)_y$로 쓴다. $p \in \mathbb{R}^n$, $q \in \mathbb{R}^m$이고 $p \frown q \in U$, $f(p \frown q) = 0_{\mathbb{R}^m}$이며, $A = Df(p \frown q)$로 두면 $A_y$가 가역이다.

1. (음함수) $\mathbb{R}^n$의 열린집합 $W$, $\mathbb{R}^m$의 열린집합 $W'$과 함수 $g : W \to \mathbb{R}^m$이 있어 다음이 성립한다. $p \in W$, $q \in W'$이고 $\{x \frown y : x \in W,\ y \in W'\} \subseteq U$이다. 모든 $x \in W$에서 $g(x) \in W'$이고 $f(x \frown g(x)) = 0_{\mathbb{R}^m}$이며, $y \in W'$이 $f(x \frown y) = 0_{\mathbb{R}^m}$을 만족하면 $y = g(x)$이다. $g(p) = q$이고, $g$는 연속미분가능하다.
2. ($p$에서의 전미분) (1)의 $g$에 대하여 $Dg(p) = (-1)(A_y^{-1} \circ A_x)$이다.
3. ($W$의 모든 점에서) (1)의 $g$에 대하여, 모든 $x \in W$에서 $z = x \frown g(x)$로 두면 $Df(z)_y$는 가역이고
   $$
   \begin{aligned}
   &Dg(x) \\
   &= (-1)\bigl(Df(z)_y^{-1} \circ Df(z)_x\bigr)
   \end{aligned}
   $$
   이다.
4. (식이 하나인 경우) $m = 1$이라 하자. $z \in U$에서 $Df(z)_y$가 가역인 것은 정확히 $\partial_{n+1} f_1(z) \ne 0$일 때이다. (1)의 $g$의 성분 함수 $g_1$은 모든 $x \in W$와 $j \in \{1, \dots, n\}$에서, $z = x \frown g(x)$로 둘 때
   $$
   \begin{aligned}
   &\partial_j g_1(x) \\
   &\quad = -\partial_j f_1(z)\bigl(\partial_{n+1} f_1(z)\bigr)^{-1}
   \end{aligned}
   $$
   를 만족한다.
:::

:::english
Let $m$ and $n$ be natural numbers. Give $\mathbb{R}^n$ and the others the euclidean metric; open sets are as in the entry on open sets in metric spaces. The concatenation $x \frown y$ is that of (4) in the entry on $\mathbb{R}^1$, $\mathbb{R}^2$ and concatenation. Differentiability and the total derivative $Df(z)$, continuous differentiability, component functions $f_k$ and partial derivatives $\partial_j$ are as in the respective entries. The two parts $A_x \in L(\mathbb{R}^n, \mathbb{R}^m)$ and $A_y \in L(\mathbb{R}^m, \mathbb{R}^m)$ of $A \in L(\mathbb{R}^{n+m}, \mathbb{R}^m)$ are those of the linear implicit function theorem, and invertibility and inverses are as in the entry on invertible linear maps. Below, $U$ is an open subset of $\mathbb{R}^{n+m}$, $f : U \to \mathbb{R}^m$ is continuously differentiable, and for $z \in U$ we write $Df(z)_x$ and $Df(z)_y$ for the two parts of $Df(z)$. Let $p \in \mathbb{R}^n$ and $q \in \mathbb{R}^m$ with $p \frown q \in U$ and $f(p \frown q) = 0_{\mathbb{R}^m}$, and suppose that $A_y$ is invertible, where $A = Df(p \frown q)$.

1. (Implicit function) There are an open subset $W$ of $\mathbb{R}^n$, an open subset $W'$ of $\mathbb{R}^m$ and a function $g : W \to \mathbb{R}^m$ such that the following hold. $p \in W$, $q \in W'$ and $\{x \frown y : x \in W,\ y \in W'\} \subseteq U$. For every $x \in W$ we have $g(x) \in W'$ and $f(x \frown g(x)) = 0_{\mathbb{R}^m}$, and if $y \in W'$ satisfies $f(x \frown y) = 0_{\mathbb{R}^m}$ then $y = g(x)$. Moreover $g(p) = q$ and $g$ is continuously differentiable.
2. (Total derivative at $p$) For the $g$ of (1), $Dg(p) = (-1)(A_y^{-1} \circ A_x)$.
3. (At every point of $W$) For the $g$ of (1) and every $x \in W$, putting $z = x \frown g(x)$, the map $Df(z)_y$ is invertible and
   $$
   \begin{aligned}
   &Dg(x) \\
   &= (-1)\bigl(Df(z)_y^{-1} \circ Df(z)_x\bigr).
   \end{aligned}
   $$
4. (One equation) Suppose $m = 1$. For $z \in U$, the map $Df(z)_y$ is invertible exactly when $\partial_{n+1} f_1(z) \ne 0$. The component function $g_1$ of the $g$ of (1) satisfies, for every $x \in W$ and $j \in \{1, \dots, n\}$, with $z = x \frown g(x)$,
   $$
   \begin{aligned}
   &\partial_j g_1(x) \\
   &\quad = -\partial_j f_1(z)\bigl(\partial_{n+1} f_1(z)\bigr)^{-1}.
   \end{aligned}
   $$
:::

## 직관

$m$개의 식 $f(x \frown y) = 0$에 미지수가 $n + m$개 있으면, 앞의 $n$개 $x$를 정할 때 남은 $m$개 $y$가 식으로 정해질 것이라고 기대합니다. 선형사상이면 [[linear-implicit-function-theorem|선형 음함수 정리]]가 그 조건, 곧 $y$에 관한 부분 $A_y$가 가역이라는 것을 줍니다. 이 정리는 일반의 사상을 한 점 $p \frown q$에서 전미분으로 어림해, 같은 조건이 그 점 둘레에서 $y$를 $x$의 함수로 정한다고 말합니다. 비유하자면 산의 등고선 지도에서 높이가 $0$인 선을 따라가는 것과 같습니다. 그 선이 한 점에서 세로로 서 있지 않으면 그 점 둘레에서는 가로 위치마다 선 위의 점이 하나로 정해집니다. "세로로 서 있지 않다"가 $A_y$가 가역이라는 가정입니다.

증명은 [[inverse-function-theorem|다변수 역함수 정리]]로 줄입니다. $x \frown y$를 $x \frown f(x \frown y)$로 보내는 사상 $F$는 앞부분을 그대로 두므로, $F$를 되돌리는 것이 곧 $f(x \frown y) = s$를 $y$에 대해 푸는 것입니다. $F$의 전미분은 선형 음함수 정리의 $\widehat{A}$이고, 그것이 가역인 것이 정확히 $A_y$가 가역일 때입니다. $F$의 국소 역에 $s = 0$을 넣은 것이 $g$입니다.

결론은 $p$ 둘레에서만 성립하고, 유일성도 $W'$ 안에서만 말합니다. 같은 $x$에 대해 $W'$ 밖에 다른 해가 있을 수 있습니다. 아래 예시의 원에서 $x = 3e_1$이면 $y = 4e_1$과 $y = -4e_1$이 모두 해인데, $g(p) = 4e_1$이므로 (1)의 유일성에 의해 $-4e_1$은 $W'$에 들 수 없습니다.

## 증명

:::idea
$F(x \frown y) = x \frown f(x \frown y)$로 두면 $DF(z)$는 선형 음함수 정리의 $\widehat{Df(z)}$이므로 $DF(p \frown q)$가 가역이다. 역함수 정리로 $F$의 국소 역 $G$를 얻고, $g(x)$를 $G(x \frown 0)$의 뒤 $m$개 성분으로 정한다. 유일성은 $F$가 단사라는 것에서, 전미분은 $x \frown g(x)$에서의 $f$의 값이 늘 $0$이라는 것과 연쇄법칙에서 나온다.
:::

:::hint
$F$의 값의 앞부분은 늘 입력의 앞부분이므로, $F(x \frown y) = x \frown 0$인 것은 정확히 $f(x \frown y) = 0$일 때입니다.
:::

:::hint
$W$는 $\lVert x - p \rVert$가 작고, $x \frown 0$이 $F$의 상에 들며, $G(x \frown 0)$의 뒷부분이 $W'$에 드는 $x$ 전체로 잡습니다.
:::

:::proof
"이어 붙이기 (i)" 등은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 번호이고, "선형 (n)"은 [[linear-implicit-function-theorem|선형 음함수 정리]]의 번호, "역함수 (n)"은 [[inverse-function-theorem|다변수 역함수 정리]]의 번호, "규칙 (n)"은 [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 번호이다. 규칙 (2)의 선형사상 $P_1 : \mathbb{R}^{n+m} \to \mathbb{R}^n$, $P_2 : \mathbb{R}^{n+m} \to \mathbb{R}^m$은 $x \frown y$를 $x$와 $y$로 보낸다.

**1단계: 사상 $F$.** $z \in U$에서의 값이 $F(z) = P_1(z) \frown f(z)$인 사상 $F : U \to \mathbb{R}^{n+m}$을 생각한다. 규칙 (2)에 의해 $P_1$을 $U$로 제한한 사상은 연속미분가능하고 그 전미분은 모든 점에서 $P_1$이므로, 규칙 (5)에 의해 $F$는 연속미분가능하다. [[differentiation-rules-in-rn|전미분의 규칙]]의 (5)에 의해 모든 $z \in U$와 $h \in \mathbb{R}^n$, $k \in \mathbb{R}^m$에서
$$
\begin{aligned}
&DF(z)(h \frown k) \\
&\quad = P_1(h \frown k) \frown Df(z)(h \frown k) \\
&\quad = h \frown Df(z)(h \frown k)
\end{aligned}
$$
이다. 이어 붙이기 (i)에 의해 $\mathbb{R}^{n+m}$의 모든 원소가 $h \frown k$의 꼴이므로, $DF(z)$는 선형 (3)의 $\widehat{A}$를 $A = Df(z)$로 만든 사상과 같다. 따라서 선형 (3)에 의해 다음이 성립한다. 이것을 (ㄱ)이라 부른다.

(ㄱ) $z \in U$이면 $DF(z)$가 가역인 것은 정확히 $Df(z)_y$가 가역일 때이다.

또 $x \in \mathbb{R}^n$, $y \in \mathbb{R}^m$이고 $x \frown y \in U$이면 $F(x \frown y) = x \frown f(x \frown y)$이다.

**2단계: 국소 역.** $z_0 = p \frown q$로 두면 $F(z_0) = p \frown 0_{\mathbb{R}^m}$이고, (ㄱ)과 가정에 의해 $DF(z_0)$는 가역이다. 역함수 (1), (2), (4)를 $F$와 $z_0$에 쓰면 $\mathbb{R}^{n+m}$의 열린집합 $V$, $\Omega$가 있어 $z_0 \in V \subseteq U$, $\Omega = F(V)$이고 $F|_V$가 단사이며, 그 역 $G : \Omega \to V$는 $\Omega$에서 $\mathbb{R}^{n+m}$으로의 사상으로서 연속미분가능하고 연속이다. 또 $V$의 모든 점 $z$에서 $DF(z)$는 가역이다. $p \frown 0_{\mathbb{R}^m} = F(z_0) \in \Omega$이고 $G(p \frown 0_{\mathbb{R}^m}) = z_0$이다.

$w = x \frown s \in \Omega$($x \in \mathbb{R}^n$, $s \in \mathbb{R}^m$)라 하자. $G(w) \in V$를 이어 붙이기 (i)로 $a \frown b$로 쓰면 $w = F(G(w)) = a \frown f(G(w))$이므로, 이어 붙이기 (i)의 유일성에 의해 $a = x$이고 $f(G(w)) = s$이다. 곧 이것을 (ㄴ)이라 부르면

(ㄴ) $x \frown s \in \Omega$이면 $G(x \frown s) = x \frown P_2(G(x \frown s))$이고 $f(G(x \frown s)) = s$이다.

**3단계: $W'$과 $W$.** $V$는 $z_0$을 품는 열린집합이므로 $B(z_0, r) \subseteq V$인 양수 $r$가 있다([[open-ball]]의 기호). $W' = B(q, r/2) \subseteq \mathbb{R}^m$으로 둔다. [[open-ball-is-open|열린 공은 열린집합이다]]에 의해 $W'$은 열린집합이다. $x$에서의 값이 $x \frown 0_{\mathbb{R}^m}$인 함수 $\iota : \mathbb{R}^n \to \mathbb{R}^{n+m}$은 이어 붙이기 (viii)에 의해 연속이므로, $\Omega_1 = \{x \in \mathbb{R}^n : x \frown 0_{\mathbb{R}^m} \in \Omega\}$은 열린집합 $\Omega$의 역상으로서 [[continuous-map|위상공간 사이의 연속함수]]의 정의와 [[topology-examples]]의 (4)에 의해 열린집합이다. $x \in \Omega_1$에서의 값이 $\gamma(x) = P_2(G(x \frown 0_{\mathbb{R}^m}))$인 함수 $\gamma : \Omega_1 \to \mathbb{R}^m$은 연속함수 $\iota$, $G$, $P_2$의 합성이므로 연속이다. $\iota$를 $\Omega_1$로 제한하고 공역을 $\Omega$로 둔 함수는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (5)와 [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (1)에 의해 연속이고, $P_2$는 같은 항목의 (4)의 (iii)에 의해 연속이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)을 두 번 쓴다. 이제
$$
\begin{aligned}
W = \{x \in \Omega_1 :{} &\lVert x - p \rVert < r/2, \\
&\gamma(x) \in W'\}
\end{aligned}
$$
로 둔다.

$W$는 열린집합이다. $x \in W$라 하자. $B(p, r/2)$, $\Omega_1$, $W'$이 열린집합이므로 $B(x, s_1) \subseteq B(p, r/2)$, $B(x, s_2) \subseteq \Omega_1$, $B(\gamma(x), \varepsilon) \subseteq W'$인 양수 $s_1$, $s_2$, $\varepsilon$이 있다. $\gamma$가 $x$에서 연속이므로 [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (1)의 (c)에 의해 양수 $s_3$이 있어, $\lVert x' - x \rVert < s_3$인 모든 $x' \in \Omega_1$에서 $\lVert \gamma(x') - \gamma(x) \rVert < \varepsilon$이다. $s$를 $s_1$, $s_2$, $s_3$ 가운데 가장 작은 것으로 두면 $B(x, s) \subseteq W$이다.

$p \in W$이다. $p \frown 0_{\mathbb{R}^m} \in \Omega$이므로 $p \in \Omega_1$이고, $\lVert p - p \rVert = 0 < r/2$이며, $\gamma(p) = P_2(z_0) = q \in W'$이기 때문이다. 또 $x \in W$이고 $y \in W'$이면 $\lVert x - p \rVert < r/2$, $\lVert y - q \rVert < r/2$이므로 이어 붙이기 (vi)에 의해 $\lVert x \frown y - z_0 \rVert < r$이고, 따라서 $x \frown y \in B(z_0, r) \subseteq V \subseteq U$이다. 이것을 (ㄷ)이라 부른다.

**4단계: $g$와 유일성.** $g$를 $\gamma$를 $W$로 제한한 함수로 둔다. $x \in W$이면 $W$의 정의에 의해 $g(x) \in W'$이고, (ㄴ)을 $s = 0_{\mathbb{R}^m}$에 쓰면 $G(x \frown 0_{\mathbb{R}^m}) = x \frown g(x)$이며 $f(x \frown g(x)) = 0_{\mathbb{R}^m}$이다. 특히 $g(p) = \gamma(p) = q$이다.

$x \in W$, $y \in W'$이고 $f(x \frown y) = 0_{\mathbb{R}^m}$이라 하자. (ㄷ)에 의해 $x \frown y \in V$이고, 1단계의 끝 문장에 의해 $F(x \frown y) = x \frown 0_{\mathbb{R}^m}$이다. 따라서 $G(x \frown 0_{\mathbb{R}^m}) = G(F(x \frown y)) = x \frown y$이고, 이것이 $x \frown g(x)$와 같으므로 이어 붙이기 (i)의 유일성에 의해 $y = g(x)$이다.

$g$는 연속미분가능하다. 규칙 (2)에 의해 $\iota$를 $W$로 제한한 사상은 연속미분가능하고 그 값은 $\Omega$에 든다. $G$는 $\Omega$ 위에서 연속미분가능하므로 규칙 (6)에 의해 $x$에서의 값이 $G(x \frown 0_{\mathbb{R}^m})$인 사상 $W \to \mathbb{R}^{n+m}$은 연속미분가능하고, 규칙 (2)에 의해 $P_2$가 연속미분가능하므로 다시 규칙 (6)에 의해 $g$가 연속미분가능하다. 이것으로 (1)이 증명되었다.

**5단계: (3)과 (2).** $x \in W$이고 $z = x \frown g(x)$라 하자. 4단계에 의해 $z = G(x \frown 0_{\mathbb{R}^m}) \in V$이므로 2단계에 의해 $DF(z)$가 가역이고, (ㄱ)에 의해 $Df(z)_y$가 가역이다. $x'$에서의 값이 $\varphi(x') = x' \frown g(x')$인 사상 $\varphi : W \to \mathbb{R}^{n+m}$은, $W$ 위의 항등사상의 전미분이 [[total-derivative|전미분]]의 (3)에 의해 늘 $i_{\mathbb{R}^n}$이므로, [[differentiation-rules-in-rn|전미분의 규칙]]의 (5)에 의해 $x$에서 미분가능하고 $D\varphi(x)h = h \frown Dg(x)h$이다. (ㄷ)에 의해 $\varphi$의 값은 $U$에 들고, 4단계에 의해 $f \circ \varphi$는 값이 늘 $0_{\mathbb{R}^m}$인 사상이므로 전미분 (3)에 의해 $D(f \circ \varphi)(x)$는 영사상이다. [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (1)에 의해 $D(f \circ \varphi)(x) = Df(z) \circ D\varphi(x)$이므로, 모든 $h \in \mathbb{R}^n$에서
$$
Df(z)\bigl(h \frown Dg(x)h\bigr) = 0_{\mathbb{R}^m}
$$
이다. $Df(z)_y$가 가역이므로 선형 (2)를 $A = Df(z)$에 쓰면 $Dg(x)h = (-1)Df(z)_y^{-1}(Df(z)_x h)$이다. $h$는 임의이므로 (3)의 식이 성립한다. $x = p$로 두면 $g(p) = q$이므로 $z = p \frown q$이고 (2)가 된다.

**6단계: (4).** $m = 1$이고 $z \in U$라 하자. 선형 (1)과 [[jacobian-matrix|야코비 행렬]]의 (2)에 의해 $1 \times 1$ 행렬 $[Df(z)_y]$의 성분은 $[Df(z)]$의 $(1, n + 1)$ 성분 $\partial_{n+1} f_1(z)$이고, $1 \times n$ 행렬 $[Df(z)_x]$의 $(1, j)$ 성분은 $\partial_j f_1(z)$이다. 이 수를 $a = \partial_{n+1} f_1(z)$로 두면 [[matrix-of-a-linear-map|선형사상의 행렬]]의 (1)에 의해 모든 $k \in \mathbb{R}^1$에서 $Df(z)_y k = ak_1 e_1$이다. $a \ne 0$이면 $ak_1 = 0$에서 $k_1 = 0$이므로, $a = 0$이면 $Df(z)_y e_1 = 0_{\mathbb{R}^1}$이므로, [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)에 의해 $Df(z)_y$가 가역인 것은 정확히 $a \ne 0$일 때이다. 이때 모든 실수 $c$에서 $Df(z)_y^{-1}(ce_1) = ca^{-1}e_1$이다($Df(z)_y(ca^{-1}e_1) = ce_1$이므로).

$x \in W$, $z = x \frown g(x)$이고 $j \in \{1, \dots, n\}$이라 하자. (3)에 의해 $a \ne 0$이고, $Df(z)_x e_j = \partial_j f_1(z) e_1$이므로 $Dg(x)e_j = -\partial_j f_1(z) a^{-1} e_1$이다. [[jacobian-matrix|야코비 행렬]]의 (1)에 의해 $\partial_j g(x) = Dg(x)e_j$이고, [[partial-derivative|편도함수와 방향 미분계수]]의 $\mathbb{R}^m$ 값 사상의 정의에 의해 그 첫째 성분이 $\partial_j g_1(x)$이므로 (4)의 식이 성립한다.
:::

## 예시와 반례

:::example[평면의 원 위에서 둘째 좌표를 풀기]
$n = m = 1$이고 $f(z) = (z_1^2 + z_2^2 - 25)e_1$로 정한 $f : \mathbb{R}^2 \to \mathbb{R}^1$을 생각합니다. [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1), (3), (4)와 실숫값 함수의 연속미분가능의 정의에 의해 $f$는 연속미분가능하고, [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)에 의해 $\partial_1 f_1(z) = 2z_1$, $\partial_2 f_1(z) = 2z_2$입니다. 점 $p = 3e_1$, $q = 4e_1$에서 $f(p \frown q) = (9 + 16 - 25)e_1 = 0_{\mathbb{R}^1}$이고 $\partial_2 f_1(p \frown q) = 8 \ne 0$이므로, (4)에 의해 $A_y$가 가역이고 (1)의 $W$, $W'$, $g$가 있습니다. (4)에 의해 모든 $x \in W$에서
$$
\begin{aligned}
\partial_1 g_1(x) &= -2x_1 \bigl(2g_1(x)\bigr)^{-1} \\
&= -x_1 g_1(x)^{-1}
\end{aligned}
$$
이고, 특히 $\partial_1 g_1(p) = -\tfrac{3}{4}$입니다. $g$의 식을 구하지 않고도 원 위의 점 $(3, 4)$에서의 기울기를 얻은 것입니다.
:::

:::counterexample[둘째 좌표에 의존하지 않는 식]
$n = m = 1$이고 $f(z) = z_1 e_1$로 정한 $f : \mathbb{R}^2 \to \mathbb{R}^1$, $p = 0_{\mathbb{R}^1}$, $q = 0_{\mathbb{R}^1}$을 봅시다. $f(p \frown q) = 0_{\mathbb{R}^1}$이지만 $\partial_2 f_1 = 0$이므로 (4)에 의해 $A_y$가 가역이 아닙니다. 이때 (1)의 결론은 성립하지 않습니다. $W'$이 $q$를 품는 열린집합이면 $B(q, \rho) \subseteq W'$인 $\rho > 0$이 있고, $x = 0_{\mathbb{R}^1}$에서 $y = q$와 $y = (\rho/2)e_1$이 모두 $W'$에 들며 $f(x \frown y) = 0_{\mathbb{R}^1}$을 만족하므로 해가 하나가 아닙니다. 또 $x_1 \ne 0$인 $x$에서는 $f(x \frown y) = x_1 e_1 \ne 0_{\mathbb{R}^1}$이어서 해가 하나도 없습니다.
:::

## 확인 질문

:::check[(3)에서 $Df(z)_y$가 가역이라는 것이 (1)의 가정에 이미 들어 있는가?]
아닙니다. 가정은 한 점 $p \frown q$에서만 $Df(p \frown q)_y$가 가역이라는 것이고, (3)은 $W$의 모든 $x$에서 $x \frown g(x)$의 $Df_y$가 가역으로 남는다는 결론입니다. 증명에서 이것은 역함수 정리의 (2)(그 정리의 $V$ 위에서 $DF$가 가역)와 선형 음함수 정리의 (3)(그 가역이 $Df_y$의 가역과 같다)에서 나옵니다.
:::

:::check[$f(z) = (z_2 - z_1^2)e_1$로 정한 $f : \mathbb{R}^2 \to \mathbb{R}^1$에 $p = e_1$, $q = e_1$로 (1)을 쓰면 $g$는 무엇인가?]
$f(p \frown q) = (1 - 1)e_1 = 0_{\mathbb{R}^1}$이고 $\partial_2 f_1 = 1 \ne 0$이므로 (4)에 의해 (1)의 $W$, $W'$, $g$가 있습니다. $f(x \frown y) = 0_{\mathbb{R}^1}$인 것은 정확히 $y_1 = x_1^2$일 때이고, (1)에 의해 $x \in W$이면 $g(x)$가 그런 $y$이므로 $g(x) = x_1^2 e_1$입니다. (4)로 구한 $\partial_1 g_1(x) = -(-2x_1) \cdot 1^{-1} = 2x_1$은 이 식을 직접 편미분한 값과 맞습니다.
:::
