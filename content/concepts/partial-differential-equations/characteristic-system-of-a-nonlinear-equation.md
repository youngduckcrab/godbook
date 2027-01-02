---
title: 완전 비선형 방정식의 특성띠
title_en: The Characteristic Strips of a Fully Nonlinear Equation
aliases: [특성띠, 완전 비선형 1계 방정식, 특성계, 초기띠, 비특성 조건, characteristic strip, fully nonlinear first-order equation, initial strip, Charpit equations]
kind: definition
field: partial-differential-equations
msc: ["35F20", "35A30"]
level: grad
summary: 편도함수에 대하여 일차가 아닌 1계 방정식에서는 위치와 값만으로 특성곡선이 닫히지 않는다. 기울기까지 함께 적은 상미분방정식계의 해를 특성띠라 한다. 방정식의 왼쪽 변은 특성띠를 따라 일정하고, 두 번 연속미분가능한 해는 특성띠로 이루어진다. 자료에서 출발할 기울기는 없거나 여럿일 수 있고, 비특성 조건 아래에서는 한 점의 값이 가까운 점의 값을 정한다.
requires: [standard-inner-product, euclidean-metric-on-rn, rn-identifications-and-concatenation, continuously-differentiable-map, second-partial-derivatives, open-set-in-metric-space, system-of-first-order-equations, interval, determinant, method-of-characteristics-for-quasilinear-equations, k-times-continuously-differentiable, chain-rule-along-a-curve, derivative-and-monotonicity, chain-rule-for-total-derivative, symmetry-of-mixed-partial-derivatives, determinant-and-invertibility, determinant-of-transpose, invertible-linear-maps, implicit-function-theorem, k-times-differentiable-implicit-function-theorem]
sources:
  - ref: dionne-partial-differential-equations
    loc: "General First Order Partial Differential Equations 절, characteristics.tex:679–1046; 같은 절의 비고 둘, characteristics.tex:1262–1304; 아이코날 방정식의 예, characteristics.tex:1399–1496; Solution Generated as Envelope 절의 예, characteristics.tex:1912–1988"
    checked: original
    note: "출처는 변수가 둘인 F(x,y,u,p,q) = 0 을 다룬다. x, y, u 의 식(740행부터)과 p, q 의 식(889행부터)을 차례로 얻고, 초기조건의 소절(975행부터)에서 p₀(s), q₀(s) 가 만족할 두 식을 적는다. 1012–1038행이 characteristic strip 의 정의이고, 1040–1046행은 두 식의 해가 없거나 하나이거나 여럿일 수 있다고 적는다. 1262–1293행은 한 점에서 해와 행렬식 조건이 있으면 음함수 정리로 가까운 점의 p₀(s), q₀(s) 를 얻는다고 적는다. (4)가 그것을 n 변수로 적은 것이다. 예시 '직선 위의 자료와 $\\lVert Du \\rVert = 1$'은 출처의 아이코날 방정식의 예(1458–1496행)가 자료의 기울기 크기로 해의 있고 없음을 가르는 것과 같은 발상이다. 예시 '$\\partial_1u\\,\\partial_2u = u$의 특성띠'의 방정식은 출처가 매개변수 둘인 해의 족으로 푸는 예(1912–1988행)의 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $x, p \in \mathbb{R}^n$과 실수 $z$를 차례로 [[rn-identifications-and-concatenation|이어 붙인 벡터]]를 $(x, z, p) \in \mathbb{R}^{2n+1}$로 쓴다. 실숫값 함수 $u$의 편도함수를 모은 벡터를 $Du(x) = (\partial_1u(x), \dots, \partial_nu(x))$로 쓴다. 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]], 두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]]의 것이다.

**방정식과 해.** $O$는 $\mathbb{R}^{2n+1}$의 [[open-set-in-metric-space|열린집합]]이고 $\Phi : O \to \mathbb{R}$는 두 번 연속미분가능하다. 방정식
$$
\Phi(x, u(x), Du(x)) = 0
$$
을 생각한다. 열린집합 $W \subseteq \mathbb{R}^n$에서 연속미분가능한 $u : W \to \mathbb{R}$가 모든 $x \in W$에서 $(x, u(x), Du(x)) \in O$이고 이 식을 만족하면 $u$를 $W$에서의 **해**라 한다. $\Phi$의 편도함수를 자리마다 모아
$$
\begin{aligned}
\Phi_x &= (\partial_1\Phi, \dots, \partial_n\Phi), \\
\Phi_z &= \partial_{n+1}\Phi, \\
\Phi_p &= (\partial_{n+2}\Phi, \dots, \partial_{2n+1}\Phi)
\end{aligned}
$$
로 쓴다.

**특성띠.** [[system-of-first-order-equations|연립 상미분방정식]]
$$
\begin{aligned}
X' &= \Phi_p(X, Z, P), \\
Z' &= \langle P, \Phi_p(X, Z, P) \rangle, \\
P' &= -\Phi_x(X, Z, P) \\
&\quad - \Phi_z(X, Z, P)\,P
\end{aligned}
$$
를 이 방정식의 **특성계**라 하고, [[interval|구간]] 위의 해 $(X, Z, P)$를 **특성띠**(characteristic strip), 그 $X$를 **특성곡선**이라 한다.

**초기띠.** $n \ge 2$이고 $V$가 $\mathbb{R}^{n-1}$의 열린집합이며 $\gamma : V \to \mathbb{R}^n$, $f : V \to \mathbb{R}$가 두 번 연속미분가능하다고 하자. $s \in V$와 $p \in \mathbb{R}^n$이 $(\gamma(s), f(s), p) \in O$이고
$$
\begin{aligned}
&\langle p, \partial_i\gamma(s) \rangle = \partial_if(s) \\
&\qquad (i = 1, \dots, n - 1), \\
&\Phi(\gamma(s), f(s), p) = 0
\end{aligned}
$$
을 만족하면 $p$가 $s$에서 자료에 **맞는다**고 한다. 이때
$$
\begin{aligned}
&\det\bigl(\Phi_p(\gamma(s), f(s), p) \mid \partial_1\gamma(s) \\
&\qquad \mid \cdots \mid \partial_{n-1}\gamma(s)\bigr) \ne 0
\end{aligned}
$$
이면 $(s, p)$에서 **비특성 조건**이 성립한다고 한다. $\det$는 괄호 안의 벡터를 차례로 열로 갖는 행렬의 [[determinant|행렬식]]이다. 열린집합 $V_1 \subseteq V$에서 연속미분가능하고 모든 $s \in V_1$에서 $q(s)$가 $s$에서 자료에 맞는 $q : V_1 \to \mathbb{R}^n$을 $V_1$ 위의 **초기띠**라 한다.

다음이 성립한다.

1. (보존) $(X, Z, P)$가 구간 $I$ 위의 특성띠이면 $r$에서의 값이 $\Phi(X(r), Z(r), P(r))$인 함수는 $I$에서 상수이다.
2. (해는 특성띠로 이루어진다) $u$가 $W$에서의 두 번 연속미분가능한 해이고, $I$가 구간이며 $X : I \to W$가
   $$
   X' = \Phi_p(X, u(X), Du(X))
   $$
   의 해라 하자. 그러면 $(X, u(X), Du(X))$는 특성띠이다.
3. (준선형) $\mathcal{D}$가 $\mathbb{R}^{n+1}$의 열린집합이고 $a : \mathcal{D} \to \mathbb{R}^n$, $b : \mathcal{D} \to \mathbb{R}$가 두 번 연속미분가능하며, $(x, z) \in \mathcal{D}$인 $(x, z, p)$에서 $\Phi(x, z, p) = \langle a(x, z), p \rangle - b(x, z)$라 하자. $\Phi = 0$인 특성띠 $(X, Z, P)$에서
   $$
   X' = a(X, Z), \quad Z' = b(X, Z)
   $$
   이다. 곧 $(X, Z)$는 [[method-of-characteristics-for-quasilinear-equations|준선형 방정식]]의 특성계의 해이다.
4. (한 점에서 가까운 점으로) $s_0 \in V$에서 $p_0$이 자료에 맞고 $(s_0, p_0)$에서 비특성 조건이 성립한다고 하자. 그러면 $s_0$을 품는 열린집합 $V_1 \subseteq V$, $p_0$을 품는 열린집합 $N \subseteq \mathbb{R}^n$과 $V_1$ 위의 초기띠 $q$가 있어, $q(s_0) = p_0$이고 모든 $s \in V_1$에서 $q(s) \in N$이며, $s \in V_1$과 $p \in N$에 대하여 $p$가 $s$에서 자료에 맞는 것은 정확히 $p = q(s)$일 때이다. $k \ge 2$가 정수이고 $\Phi$, $\gamma$, $f$가 [[k-times-continuously-differentiable|k번 연속미분가능]]하면 $q$는 $k - 1$번 연속미분가능하다.
:::

:::english
Let $n$ be a natural number. $\mathbb{R}^n$ carries the standard inner product and the Euclidean metric. For $x, p \in \mathbb{R}^n$ and a real $z$ the concatenated vector is written $(x, z, p) \in \mathbb{R}^{2n+1}$. For a real-valued $u$ we write $Du(x) = (\partial_1u(x), \dots, \partial_nu(x))$. Continuous and twice continuous differentiability are as in their entries.

**Equation and solutions.** Let $O \subseteq \mathbb{R}^{2n+1}$ be open and let $\Phi : O \to \mathbb{R}$ be twice continuously differentiable. Consider the equation
$$
\Phi(x, u(x), Du(x)) = 0.
$$
A continuously differentiable $u : W \to \mathbb{R}$ on an open set $W \subseteq \mathbb{R}^n$ is a **solution** in $W$ if $(x, u(x), Du(x)) \in O$ and the equation holds for every $x \in W$. The partial derivatives of $\Phi$ are grouped as
$$
\begin{aligned}
\Phi_x &= (\partial_1\Phi, \dots, \partial_n\Phi), \\
\Phi_z &= \partial_{n+1}\Phi, \\
\Phi_p &= (\partial_{n+2}\Phi, \dots, \partial_{2n+1}\Phi).
\end{aligned}
$$

**Characteristic strips.** The system of ordinary differential equations
$$
\begin{aligned}
X' &= \Phi_p(X, Z, P), \\
Z' &= \langle P, \Phi_p(X, Z, P) \rangle, \\
P' &= -\Phi_x(X, Z, P) \\
&\quad - \Phi_z(X, Z, P)\,P
\end{aligned}
$$
is the **characteristic system** of the equation. A solution $(X, Z, P)$ on an interval is a **characteristic strip**, and its $X$ is a **characteristic curve**.

**Initial strips.** Let $n \ge 2$, let $V \subseteq \mathbb{R}^{n-1}$ be open, and let $\gamma : V \to \mathbb{R}^n$, $f : V \to \mathbb{R}$ be twice continuously differentiable. If $s \in V$ and $p \in \mathbb{R}^n$ satisfy $(\gamma(s), f(s), p) \in O$ and
$$
\begin{aligned}
&\langle p, \partial_i\gamma(s) \rangle = \partial_if(s) \\
&\qquad (i = 1, \dots, n - 1), \\
&\Phi(\gamma(s), f(s), p) = 0,
\end{aligned}
$$
we say that $p$ **fits** the data at $s$. If moreover
$$
\begin{aligned}
&\det\bigl(\Phi_p(\gamma(s), f(s), p) \mid \partial_1\gamma(s) \\
&\qquad \mid \cdots \mid \partial_{n-1}\gamma(s)\bigr) \ne 0,
\end{aligned}
$$
the **noncharacteristic condition** holds at $(s, p)$. Here $\det$ is the determinant of the matrix whose columns are the listed vectors. A continuously differentiable $q : V_1 \to \mathbb{R}^n$ on an open set $V_1 \subseteq V$ such that $q(s)$ fits the data at $s$ for every $s \in V_1$ is an **initial strip** on $V_1$.

The following hold.

1. (Conservation) If $(X, Z, P)$ is a characteristic strip on an interval $I$, the function with value $\Phi(X(r), Z(r), P(r))$ at $r$ is constant on $I$.
2. (Solutions are made of strips) Let $u$ be a twice continuously differentiable solution in $W$, let $I$ be an interval, and let $X : I \to W$ solve
   $$
   X' = \Phi_p(X, u(X), Du(X)).
   $$
   Then $(X, u(X), Du(X))$ is a characteristic strip.
3. (Quasilinear equations) Let $\mathcal{D} \subseteq \mathbb{R}^{n+1}$ be open, let $a : \mathcal{D} \to \mathbb{R}^n$ and $b : \mathcal{D} \to \mathbb{R}$ be twice continuously differentiable, and let $\Phi(x, z, p) = \langle a(x, z), p \rangle - b(x, z)$ for $(x, z, p)$ with $(x, z) \in \mathcal{D}$. On a characteristic strip $(X, Z, P)$ with $\Phi = 0$,
   $$
   X' = a(X, Z), \quad Z' = b(X, Z).
   $$
   That is, $(X, Z)$ solves the characteristic system of the quasilinear equation.
4. (From one point to nearby points) Let $p_0$ fit the data at $s_0 \in V$ and let the noncharacteristic condition hold at $(s_0, p_0)$. Then there are an open set $V_1 \subseteq V$ containing $s_0$, an open set $N \subseteq \mathbb{R}^n$ containing $p_0$ and an initial strip $q$ on $V_1$ such that $q(s_0) = p_0$, $q(s) \in N$ for every $s \in V_1$, and for $s \in V_1$ and $p \in N$ the vector $p$ fits the data at $s$ exactly when $p = q(s)$. If $k \ge 2$ is an integer and $\Phi$, $\gamma$, $f$ are $k$ times continuously differentiable, then $q$ is $k - 1$ times continuously differentiable.
:::

## 직관

준선형 방정식은 점 $x$와 값 $z$를 알면 어느 방향으로 갈지 정해 줍니다. 방정식이 $Du$에 대하여 일차가 아니면 그 방향 $\Phi_p$가 기울기 $p$에도 기대므로, 곡선 위에서 기울기도 함께 실어 날라야 합니다. 점과 값과 기울기를 함께 적은 것은 그래프에 접하는 얇은 띠로 볼 수 있어서 특성띠라고 부릅니다.

왜 기울기가 상미분방정식으로 움직일까요? $P = Du(X)$를 미분하면 $u$의 이계 편도함수가 나옵니다. 보통은 이것을 모릅니다. 그런데 $X$의 방향을 $\Phi_p$로 고르면, 방정식 $\Phi(x, u, Du) = 0$을 미분해서 얻는 식에 똑같은 조합이 나타나 이계 편도함수가 모두 사라집니다. 특성계의 오른쪽 변에 $x$, $z$, $p$만 남는 까닭이 이것입니다.

출발점의 기울기 $p$는 자료가 다 정해 주지 않습니다. 자료는 초곡면을 따라가는 방향의 미분만 주고, 나머지 한 방향은 방정식에서 풀어야 합니다. 그 방정식이 일차가 아니므로 답이 없을 수도, 여럿일 수도 있습니다.

## 증명

:::idea
(1)과 (2)는 미분해서 지워지는 항을 확인하는 계산이다. (4)는 식 $n$개를 미지수 $p$의 성분 $n$개에 대하여 푸는 음함수 정리이고, 비특성 조건이 바로 그 행렬식이다.
:::

:::hint
(2)에서 방정식을 $x_j$로 편미분한 식과 $\partial_ju(X)$를 $r$로 미분한 식을 나란히 적어라.
:::

:::proof
**(1).** $\Phi$는 연속미분가능하므로 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해 $\Phi(X, Z, P)$의 미분계수는
$$
\begin{aligned}
&\langle \Phi_x, X' \rangle + \Phi_zZ' + \langle \Phi_p, P' \rangle \\
&= \langle \Phi_x, \Phi_p \rangle + \Phi_z\langle P, \Phi_p \rangle \\
&\quad - \langle \Phi_p, \Phi_x \rangle - \Phi_z\langle \Phi_p, P \rangle = 0
\end{aligned}
$$
이다. 여기서 $\Phi$의 편도함수는 모두 $(X, Z, P)$에서의 값이다. 구간에서 미분계수가 $0$인 함수는 상수이다([[derivative-and-monotonicity|도함수와 증가·감소]]).

**(2).** $Z = u(X)$, $P = Du(X)$로 둔다. 곡선을 따른 연쇄법칙에 의해 $Z' = \langle Du(X), X' \rangle = \langle P, \Phi_p \rangle$이다. $u$가 두 번 연속미분가능하므로 $x$에서의 값이 $\Phi(x, u(x), Du(x))$인 함수는 연속미분가능하고 값이 $0$이다. 이것을 $x_j$로 편미분하면 [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (5)에 의해
$$
\begin{aligned}
&\partial_j\Phi + \Phi_z\,\partial_ju(x) \\
&\quad + \langle \Phi_p, \partial_j(Du)(x) \rangle = 0
\end{aligned}
$$
이다. $\Phi$의 편도함수는 $(x, u(x), Du(x))$에서의 값이고, $\partial_j(Du)(x)$는 $i$번째 성분이 $\partial_j\partial_iu(x)$인 벡터이다. [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)에 의해 그 성분은 $\partial_i\partial_ju(x)$와 같으므로 이 벡터는 $D(\partial_ju)(x)$이다. 한편 $P$의 $j$번째 성분 $P_j = \partial_ju(X)$의 미분계수는
$$
P_j' = \langle D(\partial_ju)(X), \Phi_p \rangle
$$
이므로 $P_j' = -\partial_j\Phi - \Phi_zP_j$이다. 이것이 특성계의 셋째 식이다.

**(3).** $\Phi_p(x, z, p) = a(x, z)$이므로 $X' = a(X, Z)$이고 $Z' = \langle P, a(X, Z) \rangle = \Phi(X, Z, P) + b(X, Z) = b(X, Z)$이다.

**(4).** $\{(s, p) : s \in V,\ (\gamma(s), f(s), p) \in O\}$는 $\mathbb{R}^{(n-1)+n}$의 열린집합이다. 이 위에서 값이 $\mathbb{R}^n$에 있는 함수 $G$를
$$
\begin{aligned}
G_i(s, p) &= \langle p, \partial_i\gamma(s) \rangle - \partial_if(s) \\
&\qquad (i \le n - 1), \\
G_n(s, p) &= \Phi(\gamma(s), f(s), p)
\end{aligned}
$$
로 둔다. $\gamma$와 $f$가 두 번 연속미분가능하므로 $G$는 연속미분가능하고, $p$가 $s$에서 자료에 맞는 것은 정확히 $G(s, p) = 0_{\mathbb{R}^n}$일 때이다. $(s_0, p_0)$에서 $G$를 $p$의 성분으로 편미분한 $n \times n$ 행렬의 행은 차례로 $\partial_1\gamma(s_0), \dots, \partial_{n-1}\gamma(s_0), \Phi_p$이다. 비특성 조건에 의해 이 벡터들은 일차독립이므로 이 행렬의 행렬식은 $0$이 아니고([[determinant-and-invertibility|행렬식과 가역성]]의 (3)의 (a), [[determinant-of-transpose|전치행렬의 행렬식]]의 (1)), $G$의 전미분의 $p$ 부분은 가역이다([[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)). [[implicit-function-theorem|음함수 정리]]의 (1)이 주는 $W$, $W'$, $g$를 $V_1$, $N$, $q$로 두면 된다. $\Phi$, $\gamma$, $f$가 $k$번 연속미분가능하면 $G$는 $k - 1$번 연속미분가능하고, $k - 1 \ge 1$이므로 [[k-times-differentiable-implicit-function-theorem|k번 연속미분가능한 음함수 정리]]의 (2)에 의해 $q$도 그렇다.
:::

## 예시와 반례

:::example[$\partial_1u\,\partial_2u = u$의 특성띠]
$\Phi(x, z, p) = p_1p_2 - z$이면 $\Phi_p = (p_2, p_1)$, $\Phi_x = (0, 0)$, $\Phi_z = -1$이므로 특성계는
$$
\begin{aligned}
&X_1' = P_2, \quad X_2' = P_1, \\
&Z' = 2P_1P_2, \quad P' = P
\end{aligned}
$$
입니다. 처음 값이 $x_0$, $z_0$, $p_0$이면 $P = e^rp_0$이고, $X_1$은 $(e^r - 1)p_{0,2}$만큼, $X_2$는 $(e^r - 1)p_{0,1}$만큼, $Z$는 $(e^{2r} - 1)p_{0,1}p_{0,2}$만큼 움직입니다. $\Phi = e^{2r}p_{0,1}p_{0,2} - Z = p_{0,1}p_{0,2} - z_0$은 $r$에 기대지 않습니다. 방정식의 해가 되려면 이 상수가 $0$이어야 하고, 특성띠라는 말 자체에는 그 조건이 들어 있지 않습니다.
:::

:::example[직선 위의 자료와 $\lVert Du \rVert = 1$]
$n = 2$, $\Phi(x, z, p) = (p_1^2 + p_2^2 - 1)/2$이고 자료가 실수 $c$에 대하여 $\gamma(s) = (s, 0)$, $f(s) = cs$라 합시다. 맞는 $p$는 $p_1 = c$, $p_2^2 = 1 - c^2$을 만족해야 합니다.

- $|c| < 1$이면 $p_2 = \pm\sqrt{1 - c^2}$로 둘이고, 비특성 조건의 행렬식은 $p_1 \cdot 0 - p_2 \cdot 1 = -p_2 \ne 0$입니다. 초기띠도 둘입니다.
- $|c| = 1$이면 $p_2 = 0$ 하나이고 비특성 조건이 깨집니다.
- $|c| > 1$이면 맞는 $p$가 없습니다. 자료가 초곡면을 따라 이미 $1$보다 빠르게 변하므로 기울기의 크기가 $1$일 수 없습니다.
:::

:::counterexample[비특성 조건 없이 한 점에서만 맞는 $p$]
$n = 2$, $\Phi(x, z, p) = p_2^2 - x_1$, $\gamma(s) = (s, 0)$, $f = 0$, $s_0 = 0$이라 합시다. $p_0 = (0, 0)$은 $s_0$에서 자료에 맞지만 $\Phi_p = (0, 2p_2)$가 거기서 영벡터이므로 비특성 조건이 깨집니다. $s < 0$이면 $p_2^2 = s$를 만족하는 $p_2$가 없고 $s > 0$이면 둘 있으므로, $p_0$에서 이어지는 초기띠는 $0$의 어떤 근방에서도 없습니다.
:::

## 확인 질문

:::check[$\Phi(x, z, p) = (\lVert p \rVert^2 - 1)/2$의 특성띠는 어떤 모양입니까?]
$\Phi_p = p$, $\Phi_x = 0_{\mathbb{R}^n}$, $\Phi_z = 0$이므로 $P$는 일정하고 $X = x_0 + rp_0$은 직선입니다. $Z = z_0 + r\lVert p_0 \rVert^2$이고, $\Phi = 0$이면 $\lVert p_0 \rVert = 1$이라 $Z$는 움직인 거리만큼 늘어납니다.
:::

:::check[(2)에서 해가 두 번 연속미분가능하다는 가정은 어디에 쓰입니까?]
$P = Du(X)$를 $r$로 미분하고 방정식을 $x_j$로 편미분할 때 씁니다. 연속미분가능하기만 한 해에서는 $Du(X)$가 미분가능한지부터 알 수 없습니다. 준선형이면 $P$를 쓰지 않고 $(X, Z)$만 따라가므로 이 가정이 필요하지 않습니다.
:::
