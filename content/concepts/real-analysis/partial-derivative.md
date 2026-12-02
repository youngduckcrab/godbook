---
title: 편도함수와 방향 미분계수
title_en: Partial Derivatives and Directional Derivatives
aliases: [방향 미분계수, 방향 미분, 편미분계수, ℝⁿ 위의 편도함수, 다변수 함수의 편도함수, directional derivative, partial derivative in ℝⁿ]
kind: definition
field: real-analysis
msc: ["26B05"]
level: undergrad
summary: ℝⁿ 의 열린집합 U 위의 실숫값 함수 g 와 점 p, 벡터 v 에 대하여 t 에서 g(p + tv) 로 가는 한 변수 실함수의 0 에서의 미분계수를 v 방향의 미분계수라 하고, v 가 표준기저의 j번째 벡터일 때 그것을 j번째 편도함수 ∂ⱼg(p) 로 쓴다. ℝᵐ 값 사상은 성분마다 정한다. t 가 움직이는 범위에 무관하다는 것, 선 위의 함수의 미분, 곡선의 미분과의 관계, 방향의 배수, 합·곱·몫의 규칙, 상수·좌표 함수·선형사상의 경우를 증명한다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, real-valued-function, cluster-point, limit-of-a-function, continuous-function, derivative, derivative-rules, derivative-of-power, chain-rule, differentiable-implies-continuous, real-function-space, vector-space, vector-space-basic-properties, standard-basis, linear-map, norm-in-inner-product-space, metric-space, open-ball, open-set-in-metric-space, euclidean-metric-on-rn, continuity-of-maps-into-rn, curves-and-mean-value-inequality]
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.3절 8.3.1소절 The derivative, Example 8.3.3 (p.36); 8.3.2소절 Partial derivatives, Definition 8.3.8 과 그 뒤 문단 (p.39); 8.3.3소절 Gradients, curves, and directional derivatives, 방향 미분의 문단 (p.41); 8.3.5소절 연습문제 8.3.5 (p.43)"
    checked: original
    note: "출처 Definition 8.3.8(p.39)은 열린집합 U ⊂ ℝⁿ 위의 f : U → ℝ 에 대하여 극한 lim_{h→0} (f(x + he_j) − f(x))/h 가 있으면 그것을 ∂f/∂x_j(x) 로 쓰고, 바로 뒤 문단에서 f : U → ℝᵐ 은 성분 f_k 의 편도함수 ∂f_k/∂x_j 를 잡는다고 적는다. 이 항목은 극한 대신 해석학 입문의 미분계수로, 곧 (−r, r) 위의 실함수 t 에서 g(p + tv) 로의 0 에서의 미분계수로 정의하고, 그 값이 r 에 무관하다는 것((1)의 (ii))을 증명한다. 기호는 ∂f/∂x_j 대신 ∂_j g 를 쓰고, ℝᵐ 값 사상의 편도함수 ∂_j f(p) 를 ℝᵐ 의 원소로 둔다. 출처는 p.41 에서 ‖u‖ = 1 인 u 에 대하여 방향 미분 D_u f(x) 를 정의하고 u = e_j 이면 ∂f/∂x_j 와 같다고 적는다. 이 항목은 v 를 단위벡터로 한정하지 않고 기호 D_u 를 쓰지 않으며, v 의 길이를 바꾸면 미분계수가 그 배수가 된다는 것을 (4)로 둔다. (6)의 (iii)은 출처 Example 8.3.3(p.36: 선형사상 A 로 f(x) = Ax 이면 f′(x) = A)과 같은 사실을 방향 미분계수로 진술한 것이다. 반례 '축 위에서 0 이고 그 밖에서 1 인 함수'는 출처 연습문제 8.3.5(p.43: xy/(x² + y²) 는 모든 점에서 편도함수가 있지만 원점에서 연속이 아니다)와 같은 발상(두 좌표축 위에서 값이 0 이라 원점의 편도함수가 0)이다."
  - ref: trench-real-analysis
    loc: "5.3 Partial Derivatives and the Differential, Definition 5.3.1, Example 5.3.1, Example 5.3.2, Theorem 5.3.2, trench_real_analysis.tex:22518–22655; 그 절의 본문 tex:22922–22940; 연습문제 5.3.1, 5.3.3, 5.3.5, tex:23708–23770"
    checked: original
    note: "출처 Definition 5.3.1(tex:22518)은 단위벡터 Φ 에 대하여 방향 미분 ∂f(X)/∂Φ 를 극한으로 정의하고, 그것이 h(t) = f(X + tΦ) 의 t = 0 에서의 보통 미분계수라고 적는다. 표준단위벡터 E_i 의 방향 미분을 f 의 x_i 에 대한 편도함수 f_{x_i}(X) 라 한다(tex:22561–22608). 출처 Theorem 5.3.2(tex:22640)가 편도함수의 합·곱·몫의 규칙이고 증명 없이 바로 앞에 적은 계산 규칙(다른 변수를 상수로 보고 보통 미분의 규칙으로 미분한다)에서 나온다고 적는다. 이 항목의 (5)는 그것을 방향 미분계수로 진술하고 증명한다. 예시 'ℝ³ 의 함수 x₁x₂ + x₃x₃'는 출처 Example 5.3.1, 5.3.2(tex:22536–22634: ℝ³ 의 3xyz + 2x² + z² 의 방향 미분과 편도함수를 h(t) 의 미분으로 계산한다)와 같은 발상이고, 출처 연습문제 5.3.1(방향 미분의 계산), 5.3.5(1계 편도함수의 계산)와 같은 종류의 계산이다. 확인 질문 '$\\mathbb{R}^2$에서 $g(x) = x_1 - 2x_2 + 5$로 정한 $g$의 $p = (4, 7)$에서 $v = (3, 1)$ 방향의 미분계수는?'은 출처 연습문제 5.3.1, 5.3.3(tex:23708–23757: 주어진 점과 방향의 방향 미분을 구하라)과 같은 종류의 계산이고, 확인 질문 '$f(x) = (x_1 x_2, x_1 + x_2)$로 정한 $f : \\mathbb{R}^2 \\to \\mathbb{R}^2$의 $(2, 5)$에서의 $\\partial_2 f$는?'은 출처 연습문제 5.3.5 와 같은 종류의 계산이다. 반례 '축 위에서 0 이고 그 밖에서 1 인 함수'는 출처 본문(tex:22922–22940: xy/(x² + y²) 는 원점에서 두 편도함수가 0 이지만 연속이 아니다)과 같은 발상이다. 출처의 그 문장은 'continous' 로 적혀 있다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(정의의 반지름 무관성, 코시–리만과의 관계). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$n$, $m$은 자연수이다. $\mathbb{R}^n$과 $\mathbb{R}^m$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]] $d$를 주고, $\lVert \cdot \rVert$는 [[norm-in-inner-product-space|노름]]이다. 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{R}^n, d)$에서의 것이고, 열린 공 $B(p, \rho)$는 [[open-ball]]의 것이며, $e_1, \dots, e_n$은 $\mathbb{R}^n$의 [[standard-basis|표준기저]]이다. 구간은 [[interval]]의 것이고, 실함수의 미분가능과 미분계수는 [[derivative|미분계수와 도함수]]의 것이다. 곡선과 그 미분계수 $\gamma'(t)$는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이고, 성분 함수 $f_k$, 좌표 함수, 함수의 합 $g + h$와 곱 $gh$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 것이다. 아래에서 $U$는 $\mathbb{R}^n$의 열린집합이고, $p \in U$, $v \in \mathbb{R}^n$이다.

**선 위의 함수.** 실수 $r > 0$이 $-r < t < r$인 모든 실수 $t$에서 $p + tv \in U$를 만족한다고 하자. 아래 (1)의 (i)에 의해 그런 $r$는 늘 있다. 함수 $g : U \to \mathbb{R}$에 대하여 $\alpha_r(t) = g(p + tv)$로 정한 실함수 $\alpha_r : (-r, r) \to \mathbb{R}$를 생각한다.

**방향 미분계수.** $g : U \to \mathbb{R}$가 $p$에서 **$v$ 방향으로 미분가능하다**는 것은 정확히 $-r < t < r$인 모든 $t$에서 $p + tv \in U$이고 $\alpha_r$이 $0$에서 미분가능한 실수 $r > 0$이 있을 때이다. 이때 $\alpha_r'(0)$을 $g$의 $p$에서의 **$v$ 방향의 미분계수**(directional derivative)라 한다. 아래 (1)의 (ii)에 의해 이 수는 $r$에 무관하고, 조건을 만족하는 모든 $r$에서 $\alpha_r$이 $0$에서 미분가능하다. $v$는 단위벡터가 아니어도 된다.

**편도함수.** $j \in \{1, \dots, n\}$이라 하자. $g : U \to \mathbb{R}$가 $p$에서 $e_j$ 방향으로 미분가능할 때 $g$가 $p$에서 **$j$번째 변수에 대하여 편미분가능하다**고 하고, $e_j$ 방향의 미분계수를 $\partial_j g(p)$로 쓰고 $g$의 $p$에서의 $j$번째 **편도함수**(partial derivative)라 한다. "$\partial_j g(p)$가 있다"는 $g$가 $p$에서 $j$번째 변수에 대하여 편미분가능하다는 뜻이다. $A \subseteq U$의 모든 점에서 $\partial_j g$가 있으면, $x \in A$에서의 값이 $\partial_j g(x)$인 함수 $\partial_j g : A \to \mathbb{R}$도 $j$번째 편도함수라 한다. 기호 $\partial_j$는 아래첨자가 변수의 번호인 이 뜻으로만 쓰며, 집합의 경계 $\partial A$와는 다른 것이다.

**$\mathbb{R}^m$ 값 사상.** $f : U \to \mathbb{R}^m$이 $p$에서 **$v$ 방향으로 미분가능하다**는 것은 정확히 모든 $k \in \{1, \dots, m\}$에서 성분 함수 $f_k$가 $p$에서 $v$ 방향으로 미분가능할 때이다. 이때 $k$에서의 값이 $f_k$의 $p$에서의 $v$ 방향의 미분계수인 $\mathbb{R}^m$의 원소를 $f$의 $p$에서의 $v$ 방향의 미분계수라 한다. $v = e_j$이면 그것을 $\partial_j f(p)$로 쓰고 $f$의 $p$에서의 $j$번째 편도함수라 한다. 곧 $\partial_j f(p) \in \mathbb{R}^m$의 $k$번째 성분은 $\partial_j f_k(p)$이다. $m = 1$이어도 $f : U \to \mathbb{R}^1$의 편도함수는 $\mathbb{R}^1$의 원소이고, 실숫값 함수 $g : U \to \mathbb{R}$의 편도함수는 실수이다. $g : U \to \mathbb{R}$이고 $x \in U$에서의 값이 $g(x)e_1$인 사상 $f : U \to \mathbb{R}^1$을 생각하면 $f$의 첫째 성분 함수는 $g$이므로, 정의에 의해 $f$가 $p$에서 $v$ 방향으로 미분가능한 것은 정확히 $g$가 그럴 때이고, 이때 $f$의 미분계수는 $g$의 미분계수 $L$로 만든 $Le_1$이다. 특히 $\partial_j f(p) = \partial_j g(p)\, e_1$이다(한쪽이 있으면 다른 쪽도 있다). 여기서 $e_1$은 $\mathbb{R}^1$의 표준기저이다.

다음이 성립한다.

1. (반지름과 국소성) $g : U \to \mathbb{R}$라 하자.
   - (i) $B(p, \rho) \subseteq U$인 실수 $\rho > 0$이 있다. 그런 $\rho$에 대하여, $v = 0_{\mathbb{R}^n}$이면 모든 양수 $r$가, $v \ne 0_{\mathbb{R}^n}$이면 $r = \rho \lVert v \rVert^{-1}$이 "$-r < t < r$인 모든 $t$에서 $p + tv \in U$"를 만족한다. 특히 $v = e_j$이면 $r = \rho$가 그렇다.
   - (ii) 양수 $r$, $r'$이 모두 그 조건을 만족하면, $\alpha_r$이 $0$에서 미분가능한 것은 정확히 $\alpha_{r'}$이 $0$에서 미분가능할 때이고, 이때 $\alpha_r'(0) = \alpha_{r'}'(0)$이다.
   - (iii) (국소성) $V \subseteq U$가 열린집합이고 $p \in V$라 하자. $g$를 $V$로 제한한 $g|_V : V \to \mathbb{R}$가 $p$에서 $v$ 방향으로 미분가능한 것은 정확히 $g$가 $p$에서 $v$ 방향으로 미분가능할 때이고, 이때 두 미분계수는 같다. 특히 $\partial_j (g|_V)(p)$가 있는 것은 정확히 $\partial_j g(p)$가 있을 때이고, 이때 둘은 같다.
2. (선 위의 함수의 미분) $g : U \to \mathbb{R}$이고 $a, w \in \mathbb{R}^n$이며, $I$가 구간이고 모든 $\tau \in I$에서 $a + \tau w \in U$라 하자. $\varphi(\tau) = g(a + \tau w)$로 정한 실함수 $\varphi : I \to \mathbb{R}$와 $\tau_0 \in I$에 대하여, $g$가 $a + \tau_0 w$에서 $w$ 방향으로 미분가능하면 $\varphi$는 $\tau_0$에서 미분가능하고, $\varphi'(\tau_0)$은 $g$의 $a + \tau_0 w$에서의 $w$ 방향의 미분계수이다. 특히 $w = e_j$이고 $\partial_j g(a + \tau_0 e_j)$가 있으면 $\varphi'(\tau_0) = \partial_j g(a + \tau_0 e_j)$이다.
3. (곡선과 성분) $f : U \to \mathbb{R}^m$이고 양수 $r$가 $-r < t < r$인 모든 $t$에서 $p + tv \in U$를 만족한다고 하자. $\gamma_r(t) = f(p + tv)$로 정한 곡선 $\gamma_r : (-r, r) \to \mathbb{R}^m$에 대하여, $f$가 $p$에서 $v$ 방향으로 미분가능한 것은 정확히 $\gamma_r$이 $0$에서 미분가능할 때이고, 이때 $f$의 $p$에서의 $v$ 방향의 미분계수는 $\gamma_r'(0)$이다. 특히 $\partial_j f(p)$가 있는 것은 정확히 $t$에서의 값이 $f(p + te_j)$인 곡선 $(-r, r) \to \mathbb{R}^m$이 $0$에서 미분가능할 때이고, 이때 $\partial_j f(p)$는 그 곡선의 $0$에서의 미분계수이다.
4. (방향의 배수) $g : U \to \mathbb{R}$이고 $c$가 실수라 하자.
   - (i) $g$는 $p$에서 $0_{\mathbb{R}^n}$ 방향으로 미분가능하고 그 미분계수는 $0$이다.
   - (ii) $g$가 $p$에서 $v$ 방향으로 미분가능하고 그 미분계수가 $L$이면, $g$는 $p$에서 $cv$ 방향으로 미분가능하고 그 미분계수는 $cL$이다.

   $f : U \to \mathbb{R}^m$에 대해서도 (i), (ii)가 성립한다. 이때 (i)의 미분계수는 $0_{\mathbb{R}^m}$이고, (ii)의 $L$은 $\mathbb{R}^m$의 원소이다.
5. (합, 상수배, 곱, 몫) $g, h : U \to \mathbb{R}$가 $p$에서 $v$ 방향으로 미분가능하고 그 미분계수가 각각 $L$, $M$이며 $c$가 실수라 하자. 그러면 $g + h$, $x \in U$에서의 값이 $c\,g(x)$인 함수 $cg$, 곱 $gh$는 $p$에서 $v$ 방향으로 미분가능하고, 그 미분계수는 차례로
   $$
   \begin{gathered}
   L + M, \qquad cL, \\
   L\,h(p) + g(p)\,M
   \end{gathered}
   $$
   이다. $U$의 모든 점 $x$에서 $h(x) \ne 0$이면, $x \in U$에서의 값이 $g(x)\,h(x)^{-1}$인 함수 $g/h : U \to \mathbb{R}$도 $p$에서 $v$ 방향으로 미분가능하고 그 미분계수는 $\bigl(L\,h(p) - g(p)\,M\bigr)\bigl(h(p)^2\bigr)^{-1}$이다. $f, \tilde{f} : U \to \mathbb{R}^m$이 $p$에서 $v$ 방향으로 미분가능하면 $f + \tilde{f}$와 $cf$도 그렇고, 그 미분계수는 각각 두 미분계수의 합과 $f$의 미분계수의 $c$배이다. 특히 $v = e_j$로 두면 $\partial_j (g + h)(p) = \partial_j g(p) + \partial_j h(p)$, $\partial_j (cg)(p) = c\,\partial_j g(p)$, $\partial_j (gh)(p) = \partial_j g(p)\,h(p) + g(p)\,\partial_j h(p)$이다.
6. (상수, 좌표 함수, 선형사상) $x \in U$라 하자.
   - (i) 상수함수 $U \to \mathbb{R}$는 $x$에서 모든 방향으로 미분가능하고 그 미분계수는 $0$이다. 상수함수 $U \to \mathbb{R}^m$의 미분계수는 $0_{\mathbb{R}^m}$이다.
   - (ii) $k \in \{1, \dots, n\}$이고 $g : U \to \mathbb{R}$가 $g(y) = y_k$로 정한 함수, 곧 $k$번째 좌표 함수를 $U$로 제한한 것이면, $g$는 $x$에서 $v$ 방향으로 미분가능하고 그 미분계수는 $v_k$이다. 특히 $\partial_j g(x)$는 $j = k$이면 $1$이고 $j \ne k$이면 $0$이다.
   - (iii) $T : \mathbb{R}^n \to \mathbb{R}^m$이 [[linear-map|선형사상]]이고 $f : U \to \mathbb{R}^m$이 $T$를 $U$로 제한한 것이면, $f$는 $x$에서 $v$ 방향으로 미분가능하고 그 미분계수는 $Tv$이다. 특히 $\partial_j f(x) = Te_j$이다.
:::

:::english
$n$ and $m$ are natural numbers. $\mathbb{R}^n$ and $\mathbb{R}^m$ carry the euclidean metric $d$, and $\lVert \cdot \rVert$ is the norm. Open sets are those of $(\mathbb{R}^n, d)$ in the sense of the entry on open sets in metric spaces, open balls $B(p, \rho)$ are as in the entry on open balls, and $e_1, \dots, e_n$ is the standard basis of $\mathbb{R}^n$. Intervals are as in the entry on intervals, and differentiability and derivatives of real functions are as in the entry on the derivative. Curves and their derivatives $\gamma'(t)$ are as in the entry on derivatives of curves, and the component functions $f_k$, coordinate functions, sums $g + h$ and products $gh$ of functions are as in the entry on continuity of $\mathbb{R}^m$-valued functions. Below, $U$ is an open subset of $\mathbb{R}^n$, $p \in U$ and $v \in \mathbb{R}^n$.

**Functions on a line.** Suppose a real number $r > 0$ satisfies $p + tv \in U$ for every real $t$ with $-r < t < r$. By (1)(i) below such an $r$ always exists. For a function $g : U \to \mathbb{R}$ consider the real function $\alpha_r : (-r, r) \to \mathbb{R}$ given by $\alpha_r(t) = g(p + tv)$.

**Directional derivatives.** $g : U \to \mathbb{R}$ is **differentiable at $p$ in the direction $v$** exactly when there is a real number $r > 0$ such that $p + tv \in U$ for every $t$ with $-r < t < r$ and $\alpha_r$ is differentiable at $0$. In that case $\alpha_r'(0)$ is called the **directional derivative** of $g$ at $p$ in the direction $v$. By (1)(ii) below this number does not depend on $r$, and $\alpha_r$ is differentiable at $0$ for every $r$ satisfying the condition. $v$ need not be a unit vector.

**Partial derivatives.** Let $j \in \{1, \dots, n\}$. When $g : U \to \mathbb{R}$ is differentiable at $p$ in the direction $e_j$, we say $g$ is **partially differentiable at $p$ with respect to the $j$th variable**, write $\partial_j g(p)$ for the directional derivative in the direction $e_j$, and call it the $j$th **partial derivative** of $g$ at $p$. "$\partial_j g(p)$ exists" means that $g$ is partially differentiable at $p$ with respect to the $j$th variable. If $\partial_j g$ exists at every point of $A \subseteq U$, the function $\partial_j g : A \to \mathbb{R}$ whose value at $x \in A$ is $\partial_j g(x)$ is also called the $j$th partial derivative. The symbol $\partial_j$ is used only in this sense, with the subscript the index of a variable, and it is different from the boundary $\partial A$ of a set.

**$\mathbb{R}^m$-valued maps.** $f : U \to \mathbb{R}^m$ is **differentiable at $p$ in the direction $v$** exactly when every component function $f_k$, $k \in \{1, \dots, m\}$, is differentiable at $p$ in the direction $v$. In that case the element of $\mathbb{R}^m$ whose value at $k$ is the directional derivative of $f_k$ at $p$ in the direction $v$ is called the directional derivative of $f$ at $p$ in the direction $v$. If $v = e_j$ it is written $\partial_j f(p)$ and called the $j$th partial derivative of $f$ at $p$. That is, the $k$th component of $\partial_j f(p) \in \mathbb{R}^m$ is $\partial_j f_k(p)$. Even when $m = 1$, the partial derivatives of $f : U \to \mathbb{R}^1$ are elements of $\mathbb{R}^1$, while the partial derivatives of a real-valued function $g : U \to \mathbb{R}$ are real numbers. If $g : U \to \mathbb{R}$ and $f : U \to \mathbb{R}^1$ is the map whose value at $x \in U$ is $g(x)e_1$, then the first component function of $f$ is $g$, so by definition $f$ is differentiable at $p$ in the direction $v$ exactly when $g$ is, and then the directional derivative of $f$ is $Le_1$, where $L$ is that of $g$. In particular $\partial_j f(p) = \partial_j g(p)\, e_1$ (if one exists, so does the other). Here $e_1$ is the standard basis of $\mathbb{R}^1$.

The following hold.

1. (Radii and locality) Let $g : U \to \mathbb{R}$.
   - (i) There is a real number $\rho > 0$ with $B(p, \rho) \subseteq U$. For such $\rho$, if $v = 0_{\mathbb{R}^n}$ then every positive $r$, and if $v \ne 0_{\mathbb{R}^n}$ then $r = \rho \lVert v \rVert^{-1}$, satisfies "$p + tv \in U$ for every $t$ with $-r < t < r$". In particular, if $v = e_j$ then $r = \rho$ does.
   - (ii) If positive $r$ and $r'$ both satisfy this condition, then $\alpha_r$ is differentiable at $0$ exactly when $\alpha_{r'}$ is, and in that case $\alpha_r'(0) = \alpha_{r'}'(0)$.
   - (iii) (Locality) Let $V \subseteq U$ be open with $p \in V$. The restriction $g|_V : V \to \mathbb{R}$ of $g$ to $V$ is differentiable at $p$ in the direction $v$ exactly when $g$ is differentiable at $p$ in the direction $v$, and then the two directional derivatives are equal. In particular $\partial_j (g|_V)(p)$ exists exactly when $\partial_j g(p)$ exists, and then the two are equal.
2. (Derivatives of functions on a line) Let $g : U \to \mathbb{R}$, $a, w \in \mathbb{R}^n$, and let $I$ be an interval with $a + \tau w \in U$ for every $\tau \in I$. For the real function $\varphi : I \to \mathbb{R}$ given by $\varphi(\tau) = g(a + \tau w)$ and $\tau_0 \in I$: if $g$ is differentiable at $a + \tau_0 w$ in the direction $w$, then $\varphi$ is differentiable at $\tau_0$ and $\varphi'(\tau_0)$ is the directional derivative of $g$ at $a + \tau_0 w$ in the direction $w$. In particular, if $w = e_j$ and $\partial_j g(a + \tau_0 e_j)$ exists, then $\varphi'(\tau_0) = \partial_j g(a + \tau_0 e_j)$.
3. (Curves and components) Let $f : U \to \mathbb{R}^m$ and let a positive $r$ satisfy $p + tv \in U$ for every $t$ with $-r < t < r$. For the curve $\gamma_r : (-r, r) \to \mathbb{R}^m$ given by $\gamma_r(t) = f(p + tv)$, $f$ is differentiable at $p$ in the direction $v$ exactly when $\gamma_r$ is differentiable at $0$, and then the directional derivative of $f$ at $p$ in the direction $v$ is $\gamma_r'(0)$. In particular, $\partial_j f(p)$ exists exactly when the curve $(-r, r) \to \mathbb{R}^m$ whose value at $t$ is $f(p + te_j)$ is differentiable at $0$, and then $\partial_j f(p)$ is the derivative of that curve at $0$.
4. (Multiples of the direction) Let $g : U \to \mathbb{R}$ and let $c$ be a real number.
   - (i) $g$ is differentiable at $p$ in the direction $0_{\mathbb{R}^n}$, and the directional derivative is $0$.
   - (ii) If $g$ is differentiable at $p$ in the direction $v$ with directional derivative $L$, then $g$ is differentiable at $p$ in the direction $cv$ with directional derivative $cL$.

   (i) and (ii) also hold for $f : U \to \mathbb{R}^m$; then the directional derivative in (i) is $0_{\mathbb{R}^m}$ and $L$ in (ii) is an element of $\mathbb{R}^m$.
5. (Sums, scalar multiples, products, quotients) Let $g, h : U \to \mathbb{R}$ be differentiable at $p$ in the direction $v$ with directional derivatives $L$ and $M$, and let $c$ be a real number. Then $g + h$, the function $cg$ whose value at $x \in U$ is $c\,g(x)$, and the product $gh$ are differentiable at $p$ in the direction $v$, with directional derivatives
   $$
   \begin{gathered}
   L + M, \qquad cL, \\
   L\,h(p) + g(p)\,M
   \end{gathered}
   $$
   respectively. If $h(x) \ne 0$ for every point $x$ of $U$, then the function $g/h : U \to \mathbb{R}$ whose value at $x \in U$ is $g(x)\,h(x)^{-1}$ is also differentiable at $p$ in the direction $v$, with directional derivative $\bigl(L\,h(p) - g(p)\,M\bigr)\bigl(h(p)^2\bigr)^{-1}$. If $f, \tilde{f} : U \to \mathbb{R}^m$ are differentiable at $p$ in the direction $v$, then so are $f + \tilde{f}$ and $cf$, with directional derivatives the sum of the two directional derivatives and $c$ times that of $f$. In particular, with $v = e_j$: $\partial_j (g + h)(p) = \partial_j g(p) + \partial_j h(p)$, $\partial_j (cg)(p) = c\,\partial_j g(p)$, and $\partial_j (gh)(p) = \partial_j g(p)\,h(p) + g(p)\,\partial_j h(p)$.
6. (Constants, coordinate functions, linear maps) Let $x \in U$.
   - (i) A constant function $U \to \mathbb{R}$ is differentiable at $x$ in every direction, with directional derivative $0$. The directional derivative of a constant function $U \to \mathbb{R}^m$ is $0_{\mathbb{R}^m}$.
   - (ii) If $k \in \{1, \dots, n\}$ and $g : U \to \mathbb{R}$ is given by $g(y) = y_k$, that is, $g$ is the $k$th coordinate function restricted to $U$, then $g$ is differentiable at $x$ in the direction $v$ with directional derivative $v_k$. In particular $\partial_j g(x)$ is $1$ if $j = k$ and $0$ if $j \ne k$.
   - (iii) If $T : \mathbb{R}^n \to \mathbb{R}^m$ is a linear map and $f : U \to \mathbb{R}^m$ is the restriction of $T$ to $U$, then $f$ is differentiable at $x$ in the direction $v$ with directional derivative $Tv$. In particular $\partial_j f(x) = Te_j$.
:::

## 직관

언덕 위의 한 점 $p$에 서서, 정해진 방향으로 일정한 빠르기로 걷는다고 해 봅시다. 시각 $t$에 서 있는 곳은 $p + tv$이고, 그곳의 높이 $g(p + tv)$는 시각 하나의 실함수입니다. 출발하는 순간 높이가 바뀌는 빠르기, 곧 이 실함수의 $0$에서의 미분계수가 $v$ 방향의 미분계수입니다. 비유에서 걷는 방향과 빠르기를 함께 정하는 것이 벡터 $v$이고, 같은 방향으로 두 배 빨리 걸으면 높이도 두 배 빨리 바뀝니다. 그것이 (4)의 (ii)입니다.

동서로 난 길만 따라 걷는 것, 곧 첫째 좌표만 움직이고 나머지 좌표는 그대로 두는 것이 $v = e_1$인 경우이고, 그 미분계수가 편도함수 $\partial_1 g(p)$입니다. 다른 변수를 상수로 보고 한 변수에 대해 미분하는 셈입니다. 실함수 하나의 미분계수로 줄였으므로 해석학 입문의 미분 규칙이 그대로 옮겨 옵니다((5), (6)).

$t$가 움직이는 범위 $(-r, r)$은 $p + tv$가 정의역 $U$를 벗어나지 않게 하려는 것뿐입니다. $U$가 열린집합이라 그런 $r$가 늘 있고, 미분계수는 $0$ 가까이의 값만 보므로 $r$를 어떻게 잡아도 같습니다((1)). 대신 방향 미분계수는 $p$를 지나는 직선 하나 위의 값만 봅니다. 아래 반례처럼 두 좌표축 위에서 편도함수가 있어도 다른 직선 위에서는 미분가능하지 않을 수 있습니다.

복소해석 강의의 [[cauchy-riemann-equations|코시–리만 방정식]] 항목은 $\mathbb{C}$의 열린집합 위의 실숫값 함수에 편도함수 $g_x$, $g_y$를 같은 꼴로, 곧 $t$에서 $g(w + \iota(t))$로 가는 실함수의 $0$에서의 미분계수로 정의했습니다. $\mathbb{C} = \mathbb{R} \times \mathbb{R}$의 점을 [[rn-identifications-and-concatenation|ℝ × ℝ 와 ℝ² 의 대응]] $\varphi$로 옮기면 $w + \iota(t)$는 $\varphi(w) + te_1$로 갑니다. 그래서 $g_x(w)$를 정하는 실함수는 $t$에서 $(g \circ \varphi^{-1})(\varphi(w) + te_1)$로 가는 함수와 같고, 이것은 이 항목이 첫째 편도함수를 정할 때 쓰는 꼴입니다.

## 성질의 증명

:::proof
"순서 (n)"은 [[order-properties-of-reals]]의 번호, "절댓값 (n)"은 [[absolute-value]]의 번호, "노름 (n)"은 [[norm-in-inner-product-space|노름]]의 번호, "유클리드 (n)"은 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 번호, "곡선 (n)"은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 번호, "미분 규칙 (n)"은 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 번호이다. 실수의 계산 (K…)은 [[real-number-arithmetic]]의 것이고, 벡터의 계산은 [[vector-space|벡터공간]]의 (V…)과 [[vector-space-basic-properties|벡터공간의 기본 성질]]의 (B…)로 한다. $\mathbb{R}^n$의 덧셈과 스칼라배는 성분마다 한다([[real-function-space|실숫값 함수의 공간]]). 열린구간 $(-r, r)$은 [[interval]]의 (1)에 의해 구간이고 $0$을 원소로 갖는다.

**(1)의 (i).** $U$가 열린집합이고 $p \in U$이므로 열린집합의 정의에 의해 $B(p, \rho) \subseteq U$인 $\rho > 0$이 있다. $v = 0_{\mathbb{R}^n}$이면 모든 실수 $t$에서 (B4)에 의해 $p + tv = p \in U$이다. $v \ne 0_{\mathbb{R}^n}$이면 노름 (1)에 의해 $0 < \lVert v \rVert$이고 순서 (6)의 (i)에 의해 $r = \rho\lVert v \rVert^{-1} > 0$이다. $|t| < r$이면 유클리드 (2)와 노름 (3)에 의해
$$
\begin{aligned}
d(p + tv, p) &= d(tv, 0_{\mathbb{R}^n}) \\
&= |t|\,\lVert v \rVert < \rho
\end{aligned}
$$
이다. 여기서 첫 등호는 (V1)과 영벡터의 성질로 $p + tv = tv + p$, $p = 0_{\mathbb{R}^n} + p$인 것과 유클리드 (2)의 평행이동이고, 마지막 부등식은 $|t| < r$에 순서 (4)의 (i)로 $0 < \lVert v \rVert$를 곱한 것이다($r \lVert v \rVert = \rho \lVert v \rVert^{-1} \lVert v \rVert = \rho$는 (K2), (K6), (K4)). [[metric-space|거리공간]]의 대칭 조건에 의해 $d(p, p + tv) < \rho$이므로 $p + tv \in B(p, \rho) \subseteq U$이다. 노름 (8)에 의해 $\lVert e_j \rVert = 1$이므로 $v = e_j$이면 $r = \rho$이다.

**(1)의 (ii).** $\mu = \min\{r, r'\}$로 두면 $\mu > 0$이고(절댓값 (10)) $(-\mu, \mu)$는 $(-r, r)$와 $(-r', r')$의 부분집합이며, $\alpha_\mu$는 $\alpha_r$과 $\alpha_{r'}$을 $(-\mu, \mu)$로 제한한 것이다. 따라서 $\rho' = r, r'$ 각각에 대하여 "$\alpha_{\rho'}$이 $0$에서 미분가능하면 $\alpha_\mu$도 그렇고 미분계수가 같다"와 그 거꾸로를 보이면 된다. 앞쪽은 [[derivative|미분계수와 도함수]]의 (2)이다. 거꾸로 $\alpha_\mu$가 $0$에서 미분가능하고 미분계수가 $L$이라 하자. $\alpha_{\rho'}$의 $0$에서의 차분몫 $q$를 $\{t \in (-\rho', \rho') - \{0\} : |t - 0| < \mu\} = (-\mu, \mu) - \{0\}$으로 제한한 것은 $\alpha_\mu$의 $0$에서의 차분몫이고 $L$로 수렴한다. [[limit-of-a-function|함수의 극한]]의 (8)에 의해 $q$도 $0$에서 $L$로 수렴하므로 $\alpha_{\rho'}$은 $0$에서 미분가능하고 미분계수는 $L$이다.

**(1)의 (iii).** $V$가 열린집합이므로 (i)을 $V$에 써서 "$-r < t < r$인 모든 $t$에서 $p + tv \in V$"인 $r > 0$을 잡는다. $V \subseteq U$이므로 이 $r$는 $U$에 대해서도 조건을 만족하고, $g|_V$로 만든 실함수 $(-r, r) \to \mathbb{R}$와 $g$로 만든 $\alpha_r$은 같은 함수이다. 정의와 (ii)를 $V$ 위의 $g|_V$에 쓰면, $g|_V$가 $p$에서 $v$ 방향으로 미분가능한 것은 정확히 이 함수가 $0$에서 미분가능할 때이다. 정의와 (ii)를 $U$ 위의 $g$에 쓰면 $g$도 마찬가지이므로 두 조건은 같고 미분계수도 같다. $v = e_j$로 두면 끝 문장이다.

**(2).** $q = a + \tau_0 w$로 두고, 정의와 (1)의 (ii)에 의해 "$-r < t < r$인 모든 $t$에서 $q + tw \in U$"이고 $\alpha_r(t) = g(q + tw)$가 $0$에서 미분가능한 $r > 0$을 잡는다. $L = \alpha_r'(0)$이다. $\tau \in I$이고 $|\tau - \tau_0| < r$이면 (V8), (V2)에 의해 $a + \tau w = q + (\tau - \tau_0)w$이므로 $\varphi(\tau) = \alpha_r(\tau - \tau_0)$이고, $\varphi(\tau_0) = \alpha_r(0)$이다. 따라서 그런 $\tau \ne \tau_0$에서 $\varphi$의 $\tau_0$에서의 차분몫의 값은 $\alpha_r$의 $0$에서의 차분몫의 $\tau - \tau_0$에서의 값과 같다. 양의 실수 $\varepsilon$에 대하여, $0 < |t| < \delta$이고 $|t| < r$이면 $\alpha_r$의 차분몫과 $L$의 차의 절댓값이 $\varepsilon$보다 작은 $\delta > 0$이 있다(극한의 정의). $\delta' = \min\{\delta, r\}$로 두면, $\tau \in I$, $\tau \ne \tau_0$, $|\tau - \tau_0| < \delta'$에서 $t = \tau - \tau_0$은 그 조건을 만족하므로 $\varphi$의 차분몫과 $L$의 차의 절댓값이 $\varepsilon$보다 작다. [[derivative|미분계수와 도함수]]의 진술에 의해 $\tau_0$은 $I - \{\tau_0\}$의 집적점이므로 $\varphi$는 $\tau_0$에서 미분가능하고 $\varphi'(\tau_0) = L$이다. 끝 문장은 $w = e_j$인 경우이다.

**(3).** $k \in \{1, \dots, m\}$이고 $t \in (-r, r)$이면 $\gamma_r(t)$의 $k$에서의 값은 $f_k(p + tv)$이므로, $\gamma_r$의 $k$번째 성분 함수는 $f_k$로 만든 $\alpha_r$이다. 곡선의 미분가능의 정의에 의해 $\gamma_r$이 $0$에서 미분가능한 것은 정확히 그 성분 함수가 모두 $0$에서 미분가능할 때이고, 정의와 (1)의 (ii)에 의해 그것은 정확히 모든 $f_k$가 $p$에서 $v$ 방향으로 미분가능할 때, 곧 $f$가 $p$에서 $v$ 방향으로 미분가능할 때이다. 이때 $\gamma_r'(0)$의 $k$에서의 값과 $f$의 $v$ 방향의 미분계수의 $k$에서의 값은 둘 다 $f_k$로 만든 $\alpha_r$의 $0$에서의 미분계수이므로 두 원소는 같다. 끝 문장은 $v = e_j$인 경우이다.

**(4).** (1)의 (i), (ii)에 의해 조건을 만족하는 $r$를 하나 잡고 그것으로 쓴다. (i): $v = 0_{\mathbb{R}^n}$이면 $\alpha_r$은 값이 $g(p)$인 상수함수이므로 [[derivative|미분계수와 도함수]]의 (1)에 의해 $0$에서 미분가능하고 미분계수는 $0$이다.

(ii): $c = 0$이면 (B3)에 의해 $cv = 0_{\mathbb{R}^n}$이고 $cL = 0$이므로 (i)이다. $c \ne 0$이라 하고, $v$ 방향에 대해 조건을 만족하는 $r$를 잡아 $r' = r|c|^{-1}$로 두자(절댓값 (9)에 의해 $r' > 0$). $|t| < r'$이면 절댓값 (4)에 의해 $|ct| = |c|\,|t| < r$이므로 (V6)에 의해 $p + t(cv) = p + (ct)v \in U$이다. 따라서 $r'$은 $cv$ 방향에 대해 조건을 만족하고, $u(t) = ct$로 정한 $u : (-r', r') \to (-r, r)$에 대하여 $t$에서 $g(p + t(cv))$로 가는 실함수는 $\alpha_r \circ u$이다. $u$는 [[derivative|미분계수와 도함수]]의 (1)에 의해 $0$에서 미분가능하고 $u'(0) = c$이며 $u(0) = 0$이다. [[chain-rule|연쇄법칙]]의 (1), (3)에 의해 $\alpha_r \circ u$는 $0$에서 미분가능하고 그 미분계수는 $\alpha_r'(u(0))\,u'(0) = Lc = cL$이다((K1)).

$f : U \to \mathbb{R}^m$이면 위의 것을 성분 함수마다 쓴다. (i)의 미분계수는 모든 성분이 $0$인 $0_{\mathbb{R}^m}$이고, (ii)에서 $cL$의 $k$번째 성분은 $c L_k$이다.

**(5).** (1)의 (i), (ii)에 의해 조건을 만족하는 $r$를 하나 잡으면, $g$와 $h$로 만든 실함수 $\alpha^g_r$, $\alpha^h_r$은 $0$에서 미분가능하고 미분계수는 $L$, $M$이다. $g + h$, $cg$, $gh$로 만든 실함수는 $(-r, r)$ 위에서 차례로 $\alpha^g_r + \alpha^h_r$, $c\,\alpha^g_r$, $\alpha^g_r\,\alpha^h_r$이므로([[real-valued-function|실함수]]의 합, 상수배, 곱) 미분 규칙 (2), (1), (4)에 의해 결론이 나온다. 곱의 미분계수는 $\alpha^g_r(0)(\alpha^h_r)'(0) + (\alpha^g_r)'(0)\alpha^h_r(0) = g(p)M + Lh(p)$이다. $U$의 모든 점에서 $h \ne 0$이면 $(-r, r)$의 모든 $t$에서 $\alpha^h_r(t) = h(p + tv) \ne 0$이고 $g/h$로 만든 실함수는 $\alpha^g_r / \alpha^h_r$이므로 미분 규칙 (5)에 의해 결론이 나온다. $f + \tilde{f}$와 $cf$의 $k$번째 성분 함수는 $f_k + \tilde{f}_k$와 $c f_k$이므로 성분마다 앞의 것을 쓴다. 끝 문장은 $v = e_j$인 경우이다.

**(6).** $x$에서 (1)의 (i)로 조건을 만족하는 $r$를 하나 잡는다. (i): $t$에서 $g(x + tv)$로 가는 실함수는 상수함수이므로 [[derivative|미분계수와 도함수]]의 (1)에 의해 미분계수가 $0$이다. $\mathbb{R}^m$ 값이면 성분마다 그렇다.

(ii): $(x + tv)_k = x_k + t v_k$이므로 $t$에서 $g(x + tv)$로 가는 실함수는 $t$에서 $v_k t + x_k$로 가는 일차함수이고, [[derivative|미분계수와 도함수]]의 (1)에 의해 $0$에서의 미분계수는 $v_k$이다. [[standard-basis|표준기저]]의 정의에 의해 $(e_j)_k$는 $j = k$이면 $1$, $j \ne k$이면 $0$이다.

(iii): [[linear-map|선형사상]]의 조건에 의해 $T(x + tv) = Tx + t\,Tv$이므로, $t$에서 $f(x + tv)$로 가는 곡선 $(-r, r) \to \mathbb{R}^m$은 곡선 (4)의 직선 꼴이고 $0$에서의 미분계수는 $Tv$이다. (3)에 의해 $f$의 $x$에서의 $v$ 방향의 미분계수는 $Tv$이다.
:::

## 예시와 반례

:::example[ℝ³ 의 함수 x₁x₂ + x₃x₃]
$g(x) = x_1 x_2 + x_3 x_3$로 정한 $g : \mathbb{R}^3 \to \mathbb{R}$를 생각합니다. $\mathbb{R}^3$ 자신은 [[open-set-in-metric-space|열린집합]]입니다(그 항목의 (1)). $g$는 좌표 함수 $c_1, c_2, c_3$으로 $g = c_1 c_2 + c_3 c_3$입니다. (6)의 (ii)에 의해 $c_k$의 $x$에서의 $v$ 방향의 미분계수는 $v_k$이므로, (5)의 곱과 합의 규칙에 의해 $g$의 $x$에서의 $v$ 방향의 미분계수는
$$
\begin{aligned}
&v_1 x_2 + x_1 v_2 + (v_3 x_3 + x_3 v_3) \\
&\quad = v_1 x_2 + v_2 x_1 + 2 v_3 x_3
\end{aligned}
$$
입니다. $v = e_1, e_2, e_3$을 넣으면 $\partial_1 g(x) = x_2$, $\partial_2 g(x) = x_1$, $\partial_3 g(x) = 2x_3$입니다.

$p = (1, 2, -1)$에서는 $\partial_1 g(p) = 2$, $\partial_2 g(p) = 1$, $\partial_3 g(p) = -2$이고, $v = (1, 1, 1)$ 방향의 미분계수는 $2 + 1 - 2 = 1$입니다. 정의대로 계산해도 같습니다. $g(p + tv) = (1 + t)(2 + t) + (t - 1)(t - 1) = 3 + t + 2t^2$이고([[real-number-arithmetic]]의 (K1)–(K3)), [[derivative|미분계수와 도함수]]의 (1), [[derivative-of-power|거듭제곱 함수의 미분]]의 (1), [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (1), (2)에 의해 이 함수의 $0$에서의 미분계수는 $1 + 2 \cdot 2 \cdot 0 = 1$입니다.
:::

:::counterexample[축 위에서 0 이고 그 밖에서 1 인 함수]
$x_1 x_2 = 0$이면 $g(x) = 0$, $x_1 x_2 \ne 0$이면 $g(x) = 1$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$를 생각합니다. 모든 실수 $t$에서 $te_1 = (t, 0)$의 두 좌표의 곱은 $t \cdot 0 = 0$이므로([[real-number-arithmetic]]의 (K9)) $g(te_1) = 0$이고, $t$에서 $g(0 + te_1)$로 가는 실함수는 상수함수입니다. 그래서 $\partial_1 g(0) = 0$이고, 같은 까닭으로 $\partial_2 g(0) = 0$입니다.

그러나 $v = (1, 1)$ 방향으로는 미분가능하지 않습니다. 양수 $r$를 하나 잡고 $-r < t < r$에서 $\alpha_r(t) = g(t, t)$로 둡니다. $t \ne 0$이면 $t t \ne 0$([[order-properties-of-reals]]의 (5)의 (i))이므로 $\alpha_r(t) = 1$이고, $\alpha_r(0) = 0$입니다. $\varepsilon = 2^{-1}$로 두면 어떤 양수 $\delta$에 대해서도 $t = 2^{-1}\min\{\delta, r\}$에서 $0 < t$, $|t - 0| < \delta$이지만 $|\alpha_r(t) - \alpha_r(0)| = 1$이므로 $\alpha_r$은 $0$에서 [[continuous-function|연속]]이 아니고, [[differentiable-implies-continuous|미분가능하면 연속]]의 (1)의 대우에 의해 $0$에서 미분가능하지 않습니다. (1)의 (ii)에 의해 다른 어떤 $r$로 잡아도 그렇습니다. 이 함수는 원점에서 두 좌표축 방향의 편도함수를 갖지만 $(1, 1)$ 방향의 미분계수는 갖지 않습니다.
:::

## 확인 질문

:::check[$\mathbb{R}^2$에서 $g(x) = x_1 - 2x_2 + 5$로 정한 $g$의 $p = (4, 7)$에서 $v = (3, 1)$ 방향의 미분계수는?]
$1$입니다. (6)의 (ii)에 의해 두 좌표 함수의 $v$ 방향의 미분계수는 $3$과 $1$이고, (6)의 (i)에 의해 상수함수의 것은 $0$이므로, (5)의 합과 상수배의 규칙에 의해 $3 - 2 \cdot 1 + 0 = 1$입니다. $p$에 무관합니다.
:::

:::check[$f(x) = (x_1 x_2, x_1 + x_2)$로 정한 $f : \mathbb{R}^2 \to \mathbb{R}^2$의 $(2, 5)$에서의 $\partial_2 f$는?]
$(2, 1)$입니다. 성분 함수는 $f_1(x) = x_1 x_2$, $f_2(x) = x_1 + x_2$이고, (5)와 (6)의 (ii)에 의해 $\partial_2 f_1(x) = 0 \cdot x_2 + x_1 \cdot 1 = x_1$, $\partial_2 f_2(x) = 0 + 1 = 1$입니다. $\partial_2 f(2, 5)$의 두 성분은 $2$와 $1$입니다.
:::
