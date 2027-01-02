---
title: 완전 비선형 초깃값 문제의 국소 해
title_en: Local Solutions of the Fully Nonlinear Cauchy Problem
aliases: [완전 비선형 코시 문제, 특성띠로 만든 해, 비특성 자료의 국소 해, fully nonlinear Cauchy problem, local existence by characteristics]
kind: theorem
field: partial-differential-equations
msc: ["35F25", "35A30"]
level: grad
summary: 완전 비선형 1계 방정식의 자료에 맞는 기울기가 한 점에서 있고 그 점이 비특성이면, 특성띠를 모아 두 번 연속미분가능한 국소 해를 만든다. 그 점에서 기울기가 정해진 해는 가까이에서 하나뿐이다. 실어 나른 기울기가 정말 해의 기울기라는 것은 일차 상미분방정식의 유일성에서 나온다.
requires: [characteristic-system-of-a-nonlinear-equation, open-set-in-metric-space, second-partial-derivatives, k-times-continuously-differentiable, differentiable-dependence-on-initial-values, inverse-function-theorem, first-order-linear-equation, chain-rule-for-total-derivative, maximal-solution, k-times-differentiable-inverse-function-theorem, quasilinear-cauchy-problem]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "General First Order Partial Differential Equations 절의 정리와 증명, characteristics.tex:1048–1255; 뒤따르는 비고, characteristics.tex:1257–1293; 예, characteristics.tex:1306–1343, 1399–1456; Solution Generated as Envelope 절의 예, characteristics.tex:1912–1988"
    checked: original
    note: "출처의 정리는 변수가 둘이고, 초기띠 p₀(s), q₀(s) 가 구간 전체에서 주어지며 행렬식이 모든 (t,s) 에서 0 이 아니라고 가정한다. 1262–1293행의 비고는 한 점에서만 가정해도 된다고 적는다. 이 항목은 처음부터 한 점에서만 가정하고 n 변수로 적는다. 실어 나른 p, q 가 해의 편도함수라는 것을 특성띠를 따른 일차 상미분방정식으로 보이는 것은 출처의 증명과 같은 발상이다. 1257–1260행은 p₀, q₀ 이 주어지면 해가 하나라고 적는다. (2)는 그 점의 기울기 하나만으로 하나가 정해진다고 적는다. 출처의 예는 (∂u/∂x)² + ∂u/∂y = 0, u(x,0) = x 이고, 예시 '이차식 자료에서 한 점으로 모이는 특성곡선'은 계수가 1/2 배인 방정식에 이차식 자료를 준 것이다. 예시 '기울기가 둘이면 해도 둘'은 출처가 직선 (s, 2s) 위의 자료에서 맞는 p₀, q₀ 이 둘이어서 아이코날 방정식의 해 둘을 얻는 것(1399–1456행)과 같은 발상이다. 예시 '처음부터 끝까지: $\\partial_1u\\,\\partial_2u = u$, $u(x_1, 0) = x_1^2$'의 방정식은 출처가 해의 족과 포락면으로 푸는 예(1912–1988행)의 것이고 자료가 다르다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
기호와 말은 [[characteristic-system-of-a-nonlinear-equation|완전 비선형 방정식의 특성띠]]의 것이다. 곧 $n \ge 2$이고, $O \subseteq \mathbb{R}^{2n+1}$과 $V \subseteq \mathbb{R}^{n-1}$은 [[open-set-in-metric-space|열린집합]]이며, $\Phi : O \to \mathbb{R}$, $\gamma : V \to \mathbb{R}^n$, $f : V \to \mathbb{R}$는 [[second-partial-derivatives|두 번 연속미분가능]]하다. 방정식은
$$
\Phi(x, u(x), Du(x)) = 0
$$
이고, 해, 특성띠, $p$가 $s$에서 자료에 맞는다는 것, 비특성 조건은 그 항목의 것이다. $s_0 \in V$에서 $p_0$이 자료에 맞고 $(s_0, p_0)$에서 비특성 조건이 성립한다고 하자.

**국소 해.** $W$가 $\gamma(s_0)$을 품는 $\mathbb{R}^n$의 열린집합이고 $u : W \to \mathbb{R}$가 $W$에서의 두 번 연속미분가능한 해라 하자. $s_0$을 품는 열린집합 $V_0 \subseteq V$가 있어 모든 $s \in V_0$에서 $\gamma(s) \in W$이고 $u(\gamma(s)) = f(s)$이며, $Du(\gamma(s_0)) = p_0$이면, $u$를 $(s_0, p_0)$에서의 **국소 해**라 한다.

1. (존재) $(s_0, p_0)$에서의 국소 해가 있다.
2. (유일성) $u : W \to \mathbb{R}$와 $\tilde{u} : \tilde{W} \to \mathbb{R}$가 $(s_0, p_0)$에서의 국소 해이면, $\gamma(s_0)$을 품는 열린집합 $W' \subseteq W \cap \tilde{W}$이 있어 모든 $x \in W'$에서 $u(x) = \tilde{u}(x)$이다.
3. (특성띠로 읽기) $q$를 그 항목의 (4)가 주는 초기띠라 하고, $s$마다 특성계의 해로서 $r = 0$에서의 값이 $(\gamma(s), f(s), q(s))$인 것의 $r$에서의 값을 $(X(s, r), Z(s, r), P(s, r))$로 쓰자. $u$가 $(s_0, p_0)$에서의 국소 해이면, $(s_0, 0)$을 품는 $\mathbb{R}^n$의 열린집합 $B$가 있어 모든 $(s, r) \in B$에서
   $$
   \begin{aligned}
   u(X(s, r)) &= Z(s, r), \\
   Du(X(s, r)) &= P(s, r)
   \end{aligned}
   $$
   이고, $X(B)$는 $\gamma(s_0)$을 품는 열린집합이다.
4. (매끄러움) $k \ge 2$가 정수이고 $\Phi$, $\gamma$, $f$가 [[k-times-continuously-differentiable|k번 연속미분가능]]하면, $(s_0, p_0)$에서의 모든 국소 해는 $\gamma(s_0)$을 품는 어떤 열린집합에서 $k$번 연속미분가능하다.
:::

:::english
Notation and terms are those of the entry on the characteristic strips of a fully nonlinear equation. That is, $n \ge 2$; $O \subseteq \mathbb{R}^{2n+1}$ and $V \subseteq \mathbb{R}^{n-1}$ are open; and $\Phi : O \to \mathbb{R}$, $\gamma : V \to \mathbb{R}^n$, $f : V \to \mathbb{R}$ are twice continuously differentiable. The equation is
$$
\Phi(x, u(x), Du(x)) = 0,
$$
and solutions, characteristic strips, the phrase "$p$ fits the data at $s$" and the noncharacteristic condition are those of that entry. Let $p_0$ fit the data at $s_0 \in V$ and let the noncharacteristic condition hold at $(s_0, p_0)$.

**Local solutions.** Let $W \subseteq \mathbb{R}^n$ be an open set containing $\gamma(s_0)$ and let $u : W \to \mathbb{R}$ be a twice continuously differentiable solution in $W$. If there is an open set $V_0 \subseteq V$ containing $s_0$ with $\gamma(s) \in W$ and $u(\gamma(s)) = f(s)$ for every $s \in V_0$, and if $Du(\gamma(s_0)) = p_0$, then $u$ is called a **local solution** at $(s_0, p_0)$.

1. (Existence) There is a local solution at $(s_0, p_0)$.
2. (Uniqueness) If $u : W \to \mathbb{R}$ and $\tilde{u} : \tilde{W} \to \mathbb{R}$ are local solutions at $(s_0, p_0)$, there is an open set $W' \subseteq W \cap \tilde{W}$ containing $\gamma(s_0)$ with $u(x) = \tilde{u}(x)$ for every $x \in W'$.
3. (Reading the solution from strips) Let $q$ be the initial strip given by (4) of that entry, and for each $s$ write $(X(s, r), Z(s, r), P(s, r))$ for the value at $r$ of the solution of the characteristic system whose value at $r = 0$ is $(\gamma(s), f(s), q(s))$. If $u$ is a local solution at $(s_0, p_0)$, there is an open set $B \subseteq \mathbb{R}^n$ containing $(s_0, 0)$ such that
   $$
   \begin{aligned}
   u(X(s, r)) &= Z(s, r), \\
   Du(X(s, r)) &= P(s, r)
   \end{aligned}
   $$
   for every $(s, r) \in B$, and $X(B)$ is an open set containing $\gamma(s_0)$.
4. (Smoothness) If $k \ge 2$ is an integer and $\Phi$, $\gamma$, $f$ are $k$ times continuously differentiable, then every local solution at $(s_0, p_0)$ is $k$ times continuously differentiable in some open set containing $\gamma(s_0)$.
:::

## 직관

푸는 순서는 준선형일 때와 같습니다. 자료의 점마다 특성띠를 쏘고, $x = X(s, r)$를 거꾸로 풀고, $u = Z$로 읽습니다. 출발하기 전에 맞는 기울기 $p_0$을 하나 고르는 일이 새로 생겼습니다. 비특성 조건을 만족하는 것이 둘이면 해도 둘이고, 맞는 것이 없으면 해가 없습니다.

증명에서 새로 확인할 것도 하나 있습니다. 준선형에서는 $u = Z$로 두면 방정식이 바로 나왔습니다. 여기서는 실어 나른 $P$가 만들어 낸 함수 $u$의 기울기와 같다는 보장이 처음에는 없습니다. 방정식은 $\Phi(X, Z, P) = 0$이라고만 말하므로, $P = Du(X)$를 따로 보여야 합니다. 특성곡선의 방향으로는 $Z' = \langle P, X' \rangle$가 특성계에 들어 있어서 맞습니다. 이웃한 곡선으로 건너가는 방향의 어긋남은 일차 동차 방정식을 따르므로, 출발할 때 $0$이면 끝까지 $0$입니다.

(2)의 유일성은 기울기를 $s_0$ 한 점에서만 정해 주어도 됩니다. 해의 기울기는 연속이라 가까운 점에서 다른 답으로 건너뛸 수 없기 때문입니다.

## 증명

:::idea
초기띠에서 나온 특성띠를 모아 $X$를 뒤집고 $u = Z \circ X^{-1}$로 둔다. $\rho_i = \partial_iZ - \langle P, \partial_iX \rangle$가 $r$에 대한 일차 동차 방정식을 만족하고 $r = 0$에서 $0$이라는 것이 핵심이다.
:::

:::hint
$\partial_nX = \Phi_p$의 양변을 $s_i$로, $\Phi(X, Z, P) = 0$의 양변을 $s_i$로 편미분하여 견주어라.
:::

:::hint
유일성에서는 먼저 $Dv(\gamma(s)) = q(s)$를 보이고, 해 $v$가 이루는 특성띠를 초기띠에서 나온 특성띠와 같게 만들어라.
:::

:::proof
아래에서 $\Phi$의 편도함수에 점을 적지 않으면 $(X, Z, P)$에서의 값이다.

**준비.** 특성계의 오른쪽 변은 $\Phi$가 두 번 연속미분가능하므로 $O$에서 연속미분가능하다. $q$는 $V_1$에서 연속미분가능하다. 따라서 [[differentiable-dependence-on-initial-values|초깃값에 대한 미분가능성]]의 (2)와 (4)에 의해 $(X, Z, P)$는 $(s_0, 0)$을 품는 $\mathbb{R}^n$의 열린집합에서 정해지고 연속미분가능하다. $r = 0$에서 $i \le n - 1$이면 $\partial_iX(s_0, 0) = \partial_i\gamma(s_0)$이고 $\partial_nX(s_0, 0) = \Phi_p(\gamma(s_0), f(s_0), p_0)$이다. 비특성 조건에 의해 이 벡터들은 일차독립이므로 $X$의 $(s_0, 0)$에서의 전미분은 가역이다. [[inverse-function-theorem|다변수 역함수 정리]]의 (1)–(3)에 의해 $(s_0, 0)$을 중심으로 하는 열린 공 $B_0$이 있어, $X$는 $B_0$에서 단사이고 $B_0$의 모든 점에서 전미분이 가역이며, $W_0 = X(B_0)$은 열린집합이고 역함수 $g : W_0 \to B_0$은 연속미분가능하다. $(s, r) \in B_0$이면 $(s, 0)$과 그 사이의 점도 $B_0$에 든다.

**(1).** $W_0$에서 $u = Z \circ g$, $\pi = P \circ g$로 둔다. 둘은 연속미분가능하다.

*$\Phi$의 값.* 초기띠의 정의와 [[characteristic-system-of-a-nonlinear-equation|완전 비선형 방정식의 특성띠]]의 (1)에 의해 $B_0$에서 $\Phi(X, Z, P) = \Phi(\gamma(s), f(s), q(s)) = 0$이다.

*$Du = \pi$.* $i \le n - 1$에 대하여 $B_0$에서 $\rho_i = \partial_iZ - \langle P, \partial_iX \rangle$로 둔다. $\partial_iX$와 $\partial_iZ$는 초깃값에 대한 편도함수에 $s$만의 연속함수를 곱해 더한 것이므로, 초깃값에 대한 미분가능성의 (4)에 의해 $r$로 편미분할 수 있고 $r$과 $s_i$의 편미분을 맞바꿀 수 있다. 따라서
$$
\begin{aligned}
\partial_n\rho_i &= \partial_i\langle P, \Phi_p \rangle - \langle \partial_nP, \partial_iX \rangle \\
&\quad - \langle P, \partial_i(\Phi_p) \rangle \\
&= \langle \partial_iP, \Phi_p \rangle \\
&\quad + \langle \Phi_x + \Phi_zP, \partial_iX \rangle
\end{aligned}
$$
이다. 한편 $\Phi(X, Z, P) = 0$을 $s_i$로 편미분하면
$$
\begin{aligned}
&\langle \Phi_x, \partial_iX \rangle + \Phi_z\,\partial_iZ \\
&\quad + \langle \Phi_p, \partial_iP \rangle = 0
\end{aligned}
$$
이다. 이것을 앞 식에서 빼면
$$
\begin{aligned}
\partial_n\rho_i &= \Phi_z\langle P, \partial_iX \rangle - \Phi_z\,\partial_iZ \\
&= -\Phi_z\,\rho_i
\end{aligned}
$$
이다. 곧 $s$를 고정하면 $\rho_i(s, \cdot)$은 계수가 연속인 동차 [[first-order-linear-equation|1계 선형 방정식]]의 해이다. $q(s)$가 자료에 맞으므로 $\rho_i(s, 0) = \partial_if(s) - \langle q(s), \partial_i\gamma(s) \rangle = 0$이고, 그 항목의 (4)의 (iii)에 의해 $B_0$에서 $\rho_i = 0$이다. 그러므로 $i \le n - 1$이면 $\partial_iZ = \langle P, \partial_iX \rangle$이고, 특성계에서 $\partial_nZ = \langle P, \Phi_p \rangle = \langle P, \partial_nX \rangle$이다. $Z = u \circ X$에 [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (5)를 쓰면 모든 $j \le n$에서 $\partial_jZ = \langle Du(X), \partial_jX \rangle$이다. 따라서 $Du(X) - P$는 벡터 $\partial_1X, \dots, \partial_nX$와 모두 직교한다. 이 $n$개의 벡터는 $B_0$의 점마다 $\mathbb{R}^n$을 생성하므로 $Du(X) = P$, 곧 $W_0$에서 $Du = \pi$이다.

*마무리.* $\pi$가 연속미분가능하므로 $u$는 두 번 연속미분가능하다. $W_0$의 점 $x = X(s, r)$에서 $(x, u(x), Du(x)) = (X, Z, P) \in O$이고 $\Phi$의 값은 $0$이므로 $u$는 해이다. $(s, 0) \in B_0$이면 $u(\gamma(s)) = Z(s, 0) = f(s)$이고, $Du(\gamma(s_0)) = P(s_0, 0) = q(s_0) = p_0$이다.

**(3).** $v : W_1 \to \mathbb{R}$가 $(s_0, p_0)$에서의 국소 해이고 $V_0$이 그 정의의 열린집합이라 하자.

*초기의 기울기.* $s \in V_0$에서 $v(\gamma(s)) = f(s)$를 편미분하면 $\langle Dv(\gamma(s)), \partial_i\gamma(s) \rangle = \partial_if(s)$이고, $v$가 해이므로 $\Phi(\gamma(s), f(s), Dv(\gamma(s))) = 0$이다. 곧 $Dv(\gamma(s))$는 $s$에서 자료에 맞는다. $Dv(\gamma(s))$는 $s$에 대하여 연속이고 $s_0$에서 $p_0$이므로, $s_0$을 품는 열린집합 $V_2 \subseteq V_0 \cap V_1$이 있어 $s \in V_2$이면 $Dv(\gamma(s)) \in N$이다. 여기서 $N$은 특성띠 항목의 (4)의 것이고, 그 번호에 의해 $s \in V_2$이면 $Dv(\gamma(s)) = q(s)$이다.

*띠의 일치.* $(s_0, 0)$을 중심으로 하는 열린 공 $B \subseteq B_0$을 작게 잡아 모든 $(s, r) \in B$에서 $s \in V_2$이고 $X(s, r) \in W_1$이게 한다. $(s, r) \in B$를 고정하고 $r > 0$이라 하자. $r < 0$일 때도 같고 $r = 0$이면 이미 보였다. $[0, \rho]$의 모든 점에서 $(X, Z, P) = (X, v(X), Dv(X))$인 $\rho \in [0, r]$의 상한을 $\rho^*$라 하자. $\rho = 0$은 그런 수이고, 연속성에 의해 $\rho^*$에서도 등식이 성립한다. $v$가 두 번 연속미분가능하므로 $y \in W_1$에서의 값이 $\Phi_p(y, v(y), Dv(y))$인 함수는 연속미분가능하고, 이것을 오른쪽 변으로 하며 $y(\rho^*) = X(s, \rho^*)$인 해 $y$가 $\rho^*$를 품는 어떤 열린구간에 있다. 특성띠 항목의 (2)에 의해 $(y, v(y), Dv(y))$는 특성띠이고 $\rho^*$에서의 값이 $(X, Z, P)$와 같으므로, [[maximal-solution|최대 해]]의 (2)에 의해 $\rho^*$ 가까이에서 둘은 같다. 따라서 $\rho^* < r$일 수 없고, $(s, r)$에서 $v(X) = Z$, $Dv(X) = P$이다.

$X(B)$는 역함수 정리에 의해 열린집합이고 $\gamma(s_0) = X(s_0, 0)$을 품는다.

**(2).** (3)에 의해 두 국소 해는 저마다 $\gamma(s_0)$을 품는 열린집합에서 $Z \circ g$와 같다. 두 열린집합의 교집합에서 서로 같다.

**(4).** $\Phi$, $\gamma$, $f$가 $k$번 연속미분가능하면 특성계의 오른쪽 변과 $q$는 $k - 1$번 연속미분가능하고, $k - 1 \ge 1$이므로 초깃값에 대한 미분가능성의 (5)에 의해 $(X, Z, P)$도 그렇다. [[k-times-differentiable-inverse-function-theorem|k번 연속미분가능한 역함수 정리]]의 (3)에 의해 $g$가, 따라서 $\pi = P \circ g$가 $k - 1$번 연속미분가능하다. (1)의 $u$는 연속미분가능하고 그 편도함수는 $\pi$의 성분이므로 $u$는 $k$번 연속미분가능하다. (2)에 의해 모든 국소 해는 $\gamma(s_0)$ 가까이에서 이 $u$와 같다.
:::

## 예시와 반례

:::example[처음부터 끝까지: $\partial_1u\,\partial_2u = u$, $u(x_1, 0) = x_1^2$]
$\Phi(x, z, p) = p_1p_2 - z$, $\gamma(s) = (s, 0)$, $f(s) = s^2$입니다.

1. 맞는 $p$는 $p_1 = 2s$, $2s\,p_2 = s^2$을 만족합니다. $s \ne 0$이면 $q(s) = (2s, s/2)$ 하나이고, 비특성 조건의 행렬식은 $p_2 \cdot 0 - p_1 \cdot 1 = -2s \ne 0$입니다.
2. 특성계는 $X_1' = P_2$, $X_2' = P_1$, $Z' = 2P_1P_2$, $P' = P$이므로
   $$
   \begin{aligned}
   &X_1 = \tfrac{s}{2}(1 + e^r), \\
   &X_2 = 2s(e^r - 1), \\
   &Z = s^2e^{2r}
   \end{aligned}
   $$
   입니다.
3. $X_1 + X_2/4 = se^r$이므로 $Z = (x_1 + x_2/4)^2$입니다.
4. $u(x) = (x_1 + x_2/4)^2$이고, $\partial_1u\,\partial_2u = 2(x_1 + x_2/4) \cdot \tfrac12(x_1 + x_2/4) = u$입니다.

$s_0 = 0$에서는 $p_1 = 0$이고 아무 $p_2$나 맞으며 비특성 조건이 깨집니다. 정리는 그 점에서 아무 말도 하지 않습니다. 위의 식은 원점에서도 해이지만, 그것은 대입해서 아는 것입니다.
:::

:::example[이차식 자료에서 한 점으로 모이는 특성곡선]
$\partial_2u + (\partial_1u)^2/2 = 0$, $u(x_1, 0) = -x_1^2/2$에서 $\Phi_p = (p_1, 1)$이고 $q(s) = (-s, -s^2/2)$입니다. $P$는 일정하고 $X = (s - rs, r)$이며 $Z' = s^2 - s^2/2 = s^2/2$이므로 $Z = -s^2(1 - r)/2$입니다. $x_2 < 1$에서 $s = x_1/(1 - x_2)$이고
$$
u(x) = -\frac{x_1^2}{2(1 - x_2)}
$$
입니다. $x_2 = 1$에서 모든 특성곡선이 $(0, 1)$에 모입니다. 비특성 조건은 모든 $s$에서 성립하는데도 해는 거기서 끊깁니다.
:::

:::example[기울기가 둘이면 해도 둘]
$(\partial_1u)^2 + (\partial_2u)^2 = 1$, $u(x_1, 0) = cx_1$, $|c| < 1$이면 맞는 기울기는 $(c, \sqrt{1 - c^2})$과 $(c, -\sqrt{1 - c^2})$입니다. 해는 차례로 $cx_1 + \sqrt{1 - c^2}\,x_2$와 $cx_1 - \sqrt{1 - c^2}\,x_2$입니다. (2)가 유일성을 말하면서 $Du(\gamma(s_0)) = p_0$을 함께 요구하는 까닭입니다.
:::

:::counterexample[비특성 조건이 깨져 해가 없는 경우]
$(\partial_2u)^2 = x_1$, $u(x_1, 0) = 0$을 $s_0 = 0$에서 봅시다. $p_0 = (0, 0)$은 자료에 맞지만 $\Phi_p = (0, 2p_2)$가 영벡터여서 비특성 조건이 깨집니다. 국소 해가 있으면 $x_1 < 0$인 점에서 제곱이 음수여야 하므로 해가 없습니다.
:::

## 확인 질문

:::check[$P = Du(X)$를 확인하지 않고 $u = Z \circ X^{-1}$로 두기만 하면 무엇이 빠집니까?]
방정식이 성립한다는 결론이 빠집니다. 특성계가 주는 것은 $\Phi(X, Z, P) = 0$이고, 방정식은 $\Phi(x, u, Du) = 0$입니다. 출발 기울기를 초곡면 방향의 조건 $\langle p, \partial_i\gamma \rangle = \partial_if$에 맞지 않게 고르면 $\rho_i(s, 0) \ne 0$이 되어 실제로 $P \ne Du(X)$입니다.
:::

:::check[방정식이 준선형일 때 이 정리와 [[quasilinear-cauchy-problem|준선형 초깃값 문제의 국소 존재와 유일성]]은 무엇이 다릅니까?]
준선형 쪽은 계수와 자료가 연속미분가능하기만 하면 되고, 해도 연속미분가능한 것 전체에서 하나입니다. 이 정리는 두 번 연속미분가능을 가정하고 그런 해끼리만 견줍니다. 또 준선형이면 비특성 조건 아래에서 맞는 $p$가 연립일차방정식의 해라 정확히 하나이므로, 기울기를 고르는 일이 없습니다.
:::
