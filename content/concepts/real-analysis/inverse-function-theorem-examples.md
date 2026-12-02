---
title: 다변수 역함수 정리의 예
title_en: Examples for the Inverse Function Theorem in Several Variables
aliases: [역함수 정리의 예, 국소적으로만 되돌릴 수 있는 사상, examples for the inverse function theorem]
kind: proposition
field: real-analysis
msc: ["26B10"]
level: undergrad
summary: "한 좌표의 지수함수는 연속미분가능하다. (x₁, x₁x₂) 는 x₁ = 0 인 점에서 전미분이 가역이 아니고 그 점의 어느 근방에서도 단사가 아니며 상은 열려 있지도 닫혀 있지도 않다. (x₁² − x₂², 2x₁x₂) 는 원점 밖에서 전미분이 늘 가역이지만 단사가 아니다. (x₁³, x₂) 는 전단사이지만 역이 원점에서 미분가능하지 않다. (exp x₁, x₂ exp x₁) 는 평면에서 오른쪽 반평면으로의 전단사이고 역이 연속미분가능하다."
requires: [function, image-and-preimage, injective-surjective-bijective, inverse-function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, interval, derivative, chain-rule, continuous-function, continuity-of-sum-and-product, intermediate-value-theorem, natural-logarithm, exponential-function, continuity-agrees-with-analysis, standard-basis, matrix-vector-product, matrix-of-a-linear-map, standard-inner-product, norm-in-inner-product-space, open-ball, open-set-in-metric-space, continuous-map, continuity-in-metric-spaces, composition-of-continuous-maps, euclidean-metric-on-rn, continuity-of-maps-into-rn, invertible-linear-maps, total-derivative, partial-derivative, jacobian-matrix, continuously-differentiable-map, continuously-differentiable-rules, inverse-function-theorem, open-mapping-corollary]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.5절 Inverse and implicit function theorems, Example 8.5.3, Example 8.5.4, 그 뒤 문단 (p.54); Example 8.5.7 (p.57); 8.5.2소절 연습문제 8.5.2, 8.5.3, 8.5.4 (p.58), 8.5.8 (p.59)"
    checked: original
    note: "(2)의 사상은 출처 Example 8.5.3(p.54)의 사상 (x, xy) 이다. 출처는 그 상이 ℝ² ∖ {(0, y) : y ≠ 0} 이고 열려 있지도 닫혀 있지도 않으며, f⁻¹(0, 0) 이 y 축이고, y 축을 피하면 단사라는 것을 적는다. 이 항목은 그 사실들을 (2)의 (ii)–(iv)로 증명한다. (3)의 사상은 출처 Example 8.5.4(p.54)의 (x² − y², 2xy) 이다. 출처는 도함수가 가역이고 사상이 '2 대 1' 이며 전사라는 것의 확인을 'left to the reader' 로 두고, x, y 를 −x, −y 로 바꾸면 해가 하나 더 나온다고 적는다. 이 항목의 (3)은 f(−x) = f(x) 로 단사가 아님을 보이고, 정확히 둘이라는 것과 전사는 진술하지 않는다. (3)이 도함수가 모든 점에서 가역이지만 단사가 아닌 사상이라는 것은 출처 연습문제 8.5.3(p.58: (eˣ cos y, eˣ sin y) 는 도함수가 모든 점에서 가역이지만 단사가 아니다)과 같은 발상이다. (4)는 출처 p.54 의 문단(x³ 은 ℝ 에서 ℝ 로의 전단사이고 역이 연속이지만 0 에서 미분가능하지 않다)을 ℝ² 의 사상으로 옮긴 것이고, 출처 연습문제 8.5.4(p.58: 단사이고 전사이며 연속미분가능하지만 f′(0) = 0 인 f : ℝⁿ → ℝⁿ 을 찾아라. 힌트는 x³ 을 일반화하라)와 같은 발상이다. 역이 0 에서 미분가능하지 않다는 것은 다변수 역함수 정리의 (5)로 보인다. (5)는 출처 연습문제 8.5.2(p.58: (x, y + h(x)) 가 전단사이고 도함수가 모든 점에서 가역임을 보이고 그 역을 구하라)와 같은 종류의 물음이다. (1)은 출처 Example 8.5.7(p.57)이 eˣ, eʸ, eᶻ 의 편도함수를 쓰는 대목에 쓰이는 사실이다. 확인 질문 '(2)의 사상을 $Df$가 가역인 점 전체 $\\{x : x_1 \\ne 0\\}$으로 제한하면 열린집합의 상이 열려 있는가?'는 출처 연습문제 8.5.8 e)(p.59: 극좌표 사상을 도함수가 가역인 (0, ∞) × ℝ 로 제한하면 Corollary 8.5.2 에 의해 열린 사상이다)와 같은 발상이다."
  - ref: trench-real-analysis
    loc: "6.3 The Inverse Function Theorem, Example 6.3.4, trench_real_analysis.tex:28574–28724; Example 6.3.5, tex:28728–28743; Example 6.3.6, tex:28889–28903; 연습문제 6.3.7, 6.3.16, 6.3.19, tex:29599–29612, 29754–29771, 29800–29804"
    checked: original
    note: "(3)의 사상은 출처 Example 6.3.4(tex:28574)의 (x² − y², 2xy) 이고, 출처는 F(−x, −y) = F(x, y) 이므로 단사가 아니라고 적는다. (3)의 (iii)의 마지막 문장은 같은 Example 의 'F is locally invertible at every X₀ ≠ (0, 0)'(tex:28632–28648: F 는 반평면 ax + by > 0 위에서 단사이다)과 같은 내용이고, Example 6.3.6(tex:28889–28903)은 같은 사상이 원점을 품지 않고 단사인 열린집합 위에서 regular 라고 적는다. (3)이 단사가 아니라는 것은 출처 Example 6.3.5(tex:28728: (eˣ cos y, eˣ sin y) 는 단사가 아니다)와도 같은 발상이다. (4)는 출처 연습문제 6.3.19(tex:29800: ℝⁿ 위에서 가역이지만 regular 가 아닌 변환의 예를 들라)의 한 답과 같은 발상이다. 예시 '(3)의 사상의 점 (1, 1) 둘레의 국소 역'은 출처 연습문제 6.3.16(tex:29754: 같은 사상의 역의 가지를 반평면 위에서 구하고 그 도함수를 G′(U) = [F′(X)]⁻¹ 로 구하라)과 같은 발상이다. 그 예시의 마지막 문장(−p 둘레의 국소 역은 p 둘레의 것과 다르고 전미분은 −1배이다)은 출처 Example 6.3.4 끝(tex:28710–28722: 왼쪽 반평면 위의 가지는 오른쪽 반평면 위의 가지의 −1배이다)과 연습문제 6.3.7(tex:29599: F(S₁) = F(S) 이고 F_{S₁}⁻¹ = −F_S⁻¹ 임을 보여라)과 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(예의 계산 재확인, 출처 빈틈 메모). 자기 검토에서 경계 경우의 일반 문장 4건과 loc 넷을 고쳤다."
added: 2026-12-02
---

:::statement
$\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고, 열린집합과 닫힌집합은 [[open-set-in-metric-space]]의 것이다. 연속미분가능, 전미분, 편도함수 $\partial_j$와 가역은 [[continuously-differentiable-map|연속미분가능한 사상]], [[total-derivative|전미분]], [[partial-derivative|편도함수와 방향 미분계수]], [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 것이다. $\exp$와 $\ln$은 [[exponential-function|지수함수]]와 [[natural-logarithm|자연로그]]의 것이고, $e_1$, $e_2$는 $\mathbb{R}^2$의 [[standard-basis|표준기저]]이다.

1. (한 좌표의 지수함수) $n$이 자연수이고 $k \in \{1, \dots, n\}$이면, $x$에서의 값이 $\exp(x_k)$인 실숫값 함수 $\varepsilon_k : \mathbb{R}^n \to \mathbb{R}$는 연속미분가능하고, 모든 $x$에서 $\partial_k \varepsilon_k(x) = \exp(x_k)$이며 $j \ne k$이면 $\partial_j \varepsilon_k(x) = 0$이다.
2. (한 축 위에서 가역이 아닌 사상) $f(x) = (x_1,\ x_1 x_2)$로 정한 $f : \mathbb{R}^2 \to \mathbb{R}^2$에 대하여 다음이 성립한다.
   - (i) $f$는 연속미분가능하고 $Df(x)h = (h_1,\ x_2 h_1 + x_1 h_2)$이다. $Df(x)$가 가역인 것은 정확히 $x_1 \ne 0$일 때이다.
   - (ii) $f(\mathbb{R}^2) = \{u \in \mathbb{R}^2 : u_1 \ne 0\} \cup \{0_{\mathbb{R}^2}\}$이고, 이 집합은 열린집합도 닫힌집합도 아니다.
   - (iii) $a$가 실수이면, $(0, a)$를 품는 어떤 열린집합 $V$ 위에서도 $f$는 단사가 아니다.
   - (iv) $f$를 $\{x \in \mathbb{R}^2 : x_1 \ne 0\}$으로 제한한 함수는 단사이다.
3. (모든 점에서 가역이지만 단사가 아닌 사상) $U = \mathbb{R}^2 - \{0_{\mathbb{R}^2}\}$와 $f(x) = (x_1^2 - x_2^2,\ 2x_1 x_2)$로 정한 $f : U \to \mathbb{R}^2$에 대하여 다음이 성립한다.
   - (i) $U$는 열린집합이고, $f$는 연속미분가능하며 $Df(x)h = (2x_1 h_1 - 2x_2 h_2,\ 2x_2 h_1 + 2x_1 h_2)$이다. 모든 $x \in U$에서 $Df(x)$는 가역이다.
   - (ii) 모든 $x \in U$에서 $\lVert f(x) \rVert = \lVert x \rVert^2$이다. 따라서 $f$의 값은 모두 $U$에 든다.
   - (iii) 모든 $x \in U$에서 $-x \in U$, $-x \ne x$, $f(-x) = f(x)$이므로 $f$는 단사가 아니다. 그래도 $U$에 포함된 모든 열린집합의 상은 열린집합이고, $U$의 모든 점은 그 위에서 $f$가 단사인 열린집합에 든다.
4. (역이 미분가능하지 않은 전단사) $f(x) = (x_1^3,\ x_2)$로 정한 $f : \mathbb{R}^2 \to \mathbb{R}^2$에 대하여 다음이 성립한다.
   - (i) $f$는 연속미분가능하고 $Df(x)h = (3x_1^2 h_1,\ h_2)$이다. $Df(x)$가 가역인 것은 정확히 $x_1 \ne 0$일 때이다.
   - (ii) $f$는 전단사이다.
   - (iii) $f$의 역함수 $g : \mathbb{R}^2 \to \mathbb{R}^2$는 $0_{\mathbb{R}^2}$에서 미분가능하지 않다.
5. (지수함수로 만든 전단사) $f(x) = (\exp(x_1),\ x_2 \exp(x_1))$로 정한 $f : \mathbb{R}^2 \to \mathbb{R}^2$와 $H = \{u \in \mathbb{R}^2 : 0 < u_1\}$에 대하여 다음이 성립한다.
   - (i) $f$는 연속미분가능하고 $Df(x)h = \bigl(\exp(x_1)h_1,\ \exp(x_1)(x_2 h_1 + h_2)\bigr)$이다. 모든 $x$에서 $Df(x)$는 가역이다.
   - (ii) $f$는 단사이고 $f(\mathbb{R}^2) = H$이며, $H$는 열린집합이다. $x$에서의 값이 $f(x)$인 함수 $\mathbb{R}^2 \to H$의 역함수는 $g(u) = (\ln u_1,\ u_2 u_1^{-1})$로 정한 $g : H \to \mathbb{R}^2$이다.
   - (iii) $g$는 연속미분가능하고, 모든 $u \in H$와 $k \in \mathbb{R}^2$에서
     $$
     \begin{aligned}
     &Dg(u)k = Df(g(u))^{-1}k \\
     &= (u_1^{-1}k_1, \\
     &\quad u_1^{-2}(u_1 k_2 - u_2 k_1))
     \end{aligned}
     $$
     이다.
:::

:::english
Give $\mathbb{R}^n$ the euclidean metric; open and closed sets are as in the entry on open sets in metric spaces. Continuous differentiability, the total derivative, partial derivatives $\partial_j$ and invertibility are as in the respective entries. The functions $\exp$ and $\ln$ are those of the entries on the exponential function and the natural logarithm, and $e_1$, $e_2$ is the standard basis of $\mathbb{R}^2$.

1. (Exponential of one coordinate) If $n$ is a natural number and $k \in \{1, \dots, n\}$, the real-valued function $\varepsilon_k : \mathbb{R}^n \to \mathbb{R}$ with value $\exp(x_k)$ at $x$ is continuously differentiable, and for all $x$ we have $\partial_k \varepsilon_k(x) = \exp(x_k)$ and $\partial_j \varepsilon_k(x) = 0$ for $j \ne k$.
2. (A map not invertible along an axis) For $f : \mathbb{R}^2 \to \mathbb{R}^2$ defined by $f(x) = (x_1,\ x_1 x_2)$ the following hold.
   - (i) $f$ is continuously differentiable and $Df(x)h = (h_1,\ x_2 h_1 + x_1 h_2)$. The map $Df(x)$ is invertible exactly when $x_1 \ne 0$.
   - (ii) $f(\mathbb{R}^2) = \{u \in \mathbb{R}^2 : u_1 \ne 0\} \cup \{0_{\mathbb{R}^2}\}$, and this set is neither open nor closed.
   - (iii) If $a$ is a real number, then $f$ is not injective on any open set $V$ containing $(0, a)$.
   - (iv) The restriction of $f$ to $\{x \in \mathbb{R}^2 : x_1 \ne 0\}$ is injective.
3. (Invertible everywhere but not injective) For $U = \mathbb{R}^2 - \{0_{\mathbb{R}^2}\}$ and $f : U \to \mathbb{R}^2$ defined by $f(x) = (x_1^2 - x_2^2,\ 2x_1 x_2)$ the following hold.
   - (i) $U$ is open, $f$ is continuously differentiable and $Df(x)h = (2x_1 h_1 - 2x_2 h_2,\ 2x_2 h_1 + 2x_1 h_2)$. The map $Df(x)$ is invertible for every $x \in U$.
   - (ii) $\lVert f(x) \rVert = \lVert x \rVert^2$ for every $x \in U$. Hence all values of $f$ lie in $U$.
   - (iii) For every $x \in U$ we have $-x \in U$, $-x \ne x$ and $f(-x) = f(x)$, so $f$ is not injective. Nevertheless the image of every open set contained in $U$ is open, and every point of $U$ lies in an open set on which $f$ is injective.
4. (A bijection whose inverse is not differentiable) For $f : \mathbb{R}^2 \to \mathbb{R}^2$ defined by $f(x) = (x_1^3,\ x_2)$ the following hold.
   - (i) $f$ is continuously differentiable and $Df(x)h = (3x_1^2 h_1,\ h_2)$. The map $Df(x)$ is invertible exactly when $x_1 \ne 0$.
   - (ii) $f$ is a bijection.
   - (iii) The inverse $g : \mathbb{R}^2 \to \mathbb{R}^2$ of $f$ is not differentiable at $0_{\mathbb{R}^2}$.
5. (A bijection built from the exponential function) For $f : \mathbb{R}^2 \to \mathbb{R}^2$ defined by $f(x) = (\exp(x_1),\ x_2 \exp(x_1))$ and $H = \{u \in \mathbb{R}^2 : 0 < u_1\}$ the following hold.
   - (i) $f$ is continuously differentiable and $Df(x)h = \bigl(\exp(x_1)h_1,\ \exp(x_1)(x_2 h_1 + h_2)\bigr)$. The map $Df(x)$ is invertible for every $x$.
   - (ii) $f$ is injective, $f(\mathbb{R}^2) = H$, and $H$ is open. The inverse of the function $\mathbb{R}^2 \to H$ with value $f(x)$ at $x$ is $g : H \to \mathbb{R}^2$ defined by $g(u) = (\ln u_1,\ u_2 u_1^{-1})$.
   - (iii) $g$ is continuously differentiable, and for all $u \in H$ and $k \in \mathbb{R}^2$
     $$
     \begin{aligned}
     &Dg(u)k = Df(g(u))^{-1}k \\
     &= (u_1^{-1}k_1, \\
     &\quad u_1^{-2}(u_1 k_2 - u_2 k_1)).
     \end{aligned}
     $$
:::

## 직관

[[inverse-function-theorem|다변수 역함수 정리]]는 두 가지를 말합니다. 전미분이 한 점에서 가역이면 그 점 둘레에서 되돌릴 수 있다는 것과, 되돌린 사상이 미분가능하려면 전미분이 가역이어야 한다는 것입니다. 이 항목의 사상들은 그 두 말이 어디까지인지를 보입니다.

(2)의 사상은 세로축 위의 점을 모두 원점으로 모읍니다. 축 위에서만 전미분이 가역이 아니고, 바로 그 점들의 둘레에서는 어떻게 작게 잡아도 단사가 아닙니다. (3)의 사상은 전미분이 모든 점에서 가역이지만 $x$와 $-x$를 같은 점으로 보내므로, 정리가 주는 역은 국소적인 것일 뿐입니다. 그래도 [[open-mapping-corollary|전미분이 모든 점에서 가역인 사상은 열린 사상]]이 말하는 대로 열린집합의 상은 열려 있습니다.

(4)의 사상은 반대로 전체에서 되돌릴 수 있지만 세로축 위의 점에서 전미분이 가역이 아닙니다. 그러면 역함수 정리의 (5)에 의해 역은 그 점들의 상에서 미분가능할 수 없고, (iii)은 그 가운데 원점을 적은 것입니다. 세제곱근의 그래프가 원점에서 세로로 서는 것과 같은 현상입니다. (5)의 사상은 전단사이고 전미분이 늘 가역이어서, 정리가 각 점에서 주는 국소 역이 모두 하나의 역 $g$의 조각이 됩니다. 그래서 $g$의 전미분을 정리의 식으로 구할 수 있고, 그 값은 $\ln$의 도함수와 맞습니다.

## 증명

:::idea
편도함수는 한 변수의 미분으로 구하고, [[jacobian-matrix|야코비 행렬]]로 전미분을 적는다. 가역은 $Df(x)h = 0$을 풀어 판정한다. (4)의 전사는 사잇값 정리로 세제곱근을 얻어 보이고, (5)의 (iii)은 역함수 정리가 주는 국소 역이 $g$와 같다는 것으로 보인다.
:::

:::hint
(2)의 (ii)에서 상이 닫힌집합이 아니라는 것은 상 밖의 점 $(0, 1)$의 어느 공에도 상의 점이 든다는 것으로 보입니다.
:::

:::hint
(5)의 (iii)에서 $u \in H$이면 역함수 정리의 국소 역 $g_V$는 $f(g_V(y)) = y = f(g(y))$를 만족하고, $f$가 단사이므로 $g_V(y) = g(y)$입니다.
:::

:::proof
"규칙 (n)"은 [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 번호, "편도함수 (n)"은 [[partial-derivative|편도함수와 방향 미분계수]]의 번호, "가역 (1)"은 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)의 (가)와 (다)가 서로 같다는 것이다. 다항식 꼴 성분의 사상은 규칙 (1), (3), (4)와 [[continuously-differentiable-map|연속미분가능한 사상]]의 (2)에 의해 연속미분가능하고, 그 편도함수는 편도함수 (5), (6)으로 구한다. 전미분은 [[jacobian-matrix|야코비 행렬]]의 (2)와 [[matrix-of-a-linear-map|선형사상의 행렬]]의 (1)로 $[Df(x)]h$로 적는다. 아래에서는 이 근거를 매번 적지 않는다.

**(1).** $a \in \mathbb{R}^n$, $j \in \{1, \dots, n\}$이라 하자. 모든 실수 $t$에서 $a + te_j \in \mathbb{R}^n$이고 그 $k$번째 성분은 $j = k$이면 $a_k + t$, $j \ne k$이면 $a_k$이다. $j = k$이면 $t$에서의 값이 $\exp(a_k + t)$인 실함수는 [[chain-rule|연쇄 법칙]]의 (1)과 [[derivative|미분계수와 도함수]]의 (1), [[exponential-function|지수함수]]의 (3)에 의해 $0$에서 미분가능하고 그 미분계수는 $\exp(a_k) \cdot 1$이다. $j \ne k$이면 그 실함수는 값이 $\exp(a_k)$인 상수함수이므로 [[derivative|미분계수와 도함수]]의 (1)에 의해 미분계수가 $0$이다. 편도함수의 정의에 의해 진술의 편도함수가 모두 있다. $\partial_k \varepsilon_k = \varepsilon_k$는 $k$번째 좌표 함수([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i))와 $\exp$의 합성이고, $\exp$는 [[exponential-function|지수함수]]의 (2)와 [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3)에 의해 위상의 뜻으로 연속이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 연속이다. $j \ne k$이면 $\partial_j \varepsilon_k$는 상수함수이므로 연속이다([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)). [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)의 실숫값 함수의 판정에 의해 $\varepsilon_k$는 연속미분가능하다.

**(2).** (i) 편도함수는 $\partial_1 f_1 = 1$, $\partial_2 f_1 = 0$, $\partial_1 f_2(x) = x_2$, $\partial_2 f_2(x) = x_1$이므로 $Df(x)h = (h_1,\ x_2 h_1 + x_1 h_2)$이다. $x_1 \ne 0$이고 $Df(x)h = 0_{\mathbb{R}^2}$이면 $h_1 = 0$이고 $x_1 h_2 = 0$이므로 $h_2 = 0$이다. $x_1 = 0$이면 $Df(x)e_2 = (0, x_1) = 0_{\mathbb{R}^2}$이다. 가역 (1)에 의해 $Df(x)$가 가역인 것은 정확히 $x_1 \ne 0$일 때이다.

(ii) $E = \{u : u_1 \ne 0\} \cup \{0_{\mathbb{R}^2}\}$로 둔다. $x_1 \ne 0$이면 $f(x)_1 = x_1 \ne 0$이고, $x_1 = 0$이면 $f(x) = (0, 0)$이므로 $f(\mathbb{R}^2) \subseteq E$이다. 거꾸로 $u_1 \ne 0$이면 $f(u_1, u_2 u_1^{-1}) = (u_1, u_2)$이고 $0_{\mathbb{R}^2} = f(0_{\mathbb{R}^2})$이므로 $E \subseteq f(\mathbb{R}^2)$이다. $E$는 열린집합이 아니다. $0_{\mathbb{R}^2} \in E$이고, 양수 $r$마다 $(0, r/2)$는 원점과의 거리가 $r/2 < r$이지만 $E$에 들지 않는다. $E$는 닫힌집합도 아니다. $c = (0, 1) \notin E$이고, 양수 $r$마다 $(r/2, 1)$은 $c$와의 거리가 $r/2 < r$이며 첫째 성분이 $0$이 아니므로 $E$에 든다. 따라서 $\mathbb{R}^2 - E$는 열린집합이 아니다.

(iii) $V$가 $(0, a)$를 품는 열린집합이면 $B((0, a), r) \subseteq V$인 양수 $r$가 있고, $(0, a + r/2)$도 그 공에 든다. 두 점은 서로 다르고 $f(0, a) = (0, 0) = f(0, a + r/2)$이다.

(iv) $x_1 \ne 0$, $x'_1 \ne 0$이고 $f(x) = f(x')$이면 첫째 성분에서 $x_1 = x'_1$이고, 둘째 성분 $x_1 x_2 = x_1 x'_2$의 양변에 $x_1^{-1}$을 곱하면 $x_2 = x'_2$이다.

**(3).** (i) [[open-set-in-metric-space]]의 (5)에 의해 $\{0_{\mathbb{R}^2}\}$은 닫힌집합이므로 $U$는 열린집합이다. 성분이 다항식 꼴인 $\mathbb{R}^2$ 위의 사상을 규칙 (8)로 $U$에 제한하면 $f$가 연속미분가능하고, 편도함수에서 진술의 $Df(x)h$를 얻는다. $x \in U$이고 $Df(x)h = 0_{\mathbb{R}^2}$이면 $x_1 h_1 - x_2 h_2 = 0$과 $x_2 h_1 + x_1 h_2 = 0$이다. 첫 식에 $x_1$, 둘째 식에 $x_2$를 곱해 더하면 $(x_1^2 + x_2^2)h_1 = 0$이고, 둘째 식에 $x_1$을 곱한 것에서 첫 식에 $x_2$를 곱한 것을 빼면 $(x_1^2 + x_2^2)h_2 = 0$이다. $x \ne 0_{\mathbb{R}^2}$이므로 $x_1^2 + x_2^2 = \lVert x \rVert^2 \ne 0$이고, $h = 0_{\mathbb{R}^2}$이다. 가역 (1)에 의해 $Df(x)$는 가역이다.

(ii) $(x_1^2 - x_2^2)^2 + (2x_1x_2)^2 = (x_1^2 + x_2^2)^2$이므로 $\lVert f(x) \rVert^2 = (\lVert x \rVert^2)^2$이고, 양변의 밑이 $0$ 이상이므로 [[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (iii)에 의해 $\lVert f(x) \rVert = \lVert x \rVert^2$이다. $x \in U$이면 $\lVert x \rVert > 0$이므로 $f(x) \ne 0_{\mathbb{R}^2}$이다.

(iii) $f(-x) = \bigl((-x_1)^2 - (-x_2)^2,\ 2(-x_1)(-x_2)\bigr) = f(x)$이다. $-x = x$이면 $2x = 0_{\mathbb{R}^2}$이어서 $x = 0_{\mathbb{R}^2}$이므로, $x \in U$이면 $-x \ne x$이고 $-x \in U$이다. 열린집합의 상은 (i)과 [[open-mapping-corollary|전미분이 모든 점에서 가역인 사상은 열린 사상]]의 (1)에 의해 열려 있다. $x \in U$이면 (i)과 [[inverse-function-theorem|다변수 역함수 정리]]의 (1)에 의해 $x$를 품고 그 위에서 $f$가 단사인 열린집합 $V$가 있다.

**(4).** (i) 편도함수는 $\partial_1 f_1(x) = 3x_1^2$, $\partial_2 f_1 = 0$, $\partial_1 f_2 = 0$, $\partial_2 f_2 = 1$이다. $x_1 \ne 0$이고 $Df(x)h = 0_{\mathbb{R}^2}$이면 $3x_1^2 \ne 0$이므로 $h_1 = 0$이고 $h_2 = 0$이다. $x_1 = 0$이면 $Df(x)e_1 = 0_{\mathbb{R}^2}$이다. 가역 (1)로 결론을 얻는다.

(ii) 먼저 실수 $a < b$이면 $a^3 < b^3$이다. $0 \le a$이면 [[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (ii)에 의해, $b \le 0$이면 $0 \le -b < -a$에 같은 것을 써서 $-b^3 < -a^3$이므로, $a < 0 < b$이면 $a^3 = -(-a)^3 < 0 < b^3$이므로 그렇다(같은 항목의 (2)의 (iii), (5), (6)의 (i)). 따라서 $a^3 = b^3$이면 $a = b$이다. 또 모든 실수 $t$에 $s^3 = t$인 실수 $s$가 있다. $M = |t| + 1$로 두면 $1 \le M$이므로 $M^3 = M \cdot M^2 \ge M > |t| \ge t$이고 $(-M)^3 = -M^3 \le -M < -|t| \le t$이다([[absolute-value|절댓값]]). $s$에서의 값이 $s^3$인 함수는 [[continuous-function|연속함수]]의 (4)와 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 $[-M, M]$ 위에서 연속이므로, [[intermediate-value-theorem|사잇값 정리]]의 (2)에 의해 $s^3 = t$인 $s \in [-M, M]$이 있다.

이제 $f(x) = f(x')$이면 $x_2 = x'_2$이고 $x_1^3 = x_1'^3$이므로 $x = x'$이다. $u \in \mathbb{R}^2$이면 $s^3 = u_1$인 $s$에 대해 $f(s, u_2) = u$이다. 따라서 $f$는 전단사이다.

(iii) $V = W = \mathbb{R}^2$는 열린집합이고([[open-set-in-metric-space]]의 (1)), (ii)에 의해 $f(V) = W$이고 $f$는 단사이며, (i)에 의해 $f$는 $0_{\mathbb{R}^2}$에서 미분가능하다. $g$가 $f(0_{\mathbb{R}^2}) = 0_{\mathbb{R}^2}$에서 미분가능하다면 [[inverse-function-theorem|다변수 역함수 정리]]의 (5)에 의해 $Df(0_{\mathbb{R}^2})$가 가역이어야 하는데, (i)에 의해 그렇지 않다.

**(5).** (i) (1)에 의해 $\varepsilon_1$이 연속미분가능하고, 규칙 (1), (4)와 [[continuously-differentiable-map|연속미분가능한 사상]]의 (2)에 의해 $f$가 연속미분가능하다. (1)과 편도함수 (5), (6)에 의해 $\partial_1 f_1(x) = \exp(x_1)$, $\partial_2 f_1 = 0$, $\partial_1 f_2(x) = x_2 \exp(x_1)$, $\partial_2 f_2(x) = \exp(x_1)$이므로 진술의 식을 얻는다. $c = \exp(x_1)$은 [[exponential-function|지수함수]]의 (1)에 의해 양수이다. $Df(x)h = 0_{\mathbb{R}^2}$이면 $ch_1 = 0$에서 $h_1 = 0$이고, 그러면 $ch_2 = 0$에서 $h_2 = 0$이다. 가역 (1)에 의해 $Df(x)$는 가역이다.

(ii) $f(x) = f(x')$이면 $\exp(x_1) = \exp(x'_1)$이므로 [[exponential-function|지수함수]]의 (2)에 의해 $x_1 = x'_1$이고, 둘째 성분을 $\exp(x_1)$로 나누면 $x_2 = x'_2$이다. 같은 항목의 (1)에 의해 $f(x)_1 = \exp(x_1) > 0$이므로 $f(\mathbb{R}^2) \subseteq H$이다. $u \in H$이면 같은 (1)에 의해 $\exp(\ln u_1) = u_1$이므로 $f(g(u)) = (u_1,\ u_2 u_1^{-1}u_1) = u$이다. 따라서 $f(\mathbb{R}^2) = H$이고, $g$는 $x$에서의 값이 $f(x)$인 전단사 $\mathbb{R}^2 \to H$의 역함수이다([[inverse-function|역관계와 역함수]]). $u \in H$이고 $\lVert v - u \rVert < u_1$이면 $|v_1 - u_1| < u_1$이므로 $0 < v_1$이다. 곧 $B(u, u_1) \subseteq H$이고 $H$는 열린집합이다.

(iii) $u \in H$이고 $x = g(u)$라 하자. (i)과 [[inverse-function-theorem|다변수 역함수 정리]]의 (1)에 의해 $\mathbb{R}^2$의 열린집합 $V$, $W$가 있어 $x \in V$, $W = f(V)$이고, 그 정리의 역 $g_V : W \to V$는 연속미분가능하며 모든 $y \in W$에서 $Dg_V(y) = Df(g_V(y))^{-1}$이다. $u = f(x) \in W$이고 $W \subseteq f(\mathbb{R}^2) = H$이다. $y \in W$이면 $f(g_V(y)) = y = f(g(y))$이고 $f$는 단사이므로 $g_V(y) = g(y)$이다. [[total-derivative|전미분]]의 (4)의 (ii)에 의해 $g$는 $u$에서 미분가능하고 $Dg(u) = Dg_V(u) = Df(g(u))^{-1}$이다. 또 $Dg$와 $Dg_V$는 $u$를 품는 열린집합 $W$ 위에서 같고 $Dg_V$는 $u$에서 연속이므로, [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (1)의 (c)에서 $\delta$를 $W$ 안의 공의 반지름 이하로 줄이면 $Dg$도 $u$에서 연속이다. $u$는 임의이므로 $g$는 연속미분가능하다.

끝으로 식을 구한다. $\exp(x_1) = u_1$이고 $x_2 \exp(x_1) = u_2$이므로 (i)에 의해 $Df(g(u))h = (u_1 h_1,\ u_2 h_1 + u_1 h_2)$이다. $Sk = \bigl(u_1^{-1}k_1,\ u_1^{-2}(u_1 k_2 - u_2 k_1)\bigr)$로 정한 $S$에 대하여 $Df(g(u))(Sk)$의 첫째 성분은 $k_1$이고 둘째 성분은 $u_2 u_1^{-1}k_1 + u_1^{-1}(u_1 k_2 - u_2 k_1) = k_2$이다. 곧 $Df(g(u)) \circ S$가 항등함수이므로, 왼쪽에 $Df(g(u))^{-1}$을 합성하면 $S = Df(g(u))^{-1}$이다.
:::

## 예시와 반례

:::example[(3)의 사상의 점 (1, 1) 둘레의 국소 역]
(3)의 $f$와 $p = (1, 1)$에서 $f(p) = (0, 2)$이고 $Df(p)h = (2h_1 - 2h_2,\ 2h_1 + 2h_2)$입니다. [[inverse-function-theorem|다변수 역함수 정리]]의 (1)이 주는 국소 역 $g$에 대하여 $Dg(0, 2) = Df(p)^{-1}$입니다. $2h_1 - 2h_2 = k_1$, $2h_1 + 2h_2 = k_2$를 풀면 $h_1 = \tfrac{1}{4}(k_1 + k_2)$, $h_2 = \tfrac{1}{4}(k_2 - k_1)$이므로 $Dg(0, 2)k = \bigl(\tfrac{1}{4}(k_1 + k_2),\ \tfrac{1}{4}(k_2 - k_1)\bigr)$입니다. 점 $-p = (-1, -1)$도 $(0, 2)$로 가므로, 그 둘레의 국소 역은 $p$ 둘레의 것과 다른 사상이고, 같은 계산으로 그 전미분은 위 값의 $-1$배입니다.
:::

## 확인 질문

:::check[(2)의 사상을 $Df$가 가역인 점 전체 $\{x : x_1 \ne 0\}$으로 제한하면 열린집합의 상이 열려 있는가?]
그렇습니다. $\{x : x_1 \ne 0\}$은 열린집합이고(그 점 $x$의 공 $B(x, |x_1|)$의 점은 첫째 성분이 $0$이 아닙니다), 그 위에서 $Df$가 모든 점에서 가역이므로 [[open-mapping-corollary|전미분이 모든 점에서 가역인 사상은 열린 사상]]의 (1)이 쓰입니다. 실제로 이 집합 자체의 상은 $\{u : u_1 \ne 0\}$으로 열린집합이고, (2)의 (ii)의 상이 열려 있지 않은 것은 축 위의 점이 모두 원점 하나로 가기 때문입니다.
:::

:::check[(5)의 $g$의 첫째 성분 $\ln u_1$을 $u_1$로 편미분한 값은 (iii)의 식과 맞는가?]
맞습니다. (iii)과 [[jacobian-matrix|야코비 행렬]]의 (1)에 의해 $\partial_1 g(u) = Dg(u)e_1 = (u_1^{-1},\ -u_2 u_1^{-2})$이고, 그 첫째 성분 $u_1^{-1}$은 [[natural-logarithm|자연로그]]의 (2)의 $\ln'(u_1) = u_1^{-1}$과 같습니다.
:::
