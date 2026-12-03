---
title: 연립 1계 미분방정식과 그 해
title_en: Systems of First-Order Differential Equations and Their Solutions
aliases: [연립 1계 상미분방정식, 연립 미분방정식의 해, 연립 방정식의 초깃값 문제, 상태 변수, system of first-order ODEs, solution of a system, initial value problem for a system]
kind: definition
field: ordinary-differential-equations
msc: ["34A12", "34A34"]
level: undergrad
summary: "곱집합 ℝ × ℝⁿ 의 부분집합 D 위의 함수 F : D → ℝⁿ 로 연립 1계 미분방정식 x′ = F(t, x) 를 정하고, 구간 위의 곡선이 그 해이거나 초깃값 문제 x(t₀) = x₀ 의 해라는 것을 정의한다. F 가 연속이면 해인 것이 적분방정식을 만족하는 연속 곡선인 것과 같다는 것, 해의 제한, 정의역 바꾸기, 그리고 n = 1 일 때 거리공간과 완비성 강의의 한 변수 초깃값 문제와 해가 하나씩 맞는다는 것을 진술한다."
requires: [set, subset, function, cartesian-product, function-composition, adding-or-removing-an-element, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, real-valued-function, derivative, real-function-space, vector-space-basic-properties, standard-basis, metric-space, metric-space-examples, topology-examples, metric-subspace-topology, max-metric-and-product-topology, continuous-map, continuity-in-metric-spaces, composition-of-continuous-maps, subspace-and-continuity, lipschitz-map, euclidean-metric-on-rn, continuity-of-maps-into-rn, rn-identifications-and-concatenation, curves-and-mean-value-inequality, continuous-function-on-a-rectangle, initial-value-problem-and-integral-equation, open-ball, integral-of-vector-valued-function, compact-space, closed-interval-is-compact, heine-borel-in-rn, product-of-compact-spaces, continuous-image-of-compact, extreme-value-theorem-for-compact-spaces, norm-in-inner-product-space]
sources:
  - ref: lebl-diffyqs
    loc: "3.1절 Introduction to systems of ODEs, 3.1.1소절 Systems (pp.119–120), Example 3.1.1 (p.120); 3.1.5소절 Picard's theorem 의 식 (3.1) (p.124); 3.1.6소절 연습문제 3.1.2 (p.125); 3.3절 Linear systems of ODEs 의 첫 문단 (p.136)"
    checked: original
    note: "출처 3.1.1소절(pp.119–120)은 연립 1계 방정식 x₁′ = g₁(x₁, x₂, x₃, t), … 의 해를 '세 함수 x₁(t), x₂(t), x₃(t) 의 모임'으로, 초기 조건을 한 시각 t 에서 x₁, x₂, x₃ 의 값을 주는 것으로 설명하고, 3.1.5소절(p.124)의 식 (3.1)에서 일반형 x_j′ = F_j(x₁, …, x_n, t) 를 적는다. 출처는 독립 변수 t 를 마지막 자리에 쓰고, 이 항목은 F(t, x) 로 처음 자리에 쓴다. 출처 3.3절(p.136)은 해를 '벡터 방정식을 만족하는 벡터값 함수'라고 적는다. 이 항목은 F 의 정의역을 ℝ × ℝⁿ 의 부분집합 D 로 두고 해를 구간 위의 곡선으로 정한다. 예시 '해를 대입해 확인하는 평면의 연립 방정식'은 둘째 식 x₂′ = 1 이 다른 변수 없이 풀리는 연립이라는 점에서 출처 Example 3.1.1(p.120, 첫째 식 y₁′ = y₁ 을 먼저 풀고 둘째 식에 넣는 연립)과 같은 꼴이고, 출처 연습문제 3.1.2(p.125, x₁′ = x₂ − x₁ + t, x₂′ = x₂ 에서 둘째 식을 먼저 푼다)도 같은 꼴이다."
  - ref: teschl-ode-dynamical-systems
    loc: "1.2절 Classification of differential equations, 식 (1.14), (1.16) (pp.6–7); 2.2절 The basic existence and uniqueness result, 식 (2.10), (2.11) (p.36)"
    checked: original
    note: "출처는 f 의 정의역을 ℝ^{n+1} 의 열린 부분집합 U 로 두고 f ∈ C(U, ℝⁿ) 인 초깃값 문제 ẋ = f(t, x), x(t₀) = x₀ 를 (2.10)(p.36)으로 적는다. 이 사이트는 정의역을 곱집합 ℝ × ℝⁿ 의 부분집합 D 로 두고 정의에서는 D 가 열린집합이라는 것도 F 의 연속도 요구하지 않는다. 출처의 해는 (1.14)(p.6)에서 연속미분가능한 함수 φ ∈ C^k(I) 로 정의되고, 이 항목은 미분가능만 요구한 뒤 F 가 연속이면 해가 저절로 연속미분가능하다는 것을 (2)의 (iii)으로 보인다. 출처는 (2.10)이 적분방정식 (2.11)과 같다는 것을 '양변을 t 로 적분하면' 한 문장으로 적고(p.36), 이 항목의 (2)의 (ii)가 그 동치를 미적분의 기본정리 두 꼴로 증명한다."
  - ref: lebl-basic-analysis
    loc: "6.3.1절 First order ordinary differential equation (p.246)"
    checked: original
    note: "출처 6.3.1절(p.246)은 한 변수 방정식 y′ = F(x, y) 와 그 해만 다룬다. 이 항목의 (4)는 그 한 변수 방정식을 다룬 이 사이트의 항목 initial-value-problem-and-integral-equation 의 해와 n = 1 인 연립 방정식의 해가 하나씩 맞는다는 것을 보인다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인((5)(ii) 증명이 선택 없이 되는지 통독). 자기 검토에서 거짓 문장 1건, 위치 1건, 출처 주장 6건, 이름 겹침 5건, 흐리던 설명 문장 10건을 고쳤다."
added: 2026-12-02
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$은 [[real-function-space|실숫값 함수의 공간]]의 것이며, $x \in \mathbb{R}^n$의 $k$에서의 값은 $x_k$이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|유클리드 거리]] $\lVert x - y \rVert$를 준다. 곱집합 $\mathbb{R} \times \mathbb{R}^n$에는 $\mathbb{R}$의 보통 거리와 $\mathbb{R}^n$의 유클리드 거리로 만든 최대 거리
$$
\begin{aligned}
&d((t, x), (s, y)) \\
&\quad = \max\{|t - s|,\ \lVert x - y \rVert\}
\end{aligned}
$$
([[metric-space-examples]]의 (4))를 주고, 그 부분집합에는 부분공간 거리(같은 항목의 (3))를 주며, 거리공간에는 늘 거리위상을 준다. [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (1)에 의해 이 위상은 두 거리위상의 곱위상이다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이고, 함수 $F : D \to \mathbb{R}^n$의 성분 함수 $F_k$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 것이다. 구간 $I'$ 위의 곡선, 곡선의 미분계수 $\varphi'(t)$와 도함수, 연속미분가능은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이고, 곡선의 적분은 [[integral-of-vector-valued-function|벡터값 함수의 적분]]의 것이다.

**연립 1계 미분방정식.** $D \subseteq \mathbb{R} \times \mathbb{R}^n$이고 $F : D \to \mathbb{R}^n$가 함수라 하자. $F$의 $(t, x)$에서의 값을 $F(t, x)$로 쓴다. 이 $F$로 정한 **연립 1계 미분방정식**(system of first-order differential equations)을
$$
x' = F(t, x)
$$
로 쓰고, 성분으로는 $k \in \{1, \dots, n\}$마다 $x_k' = F_k(t, x_1, \dots, x_n)$으로 쓴다. 이 식은 문제를 적는 관습적인 꼴이고, 글자 $x$는 찾는 곡선의 이름일 뿐이다. 첫째 자리 $t$를 **독립 변수**(independent variable), 둘째 자리 $x$를 **상태 변수**(state variable)라 부른다.

**해와 초깃값 문제.** $I'$이 구간이고 $\varphi : I' \to \mathbb{R}^n$이 곡선이라 하자. $\varphi$가 $I'$ 위에서 $x' = F(t, x)$의 **해**(solution)라는 것은 정확히 다음 둘이 모두 성립할 때이다.

- (a) 모든 $t \in I'$에서 $(t, \varphi(t)) \in D$이다.
- (b) $\varphi$는 $I'$에서 미분가능하고, 모든 $t \in I'$에서 $\varphi'(t) = F(t, \varphi(t))$이다.

$t_0$이 실수이고 $x_0 \in \mathbb{R}^n$이면, $\varphi$가 $I'$ 위에서 **초깃값 문제**(initial value problem)
$$
x' = F(t, x), \qquad x(t_0) = x_0
$$
의 **해**라는 것은 정확히 $t_0 \in I'$이고, $\varphi$가 $I'$ 위에서 $x' = F(t, x)$의 해이며, (c) $\varphi(t_0) = x_0$일 때이다. "초깃값 문제의 해"는 한 변수 방정식에 대한 [[initial-value-problem-and-integral-equation|초깃값 문제와 적분방정식]]의 것과 같은 낱말이고, 두 뜻은 아래 (4)로 맞는다.

다음이 성립한다. 아래에서 $D \subseteq \mathbb{R} \times \mathbb{R}^n$, $F : D \to \mathbb{R}^n$, $I'$은 구간, $\varphi : I' \to \mathbb{R}^n$은 곡선이다.

1. (성분으로 쓰기) $\varphi$가 $I'$ 위에서 $x' = F(t, x)$의 해인 것은 정확히 (a)가 성립하고, 모든 $k \in \{1, \dots, n\}$에서 $\varphi_k$가 미분가능한 함수이며 모든 $t \in I'$에서 $\varphi_k'(t) = F_k(t, \varphi(t))$일 때이다. 초깃값 문제 $x' = F(t, x)$, $x(t_0) = x_0$이 어느 구간 위에서 해를 가지면 $(t_0, x_0) \in D$이다.
2. (적분방정식) $F$가 연속이라 하자.
   - (i) (그래프를 넣은 곡선) $\varphi$가 연속이고 (a)를 만족하면, $t$에서의 값이 $(t, \varphi(t))$인 함수 $I' \to D$는 연속이고, $t$에서의 값이 $F(t, \varphi(t))$인 곡선 $G : I' \to \mathbb{R}^n$은 연속이다. 따라서 $G$는 $I'$의 어느 두 점 사이에서도 적분가능하다. 또 $a < b$이고 $[a, b] \subseteq I'$이면 그래프의 조각 $\{(t, \varphi(t)) : t \in [a, b]\}$는 $D$의 콤팩트 부분집합이다.
   - (ii) $t_0 \in I'$이고 $x_0 \in \mathbb{R}^n$이라 하자. $\varphi$가 $I'$ 위에서 초깃값 문제 $x' = F(t, x)$, $x(t_0) = x_0$의 해인 것은 정확히 (a)가 성립하고, $\varphi$가 연속이며, 모든 $t \in I'$에서
     $$
     \begin{aligned}
     \varphi(t) &= x_0 \\
     &\quad + \int_{t_0}^{t} F(s, \varphi(s))\,ds
     \end{aligned}
     $$
     일 때이다. 이 식을 이 초깃값 문제의 **적분방정식**(integral equation)이라 한다.
   - (iii) $\varphi$가 $I'$ 위에서 $x' = F(t, x)$의 해이면 $\varphi$는 연속미분가능하고 $\varphi' = G$이다.
3. (제한과 정의역 바꾸기)
   - (i) $\varphi$가 $I'$ 위에서 초깃값 문제 $x' = F(t, x)$, $x(t_0) = x_0$의 해이고 $I''$이 구간이며 $I'' \subseteq I'$, $t_0 \in I''$이면, 제한 $\varphi|_{I''}$은 $I''$ 위에서 같은 초깃값 문제의 해이다. 초깃값을 떼고 $x' = F(t, x)$의 해에 대해서도($t_0$ 없이) 같다.
   - (ii) $D_1 \subseteq D$이고 $F_1 = F|_{D_1}$이라 하자. $\varphi$가 $I'$ 위에서 $x' = F_1(t, x)$의 해인 것은 정확히 $\varphi$가 $I'$ 위에서 $x' = F(t, x)$의 해이고 모든 $t \in I'$에서 $(t, \varphi(t)) \in D_1$일 때이다. 초깃값 문제의 해에 대해서도 같다. $F$가 연속이면 $F_1$도 연속이다.
4. ($n = 1$과 한 변수 방정식) $I$, $J$가 구간이고 $F : I \times J \to \mathbb{R}$가 [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 뜻으로 연속이라 하자. $\mathbb{R}^1$의 표준기저는 $e_1$ 하나이다. 부분집합
   $$
   \check{D} = \{(t, ye_1) : t \in I,\ y \in J\}
   $$
   $\subseteq \mathbb{R} \times \mathbb{R}^1$과, $(t, x) \in \check{D}$에서의 값이 $F(t, x_1)e_1$인 함수 $\check{F} : \check{D} \to \mathbb{R}^1$을 정한다. 실함수 $f : I' \to \mathbb{R}$에 대하여 $t$에서의 값이 $f(t)e_1$인 곡선 $I' \to \mathbb{R}^1$을 $\check{f}$로 쓴다. 기호 $\check{D}$, $\check{F}$, $\check{f}$는 이 뜻으로 쓴다.
   - (i) $(t, x) \in \check{D}$이면 $(t, x_1) \in I \times J$이므로 $\check{F}$가 정해지고, $\check{F}$는 연속이다.
   - (ii) $I' \subseteq I$이고 $c \in I'$이며 $y_0$이 실수라 하자. 실함수 $f : I' \to \mathbb{R}$가 $I'$ 위에서 [[initial-value-problem-and-integral-equation|초깃값 문제와 적분방정식]]의 초깃값 문제 $y' = F(x, y)$, $y(c) = y_0$의 해인 것은 정확히 $\check{f}$가 $I'$ 위에서 초깃값 문제 $x' = \check{F}(t, x)$, $x(c) = y_0e_1$의 해일 때이다.
   - (iii) $c$가 실수이고 $y_0$이 실수이며 곡선 $\psi : I' \to \mathbb{R}^1$이 $I'$ 위에서 초깃값 문제 $x' = \check{F}(t, x)$, $x(c) = y_0e_1$의 해이면, $I' \subseteq I$이고, $t$에서의 값이 $\psi(t)_1$인 실함수 $f$는 $I'$ 위에서 $y' = F(x, y)$, $y(c) = y_0$의 해이며 $\psi = \check{f}$이다. $\psi = \check{g}$인 실함수 $g$는 이 $f$뿐이다. 따라서 두 초깃값 문제의 해는 $f$와 $\check{f}$로 하나씩 맞는다.
5. (시각의 닫힌구간과 닫힌 공의 곱) $t_0$이 실수, $x_0 \in \mathbb{R}^n$이고 $a$, $b$가 양수이며 $R = [t_0 - a, t_0 + a] \times C(x_0, b)$라 하자. 여기서 $C(x_0, b)$는 $\mathbb{R}^n$의 닫힌 공([[open-ball]])이다. 그러면 $R$은 $\mathbb{R} \times \mathbb{R}^n$의 콤팩트 부분집합이고, $a = b$이면 $R$은 $(\mathbb{R} \times \mathbb{R}^n, d)$의 닫힌 공 $C((t_0, x_0), a)$이다. $R \subseteq D$이면 $R$은 $D$의 콤팩트 부분집합이다. 또 $F$가 연속이고 $K$가 $D$의 콤팩트 부분집합이면 $K$의 모든 점에서 $\lVert F(t, x) \rVert \le M$인 실수 $M \ge 0$이 있다. 특히 $R \subseteq D$이면 $R$ 위에서 그런 $M$이 있다.
:::

:::english
$n$ is a natural number, $\mathbb{R}^n$ is as in the entry on spaces of real-valued functions, and the value of $x \in \mathbb{R}^n$ at $k$ is $x_k$. $\mathbb{R}^n$ carries the euclidean metric $\lVert x - y \rVert$. The product $\mathbb{R} \times \mathbb{R}^n$ carries the max metric
$$
\begin{aligned}
&d((t, x), (s, y)) \\
&\quad = \max\{|t - s|,\ \lVert x - y \rVert\}
\end{aligned}
$$
built from the usual metric of $\mathbb{R}$ and the euclidean metric of $\mathbb{R}^n$, its subsets carry the subspace metric, and metric spaces always carry the metric topology. By item (1) of the entry on the max metric and the product topology, this topology is the product of the two metric topologies. Continuity is that of the entry on continuous maps between topological spaces, and the component functions $F_k$ of a function $F : D \to \mathbb{R}^n$ are those of the entry on continuity of $\mathbb{R}^m$-valued functions. Curves on an interval $I'$, their derivatives $\varphi'(t)$ and derivative functions, and continuous differentiability are those of the entry on derivatives of curves and the mean value inequality, and integrals of curves are those of the entry on the integral of a vector-valued function.

**Systems of first-order differential equations.** Let $D \subseteq \mathbb{R} \times \mathbb{R}^n$ and let $F : D \to \mathbb{R}^n$ be a function. The value of $F$ at $(t, x)$ is written $F(t, x)$. The **system of first-order differential equations** given by $F$ is written
$$
x' = F(t, x),
$$
or in components $x_k' = F_k(t, x_1, \dots, x_n)$ for $k \in \{1, \dots, n\}$. This is the customary way of writing the problem, and the letter $x$ merely names the unknown curve. The first slot $t$ is called the **independent variable** and the second slot $x$ the **state variable**.

**Solutions and initial value problems.** Let $I'$ be an interval and $\varphi : I' \to \mathbb{R}^n$ a curve. $\varphi$ is a **solution** of $x' = F(t, x)$ on $I'$ exactly when both of the following hold.

- (a) $(t, \varphi(t)) \in D$ for every $t \in I'$.
- (b) $\varphi$ is differentiable on $I'$ and $\varphi'(t) = F(t, \varphi(t))$ for every $t \in I'$.

If $t_0$ is a real number and $x_0 \in \mathbb{R}^n$, then $\varphi$ is a **solution** on $I'$ of the **initial value problem**
$$
x' = F(t, x), \qquad x(t_0) = x_0
$$
exactly when $t_0 \in I'$, $\varphi$ is a solution of $x' = F(t, x)$ on $I'$, and (c) $\varphi(t_0) = x_0$. "Solution of an initial value problem" is the same phrase as in the entry on initial value problems and the integral equation for a single equation, and item (4) below shows that the two meanings match.

The following hold. Below, $D \subseteq \mathbb{R} \times \mathbb{R}^n$, $F : D \to \mathbb{R}^n$, $I'$ is an interval, and $\varphi : I' \to \mathbb{R}^n$ is a curve.

1. (In components) $\varphi$ is a solution of $x' = F(t, x)$ on $I'$ exactly when (a) holds and, for every $k \in \{1, \dots, n\}$, $\varphi_k$ is a differentiable function with $\varphi_k'(t) = F_k(t, \varphi(t))$ for every $t \in I'$. If the initial value problem $x' = F(t, x)$, $x(t_0) = x_0$ has a solution on some interval, then $(t_0, x_0) \in D$.
2. (The integral equation) Let $F$ be continuous.
   - (i) (Inserting the graph) If $\varphi$ is continuous and satisfies (a), then the function $I' \to D$ whose value at $t$ is $(t, \varphi(t))$ is continuous, and the curve $G : I' \to \mathbb{R}^n$ whose value at $t$ is $F(t, \varphi(t))$ is continuous. Hence $G$ is integrable between any two points of $I'$. Moreover, if $a < b$ and $[a, b] \subseteq I'$, the piece of the graph $\{(t, \varphi(t)) : t \in [a, b]\}$ is a compact subset of $D$.
   - (ii) Let $t_0 \in I'$ and $x_0 \in \mathbb{R}^n$. $\varphi$ is a solution on $I'$ of the initial value problem $x' = F(t, x)$, $x(t_0) = x_0$ exactly when (a) holds, $\varphi$ is continuous, and for every $t \in I'$
     $$
     \begin{aligned}
     \varphi(t) &= x_0 \\
     &\quad + \int_{t_0}^{t} F(s, \varphi(s))\,ds.
     \end{aligned}
     $$
     This equation is called the **integral equation** of the initial value problem.
   - (iii) If $\varphi$ is a solution of $x' = F(t, x)$ on $I'$, then $\varphi$ is continuously differentiable and $\varphi' = G$.
3. (Restriction and changing the domain)
   - (i) If $\varphi$ is a solution on $I'$ of the initial value problem $x' = F(t, x)$, $x(t_0) = x_0$, and $I''$ is an interval with $I'' \subseteq I'$ and $t_0 \in I''$, then the restriction $\varphi|_{I''}$ is a solution on $I''$ of the same initial value problem. The same holds for solutions of $x' = F(t, x)$ without an initial value (and without $t_0$).
   - (ii) Let $D_1 \subseteq D$ and $F_1 = F|_{D_1}$. $\varphi$ is a solution of $x' = F_1(t, x)$ on $I'$ exactly when $\varphi$ is a solution of $x' = F(t, x)$ on $I'$ and $(t, \varphi(t)) \in D_1$ for every $t \in I'$. The same holds for solutions of initial value problems. If $F$ is continuous, so is $F_1$.
4. ($n = 1$ and the single equation) Let $I$, $J$ be intervals and let $F : I \times J \to \mathbb{R}$ be continuous in the sense of the entry on continuous functions on a closed rectangle. The standard basis of $\mathbb{R}^1$ consists of $e_1$ alone. Define the subset
   $$
   \check{D} = \{(t, ye_1) : t \in I,\ y \in J\}
   $$
   of $\mathbb{R} \times \mathbb{R}^1$ and the function $\check{F} : \check{D} \to \mathbb{R}^1$ whose value at $(t, x) \in \check{D}$ is $F(t, x_1)e_1$. For a real-valued function $f : I' \to \mathbb{R}$, write $\check{f}$ for the curve $I' \to \mathbb{R}^1$ whose value at $t$ is $f(t)e_1$. The symbols $\check{D}$, $\check{F}$, $\check{f}$ are used with these meanings.
   - (i) If $(t, x) \in \check{D}$ then $(t, x_1) \in I \times J$, so $\check{F}$ is defined, and $\check{F}$ is continuous.
   - (ii) Let $I' \subseteq I$, $c \in I'$, and let $y_0$ be a real number. A real-valued function $f : I' \to \mathbb{R}$ is a solution on $I'$ of the initial value problem $y' = F(x, y)$, $y(c) = y_0$ of the entry on initial value problems and the integral equation exactly when $\check{f}$ is a solution on $I'$ of the initial value problem $x' = \check{F}(t, x)$, $x(c) = y_0e_1$.
   - (iii) Let $c$ and $y_0$ be real numbers. If a curve $\psi : I' \to \mathbb{R}^1$ is a solution on $I'$ of the initial value problem $x' = \check{F}(t, x)$, $x(c) = y_0e_1$, then $I' \subseteq I$, the real-valued function $f$ whose value at $t$ is $\psi(t)_1$ is a solution on $I'$ of $y' = F(x, y)$, $y(c) = y_0$, and $\psi = \check{f}$. This $f$ is the only real-valued function $g$ with $\psi = \check{g}$. Hence the solutions of the two initial value problems correspond one to one via $f$ and $\check{f}$.
5. (A closed interval of times times a closed ball) Let $t_0$ be a real number, $x_0 \in \mathbb{R}^n$, $a$, $b$ positive numbers, and $R = [t_0 - a, t_0 + a] \times C(x_0, b)$, where $C(x_0, b)$ is the closed ball of $\mathbb{R}^n$. Then $R$ is a compact subset of $\mathbb{R} \times \mathbb{R}^n$, and if $a = b$, $R$ is the closed ball $C((t_0, x_0), a)$ of $(\mathbb{R} \times \mathbb{R}^n, d)$. If $R \subseteq D$, then $R$ is a compact subset of $D$. Moreover, if $F$ is continuous and $K$ is a compact subset of $D$, there is a real number $M \ge 0$ with $\lVert F(t, x) \rVert \le M$ at every point of $K$. In particular such an $M$ exists on $R$ when $R \subseteq D$.
:::

## 직관

연립 1계 미분방정식은 여러 개의 양이 서로에 기대어 함께 변하는 모습을 적은 것입니다. 시각 $t$에 상태가 $x$이면 그 순간의 속도가 $F(t, x)$라는 규칙이 주어지고, 해는 그 규칙대로 움직이는 점의 자취 $\varphi$입니다. 비유의 "그 시각, 그 상태에서의 속도"가 (b)의 $\varphi'(t) = F(t, \varphi(t))$이고, "규칙이 정해진 곳에서만 움직인다"가 (a)입니다. 상태의 좌표 하나하나가 시각의 실함수이므로, (1)처럼 좌표마다 쓰면 $n$개의 방정식이 됩니다.

이 사이트는 정의역을 $\mathbb{R}^{n+1}$이 아니라 곱집합 $\mathbb{R} \times \mathbb{R}^n$의 부분집합으로 둡니다. 시각은 실수이고 상태는 $\mathbb{R}^n$의 원소이며, 두 자리의 거리를 따로 재어 큰 쪽을 거리로 삼습니다. $n = 1$이면 상태도 하나의 수처럼 보이지만, 이 사이트는 $\mathbb{R}$과 $\mathbb{R}^1$을 다른 집합으로 다룹니다. 그래서 거리공간과 완비성 강의의 한 변수 방정식 $y' = F(x, y)$의 해와 이 항목의 $n = 1$의 해가 정말로 하나씩 맞는다는 것을 (4)로 따로 보입니다.

적분방정식 (2)는 "위치는 처음 위치에 속도를 쌓은 것"이라는 말입니다. 해에서 적분방정식으로 갈 때는 해의 도함수를 적분해야 하는데, $F$가 연속이면 $t$를 $F(t, \varphi(t))$로 보내는 도함수가 연속 곡선이라 적분할 수 있습니다((2)의 (i)). 거꾸로 $F$가 연속이면, 그래프가 $D$에 들고 적분방정식을 만족하는 연속 곡선은 미분을 요구하지 않았는데도 저절로 미분가능해집니다. 그래서 $F$가 연속일 때 해를 찾는 일은 그래프가 $D$에 들고 적분방정식을 만족하는 연속 곡선을 찾는 일과 같습니다.

## 성질의 증명

:::proof
"곡선 (n)"은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 번호, "적분 (n)"은 [[integral-of-vector-valued-function|벡터값 함수의 적분]]의 번호이다. $\mathbb{R}^n$의 덧셈과 스칼라배는 성분마다 하고, 두 원소는 모든 $k$에서 값이 같을 때 같다([[real-function-space|실숫값 함수의 공간]]).

**(1).** 곡선의 미분의 정의에 의해 $\varphi$가 $I'$에서 미분가능한 것은 정확히 모든 $k$에서 $\varphi_k$가 $I'$의 모든 점에서 미분가능할 때, 곧 [[derivative]]의 뜻으로 미분가능한 함수일 때이고, 그때 $\varphi'(t)$의 $k$에서의 값은 $\varphi_k'(t)$이다. $F(t, \varphi(t))$의 $k$에서의 값은 $F_k(t, \varphi(t))$이므로, $\varphi'(t) = F(t, \varphi(t))$인 것은 정확히 모든 $k$에서 $\varphi_k'(t) = F_k(t, \varphi(t))$일 때이다. 끝 문장: 해 $\varphi$가 있으면 $t_0 \in I'$이므로 (a)와 (c)에 의해 $(t_0, x_0) = (t_0, \varphi(t_0)) \in D$이다.

**(2)의 (i).** $\Psi(t) = (t, \varphi(t))$로 두면 (a)에 의해 $\Psi : I' \to D$이다. $s \in I'$이고 $\varepsilon > 0$이라 하자. $\varphi$가 $s$에서 연속이므로 [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)의 (c)에 의해 양수 $\delta_1$이 있어 $t \in I'$, $|t - s| < \delta_1$이면 $\lVert \varphi(t) - \varphi(s) \rVert < \varepsilon$이다. $\delta = \min\{\delta_1, \varepsilon\}$으로 두면 $0 < \delta$이고, $|t - s| < \delta$이면
$$
\begin{aligned}
&d(\Psi(t), \Psi(s)) \\
&\quad = \max\{|t - s|, \\
&\qquad\quad \lVert \varphi(t) - \varphi(s) \rVert\} \\
&\quad < \varepsilon
\end{aligned}
$$
이다([[absolute-value|절댓값]]의 최대). $D$의 거리는 $d$의 부분공간 거리이므로 거리공간의 연속의 (1)에 의해 $\Psi$는 $s$에서 연속이다. $G = F \circ \Psi$이므로 [[composition-of-continuous-maps|연속함수의 합성]]에 의해 $G$는 연속이고, 적분 (2)의 (i)에 의해 $I'$의 어느 두 점 사이에서도 적분가능하다.

**(2)의 (i)의 끝 문장.** $a < b$이면 [[closed-interval-is-compact|닫힌구간의 콤팩트성]]의 (1)에 의해 $[a, b]$는 $\mathbb{R}$의 콤팩트 부분집합이고, [[compact-space]]의 (4)에 의해 $I'$의 콤팩트 부분집합이다. $\Psi$가 연속이므로 [[continuous-image-of-compact|콤팩트 집합의 연속 상]]의 (1)에 의해 그 상 $\{(t, \varphi(t)) : t \in [a, b]\}$는 $D$의 콤팩트 부분집합이다.

**(2)의 (iii)과 (ii)의 앞 방향.** $\varphi$가 $I'$ 위에서 $x' = F(t, x)$의 해라고 하자. 곡선 (2)에 의해 $\varphi$는 연속이고 (a)가 성립하므로 (i)에 의해 $G$는 연속이다. (b)에 의해 모든 $t$에서 $\varphi'(t) = G(t)$이므로 $\varphi' = G$이고, 곡선 (5)에 의해 $\varphi$는 연속미분가능하다. 이것이 (iii)이다. 이제 $\varphi$가 초깃값 문제의 해라고 하자. $t \in I'$이면 적분 (5)의 (ii)에 의해
$$
\begin{aligned}
\int_{t_0}^{t} G &= \varphi(t) - \varphi(t_0) \\
&= \varphi(t) - x_0
\end{aligned}
$$
이고, 양변에 $x_0$을 더하면 [[vector-space-basic-properties|벡터공간의 기본 성질]]에 의해 적분방정식이 나온다. 왼쪽은 적분방정식의 $\int_{t_0}^{t} F(s, \varphi(s))\,ds$를 적분 변수의 약속 없이 쓴 것이다.

**(2)의 (ii)의 뒤 방향.** (a)가 성립하고 $\varphi$가 연속이며 적분방정식이 성립한다고 하자. (i)에 의해 $G$는 연속이다. 적분 (5)의 (i)을 밑점 $t_0$에 쓰면 $t$에서의 값이 $\int_{t_0}^{t} G$인 곡선 $\Gamma : I' \to \mathbb{R}^n$은 미분가능하고 $\Gamma' = G$이며 $\Gamma(t_0) = 0_{\mathbb{R}^n}$이다. 값이 $x_0$인 상수 곡선을 $c$라 하면 적분방정식은 $\varphi = c + \Gamma$라는 말이다. 곡선 (4)와 (3)에 의해 $\varphi$는 $I'$에서 미분가능하고 모든 $t$에서 $\varphi'(t) = 0_{\mathbb{R}^n} + \Gamma'(t) = G(t) = F(t, \varphi(t))$이다. 이것이 (b)이다. 또 $\varphi(t_0) = x_0 + 0_{\mathbb{R}^n} = x_0$이므로 (c)가 성립하고, $t_0 \in I'$은 가정이다.

**(3).** (i) $I'' \subseteq I'$이므로 (a)는 $I''$에서도 성립한다. (1)의 미분가능한 함수 $\varphi_k$에 [[derivative]]의 (2)를 쓰면 $\varphi_k|_{I''}$은 미분가능한 함수이고 모든 $t \in I''$에서 $(\varphi_k|_{I''})'(t) = \varphi_k'(t) = F_k(t, \varphi(t))$이다. $\varphi|_{I''}$의 $k$번째 성분 함수는 $\varphi_k|_{I''}$이므로 (1)에 의해 $\varphi|_{I''}$은 $I''$ 위에서 $x' = F(t, x)$의 해이다. $t_0 \in I''$이면 $\varphi|_{I''}(t_0) = \varphi(t_0) = x_0$이다.

(ii) $\varphi$가 $F_1$에 대한 해이면 모든 $t$에서 $(t, \varphi(t)) \in D_1 \subseteq D$이고 [[adding-or-removing-an-element]]의 제한의 성질에 의해 $F_1(t, \varphi(t)) = F(t, \varphi(t))$이므로 (b)가 $F$에 대해서도 성립한다. 거꾸로 $\varphi$가 $F$에 대한 해이고 모든 $t$에서 $(t, \varphi(t)) \in D_1$이면 같은 등식으로 $F_1$에 대한 (a), (b)가 성립한다. 초깃값 조건 (c)와 $t_0 \in I'$은 $F$와 상관이 없다. $D_1$의 거리위상은 [[metric-subspace-topology]]의 (1)에 의해 $D$의 위상의 부분공간 위상이므로, $F$가 연속이면 [[subspace-and-continuity]]의 (2)에 의해 $F_1$은 연속이다.

**(4)의 (i).** [[rn-identifications-and-concatenation|ℝ 과 ℝ¹ 의 옮기기]]의 (2)에 의해 $y$에서의 값이 $ye_1$인 함수 $j : \mathbb{R} \to \mathbb{R}^1$은 거리를 보존하는 전단사이고 그 역함수는 $x$를 $x_1$로 보낸다. 그래서 모든 $x \in \mathbb{R}^1$에서 $x = x_1e_1$이다. $(t, x) \in \check{D}$이면 $t \in I$이고 $y \in J$인 $y$로 $x = ye_1$이므로 $x_1 = y \in J$이다. 따라서 $(t, x_1) \in I \times J$이고 $\check{F}$가 정해진다.

$I \times J$에 $\mathbb{R} \times \mathbb{R}$ 위의 최대 거리의 부분공간 거리 $d'$을 주면 [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (1)에 의해 그 거리위상이 연속의 정의에 쓰인 위상이다. $h(t, x) = (t, x_1)$로 정한 $h : \check{D} \to I \times J$를 보자. $(t, x)$, $(s, z) \in \check{D}$이면 옮기기의 (2)에 의해 $\lVert x - z \rVert = \lVert x_1e_1 - z_1e_1 \rVert = |x_1 - z_1|$이므로
$$
\begin{aligned}
&d'(h(t, x), h(s, z)) \\
&\quad = \max\{|t - s|,\ |x_1 - z_1|\} \\
&\quad = d((t, x), (s, z))
\end{aligned}
$$
이다. 따라서 $h$는 [[lipschitz-map|립시츠 사상]]의 뜻으로 $1$-립시츠이고 같은 항목의 (3)에 의해 연속이다. $j$도 거리를 보존하므로 같은 이유로 연속이다. $\check{F} = j \circ F \circ h$이므로 연속함수의 합성에 의해 $\check{F}$는 연속이다.

**(4)의 (ii).** $\check{f}$의 하나뿐인 성분 함수는 $t$에서의 값이 $(f(t)e_1)_1 = f(t)$인 함수, 곧 $f$이다. 한 변수 초깃값 문제의 해의 조건을 (a′), (b′), (c′)이라 부르고 위의 (a), (b), (c)와 하나씩 견준다.

- (a′)와 (a): $t \in I'$이라 하자. $f(t) \in J$이면 $t \in I' \subseteq I$이므로 $(t, f(t)e_1) \in \check{D}$이다. 거꾸로 $(t, f(t)e_1) \in \check{D}$이면 $s \in I$, $y \in J$로 $(t, f(t)e_1) = (s, ye_1)$이고 $j$가 단사이므로 $f(t) = y \in J$이다.
- (a)가 성립할 때 (b′)와 (b): (1)에 의해 (b)는 "$f$가 미분가능한 함수이고 모든 $t \in I'$에서 $f'(t) = \check{F}(t, f(t)e_1)_1$"과 같고, $\check{F}(t, f(t)e_1) = F(t, f(t))e_1$이므로 오른쪽은 $F(t, f(t))$이다. 이것이 (b′)이다.
- (c′)와 (c): $\check{f}(c) = y_0e_1$인 것은 $j$가 단사이므로 정확히 $f(c) = y_0$일 때이다. $c \in I'$은 두 정의에 공통이다.

**(4)의 (iii).** (a)에 의해 모든 $t \in I'$에서 $(t, \psi(t)) \in \check{D}$이므로 $t \in I$이고, 따라서 $I' \subseteq I$이다. $c \in I'$은 초깃값 문제의 해의 정의에 있다. (4)의 (i)의 증명 첫 문단에 의해 모든 $t$에서 $\psi(t) = \psi(t)_1e_1 = f(t)e_1 = \check{f}(t)$이므로 $\psi = \check{f}$이고, (ii)에 의해 $f$는 한 변수 초깃값 문제의 해이다. $\psi = \check{g}$이면 모든 $t$에서 $g(t) = (g(t)e_1)_1 = \psi(t)_1 = f(t)$이므로 $g = f$이다. (ii)와 함께 보면, 한 변수 문제의 해 $f$마다 $\check{f}$가 연립 문제의 해이고 연립 문제의 해는 모두 이 꼴이며 $f$는 그 해로부터 하나로 정해진다.

**(5).** [[open-ball]]의 (5)에 의해 $[t_0 - a, t_0 + a]$는 $\mathbb{R}$의 닫힌 공 $C(t_0, a)$이고, [[closed-interval-is-compact|닫힌구간의 콤팩트성]]의 (1)에 의해 $\mathbb{R}$의 콤팩트 부분집합이다. [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 $C(x_0, b)$는 $\mathbb{R}^n$의 콤팩트 부분집합이다. [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (1)에 의해 $d$의 거리위상은 곱위상이므로, [[product-of-compact-spaces|콤팩트 공간의 곱]]의 (4)에 의해 $R$은 $\mathbb{R} \times \mathbb{R}^n$의 콤팩트 부분집합이다. $a = b$이면 open-ball의 (8)에 의해 $C((t_0, x_0), a) = C(t_0, a) \times C(x_0, a) = R$이다. $R \subseteq D$이면, $D$의 위상은 [[metric-subspace-topology]]의 (1)에 의해 부분공간 위상이므로 [[compact-space]]의 (4)에 의해 $R$은 $D$의 콤팩트 부분집합이다. $F$가 연속이고 $K$가 $D$의 콤팩트 부분집합이라 하자. $K = \emptyset$이면 $M = 0$으로 된다. $K \ne \emptyset$이면 $F$의 $K$로의 제한은 [[subspace-and-continuity]]의 (2)에 의해 연속이고, [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3)에 의해 $q$에서의 값이 $\lVert F(q) \rVert$인 실함수 $K \to \mathbb{R}$는 연속이다. [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 최대·최소 정리]]의 (2)에 의해 이 함수는 최댓값 $M$을 갖고, [[norm-in-inner-product-space|노름]]의 (1)에 의해 $0 \le M$이다. 끝 문장은 $K = R$인 경우이다. $\blacksquare$
:::

## 예시와 반례

:::example[해를 대입해 확인하는 평면의 연립 방정식]
$D = \mathbb{R} \times \mathbb{R}^2$이고 $F(t, x) = (x_2 - t,\ 1)$이라 합시다. 성분으로 쓰면 $x_1' = x_2 - t$, $x_2' = 1$입니다. 초깃값 문제 $x(0) = (1, 0)$에 대하여 $\varphi(t) = (1, t)$로 정한 곡선 $\varphi : \mathbb{R} \to \mathbb{R}^2$가 $\mathbb{R}$ 위의 해임을 (1)로 확인합니다. $D$가 곱집합 전체이므로 (a)는 저절로 성립합니다. [[derivative]]의 (1)에 의해 $\varphi_1' = 0$이고 $\varphi_2' = 1$인데, $F_1(t, \varphi(t)) = t - t = 0$이고 $F_2(t, \varphi(t)) = 1$이므로 두 식이 모두 맞습니다. $\varphi(0) = (1, 0)$입니다.

적분방정식도 직접 맞춰 볼 수 있습니다. $s$에서 $F(s, \varphi(s)) = (0, 1)$이므로 [[integral-of-vector-valued-function|벡터값 함수의 적분]]의 (3)에 의해 $\int_0^t F(s, \varphi(s))\,ds = t(0, 1) = (0, t)$이고, $(1, 0) + (0, t) = (1, t) = \varphi(t)$입니다. $t < 0$이어도 방향 있는 적분이라 같은 식입니다.
:::

:::counterexample[정의역 때문에 $[0, 1]$ 위에서는 해가 없는 예]
$B$를 $\mathbb{R}^2$에서 중심이 $0_{\mathbb{R}^2}$이고 반지름이 $1$인 열린 공([[open-ball]])이라 하고, $D = \mathbb{R} \times B$, $F(t, x) = (1, 0)$이라 합시다. $F$는 상수이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3)에 의해 연속입니다. 초깃값 문제 $x(0) = 0_{\mathbb{R}^2}$를 봅니다.

열린구간 $(-1, 1)$ 위에서 $\varphi(t) = (t, 0)$은 해입니다. $\lVert \varphi(t) \rVert = |t| < 1$이므로 (a)가 성립하고, $\varphi' = (1, 0)$이며 $\varphi(0) = 0_{\mathbb{R}^2}$입니다. 그러나 $[0, 1]$ 위에서는 해가 없습니다. 그런 해 $\psi$가 있다면 (2)의 (ii)에 의해 모든 $t \in [0, 1]$에서 $\psi(t) = 0_{\mathbb{R}^2} + \int_0^t (1, 0)\,ds = (t, 0)$이어야 하고, 그러면 $\psi(1) = (1, 0)$의 노름이 $1$이어서 $(1, \psi(1)) \notin D$이므로 (a)가 깨집니다. 같은 식 $(t, 0)$이 미분 조건 (b)만은 $[0, 1]$ 전체에서 만족하지만, 정의역의 조건 (a) 때문에 해가 되는 구간이 줄어듭니다.
:::

## 확인 질문

:::check[$D = \mathbb{R} \times \mathbb{R}^2$에서 $x_1' = 2x_2$, $x_2' = 1$의 $\mathbb{R}$ 위의 해인 것은 $(tt, t)$와 $(tt, 2t)$ 가운데 어느 것인가?]
$(tt, t)$입니다. (1)로 성분마다 보면, 첫째 곡선은 $\varphi_1' = 2t = 2\varphi_2$이고 $\varphi_2' = 1$이라 두 식이 맞습니다. 둘째 곡선은 $\varphi_2' = 2 \ne 1$이고, 첫째 식도 $\varphi_1' = 2t$인데 $2\varphi_2 = 4t$라서 $t \ne 0$에서 맞지 않습니다.
:::

:::check[$I = J = \mathbb{R}$이고 $F(x, y) = x$일 때, (4)의 $\check{F}$는 무엇이고 한 변수 문제 $y' = x$, $y(0) = 0$의 해 $f(x) = xx/2$에 맞는 곡선은 무엇인가?]
$\check{D} = \mathbb{R} \times \mathbb{R}^1$이고 $\check{F}(t, x) = F(t, x_1)e_1 = te_1$입니다. $f$에 맞는 곡선은 $\check{f}(t) = (tt/2)e_1$이고, (4)의 (ii)에 의해 이것은 $x' = \check{F}(t, x)$, $x(0) = 0e_1$의 해입니다. 실제로 $\check{f}'(t) = te_1 = \check{F}(t, \check{f}(t))$입니다.
:::
