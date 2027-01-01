---
title: 평면의 평형점의 종류
title_en: Types of Equilibrium Points in the Plane
aliases: [안장형 평형점, 마디형 평형점, 나선형 평형점, 중심형 평형점, 평면 평형점의 분류, saddle, node, spiral, focus, center]
kind: definition
field: ordinary-differential-equations
msc: ["34C05", "34D20"]
level: undergrad
summary: "평면의 자율 연립 방정식의 평형점을 그 점의 야코비 행렬의 대각합과 행렬식으로 안장형, 마디형, 나선형, 선형화가 중심형인 것으로 나누고, 행렬식이 0 인 경우를 따로 둔다. 다섯 경우를 특성다항식의 근으로 읽고, 어떤 경우에 점근 안정이나 불안정이라고 말할 수 있는지, 선형화만으로는 말할 수 없는 경우가 무엇인지 밝힌다."
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, square-root-exists, definition-of-pi, matrix, matrix-vector-product, matrix-product, invertible-matrix, trace, determinant, norm-in-inner-product-space, operator-norm, total-derivative, jacobian-matrix, continuous-partials-imply-differentiable, complex-field, complex-roots-of-characteristic-polynomial, characteristic-polynomial-2x2, real-eigenvalues-2x2, matrix-exponential, equilibrium-and-stability, autonomous-scalar-equation, stability-of-linear-systems, stability-of-planar-linear-systems, stability-examples, flow-of-an-autonomous-system, flow-examples, orbit-of-an-autonomous-system, linearization-at-an-equilibrium, asymptotic-stability-by-linearization, instability-by-linearization, planar-linear-systems-normal-forms]
sources:
  - ref: lebl-diffyqs
    loc: "3.5절 Two-dimensional systems and their vector fields, Table 3.1 (p.150), Exercise 3.5.1 (p.151); 8.2.1 소절 Isolated critical points and almost linear systems (p.357); 8.2.2 소절 Stability and classification of isolated critical points, Table 8.1, Example 8.2.1 (p.358), Example 8.2.2 (p.359); 8.2.3 소절 The trouble with centers (pp.359–361); 8.2.5 소절 Exercises, Exercise 8.2.1 (p.362), 8.2.3, 8.2.4, 8.2.101 (p.363)"
    checked: original
    note: "출처의 Table 8.1 은 고윳값으로 critical point 의 종류를 나누는 표이고 node, saddle, spiral 이라는 이름을 쓴다. center 는 선형 방정식의 표인 Table 3.1 에 있고, 출처는 Table 8.1 에 center 를 넣지 않은 까닭을 8.2.3 소절에서 설명한다. 출처는 고윳값이 0 인 경우를 almost linear 의 정의에서 빼고(p.357), 표는 겹친 고윳값을 따로 말하지 않는다. 이 항목은 겹친 실고윳값을 마디형에 넣고 행렬식이 0 인 경우를 따로 둔다. 출처는 고윳값이 순허수일 때 선형화만으로 안정성을 정할 수 없다고 하며(8.2.3 소절), 이 항목의 이름 '선형화가 중심형'은 그 구별을 적은 것이다. 예시 '포물선과 직선이 만나는 두 평형점', '근이 켤레 복소수인 평형점'은 Example 8.2.1, 8.2.2, Exercise 8.2.1, 8.2.101 처럼 평형점마다 야코비 행렬로 종류를 정하는 같은 종류의 계산이다. 둘째 확인 질문의 방정식은 Exercise 3.5.1 의 mx″ + cx′ + kx = 0 에서 c = 0 인 경우이다."
  - ref: teschl-ode-dynamical-systems
    loc: "3.2절 Linear autonomous first-order systems, pp.66–69, Problem 3.14 (p.73); 9.1절 Stability of linear systems, Problem 9.2 (p.255); 9.2절 Stable and unstable manifolds, Problem 9.4, 9.5 (p.261)"
    checked: original
    note: "출처 3.2절은 평면의 선형 방정식에서 원점을 saddle, source, sink, spiral, center 로 부르고, 고윳값이 켤레 복소수가 아닌 실수일 때와 대각화되지 않을 때의 그림을 함께 다룬다. Problem 3.14 는 대각합과 행렬식의 평면에서 여러 경우가 차지하는 자리를 묻는다. 이 항목의 정의가 바로 대각합과 행렬식으로 나눈 것이다. Problem 9.2 는 2 × 2 행렬의 대각합 T 와 행렬식 D 에 대하여 TD ≠ 0 이면 hyperbolic 이고, 점근 안정인 것은 정확히 D > 0 이고 T < 0 일 때임을 보이라고 한다. 예시 '포물선과 직선이 만나는 두 평형점'은 Problem 9.4, 9.5 와 같은 종류의 계산이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-23
---

:::statement
$U$는 $\mathbb{R}^2$의 열린집합이고 $f : U \to \mathbb{R}^2$은 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다. $p \in U$는 $x' = f(x)$의 평형점이고 $f$는 $p$에서 [[total-derivative|전미분가능]]하다. $A = [Df(p)]$를 [[linearization-at-an-equilibrium|평형점에서의 선형화]]의 $2 \times 2$ 실행렬이라 하자. $\operatorname{tr} A$와 $\det A$는 [[trace|대각합]], [[determinant|행렬식]]의 것이고, "$A$의 특성다항식의 복소수 근"은 [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]의 것이다.

**평형점의 종류.**
- $p$가 **안장형 평형점**(saddle)이라는 것은 정확히 $\det A < 0$일 때이다.
- $p$가 **마디형 평형점**(node)이라는 것은 정확히 $0 < \det A$이고 $4\det A \le (\operatorname{tr} A)^2$일 때이다.
- $p$가 **나선형 평형점**(spiral, focus)이라는 것은 정확히 $\operatorname{tr} A \ne 0$이고 $(\operatorname{tr} A)^2 < 4\det A$일 때이다.
- $p$에서의 **선형화가 중심형**(center)이라는 것은 정확히 $\operatorname{tr} A = 0$이고 $0 < \det A$일 때이다. 방정식 자신이 $x' = Ax$ 꼴이고 $p = 0$이면 $0$을 **중심형 평형점**이라 한다. 이때 $[Df(0)] = A$이다(평형점에서의 선형화의 (4)).

$\det A = 0$인 평형점에는 종류를 정하지 않는다. "안장형", "중심형"은 이 뜻이고, 함수의 안장점이나 군의 중심과는 다른 말이다.

다음이 성립한다.

1. (다섯 경우와 근) $p$가 안장형인 것, $p$가 마디형인 것, $p$가 나선형인 것, $p$에서의 선형화가 중심형인 것, $\det A = 0$인 것 가운데 정확히 하나가 성립한다. $A$의 특성다항식의 복소수 근은 각 경우에 다음과 같다.
   - (i) 안장형이면 음수인 실수 하나와 양수인 실수 하나이다.
   - (ii) 마디형이면 부호가 같고 $0$이 아닌 두 실수이다. 둘이 같을 수 있다. 부호는 $\operatorname{tr} A$의 부호이다.
   - (iii) 나선형이면 $a \ne 0$, $0 < b$인 실수 $a$, $b$에 대한 $a + bi$와 $a - bi$이다. $a = \operatorname{tr} A / 2$이다.
   - (iv) 선형화가 중심형이면 $\sqrt{\det A}\,i$와 $-\sqrt{\det A}\,i$이다.
   - (v) $\det A = 0$이면 $0$과 $\operatorname{tr} A$이다. 둘이 같을 수 있다.
2. (안정성의 판정)
   - (i) $\operatorname{tr} A < 0$이고 $0 < \det A$이면 $p$는 점근 안정이다.
   - (ii) $\det A < 0$이거나 $0 < \operatorname{tr} A$이면 $p$는 불안정이다.
   - (iii) 따라서 안장형 평형점은 불안정이고, 마디형 평형점과 나선형 평형점은 $\operatorname{tr} A < 0$이면 점근 안정, $0 < \operatorname{tr} A$이면 불안정이다. (i)과 (ii)에 모두 들지 않는 것은 정확히 $p$에서의 선형화가 중심형이거나, $\det A = 0$이고 $\operatorname{tr} A \le 0$일 때이다.
3. (중심형인 선형 방정식) $A$가 $2 \times 2$ 실행렬이고 $\operatorname{tr} A = 0$, $0 < \det A$라 하자. $x' = Ax$의 평형점 $0$은 안정이지만 점근 안정이 아니다. $x \ne 0$이면 $x$에서 출발한 해는 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 뜻의 주기해이고, 그 가장 작은 주기는 $x$와 상관없이 $2\pi/\sqrt{\det A}$이다.
:::

:::english
Let $U$ be an open subset of $\mathbb{R}^2$ and let $f : U \to \mathbb{R}^2$ satisfy the assumption of the entry on equilibrium points and asymptotic stability. Let $p \in U$ be an equilibrium point of $x' = f(x)$ at which $f$ is totally differentiable, and let $A = [Df(p)]$ be the real $2 \times 2$ matrix of the entry on linearization.

**Types of equilibrium points.** The point $p$ is a **saddle** exactly when $\det A < 0$; a **node** exactly when $\det A > 0$ and $4\det A \le (\operatorname{tr} A)^2$; a **spiral** (focus) exactly when $\operatorname{tr} A \ne 0$ and $(\operatorname{tr} A)^2 < 4\det A$. The **linearization at $p$ is a center** exactly when $\operatorname{tr} A = 0$ and $\det A > 0$; if the system itself is $x' = Ax$ and $p = 0$, we then call $0$ a **center**, and here $[Df(0)] = A$. No type is assigned when $\det A = 0$.

1. (The five cases and the roots) Exactly one of the following holds: $p$ is a saddle; $p$ is a node; $p$ is a spiral; the linearization at $p$ is a center; $\det A = 0$. The complex roots of the characteristic polynomial of $A$ are, respectively: (i) one negative and one positive real number; (ii) two nonzero real numbers of the same sign, possibly equal, the sign being that of $\operatorname{tr} A$; (iii) $a + bi$ and $a - bi$ with real $a \ne 0$ and $b > 0$, where $a = \operatorname{tr} A / 2$; (iv) $\sqrt{\det A}\,i$ and $-\sqrt{\det A}\,i$; (v) $0$ and $\operatorname{tr} A$, possibly equal.
2. (Stability test) (i) If $\operatorname{tr} A < 0$ and $\det A > 0$, then $p$ is asymptotically stable. (ii) If $\det A < 0$ or $\operatorname{tr} A > 0$, then $p$ is unstable. (iii) Hence saddles are unstable, and nodes and spirals are asymptotically stable when $\operatorname{tr} A < 0$ and unstable when $\operatorname{tr} A > 0$. Neither (i) nor (ii) applies exactly when the linearization at $p$ is a center, or $\det A = 0$ and $\operatorname{tr} A \le 0$.
3. (Linear centers) Let $A$ be a real $2 \times 2$ matrix with $\operatorname{tr} A = 0$ and $\det A > 0$. The equilibrium point $0$ of $x' = Ax$ is stable but not asymptotically stable. If $x \ne 0$, the solution starting at $x$ is a periodic solution, and its minimal period is $2\pi/\sqrt{\det A}$, independently of $x$.
:::

## 직관

이름은 선형 방정식 $x' = Ax$의 해가 그리는 모양에서 왔습니다. 안장형이면 한 방향에서는 다가오고 다른 방향에서는 멀어집니다. 마디형이면 모든 해가 원점으로 다가오거나 모두 멀어지는데, 원점 둘레를 끝없이 돌지는 않습니다. 나선형이면 돌면서 다가오거나 돌면서 멀어집니다. 중심형이면 돌기만 하고 제자리로 돌아옵니다.

비선형 방정식의 평형점에도 야코비 행렬로 같은 이름을 붙입니다. 이 항목의 이름은 행렬 $A$에 관한 말이고, 안정성에 대해서는 (2)가 정리로 보장합니다. 안장형, 마디형, 나선형이면 안정성이 $A$에서 정해집니다. 실수부가 $0$보다 크거나 작다는 부등호가 엄격해서, 작은 나머지가 결론을 뒤집지 못합니다. 이와 달리 중심형은 돌아오느냐 마느냐가 아슬아슬하게 맞아떨어진 경우라 나머지가 조금만 있어도 바뀔 수 있습니다. 그래서 비선형 방정식에서는 "중심형 평형점"이라 하지 않고 "선형화가 중심형"이라고 합니다.

대각합을 가로축, 행렬식을 세로축으로 하는 평면을 그리면 다섯 경우가 한눈에 들어옵니다. 가로축 아래가 안장형, 가로축 자신이 $\det A = 0$이고, 가로축과 포물선 $4\det A = (\operatorname{tr} A)^2$ 사이(포물선 포함)가 마디형, 포물선 위쪽이 나선형입니다. 포물선 위쪽에서 세로축 위에 있는 점만 중심형입니다.

:::figure{name="planar-equilibrium-types" alt="위에는 대각합을 가로축, 행렬식을 세로축으로 하는 평면이 안장형, 마디형, 나선형 구역으로 나뉘어 있고, 대각합 −0.6, 행렬식 1.4인 자리에 주황 점이 있다. 아래에는 원점으로 감겨 들어가는 궤도와 나선형, 점근 안정이라는 글이 있다."}
$\operatorname{tr} A$와 $\det A$를 바꾸면 위의 주황 점이 옮겨 가고, 아래에서 $x' = Ax$의 궤도가 바뀝니다. $A$로는 그 값을 갖는 행렬 가운데 대각성분이 둘 다 $\operatorname{tr} A / 2$이고 왼쪽 아래 성분이 $1$인 것을 골랐습니다. 포물선, 세로축의 위쪽, 가로축을 지날 때 종류와 안정성이 어떻게 달라지는지 보십시오.
:::

## 성질의 증명

:::proof
**(1)** 실수 $\det A$는 음수, $0$, 양수 가운데 정확히 하나이다. $0 < \det A$이면 $4\det A \le (\operatorname{tr} A)^2$이거나 $(\operatorname{tr} A)^2 < 4\det A$이고, 뒤의 경우는 $\operatorname{tr} A$가 $0$인지에 따라 다시 나뉜다. $(\operatorname{tr} A)^2 < 4\det A$이면 $0 < \det A$이고, $\operatorname{tr} A = 0$이고 $0 < \det A$이면 $(\operatorname{tr} A)^2 < 4\det A$이다. 따라서 다섯 경우는 겹치지 않고 모든 경우를 덮는다.

근은 [[planar-linear-systems-normal-forms|평면 선형 연립 방정식의 세 표준 꼴]]의 (5)로 읽는다. 실수인 근 $\lambda_1$, $\lambda_2$가 (그 항목의 (3)의 경우에는 $\lambda_1 = \lambda_2 = h$로 두고) 있으면, [[characteristic-polynomial-2x2|2 × 2 행렬의 특성다항식]]의 (4)와 $\operatorname{tr} A = 2h$, $\det A = h^2$에 의해 $\lambda_1 + \lambda_2 = \operatorname{tr} A$이고 $\lambda_1\lambda_2 = \det A$이다.
- (i) $\det A < 0$이면 $\operatorname{disc} A > 0$이므로 근은 두 실수이고, 곱이 음수이므로 하나는 음수, 하나는 양수이다.
- (ii) $0 \le \operatorname{disc} A$이므로 근은 실수이다(같을 수 있다). 곱이 양수이므로 부호가 같고, 합이 $\operatorname{tr} A$이므로 그 부호는 $\operatorname{tr} A$의 부호이다.
- (iii), (iv) $\operatorname{disc} A < 0$이므로 근은 $a = \operatorname{tr} A / 2$, $b = 2^{-1}\sqrt{-\operatorname{disc} A} > 0$에 대한 $a \pm bi$이다. 나선형이면 $a \ne 0$이다. 선형화가 중심형이면 $a = 0$이고, $a^2 + b^2 = \det A$이므로 $b = \sqrt{\det A}$이다.
- (v) $\operatorname{disc} A = (\operatorname{tr} A)^2 \ge 0$이므로 근은 실수이고, 곱이 $0$이므로 하나는 $0$, 다른 하나는 합과 같은 $\operatorname{tr} A$이다.

**(2)의 (i)** [[stability-of-planar-linear-systems|평면 선형 연립 방정식의 점근 안정 판정]]의 (1)에 의해 $A$의 특성다항식의 모든 복소수 근의 실수부가 음수이다. [[asymptotic-stability-by-linearization|선형화에 의한 점근 안정 판정]]의 (1)을 쓴다.

**(2)의 (ii)** $\det A < 0$이면 (1)의 (i)에 의해 양수인 근이 있다. $0 < \operatorname{tr} A$이면, 특성다항식의 복소수 근의 (2), (3)에 의해 두 근의 합이 $\operatorname{tr} A$이므로 두 근의 실수부의 합이 양수이고, 적어도 한 근의 실수부가 양수이다. 어느 경우이든 [[instability-by-linearization|선형화에 의한 불안정 판정]]의 (1)에 의해 $p$는 불안정이다. $\det A = 0$이고 $0 < \operatorname{tr} A$인 경우도 여기에 든다.

**(2)의 (iii)** 안장형이면 (ii)이다. 마디형이면 $0 < 4\det A \le (\operatorname{tr} A)^2$이므로 $\operatorname{tr} A \ne 0$이고, 나선형이면 $0 < \det A$이고 $\operatorname{tr} A \ne 0$이다. 그래서 $\operatorname{tr} A$의 부호에 따라 (i)이나 (ii)를 쓴다. (ii)에 들지 않는 것은 정확히 $0 \le \det A$이고 $\operatorname{tr} A \le 0$일 때이다. 그 가운데 (i)에 들지 않는 것은 $\det A = 0$이거나 $\operatorname{tr} A = 0$인 것이다. $\det A = 0$이면 $\det A = 0$이고 $\operatorname{tr} A \le 0$인 경우이고, $0 < \det A$이면 $\operatorname{tr} A = 0$이어서 선형화가 중심형이다.

**(3)** $\operatorname{disc} A = -4\det A < 0$이므로 세 표준 꼴의 (4)에서 $a = 0$, $b = \sqrt{\det A}$이다. 그 $S$를 쓰면 모든 실수 $t$와 $x \in \mathbb{R}^2$에서
$$
\varphi_x(t) = S\,\rho_{S^{-1}x}(bt)
$$
이다. 여기서 $\rho_y$는 [[flow-examples|흐름의 예]]의 (5)의 방정식에서 $y$에서 출발한 해이다. 그 항목의 (5)에 의해 $\lVert \rho_y(s) \rVert = \lVert y \rVert$이고, $y \ne 0$이면 $\rho_y(s) = y$인 것은 정확히 $s \in 2\pi\mathbb{Z}$일 때이다.

(안정) $K = \lVert T_S \rVert_{\mathrm{op}}\lVert T_{S^{-1}} \rVert_{\mathrm{op}}$라 하면 [[operator-norm|선형사상의 연산자 노름]]의 (2)에 의해 모든 $t$에서
$$
\begin{aligned}
\lVert \varphi_x(t) \rVert &\le \lVert T_S \rVert_{\mathrm{op}}\lVert S^{-1}x \rVert \\
&\le K\lVert x \rVert
\end{aligned}
$$
이다. 양수 $\varepsilon$에 대하여 $\delta = \varepsilon/(1 + K)$라 하면 $\lVert x \rVert < \delta$인 모든 $x$와 모든 $t$에서 $\lVert \varphi_x(t) \rVert < \varepsilon$이므로 $0$은 안정이다.

(주기) $x \ne 0$이면 $S^{-1}x \ne 0$이고, $S$가 가역이므로 $\varphi_x(t) = x$인 것은 정확히 $\rho_{S^{-1}x}(bt) = S^{-1}x$일 때, 곧 $bt \in 2\pi\mathbb{Z}$일 때이다. $\det A \ne 0$이므로 $Ax \ne 0$이고 $x$는 평형점이 아니다. 따라서 $\varphi_x$는 주기해이고, $\varphi_x(t) = x$인 양수 $t$ 가운데 가장 작은 것은 $2\pi/b$이다.

(점근 안정이 아님) $x \ne 0$이고 $m$이 자연수이면 $\varphi_x(2\pi m/b) = x$이다. 그러므로 $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $0$으로 수렴하지 않는다. $0$에 얼마든지 가까운 $x \ne 0$이 있으므로 $0$은 점근 안정이 아니다.
:::

## 예시와 반례

:::example[포물선과 직선이 만나는 두 평형점]
$f(x) = (x_2 - x_1^2,\ x_1 - x_2)$의 평형점은 $x_2 = x_1^2$이고 $x_1 = x_2$인 점, 곧 $(0, 0)$과 $(1, 1)$입니다. 야코비 행렬의 성분은 차례로 $-2x_1$, $1$, $1$, $-1$입니다.

- $(0, 0)$에서는 $\operatorname{tr} A = -1$, $\det A = -1$이므로 안장형이고 불안정입니다.
- $(1, 1)$에서는 $\operatorname{tr} A = -3$, $\det A = 1$이고 $4 \le 9$이므로 마디형이며 점근 안정입니다.

안장형인지는 대각합을 볼 것도 없이 행렬식의 부호로 정해집니다. 대각합이 음수라는 것만으로는 점근 안정이라 할 수 없습니다.
:::

:::example[근이 켤레 복소수인 평형점]
$f(x) = (x_1 - x_2,\ x_1^2 - 1)$의 평형점은 $(1, 1)$과 $(-1, -1)$입니다. 야코비 행렬의 성분은 차례로 $1$, $-1$, $2x_1$, $0$입니다. $(1, 1)$에서는 $\operatorname{tr} A = 1$, $\det A = 2$이고 $1 < 8$이므로 나선형이며, 대각합이 양수이므로 불안정입니다. $(-1, -1)$에서는 $\det A = -2$이므로 안장형입니다.
:::

:::counterexample[행렬식이 0 이고 대각합이 음수인 두 방정식]
$f(x) = (-x_1^3, -x_2)$와 $f(x) = (x_1^3, -x_2)$는 $0$에서 야코비 행렬이 같습니다. 성분은 차례로 $0$, $0$, $0$, $-1$이고 $\operatorname{tr} A = -1$, $\det A = 0$입니다. 두 좌표가 따로 움직이므로 [[stability-examples|안정성의 예]]의 (2)에 의해, 앞의 방정식에서 $0$은 점근 안정이고 뒤의 방정식에서는 첫째 축 위에서 출발한 해가 멀어져 불안정입니다. (2)의 (iii)에서 남겨 둔 경우에는 정말로 선형화만으로 답이 정해지지 않습니다.
:::

## 확인 질문

:::check[$A = -I_2$이면 $x' = Ax$의 평형점 $0$은 어떤 종류인가?]
$\operatorname{tr} A = -2$, $\det A = 1$이고 $4\det A = 4 = (\operatorname{tr} A)^2$이므로 마디형이고 점근 안정입니다. 근은 $-1$ 하나입니다. 모든 해가 원점을 향해 곧게 다가갑니다. 겹친 근도 마디형에 넣기로 했으므로, 대각화되는 이 경우와 대각화되지 않는 경우가 모두 마디형입니다.
:::

:::check[$x_1'' = -\omega^2x_1$($0 < \omega$)을 $x_1' = x_2$, $x_2' = -\omega^2x_1$로 쓰면 원점은 어떤 종류이고 가장 작은 주기는 얼마인가?]
$\operatorname{tr} A = 0$이고 $\det A = \omega^2 > 0$이므로 중심형입니다. (3)에 의해 원점이 아닌 점에서 출발한 모든 해의 가장 작은 주기는 $2\pi/\omega$입니다. 진폭이 달라도 주기가 같다는 것은 선형 방정식의 성질입니다.
:::
