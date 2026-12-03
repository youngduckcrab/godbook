---
title: 벡터값 함수의 적분
title_en: Integral of a Vector-Valued Function
aliases: [곡선의 적분, ℝⁿ 값 함수의 적분, 벡터값 함수의 방향 있는 적분, integral of a vector-valued function, integral of a curve]
kind: definition
field: ordinary-differential-equations
msc: ["26A42", "34A12"]
level: undergrad
summary: 구간 위의 곡선 γ 가 두 점 사이에서 적분가능하다는 것을 모든 성분이 그렇다는 것으로 정하고, 적분을 성분마다의 방향 있는 적분으로 된 ℝⁿ 의 원소로 정한다. 끝점 바꾸기, 연속이면 적분가능, 선형성과 상수, 세 점, 미적분의 기본정리 두 꼴, 선형사상·내적과의 바꿈, 적분의 노름이 노름의 적분 이하라는 부등식을 진술한다.
requires: [interval, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, recursion-theorem, real-valued-function, riemann-integral, oriented-integral, linearity-of-the-integral, monotonicity-of-the-integral, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, real-function-space, vector-space-basic-properties, linear-map, inner-product-space, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, metric-space-examples, continuous-map, composition-of-continuous-maps, continuity-agrees-with-analysis, euclidean-metric-on-rn, continuity-of-maps-into-rn, operator-norm, curves-and-mean-value-inequality, square-root-exists, mean-value-theorem-for-integrals, antiderivative-and-integral-of-power]
sources:
  - ref: lebl-diffyqs
    loc: "3.3절 Linear systems of ODEs 의 첫 문단 (p.136); 3.9.1소절 First-order constant-coefficient 의 Integrating factor 문단과 식 (3.6) 뒤 문단 (pp.177–178); 3.9.2소절 First-order variable-coefficient 의 Variation of parameters 문단 (p.184)"
    checked: original
    note: "출처 3.3절(p.136)은 벡터값·행렬값 함수를 '성분이 변수에 의존하는 벡터·행렬'로 소개하고 그 도함수를 성분마다의 도함수로 된 행렬값 함수라고 적는다. 출처 3.9.2소절(p.184)은 u′(t) = [X(t)]⁻¹f(t) 를 '적분해서' 벡터값 함수 u 를 얻는다고 쓴다. 출처 3.9.1소절(pp.177–178)은 적분인자 방법에서 벡터값 함수를 적분할 때 'we integrate each component of the vector separately' 라고 적고 식 (3.6) 뒤에서도 같은 말을 되풀이한다. 이 항목의 정의가 그것이다."
  - ref: teschl-ode-dynamical-systems
    loc: "2.2절 The basic existence and uniqueness result, 식 (2.11), (2.15) (pp.36–37)"
    checked: original
    note: "출처는 적분방정식 (2.11)(p.36)에서 ℝⁿ 값 함수의 적분을 쓰고, (2.15)(p.37)에서 |K(x)(t) − x₀| ≤ ∫|f(s, x(s))|ds ≤ tM 처럼 적분의 노름을 노름의 적분으로 누르는 부등식을 쓴다. 이 항목의 (7)이 그 부등식이고, 이 항목은 그것을 (6)의 내적과의 바꿈과 코시–슈바르츠 부등식으로 증명한다. 출처는 벡터의 노름을 |x| 로 쓰고 이 사이트는 ‖x‖ 로 쓴다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인((5)(ii) 증명이 선택 없이 되는지 통독). 자기 검토에서 거짓 문장 1건, 위치 1건, 출처 주장 6건, 이름 겹침 5건, 흐리던 설명 문장 10건을 고쳤다."
added: 2026-12-02
---

:::statement
구간은 [[interval]]의 것이고, 실함수와 그 합·상수배·상수함수는 [[real-valued-function]]의 것이다. 리만 적분과 적분 변수의 약속은 [[riemann-integral]]의 것이고, "$\alpha$와 $\beta$ 사이에 있다", "$\alpha$와 $\beta$ 사이에서 적분가능", 방향 있는 적분 $\int_\alpha^\beta f$는 [[oriented-integral]]의 것이다. $n$은 자연수이고 $\mathbb{R}^n$은 [[real-function-space|실숫값 함수의 공간]]의 것이며, $x \in \mathbb{R}^n$의 $k$에서의 값은 $x_k$이다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 구간 $I$ 위의 곡선 $\gamma : I \to \mathbb{R}^n$, 그 미분계수 $\gamma'(t)$와 도함수, 곡선의 연속미분가능은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이고, 성분 함수 $\gamma_k : I \to \mathbb{R}$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 것이다. 구간에는 $\mathbb{R}$의 보통 거리의 부분공간 거리를 주고, 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 선형사상과 $L(\mathbb{R}^n, \mathbb{R}^m)$은 [[linear-map]]과 [[operator-norm|연산자 노름]]의 것이다.

**적분가능과 적분.** $I$를 구간, $\gamma : I \to \mathbb{R}^n$을 곡선, $\alpha$, $\beta$를 $I$의 원소라 하자. $\gamma$가 $\alpha$**와** $\beta$ **사이에서 적분가능**(integrable between $\alpha$ and $\beta$)하다는 것은 정확히 모든 $k \in \{1, \dots, n\}$에서 성분 함수 $\gamma_k$가 [[oriented-integral]]의 뜻으로 $\alpha$와 $\beta$ 사이에서 적분가능할 때이다. 이때 $k$에서의 값이 $\int_\alpha^\beta \gamma_k$인 $\mathbb{R}^n$의 원소([[real-function-space|(G)]])를
$$
\int_\alpha^\beta \gamma
$$
로 쓰고 $\gamma$의 $\alpha$에서 $\beta$까지의 **적분**(integral)이라 한다. $\gamma$가 $\alpha$와 $\beta$ 사이에서 적분가능하지 않으면 $\int_\alpha^\beta \gamma$를 정의하지 않는다. 실함수의 방향 있는 적분과 같은 기호를 쓰지만, 값이 $\mathbb{R}^n$에 있는 곡선에서는 이 뜻이다. $\int_\alpha^\beta \gamma$를 $\int_\alpha^\beta \gamma(t)\,dt$로도 쓰고, 적분 변수의 약속은 [[riemann-integral]]의 것과 같다. 곧 $I$의 각 원소 $t$에서 정해지는 $\mathbb{R}^n$의 원소의 식을 써서 "$\int_\alpha^\beta (t\text{에 대한 식})\,dt$"라 쓰면, [[recursion-theorem|재귀 정리]]의 (1)에 의해 $t$에서의 값이 그 식인 곡선 $I \to \mathbb{R}^n$의 적분을 뜻한다. $a < b$이고 $I = [a, b]$일 때 "$\gamma$가 적분가능하다"는 $a$와 $b$ 사이에서 적분가능하다는 뜻이다.

다음이 성립한다. 아래에서 $I$는 구간, $\gamma, \eta : I \to \mathbb{R}^n$은 곡선이고 $\alpha$, $\beta$는 $I$의 원소이다.

1. (성분과 끝점) $\gamma$가 $\alpha$와 $\beta$ 사이에서 적분가능하면 모든 $k$에서 $\bigl(\int_\alpha^\beta \gamma\bigr)_k = \int_\alpha^\beta \gamma_k$이다. $\gamma$가 $\alpha$와 $\beta$ 사이에서 적분가능한 것은 정확히 $\beta$와 $\alpha$ 사이에서 적분가능할 때이고, 그때 $\int_\alpha^\beta \gamma = -\int_\beta^\alpha \gamma$이다. 모든 곡선 $\gamma$는 $\alpha$와 $\alpha$ 사이에서 적분가능하고 $\int_\alpha^\alpha \gamma = 0_{\mathbb{R}^n}$이다.
2. (연속이면 적분가능, 사이의 값만으로 정해진다)
   - (i) $\gamma$가 연속이면 $\gamma$는 $I$의 어느 두 점 사이에서도 적분가능하다.
   - (ii) $J$가 구간이고 $\zeta : J \to \mathbb{R}^n$이 곡선이며 $\alpha$, $\beta$가 $I \cap J$의 원소라 하자. $\alpha$와 $\beta$ 사이에 있는 모든 $t$에서 $\gamma(t) = \zeta(t)$이면, $\gamma$가 $\alpha$와 $\beta$ 사이에서 적분가능한 것은 정확히 $\zeta$가 그럴 때이고, 그때 $\int_\alpha^\beta \gamma = \int_\alpha^\beta \zeta$이다.
3. (선형성과 상수) $\gamma$와 $\eta$가 $\alpha$와 $\beta$ 사이에서 적분가능하고 $c$가 실수이면, $\gamma + \eta$와 $c\gamma$도 그렇고
   $$
   \begin{aligned}
   \int_\alpha^\beta (\gamma + \eta) &= \int_\alpha^\beta \gamma + \int_\alpha^\beta \eta, \\
   \int_\alpha^\beta c\gamma &= c\int_\alpha^\beta \gamma
   \end{aligned}
   $$
   이다. 또 $u : I \to \mathbb{R}$가 $\alpha$와 $\beta$ 사이에서 적분가능하고 $v \in \mathbb{R}^n$이면, $t$에서의 값이 $u(t)v$인 곡선은 $\alpha$와 $\beta$ 사이에서 적분가능하고 $\int_\alpha^\beta u(t)v\,dt = \bigl(\int_\alpha^\beta u\bigr)v$이다. 특히 $\int_\alpha^\beta v\,dt = (\beta - \alpha)v$이다. $n = 1$이면 $t$에서의 값이 $u(t)e_1$인 곡선이 $\alpha$와 $\beta$ 사이에서 적분가능한 것은 정확히 $u$가 그럴 때이다.
4. (세 점) $\gamma$가 $I$의 어느 두 점 사이에서도 적분가능하면(예컨대 $\gamma$가 연속이면), $I$의 원소 $\alpha$, $\beta$, $\sigma$에서(순서와 같음은 아무래도 좋다)
   $$
   \int_\alpha^\sigma \gamma = \int_\alpha^\beta \gamma + \int_\beta^\sigma \gamma
   $$
   이다.
5. (미적분의 기본정리)
   - (i) $\gamma$가 연속이고 $p \in I$이면, $x$에서의 값이 $\int_p^x \gamma$인 곡선 $I \to \mathbb{R}^n$은 연속미분가능하고, 그 도함수는 $\gamma$이며, $p$에서의 값은 $0_{\mathbb{R}^n}$이다.
   - (ii) $\varphi : I \to \mathbb{R}^n$이 $I$에서 미분가능하고 도함수 $\varphi'$이 $\alpha$와 $\beta$ 사이에서 적분가능하면 $\int_\alpha^\beta \varphi' = \varphi(\beta) - \varphi(\alpha)$이다. 특히 $\varphi$가 연속미분가능하면 이 식이 $I$의 모든 원소 $\alpha$, $\beta$에서 성립한다.
6. (선형사상과 내적) $\gamma$가 연속이라 하자.
   - (i) $m$이 자연수이고 $T \in L(\mathbb{R}^n, \mathbb{R}^m)$이면 곡선 $T \circ \gamma : I \to \mathbb{R}^m$은 연속이고 $\int_\alpha^\beta T \circ \gamma = T\bigl(\int_\alpha^\beta \gamma\bigr)$이다.
   - (ii) $v \in \mathbb{R}^n$이면 $t$에서의 값이 $\langle v, \gamma(t) \rangle$인 실함수는 연속이고
     $$
     \int_\alpha^\beta \langle v, \gamma(t) \rangle\,dt = \Bigl\langle v, \int_\alpha^\beta \gamma \Bigr\rangle
     $$
     이다.
7. (노름의 어림) $\gamma$가 연속이면 $t$에서의 값이 $\lVert \gamma(t) \rVert$인 실함수는 연속이고
   $$
   \Bigl\lVert \int_\alpha^\beta \gamma \Bigr\rVert \le \Bigl| \int_\alpha^\beta \lVert \gamma(t) \rVert\,dt \Bigr|
   $$
   이다. 이에 더해 실수 $M$이 $\alpha$와 $\beta$ 사이에 있는 모든 $t$에서 $\lVert \gamma(t) \rVert \le M$을 만족하면 $\bigl\lVert \int_\alpha^\beta \gamma \bigr\rVert \le M|\beta - \alpha|$이다.
:::

:::english
Intervals are those of the entry on intervals, and real-valued functions with their sums, constant multiples and constant functions are those of the entry on real-valued functions. The Riemann integral and the convention on the variable of integration are those of the entry on the Riemann integral, and "between $\alpha$ and $\beta$", "integrable between $\alpha$ and $\beta$" and the oriented integral $\int_\alpha^\beta f$ are those of the entry on the oriented integral. $n$ is a natural number, $\mathbb{R}^n$ is as in the entry on spaces of real-valued functions, and the value of $x \in \mathbb{R}^n$ at $k$ is $x_k$. $\mathbb{R}^n$ carries the standard inner product $\langle \cdot, \cdot \rangle$, its norm $\lVert \cdot \rVert$ and the euclidean metric. Curves $\gamma : I \to \mathbb{R}^n$ on an interval $I$, their derivatives $\gamma'(t)$ and derivative functions, and continuous differentiability of curves are those of the entry on derivatives of curves and the mean value inequality, and the component functions $\gamma_k : I \to \mathbb{R}$ are those of the entry on continuity of $\mathbb{R}^m$-valued functions. Intervals carry the subspace metric of the usual metric of $\mathbb{R}$, and continuity is that of the entry on continuous maps between topological spaces. Linear maps and $L(\mathbb{R}^n, \mathbb{R}^m)$ are those of the entries on linear maps and on the operator norm.

**Integrability and the integral.** Let $I$ be an interval, $\gamma : I \to \mathbb{R}^n$ a curve, and $\alpha$, $\beta$ elements of $I$. $\gamma$ is **integrable between $\alpha$ and $\beta$** exactly when every component function $\gamma_k$, $k \in \{1, \dots, n\}$, is integrable between $\alpha$ and $\beta$ in the sense of the entry on the oriented integral. In that case the element of $\mathbb{R}^n$ whose value at $k$ is $\int_\alpha^\beta \gamma_k$ is written
$$
\int_\alpha^\beta \gamma
$$
and called the **integral** of $\gamma$ from $\alpha$ to $\beta$. If $\gamma$ is not integrable between $\alpha$ and $\beta$, $\int_\alpha^\beta \gamma$ is not defined. The same symbol as for the oriented integral of a real-valued function is used, but for a curve with values in $\mathbb{R}^n$ it has this meaning. We also write $\int_\alpha^\beta \gamma$ as $\int_\alpha^\beta \gamma(t)\,dt$, with the same convention on the variable of integration as in the entry on the Riemann integral: writing "$\int_\alpha^\beta (\text{an expression in } t)\,dt$" with an element of $\mathbb{R}^n$ determined at each element $t$ of $I$ means the integral of the curve $I \to \mathbb{R}^n$ whose value at $t$ is that expression, defined by item (1) of the recursion theorem. When $a < b$ and $I = [a, b]$, "$\gamma$ is integrable" means that it is integrable between $a$ and $b$.

The following hold. Below, $I$ is an interval, $\gamma, \eta : I \to \mathbb{R}^n$ are curves, and $\alpha$, $\beta$ are elements of $I$.

1. (Components and endpoints) If $\gamma$ is integrable between $\alpha$ and $\beta$, then $\bigl(\int_\alpha^\beta \gamma\bigr)_k = \int_\alpha^\beta \gamma_k$ for every $k$. $\gamma$ is integrable between $\alpha$ and $\beta$ exactly when it is integrable between $\beta$ and $\alpha$, and then $\int_\alpha^\beta \gamma = -\int_\beta^\alpha \gamma$. Every curve $\gamma$ is integrable between $\alpha$ and $\alpha$, and $\int_\alpha^\alpha \gamma = 0_{\mathbb{R}^n}$.
2. (Continuous curves are integrable; determined by the values in between)
   - (i) If $\gamma$ is continuous, then $\gamma$ is integrable between any two points of $I$.
   - (ii) Let $J$ be an interval, $\zeta : J \to \mathbb{R}^n$ a curve, and $\alpha$, $\beta$ elements of $I \cap J$. If $\gamma(t) = \zeta(t)$ for every $t$ between $\alpha$ and $\beta$, then $\gamma$ is integrable between $\alpha$ and $\beta$ exactly when $\zeta$ is, and then $\int_\alpha^\beta \gamma = \int_\alpha^\beta \zeta$.
3. (Linearity and constants) If $\gamma$ and $\eta$ are integrable between $\alpha$ and $\beta$ and $c$ is a real number, then so are $\gamma + \eta$ and $c\gamma$, and
   $$
   \begin{aligned}
   \int_\alpha^\beta (\gamma + \eta) &= \int_\alpha^\beta \gamma + \int_\alpha^\beta \eta, \\
   \int_\alpha^\beta c\gamma &= c\int_\alpha^\beta \gamma.
   \end{aligned}
   $$
   Moreover, if $u : I \to \mathbb{R}$ is integrable between $\alpha$ and $\beta$ and $v \in \mathbb{R}^n$, then the curve whose value at $t$ is $u(t)v$ is integrable between $\alpha$ and $\beta$ and $\int_\alpha^\beta u(t)v\,dt = \bigl(\int_\alpha^\beta u\bigr)v$. In particular $\int_\alpha^\beta v\,dt = (\beta - \alpha)v$. If $n = 1$, the curve whose value at $t$ is $u(t)e_1$ is integrable between $\alpha$ and $\beta$ exactly when $u$ is.
4. (Three points) If $\gamma$ is integrable between any two points of $I$ (for instance, if $\gamma$ is continuous), then for elements $\alpha$, $\beta$, $\sigma$ of $I$ (in any order, possibly equal)
   $$
   \int_\alpha^\sigma \gamma = \int_\alpha^\beta \gamma + \int_\beta^\sigma \gamma.
   $$
5. (Fundamental theorem of calculus)
   - (i) If $\gamma$ is continuous and $p \in I$, then the curve $I \to \mathbb{R}^n$ whose value at $x$ is $\int_p^x \gamma$ is continuously differentiable, its derivative is $\gamma$, and its value at $p$ is $0_{\mathbb{R}^n}$.
   - (ii) If $\varphi : I \to \mathbb{R}^n$ is differentiable on $I$ and its derivative $\varphi'$ is integrable between $\alpha$ and $\beta$, then $\int_\alpha^\beta \varphi' = \varphi(\beta) - \varphi(\alpha)$. In particular, if $\varphi$ is continuously differentiable, this holds for all elements $\alpha$, $\beta$ of $I$.
6. (Linear maps and inner products) Let $\gamma$ be continuous.
   - (i) If $m$ is a natural number and $T \in L(\mathbb{R}^n, \mathbb{R}^m)$, then the curve $T \circ \gamma : I \to \mathbb{R}^m$ is continuous and $\int_\alpha^\beta T \circ \gamma = T\bigl(\int_\alpha^\beta \gamma\bigr)$.
   - (ii) If $v \in \mathbb{R}^n$, then the real-valued function whose value at $t$ is $\langle v, \gamma(t) \rangle$ is continuous and
     $$
     \int_\alpha^\beta \langle v, \gamma(t) \rangle\,dt = \Bigl\langle v, \int_\alpha^\beta \gamma \Bigr\rangle.
     $$
7. (Bounding the norm) If $\gamma$ is continuous, then the real-valued function whose value at $t$ is $\lVert \gamma(t) \rVert$ is continuous and
   $$
   \Bigl\lVert \int_\alpha^\beta \gamma \Bigr\rVert \le \Bigl| \int_\alpha^\beta \lVert \gamma(t) \rVert\,dt \Bigr|.
   $$
   Moreover, if a real number $M$ satisfies $\lVert \gamma(t) \rVert \le M$ for every $t$ between $\alpha$ and $\beta$, then $\bigl\lVert \int_\alpha^\beta \gamma \bigr\rVert \le M|\beta - \alpha|$.
:::

## 직관

곡선 $\gamma(t)$를 시각 $t$의 속도 벡터로 보면, 그 적분은 $\alpha$부터 $\beta$까지 움직인 변위입니다. 변위의 좌표 하나하나는 속도의 그 좌표를 적분한 것이므로, 성분마다 적분해 늘어놓은 것을 적분으로 정합니다. 비유의 "좌표마다 쌓는다"가 정의의 "모든 $\gamma_k$의 방향 있는 적분"이고, 모든 좌표가 쌓일 수 있어야 한다는 것이 "모든 성분이 적분가능"이라는 조건입니다. 곡선의 미분도 같은 방식으로 성분마다 정했으므로, 미적분의 기본정리 (5)는 성분마다 실함수의 기본정리를 쓴 것입니다.

성분마다 정했다고 해서 모든 성질이 성분 하나하나의 이야기로 끝나지는 않습니다. (7)은 "변위의 길이는 걸어간 길의 길이 이하"라는 말인데, 길이 $\lVert \cdot \rVert$는 모든 성분을 함께 보는 양입니다. 그래서 (7)의 증명은 성분을 따로 보지 않고, 변위 $w = \int_\alpha^\beta \gamma$ 방향의 성분 $\langle w, \gamma(t) \rangle$ 하나만 적분해 코시–슈바르츠 부등식으로 누릅니다. 이 방향을 고르면 그 성분의 적분이 정확히 $\lVert w \rVert^2$가 되기 때문입니다((6)의 (ii)). 아래 반례에서 보듯 실함수의 적분의 평균값 정리처럼 "적분 $= (\beta - \alpha) \times$ 어느 한 점의 값"이라는 등식은 곡선에서 성립하지 않을 수 있습니다.

## 성질의 증명

:::proof
"선형성 (6)"은 [[linearity-of-the-integral|적분의 선형성]]의 (6), "단조성 (6)"은 [[monotonicity-of-the-integral|적분의 단조성]]의 (6), "기본정리 1 (2)"는 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 첫째 꼴]]의 (2), "기본정리 2 (n)"은 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 둘째 꼴]]의 번호, "곡선 (n)"은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 번호, "성분 판정 (n)"은 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 번호, "일치 (3)"은 [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3)이다. $\mathbb{R}^n$의 덧셈과 스칼라배는 성분마다 한다([[real-function-space|실숫값 함수의 공간]]). $\mathbb{R}^n$의 두 원소는 모든 $k$에서 값이 같을 때 같으므로, 아래에서 두 벡터가 같음은 모든 성분이 같음으로 보인다. 실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 (K…)로 한다.

**(1).** 첫 문장은 정의이다. [[oriented-integral]]의 (1)에 의해 각 $\gamma_k$가 $\alpha$와 $\beta$ 사이에서 적분가능한 것은 정확히 $\beta$와 $\alpha$ 사이에서 적분가능할 때이므로, 정의에 의해 앞의 동치가 나온다. 그때 같은 (1)에 의해 모든 $k$에서 $\int_\alpha^\beta \gamma_k = -\int_\beta^\alpha \gamma_k$이고 오른쪽은 $-\int_\beta^\alpha \gamma$의 $k$에서의 값이다. 방향 있는 적분의 정의에 의해 모든 실함수는 $\alpha$와 $\alpha$ 사이에서 적분가능하고 그 적분은 $0$이므로, 끝 문장이 나온다.

**(2).** (i) $\gamma$가 연속이면 성분 판정 (1)에 의해 모든 $\gamma_k$가 연속이고, 일치 (3)에 의해 해석학 입문의 뜻의 연속함수이다. 기본정리 2 (4)에 의해 $\gamma_k$는 $I$의 어느 두 점 사이에서도 적분가능하다. 정의에 의해 결론이 나온다. (ii) $\alpha$와 $\beta$ 사이에 있는 모든 $t$에서 $\gamma_k(t) = \zeta_k(t)$이므로, [[oriented-integral]]의 (5)를 성분마다 쓰면 결론이 나온다.

**(3).** $(\gamma + \eta)_k = \gamma_k + \eta_k$이고 $(c\gamma)_k = c\gamma_k$이므로, 선형성 (6)을 성분마다 쓰면 앞의 두 식이 나온다. $t$에서의 값이 $u(t)v$인 곡선을 $\xi$라 하면 $\xi_k$는 실함수 $v_k u$이고, 선형성 (6)에 의해 $\alpha$와 $\beta$ 사이에서 적분가능하며 $\int_\alpha^\beta \xi_k = v_k \int_\alpha^\beta u$이다. (K1)에 의해 이것은 $\bigl(\int_\alpha^\beta u\bigr)v$의 $k$에서의 값 $\bigl(\int_\alpha^\beta u\bigr)v_k$이다. $u$가 값이 $1$인 상수함수이면 [[oriented-integral]]의 (4)에 의해 $\int_\alpha^\beta u = \beta - \alpha$이므로 $\int_\alpha^\beta v\,dt = (\beta - \alpha)v$이다. $n = 1$이면 $t$에서의 값이 $u(t)e_1$인 곡선의 하나뿐인 성분은 $u$이므로 정의에 의해 끝 문장이 나온다.

**(4).** 가정에 의해 모든 $\gamma_k$가 $I$의 어느 두 점 사이에서도 적분가능하므로, 기본정리 2 (1)에 의해 $\int_\alpha^\sigma \gamma_k = \int_\alpha^\beta \gamma_k + \int_\beta^\sigma \gamma_k$이다. 성분마다 같으므로 결론이 나온다.

**(5).** (i) (2)의 (i)에 의해 그 곡선이 정해진다. 그것을 $\Gamma$라 쓰자. (2)의 증명에서처럼 $\gamma_k$는 해석학 입문의 뜻의 연속함수이고, $\Gamma$의 $k$번째 성분 함수는 $x$에서의 값이 $\int_p^x \gamma_k$인 함수, 곧 기본정리 2의 밑점 $p$의 함수이다. 기본정리 2 (4)에 의해 이 함수는 연속미분가능하고 도함수가 $\gamma_k$이며, 기본정리 2 (6)에 의해 $p$에서의 값이 $0$이다. 곡선의 미분과 연속미분가능의 정의(곡선 항목의 머리말)에 의해 $\Gamma$는 연속미분가능하고 모든 $x$에서 $\Gamma'(x)$의 $k$에서의 값은 $\gamma_k(x)$, 곧 $\Gamma' = \gamma$이다. $\Gamma(p) = 0_{\mathbb{R}^n}$이다.

(ii) $\varphi$가 $I$에서 미분가능하므로 정의에 의해 모든 $\varphi_k$가 미분가능한 함수이고, $\varphi'$의 $k$번째 성분 함수는 $\varphi_k'$이다. $\varphi'$이 $\alpha$와 $\beta$ 사이에서 적분가능하므로 $\varphi_k'$도 그렇고, 기본정리 1 (2)에 의해 $\int_\alpha^\beta \varphi_k' = \varphi_k(\beta) - \varphi_k(\alpha)$이다. 이것은 $\varphi(\beta) - \varphi(\alpha)$의 $k$에서의 값이다. $\varphi$가 연속미분가능하면 곡선 (5)에 의해 $\varphi$는 미분가능하고 $\varphi'$이 연속이므로, (2)의 (i)에 의해 $\varphi'$은 $I$의 어느 두 점 사이에서도 적분가능하다.

**(6).** (i) [[operator-norm|연산자 노름]]의 (2)에 의해 $T$는 연속이고, [[composition-of-continuous-maps|연속함수의 합성]]에 의해 $T \circ \gamma$는 연속이다. (5)의 (i)을 밑점 $p = \alpha$에 써서 $\Gamma$를 얻자. 곡선 (3)에 의해 $T \circ \Gamma$는 모든 $t$에서 미분가능하고 $(T \circ \Gamma)'(t) = T\Gamma'(t) = T\gamma(t)$이므로, $T \circ \Gamma$는 $I$에서 미분가능하고 도함수가 연속인 $T \circ \gamma$이다. (2)의 (i)에 의해 $T \circ \gamma$는 $\alpha$와 $\beta$ 사이에서 적분가능하고, (5)의 (ii)를 $\mathbb{R}^m$ 값 곡선 $T \circ \Gamma$에 쓰면
$$
\begin{aligned}
\int_\alpha^\beta T \circ \gamma &= T\Gamma(\beta) - T\Gamma(\alpha) \\
&= T\Bigl(\int_\alpha^\beta \gamma\Bigr) - T0_{\mathbb{R}^n}
\end{aligned}
$$
이다. [[linear-map|선형사상]]은 영벡터를 영벡터로 보내므로 결론이 나온다.

(ii) 값이 $v$인 상수 곡선을 $c_v$라 하자. 곡선 (4)에 의해 $c_v$는 미분가능하고 도함수는 늘 $0_{\mathbb{R}^n}$이다. $t$에서의 값이 $\langle v, \gamma(t) \rangle$인 실함수는 성분 판정의 머리말의 $\langle c_v, \gamma \rangle$이고, 상수 곡선과 $\gamma$가 연속이므로 성분 판정 (3)에 의해 연속이다. 일치 (3)에 의해 이것은 해석학 입문의 뜻의 연속함수이다. (6)의 (i)에서처럼 밑점 $\alpha$의 $\Gamma$를 잡고 $\Phi = \langle c_v, \Gamma \rangle$라 하면, 곡선 (3)에 의해 $\Phi$는 미분가능한 함수이고
$$
\begin{aligned}
\Phi'(t) &= \langle 0_{\mathbb{R}^n}, \Gamma(t) \rangle + \langle v, \Gamma'(t) \rangle \\
&= \langle v, \gamma(t) \rangle
\end{aligned}
$$
이다([[inner-product-space|내적과 내적공간]]의 (2)). 도함수가 연속함수이므로 기본정리 2 (4)에 의해 $\alpha$와 $\beta$ 사이에서 적분가능하고, 기본정리 1 (2)에 의해 $\int_\alpha^\beta \langle v, \gamma(t) \rangle\,dt = \Phi(\beta) - \Phi(\alpha) = \langle v, \Gamma(\beta) \rangle - \langle v, 0_{\mathbb{R}^n} \rangle$이다. 내적과 내적공간의 (2)에 의해 뒤의 항은 $0$이고 $\Gamma(\beta) = \int_\alpha^\beta \gamma$이다.

**(7).** 성분 판정 (3)에 의해 $\lVert \gamma \rVert$는 연속이고, 일치 (3)에 의해 해석학 입문의 뜻의 연속함수이므로 기본정리 2 (4)에 의해 $I$의 어느 두 점 사이에서도 적분가능하다. 먼저 $\alpha \le \beta$인 경우를 보자. $w = \int_\alpha^\beta \gamma$라 하자. [[norm-in-inner-product-space|노름]]의 (2)와 (6)의 (ii)에 의해
$$
\begin{aligned}
\lVert w \rVert \lVert w \rVert &= \langle w, w \rangle \\
&= \int_\alpha^\beta \langle w, \gamma(t) \rangle\,dt
\end{aligned}
$$
이다. 모든 $t \in I$에서 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 $\langle w, \gamma(t) \rangle \le \lVert w \rVert \lVert \gamma(t) \rVert$이다. 두 변은 $t$의 연속함수이므로(오른쪽은 선형성 (6)에 의해 $\lVert \gamma \rVert$의 상수배) 단조성 (6)의 (i)과 선형성 (6)에 의해
$$
\lVert w \rVert \lVert w \rVert \le \lVert w \rVert \int_\alpha^\beta \lVert \gamma(t) \rVert\,dt
$$
이다. 또 노름의 (1)에 의해 모든 $t$에서 $0 \le \lVert \gamma(t) \rVert$이므로 단조성 (6)의 (i)과 [[oriented-integral]]의 (4)(값이 $0$인 상수함수의 적분은 $0$)에 의해 $0 \le \int_\alpha^\beta \lVert \gamma(t) \rVert\,dt$이고, [[absolute-value|절댓값]]의 정의에 의해 이 적분은 자기 절댓값과 같다. $w = 0_{\mathbb{R}^n}$이면 노름의 (1)에 의해 결론의 왼쪽은 $0$이므로 결론이 성립한다. $w \ne 0_{\mathbb{R}^n}$이면 노름의 (1)에 의해 $0 < \lVert w \rVert$이고, [[order-properties-of-reals|실수의 순서의 성질]]의 (6)의 (iv)에 의해 위 부등식의 양변을 $\lVert w \rVert$로 나눌 수 있어 $\lVert w \rVert \le \int_\alpha^\beta \lVert \gamma(t) \rVert\,dt$이다.

$\beta < \alpha$이면 (1)에 의해 $\int_\alpha^\beta \gamma = -\int_\beta^\alpha \gamma$이고 노름의 (3)에 의해 두 벡터의 노름은 같다. 앞 경우를 $\beta \le \alpha$에 쓰면 그 노름은 $\int_\beta^\alpha \lVert \gamma(t) \rVert\,dt$ 이하이고, [[oriented-integral]]의 (1)과 절댓값의 성질에 의해 이 수는 $\bigl|-\int_\beta^\alpha \lVert \gamma(t) \rVert\,dt\bigr| = \bigl|\int_\alpha^\beta \lVert \gamma(t) \rVert\,dt\bigr|$이다.

끝 문장: $\alpha$는 $\alpha$와 $\beta$ 사이에 있으므로 $0 \le \lVert \gamma(\alpha) \rVert \le M$이고 $0 \le M$이다. $\alpha$와 $\beta$ 사이의 모든 $t$에서 $\bigl|\lVert \gamma(t) \rVert - 0\bigr| = \lVert \gamma(t) \rVert \le M$이므로 [[oriented-integral]]의 (3)을 $k = 0$, $\varepsilon = M$으로 쓰면 $\bigl|\int_\alpha^\beta \lVert \gamma(t) \rVert\,dt\bigr| \le M|\beta - \alpha|$이다. 앞에서 보인 부등식과 합치면 결론이 나온다. $\blacksquare$
:::

## 예시와 반례

:::example[노름이 다항식이 되는 평면의 곡선]
$\gamma : [0, 1] \to \mathbb{R}^2$를 $\gamma(t) = (2t, tt - 1)$로 둡시다. 두 성분은 거듭제곱 함수의 일차결합이므로 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)과 [[linearity-of-the-integral|적분의 선형성]]의 (6)에 의해 $0$과 $1$ 사이에서 적분가능하고, 성분마다 계산하면
$$
\int_0^1 \gamma = \Bigl(1,\ \tfrac{1}{3} - 1\Bigr) = \Bigl(1,\ -\tfrac{2}{3}\Bigr)
$$
입니다. (1)에 의해 거꾸로 적분하면 $\int_1^0 \gamma = \bigl(-1, \tfrac{2}{3}\bigr)$입니다.

이 곡선은 노름이 깔끔합니다. $\lVert \gamma(t) \rVert^2 = 4tt + (tt - 1)^2 = (tt + 1)^2$이고 $0 \le tt + 1$이므로 $\lVert \gamma(t) \rVert = tt + 1$입니다([[norm-in-inner-product-space|노름]]의 (2)와 (8)). $\gamma$는 성분이 연속이므로 연속이고, 그래서 (7)의 오른쪽은 $\int_0^1 (tt + 1)\,dt = \tfrac{4}{3}$이고, 왼쪽은 $\bigl\lVert \bigl(1, -\tfrac{2}{3}\bigr) \bigr\rVert = \sqrt{1 + \tfrac{4}{9}} = \tfrac{\sqrt{13}}{3}$입니다. $13 < 16$이므로 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{13} < 4$이고, (7)의 부등식 $\tfrac{\sqrt{13}}{3} \le \tfrac{4}{3}$이 등호 없이 성립합니다.
:::

:::counterexample[적분이 영벡터인데 값은 영벡터가 되지 않는 곡선]
$\gamma : [0, 1] \to \mathbb{R}^2$를 $\gamma(t) = (2t - 1,\ 6tt - 6t + 1)$로 둡시다. 앞 예시와 같이 원시함수와 거듭제곱의 적분의 (3)과 적분의 선형성의 (6)으로 성분마다 적분하면 $\int_0^1 (2t - 1)\,dt = 1 - 1 = 0$이고 $\int_0^1 (6tt - 6t + 1)\,dt = 2 - 3 + 1 = 0$이므로 $\int_0^1 \gamma = 0_{\mathbb{R}^2}$입니다.

그런데 $\gamma(c) = 0_{\mathbb{R}^2}$인 $c \in [0, 1]$은 없습니다. 첫째 성분이 $0$인 것은 $c = \tfrac{1}{2}$일 때뿐이고, 그때 둘째 성분은 $\tfrac{6}{4} - 3 + 1 = -\tfrac{1}{2}$입니다. 그래서 실함수의 [[mean-value-theorem-for-integrals|적분의 평균값 정리]]의 등식을 곡선에 옮긴 "$\int_0^1 \gamma = (1 - 0)\gamma(c)$인 $c \in [0, 1]$가 있다"는 이 곡선에서 성립하지 않습니다. (7)의 부등식 $0 \le \int_0^1 \lVert \gamma(t) \rVert\,dt$는 물론 성립합니다.
:::

## 확인 질문

:::check[곡선 $\gamma(t) = (t, tt, ttt)$의 $-1$부터 $1$까지의 적분은 무엇인가?]
[[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)으로 성분마다 계산하면 $\int_{-1}^{1} t\,dt = \tfrac{1 - 1}{2} = 0$, $\int_{-1}^{1} tt\,dt = \tfrac{1 - (-1)}{3} = \tfrac{2}{3}$, $\int_{-1}^{1} ttt\,dt = \tfrac{1 - 1}{4} = 0$입니다. 따라서 $\int_{-1}^{1} \gamma = \bigl(0, \tfrac{2}{3}, 0\bigr)$입니다.
:::

:::check[연속인 곡선 $\gamma : \mathbb{R} \to \mathbb{R}^3$가 모든 $t$에서 $\lVert \gamma(t) \rVert \le 3$이면 $\int_2^{-1} \gamma$의 노름은 얼마 이하인가?]
(7)의 끝 문장을 $\alpha = 2$, $\beta = -1$, $M = 3$으로 쓰면 $\bigl\lVert \int_2^{-1} \gamma \bigr\rVert \le 3\,|{-1} - 2| = 9$입니다. 적분의 방향이 거꾸로여도 어림에는 $|\beta - \alpha|$가 들어갑니다.
:::
