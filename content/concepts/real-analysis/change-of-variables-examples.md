---
title: 변수 바꾸기 정리의 예
title_en: Examples of the Change of Variables Theorem
aliases: [다중적분의 변수 바꾸기의 예, 야코비 행렬식으로 넓이 구하기, examples of change of variables]
kind: proposition
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "변수 바꾸기 정리로 평행사변형 위의 일차함수의 적분, (x₁, x₁x₂) 가 정사각형을 보낸 사다리꼴의 넓이, (exp(x₁), x₂exp(x₁)) 이 단위 정사각형을 보낸 영역 위의 적분을 구하고 두 그래프 사이의 영역으로 구한 값과 맞춰 본다. n = 1 에서 t⁻¹ 로 치환하면 같은 정리가 ln(2⁻¹) = −ln 2 를 준다."
requires: [set, subset, function, function-composition, image-and-preimage, injective-surjective-bijective, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, real-valued-function, continuous-function, continuity-of-sum-and-product, continuously-differentiable, riemann-integral, oriented-integral, linearity-of-the-integral, antiderivative-and-integral-of-power, natural-logarithm, laws-of-logarithm, exponential-function, real-function-space, standard-basis, linear-map, matrix-of-a-linear-map, determinant, invertible-linear-maps, metric-space-examples, metric-subspace-topology, open-set-in-metric-space, continuous-map, continuity-in-metric-spaces, composition-of-continuous-maps, subspace-and-continuity, continuity-agrees-with-analysis, continuity-of-maps-into-rn, euclidean-metric-on-rn, rn-identifications-and-concatenation, total-derivative, derivative-in-one-variable-and-total-derivative, continuously-differentiable-map, continuously-differentiable-rules, inverse-function-theorem-examples, closed-box-in-rn, riemann-integral-on-a-box, integrals-on-a-box-examples, jordan-measurable-set, integral-over-a-jordan-measurable-set, region-between-two-graphs, volume-under-linear-map, volume-under-linear-map-examples, change-of-variables-theorem]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "7.3 Change of Variables in Multiple Integrals, Example 7.3.6, trench_real_analysis.tex:35956–36014; 7.3절 연습문제 14, trench_real_analysis.tex:36319–36328; 연습문제 24, trench_real_analysis.tex:36414–36438"
    checked: original
    note: "Trench 의 Example 7.3.6 은 직선 x + y = 1, 2 와 x − 2y = 0, 3 으로 둘러싸인 평행사변형 위의 ∫(x + 4y) 를 새 변수 u = x + y, v = x − 2y 로 바꿔 직사각형 위의 적분으로 계산한다. (1)은 같은 발상(선형사상으로 평행사변형을 정사각형에서 얻고 일차함수를 적분한다)을 선형사상과 부피의 예의 (1)의 평행사변형에 쓴 것이다. 연습문제 24 는 가역행렬 A 로 정한 평행육면체 T 의 부피와 T 위의 일차함수의 적분을 구하라고 하고, (1)은 그 n = 2 인 한 경우이다. 연습문제 14(b) 는 2 ≤ xy ≤ 4, 2x ≤ y ≤ 5x 인 영역의 넓이를 묻는데, 이 영역은 새 변수 xy 와 y/x 로 직사각형이 된다. (2)의 사다리꼴도 그 역사상 u 에서의 값이 (u₁, u₂u₁⁻¹) 인 사상으로 정사각형이 되는 영역이다."
  - ref: lebl-basic-analysis-2
    loc: "8.5절 Inverse and implicit function theorems, Example 8.5.3 (p.54); 10.7절 Change of variables, Theorem 10.7.2 (p.134)"
    checked: original
    note: "(2)의 사상은 Lebl 의 Example 8.5.3 의 f(x, y) = (x, xy) 와 같다. 거기서는 이 사상이 y축 위에서 국소적으로 가역이 아님을 보이는 데 쓰이고, Lebl 은 'If we avoid the y-axis, f is even one-to-one' 이라고 적는다. (2)는 x₁ > 0 인 반평면으로 제한한 이 사상을 Theorem 10.7.2 의 g 로 쓴다. 역함수 정리의 예의 (2)와 (5)가 이 항목의 (2)와 (3)에 쓰는 사상과 그 성질이다."
  - ref: lebl-basic-analysis
    loc: "5.4 The logarithm and the exponential, Proposition 5.4.1 과 그 증명 (p.207–208)"
    checked: original
    note: "Lebl 1권의 Proposition 5.4.1 의 증명은 (iv) L(xy) = L(x) + L(y) 를 변수 u = yt 로 바꿔 증명하고, 그 뒤 0 = L(x/x) = L(x) + L(1/x) 에서 L(x) = −L(1/x) 를 얻는다. (4)는 같은 등식의 x = 2 인 경우를 변수 s = t⁻¹ 로 바꿔 얻는다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(예의 넓이 3/2 와 상의 영역, n = 1 의 경우의 증명 길, 강의 requires 대조). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$\mathbb{R}^2$의 점은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (3)의 전단사 $\varphi$로 $(a, b) = \varphi(a, b)$처럼 쓰고, $te_1 \in \mathbb{R}^1$은 그 항목의 (2)의 것이다. 닫힌 상자와 부피는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, 조르당 가측, $\operatorname{vol}$, "$S$ 위에서 리만 적분가능"과 $\int_S$는 [[jordan-measurable-set|조르당 가측 집합과 부피]]와 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 것이다. 연속미분가능, 전미분 $Dg(x)$, $[Dg(x)]$, $\det$는 [[continuously-differentiable-map|연속미분가능한 사상]], [[total-derivative|전미분]], [[matrix-of-a-linear-map|선형사상의 행렬]], [[determinant|행렬식]]의 것이다. $\exp$와 $\ln$은 [[exponential-function|지수함수]]와 [[natural-logarithm|자연로그]]의 것이다. $Q$는 $(0, 0)$과 $(1, 1)$이 정하는 $\mathbb{R}^2$의 닫힌 상자이다. 기호 $Q$는 이 항목 안의 이름이다.

1. (평행사변형 위의 일차함수) $x$에서의 값이 $(x_1,\ x_1 + 2x_2)$인 선형사상을 $A : \mathbb{R}^2 \to \mathbb{R}^2$라 하자. [[volume-under-linear-map-examples|선형사상과 부피의 예]]의 (1)에 의해
   $$
   \begin{aligned}
   A(Q) = \{&(s, t) : 0 \le s \le 1, \\
   &s \le t \le s + 2\}
   \end{aligned}
   $$
   이다. $A(Q)$ 위의 모든 연속함수 $f$에서 $\int_{A(Q)} f = \int_Q 2f(Ax)\,dx$이다. 특히 $y$에서의 값이 $y_2$인 함수 $A(Q) \to \mathbb{R}$의 적분은 $3$이다.
2. (한 축 위에서 가역이 아닌 사상을 반평면으로 제한) $H = \{u \in \mathbb{R}^2 : 0 < u_1\}$이라 하고, [[inverse-function-theorem-examples|다변수 역함수 정리의 예]]의 (2)의 사상, 곧 $x$에서의 값이 $(x_1, x_1x_2)$인 사상을 $H$로 제한한 것을 $g : H \to \mathbb{R}^2$라 하자. $S$를 $(1, 0)$과 $(2, 1)$이 정하는 닫힌 상자라 하자.
   - (i) $H$는 열린집합이고, $g$는 연속미분가능하고 단사이며, 모든 $x \in H$에서 $\det [Dg(x)] = x_1$이고 $Dg(x)$는 가역이다. $S \subseteq H$이다.
   - (ii) $g(S) = \{(s, t) : 1 \le s \le 2,\ 0 \le t \le s\}$이다.
   - (iii) $\operatorname{vol}(g(S)) = \int_S x_1\,dx = 3/2$이다.
3. (지수함수로 만든 전단사) [[inverse-function-theorem-examples|다변수 역함수 정리의 예]]의 (5)의 사상, 곧 $x$에서의 값이 $(\exp(x_1),\ x_2\exp(x_1))$인 사상을 $g : \mathbb{R}^2 \to \mathbb{R}^2$라 하자.
   - (i) 모든 $x$에서 $\det [Dg(x)] = \exp(x_1)^2$이다.
   - (ii) $1 < \exp(1)$이고 $g(Q) = \{(s, t) : 1 \le s \le \exp(1),\ 0 \le t \le s\}$이다.
   - (iii) $y$에서의 값이 $(y_1^2)^{-1}$인 함수 $F : g(Q) \to \mathbb{R}$는 연속이고 $\int_{g(Q)} F = 1$이다.
4. ($n = 1$에서 역수로 치환) $I$를 열린구간 $(1/2, 3)$, $u : I \to \mathbb{R}$를 $u(t) = t^{-1}$로 정한 함수라 하고, $a = 1$, $b = 2$로 [[change-of-variables-theorem|변수 바꾸기 정리]]의 (3)의 $G$와 $R$를 정하자. 그 (3)의 가정이 맞고, $G(R) = \{se_1 : 1/2 \le s \le 1\}$이며, $x \in G(R)$에서의 값이 $x_1^{-1}$인 $f$에 그 (3)의 (ii)를 쓰면
   $$
   \int_{1/2}^{1} s^{-1}\,ds = \int_1^2 t^{-1}\,dt
   $$
   이다. 따라서 $\ln(2^{-1}) = -\ln 2$이다.
:::

:::english
Points of $\mathbb{R}^2$ are written $(a, b) = \varphi(a, b)$, and $Q$ is the closed box determined by $(0, 0)$ and $(1, 1)$.

1. (A linear function on a parallelogram) Let $A(x) = (x_1,\ x_1 + 2x_2)$. Then $A(Q) = \{(s, t) : 0 \le s \le 1,\ s \le t \le s + 2\}$, $\int_{A(Q)} f = \int_Q 2f(Ax)\,dx$ for every continuous $f$ on $A(Q)$, and the integral over $A(Q)$ of the function with value $y_2$ at $y$ is $3$.
2. (A map not invertible on an axis, restricted to a half-plane) Let $H = \{u : 0 < u_1\}$, let $g : H \to \mathbb{R}^2$ be the restriction of the map with value $(x_1, x_1x_2)$ at $x$, and let $S$ be the closed box determined by $(1, 0)$ and $(2, 1)$. (i) $H$ is open, $g$ is continuously differentiable and injective, $\det [Dg(x)] = x_1$ and $Dg(x)$ is invertible on $H$, and $S \subseteq H$. (ii) $g(S) = \{(s, t) : 1 \le s \le 2,\ 0 \le t \le s\}$. (iii) $\operatorname{vol}(g(S)) = \int_S x_1\,dx = 3/2$.
3. (A bijection built from the exponential function) Let $g(x) = (\exp(x_1),\ x_2\exp(x_1))$. (i) $\det [Dg(x)] = \exp(x_1)^2$. (ii) $1 < \exp(1)$ and $g(Q) = \{(s, t) : 1 \le s \le \exp(1),\ 0 \le t \le s\}$. (iii) $F(y) = (y_1^2)^{-1}$ is continuous on $g(Q)$ and $\int_{g(Q)} F = 1$.
4. (Substituting the reciprocal in dimension one) With $I = (1/2, 3)$, $u(t) = t^{-1}$, $a = 1$, $b = 2$ in part (3) of the change of variables theorem, the hypotheses hold, $G(R) = \{se_1 : 1/2 \le s \le 1\}$, and for $f(x) = x_1^{-1}$ part (3)(ii) gives $\int_{1/2}^{1} s^{-1}\,ds = \int_1^2 t^{-1}\,dt$. Hence $\ln(2^{-1}) = -\ln 2$.
:::

## 직관

변수 바꾸기 정리를 쓰는 길은 두 가지입니다. 적분하기 어려운 영역 $T$가 쉬운 영역 $S$의 상 $g(S)$이면 $\int_T f$를 $S$ 위의 적분으로 옮깁니다. (1), (2), (3)이 그렇게 하고, 옮긴 값을 [[region-between-two-graphs|두 그래프 사이의 영역]]으로 직접 구한 값과 맞춰 봅니다. (3)에서는 $T$ 위의 피적분함수가 야코비 행렬식을 정확히 지우도록 골라져 있어서 옮긴 적분이 정사각형의 넓이 $1$이 됩니다. 거꾸로 (4)는 $n = 1$에서 두 1변수 적분이 같다는 것을 정리에서 읽어 내는 쪽입니다. 역수 $t^{-1}$은 감소하므로 $[1, 2]$를 $[1/2, 1]$로 뒤집어 보내고, 정리의 절댓값 $|u'(t)|$가 그 뒤집힘을 맡습니다.

## 증명

:::idea
(1)–(3)은 [[change-of-variables-theorem|변수 바꾸기 정리]]의 가정을 하나씩 확인하고, 상 $g(S)$를 두 부등식으로 구한 뒤, 상자 위의 적분을 [[integrals-on-a-box-examples|상자 위의 적분의 예]]의 (2)나 상수함수의 적분으로 계산합니다. 맞춰 보는 값은 [[region-between-two-graphs|두 그래프 사이의 영역]]의 (5)로 구합니다. (4)는 그 정리의 (3)에 넣고 [[natural-logarithm|자연로그]]의 (5)로 계산합니다.
:::

:::proof
"정리 ($n$)"은 [[change-of-variables-theorem]], "적분 ($n$)"은 [[integral-over-a-jordan-measurable-set]], "상자 적분 ($n$)"은 [[integrals-on-a-box-examples]], "영역 ($n$)"은 [[region-between-two-graphs]], "역함수 예 ($n$)"은 [[inverse-function-theorem-examples]], "규칙 ($n$)"은 [[continuously-differentiable-rules]], "부피 ($n$)"은 [[volume-under-linear-map]], "거듭제곱 적분 ($n$)"은 [[antiderivative-and-integral-of-power]]의 번호이다. 네 경우 모두 $\mathbb{R}^2$와 $\mathbb{R}^1$은 [[open-set-in-metric-space]]의 (1)에 의해 열린집합이고, 닫힌 상자는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (3)과 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (4)에 의해 콤팩트이고 조르당 가측이다. 비퇴화 닫힌 상자 위에서는 적분 (2)에 의해 조르당 가측 집합 위의 적분과 상자 위의 적분이 같다. 실수 $x$의 $2$제곱 $x^2$은 $xx$이다.

**1의 증명.** 규칙 (1)에 의해 $A$는 연속미분가능하고 모든 $x$에서 $DA(x) = A$이다. 선형사상과 부피의 예의 (1)에 의해 $\det [A] = 2 \ne 0$이고, 부피 (3)의 (iii)에 의해 가역이 아닌 선형사상의 행렬식은 $0$이므로 $A$는 가역이다. 가역인 선형사상은 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 정의에 의해 역사상을 가지므로 단사이다. 정리 (1)을 $U = \mathbb{R}^2$, $g = A$, $S = Q$에 쓰면 $|\det [A]| = 2$([[absolute-value]]의 (1))이므로 $\int_{A(Q)} f = \int_Q 2f(Ax)\,dx$이다.

$f(y) = y_2$이면 $f$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (1)에 의해 연속이고(항등사상의 둘째 성분), $2f(Ax) = 2x_1 + 4x_2$이다. $\operatorname{vol}(Q) = 1$이고 $Q$의 가운데 점은 $(1/2, 1/2)$이므로, 상자 적분 (2)에 의해
$$
\begin{aligned}
\int_Q 2f(Ax)\,dx &= 1 \cdot \Bigl(2 \cdot \tfrac{1}{2} + 4 \cdot \tfrac{1}{2}\Bigr) \\
&= 3
\end{aligned}
$$
이다.

맞춰 보기: 영역 (5)를 $a = 0$, $b = 1$, $g_0(s) = s$, $h_0(s) = s + 2$($[0, 1]$ 위의 연속함수, [[continuous-function]]의 (4)와 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]])와 $F = f$에 쓰면, $f(s, t) = t$이므로 $s \in [0, 1]$에서 거듭제곱 적분 (3)에 의해
$$
\begin{aligned}
G_0(s) &= \int_s^{s+2} t\,dt \\
&= \bigl((s + 2)^2 - s^2\bigr) \cdot 2^{-1} \\
&= 2s + 2
\end{aligned}
$$
이고, 거듭제곱 적분 (3)과 [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 $\int_0^1 (2s + 2)\,ds = 2 \cdot 2^{-1} + 2 = 3$이다.

**2의 증명.** (i) 역함수 예 (5)의 (ii)에 의해 $H$는 열린집합이다. 역함수 예 (2)의 (i)에 의해 $x$에서의 값이 $(x_1, x_1x_2)$인 사상은 $\mathbb{R}^2$에서 연속미분가능하고 $Dg(x)h = (h_1,\ x_2h_1 + x_1h_2)$이며, 규칙 (8)에 의해 $H$로의 제한 $g$도 연속미분가능하고 전미분이 같다. 역함수 예 (2)의 (iv)에 의해 $\{x : x_1 \ne 0\}$으로의 제한은 단사이고 $H$는 그 부분집합이므로 $g$는 단사이다. $Dg(x)e_1 = (1, x_2)$, $Dg(x)e_2 = (0, x_1)$이므로 [[matrix-of-a-linear-map|선형사상의 행렬]]에 의해 $[Dg(x)]$의 첫째 열은 $(1, x_2)$, 둘째 열은 $(0, x_1)$이고, [[determinant|행렬식]]의 (4)에 의해 $\det [Dg(x)] = 1 \cdot x_1 - x_2 \cdot 0 = x_1$이다. $x \in H$이면 $x_1 \ne 0$이므로 역함수 예 (2)의 (i)에 의해 $Dg(x)$는 가역이다. $S$의 점은 $1 \le x_1$이므로 $S \subseteq H$이다.

(ii) $x \in S$이면 $1 \le x_1 \le 2$이고 $0 \le x_2 \le 1$이므로, $0 < x_1$을 곱해 $0 \le x_1x_2 \le x_1$이다([[order-properties-of-reals]]). 그래서 $g(x) = (x_1, x_1x_2)$는 오른쪽 집합에 든다. 거꾸로 $1 \le s \le 2$이고 $0 \le t \le s$이면 $s > 0$이므로 $x = (s,\ ts^{-1})$로 두면 $0 \le ts^{-1} \le ss^{-1} = 1$이어서 $x \in S$이고, $g(x) = (s,\ s \cdot ts^{-1}) = (s, t)$이다.

(iii) 정리 (2)를 $U = H$, $g$, $S$에 쓰면 $\operatorname{vol}(g(S)) = \int_S |x_1|\,dx$이다. $S$의 점에서 $0 < x_1$이므로 [[absolute-value]]의 (1)에 의해 $|x_1| = x_1$이다. $\operatorname{vol}(S) = 1 \cdot 1 = 1$이고 $S$의 가운데 점의 첫째 좌표는 $3/2$이므로 상자 적분 (2)에 의해 $\int_S x_1\,dx = 1 \cdot 3/2 = 3/2$이다.

맞춰 보기: 영역 (5)를 $a = 1$, $b = 2$, $g_0 = 0$, $h_0(s) = s$에 쓰면 $\operatorname{vol}(g(S)) = \int_1^2 s\,ds = (2^2 - 1^2) \cdot 2^{-1} = 3/2$이다(거듭제곱 적분 (3)).

**3의 증명.** 역함수 예 (5)의 (i), (ii)에 의해 $g$는 연속미분가능하고 단사이며, 모든 $x$에서 $Dg(x)$는 가역이고 $Dg(x)h = \bigl(\exp(x_1)h_1,\ \exp(x_1)(x_2h_1 + h_2)\bigr)$이다.

(i) $Dg(x)e_1 = \bigl(\exp(x_1),\ x_2\exp(x_1)\bigr)$, $Dg(x)e_2 = \bigl(0,\ \exp(x_1)\bigr)$이므로 [[determinant|행렬식]]의 (4)에 의해 $\det [Dg(x)] = \exp(x_1)\exp(x_1) - x_2\exp(x_1) \cdot 0 = \exp(x_1)^2$이다.

(ii) [[exponential-function|지수함수]]의 (1)에 의해 $\exp(0) = 1$이고, 그 (2)에 의해 $\exp$는 순증가이므로 $1 = \exp(0) < \exp(1)$이다. $x \in Q$이면 $0 \le x_1 \le 1$이므로 그 (2)에 의해 $1 \le \exp(x_1) \le \exp(1)$이고, $0 \le x_2 \le 1$에 $0 < \exp(x_1)$을 곱해 $0 \le x_2\exp(x_1) \le \exp(x_1)$이다. 그래서 $g(x)$는 오른쪽 집합에 든다. 거꾸로 $1 \le s \le \exp(1)$이고 $0 \le t \le s$이면 $x = (\ln s,\ ts^{-1})$로 두자. [[natural-logarithm|자연로그]]의 (3)과 (1), 지수함수의 (1)에 의해 $0 = \ln 1 \le \ln s \le \ln(\exp(1)) = 1$이고, $0 \le ts^{-1} \le 1$이므로 $x \in Q$이며, 지수함수의 (1)에 의해 $g(x) = (s,\ ts^{-1}s) = (s, t)$이다.

(iii) $g(Q)$의 점 $y$에서 $1 \le y_1$이므로 $y_1 \ne 0$이다. [[natural-logarithm|자연로그]]의 정의 앞의 함수 $r(t) = t^{-1}$은 $\mathbb{R}_{>0}$ 위의 연속함수이고, $y$에서의 값이 $y_1$인 함수 $g(Q) \to \mathbb{R}$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (1)과 (5)에 의해 연속이며 그 값은 $\mathbb{R}_{>0}$에 든다. [[subspace-and-continuity]]의 (3)의 (i)과 [[continuity-agrees-with-analysis]]의 (3), [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $y$에서의 값이 $y_1^{-1}$인 함수는 연속이고, $(y_1^2)^{-1} = y_1^{-1}y_1^{-1}$이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)에 의해 $F$는 연속이다. 정리 (1)을 $U = \mathbb{R}^2$, $g$, $S = Q$에 쓰면, (i)과 $0 \le \exp(x_1)^2$([[absolute-value]]의 (1))에 의해 $Q$의 모든 점에서 $F(g(x))\,|\det [Dg(x)]| = (\exp(x_1)^2)^{-1}\exp(x_1)^2 = 1$이므로, 적분 (4)에 의해 $\int_{g(Q)} F = \int_Q 1 = \operatorname{vol}(Q) = 1$이다.

맞춰 보기: 영역 (5)를 $a = 1$, $b = \exp(1)$, $g_0 = 0$, $h_0(s) = s$에 쓰면, $s \in [1, \exp(1)]$에서 $F(s, t) = (s^2)^{-1}$은 $t$에 따르지 않으므로 [[oriented-integral|방향 있는 적분]]의 (4)에 의해 $G_0(s) = \int_0^s (s^2)^{-1}\,dt = (s^2)^{-1}s = s^{-1}$이다. 자연로그의 (5)와 (1), 지수함수의 (1)에 의해 $\int_1^{\exp(1)} s^{-1}\,ds = \ln(\exp(1)) - \ln 1 = 1$이다.

**4의 증명.** [[derivative-in-one-variable-and-total-derivative|1변수 미분과 전미분의 일치]]의 (1)의 (iii)에 의해 $I$는 구간이고 $\mathbb{R}$의 열린집합이다. $I$의 원소는 $1/2$보다 크므로 $0$이 아니다. [[continuously-differentiable|연속미분가능한 함수]]의 (4)에 의해 항등함수 $i_I$는 연속미분가능하고 $i_I' = 1$이며, 그 (6)에 의해 $u = 1/i_I$는 연속미분가능하고 $u'(t) = -(t^2)^{-1} \ne 0$이다. $[1, 2] \subseteq I$이다. 그래서 정리 (3)의 가정이 맞는다. $u(1) = 1$, $u(2) = 2^{-1}$이므로 정리 (3)의 (ii)의 $c$, $d$는 $1/2$, $1$이고 $G(R) = \{se_1 : 1/2 \le s \le 1\}$이다. $f(x) = x_1^{-1}$은 (3)의 (iii)과 같은 방법으로 $G(R)$ 위에서 연속이고, $\tilde{f}(s) = s^{-1}$이다. $t \in [1, 2]$에서 $\tilde{f}(u(t))\,|u'(t)| = t\,(t^2)^{-1} = t^{-1}$이므로([[absolute-value]]의 (1)과 (3)) 정리 (3)의 (ii)가 위의 등식이다. 자연로그의 (5)에 의해 왼쪽은 $\ln 1 - \ln(2^{-1}) = -\ln(2^{-1})$이고 오른쪽은 $\ln 2 - \ln 1 = \ln 2$이므로 $\ln(2^{-1}) = -\ln 2$이다. 이것은 [[laws-of-logarithm|로그의 성질]]의 (2)의 $x = 2$인 경우와 같다.
:::

## 예시와 반례

:::example[(3)의 사상에서 함수 1 의 적분]
(3)의 $g$와 $Q$에서 값이 $1$인 상수함수를 넣으면 변수 바꾸기 정리의 (2)에 의해 $\operatorname{vol}(g(Q)) = \int_Q \exp(x_1)^2\,dx$입니다. 한편 [[region-between-two-graphs|두 그래프 사이의 영역]]의 (5)로는 $\operatorname{vol}(g(Q)) = \int_1^{\exp(1)} s\,ds = \bigl(\exp(1)^2 - 1\bigr) \cdot 2^{-1}$입니다. 그래서 정리는 $\int_Q \exp(x_1)^2\,dx = \bigl(\exp(1)^2 - 1\bigr) \cdot 2^{-1}$도 줍니다. (3)의 (iii)은 피적분함수 $(y_1^2)^{-1}$이 이 $\exp(x_1)^2$을 지우게 고른 것이어서 계산이 더 짧습니다.
:::

## 확인 질문

:::check[(4) 의 u 를 [1, 2] 에서 [1/2, 1] 로 보내는 증가함수로 바꾸면 무엇이 달라지는가?]
$u(t) = t/2$처럼 증가하는 $u$를 쓰면 $u' > 0$이어서 $|u'(t)| = u'(t)$이고, [[change-of-variables-theorem|변수 바꾸기 정리]]의 (3)의 (ii)의 등식과 [[change-of-variables|치환적분]]의 등식이 글자 그대로 같습니다. 예를 들어 $u(t) = t/2$, $\tilde{f}(s) = s^{-1}$이면 둘 다 $\int_{1/2}^1 s^{-1}\,ds = \int_1^2 (t/2)^{-1} \cdot 2^{-1}\,dt = \int_1^2 t^{-1}\,dt$입니다. (4)의 $u(t) = t^{-1}$은 감소하므로 치환적분 쪽은 $\int_1^2 t\,(-(t^2)^{-1})\,dt = \int_1^{1/2} s^{-1}\,ds$로, 양변이 (4)의 등식의 $-1$배입니다.
:::
