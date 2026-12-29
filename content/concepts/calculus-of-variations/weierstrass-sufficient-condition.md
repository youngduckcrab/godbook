---
title: 강한 극소의 충분조건
title_en: Sufficient Conditions for a Strong Minimum
aliases: [바이어슈트라스 충분조건, 바이어슈트라스의 충분조건, Weierstrass sufficient condition, sufficient condition for a strong minimum]
kind: theorem
field: calculus-of-variations
msc: ["49K05"]
level: undergrad
summary: 강한 르장드르 조건을 만족하고 켤레점이 없는 극값곡선은 장 하나의 곡선으로 넣을 수 있음을 증명한다. 여기에 둘레에서 초과함수가 0 이상이라는 가정을 더하면 강한 극소이고, 라그랑지언이 기울기 변수에 대해 볼록하면 이 가정이 저절로 성립한다.
requires: [variational-functional, second-partial-derivatives, euler-lagrange-equation, second-variation, legendre-condition, jacobi-equation, conjugate-point, conjugate-points-from-a-family, dirichlet-wirtinger-inequality, weak-and-strong-minimum, weierstrass-excess-function, weierstrass-necessary-condition, field-of-extremals, field-from-a-family, hamiltonian-and-canonical-equations, differentiable-dependence-on-initial-values, maximal-solution, system-of-first-order-equations, symmetry-of-mixed-partial-derivatives, distance-to-a-set, heine-borel-in-rn, interval, open-set-in-metric-space]
proof: full
sources:
  - ref: botelho-central-fields
    loc: "§2, Theorem 2.1과 증명 (pp.5–6), §2 (pp.2–4)"
    checked: original
    note: "출처는 극값곡선의 그래프를 품는 열린집합 위에 장이 있다는 것을 가정에 넣고, 라그랑지언이 기울기 변수에 대해 볼록할 때 강한 극소를 얻는다. 이 항목의 (1)은 그런 장이 있다는 것을 켤레점이 없다는 가정에서 증명한다. 다발의 초깃값은 한 점에서 나오게 하지 않고 값과 운동량을 함께 옮겨, 왼쪽 끝점에서도 매개변수에 대한 편도함수가 양수가 되게 한다."
  - ref: mardanov-melikov-malik-sufficient-conditions
    loc: "§1의 강한 극소에 관한 문단 (p.5), Example 5.1 (p.14)"
    checked: original
    note: "장으로 충분조건을 얻는 방법의 배경을 견주었다. Example 5.1 은 장으로 둘러쌀 수 없는 극값곡선의 예로 제시된다. 그 예의 라그랑지언은 이계 편도함수 L_pp 가 0 이 되는 점이 있으므로 이 항목의 강한 르장드르 조건을 만족하지 않는다."
  - ref: ferguson-history-of-calculus-of-variations
    loc: "Weierstrass 절 (p.20)"
    checked: original
    note: "역사와 맥락의 근거이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
라그랑지언 $L$과 그 정의역 $\Omega$, $L_{pp}$, 변분 문제는 [[variational-functional|변분 문제와 범함수]]의 것이고, 강한 극소와 "엄격한"은 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 것이다. $a$의 켤레점은 [[conjugate-point|켤레점]]의 것이고, $\mathcal{E}_L$과 $\Omega_{x,y}$는 [[weierstrass-excess-function|바이어슈트라스 초과함수]]의 것이며, 장과 장의 곡선은 [[field-of-extremals|극값곡선의 장]]의 것이다. $a < b$이고 $L : \Omega \to \mathbb{R}$는 [[second-partial-derivatives|두 번 연속미분가능]]하다. $y_0 : [a, b] \to \mathbb{R}$는 $L$의 [[euler-lagrange-equation|극값곡선]]이고 [[legendre-condition|강한 르장드르 조건]]을 만족하며, $y_0$을 따른 $a$의 켤레점이 없다고 하자. $b$도 켤레점이 아니다. 변분 문제는 $L$, $a$, $b$, $y_0(a)$, $y_0(b)$의 것이다.

1. (장 안에 넣기) 모든 실수 $\rho > 0$에 대하여, $\mathbb{R}^2$의 [[open-set-in-metric-space|열린집합]] $G$와 $G$ 위의 $L$의 장 $(p, S)$가 있어 $y_0$은 이 장의 곡선이고, $x \in [a, b]$이고 $(x, u) \in G$이면
   $$
   \begin{aligned}
   |u - y_0(x)| &< \rho, \\
   |p(x, u) - y_0'(x)| &< \rho
   \end{aligned}
   $$
   이다.
2. (충분조건) 실수 $\rho > 0$이 있어, $x \in [a, b]$, $|u - y_0(x)| < \rho$, $|r - y_0'(x)| < \rho$이고 $r$, $q \in \Omega_{x,u}$인 모든 실수 $x$, $u$, $r$, $q$에서
   $$
   \mathcal{E}_L(x, u, r, q) \ge 0
   $$
   이라 하자. 그러면 $y_0$은 변분 문제의 강한 극소이다. $q \ne r$일 때마다 부등식이 $>$이면 $y_0$은 엄격한 강한 극소이다.
3. (기울기 변수에 대해 볼록한 경우) $\mathbb{R}^2$의 열린집합 $G_0$이 있어 모든 $x \in [a, b]$에서 $(x, y_0(x)) \in G_0$이고, $(x, u) \in G_0$마다 $\Omega_{x,u}$가 공집합이거나 [[interval|구간]]이며 모든 $q \in \Omega_{x,u}$에서 $L_{pp}(x, u, q) > 0$이라 하자. 그러면 $y_0$은 변분 문제의 엄격한 강한 극소이다.
:::

:::english
Let $L$ be twice continuously differentiable on $\Omega$ and let $y_0:[a,b]\to\mathbb{R}$ be an extremal of $L$ that satisfies the strengthened Legendre condition and along which $a$ has no conjugate point, not even $b$. Consider the variational problem with boundary values $y_0(a)$, $y_0(b)$. (1) For every $\rho>0$ there are an open set $G\subseteq\mathbb{R}^2$ and a field of extremals $(p,S)$ of $L$ on $G$ such that $y_0$ is a curve of the field and $|u-y_0(x)|<\rho$, $|p(x,u)-y_0'(x)|<\rho$ for all $(x,u)\in G$ with $x\in[a,b]$. (2) Suppose there is $\rho>0$ with $\mathcal{E}_L(x,u,r,q)\ge0$ whenever $x\in[a,b]$, $|u-y_0(x)|<\rho$, $|r-y_0'(x)|<\rho$ and $r,q\in\Omega_{x,u}$. Then $y_0$ is a strong minimum. If the inequality is strict whenever $q\ne r$, the strong minimum is strict. (3) Suppose there is an open set $G_0\subseteq\mathbb{R}^2$ containing the graph of $y_0$ such that for each $(x,u)\in G_0$ the set $\Omega_{x,u}$ is empty or an interval and $L_{pp}(x,u,q)>0$ for all $q\in\Omega_{x,u}$. Then $y_0$ is a strict strong minimum.
:::

## 직관

약한 극소의 충분조건은 $y_0$ 바로 옆만 보았습니다. 강한 극소는 기울기가 크게 다른 함수와도 견주므로 둘째 변분으로는 모자랍니다. 대신 장을 씁니다. $y_0$의 그래프를 장이 덮고 있으면, 그 안의 함수 $\varphi$와 $y_0$의 범함수의 값의 차는 초과함수의 적분입니다. 초과함수가 $0$ 이상이면 끝입니다.

그러니 할 일은 $y_0$을 장 안에 넣는 것입니다. $y_0$과 나란히 가는 극값곡선의 다발을 만들고, 이 곡선들이 $[a, b]$에서 서로 만나지 않게 해야 합니다. 이웃한 극값곡선과 $y_0$의 간격은 야코비 방정식의 해 $u$에 거의 비례합니다. 켤레점이 없으면 $[a, b]$ 전체에서 양수인 해 $u$가 있고, 이 $u$로 출발하는 다발을 만들면 간격이 끝까지 벌어진 채로 있습니다.

모든 곡선을 점 $(a, y_0(a))$에서 출발시키면 그 점에서 간격이 $0$이 되어 장이 그 점을 덮지 못합니다. 그래서 출발점의 높이를 $\alpha u(a)$만큼 옮기고, 운동량도 $u$에 맞게 함께 옮깁니다.

$b$가 켤레점이면 $[a, b]$ 전체에서 양수인 $u$가 없고, 이 정리는 아무것도 말하지 않습니다.

## 증명

:::idea
양수인 야코비 방정식의 해 $u$에서 값과 운동량의 처음 방향을 얻고, 정준방정식의 해를 초깃값으로 미분해 다발 $Y(x, \alpha)$를 만든다. $Y_\alpha(x, 0) = u(x) > 0$이므로 $\alpha$가 작을 때 다발은 $[a, b]$를 조금 넘는 구간에서 장을 이룬다.
:::

:::hint
$L_{pp} > 0$이고 단면이 구간인 작은 열린집합으로 $L$을 제한하면 해밀토니안을 쓸 수 있다. $y_0$의 둘레의 관을 생각하라.
:::

:::hint
$L_p(a, Y(a, \alpha), Y_x(a, \alpha))$를 $\alpha$로 미분하면 $Y_{x\alpha}(a, 0)$을 구할 수 있다.
:::

:::hint
$[a, b] \times \{0\}$은 콤팩트이다. 이 집합을 품는 열린집합은 $[a, b]$를 넘는 직사각형을 포함한다.
:::

:::proof
"해밀턴 (n)"은 [[hamiltonian-and-canonical-equations|해밀토니안과 정준방정식]]의 번호이고, "의존 (n)"은 [[differentiable-dependence-on-initial-values|초깃값에 대한 미분가능성]]의 번호이다. $P$, $R$은 $y_0$에서의 [[second-variation|둘째 변분]]의 계수이다. 곧 $x$에서의 값이 $L_{pp}(x, y_0(x), y_0'(x))$와 $L_{yp}(x, y_0(x), y_0'(x))$이다.

**(1).** $\rho > 0$이라 하자.

*관으로 제한하기.* $f$, $k : \mathbb{R} \to \mathbb{R}$를 $[a, b]$에서 $y_0$, $y_0'$이고 $x < a$에서 $a$에서의 값, $x > b$에서 $b$에서의 값인 함수라 하자. 둘 다 연속이다. $\Omega_+ = \{(x, y, q) \in \Omega : L_{pp}(x, y, q) > 0\}$은 $L_{pp}$가 연속이므로 $\mathbb{R}^3$의 열린집합이다. 강한 르장드르 조건에 의해 $K = \{(x, y_0(x), y_0'(x)) : a \le x \le b\}$는 $\Omega_+$에 포함되고, 연속함수의 상이므로 콤팩트이다. 실수 $r > 0$이 있어, $K$의 어느 점에서든 거리가 $3r$보다 작은 $\mathbb{R}^3$의 점은 모두 $\Omega_+$에 든다. $\Omega_+ = \mathbb{R}^3$이면 분명하고, 아니면 $\mathbb{R}^3 - \Omega_+$까지의 [[distance-to-a-set|거리]]는 $K$에서 양수인 연속함수이므로 [[heine-borel-in-rn|하이네–보렐 정리]]의 (4)에 의해 양수인 최솟값을 갖는다.
$$
\begin{aligned}
\Omega_1 = \{&(x, y, q) \in \mathbb{R}^3 : \\
&a - r < x < b + r, \\
&|y - f(x)| < r, \\
&|q - k(x)| < r\}
\end{aligned}
$$
로 둔다. $f$와 $k$가 연속이므로 $\Omega_1$은 열린집합이고 $K \subseteq \Omega_1$이다. $(x, y, q) \in \Omega_1$이면 $x$에 가장 가까운 $[a, b]$의 점을 $x'$이라 할 때 $f(x) = y_0(x')$, $k(x) = y_0'(x')$이므로 $(x, y, q)$와 $K$의 점 $(x', y_0(x'), y_0'(x'))$의 거리는 $3r$보다 작다. 따라서 $\Omega_1 \subseteq \Omega_+$이다. $\Omega_1$의 단면 $\{q : (x, y, q) \in \Omega_1\}$은 공집합이거나 열린구간이다. 그러므로 $L_1 = L|_{\Omega_1}$은 해밀턴 항목의 두 가정을 만족한다. $\Omega_1$ 안에 있는 연속미분가능한 함수가 $L_1$의 극값곡선인 것과 $L$의 극값곡선인 것은 같고, $y_0$은 그런 함수이다.

*정준방정식의 해.* $L_1$의 해밀토니안을 $H : \Omega_1^* \to \mathbb{R}$라 하고
$$
z_0(x) = L_p(x, y_0(x), y_0'(x))
$$
로 둔다. 해밀턴 (3)의 (i)에 의해 $(y_0, z_0)$은 $[a, b]$에서 정준방정식 $y' = H_z$, $z' = -H_y$의 해이다. 해밀턴 (2)에 의해 $H$는 두 번 연속미분가능하므로, 이 [[system-of-first-order-equations|연립 방정식]]은 의존 항목의 가정을 만족한다. 초깃값을 주는 점은 $a$로 하고, $\xi \in \mathbb{R}^2$에서 출발하는 [[maximal-solution|최대 해]]를 $\varphi(x; \xi)$, 그 정의역을 $J_\xi$로 쓴다. $\xi_0 = (y_0(a), z_0(a))$이면 $J_{\xi_0}$은 $[a, b]$를 포함하고 최댓값도 최솟값도 갖지 않으므로, $[a - \delta, b + \delta] \subseteq J_{\xi_0}$인 $\delta > 0$이 있다.

*다발.* 켤레점이 없으므로 [[conjugate-point|켤레점]]의 (3)에 의해 $y_0$을 따른 야코비 방정식의 해 $u$로서 $[a, b]$의 모든 점에서 양수인 것이 있다. $Z_u = Pu' + Ru$라 하고
$$
\xi(\alpha) = \xi_0 + \alpha\,(u(a), Z_u(a))
$$
로 둔다. 의존 (2)에 의해 $\alpha_1 > 0$이 있어, $|\alpha| < \alpha_1$이면 $\xi(\alpha)$에서 출발하는 최대 해가 있고 그 정의역은 $[a - \delta, b + \delta]$를 포함한다. $J = (a - \delta, b + \delta)$, $\Lambda = (-\alpha_1, \alpha_1)$이라 하고 $J \times \Lambda$에서
$$
(Y(x, \alpha), Z(x, \alpha)) = \varphi(x; \xi(\alpha))
$$
로 둔다. 의존 (6)에 의해 $Y$와 $Z$는 연속미분가능하다. $Y_x(x, \alpha) = H_z(x, Y(x, \alpha), Z(x, \alpha))$이고 $H_z$가 연속미분가능하므로 $Y_x$도 그렇다. 해밀턴 (3)의 (ii)에 의해, $\alpha \in \Lambda$를 고정하고 $J$에 포함된 닫힌구간으로 제한한 $Y(\cdot, \alpha)$는 $L_1$의, 따라서 $L$의 극값곡선이고
$$
\begin{aligned}
&L_p(x, Y(x, \alpha), Y_x(x, \alpha)) \\
&\quad = Z(x, \alpha)
\end{aligned}
$$
이다. 이 식을 (ㄱ)이라 부른다. 최대 해의 유일성에 의해 $[a, b]$에서 $Y(x, 0) = y_0(x)$이다.

*$Y_\alpha(x, 0) = u(x)$.* $Y$를 $[a, b] \times \Lambda$로 제한하면 $0$에서 $y_0$을 지나는 극값곡선의 족이므로, [[conjugate-points-from-a-family|극값곡선의 족과 켤레점]]의 (1)에 의해 $v(x) = Y_\alpha(x, 0)$은 $[a, b]$에서 야코비 방정식의 해이고 $v'(x) = Y_{x\alpha}(x, 0)$이다. $Y(a, \alpha) = y_0(a) + \alpha u(a)$이므로 $v(a) = u(a)$이다. (ㄱ)에 $x = a$를 넣으면 오른쪽은 $z_0(a) + \alpha Z_u(a)$이다. 양변을 $\alpha$로 미분하고 $\alpha = 0$을 넣는다. [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)에 의해 $\partial_2 L_p = L_{yp}$이므로
$$
\begin{aligned}
&R(a)u(a) + P(a)v'(a) \\
&\quad = Z_u(a) \\
&\quad = P(a)u'(a) + R(a)u(a)
\end{aligned}
$$
이다. $P(a) > 0$이므로 $v'(a) = u'(a)$이다. [[jacobi-equation|야코비 방정식]]의 (1)의 (i)에 의해 $v = u$이고, 모든 $x \in [a, b]$에서 $Y_\alpha(x, 0) = u(x) > 0$이다.

*$[a, b]$를 넘는 직사각형.* $J \times \Lambda$의 점 $(x, \alpha)$ 가운데
$$
\begin{gathered}
Y_\alpha(x, \alpha) > 0, \\
|Y(x, \alpha) - f(x)| < \rho, \\
|Y_x(x, \alpha) - k(x)| < \rho
\end{gathered}
$$
인 것 전체의 집합을 $U$라 하자. 세 식의 왼쪽은 연속이므로 $U$는 $\mathbb{R}^2$의 열린집합이고, $[a, b] \times \{0\} \subseteq U$이다. $[a, b] \times \{0\}$은 콤팩트이므로 앞과 같은 까닭으로 $\varepsilon > 0$이 있어, 이 집합의 어느 점에서든 거리가 $2\varepsilon$보다 작은 $\mathbb{R}^2$의 점은 $U$에 든다. $J_1 = (a - \varepsilon, b + \varepsilon)$, $I = (-\varepsilon, \varepsilon)$으로 두면 $J_1 \times I \subseteq U$이다. 특히 $J_1 \subseteq J$, $I \subseteq \Lambda$이다.

*장.* $J$, $J_1$, $I$와 $Y$는 [[field-from-a-family|극값곡선의 족이 만드는 장]]의 (가), (나), (다)를 만족한다. $x_0 = a$, $\alpha_0 = 0$으로 그 정리의 (2)를 쓰면 $G = \{(x, Y(x, \alpha)) : x \in J_1,\ \alpha \in I\}$ 위의 장 $(p, S)$가 있고, $Y(\cdot, 0)|_{[a, b]} = y_0$은 장의 곡선이다. $x \in [a, b]$이고 $(x, u) \in G$이면 어떤 $\alpha \in I$에서 $u = Y(x, \alpha)$, $p(x, u) = Y_x(x, \alpha)$이고 $f(x) = y_0(x)$, $k(x) = y_0'(x)$이므로 두 부등식이 성립한다.

**(2).** 가정의 $\rho$로 (1)의 $G$와 $(p, S)$를 잡는다. $x \in [a, b]$, $(x, u) \in G$이고 $q \in \Omega_{x,u}$이면, $r = p(x, u)$로 둘 때 $r \in \Omega_{x,u}$이고 $|u - y_0(x)| < \rho$, $|r - y_0'(x)| < \rho$이므로 $\mathcal{E}_L(x, u, p(x, u), q) \ge 0$이다. [[field-of-extremals|극값곡선의 장]]의 (4)의 (ii)에 의해 $y_0$은 강한 극소이다. $q \ne r$일 때마다 $>$이면 같은 번호의 (iii)에 의해 엄격하다.

**(3).** $y_0$은 $\mathbb{R}^3$의 열린집합 $\{(x, u, q) : (x, u) \in G_0\}$ 안에 있다. [[variational-functional|변분 문제와 범함수]]의 (2)의 (i)을 이 집합에 쓰면 $\rho > 0$이 있어, $x \in [a, b]$이고 $|u - y_0(x)| < \rho$이면 $(x, u) \in G_0$이다. 이때 $r$, $q \in \Omega_{x,u}$이고 $r \ne q$이면 $\Omega_{x,u}$가 구간이므로 [[weierstrass-excess-function|바이어슈트라스 초과함수]]의 (2)에 의해 $\mathcal{E}_L(x, u, r, q) > 0$이다. (2)에 의해 $y_0$은 엄격한 강한 극소이다.
:::

## 예시와 반례

:::example[기울기 변수에 대해서만 볼록한 예]
$[0, 3]$, $\Omega = \mathbb{R}^3$, $L = \tfrac{1}{2}p^2 + \cos y$이고 $y_0 = 0$이라 합시다. $y_0$은 극값곡선이고 $P = 1$, $R = 0$이며, 야코비 방정식 $u'' = -u$의 $u(0) = 0$, $u'(0) = 1$인 해 $\sin x$는 $0 < x \le 3$에서 양수입니다. 켤레점이 없고 $L_{pp} = 1 > 0$이므로 (3)에 의해 $0$은 엄격한 강한 극소입니다.
:::

:::example[$L_{pp}$가 음수인 곳이 있어도]
$L = \tfrac{1}{4}(p^2 - 1)^2$이고 $m > 1$, $y_0(x) = mx$라 합시다. $L_{pp} = 3p^2 - 1$은 $p = m$에서 양수이고 둘째 변분의 다른 계수는 $0$이므로 켤레점이 없습니다. $L_{pp}$는 $p = 0$에서 음수이므로 (3)은 쓸 수 없습니다. 그러나
$$
\begin{aligned}
&\mathcal{E}_L(x, u, r, q) \\
&\ = \tfrac{1}{4}(q - r)^2 \\
&\quad \cdot\bigl((q + r)^2 + 2r^2 - 2\bigr)
\end{aligned}
$$
이고, $|r - m| < m - 1$이면 $r > 1$이므로 $q \ne r$인 모든 $q$에서 양수입니다. $\rho = m - 1$로 (2)를 쓰면 $y_0$은 엄격한 강한 극소입니다.
:::

:::counterexample[초과함수의 가정을 빼면]
$[0, 1]$에서 $L = p^2 + p^3$이고 $y_0 = 0$이라 합시다. $L_{pp} = 2 > 0$이 $p = 0$에서 성립하고 둘째 변분의 다른 계수는 $0$이므로 켤레점이 없고, (1)에 의해 $y_0$은 어떤 장의 곡선입니다. 예컨대 $p(x, y) = 0$, $S(x, y) = 0$이 그런 장입니다. 그러나 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 (5)에 의해 $y_0$은 강한 극소가 아닙니다. 장이 있다는 것만으로는 모자라고 초과함수의 부호가 필요합니다.
:::

## 역사와 맥락

출처로 삼은 역사 글은 최소의 충분조건을 처음으로 완전히 옳게 증명한 사람으로 바이어슈트라스를 들고, 이 문제를 다루면서 강한 극소라는 뜻이 정해졌다고 적습니다.

## 확인 질문

:::check[강한 극소의 필요조건과 (2)의 가정은 어떻게 다른가?]
[[weierstrass-necessary-condition|바이어슈트라스 필요조건]]은 $y_0$의 그래프 위의 점과 $y_0$의 기울기에서만 초과함수가 $0$ 이상이라고 말합니다. (2)는 그래프에 가까운 점 $(x, u)$와 $y_0'(x)$에 가까운 $r$에서도 같은 부등식을 요구합니다. 견주는 함수 $\varphi$가 지나는 곳은 $y_0$의 그래프 위가 아니라 그 둘레이고, 그곳에서 장의 기울기는 $y_0'(x)$와 조금 다르기 때문입니다.
:::

:::check[첫 켤레점이 $b$이면 $y_0$은 강한 극소인가?]
이 정리로는 알 수 없고, 답은 문제마다 다릅니다. $[0, \pi]$에서 $L = \tfrac{1}{2}(p^2 - y^2) + \sigma y^4$이고 $y_0 = 0$이면 $\sigma$에 관계없이 $\pi$가 $0$의 첫 켤레점입니다. $\sigma \ge 0$이면 [[dirichlet-wirtinger-inequality|끝값이 0인 함수의 비르팅거 부등식]]의 (1)에 의해 모든 허용함수에서 $\mathfrak{J}_L \ge 0$이므로 $0$은 전역 최소입니다. $\sigma < 0$이면 $\mathfrak{J}_L(s\sin x) = \tfrac{3\pi}{8}\sigma s^4$이 $s \ne 0$에서 음수이므로 약한 극소도 아닙니다.
:::
