---
title: 해밀토니안과 정준방정식
title_en: The Hamiltonian and the Canonical Equations
aliases: [정준방정식, 해밀턴의 정준방정식, 해밀턴 방정식, 라그랑지언의 해밀토니안, 운동량 변수, Hamilton's equations, canonical equations, Hamiltonian of a Lagrangian]
kind: theorem
field: calculus-of-variations
msc: ["49K05", "70H05"]
level: undergrad
summary: 라그랑지언을 기울기 변수에 대해 르장드르 변환하면 해밀토니안이 되고, 2계인 오일러–라그랑주 방정식은 위치와 운동량에 관한 1계 방정식 둘이 된다. 기울기에 대한 이계 편도함수가 양수이고 기울기의 범위가 구간이라는 가정에서 두 방정식의 해는 하나씩 맞고, 극값곡선은 양쪽으로 조금 더 늘어난다.
requires: [legendre-transform, variational-functional, euler-lagrange-equation, rules-for-higher-derivatives-of-real-functions, interval, open-set-in-metric-space, second-partial-derivatives, continuously-differentiable-map, rules-for-k-times-continuously-differentiable-maps, partial-derivative, jacobian-matrix, chain-rule-along-a-curve, curves-and-mean-value-inequality, operator-norm, determinant, determinant-and-invertibility, invertible-linear-maps, inverse-function-theorem, derivative-and-monotonicity, rn-identifications-and-concatenation, lipschitz-in-the-state-variable, maximal-solution, hamiltonian-system-in-the-plane]
proof: full
sources:
  - ref: chua-variational-principles
    loc: "해밀토니안 소절 (원고 1097–1143행)"
    checked: original
    note: "출처는 라그랑지언의 속도에 대한 르장드르 변환으로 해밀토니안을 정하고 두 정준방정식을 끌어낸다. 정의역과 미분가능 횟수는 적지 않는다."
  - ref: soga-tonelli-calculus-of-variations
    loc: "식 (2.1) (p.4)과 그 뒤의 관계식 (p.5)"
    checked: original
    note: "출처는 기울기에 대해 초선형으로 커지는 라그랑지언을 가정해 모든 운동량에서 해밀토니안을 정하고, ∂H/∂p = ξ 와 ∂H/∂x = −∂L/∂x 를 적는다. 이 항목은 커지는 빠르기를 가정하지 않고 그 대신 해밀토니안의 정의역을 L_p 의 값으로 제한한다. (1), (2)의 매끄러움과 (3)의 역방향, (5)의 연장은 이 사이트의 역함수 정리와 최대 해로 다시 증명했다."
  - ref: zia-redish-mckay-legendre-transform
    loc: "THE MATHEMATICS OF THE LEGENDRE TRANSFORM 절 (pp.2–4)"
    checked: original
    note: "기울기 변수 하나에 대한 변환의 식을 대조했다."
  - ref: teschl-ode-dynamical-systems
    loc: "8.3절 Hamiltonian mechanics, 식 (8.39)–(8.44) (p.239), 식 (8.47) (p.240), Problem 8.9 (p.241)"
    checked: original
    note: "출처는 운동량이 속도의 미분동형사상일 때 르장드르 변환으로 해밀토니안을 정하고, 정준방정식을 pv − H 의 적분의 오일러–라그랑주 방정식으로 얻는다. 라그랑지언에 시각이 들어 있지 않은 경우만 쓰며, 이때 해밀토니안이 일정하다는 (8.47)이 (4)의 마지막 부분이다. Problem 8.9 는 이계도함수의 행렬식이 0 이 아닌 점 가까이에서 르장드르 변환을 다룬다."
  - ref: houchmandzadeh-hamilton-jacobi
    loc: "식 (3)–(5) (pp.2–3)"
    checked: original
    note: "출처는 운동량을 정하고 H = pq̇ − L 로 두어 정준방정식 (4)를 적은 뒤, 해를 따른 H 의 변화율이 ∂H/∂t 라는 (5)와 H 에 시각이 들어 있지 않으면 일정하다는 것을 얻는다. (3)과 (4)에 해당한다. 미분가능성의 가정은 적지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
라그랑지언, 기울기 변수와 $L_x$, $L_y$, $L_p$, $L_{pp}$는 [[variational-functional|변분 문제와 범함수]]의 것이고, 극값곡선은 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 것이며, 르장드르 변환은 [[legendre-transform|르장드르 변환]]의 것이다. 미지함수가 하나인 경우만 다룬다. $\Omega$는 $\mathbb{R}^3$의 공집합이 아닌 [[open-set-in-metric-space|열린집합]]이고, 라그랑지언 $L : \Omega \to \mathbb{R}$는 [[second-partial-derivatives|두 번 연속미분가능]]하며 다음 둘을 만족한다고 하자.

- (가) $\Omega$의 모든 점에서 $L_{pp} > 0$이다.
- (나) $(x, y) \in \mathbb{R}^2$마다 $\Omega_{x,y} = \{p \in \mathbb{R} : (x, y, p) \in \Omega\}$는 공집합이거나 [[interval|구간]]이다.

**운동량과 해밀토니안.** $(x, y, p) \in \Omega$일 때 수 $L_p(x, y, p)$를 그 점의 **운동량**(momentum)이라 한다. 운동량의 변수는 $z$로 쓴다.
$$
\begin{aligned}
\Omega^* = \{&(x, y, L_p(x, y, p)) : \\
&(x, y, p) \in \Omega\}
\end{aligned}
$$
로 둔다. 아래 (1)에 의해 $(x, y, z) \in \Omega^*$이면 $L_p(x, y, p) = z$인 $p \in \Omega_{x,y}$가 정확히 하나 있다. 그것을 $\theta(x, y, z)$로 쓰고
$$
\begin{aligned}
&H(x, y, z) \\
&\quad = z\,\theta(x, y, z) \\
&\qquad - L(x, y, \theta(x, y, z))
\end{aligned}
$$
로 정한 함수 $H : \Omega^* \to \mathbb{R}$를 $L$의 **해밀토니안**(Hamiltonian)이라 한다. 편도함수를 $H_x = \partial_1 H$, $H_y = \partial_2 H$, $H_z = \partial_3 H$로 쓴다.

다음이 성립한다.

1. (변수 바꾸기) $\Omega_{x,y} \ne \emptyset$이면 $p$의 함수 $L(x, y, p)$는 $\Omega_{x,y}$에서 르장드르 변환의 가정을 만족하고, $z$의 함수 $H(x, y, z)$가 그 르장드르 변환이다. $\Omega^*$는 $\mathbb{R}^3$의 열린집합이고, $(x, y, p)$를 $(x, y, L_p(x, y, p))$로 보내는 함수 $\Omega \to \Omega^*$는 전단사이며, $\theta : \Omega^* \to \mathbb{R}$는 [[continuously-differentiable-map|연속미분가능]]하다.
2. (편도함수) $H$는 두 번 연속미분가능하고, $\Omega^*$의 모든 점에서
   $$
   \begin{aligned}
   H_z &= \theta, \\
   H_y &= -L_y(x, y, \theta), \\
   H_x &= -L_x(x, y, \theta)
   \end{aligned}
   $$
   이며 $\partial_3 H_z = 1/L_{pp}(x, y, \theta) > 0$이다.
3. (정준방정식) $a < b$라 하자.
   - (i) $y : [a, b] \to \mathbb{R}$가 $L$의 극값곡선이고 $z(x) = L_p(x, y(x), y'(x))$이면, $y$와 $z$는 연속미분가능하고 모든 $x \in [a, b]$에서 $(x, y(x), z(x)) \in \Omega^*$이며
     $$
     \begin{aligned}
     y'(x) &= H_z(x, y(x), z(x)), \\
     z'(x) &= -H_y(x, y(x), z(x))
     \end{aligned}
     $$
     이다. 이 두 식을 $L$의 **정준방정식**(canonical equations)이라 한다.
   - (ii) 거꾸로 $y$, $z : [a, b] \to \mathbb{R}$가 미분가능하고 모든 $x$에서 $(x, y(x), z(x)) \in \Omega^*$이며 정준방정식을 만족하면, $y$는 [[rules-for-higher-derivatives-of-real-functions|2번 연속미분가능]]한 $L$의 극값곡선이고 $z(x) = L_p(x, y(x), y'(x))$이다.
4. (해를 따른 해밀토니안) $y$, $z$가 (3)의 것이면 $h(x) = H(x, y(x), z(x))$는 미분가능하고 $h'(x) = H_x(x, y(x), z(x))$이다. 또 $h = -(L - y'L_p)$이다. 특히 $\Omega$에서 $L_x = 0$이면 $h$는 상수함수이다. $U$가 $\mathbb{R}^2$의 열린집합이고 $\Omega^* = \{(x, y, z) : (y, z) \in U\}$이며 $H(x, y, z)$가 $x$에 무관하면, 정준방정식은 $(y, z)$에서의 값이 $H(x, y, z)$인 함수 $U \to \mathbb{R}$의 [[hamiltonian-system-in-the-plane|평면의 해밀턴계]]이다.
5. (초깃값과 연장) $D = \{(x, (y, z)) : (x, y, z) \in \Omega^*\} \subseteq \mathbb{R} \times \mathbb{R}^2$라 하고 $D$에서 $F(x, (y, z)) = (H_z, -H_y)$라 하자.
   - (i) $D$는 열린집합이고, $F$는 연속이며 [[lipschitz-in-the-state-variable|상태 변수에 대하여 국소 립시츠]]이다. 따라서 $(x_0, y_0, z_0) \in \Omega^*$마다 $y(x_0) = y_0$, $z(x_0) = z_0$인 정준방정식의 [[maximal-solution|최대 해]]가 정확히 하나 있고, 그 최대 구간은 최댓값도 최솟값도 갖지 않는다.
   - (ii) $y : [a, b] \to \mathbb{R}$가 $L$의 극값곡선이면, $\delta > 0$과 $[a - \delta, b + \delta]$에서 $L$의 극값곡선인 $\tilde{y}$가 있어 $[a, b]$에서 $\tilde{y} = y$이다.
   - (iii) $y_1$, $y_2$가 $[a, b]$에서 $L$의 극값곡선이고 어떤 $x_0 \in [a, b]$에서 $y_1(x_0) = y_2(x_0)$, $y_1'(x_0) = y_2'(x_0)$이면 $y_1 = y_2$이다.
:::

:::english
We treat only the case of one unknown function. Let $\Omega$ be a nonempty open subset of $\mathbb{R}^3$, and let the Lagrangian $L : \Omega \to \mathbb{R}$ be twice continuously differentiable and satisfy the following two conditions.

- (a) $L_{pp} > 0$ at every point of $\Omega$.
- (b) For each $(x, y) \in \mathbb{R}^2$, the set $\Omega_{x,y} = \{p \in \mathbb{R} : (x, y, p) \in \Omega\}$ is empty or an interval.

**Momentum and Hamiltonian.** For $(x, y, p) \in \Omega$ the number $L_p(x, y, p)$ is called the *momentum* at that point. The momentum variable is written $z$. Put $\Omega^* = \{(x, y, L_p(x, y, p)) : (x, y, p) \in \Omega\}$. By (1) below, for $(x, y, z) \in \Omega^*$ there is exactly one $p \in \Omega_{x,y}$ with $L_p(x, y, p) = z$. Denote it by $\theta(x, y, z)$. The function $H : \Omega^* \to \mathbb{R}$ given by $H(x, y, z) = z\,\theta(x, y, z) - L(x, y, \theta(x, y, z))$ is called the *Hamiltonian* of $L$. Its partial derivatives are written $H_x$, $H_y$, $H_z$.

The following hold.

1. (Change of variables) If $\Omega_{x,y} \ne \emptyset$, then $L(x, y, p)$ as a function of $p$ satisfies on $\Omega_{x,y}$ the hypotheses for the Legendre transform, and $H(x, y, z)$ as a function of $z$ is its Legendre transform. $\Omega^*$ is open in $\mathbb{R}^3$, the map $\Omega \to \Omega^*$ sending $(x, y, p)$ to $(x, y, L_p(x, y, p))$ is a bijection, and $\theta : \Omega^* \to \mathbb{R}$ is continuously differentiable.
2. (Partial derivatives) $H$ is twice continuously differentiable, and at every point of $\Omega^*$ we have $H_z = \theta$, $H_y = -L_y(x, y, \theta)$, $H_x = -L_x(x, y, \theta)$, and $\partial_3 H_z = 1/L_{pp}(x, y, \theta) > 0$.
3. (Canonical equations) Let $a < b$.
   - (i) If $y : [a, b] \to \mathbb{R}$ is an extremal of $L$ and $z(x) = L_p(x, y(x), y'(x))$, then $y$ and $z$ are continuously differentiable, $(x, y(x), z(x)) \in \Omega^*$ for all $x \in [a, b]$, and $y' = H_z(x, y, z)$, $z' = -H_y(x, y, z)$. These two equations are called the *canonical equations* of $L$.
   - (ii) Conversely, if $y, z : [a, b] \to \mathbb{R}$ are differentiable, $(x, y(x), z(x)) \in \Omega^*$ for all $x$, and the canonical equations hold, then $y$ is a twice continuously differentiable extremal of $L$ and $z(x) = L_p(x, y(x), y'(x))$.
4. (The Hamiltonian along a solution) For $y$, $z$ as in (3), $h(x) = H(x, y(x), z(x))$ is differentiable and $h'(x) = H_x(x, y(x), z(x))$. Also $h = -(L - y'L_p)$. In particular, if $L_x = 0$ on $\Omega$, then $h$ is constant. If $U$ is open in $\mathbb{R}^2$, $\Omega^* = \{(x, y, z) : (y, z) \in U\}$ and $H(x, y, z)$ does not depend on $x$, then the canonical equations are the Hamiltonian system in the plane of the function $U \to \mathbb{R}$ with value $H(x, y, z)$ at $(y, z)$.
5. (Initial values and extension) Let $D = \{(x, (y, z)) : (x, y, z) \in \Omega^*\} \subseteq \mathbb{R} \times \mathbb{R}^2$ and let $F(x, (y, z)) = (H_z, -H_y)$ on $D$.
   - (i) $D$ is open, and $F$ is continuous and locally Lipschitz in the state variable. Hence for each $(x_0, y_0, z_0) \in \Omega^*$ there is exactly one maximal solution of the canonical equations with $y(x_0) = y_0$, $z(x_0) = z_0$, and its maximal interval has no largest and no smallest element.
   - (ii) If $y : [a, b] \to \mathbb{R}$ is an extremal of $L$, there are $\delta > 0$ and an extremal $\tilde{y}$ of $L$ on $[a - \delta, b + \delta]$ with $\tilde{y} = y$ on $[a, b]$.
   - (iii) If $y_1$, $y_2$ are extremals of $L$ on $[a, b]$ and $y_1(x_0) = y_2(x_0)$, $y_1'(x_0) = y_2'(x_0)$ for some $x_0 \in [a, b]$, then $y_1 = y_2$.
:::

## 직관

오일러–라그랑주 방정식은 $\frac{d}{dx}L_p = L_y$입니다. 왼쪽에서 미분되는 양 $L_p$에 이름 $z$를 붙이면 $z' = L_y$가 되어 1계 방정식처럼 보입니다. 남은 일은 오른쪽의 기울기 $y'$을 $y$와 $z$로 나타내는 것입니다. $z = L_p(x, y, p)$를 $p$에 대해 풀면 됩니다.

그 풀이를 담은 함수가 해밀토니안입니다. $H$를 $z$로 미분하면 기울기가 나오고, $y$로 미분하면 부호가 바뀐 $L_y$가 나옵니다. 함수 하나의 두 편도함수가 방정식 둘의 오른쪽이 됩니다.

얻는 것은 두 가지입니다. $y''$에 관해 풀지 않고도 1계 연립방정식의 존재와 유일성 정리를 쓸 수 있습니다. 또 $L$이 $x$에 무관하면 $H$가 해를 따라 일정하므로, $(y, z)$ 평면에서 해는 $H$의 등위집합을 따라 움직입니다.

$H$의 정의역은 조심해서 읽어야 합니다. $L_{pp} > 0$이어도 운동량으로 나오지 않는 실수가 있을 수 있습니다.

## 증명

:::idea
$(x, y, p)$를 $(x, y, L_p)$로 보내는 사상의 야코비 행렬식은 $L_{pp}$이다. 역함수 정리로 $\theta$의 매끄러움을 얻고, $H$를 미분하면 $\theta$를 미분한 항이 모두 지워진다.
:::

:::hint
$H$가 연속미분가능하다는 것은 바로 나온다. 두 번 연속미분가능하다는 것은 (2)의 세 식의 오른쪽을 보고 얻는다.
:::

:::hint
(5)의 (ii)에서, $[a, b]$ 위의 극값곡선은 정준방정식의 해이다. 그 최대 해의 정의역은 끝점을 갖지 않는다.
:::

:::proof
**(1).** $\Omega_{x,y} \ne \emptyset$이라 하자. $\Omega$가 열린집합이므로 $p \in \Omega_{x,y}$이면 $p$에 가까운 수도 $\Omega_{x,y}$에 든다. 따라서 (나)의 구간 $\Omega_{x,y}$는 최댓값도 최솟값도 갖지 않는다. 그 위에서 $p$의 함수 $L(x, y, p)$는 [[partial-derivative|편도함수와 방향 미분계수]]의 (2)에 의해 도함수가 $L_p$, 이계도함수가 $L_{pp}$이고, 이 함수들은 연속이며 $L_{pp} > 0$이다. 그러므로 르장드르 변환의 가정이 성립한다. 특히 $L_p(x, y, p)$는 $p$에 대해 순증가이므로 $L_p(x, y, p) = z$인 $p$는 많아야 하나이고, $H(x, y, \cdot)$은 정의대로 르장드르 변환이다.

$\Phi(x, y, p) = (x, y, L_p(x, y, p))$라 하자. $\Phi : \Omega \to \Omega^*$는 전사이고, 방금 보인 것에 의해 단사이다. $L_p$가 연속미분가능하므로 $\Phi$도 그렇다. [[jacobian-matrix|야코비 행렬]]의 (2)에 의해 $\Phi$의 야코비 행렬은
$$
\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ L_{px} & L_{py} & L_{pp} \end{pmatrix}
$$
이고, [[determinant|행렬식]]의 (4)에 의해 그 행렬식은 $L_{pp} > 0$이다. 따라서 모든 점에서 $D\Phi$는 가역이다([[determinant-and-invertibility|행렬식과 가역]], [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)). $q \in \Omega$이면 [[inverse-function-theorem|역함수 정리]]의 (1)에 의해 $q$를 원소로 갖는 열린집합 $V \subseteq \Omega$가 있어 $\Phi(V)$가 열린집합이고 $\Phi|_V$의 역함수가 연속미분가능하다. $\Phi(q) \in \Phi(V) \subseteq \Omega^*$이므로 $\Omega^*$는 열린집합이다. $\Phi$가 $\Omega$ 전체에서 단사이므로 $\Phi(V)$ 위에서 $\Phi^{-1}$은 $\Phi|_V$의 역함수와 같다. 그러므로 $\Phi^{-1}$은 $\Omega^*$에서 연속미분가능하고, 그 셋째 성분인 $\theta$도 그렇다.

**(2).** $L$과 $\theta$가 연속미분가능하므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (2)와 (5)에 의해 $H$는 연속미분가능하다. $(x, y, \theta)$에서 $L_p = z$인 것을 쓰면, [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해
$$
\begin{aligned}
H_z &= \theta + z\,\theta_z - L_p\,\theta_z = \theta, \\
H_y &= z\,\theta_y - L_y - L_p\,\theta_y = -L_y, \\
H_x &= z\,\theta_x - L_x - L_p\,\theta_x = -L_x
\end{aligned}
$$
이다. $\theta_x$, $\theta_y$, $\theta_z$는 $\theta$의 편도함수이고 $L$의 편도함수는 $(x, y, \theta)$에서의 값이다. $\theta$가 연속미분가능하고 $L_y$, $L_x$도 그러므로, 세 식의 오른쪽은 연속미분가능하다. 따라서 $H$는 두 번 연속미분가능하다. 끝으로 $\partial_3 H_z = \theta_z$이고, (1)과 [[legendre-transform|르장드르 변환]]의 (1)에 의해 이 값은 $1/L_{pp}(x, y, \theta)$이다.

**(3).** (i). $y$는 극값곡선이므로 연속미분가능하고 모든 $x$에서 $(x, y(x), y'(x)) \in \Omega$이다. 따라서 $(x, y(x), z(x)) \in \Omega^*$이고 $\theta(x, y(x), z(x)) = y'(x)$이다. (2)에 의해 $H_z(x, y(x), z(x)) = y'(x)$이다. [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 (5)에 의해 $z$는 미분가능하고 $z'(x) = L_y(x, y(x), y'(x))$이다. (2)에 의해 이것은 $-H_y(x, y(x), z(x))$이다. 오른쪽이 $x$의 연속함수이므로 $z$는 연속미분가능하다.

(ii). $y$와 $z$는 연속이고 $H_z$, $H_y$는 연속이므로 $y'$과 $z'$은 연속이다. 곡선 $(x, y(x), z(x))$가 연속미분가능하고 $H_z$도 그러므로 연쇄법칙에 의해 $y' = H_z(x, y, z)$는 연속미분가능하다. 곧 $y$는 $2$번 연속미분가능하다. $y'(x) = \theta(x, y(x), z(x))$이므로 $(x, y(x), y'(x)) \in \Omega$이고 $L_p(x, y(x), y'(x)) = z(x)$이다. 또 $z'(x) = -H_y = L_y(x, y(x), y'(x))$이다. 따라서 $L_p(x, y, y')$은 미분가능하고 그 도함수가 $L_y(x, y, y')$이므로, 오일러–라그랑주 방정식의 (5)에 의해 $y$는 극값곡선이다.

**(4).** 연쇄법칙과 정준방정식에 의해
$$
\begin{aligned}
h' &= H_x + H_y\,y' + H_z\,z' \\
&= H_x + H_y H_z - H_z H_y \\
&= H_x
\end{aligned}
$$
이다. $\theta(x, y(x), z(x)) = y'(x)$이므로 $h = y'L_p - L$이다. $L_x = 0$이면 (2)에 의해 $H_x = 0$이므로 $h' = 0$이고 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 $h$는 상수함수이다. $H(x, y, z) = \mathcal{H}(y, z)$라 하면 $\mathcal{H}$는 두 번 연속미분가능하고 정준방정식은 $y' = \partial_2 \mathcal{H}(y, z)$, $z' = -\partial_1 \mathcal{H}(y, z)$이다. 이것은 평면의 해밀턴계의 정의이다.

**(5).** (i). $(x, (y, z))$를 $(x, y, z)$로 보내는 함수 $\mathbb{R} \times \mathbb{R}^2 \to \mathbb{R}^3$은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)와 (4)의 (v)에 의해 위상동형사상이다. 따라서 $D$는 열린집합이고, (2)에 의해 $F$는 연속이다. $q_0 = (x_0, (y_0, z_0)) \in D$라 하자. $H$의 이계 편도함수는 연속이므로, $r > 0$과 $M \ge 0$이 있어 $B(q_0, r) \subseteq D$이고 그 안에서 $H_z$와 $H_y$를 $y$와 $z$로 편미분한 네 함수의 절댓값이 모두 $M$ 이하이다. $(x, u)$, $(x, v) \in B(q_0, r)$라 하자. $\mathbb{R} \times \mathbb{R}^2$의 거리는 최대 거리이므로 $u$와 $v$는 $(y_0, z_0)$이 중심인 반지름 $r$인 열린 공에 들고, 두 점을 잇는 선분도 그 공에 든다. 그 선분 위에서 $u$의 함수 $F(x, u)$의 전미분은 성분의 절댓값이 $M$ 이하이므로 [[operator-norm|선형사상의 연산자 노름]]의 (5)의 (iii)에 의해 연산자 노름이 $4M$ 이하이다. [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (4)와 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (6)에 의해
$$
\begin{aligned}
&\lVert F(x, u) - F(x, v) \rVert \\
&\quad \le 4M\,\lVert u - v \rVert
\end{aligned}
$$
이다. [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 (5)의 (ii)에 의해 $F$는 국소 립시츠이다. 나머지는 [[maximal-solution|최대 해]]의 (1)과 (3)이다.

(ii). $z(x) = L_p(x, y(x), y'(x))$라 하면 (3)에 의해 $(y, z)$는 $[a, b]$ 위에서 정준방정식의 해이다. $x_0 = a$에서 같은 값을 갖는 최대 해를 $(\tilde{y}, \tilde{z}) : J \to \mathbb{R}^2$라 하면, 최대 해의 (2)에 의해 $[a, b] \subseteq J$이고 $[a, b]$에서 $(\tilde{y}, \tilde{z}) = (y, z)$이다. $J$에 최댓값과 최솟값이 없으므로 $[a - \delta, b + \delta] \subseteq J$인 $\delta > 0$이 있다. (3)의 (ii)에 의해 $\tilde{y}$를 이 구간으로 제한한 것은 극값곡선이다.

(iii). $x_0$에서 두 함수의 값과 기울기가 같으므로 운동량도 같다. (3)에 의해 두 쌍 $(y_1, z_1)$, $(y_2, z_2)$는 $[a, b]$ 위에서 같은 초깃값 문제의 해이고, 최대 해의 (2)에 의해 둘 다 같은 최대 해의 제한이다.
:::

## 예시와 반례

:::example[$L = \tfrac{1}{2}p^2 - W(y)$]
$P$가 열린구간이고 $W : P \to \mathbb{R}$가 $2$번 연속미분가능하다고 합시다. $\Omega = \mathbb{R} \times P \times \mathbb{R}$에 해당하는 집합에서 $L_p = p$이므로 $\theta = z$이고 $\Omega^*$는 $\Omega$와 같은 집합입니다. $H = z^2 - \tfrac{1}{2}z^2 + W(y) = \tfrac{1}{2}z^2 + W(y)$입니다. 정준방정식은 $y' = z$, $z' = -W'(y)$이고, $z$를 없애면 $y'' = -W'(y)$입니다. $H$는 운동에너지와 퍼텐셜에너지의 합입니다.
:::

:::example[$x$가 들어 있는 해밀토니안]
$\Omega = \mathbb{R}^3$에서 $L = e^x\bigl(\tfrac{1}{2}p^2 - \tfrac{1}{2}y^2\bigr)$이라 합시다. $z = e^x p$이므로 $\theta = e^{-x}z$이고 $H = \tfrac{1}{2}e^{-x}z^2 + \tfrac{1}{2}e^x y^2$입니다. 정준방정식 $y' = e^{-x}z$, $z' = -e^x y$에서 $z$를 없애면 $y'' + y' + y = 0$입니다. $H_x = -\tfrac{1}{2}e^{-x}z^2 + \tfrac{1}{2}e^x y^2$은 $0$이 아니므로 $H$는 해를 따라 일정하지 않습니다.
:::

:::counterexample[운동량으로 나오지 않는 수]
$\Omega = \mathbb{R}^3$, $L = \sqrt{1 + p^2}$은 (가)와 (나)를 만족합니다. 그러나 $L_p = p/\sqrt{1 + p^2}$의 값은 $-1$과 $1$ 사이에만 있으므로 $\Omega^* = \{(x, y, z) : |z| < 1\}$입니다. 여기서 $H = -\sqrt{1 - z^2}$이고, $|z| \ge 1$에서는 해밀토니안을 정하지 않습니다.
:::

:::counterexample[기울기의 범위가 구간이 아닌 예]
$\Omega = \{(x, y, p) : p \ne 0\}$에서 $p < 0$이면 $L = \tfrac{1}{2}p^2$, $p > 0$이면 $L = \tfrac{1}{2}p^2 - 10p$라 합시다. $\Omega$는 열린집합이고 $L_{pp} = 1 > 0$입니다. $L_p$는 $p < 0$에서 $p$, $p > 0$에서 $p - 10$이므로 $p = -3$과 $p = 7$에서 모두 $-3$입니다. $zp - L$의 값은 앞에서 $\tfrac{9}{2}$, 뒤에서 $-21 - \tfrac{49}{2} + 70 = \tfrac{49}{2}$로 다릅니다. $z = -3$에서 $H$의 값을 하나로 정할 수 없습니다.
:::

:::counterexample[기울기에 대해 일차인 라그랑지언]
$L = yp$이면 $L_{pp} = 0$이고 $L_p = y$입니다. $(x, y, p)$의 상은 $z = y$인 점들뿐이어서 열린집합이 아니고, $z$를 알아도 $p$를 알 수 없습니다. 이 $L$에서는 모든 연속미분가능한 함수가 극값곡선이므로 초깃값이 해를 정하지도 않습니다.
:::

## 확인 질문

:::check[$H_y = -L_y$의 양쪽에서 고정되는 변수는 각각 무엇인가?]
왼쪽은 $x$와 $z$를 고정하고 $y$로 미분한 것이고, 오른쪽은 $x$와 $p$를 고정하고 $y$로 미분한 뒤 $p$에 $\theta(x, y, z)$를 넣은 것입니다. 고정하는 변수가 다르므로 정의만 보고 알 수 있는 식이 아닙니다. $z\,\theta_y$와 $L_p\,\theta_y$가 지워져서 성립합니다.
:::

:::check[$L = \tfrac{1}{2}m p^2 - W(y)$ ($m > 0$)의 해밀토니안과 정준방정식은 무엇인가?]
$z = mp$이므로 $\theta = z/m$이고 $H = \tfrac{1}{2m}z^2 + W(y)$입니다. 정준방정식은 $y' = z/m$, $z' = -W'(y)$입니다. 여기서 $z$는 질량과 속도의 곱입니다.
:::
