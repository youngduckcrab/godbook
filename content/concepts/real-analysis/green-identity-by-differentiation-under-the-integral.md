---
title: 적분 기호 아래의 미분으로 보이는 그린 정리의 한 성분
title_en: One Component of Green's Theorem by Differentiation under the Integral
aliases: [세로 단순 영역의 Q dy 등식, 가로 단순 영역의 P dx 등식]
kind: proposition
field: real-analysis
msc: ["26B20"]
level: undergrad
summary: "평면의 열린집합 U 위의 연속미분가능한 함수 P, Q 와 U 에 들어 있는 단순 영역 K 에 대하여, K 가 세로 단순 영역이면 그 경계 곡선열을 따른 Q dy 의 적분은 ∂₁Q 의 K 위의 적분과 같고, 가로 단순 영역이면 P dx 의 적분은 −∂₂P 의 K 위의 적분과 같다. 세로 선분 위의 Q dy 의 적분을 [0, 1] 위의 적분으로 옮겨 적분 기호 아래에서 미분하고, 조각마다 미적분의 기본정리를 쓴 뒤 망원 합으로 더한다."
requires: [real-number-arithmetic, real-function-space, finite-sum-of-reals, linearity-and-order-of-finite-sums, telescoping-sum, standard-inner-product, open-set-in-metric-space, continuous-map, product-topology, maps-into-a-product, subspace-and-continuity, composition-of-continuous-maps, continuity-agrees-with-analysis, rn-identifications-and-concatenation, partition-of-an-interval, derivative, derivative-rules, continuously-differentiable, continuous-function-on-a-rectangle, curves-and-mean-value-inequality, total-derivative, partial-derivative, jacobian-matrix, continuously-differentiable-map, chain-rule-along-a-curve, riemann-integral, continuous-implies-integrable, linearity-of-the-integral, additivity-of-the-integral, change-of-variables, fundamental-theorem-of-calculus-first-form, leibniz-integral-rule, integral-over-a-jordan-measurable-set, vector-field-and-line-integral, simple-regions-in-the-plane]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.6절 Green's theorem, Theorem 10.6.4 (p.129), type III 영역에 대한 Theorem 10.6.4 의 증명 (pp.129–130), Example 10.6.6 (p.132); 10.6.1소절 Exercises, Exercise 10.6.1–10.6.7, 특히 Exercise 10.6.5 (p.133); 9.1절 Differentiation under the integral, Theorem 9.1.1 (p.65); 9.1.1소절 Exercises, Exercise 9.1.3 (p.68)"
    checked: original
    note: "출처는 그린 정리를 type III 영역(type I 이면서 type II 인 영역)에서만 증명하고, Q dy 의 등식은 영역을 type II 로 쓴 기술(c < y < d, h(y) < x < k(y))에서 반복 적분과 Q dy 가 가로 변에서 0 이라는 것으로 얻는다. 이 항목의 (1)은 같은 등식을 type I 에 해당하는 세로 단순 영역의 기술만으로 얻고, (2)는 역할을 바꾼 것이다. 증명에 쓰는 적분 기호 아래의 미분은 출처 9.1절 Theorem 9.1.1(Leibniz integral rule)의 내용이고, 출처는 이것을 Example 10.6.6 (p.132)에서 그린 정리와 함께 조화함수의 평균값 성질을 보이는 데에 쓴다. 이 항목의 증명이 하는 계산(세로 선분 위의 Q dy 의 적분을 [0, 1] 위의 적분으로 옮기고 x 에 대해 미분하는 것)은 출처 10.6절의 본문과 연습문제 10.6.1–10.6.7 에 나오지 않는다. 출처 Exercise 9.1.3 의 Hint 는 f(x) = ∫_0^x f′(s) ds 를 0 에서 1 까지의 적분으로 다시 쓰게 하는데, 끝점이 움직이는 적분을 [0, 1] 위의 적분으로 옮겨 적분 기호 아래에서 다루는 것은 (3)의 G 와 같은 발상이다. 예시 '삼각형 위의 $xy\\,dy$'의 삼각형은 출처 Exercise 10.6.5 가 넓이를 묻는 삼각형에서 꼭짓점이 (0, 0), (1, 0), (1, 1) 인 경우이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 예의 값(꺾인 그래프의 7/3, 가로 영역의 1/3, 2/3)과 출처 위치(Trench Example 7.2.6)를 표본 확인했고, 이름 '그린 등식'을 쓰지 않게 한 고침을 word-diff 로 읽었다."
added: 2026-12-03
---

:::statement
세로 단순 영역, 가로 단순 영역, 그 자료와 경계 곡선열, 조각마다 연속미분가능한 실함수는 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 것이고, $\int_\Gamma P\,dx$, $\int_\Gamma Q\,dy$와 $P(x, y)$의 표기는 [[vector-field-and-line-integral|벡터장의 선적분]]의 (3)의 것이다. 편도함수 $\partial_1 Q$, $\partial_2 P$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 실숫값 함수의 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이다. $K \subseteq U$일 때 $\int_K \partial_1 Q$는 $\partial_1 Q$를 $K$로 제한한 함수의 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]이고, $\int_K \partial_2 P$도 같다.

$U$를 $\mathbb{R}^2$의 열린집합, $P, Q : U \to \mathbb{R}$를 연속미분가능한 함수라 하자.

1. (세로 단순 영역과 $Q\,dy$) $K \subseteq U$가 세로 단순 영역이고 $\Gamma$가 그 자료의 경계 곡선열이면, $\partial_1 Q$를 $K$로 제한한 함수는 $K$ 위에서 리만 적분가능하고
   $$
   \int_\Gamma Q\,dy = \int_K \partial_1 Q
   $$
   이다.
2. (가로 단순 영역과 $P\,dx$) $K \subseteq U$가 가로 단순 영역이고 $\Gamma$가 그 자료의 경계 곡선열이면, $\partial_2 P$를 $K$로 제한한 함수는 $K$ 위에서 리만 적분가능하고
   $$
   \int_\Gamma P\,dx = -\int_K \partial_2 P
   $$
   이다.
3. (세로 선분 위의 적분의 도함수) (1)의 자료가 $(a, b, T, f, g)$이고 $T$의 점이 $a_0, \dots, a_m$이며, $x \in [a, b]$에서
   $$
   \begin{aligned}
   G(x) &= \int_0^1 Q\bigl(x, f(x) \\
   &\qquad + s(g(x) - f(x))\bigr) \\
   &\qquad \cdot (g(x) - f(x))\,ds
   \end{aligned}
   $$
   라 하자(이것은 세로 선분 곡선 $\sigma_{(x, f(x)), (x, g(x))}$을 따른 $Q\,dy$의 적분이다). 그러면 $1 \le i \le m$에서 $G$를 $[a_{i-1}, a_i]$로 제한한 함수는 연속미분가능하고, $a_{i-1} \le x \le a_i$인 모든 $x$에서 그 도함수의 값은
   $$
   \begin{aligned}
   &G_0(x) + Q(x, g(x))\,g_i'(x) \\
   &\quad - Q(x, f(x))\,f_i'(x)
   \end{aligned}
   $$
   이다. 여기서 $G_0(x)$는 $f(x) < g(x)$이면 $\int_{f(x)}^{g(x)} \partial_1 Q(x, y)\,dy$, $f(x) = g(x)$이면 $0$이다. $G$, $G_0$은 이 번호 안의 이름이다.
:::

:::english
Let $U \subseteq \mathbb{R}^2$ be open and $P, Q : U \to \mathbb{R}$ continuously differentiable.

1. If $K \subseteq U$ is a vertically simple region with boundary chain $\Gamma$, then $\int_\Gamma Q\,dy = \int_K \partial_1 Q$.
2. If $K \subseteq U$ is a horizontally simple region with boundary chain $\Gamma$, then $\int_\Gamma P\,dx = -\int_K \partial_2 P$.
3. With data $(a, b, T, f, g)$ for (1), the function $G(x) = \int_0^1 Q(x, f(x) + s(g(x) - f(x)))(g(x) - f(x))\,ds$, which is the integral of $Q\,dy$ along the vertical segment over $x$, is continuously differentiable on each piece $[a_{i-1}, a_i]$ with derivative $\int_{f(x)}^{g(x)} \partial_1 Q(x, y)\,dy + Q(x, g(x))g_i'(x) - Q(x, f(x))f_i'(x)$ (the integral read as $0$ when $f(x) = g(x)$).
:::

## 직관

세로 단순 영역의 세로 단면 $\lambda_x$(아래 끝 $(x, f(x))$에서 위 끝 $(x, g(x))$로 가는 선분)를 왼쪽 변 $x = a$에서 오른쪽 변 $x = b$까지 밀고 간다고 생각해 봅시다. 단면 위의 $Q\,dy$의 적분 $G(x)$는 처음에 왼쪽 변의 적분이고 끝에는 오른쪽 변의 적분입니다. 그 사이에 $G$가 얼마나 변하는지가 (3)의 도함수입니다. 단면이 오른쪽으로 조금 움직이면 (가) 단면 위의 각 점에서 $Q$가 $\partial_1 Q$만큼 변하고, (나) 단면의 두 끝이 그래프를 따라 기울기 $g_i'$, $f_i'$만큼 위아래로 움직여 그 끝에서의 $Q$의 값만큼 적분이 늘거나 줍니다. (가)를 모두 더한 것이 $\int_K \partial_1 Q$이고, (나)를 모두 더한 것은 경계 곡선열의 두 그래프 위의 $Q\,dy$의 적분의 부호를 바꾼 것입니다(경계 곡선열은 위 그래프를 오른쪽에서 왼쪽으로 지나기 때문입니다). 그래서 오른쪽 변 − 왼쪽 변 = $\int_K \partial_1 Q$ − (두 그래프 위의 몫)이고, 이것을 정리한 것이 (1)입니다.

단면의 끝이 움직이는 적분을 직접 미분하려면 끝점이 변하는 적분의 미분 법칙이 필요한데, 이 항목은 그 대신 $s \in [0, 1]$로 단면을 매개화해 적분 구간을 $[0, 1]$로 고정하고, 끝점이 고정된 적분 기호 아래의 미분([[leibniz-integral-rule|적분 기호 아래의 미분]])을 씁니다.

$f$, $g$는 분할점에서 꺾일 수 있으므로 미분은 조각마다만 합니다. 그래도 $G(x)$는 조각과 관계없이 $x$만으로 정해지므로, 조각마다 얻은 $G(a_i) - G(a_{i-1})$을 더하면 망원 합으로 $G(b) - G(a)$가 됩니다.

## 증명

:::idea
조각 $[\alpha, \beta]$ 위에서 $A(s, x) = Q(x, f(x) + s(g(x) - f(x)))(g(x) - f(x))$에 적분 기호 아래의 미분을 쓰고, 나온 피적분함수를 "단면 위의 $\partial_1 Q$"와 "$s$에 대한 곱의 도함수"로 나눕니다. 앞의 것은 일차 치환으로 단면 위의 적분이 되고, 뒤의 것은 미적분의 기본정리로 두 끝값만 남깁니다.
:::

:::proof
"단순 ($n$)"은 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 번호이다.

**준비.** [[continuously-differentiable-map|연속미분가능한 사상]]의 (1), (3)에 의해 $P$, $Q$와 그 편도함수 넷은 $U$에서 연속이고, 연속미분가능의 정의와 [[total-derivative|전미분]]의 (5)의 (ii), [[jacobian-matrix|야코비 행렬]]의 (4)에 의해 $Q$는 $U$의 모든 점 $p$에서 미분가능하고 그 벡터는 $(\partial_1 Q(p), \partial_2 Q(p))$이다. $P$도 같다. $\partial_1 Q$를 $K$로 제한한 함수는 연속이므로([[subspace-and-continuity|부분공간 위상과 연속]]의 (2)) 단순 (3)에 의해 $K$ 위에서 리만 적분가능하다. $\partial_2 P$도 같다.

**3의 증명.** $h = g - f$로 두고, $1 \le i \le m$을 하나 정해 $\alpha = a_{i-1}$, $\beta = a_i$($\alpha < \beta$), $J = [\alpha, \beta]$라 하자. $J$ 위에서 $f$, $g$는 연속미분가능한 $f_i$, $g_i$와 같고 $h$는 $h_i = g_i - f_i$와 같으며, [[continuously-differentiable|연속미분가능한 함수]]의 (3)에 의해 $h_i$는 연속미분가능하고 $h_i' = g_i' - f_i'$이다.

(가) 곡선. $s \in [0, 1]$과 $x \in J$에 대하여 $c_s(x) = (x, f(x) + s\,h(x))$로 둔다. $0 \le s\,h(x) \le h(x)$이므로 $c_s(x) \in K \subseteq U$이다(단순 (4)의 증명과 같다). $s$를 고정하면 $c_s : J \to \mathbb{R}^2$의 두 성분 $x$와 $f_i + s\,h_i$는 연속미분가능하므로([[continuously-differentiable|연속미분가능한 함수]]의 (3), (4)) $c_s$는 연속미분가능한 곡선이고 $c_s'(x) = (1, f_i'(x) + s\,h_i'(x))$이다([[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 곡선의 미분의 정의). $x$를 고정하면 $s$에서의 값이 $c_s(x) = (x, f(x)) + s(0, h(x))$인 곡선 $[0, 1] \to \mathbb{R}^2$는 같은 항목의 (4)에 의해 연속미분가능하고 도함수는 $(0, h(x))$이다.

(나) 연속. $[0, 1] \times J$에 곱위상을 준다. $(s, x)$에서의 값이 $x$인 함수와 $f(x) + s\,h(x)$인 함수는 [[continuous-function-on-a-rectangle|직사각형 위의 연속함수]]의 (2)의 (i), (ii)에 의해 연속이므로, [[maps-into-a-product|사영과 곱으로 가는 함수]]의 (2)에 의해 $(s, x)$를 순서쌍 $(x, f(x) + s\,h(x))$로 보내는 함수 $[0, 1] \times J \to \mathbb{R} \times \mathbb{R}$는 연속이다(같은 항목의 (1)에 의해 $\mathbb{R} \times \mathbb{R}$의 보통 위상은 곱위상이다). [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (3)의 $\varphi$는 위상동형사상이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $(s, x)$를 $c_s(x)$로 보내는 함수는 연속이고, 값이 $U$에 있으므로 [[subspace-and-continuity|부분공간 위상과 연속]]의 (3)에 의해 $U$로 가는 함수로도 연속이다. 따라서 $(s, x)$에서의 값이 $Q(c_s(x))$, $\partial_1 Q(c_s(x))$, $\partial_2 Q(c_s(x))$인 함수는 연속이고, 직사각형 위의 연속함수의 (2)에 의해
$$
\begin{aligned}
A(s, x) &= Q(c_s(x))\,h_i(x), \\
E_1(s, x) &= \partial_1 Q(c_s(x))\,h_i(x), \\
E_2(s, x) &= \partial_2 Q(c_s(x)) \\
&\qquad \cdot (f_i'(x) + s\,h_i'(x)) \\
&\qquad \cdot h_i(x) \\
&\quad + Q(c_s(x))\,h_i'(x)
\end{aligned}
$$
과 $E = E_1 + E_2$는 $[0, 1] \times J$ 위의 연속함수이다.

(다) $x$에 대한 미분. $s$를 고정하자. [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)를 곡선 $c_s$에 쓰면(끝점 $\alpha$, $\beta$도 된다) $x$에서의 값이 $Q(c_s(x))$인 함수는 $J$의 모든 점에서 미분가능하고 그 미분계수는
$$
\begin{aligned}
&\langle (\partial_1 Q(c_s(x)), \partial_2 Q(c_s(x))), \\
&\qquad (1, f_i'(x) + s\,h_i'(x)) \rangle
\end{aligned}
$$
곧 $\partial_1 Q(c_s(x)) + \partial_2 Q(c_s(x))(f_i'(x) + s\,h_i'(x))$이다([[standard-inner-product|표준내적]]). [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (4)에 의해 $x$에서의 값이 $A(s, x)$인 함수는 $J$의 모든 점에서 미분가능하고 그 미분계수는 $E(s, x)$이다.

(라) 적분 기호 아래의 미분. (나), (다)에 의해 [[leibniz-integral-rule|적분 기호 아래의 미분]]의 가정이 $[0, 1] \times J$ 위의 $A$와 $E$에 대하여(적분 변수 $s$가 첫째 자리, 미분하는 변수 $x$가 둘째 자리) 성립한다. $x \in J$이면 $G(x) = \int_0^1 A(s, x)\,ds$이므로, 그 (1), (2)에 의해 $G$를 $J$로 제한한 함수는 연속미분가능하고 모든 $x \in J$에서 그 도함수의 값은 $\int_0^1 E(s, x)\,ds$이다. $x$를 고정하면 $s$에서의 값이 $E_1(s, x)$, $E_2(s, x)$인 함수는 연속이므로([[maps-into-a-product|사영과 곱으로 가는 함수]]의 (4)의 (iv), [[continuity-agrees-with-analysis|두 연속의 일치]]의 (3)) 리만 적분가능하고, [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 $\int_0^1 E = \int_0^1 E_1 + \int_0^1 E_2$이다.

(마) $\int_0^1 E_1(s, x)\,ds = G_0(x)$. $h(x) = 0$이면 양쪽이 $0$이다. $h(x) > 0$이면 $y$에서의 값이 $\partial_1 Q(x, y)$인 함수는 $[f(x), g(x)]$ 위의 연속함수이고($y$에서의 값이 $(x, y)$인 곡선은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (4)에 의해 연속이고 값이 $K \subseteq U$에 있으므로, (나)와 같이 $\partial_1 Q$와의 합성이 연속이다), [[change-of-variables|치환적분]]의 (3)을 $m = h(x)$, $k = f(x)$로 쓰면
$$
\begin{aligned}
&\int_0^1 h(x)\,\partial_1 Q(x, h(x)s + f(x))\,ds \\
&\quad = \int_{f(x)}^{g(x)} \partial_1 Q(x, y)\,dy
\end{aligned}
$$
이다. $m \cdot 0 + k = f(x)$, $m \cdot 1 + k = g(x)$이고 $f(x) < g(x)$이므로 오른쪽은 보통의 적분이다.

(바) $\int_0^1 E_2(s, x)\,ds = Q(x, g(x))g_i'(x) - Q(x, f(x))f_i'(x)$. $x$를 고정하고 $[0, 1]$ 위의 함수 $k(s) = Q(c_s(x))$, $\ell(s) = f_i'(x) + s\,h_i'(x)$를 생각하자. (가)의 둘째 곡선에 연쇄법칙의 (2)를 쓰면 $k$는 미분가능하고 $k'(s) = \langle (\partial_1 Q(c_s(x)), \partial_2 Q(c_s(x))), (0, h(x)) \rangle = \partial_2 Q(c_s(x))\,h(x)$이다. $\ell$은 일차함수라 $\ell'(s) = h_i'(x)$이다([[derivative|미분계수와 도함수]]의 (1)). 미분의 곱의 법칙에 의해 $k\ell$은 미분가능하고
$$
\begin{aligned}
(k\ell)'(s) &= k(s)\,\ell'(s) + k'(s)\,\ell(s) \\
&= E_2(s, x)
\end{aligned}
$$
이다($x \in J$에서 $h(x) = h_i(x)$). 이 도함수는 $s$에 대해 연속이라 리만 적분가능하므로 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해
$$
\begin{aligned}
&\int_0^1 E_2(s, x)\,ds \\
&= k(1)\ell(1) - k(0)\ell(0) \\
&= Q(x, g(x))\,g_i'(x) \\
&\quad - Q(x, f(x))\,f_i'(x)
\end{aligned}
$$
이다. $k(1) = Q(x, f(x) + h(x)) = Q(x, g(x))$, $\ell(1) = f_i'(x) + g_i'(x) - f_i'(x) = g_i'(x)$를 썼다.

(마), (바)를 더하면 (3)의 식이다.

**1의 증명.** 3의 기호를 쓰자. 조각 $J = [a_{i-1}, a_i]$에서 $G$의 제한을 $G^{(i)}$라 하면 (3)에 의해 $G^{(i)}$는 연속미분가능하므로 연속이고 그 도함수는 연속이라 리만 적분가능하다([[continuously-differentiable|연속미분가능한 함수]]의 (1)). [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해 $\int_{a_{i-1}}^{a_i} (G^{(i)})' = G(a_i) - G(a_{i-1})$이다. $x \in J$에서 $Q(x, f(x))f_i'(x)$, $Q(x, g(x))g_i'(x)$를 값으로 갖는 함수는 단순 (5)에 의해 리만 적분가능하므로, (3)의 식과 [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 $G_0$을 $J$로 제한한 함수는 리만 적분가능하고
$$
\begin{aligned}
&\int_{a_{i-1}}^{a_i} G_0 = G(a_i) - G(a_{i-1}) \\
&\quad - \int_{a_{i-1}}^{a_i} Q(x, g(x))\,g_i'(x)\,dx \\
&\quad + \int_{a_{i-1}}^{a_i} Q(x, f(x))\,f_i'(x)\,dx
\end{aligned}
$$
이다. 이 $G_0$은 단순 (3)의 (i)의 $G_0$을 $F = \partial_1 Q$에 쓴 것과 같은 함수이므로 단순 (3)과 [[additivity-of-the-integral|적분의 구간 덧셈]]의 (3)에 의해 $\int_K \partial_1 Q = \int_a^b G_0 = \sum_{i=1}^{m} \int_{a_{i-1}}^{a_i} G_0$이다. $G$는 $[a, b]$ 전체에서 하나의 식으로 정한 함수이므로, $0$부터 번호가 붙은 실수 $G(a_0), \dots, G(a_m)$에 [[telescoping-sum|망원 합]]의 (1)을 쓰면 $\sum_{i=1}^{m} (G(a_i) - G(a_{i-1})) = G(b) - G(a)$이다. [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (1)로 위 식을 $i$에 대해 더하면
$$
\begin{aligned}
&\int_K \partial_1 Q = G(b) - G(a) \\
&\quad - \sum_{i=1}^{m} \int_{a_{i-1}}^{a_i} Q(x, g(x))\,g_i'(x)\,dx \\
&\quad + \sum_{i=1}^{m} \int_{a_{i-1}}^{a_i} Q(x, f(x))\,f_i'(x)\,dx
\end{aligned}
$$
이다. 단순 (5)의 (ii)에 의해 $G(b) = \int_{\lambda_b} Q\,dy$, $G(a) = \int_{\lambda_a} Q\,dy$이므로, 오른쪽은 단순 (5)의 (iii)의 $\int_\Gamma Q\,dy$와 같다.

**2의 증명.** 자료 $(c, d, T, f, g)$에서 좌표의 자리를 바꾸어 3과 1의 증명을 되풀이한다. $h = g - f$, $c_s(y) = (f(y) + s\,h(y), y)$($s \in [0, 1]$, $y \in [c_{i-1}, c_i]$)로 두면 $c_s'(y) = (f_i'(y) + s\,h_i'(y), 1)$이며, $y$를 고정할 때 $s$에서의 값이 $c_s(y)$인 곡선 $[0, 1] \to \mathbb{R}^2$의 도함수는 $(h(y), 0)$이다. $A(s, y) = P(c_s(y))\,h_i(y)$와
$$
\begin{aligned}
&G(y) \\
&= \int_0^1 P\bigl(f(y) + s(g(y) - f(y)), y\bigr) \\
&\qquad \cdot (g(y) - f(y))\,ds
\end{aligned}
$$
에 대해 같은 계산을 하면, 연쇄법칙에서 $\partial_1$과 $\partial_2$의 자리가 바뀌어
$$
\begin{aligned}
&(G|_{[c_{i-1}, c_i]})'(y) \\
&= H_0(y) + P(g(y), y)\,g_i'(y) \\
&\quad - P(f(y), y)\,f_i'(y)
\end{aligned}
$$
를 얻는다. 여기서 $H_0(y)$는 $f(y) < g(y)$이면 $\int_{f(y)}^{g(y)} \partial_2 P(x, y)\,dx$, 그렇지 않으면 $0$이고, 단순 (3)의 (ii)의 $H_0$을 $F = \partial_2 P$에 쓴 것이다. 1의 증명과 같이 조각마다 적분하고 망원 합으로 더하면
$$
\begin{aligned}
&\int_K \partial_2 P = G(d) - G(c) \\
&\quad - \sum_{i=1}^{m} \int_{c_{i-1}}^{c_i} P(g(y), y)\,g_i'(y)\,dy \\
&\quad + \sum_{i=1}^{m} \int_{c_{i-1}}^{c_i} P(f(y), y)\,f_i'(y)\,dy
\end{aligned}
$$
이다. 단순 (6)의 (ii)에 의해 $G(c) = \int_{\mu_c} P\,dx$, $G(d) = \int_{\mu_d} P\,dx$이므로, 단순 (6)의 (iii)과 비교하면 오른쪽은 $-\int_\Gamma P\,dx$이다. $\blacksquare$
:::

## 예시와 반례

:::example[꺾인 아래 그래프 위의 $x\,dy$]
[[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 예시 '꺾인 아래 그래프'의 자료 $(0, 2, \{0, 1, 2\}, f, g)$($f(x) = |x - 1|$, $g(x) = 2$)와 $Q(x, y) = x$($U = \mathbb{R}^2$)를 보자. $\partial_1 Q = 1$이므로 (1)의 오른쪽은 넓이 $3$입니다. (3)의 $G$는
$$
\begin{aligned}
G(x) &= \int_0^1 x\,(2 - |x - 1|)\,ds \\
&= x\,(2 - |x - 1|)
\end{aligned}
$$
이고, 첫 조각 $[0, 1]$에서 $G(x) = x(1 + x)$, 둘째 조각 $[1, 2]$에서 $G(x) = x(3 - x)$입니다. 첫 조각에서 $G'(x) = 1 + 2x$이고 (3)의 식은 $G_0(x) + Q(x, 2) \cdot 0 - Q(x, 1 - x) \cdot (-1) = (1 + x) + x$로 같습니다. 둘째 조각에서는 $G'(x) = 3 - 2x$와 $(3 - x) - x \cdot 1$이 같습니다. $x = 1$에서 두 조각의 도함수는 $3$과 $1$로 다르지만 $G(1) = 2$는 하나이고, 망원 합은 $G(2) - G(0) = 2 - 0 = 2$입니다. 1의 증명의 마지막 식에 넣으면 $2 - 0 - 0 + \bigl(\int_0^1 x \cdot (-1)\,dx + \int_1^2 x \cdot 1\,dx\bigr) = 2 - \tfrac{1}{2} + \tfrac{3}{2} = 3$으로 넓이와 같습니다.
:::

:::example[삼각형 위의 $xy\,dy$]
$K = \{(x, y) : 0 \le x \le 1,\ 0 \le y \le x\}$(자료 $(0, 1, \{0, 1\}, f, g)$, $f(x) = 0$, $g(x) = x$)와 $Q(x, y) = xy$라 하자. $\partial_1 Q(x, y) = y$이므로
$$
\begin{aligned}
\int_K \partial_1 Q &= \int_0^1 \int_0^x y\,dy\,dx \\
&= \int_0^1 \tfrac{x^2}{2}\,dx = \tfrac{1}{6}
\end{aligned}
$$
입니다. 경계 쪽은 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (5)의 (iii)에서 아래 그래프의 항은 $f' = 0$이라 $0$, 위 그래프의 항은 $\int_0^1 x \cdot x \cdot 1\,dx = 1/3$, 오른쪽 변은 $\int_0^1 1 \cdot s \cdot 1\,ds = 1/2$, 왼쪽 변은 길이가 $0$이라 $0$이므로 $0 - 1/3 + 1/2 - 0 = 1/6$으로 같습니다.
:::

## 확인 질문

:::check[(3)에서 $f(b) = g(b)$이면 $G(b)$는?]
$G(b)$의 피적분함수에 $g(b) - f(b) = 0$이 곱해지므로 $G(b) = 0$입니다. 이것은 오른쪽 세로 변 $\sigma_{(b, f(b)), (b, g(b))}$가 상수 곡선이라 그 위의 $Q\,dy$의 적분이 $0$인 것과 맞습니다.
:::

:::check[분할점 $a_i$에서 $f$가 꺾이면 1의 증명의 어디가 달라지는가?]
(3)의 도함수는 조각마다 따로 구하므로 $a_i$에서 왼쪽 조각과 오른쪽 조각의 도함수의 값이 다를 수 있습니다. 그러나 1의 증명이 조각을 넘어 쓰는 것은 $G$의 값 $G(a_i)$뿐이고, $G$는 $[a, b]$ 전체에서 하나의 식으로 정해지므로 두 조각에서 같은 값입니다. 그래서 망원 합이 그대로 됩니다.
:::
