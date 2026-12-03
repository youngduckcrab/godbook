---
title: 선형 연립 방정식의 존재와 유일성
title_en: Existence and Uniqueness for Linear Systems
aliases: [선형 연립 방정식, 선형 연립 미분방정식, 동차 선형 연립 방정식, 중첩의 원리, linear system of differential equations, homogeneous linear system, superposition principle]
kind: theorem
field: ordinary-differential-equations
msc: ["34A30", "34A12"]
level: undergrad
summary: "구간 I 위의 연속인 행렬값 함수 A 와 연속 곡선 g 로 정한 선형 연립 방정식 x′ = A(t)x + g(t) 는 I 의 모든 t₀ 과 ℝⁿ 의 모든 x₀ 에서 초깃값 문제의 해를 I 전체에서 정확히 하나 가진다. 동차 방정식의 해의 일차결합은 해이고, 비동차 방정식의 해는 한 해에 동차 방정식의 해를 더한 것이며, n = 1 이면 1계 선형 방정식과 해가 하나씩 맞는다."
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, real-valued-function, continuous-function, derivative, natural-logarithm, exponential-function, antiderivative-and-integral-of-power, real-function-space, vector-space-basic-properties, linear-map, standard-basis, matrix, matrix-vector-product, norm-in-inner-product-space, triangle-inequality-for-norm, metric-space-examples, continuous-map, continuity-in-metric-spaces, continuity-of-maps-into-rn, operator-norm, curves-and-mean-value-inequality, matrix-valued-functions, system-of-first-order-equations, lipschitz-in-the-state-variable, global-existence-under-global-lipschitz, ode-integral-solutions, first-order-linear-equation]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "3.4절 General linear first-order systems, Theorem 3.9 와 그 증명 (p.81), 식 (3.80) 앞의 문단 (p.81), 식 (3.92) 와 그 뒤 문장 (p.83)"
    checked: original
    note: "출처 Theorem 3.9(p.81)는 A ∈ C(I, ℝ^{n×n}) 인 동차 방정식 ẋ = A(t)x 가 초깃값 x(t₀) = x₀ 를 만족하는 해를 하나 가지고 그 해가 I 전체에서 정의된다고 진술하고, 증명은 Theorem 2.17(또는 Corollary 2.6)에서 L(T) = max_{[0,T]}‖A(t)‖ 로 두면 바로 나온다는 한 문장이다. Theorem 2.17(p.53)은 U = ℝ × ℝⁿ 을 가정하고, Corollary 2.6(p.41)은 [t₀, T] × ℝⁿ ⊂ U 인 오른쪽 구간 [t₀, T] 를 다룬다. 이 항목은 2단원의 전역 존재 정리(닫힌구간마다의 립시츠 상수, 구간 I 위의 정의역)를 쓰고, 그 조건 (띠)와 F 의 연속을 행렬값 함수의 성질로 확인한다. 비동차 방정식은 출처가 (3.92)(p.83)에서 g ∈ C(I, ℝⁿ) 로 따로 적고 두 해의 차가 동차 방정식을 만족한다고 말하는데, 이 항목은 비동차 방정식을 처음부터 함께 다루고 (4)에서 그 문장을 진술한다. 출처 p.81 이 해의 일차결합은 다시 해라고 적고 superposition principle 이라 부르는 것이 (3)이다. 출처의 행렬 노름 ‖A(t)‖ 은 이 사이트의 연산자 노름 ‖T_{A(t)}‖_op 로 옮겼다."
  - ref: lebl-diffyqs
    loc: "3.3절 Linear systems of ODEs, 선형 연립 방정식의 정의 (p.136), Theorem 3.3.1 (p.137), Theorem 3.3.2 (p.138); 3.1절 Theorem 3.1.1 (p.125); 연습문제 1.3.101 (p.39), 2.1.4 (p.82)"
    checked: original
    note: "출처 3.3절(p.136)은 x⃗′(t) = P(t)x⃗(t) + f⃗(t) 꼴로 쓸 수 있는 연립 방정식을 1계 선형 연립 방정식이라 하고, f⃗ = 0⃗ 이면 동차라 부른다. Theorem 3.3.1(p.137)의 첫 문장은 동차 방정식의 해의 일차결합이 해라는 중첩의 원리이고 (3)과 같은 내용이다. Theorem 3.3.2(p.138)는 비동차 방정식의 모든 해가 한 특수해와 동차 방정식의 해의 합이라는 것이고 (4)와 같은 내용이다. 출처는 두 정리 모두 증명하지 않는다. 존재와 유일성은 출처가 3.1절 Theorem 3.1.1(p.125, 연립 방정식의 피카르 정리)로 말하는데, 그 정리는 짧은 구간의 해만 말하고 구간 전체의 해는 이 항목이 2단원의 전역 존재 정리로 얻는다. 예시 '계수가 구간의 끝 가까이에서 유계가 아닌 방정식'의 계수 t⁻¹ 은 출처 3.3절의 예 x₁′ = 2t x₁ + eᵗ x₂ + t², x₂′ = x₁/t − x₂ + eᵗ(p.136)의 계수 1/t 과 같은 꼴이다. (4)는 출처 연습문제 2.1.4(p.82)가 2계 선형 방정식에서 묻는 비동차 방정식의 중첩(Ly₁ = f, Ly₂ = g 이면 L(y₁ + y₂) = f + g)과 같은 발상이다. 확인 질문 '$n = 1$, $I = \\mathbb{R}$이고 $a(t) = 2t$, $h(t) = 0$일 때, (5)의 방정식 $x' = A(t)x + g(t)$의 해 가운데 $x(0) = 3e_1$인 것은 무엇인가?'의 방정식 y′ = 2ty 는 출처 연습문제 1.3.101(p.39)의 y′ = 2xy 와 같다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(반례 끝 문장의 두 방향, 예시 행렬 재계산). 자기 검토에서 거짓 문장 1건, 경계 경우에서 거짓이던 직관 2건, 되풀이하던 예 1건, 메모 4건을 고쳤다."
added: 2026-12-02
---

:::statement
$n$은 자연수이다. 행렬, $M_{n \times n}$, 성분은 [[matrix|행렬]]의 것이고, 행렬과 벡터의 곱 $Av$와 선형사상 $T_A$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 것이다. 행렬값 함수와 그 성분 함수, 연속은 [[matrix-valued-functions|행렬값 함수]]의 것이고, 곡선과 그 연속, 미분가능, 도함수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이며, 곡선의 합 $\varphi + \psi$와 실수배 $c\varphi$, 차 $\varphi - \psi = \varphi + (-1)\psi$는 시각마다의 합과 실수배이다([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 머리말). 연립 1계 미분방정식과 그 해, 초깃값 문제와 그 해, $\mathbb{R} \times \mathbb{R}^n$ 위의 거리는 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 것이고, 상태 변수에 대한 립시츠 조건은 [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 것이며, 조건 (띠)는 [[global-existence-under-global-lipschitz|전역 립시츠 조건 아래 구간 전체의 존재]]의 것이다. 연산자 노름 $\lVert \cdot \rVert_{\mathrm{op}}$는 [[operator-norm|연산자 노름]]의 것이다.

**선형 연립 방정식.** $I$가 구간이고 $A : I \to M_{n \times n}$이 연속인 행렬값 함수, $g : I \to \mathbb{R}^n$이 연속인 곡선이라 하자. $(t, x) \in I \times \mathbb{R}^n$에서의 값이 $A(t)x + g(t)$인 함수를 $F_{A,g} : I \times \mathbb{R}^n \to \mathbb{R}^n$으로 쓴다. 이 함수로 정한 연립 1계 미분방정식 $x' = F_{A,g}(t, x)$를
$$
x' = A(t)x + g(t)
$$
로 쓰고 **선형 연립 방정식**(linear system)이라 한다. 그 해와 초깃값 문제는 연립 1계 미분방정식의 것이다. $g$의 값이 모두 $0_{\mathbb{R}^n}$인 방정식 $x' = A(t)x$를 **동차**(homogeneous) 선형 연립 방정식이라 하고, 주어진 $x' = A(t)x + g(t)$에 대하여 같은 $A$로 정한 $x' = A(t)x$를 그 방정식에 **딸린 동차 방정식**이라 한다. 이 방정식은 모르는 것이 곡선이고, 선형대수 강의의 연립일차방정식(모르는 것이 $\mathbb{R}^n$의 원소)과 다른 대상이다.

아래에서 $I$, $A$, $g$는 위와 같다.

1. ($F_{A,g}$의 성질) $F_{A,g}$는 연속이다. $a < b$이고 $[a, b] \subseteq I$인 실수 $a$, $b$와 $0 \le K$인 실수 $K$가 $[a, b]$의 모든 $s$에서 $\lVert T_{A(s)} \rVert_{\mathrm{op}} \le K$를 만족하면, $F_{A,g}$는 $[a, b] \times \mathbb{R}^n$ 위에서 상태 변수에 대하여 $K$-립시츠이다. 그런 $K$는 $a < b$이고 $[a, b] \subseteq I$인 모든 $a$, $b$에 대하여 있다. 따라서 $F_{A,g}$는 (띠)를 만족하고 상태 변수에 대하여 국소 립시츠이다.
2. (해)
   - (i) $t_0 \in I$이고 $x_0 \in \mathbb{R}^n$이면, $I$ 위에서 초깃값 문제 $x' = A(t)x + g(t)$, $x(t_0) = x_0$의 해 $\Phi$가 정확히 하나 있다. $I'$이 구간이고 $t_0 \in I' \subseteq I$이면 $I'$ 위의 해는 $\Phi|_{I'}$뿐이다.
   - (ii) $I'$이 구간이고 $I' \subseteq I$이며 $\varphi$가 $I'$ 위에서 $x' = A(t)x + g(t)$의 해이면, $\varphi = \Phi|_{I'}$인 $I$ 위의 해 $\Phi$가 정확히 하나 있다. 특히 $I$ 위의 두 해가 어느 한 시각에서 같은 값을 가지면 두 해는 같다.
3. (중첩) $I'$이 구간이고 $I' \subseteq I$이며 $\varphi$, $\psi$가 $I'$ 위에서 동차 방정식 $x' = A(t)x$의 해이고 $c$가 실수이면, $\varphi + \psi$와 $c\varphi$도 $I'$ 위에서 $x' = A(t)x$의 해이다. 값이 모두 $0_{\mathbb{R}^n}$인 곡선 $I' \to \mathbb{R}^n$도 해이다.
4. (비동차 방정식의 해) $I'$이 구간이고 $I' \subseteq I$이며 $\varphi_p$가 $I'$ 위에서 $x' = A(t)x + g(t)$의 해라 하자. 곡선 $\varphi : I' \to \mathbb{R}^n$이 $I'$ 위에서 $x' = A(t)x + g(t)$의 해인 것은 정확히 $\varphi - \varphi_p$가 $I'$ 위에서 딸린 동차 방정식 $x' = A(t)x$의 해일 때이다.
5. ($n = 1$과 1계 선형 방정식) $n = 1$이고 $a$, $h : I \to \mathbb{R}$가 연속함수라 하자. $t$에서의 값이 성분 $a(t)$ 하나인 $1 \times 1$ 행렬인 행렬값 함수를 $A$, $t$에서의 값이 $h(t)e_1$인 곡선을 $g$라 한다. $\check{D}$, $\check{F}$, $\check{u}$는 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 (4)의 것이고, $F(x, y) = a(x)y + h(x)$로 정한 $F : I \times \mathbb{R} \to \mathbb{R}$와 $J = \mathbb{R}$에 대하여 쓴다.
   - (i) $A$는 연속인 행렬값 함수이고 $g$는 연속인 곡선이며, $\check{D} = I \times \mathbb{R}^1$이고 $F_{A,g} = \check{F}$이다.
   - (ii) $I'$이 구간이고 $I' \subseteq I$라 하자. 함수 $u : I' \to \mathbb{R}$가 $I'$ 위에서 [[first-order-linear-equation|1계 선형 방정식]] $y' = a(x)y + h(x)$의 해인 것은 정확히 $\check{u}$가 $I'$ 위에서 $x' = A(t)x + g(t)$의 해일 때이다. $I'$ 위에서 $x' = A(t)x + g(t)$의 해는 모두 정확히 하나의 그런 $u$에 대하여 $\check{u}$이다.
:::

:::english
$n$ is a natural number. Matrices, $M_{n \times n}$ and entries are those of the entry on matrices, and the product $Av$ of a matrix and a vector and the linear map $T_A$ are those of the entry on that product. Matrix-valued functions, their entry functions and their continuity are those of the entry on matrix-valued functions; curves and their continuity, differentiability and derivatives are those of the entry on derivatives of curves; the sum $\varphi + \psi$, the multiple $c\varphi$ and the difference $\varphi - \psi = \varphi + (-1)\psi$ of curves are taken at each time. Systems of first-order differential equations and their solutions, initial value problems and their solutions, and the metric on $\mathbb{R} \times \mathbb{R}^n$ are those of the entry on systems of first-order differential equations; the Lipschitz condition in the state variable is that of its entry; and the condition (띠) is that of the entry on global existence. The operator norm $\lVert \cdot \rVert_{\mathrm{op}}$ is that of its entry.

**Linear systems.** Let $I$ be an interval, $A : I \to M_{n \times n}$ a continuous matrix-valued function and $g : I \to \mathbb{R}^n$ a continuous curve. Write $F_{A,g} : I \times \mathbb{R}^n \to \mathbb{R}^n$ for the function whose value at $(t, x) \in I \times \mathbb{R}^n$ is $A(t)x + g(t)$. The system of first-order differential equations $x' = F_{A,g}(t, x)$ is written
$$
x' = A(t)x + g(t)
$$
and called a **linear system**. Its solutions and initial value problems are those of systems of first-order equations. The equation $x' = A(t)x$, in which every value of $g$ is $0_{\mathbb{R}^n}$, is called a **homogeneous** linear system, and for a given $x' = A(t)x + g(t)$ the equation $x' = A(t)x$ with the same $A$ is called its **associated homogeneous equation**. The unknown of this equation is a curve; it is a different object from the systems of linear equations of the linear algebra course, whose unknown is an element of $\mathbb{R}^n$.

Below, $I$, $A$ and $g$ are as above.

1. (Properties of $F_{A,g}$) $F_{A,g}$ is continuous. If real numbers $a$, $b$ with $a < b$ and $[a, b] \subseteq I$ and a real number $K$ with $0 \le K$ satisfy $\lVert T_{A(s)} \rVert_{\mathrm{op}} \le K$ for all $s \in [a, b]$, then $F_{A,g}$ is $K$-Lipschitz in the state variable on $[a, b] \times \mathbb{R}^n$. Such a $K$ exists for all $a$, $b$ with $a < b$ and $[a, b] \subseteq I$. Hence $F_{A,g}$ satisfies (띠) and is locally Lipschitz in the state variable.
2. (Solutions)
   - (i) If $t_0 \in I$ and $x_0 \in \mathbb{R}^n$, then the initial value problem $x' = A(t)x + g(t)$, $x(t_0) = x_0$ has exactly one solution $\Phi$ on $I$. If $I'$ is an interval with $t_0 \in I' \subseteq I$, the only solution on $I'$ is $\Phi|_{I'}$.
   - (ii) If $I'$ is an interval with $I' \subseteq I$ and $\varphi$ is a solution of $x' = A(t)x + g(t)$ on $I'$, then there is exactly one solution $\Phi$ on $I$ with $\varphi = \Phi|_{I'}$. In particular, two solutions on $I$ that take the same value at some time are equal.
3. (Superposition) If $I'$ is an interval with $I' \subseteq I$, $\varphi$ and $\psi$ are solutions of the homogeneous equation $x' = A(t)x$ on $I'$ and $c$ is a real number, then $\varphi + \psi$ and $c\varphi$ are also solutions of $x' = A(t)x$ on $I'$. The curve $I' \to \mathbb{R}^n$ all of whose values are $0_{\mathbb{R}^n}$ is also a solution.
4. (Solutions of the inhomogeneous equation) Let $I'$ be an interval with $I' \subseteq I$ and let $\varphi_p$ be a solution of $x' = A(t)x + g(t)$ on $I'$. A curve $\varphi : I' \to \mathbb{R}^n$ is a solution of $x' = A(t)x + g(t)$ on $I'$ exactly when $\varphi - \varphi_p$ is a solution of the associated homogeneous equation $x' = A(t)x$ on $I'$.
5. ($n = 1$ and the first-order linear equation) Let $n = 1$ and let $a$, $h : I \to \mathbb{R}$ be continuous functions. Let $A$ be the matrix-valued function whose value at $t$ is the $1 \times 1$ matrix with the single entry $a(t)$, and $g$ the curve whose value at $t$ is $h(t)e_1$. $\check{D}$, $\check{F}$ and $\check{u}$ are those of (4) of the entry on systems of first-order equations, taken for $F : I \times \mathbb{R} \to \mathbb{R}$ given by $F(x, y) = a(x)y + h(x)$ and $J = \mathbb{R}$.
   - (i) $A$ is a continuous matrix-valued function, $g$ is a continuous curve, $\check{D} = I \times \mathbb{R}^1$ and $F_{A,g} = \check{F}$.
   - (ii) Let $I'$ be an interval with $I' \subseteq I$. A function $u : I' \to \mathbb{R}$ is a solution of the first-order linear equation $y' = a(x)y + h(x)$ on $I'$ exactly when $\check{u}$ is a solution of $x' = A(t)x + g(t)$ on $I'$. Every solution of $x' = A(t)x + g(t)$ on $I'$ is $\check{u}$ for exactly one such $u$.
:::

## 직관

선형이라는 말은 변화율이 상태에 대하여 일차라는 뜻입니다. 상태를 두 배로 하면 동차 부분의 변화율 $A(t)x$도 두 배가 되고, 두 상태를 더하면 변화율도 더해집니다. 그래서 동차 방정식의 해 둘을 더하거나 실수배해도 다시 해가 됩니다(중첩). 외력 $g(t)$가 있는 방정식은 이 성질을 잃지만, 두 해의 차에서는 외력이 지워지므로 차는 동차 방정식의 해입니다.

비선형 방정식의 해는 유한한 시각에 한없이 커질 수 있습니다(2단원의 반례 '$y'' = 2y^3$을 바꾼 평면의 방정식'). 선형 방정식에서는 닫힌구간마다 계수의 크기 $\lVert T_{A(s)} \rVert_{\mathrm{op}}$가 상수 $K$로 눌리므로, 동차 부분 $A(t)x$의 크기는 상태의 크기의 $K$배를 넘지 못합니다. 이것이 2단원의 조건 (띠)이고, 그래서 해가 계수가 연속인 구간 전체에서 있습니다. 계수가 구간 전체에서 유계일 필요는 없습니다. (1)이 (띠)를 보이는 데 쓰는 것은 닫힌구간마다의 상한이고, 연속인 계수는 그것을 늘 가집니다. 아래 예시가 구간 전체에서는 유계가 아닌 경우입니다.

## 증명

:::idea
$F_{A,g}$의 연속은 행렬값 함수의 "시각과 벡터를 함께 움직이기"로, (띠)는 닫힌구간 위의 연산자 노름의 상한과 립시츠 조건의 아핀 꼴로 얻는다. 그러면 해의 존재와 유일성은 2단원의 전역 존재 정리이고, 중첩과 비동차의 꼴은 곡선의 미분 규칙과 $T_{A(t)}$의 선형성에서 나온다.
:::

:::hint
$(s, v)$와 $(t, w)$가 가까우면 $A(s)v$는 $A(t)w$에 가깝습니다. 이것은 [[matrix-valued-functions|행렬값 함수]]의 (1)의 (iv)입니다.
:::

:::hint
$n = 1$이면 $\mathbb{R}^1$의 모든 원소 $x$는 $x_1 e_1$이고, $1 \times 1$ 행렬과 $x$의 곱은 $a(t)x_1 e_1$입니다.
:::

:::proof
"행렬값 (n)"은 [[matrix-valued-functions|행렬값 함수]]의 번호, "연립 (n)"은 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 번호, "곡선 (n)"은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 번호, "곱 (n)"은 [[matrix-vector-product|행렬과 벡터의 곱]]의 번호이다. 곡선이나 $\mathbb{R}^n$의 원소의 같음은 값마다 확인한다([[real-function-space|실숫값 함수의 공간]], 함수의 같음).

**(1).** *연속.* $(t, w) \in I \times \mathbb{R}^n$이고 $\varepsilon > 0$이라 하자. $A$는 $t$에서 연속이므로 행렬값 (1)의 (iv)에 의해 양수 $\delta_1$이 있어, $s \in I$, $v \in \mathbb{R}^n$, $|s - t| < \delta_1$, $\lVert v - w \rVert < \delta_1$이면 $\lVert A(s)v - A(t)w \rVert < \varepsilon/2$이다. $g$는 $t$에서 연속인 곡선이므로 [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)의 (c)에 의해 양수 $\delta_2$가 있어, $s \in I$이고 $|s - t| < \delta_2$이면 $\lVert g(s) - g(t) \rVert < \varepsilon/2$이다. $\delta$를 $\delta_1$과 $\delta_2$ 가운데 작은 것이라 하면 $0 < \delta$이다. $(s, v) \in I \times \mathbb{R}^n$과 $(t, w)$의 최대 거리가 $\delta$보다 작으면 최대 거리의 정의(연립 머리말)에 의해 $|s - t| < \delta$이고 $\lVert v - w \rVert < \delta$이므로, [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (1)에 의해
$$
\begin{aligned}
&\lVert F_{A,g}(s, v) - F_{A,g}(t, w) \rVert \\
&\quad \le \lVert A(s)v - A(t)w \rVert \\
&\qquad + \lVert g(s) - g(t) \rVert \\
&\quad < \varepsilon
\end{aligned}
$$
이다. 거리공간의 연속의 (2)에 의해 $F_{A,g}$는 연속이다.

*립시츠.* $t \in I$에서의 값이 $T_{A(t)}$인 함수 $\hat{A} : I \to L(\mathbb{R}^n, \mathbb{R}^n)$을 생각하면 곱 (2)에 의해 $T_{A(t)}$는 선형사상이고, $T_{A(t)}$의 정의에 의해 모든 $(t, x)$에서 $F_{A,g}(t, x) = \hat{A}(t)x + g(t)$이다. $E = [a, b] \times \mathbb{R}^n$의 모든 점 $(t, x)$에서 $\lVert \hat{A}(t) \rVert_{\mathrm{op}} \le K$이므로, [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 (7)($S = I$, $D = I \times \mathbb{R}^n$)에 의해 $F_{A,g}$는 $E$ 위에서 상태 변수에 대하여 $K$-립시츠이다. $a < b$이고 $[a, b] \subseteq I$이면 $A$가 연속이므로 행렬값 (1)의 (ii)에 의해 그런 $K$가 있다. 따라서 (띠)가 성립하고, [[global-existence-under-global-lipschitz|전역 립시츠 조건 아래 구간 전체의 존재]]의 (1)의 둘째 문장에 의해 $F_{A,g}$는 상태 변수에 대하여 국소 립시츠이다.

**(2).** (i) (1)에 의해 $F_{A,g} : I \times \mathbb{R}^n \to \mathbb{R}^n$은 연속이고 (띠)를 만족하므로, 전역 존재 정리의 (3)이 바로 (i)이다.

(ii) [[interval]]의 정의에 의해 $I'$은 원소를 가지므로 $t_1 \in I'$을 하나 잡고 $x_1 = \varphi(t_1)$이라 하자. 연립 머리말의 정의에 의해 $\varphi$는 $I'$ 위에서 초깃값 문제 $x' = A(t)x + g(t)$, $x(t_1) = x_1$의 해이다. (i)을 $t_0 = t_1$, $x_0 = x_1$에 쓰면 $I$ 위의 해 $\Phi$가 정확히 하나 있고, $t_1 \in I' \subseteq I$이므로 $\varphi = \Phi|_{I'}$이다. $\tilde{\Phi}$도 $I$ 위의 해이고 $\varphi = \tilde{\Phi}|_{I'}$이면 $\tilde{\Phi}(t_1) = x_1$이므로 $\tilde{\Phi}$는 같은 초깃값 문제의 $I$ 위의 해이고, (i)의 유일성에 의해 $\tilde{\Phi} = \Phi$이다. 끝 문장: $\Phi_1$, $\Phi_2$가 $I$ 위의 해이고 $\Phi_1(t_1) = \Phi_2(t_1)$이면 둘 다 $I$ 위에서 초깃값 문제 $x' = A(t)x + g(t)$, $x(t_1) = \Phi_1(t_1)$의 해이므로 (i)에 의해 같다.

**(3).** $I' \subseteq I$이므로 $I'$의 모든 $t$에서 $(t, \varphi(t))$ 따위는 $I \times \mathbb{R}^n$에 든다. 연립 머리말의 (b)에 의해 $\varphi$, $\psi$는 $I'$에서 미분가능하고 $\varphi'(t) = A(t)\varphi(t)$, $\psi'(t) = A(t)\psi(t)$이다. 곡선 (3)에 의해 $\varphi + \psi$와 $c\varphi$는 $I'$에서 미분가능하고, 곱 (2)의 선형성에 의해
$$
\begin{aligned}
(\varphi + \psi)'(t) &= A(t)\varphi(t) + A(t)\psi(t) \\
&= A(t)\bigl(\varphi(t) + \psi(t)\bigr), \\
(c\varphi)'(t) &= cA(t)\varphi(t) \\
&= A(t)\bigl(c\varphi(t)\bigr)
\end{aligned}
$$
이다. 값이 모두 $0_{\mathbb{R}^n}$인 곡선은 곡선 (4)에 의해 미분가능하고 도함수의 값은 $0_{\mathbb{R}^n}$이며, [[linear-map|선형사상]]의 (T1)에 의해 $A(t)0_{\mathbb{R}^n} = 0_{\mathbb{R}^n}$이다. 따라서 세 곡선은 모두 $I'$ 위에서 $x' = A(t)x$의 해이다.

**(4).** $\psi = \varphi - \varphi_p$라 하자. $\varphi$가 해이면 곡선 (3)에 의해 $\psi$는 $I'$에서 미분가능하고, 곱 (2)의 선형성과 [[vector-space-basic-properties|벡터공간의 기본 성질]]에 의해
$$
\begin{aligned}
\psi'(t) &= \bigl(A(t)\varphi(t) + g(t)\bigr) \\
&\quad - \bigl(A(t)\varphi_p(t) + g(t)\bigr) \\
&= A(t)\psi(t)
\end{aligned}
$$
이다. 거꾸로 $\psi$가 동차 방정식의 해이면, 시각마다 $\varphi(t) = \psi(t) + \varphi_p(t)$이므로 곡선 (3)에 의해 $\varphi$는 $I'$에서 미분가능하고 $\varphi'(t) = A(t)\psi(t) + A(t)\varphi_p(t) + g(t) = A(t)\varphi(t) + g(t)$이다. 두 경우 모두 $I' \subseteq I$이므로 그래프의 조건은 저절로 성립한다.

**(5).** (i) $A$의 성분 함수는 $a$ 하나이므로 $A$는 연속이고(행렬값 함수의 연속의 정의), $g$의 성분 함수는 $h$ 하나이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (1)에 의해 $g$는 연속이다. $x \in \mathbb{R}^1$이면 $x$와 $x_1 e_1$은 $1$에서의 값이 같으므로 $x = x_1 e_1$이고, $x_1 \in \mathbb{R} = J$이므로 $\check{D}$의 정의에 의해 $\check{D} = I \times \mathbb{R}^1$이다. 곱 (1)에 의해 $A(t)x$의 $1$에서의 값은 $a(t)x_1$이므로 $A(t)x = a(t)x_1 e_1$이고, 따라서
$$
\begin{aligned}
F_{A,g}(t, x) &= a(t)x_1 e_1 + h(t)e_1 \\
&= F(t, x_1)e_1 = \check{F}(t, x)
\end{aligned}
$$
이다.

(ii) [[first-order-linear-equation|1계 선형 방정식]]의 머리말에 의해 $F$는 연속이고, [[ode-integral-solutions|적분으로 푸는 방정식]]의 해의 정의에 의해 $u$가 $I'$ 위에서 $y' = F(x, y)$의 해인 것은 정확히 $I'$의 한 점 $t_1$을 잡을 때 $u$가 $I'$ 위에서 초깃값 문제 $y' = F(x, y)$, $y(t_1) = u(t_1)$의 해일 때이다. $u$가 해라 하자. 연립 (4)의 (ii)에 의해 $\check{u}$는 $I'$ 위에서 초깃값 문제 $x' = \check{F}(t, x)$, $x(t_1) = u(t_1)e_1$의 해이고, (i)에 의해 $\check{F} = F_{A,g}$이므로 $\check{u}$는 $I'$ 위에서 $x' = A(t)x + g(t)$의 해이다. 거꾸로 곡선 $\psi$가 $I'$ 위에서 $x' = A(t)x + g(t)$의 해라 하자. $t_1 \in I'$이고 $y_0 = \psi(t_1)_1$이면 $\psi(t_1) = y_0 e_1$이므로 $\psi$는 $I'$ 위에서 초깃값 문제 $x' = \check{F}(t, x)$, $x(t_1) = y_0 e_1$의 해이다. 연립 (4)의 (iii)에 의해 $t$에서의 값이 $\psi(t)_1$인 실함수 $u$는 $I'$ 위에서 $y' = F(x, y)$, $y(t_1) = y_0$의 해, 곧 $y' = a(x)y + h(x)$의 해이고, $\psi = \check{u}$이며, $\psi = \check{v}$인 실함수 $v$는 이 $u$뿐이다. $\psi = \check{u}$인 경우에 이것을 쓰면 앞 문장의 거꾸로 방향이 된다. $\blacksquare$
:::

## 예시와 반례

:::example[계수가 구간의 끝 가까이에서 유계가 아닌 방정식]
$I = \mathbb{R}_{>0}$([[natural-logarithm]]), $n = 2$, $g$의 값이 모두 $0_{\mathbb{R}^2}$이고
$$
A(t) = \begin{pmatrix} 0 & t^{-1} \\ 0 & 0 \end{pmatrix}
$$
라 합시다. 성분 함수 $0$과 $t^{-1}$이 $\mathbb{R}_{>0}$에서 연속이므로([[natural-logarithm]]의 머리말) $A$는 연속이고, (2)의 (i)에 의해 초깃값 문제 $x' = A(t)x$, $x(1) = (0, 1)$의 해가 $\mathbb{R}_{>0}$ 전체에서 정확히 하나 있습니다. 그것은 $\varphi(t) = (\ln t, 1)$입니다. 실제로 [[natural-logarithm]]의 (1), (2)에 의해 $\varphi(1) = (0, 1)$이고 $\varphi_1'(t) = t^{-1} = t^{-1}\varphi_2(t)$, $\varphi_2'(t) = 0$이며, [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)에 의해 $A(t)\varphi(t) = (t^{-1} \cdot 1, 0)$이기 때문입니다.

$A(t)$의 $(1, 2)$ 성분 $t^{-1}$은 $\mathbb{R}_{>0}$에서 위로 유계가 아닙니다. 양수 $M$마다 $t = (M + 1)^{-1}$에서 그 값이 $M + 1$이 되어 $M$보다 크기 때문입니다. 그래도 (1)이 (띠)를 보이는 데 쓰는 것은 $[a, b] \subseteq \mathbb{R}_{>0}$인 닫힌구간마다의 상한이고, 해는 구간 전체에서 있습니다.
:::

:::counterexample[비동차 방정식의 두 해의 합]
$I = \mathbb{R}$, $n = 2$, $A$의 값이 모두 영행렬이고 $g$의 값이 모두 $e_1 = (1, 0)$이라 합시다. 방정식 $x' = A(t)x + g(t)$는 $x_1' = 1$, $x_2' = 0$입니다. $\varphi(t) = (t, 0)$과 $\psi(t) = (t, 1)$은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (4)에 의해 도함수의 값이 늘 $(1, 0)$이므로 둘 다 해입니다. 그러나 $\varphi + \psi$는 $t$에서의 값이 $(2t, 1)$이고 도함수의 값이 $(2, 0) \ne (1, 0)$이므로 해가 아닙니다. 중첩 (3)은 동차 방정식에서만 말합니다. 두 해의 차 $\psi - \varphi$는 값이 늘 $(0, 1)$인 곡선이고, (4)대로 딸린 동차 방정식 $x' = 0$의 해입니다.
:::

## 확인 질문

:::check[$n = 1$, $I = \mathbb{R}$이고 $a(t) = 2t$, $h(t) = 0$일 때, (5)의 방정식 $x' = A(t)x + g(t)$의 해 가운데 $x(0) = 3e_1$인 것은 무엇인가?]
(5)의 (ii)에 의해 1계 선형 방정식 $y' = 2ty$, $y(0) = 3$의 해 $u$에 대하여 $\check{u}$입니다. [[first-order-linear-equation|1계 선형 방정식]]의 (4)의 (ii)에 의해 $u(t) = 3\exp\bigl(\int_0^t 2s\,ds\bigr) = 3\exp(t^2)$이므로, 해는 $t$에서의 값이 $3\exp(t^2)e_1$인 곡선입니다.
:::

:::check[동차 방정식 $x' = A(t)x$의 $I$ 위의 해 $\varphi$가 어느 한 시각 $t_1$에서 $\varphi(t_1) = 0_{\mathbb{R}^n}$이면 $\varphi$는 무엇인가?]
(3)에 의해 값이 모두 $0_{\mathbb{R}^n}$인 곡선도 $I$ 위의 해이고 $t_1$에서 $\varphi$와 같은 값을 가지므로, (2)의 (ii)의 끝 문장에 의해 $\varphi$는 그 곡선입니다. 곧 $\varphi$의 값은 모든 시각에서 $0_{\mathbb{R}^n}$입니다.
:::
