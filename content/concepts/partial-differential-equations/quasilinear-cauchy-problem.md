---
title: 준선형 초깃값 문제의 국소 존재와 유일성
title_en: Local Existence and Uniqueness for the Quasilinear Cauchy Problem
aliases: [준선형 코시 문제, 비특성 초깃값 문제, 특성인 자료, quasilinear Cauchy problem, noncharacteristic Cauchy problem, characteristic data]
kind: theorem
field: partial-differential-equations
msc: ["35F25", "35A30"]
level: grad
summary: 준선형 1계 방정식의 자료가 한 점에서 비특성이면 그 점 가까이에 연속미분가능한 해가 있고 하나뿐이며, 계수와 자료의 매끄러움이 해로 이어진다. 비특성 조건이 깨지면 해가 없거나 무한히 많을 수 있고, 해가 있으려면 특성 방향이 자료의 그래프에 접해야 한다.
requires: [method-of-characteristics-for-quasilinear-equations, open-set-in-metric-space, continuously-differentiable-map, k-times-continuously-differentiable, linear-independence, open-ball, k-times-differentiable-inverse-function-theorem, differentiable-dependence-on-initial-values, rules-for-k-times-continuously-differentiable-maps, derivative-and-monotonicity, determinant-and-invertibility, chain-rule-for-total-derivative]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Quasi-Linear First Order Partial Differential Equations 절의 정리와 증명, characteristics.tex:122–261; 둘째 비고, characteristics.tex:275–360"
    checked: original
    note: "출처의 정리는 변수가 둘이고, 자료 곡선의 성분이 C_b^1(I) 에 든다고 하며, 특성곡선 위의 모든 (t,s) 에서 야코비 행렬식이 0 이 아니라고 가정한다. 이 항목은 변수의 개수를 n 으로 하고 비특성 조건을 한 점에서만 가정해 그 점 가까이의 결론을 얻는다. 출처는 유일성을 두 해의 차가 만족하는 상미분방정식으로 보이고, 이 항목은 앞 항목의 (다)로 보인다. 비고는 행렬식이 0 인 점에서 해가 있으면 벡터 (a,b,c) 와 (x₀′,y₀′,u₀′) 이 나란하다는 것을 계산하고, 자료가 특성곡선이면 해가 무한히 많을 수 있고 아니면 해가 없다고 적는다. (5)가 그 계산을 n 변수로 적은 것이고, (4)가 두 경우의 예이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
기호와 가정은 [[method-of-characteristics-for-quasilinear-equations|준선형 방정식의 특성곡선 방법]]의 것이다. 곧 $n \ge 2$이고, $\mathcal{D} \subseteq \mathbb{R}^{n+1}$과 $V \subseteq \mathbb{R}^{n-1}$은 [[open-set-in-metric-space|열린집합]]이며, $a : \mathcal{D} \to \mathbb{R}^n$, $b : \mathcal{D} \to \mathbb{R}$, $\gamma : V \to \mathbb{R}^n$, $f : V \to \mathbb{R}$는 [[continuously-differentiable-map|연속미분가능]]하고, 모든 $s \in V$에서 $(\gamma(s), f(s)) \in \mathcal{D}$이다. 방정식은
$$
\langle a(x, u(x)), Du(x) \rangle = b(x, u(x))
$$
이다. $s_0 \in V$라 하자.

**국소 해.** $W$가 $\gamma(s_0)$을 품는 $\mathbb{R}^n$의 열린집합이고 $u : W \to \mathbb{R}$가 $W$에서의 해라 하자. $s_0$을 품는 열린집합 $V_0 \subseteq V$가 있어 모든 $s \in V_0$에서 $\gamma(s) \in W$이고 $u(\gamma(s)) = f(s)$이면, $u$를 $s_0$에서의 **국소 해**라 한다.

(1)–(3)에서는 $s_0$에서 비특성 조건이 성립한다고 가정한다.

1. (존재) $s_0$에서의 국소 해가 있다.
2. (유일성) $u : W \to \mathbb{R}$와 $\tilde{u} : \tilde{W} \to \mathbb{R}$가 $s_0$에서의 국소 해이면, $\gamma(s_0)$을 품는 열린집합 $W' \subseteq W \cap \tilde{W}$이 있어 모든 $x \in W'$에서 $u(x) = \tilde{u}(x)$이다.
3. (매끄러움) $k$가 자연수이고 $a$, $b$, $\gamma$, $f$가 [[k-times-continuously-differentiable|k번 연속미분가능]]하면, $s_0$에서의 모든 국소 해는 $\gamma(s_0)$을 품는 어떤 열린집합에서 $k$번 연속미분가능하다.
4. (비특성 조건이 깨진 예) $n = 2$, $V = \mathbb{R}$, $\gamma(s) = (s, 0)$이고 방정식이 $\partial_1u = 0$이라 하자. 비특성 조건은 어느 $s_0$에서도 성립하지 않는다.
   - (i) $s_0$을 품는 어떤 열린구간에서도 $f$가 상수가 아니면 $s_0$에서의 국소 해가 없다.
   - (ii) $f = 0$이면, $\varphi(0) = 0$인 연속미분가능한 $\varphi : \mathbb{R} \to \mathbb{R}$마다 $u(x) = \varphi(x_2)$는 국소 해이다. 실수 $c$마다 얻는 $u(x) = cx_2$는 어느 둘도 $\gamma(s_0)$의 어떤 근방에서도 같지 않다.
5. (해가 있으려면) $s_0$에서 비특성 조건이 성립하지 않고 벡터의 열 $\partial_1\gamma(s_0), \dots, \partial_{n-1}\gamma(s_0)$이 [[linear-independence|일차독립]]이라 하자. $s_0$에서의 국소 해가 있으면 실수 $c_1, \dots, c_{n-1}$이 있어
   $$
   \begin{aligned}
   &a(\gamma(s_0), f(s_0)) \\
   &\quad = c_1\partial_1\gamma(s_0) + \cdots \\
   &\qquad + c_{n-1}\partial_{n-1}\gamma(s_0), \\
   &b(\gamma(s_0), f(s_0)) \\
   &\quad = c_1\partial_1f(s_0) + \cdots \\
   &\qquad + c_{n-1}\partial_{n-1}f(s_0)
   \end{aligned}
   $$
   이다.
:::

:::english
Notation and hypotheses are those of the entry on the method of characteristics for quasilinear equations. That is, $n \ge 2$; the sets $\mathcal{D} \subseteq \mathbb{R}^{n+1}$ and $V \subseteq \mathbb{R}^{n-1}$ are open; $a : \mathcal{D} \to \mathbb{R}^n$, $b : \mathcal{D} \to \mathbb{R}$, $\gamma : V \to \mathbb{R}^n$ and $f : V \to \mathbb{R}$ are continuously differentiable; and $(\gamma(s), f(s)) \in \mathcal{D}$ for every $s \in V$. The equation is
$$
\langle a(x, u(x)), Du(x) \rangle = b(x, u(x)).
$$
Let $s_0 \in V$.

**Local solutions.** Let $W \subseteq \mathbb{R}^n$ be an open set containing $\gamma(s_0)$ and let $u : W \to \mathbb{R}$ be a solution in $W$. If there is an open set $V_0 \subseteq V$ containing $s_0$ with $\gamma(s) \in W$ and $u(\gamma(s)) = f(s)$ for every $s \in V_0$, then $u$ is called a **local solution** at $s_0$.

In (1)–(3) assume the noncharacteristic condition at $s_0$.

1. (Existence) There is a local solution at $s_0$.
2. (Uniqueness) If $u : W \to \mathbb{R}$ and $\tilde{u} : \tilde{W} \to \mathbb{R}$ are local solutions at $s_0$, there is an open set $W' \subseteq W \cap \tilde{W}$ containing $\gamma(s_0)$ with $u(x) = \tilde{u}(x)$ for every $x \in W'$.
3. (Smoothness) If $k$ is a natural number and $a$, $b$, $\gamma$, $f$ are $k$ times continuously differentiable, then every local solution at $s_0$ is $k$ times continuously differentiable in some open set containing $\gamma(s_0)$.
4. (Examples where the noncharacteristic condition fails) Let $n = 2$, $V = \mathbb{R}$, $\gamma(s) = (s, 0)$, and let the equation be $\partial_1u = 0$. The noncharacteristic condition fails at every $s_0$.
   - (i) If $f$ is not constant on any open interval containing $s_0$, there is no local solution at $s_0$.
   - (ii) If $f = 0$, then for every continuously differentiable $\varphi : \mathbb{R} \to \mathbb{R}$ with $\varphi(0) = 0$ the function $u(x) = \varphi(x_2)$ is a local solution. No two of the functions $u(x) = cx_2$, one for each real $c$, agree in any neighbourhood of $\gamma(s_0)$.
5. (A necessary condition) Suppose the noncharacteristic condition fails at $s_0$ and $\partial_1\gamma(s_0), \dots, \partial_{n-1}\gamma(s_0)$ are linearly independent. If there is a local solution at $s_0$, there are real numbers $c_1, \dots, c_{n-1}$ with
   $$
   \begin{aligned}
   &a(\gamma(s_0), f(s_0)) \\
   &\quad = c_1\partial_1\gamma(s_0) + \cdots \\
   &\qquad + c_{n-1}\partial_{n-1}\gamma(s_0), \\
   &b(\gamma(s_0), f(s_0)) \\
   &\quad = c_1\partial_1f(s_0) + \cdots \\
   &\qquad + c_{n-1}\partial_{n-1}f(s_0).
   \end{aligned}
   $$
:::

## 직관

특성곡선 방법은 자료에서 곡선을 쏘아 그래프를 짭니다. 비특성 조건은 쏘는 방향이 자료의 초곡면을 벗어난다는 뜻이므로, 짧은 시간 동안은 곡선들이 초곡면의 양쪽을 한 겹으로 덮습니다. (1)은 그렇게 덮인 자리에서 해를 읽는 것이고, (2)는 해라면 어느 것이든 같은 곡선을 타고 가야 한다는 것입니다.

결론이 $\gamma(s_0)$ 가까이로 한정되는 데는 까닭이 있습니다. 매개변수 $s$가 멀리 있어도 $\gamma(s)$는 $\gamma(s_0)$ 가까이로 되돌아올 수 있고, 그때 두 자료가 어긋날 수 있습니다. 그래서 국소 해는 $s_0$ 가까이의 자료만 만족하면 된다고 정했습니다.

$\partial_i\gamma(s_0)$들이 일차독립인데 비특성 조건이 깨지면, 그 점에서 방정식은 자료의 초곡면을 따라가는 방향의 미분만 말해 줍니다. 그 방향의 미분은 자료가 이미 정했으므로, 둘이 어긋나면 해가 없고 맞으면 방정식이 그 점에서 새로 알려 주는 것이 없습니다. (5)가 맞아야 할 조건이고, (4)가 두 경우를 가장 간단한 방정식에서 보여 줍니다. $(a, b)$가 자료의 그래프에 접해야 한다는 이 조건은 필요조건일 뿐입니다.

## 증명

:::idea
존재는 앞 항목의 (가)와 (나)를 합친 것이다. 유일성은 앞 항목의 (다)를 $(s_0, 0)$ 둘레의 작은 공의 모든 점에 쓰면 나온다.
:::

:::hint
두 해를 바로 견주지 말고, 저마다 $Z \circ X^{-1}$과 견주어라.
:::

:::hint
공 안의 점 $(s, r)$와 $(s, 0)$을 잇는 선분은 공을 벗어나지 않는다. 그 선분 위에서 특성곡선이 해의 정의역에 머물게 공을 작게 잡아라.
:::

:::proof
$(X, Z)$와 $J$는 앞 항목의 것이다.

**(1).** 앞 항목의 (나)가 주는 $U$에서 $J \ne 0$이고 $X$는 단사이다. (가)에 의해 $W = X(U)$는 열린집합이고 $u(X(s, r)) = Z(s, r)$로 정한 $u$는 $W$에서의 해이다. $V_0 = \{s \in V : (s, 0) \in U\}$은 $s_0$을 품는 열린집합이고, $s \in V_0$이면 $\gamma(s) = X(s, 0) \in W$, $u(\gamma(s)) = f(s)$이다. 이 $U$와 $u$를 아래에서도 쓴다.

**(2).** $v : W_1 \to \mathbb{R}$가 $s_0$에서의 국소 해이고 $V_1$이 그 정의의 열린집합이라 하자. $X$는 연속이고 $X(s_0, 0) = \gamma(s_0) \in W_1$이므로, $(s_0, 0)$을 중심으로 하는 [[open-ball|열린 공]] $B \subseteq U$를 작게 잡아 모든 $(s, r) \in B$에서 $s \in V_1$이고 $X(s, r) \in W_1$이게 할 수 있다. $(s, r) \in B$라 하자. $|\rho| \le |r|$이면 $(s, \rho)$도 $B$에 든다. $0$과 $r$을 끝점으로 하는 닫힌구간에서 특성계의 해 $X(s, \cdot)$, $Z(s, \cdot)$은 $X(s, \rho) \in W_1$이고 $v(X(s, 0)) = v(\gamma(s)) = f(s) = Z(s, 0)$이므로, 앞 항목의 (다)에 의해
$$
v(X(s, r)) = Z(s, r) = u(X(s, r))
$$
이다. 곧 $X(B)$에서 $v = u$이다. $X(B)$는 [[k-times-differentiable-inverse-function-theorem|k번 연속미분가능한 역함수 정리]]의 (4)에 의해 열린집합이고 $\gamma(s_0)$을 품는다. 두 국소 해가 저마다 $\gamma(s_0)$을 품는 열린집합에서 $u$와 같으므로, 두 열린집합의 교집합에서 서로 같다.

**(3).** 특성계의 오른쪽 변이 $k$번 연속미분가능하므로 [[differentiable-dependence-on-initial-values|초깃값에 대한 미분가능성]]의 (5)에 의해 해는 초깃값과 $r$의 함수로 $k$번 연속미분가능하다. 여기에 $k$번 연속미분가능한 $(\gamma(s), f(s))$를 합성한 $(X, Z)$도 그렇다([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (5)). 역함수 정리의 (3)에 의해 $X|_U$의 역함수가 $k$번 연속미분가능하므로 (1)의 $u$도 그렇다. (2)에 의해 모든 국소 해는 $\gamma(s_0)$을 품는 어떤 열린집합에서 이 $u$와 같다.

**(4).** $a = (1, 0)$이고 $\gamma'(s) = (1, 0)$이므로 비특성 조건의 행렬식은 $0$이다.

(i) $u : W \to \mathbb{R}$가 국소 해라 하자. $\delta > 0$을 작게 잡아 $|s - s_0| < \delta$인 모든 $s$에서 $(s, 0) \in W$이고 $u(s, 0) = f(s)$이게 한다. 이 구간에서 $s$의 함수 $u(s, 0)$의 미분계수는 $\partial_1u(s, 0) = 0$이므로 상수이고([[derivative-and-monotonicity|도함수와 증가·감소]]), $f$가 그 구간에서 상수가 된다. 가정에 어긋난다.

(ii) $\partial_1(\varphi(x_2)) = 0$이고 $u(s, 0) = \varphi(0) = 0$이다. $c \ne c'$이면 $cx_2$와 $c'x_2$는 $x_2 \ne 0$인 모든 점에서 다르고, $\gamma(s_0)$의 모든 근방에는 그런 점이 있다.

**(5).** 비특성 조건의 행렬식이 $0$이므로 열 $a(\gamma(s_0), f(s_0)), \partial_1\gamma(s_0), \dots, \partial_{n-1}\gamma(s_0)$은 일차종속이다([[determinant-and-invertibility|행렬식과 가역성]]의 (3)의 (a)). 뒤의 $n - 1$개가 일차독립이므로 영벡터를 만드는 자명하지 않은 일차결합에서 첫 계수는 $0$이 아니고, 그것으로 나누면 첫 식의 $c_1, \dots, c_{n-1}$을 얻는다. $u$가 국소 해이면 $s_0$ 가까이에서 $u(\gamma(s)) = f(s)$이므로 [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (5)에 의해 $\partial_if(s_0) = \langle Du(\gamma(s_0)), \partial_i\gamma(s_0) \rangle$이다. 따라서
$$
\begin{aligned}
&b(\gamma(s_0), f(s_0)) \\
&\quad = \langle a(\gamma(s_0), f(s_0)), Du(\gamma(s_0)) \rangle \\
&\quad = c_1\partial_1f(s_0) + \cdots \\
&\qquad + c_{n-1}\partial_{n-1}f(s_0)
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[변수가 셋인 경우]
$n = 3$이고 방정식이 $u\,\partial_1u + u\,\partial_2u + \partial_3u = 0$, 자료가 $u(s_1, s_2, 0) = -(s_1 + s_2)$라 합시다. $a = (f(s), f(s), 1)$이고 $\partial_1\gamma = (1, 0, 0)$, $\partial_2\gamma = (0, 1, 0)$이므로 행렬식은 $1$이고, (1)과 (2)에 의해 자료의 점마다 국소 해가 하나씩 있습니다. $Z = -(s_1 + s_2)$는 일정하고 $X = (s_1 + rZ, s_2 + rZ, r)$입니다. $x_1 + x_2 = (s_1 + s_2)(1 - 2r)$이므로
$$
u(x) = -\frac{x_1 + x_2}{1 - 2x_3}
$$
입니다. 계수와 자료가 모두 다항식이지만 해는 $x_3 = 1/2$에서 끊깁니다. 정리가 가까운 곳의 해만 약속하는 까닭입니다.
:::

:::example[자료가 특성곡선 위에 놓인 경우]
$x_1\partial_1u + x_2\partial_2u = u$의 자료를 원점을 지나는 직선 $\gamma(s) = (s, 0)$에 주면 $a = (s, 0)$이 $\gamma'(s) = (1, 0)$과 나란해서 비특성 조건은 모든 $s$에서 깨집니다. (5)의 조건은 $c_1 = s$, $f(s) = sf'(s)$입니다. $f(s) = s$는 모든 점에서 이 조건을 만족하고, 실제로 $u = x_1 + cx_2$가 실수 $c$마다 해입니다. $f(s) = s^2$이면 $s \ne 0$인 점에서 $s^2 \ne 2s^2$이므로 국소 해가 없습니다.
:::

:::counterexample[(5)의 조건만으로는 모자란 경우]
$\partial_1u = 0$, $\gamma(s) = (s, 0)$, $f(s) = s^2$, $s_0 = 0$을 봅시다. (5)의 조건은 $c_1 = 1$, $0 = f'(0)$이므로 맞습니다. 그러나 $f$는 $0$을 품는 어떤 열린구간에서도 상수가 아니므로 (4)의 (i)에 의해 국소 해가 없습니다. $s_0$ 한 점에서만 조건이 맞고 바로 옆 점에서는 어긋나기 때문입니다.
:::

## 확인 질문

:::check[비특성 조건 아래에서 두 국소 해는 공통 정의역 전체에서 같습니까?]
그렇지 않을 수 있습니다. (2)가 말하는 것은 $\gamma(s_0)$의 어떤 근방에서 같다는 것뿐입니다. $\partial_1u = 0$에 자료를 세로 선분 $\gamma(s) = (0, s)$, $0 < s < 1$에 $f = 0$으로 주면 비특성이지만, 평면 전체의 두 해 $u = 0$과 $u(x) = \varphi(x_2)$는 $\varphi$가 $(0, 1)$에서 $0$이고 그 밖에서는 $0$이 아닐 수 있으므로 $0 < x_2 < 1$인 띠 밖에서 다릅니다. 자료에서 나온 특성곡선이 그 밖에는 닿지 않습니다.
:::

:::check[$a$와 $b$가 연속이기만 하면 (1)이나 (2)의 증명은 어디에서 막힙니까?]
특성계의 해가 초깃값에 대하여 연속미분가능하다는 걸음에서 막힙니다. 오른쪽 변이 연속이기만 하면 상미분방정식의 해가 하나로 정해지지 않을 수도 있어 $X(s, r)$라는 함수를 적는 것부터 안 됩니다. 이 정리는 그래서 계수의 연속미분가능을 가정합니다.
:::
