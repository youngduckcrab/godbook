---
title: 준선형 방정식의 특성곡선 방법
title_en: The Method of Characteristics for Quasilinear Equations
aliases: [준선형 편미분방정식, 특성곡선 방법, 비특성 조건, 라그랑주 방법, quasilinear first-order equation, method of characteristics, noncharacteristic condition, Lagrange method]
kind: method
field: partial-differential-equations
msc: ["35F20", "35F25", "35A30"]
level: grad
summary: 편도함수에 대하여 일차이고 계수가 미지함수의 값에도 기대는 1계 방정식을 푸는 절차이다. 자료의 점마다 상미분방정식을 풀어 해의 그래프를 곡선으로 짜고, 곡선이 덮는 자리를 거꾸로 풀어 해를 읽는다. 곡선이 자료를 가로지르면 쓸 수 있고, 야코비 행렬식이 0 이 되거나 곡선이 겹치는 곳에서 멈춘다.
requires: [standard-inner-product, euclidean-metric-on-rn, rn-identifications-and-concatenation, continuously-differentiable-map, determinant, open-set-in-metric-space, system-of-first-order-equations, interval, differentiable-dependence-on-initial-values, k-times-differentiable-inverse-function-theorem, chain-rule-along-a-curve, determinant-of-transpose, inverse-function-theorem, maximal-solution]
sources:
  - ref: dionne-partial-differential-equations
    loc: "Quasi-Linear First Order Partial Differential Equations 절, characteristics.tex:3–458; Lagrange Method 소절, characteristics.tex:460–551; Solution Generated as Envelope 절의 예, characteristics.tex:2039–2097"
    checked: original
    note: "출처는 변수가 둘인 방정식 a(x,y,u)∂u/∂x + b(x,y,u)∂u/∂y = c(x,y,u) 를 다룬다. 자료 곡선의 점마다 특성방정식을 풀고, 야코비 행렬식이 0 이 아닐 때 매개변수를 x, y 로 풀어 해의 그래프를 얻는다(62–113행). 이 항목은 변수의 개수를 n 으로 하고 같은 길을 절차로 적는다. 예 넷(362–458행)은 모두 이 절차로 푼 것이다. 라그랑주 방법의 소절은 특성곡선의 방향에 수직인 기울기 벡터장 둘로 일정한 함수 둘을 찾고, 예로 −y∂u/∂x + x∂u/∂y = 0, u(x,x) = e^x 를 푼다(517–551행). 반례 '한 특성곡선이 자료를 두 번 만나는 경우'의 방정식은 이 예의 왼쪽 변에 오른쪽 변 1 을 둔 것이다. 예시 '특성곡선이 유한한 $r$에서 끝나는 경우'의 오른쪽 변 u² 은 출처의 넷째 예(427–458행)에도 나온다. 예시 '라그랑주 방법: 따라가며 변하지 않는 양 찾기'의 왼쪽 변은 출처가 오른쪽 변을 0 으로 두고 변수분리로 푸는 예(2039–2097행)의 것과 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 2$는 정수이다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $x \in \mathbb{R}^n$과 실수 $z$를 [[rn-identifications-and-concatenation|이어 붙인 벡터]]를 $(x, z) \in \mathbb{R}^{n+1}$로 쓰고, $s \in \mathbb{R}^{n-1}$과 실수 $r$의 $(s, r) \in \mathbb{R}^n$도 그렇게 쓴다. 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이다. 실숫값 함수 $u$의 편도함수를 모은 벡터를 $Du(x) = (\partial_1u(x), \dots, \partial_nu(x))$로 쓴다. 벡터 $v_1, \dots, v_n \in \mathbb{R}^n$을 차례로 열로 갖는 행렬의 [[determinant|행렬식]]을 $\det(v_1 \mid \cdots \mid v_n)$으로 쓴다.

**준선형 방정식.** $\mathcal{D}$는 $\mathbb{R}^{n+1}$의 [[open-set-in-metric-space|열린집합]]이고 $a : \mathcal{D} \to \mathbb{R}^n$, $b : \mathcal{D} \to \mathbb{R}$는 연속미분가능하다. 방정식
$$
\langle a(x, u(x)), Du(x) \rangle = b(x, u(x))
$$
를 **준선형**(quasilinear) 1계 방정식이라 한다. 열린집합 $W \subseteq \mathbb{R}^n$에서 연속미분가능한 $u : W \to \mathbb{R}$가 모든 $x \in W$에서 $(x, u(x)) \in \mathcal{D}$이고 이 식을 만족하면 $u$를 $W$에서의 **해**라 한다.

**자료.** $V$는 $\mathbb{R}^{n-1}$의 열린집합이고 $\gamma : V \to \mathbb{R}^n$, $f : V \to \mathbb{R}$는 연속미분가능하며 모든 $s \in V$에서 $(\gamma(s), f(s)) \in \mathcal{D}$이다. 찾는 것은 $u(\gamma(s)) = f(s)$인 해이다.

**쓸 수 있는 때.** $s_0 \in V$에서
$$
\begin{aligned}
&\det\bigl(a(\gamma(s_0), f(s_0)) \mid \partial_1\gamma(s_0) \\
&\qquad \mid \cdots \mid \partial_{n-1}\gamma(s_0)\bigr) \ne 0
\end{aligned}
$$
일 때이다. 이것을 $s_0$에서의 **비특성 조건**(noncharacteristic condition)이라 한다.

**절차.**

1. (자료를 매개변수로 쓴다) $\gamma(s)$와 $f(s)$를 적고 비특성 조건을 확인한다.
2. (특성계를 푼다) $s$마다 [[system-of-first-order-equations|연립 상미분방정식]]
   $$
   \begin{aligned}
   &X' = a(X, Z), \quad Z' = b(X, Z), \\
   &X(0) = \gamma(s), \quad Z(0) = f(s)
   \end{aligned}
   $$
   을 푼다. 앞의 두 식을 **특성계**라 하고, 해의 $r$에서의 값을 $X(s, r)$, $Z(s, r)$로 쓴다. $s$를 고정한 곡선 $X(s, \cdot)$을 **특성곡선**이라 한다.
3. (거꾸로 푼다) $x = X(s, r)$를 $(s, r)$에 대하여 푼다.
4. (읽는다) $u(x) = Z(s, r)$로 둔다.
5. (확인하고 멈춘다) 얻은 식을 방정식과 자료에 대입한다. $(s, r)$의 야코비 행렬식 $J(s, r) = \det\bigl(\partial_1X \mid \cdots \mid \partial_nX\bigr)$이 $0$이 되는 곳이나 두 특성곡선이 같은 점에 닿는 곳을 넘어서는 쓰지 않는다.

**안 되는 때.** 비특성 조건이 깨질 때, $J = 0$인 점이나 $X$가 단사가 아닌 곳에 닿을 때, 한 특성곡선이 자료를 두 번 만나는데 $Z$가 두 번째 자리의 $f$와 다를 때이다.

이 절차는 다음 성질을 가진다. $(X, Z)$의 정의역은 $\mathbb{R}^n$의 열린집합이고 $(X, Z)$는 연속미분가능하다.

- (가) (정당성) $U$가 그 정의역에 포함된 열린집합이고, $X$가 $U$에서 단사이며 $U$의 모든 점에서 $J \ne 0$이라 하자. 그러면 $X(U)$는 열린집합이고, $u(X(s, r)) = Z(s, r)$로 정한 $u : X(U) \to \mathbb{R}$는 $X(U)$에서의 해이며, $(s, 0) \in U$이면 $u(\gamma(s)) = f(s)$이다.
- (나) (비특성 조건의 역할) $J(s, 0)$은 비특성 조건의 행렬식의 $(-1)^{n-1}$배이다. $s_0$에서 비특성 조건이 성립하면 $(s_0, 0)$을 품고 (가)의 가정을 만족하는 $U$가 있다.
- (다) (해는 특성곡선을 따라간다) $v$가 열린집합 $W$에서의 해이고, $I$가 $0$을 품는 [[interval|구간]]이며 $(X, Z)$가 $I$ 위에서 특성계의 해라 하자. 모든 $r \in I$에서 $X(r) \in W$이고 $v(X(0)) = Z(0)$이면, 모든 $r \in I$에서 $v(X(r)) = Z(r)$이다.
:::

:::english
Let $n \ge 2$ be an integer. $\mathbb{R}^n$ carries the standard inner product $\langle \cdot, \cdot \rangle$ and the Euclidean metric. For $x \in \mathbb{R}^n$ and a real $z$ the concatenated vector is written $(x, z) \in \mathbb{R}^{n+1}$, and likewise $(s, r) \in \mathbb{R}^n$ for $s \in \mathbb{R}^{n-1}$ and a real $r$. Continuous differentiability is as in the entry on continuously differentiable maps. For a real-valued $u$ we write $Du(x) = (\partial_1u(x), \dots, \partial_nu(x))$. The determinant of the matrix with columns $v_1, \dots, v_n \in \mathbb{R}^n$ is written $\det(v_1 \mid \cdots \mid v_n)$.

**Quasilinear equations.** Let $\mathcal{D} \subseteq \mathbb{R}^{n+1}$ be open and let $a : \mathcal{D} \to \mathbb{R}^n$, $b : \mathcal{D} \to \mathbb{R}$ be continuously differentiable. The equation
$$
\langle a(x, u(x)), Du(x) \rangle = b(x, u(x))
$$
is called a **quasilinear** first-order equation. A continuously differentiable $u : W \to \mathbb{R}$ on an open set $W \subseteq \mathbb{R}^n$ is a **solution** in $W$ if $(x, u(x)) \in \mathcal{D}$ and the equation holds for every $x \in W$.

**Data.** Let $V \subseteq \mathbb{R}^{n-1}$ be open and let $\gamma : V \to \mathbb{R}^n$, $f : V \to \mathbb{R}$ be continuously differentiable with $(\gamma(s), f(s)) \in \mathcal{D}$ for every $s \in V$. We look for a solution with $u(\gamma(s)) = f(s)$.

**When it applies.** At $s_0 \in V$ we need
$$
\begin{aligned}
&\det\bigl(a(\gamma(s_0), f(s_0)) \mid \partial_1\gamma(s_0) \\
&\qquad \mid \cdots \mid \partial_{n-1}\gamma(s_0)\bigr) \ne 0.
\end{aligned}
$$
This is the **noncharacteristic condition** at $s_0$.

**Procedure.**

1. (Parametrize the data) Write down $\gamma(s)$ and $f(s)$ and check the noncharacteristic condition.
2. (Solve the characteristic system) For each $s$ solve the system of ordinary differential equations
   $$
   \begin{aligned}
   &X' = a(X, Z), \quad Z' = b(X, Z), \\
   &X(0) = \gamma(s), \quad Z(0) = f(s).
   \end{aligned}
   $$
   The first two equations form the **characteristic system**, and the values of the solution at $r$ are written $X(s, r)$, $Z(s, r)$. For fixed $s$ the curve $X(s, \cdot)$ is a **characteristic curve**.
3. (Invert) Solve $x = X(s, r)$ for $(s, r)$.
4. (Read off) Put $u(x) = Z(s, r)$.
5. (Check and stop) Substitute the result into the equation and the data. Do not use it beyond a point where the Jacobian determinant $J(s, r) = \det\bigl(\partial_1X \mid \cdots \mid \partial_nX\bigr)$ in $(s, r)$ vanishes or where two characteristic curves reach the same point.

**When it fails.** When the noncharacteristic condition fails; when one reaches a point with $J = 0$ or a place where $X$ is not injective; when a characteristic curve meets the data twice and $Z$ differs from $f$ at the second place.

The procedure has the following properties. The domain of $(X, Z)$ is an open subset of $\mathbb{R}^n$ and $(X, Z)$ is continuously differentiable.

- (a) (Correctness) Let $U$ be an open subset of that domain such that $X$ is injective on $U$ and $J \ne 0$ at every point of $U$. Then $X(U)$ is open, the function $u : X(U) \to \mathbb{R}$ given by $u(X(s, r)) = Z(s, r)$ is a solution in $X(U)$, and $u(\gamma(s)) = f(s)$ whenever $(s, 0) \in U$.
- (b) (Role of the noncharacteristic condition) $J(s, 0)$ is $(-1)^{n-1}$ times the determinant in the noncharacteristic condition. If that condition holds at $s_0$, there is a $U$ containing $(s_0, 0)$ that satisfies the hypotheses of (a).
- (c) (Solutions follow characteristics) Let $v$ be a solution in an open set $W$, let $I$ be an interval containing $0$, and let $(X, Z)$ solve the characteristic system on $I$. If $X(r) \in W$ for every $r \in I$ and $v(X(0)) = Z(0)$, then $v(X(r)) = Z(r)$ for every $r \in I$.
:::

## 직관

해 $u$의 그래프 위의 점 $(x, u(x))$에서 벡터 $(a, b)$는 그래프에 접합니다. 방정식이 바로 그 말입니다. $x$를 $a$의 방향으로 움직이면 $u$는 $\langle a, Du \rangle = b$의 속도로 변하기 때문입니다. 그래서 $(a, b)$를 따라 흐르는 곡선은 그래프를 벗어나지 않고, 거꾸로 자료에서 나온 곡선들을 모으면 그래프가 됩니다.

[[first-order-linear-pde|1계 선형 편미분방정식]]에서는 특성곡선이 자료와 상관없이 미리 정해졌습니다. 준선형에서는 $a$가 $z$에 기대므로 자료의 값이 바뀌면 곡선의 길도 바뀝니다. 계산에서 달라지는 것은 $X$와 $Z$를 함께 풀어야 한다는 점이고, 현상에서 달라지는 것은 매끄러운 자료에서 나온 곡선끼리 부딪힐 수 있다는 점입니다.

비특성 조건은 곡선이 자료를 비스듬히라도 가로질러 나간다는 뜻입니다. 곡선이 자료를 따라 미끄러지면 자료 바깥으로 값을 실어 나를 수 없습니다. $\partial_1\gamma, \dots, \partial_{n-1}\gamma$가 일차독립이라는 것, 곧 자료의 매개변수화가 그 점에서 뭉개지지 않는다는 것도 이 조건에 들어 있습니다.

## 왜 올바른가

특성계의 오른쪽 변은 $(x, z)$의 연속미분가능한 함수이므로 [[differentiable-dependence-on-initial-values|초깃값에 대한 미분가능성]]의 (2)와 (4)를 쓸 수 있습니다. 초깃값 $(\gamma(s), f(s))$는 $s$의 연속미분가능한 함수이므로, 합성한 $(X, Z)$는 $\mathbb{R}^n$의 열린집합에서 연속미분가능합니다.

**(가).** [[k-times-differentiable-inverse-function-theorem|k번 연속미분가능한 역함수 정리]]의 (4)에 의해 $X(U)$는 열린집합이고 $X|_U$의 역함수는 연속미분가능합니다. 그래서 $u$도 연속미분가능하고, $(x, u(x)) = (X, Z)$는 $\mathcal{D}$의 점입니다. $(s, r) \in U$에서 $u(X(s, r)) = Z(s, r)$의 양변을 $r$로 미분하면 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해
$$
\langle Du(X), a(X, Z) \rangle = b(X, Z)
$$
이고, $Z = u(X)$이므로 이것이 점 $X(s, r)$에서의 방정식입니다. $(s, 0) \in U$이면 $u(\gamma(s)) = Z(s, 0) = f(s)$입니다.

**(나).** $r = 0$에서 $i \le n - 1$이면 $\partial_iX(s, 0) = \partial_i\gamma(s)$이고, $\partial_nX(s, 0) = a(\gamma(s), f(s))$입니다. 마지막 열을 이웃한 열과 $n - 1$번 맞바꾸면 맨 앞으로 오고, 맞바꿀 때마다 행렬식의 부호가 바뀝니다([[determinant-of-transpose|전치행렬의 행렬식]]의 (6)). $s_0$에서 이 값이 $0$이 아니면 [[inverse-function-theorem|다변수 역함수 정리]]의 (1), (2)가 주는 $V$를 $U$로 둡니다.

**(다).** $r \ge 0$인 쪽만 보입니다. 반대쪽도 같습니다. $r_1 \in I$, $r_1 > 0$이라 하고, $[0, r]$의 모든 점에서 $v(X) = Z$인 $r \in [0, r_1]$의 상한을 $r^*$라 합시다. 연속성에 의해 $r^*$에서도 $v(X) = Z$입니다. $y \in W$에서의 값이 $a(y, v(y))$인 함수는 연속미분가능하므로 $y' = a(y, v(y))$, $y(r^*) = X(r^*)$의 해가 $r^*$를 품는 어떤 열린구간에 있습니다. 이때 $(v(y))' = \langle Dv(y), a(y, v(y)) \rangle = b(y, v(y))$이므로 $(y, v(y))$는 특성계의 해이고, $r^*$에서의 값이 $(X, Z)$와 같습니다. 초깃값 문제의 해는 하나이므로([[maximal-solution|최대 해]]의 (2)) $r^*$ 가까이에서 $(X, Z) = (y, v(y))$, 곧 $Z = v(X)$입니다. $r^* < r_1$이면 $r^*$가 상한이라는 것에 어긋나므로 $r^* = r_1$입니다.

## 예시와 반례

:::example[처음부터 끝까지: 자료의 값이 아무 함수일 때]
방정식 $x_1\partial_1u + x_2\partial_2u = 2u$를 $u(x_1, 1) = f(x_1)$로 풉니다.

1. $\gamma(s) = (s, 1)$이고 $a(\gamma(s), f(s)) = (s, 1)$입니다. 비특성 조건의 행렬식은 $s \cdot 0 - 1 \cdot 1 = -1$이므로 모든 $s$에서 성립합니다.
2. $X_1' = X_1$, $X_2' = X_2$, $Z' = 2Z$에서 $X = (se^r, e^r)$, $Z = f(s)e^{2r}$입니다.
3. $x_2 = e^r$, $x_1 = se^r$이므로 $x_2 > 0$일 때 $r = \log x_2$, $s = x_1/x_2$입니다.
4. $u(x) = x_2^2\,f(x_1/x_2)$입니다.
5. $x_1\partial_1u = x_1x_2f'$, $x_2\partial_2u = 2x_2^2f - x_1x_2f'$이어서 더하면 $2u$입니다($f$와 $f'$은 $x_1/x_2$에서의 값). $u(x_1, 1) = f(x_1)$도 맞습니다.

$J = e^{2r} > 0$이고 특성곡선은 원점에서 나가는 반직선이라 겹치지 않습니다. 해는 반평면 $x_2 > 0$ 전체에서 있습니다. $x_2 = 0$에는 어떤 특성곡선도 닿지 않습니다.
:::

:::example[처음부터 끝까지: 특성곡선이 자료에 따라 휘는 경우]
방정식 $u\,\partial_1u + \partial_2u = 1$을 직선 $x_2 = x_1$ 위의 자료 $u = x_1/2$로 풉니다.

1. $\gamma(s) = (s, s)$, $f(s) = s/2$이고 $a = (s/2, 1)$입니다. 비특성 조건의 행렬식은 $s/2 - 1$이므로 $s = 2$만 뺍니다. $s < 2$인 쪽을 봅니다.
2. $X_2' = 1$, $Z' = 1$, $X_1' = Z$를 차례로 풀면
   $$
   \begin{aligned}
   X_2 &= s + r, \quad Z = \tfrac{s}{2} + r, \\
   X_1 &= s + \tfrac{sr}{2} + \tfrac{r^2}{2}
   \end{aligned}
   $$
   입니다.
3. $r = x_2 - s$를 $X_1$에 넣으면 $x_1 = s(1 - x_2/2) + x_2^2/2$입니다. $x_2 < 2$이면 $s = (2x_1 - x_2^2)/(2 - x_2)$로 하나 정해집니다.
4. $u = x_2 - s/2$이므로
   $$
   u(x) = \frac{4x_2 - 2x_1 - x_2^2}{2(2 - x_2)}
   $$
   입니다.
5. 대입하면 방정식이 맞고, $x_2 = x_1$에서 $(2x_1 - x_1^2)/(2(2 - x_1)) = x_1/2$입니다.

$J = 1 - (s + r)/2 = 1 - x_2/2$는 $x_2 = 2$에서 $0$입니다. 그때 $s$가 무엇이든 $X_1 = 2$이므로 모든 특성곡선이 점 $(2, 2)$에 모이고, 실어 온 값 $Z = 2 - s/2$는 저마다 다릅니다. 해는 반평면 $x_2 < 2$에서 쓰고 거기서 멈춥니다.
:::

:::example[라그랑주 방법: 따라가며 변하지 않는 양 찾기]
특성계를 $r$의 함수로 풀지 않고, 특성계를 따라 일정한 함수를 찾아도 됩니다. 변수가 둘이면 서로 독립인 것이 둘 필요합니다. 방정식 $x_1\partial_1u - x_2\partial_2u = u$를 $x_1 > 0$, $x_2 > 0$에서 $u(x_1, 1) = f(x_1)$로 풀어 봅시다. 특성계는 $X_1' = X_1$, $X_2' = -X_2$, $Z' = Z$이므로 $X_1X_2$와 $Z/X_1$이 일정합니다. 한 특성곡선 위에서 둘 다 정해지므로 $u/x_1 = g(x_1x_2)$인 함수 $g$를 찾으면 됩니다. $x_2 = 1$을 넣으면 $g(s) = f(s)/s$이고
$$
u(x) = \frac{f(x_1x_2)}{x_2}
$$
입니다. 대입하면 $x_1\partial_1u - x_2\partial_2u = x_1f' - (x_1f' - f/x_2) = u$입니다.
:::

:::example[특성곡선이 유한한 $r$에서 끝나는 경우]
$\partial_1u + \partial_2u = u^2$, $u(x_1, 0) = f(x_1)$이면 $X = (s + r, r)$, $Z = f(s)/(1 - rf(s))$입니다. $J = 1$이라 거꾸로 푸는 데는 걸림돌이 없고
$$
u(x) = \frac{f(x_1 - x_2)}{1 - x_2f(x_1 - x_2)}
$$
입니다. 그러나 $f(s) > 0$이면 $Z$가 $r = 1/f(s)$에서 한없이 커져 그 특성곡선은 거기서 끝납니다. $f = 1$이면 $u = 1/(1 - x_2)$이고 $x_2 < 1$에서만 씁니다. $f = 0$이면 $u = 0$이 모든 곳의 해입니다.
:::

:::counterexample[한 특성곡선이 자료를 두 번 만나는 경우]
$-x_2\partial_1u + x_1\partial_2u = 1$에서 자료를 $s > 0$의 $\gamma(s) = (s, 0)$에 $f = 0$으로 줍니다. $a = (0, s)$이므로 비특성 조건의 행렬식은 $0 \cdot 0 - s \cdot 1 = -s \ne 0$이고, 자료의 점마다 가까운 곳에는 해가 있습니다. 특성곡선은 $X = (s\cos r, s\sin r)$, $Z = r$인 원입니다. $r = 2\pi$에서 $X$는 처음 점 $\gamma(s)$로 돌아오는데 $Z = 2\pi$입니다. (다)에 의하면 원 전체를 품는 열린집합에서 이 자료를 만족하는 해 $v$는 $0 = v(\gamma(s)) = 2\pi$여야 하므로 없습니다. 해는 편각의 꼴이고, 반직선 하나를 잘라 낸 평면에서만 씁니다.
:::

## 확인 질문

:::check[준선형 방정식 $u\,\partial_1u + \partial_2u = 1$의 자료를 직선 $x_2 = 0$ 위에 주면 비특성 조건은 언제 성립합니까?]
언제나 성립합니다. $\gamma(s) = (s, 0)$이고 $a = (f(s), 1)$이므로 행렬식은 $f(s) \cdot 0 - 1 \cdot 1 = -1$입니다. 같은 방정식이라도 직선 $x_2 = x_1$ 위에서는 $f(s) - 1$이 되어 자료의 값이 $1$인 곳에서 깨집니다. 준선형에서는 비특성 조건이 초곡면의 모양뿐 아니라 그 위의 값에도 기댑니다.
:::

:::check[$J(s, r) \ne 0$이 모든 점에서 성립하면 $X$는 저절로 단사입니까?]
아닙니다. 위의 원 모양 특성곡선에서 $X(s, r) = (s\cos r, s\sin r)$의 $J$는 크기가 $s > 0$이지만 $X(s, 0) = X(s, 2\pi)$입니다. $J \ne 0$은 가까운 점끼리 겹치지 않는다는 것만 말하므로, (가)에서는 단사를 따로 확인합니다.
:::
