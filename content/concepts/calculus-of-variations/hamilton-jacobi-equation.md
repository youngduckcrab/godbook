---
title: 해밀턴–야코비 방정식
title_en: The Hamilton–Jacobi Equation
aliases: [해밀턴-야코비 방정식, 해밀턴 야코비 방정식, Hamilton-Jacobi equation]
kind: theorem
field: calculus-of-variations
msc: ["49L12", "70H20"]
level: undergrad
summary: 장의 두 등식에서 기울기 함수를 없애면 함수 하나에 대한 일계 편미분방정식이 됨을 증명한다. 거꾸로 이 방정식의 해마다 장이 하나 있고, 해의 편도함수가 극값곡선의 운동량이며, 해의 두 값의 차가 범함수의 하계임을 보인다.
requires: [piecewise-c1-function, variational-functional, open-set-in-metric-space, second-partial-derivatives, continuously-differentiable-map, derivative, euler-lagrange-equation, hamiltonian-and-canonical-equations, weierstrass-excess-function, field-of-extremals, field-from-a-family]
proof: full
sources:
  - ref: houchmandzadeh-hamilton-jacobi
    loc: "식 (7), (8) (p.3), 식 (10), (11), (12) (p.4), 식 (13) (p.4), 식 (14)와 그 해 (pp.4–5)"
    checked: original
    note: "방정식의 꼴과, 해에서 운동량을 얻어 일계 방정식으로 궤적을 찾는 순서를 견주었다. 출처는 독립변수를 시각 t, 미지함수를 q 로 쓰고 한 점에서 나온 작용에서 방정식을 끌어낸다. 미분가능성의 가정과 역은 적지 않는다. 이 항목은 장과 해가 일대일로 대응한다는 꼴로 진술하고 증명한다."
  - ref: ferguson-history-of-calculus-of-variations
    loc: "Hamilton-Jacobi Theory 절 (p.17)"
    checked: original
    note: "역사와 맥락의 근거이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1[a, b]$는 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이고, 라그랑지언 $L$과 그 정의역 $\Omega$, "$\Omega$ 안에 있다", $\mathfrak{J}_L$은 [[variational-functional|변분 문제와 범함수]]의 것이다. 운동량, 해밀토니안 $H : \Omega^* \to \mathbb{R}$와 그 편도함수 $H_z$는 [[hamiltonian-and-canonical-equations|해밀토니안과 정준방정식]]의 것이고, 장과 기울기 함수, 장의 곡선은 [[field-of-extremals|극값곡선의 장]]의 것이다. $L : \Omega \to \mathbb{R}$는 [[second-partial-derivatives|두 번 연속미분가능]]하고 해밀토니안과 정준방정식의 가정 (가)와 (나)를 만족한다고 하자. 곧 $\Omega$에서 $L_{pp} > 0$이고, $(x, y)$마다 $(x, y, p) \in \Omega$인 $p$ 전체는 공집합이거나 구간이다. $G$는 $\mathbb{R}^2$의 공집합이 아닌 [[open-set-in-metric-space|열린집합]]이다.

**해밀턴–야코비 방정식.** 두 번 연속미분가능한 함수 $S : G \to \mathbb{R}$가 모든 $(x, y) \in G$에서 $(x, y, \partial_2 S(x, y)) \in \Omega^*$이고
$$
\begin{aligned}
&\partial_1 S(x, y) \\
&\quad + H(x, y, \partial_2 S(x, y)) = 0
\end{aligned}
$$
일 때, $S$를 $G$ 위의 $L$의 **해밀턴–야코비 방정식**(Hamilton–Jacobi equation)의 **해**라 한다.

다음이 성립한다. $a < b$이다.

1. (장과 해) $(p, S)$가 $G$ 위의 $L$의 장이면 $S$는 해이고 $p(x, y) = H_z(x, y, \partial_2 S(x, y))$이다. 거꾸로 $S$가 해이고 $p$를 이 식으로 정하면 $(p, S)$는 $G$ 위의 $L$의 장이다.
2. (해에서 극값곡선으로) $S$가 해이고, $y : [a, b] \to \mathbb{R}$가 [[derivative|미분가능]]하며 모든 $x \in [a, b]$에서 $(x, y(x)) \in G$이고
   $$
   \begin{aligned}
   &y'(x) \\
   &\quad = H_z\bigl(x, y(x), \partial_2 S(x, y(x))\bigr)
   \end{aligned}
   $$
   이라 하자. 그러면 $y$는 $L$의 [[euler-lagrange-equation|극값곡선]]이고, 모든 $x \in [a, b]$에서 운동량 $L_p(x, y(x), y'(x))$는 $\partial_2 S(x, y(x))$이며, $\mathfrak{J}_L(y) = S(b, y(b)) - S(a, y(a))$이다.
3. (범함수의 하계) $S$가 해이고, $\varphi \in \mathsf{PC}^1[a, b]$가 $\Omega$ 안에 있으며 모든 $x \in [a, b]$에서 $(x, \varphi(x)) \in G$이면
   $$
   \begin{aligned}
   &\mathfrak{J}_L(\varphi) \\
   &\quad \ge S(b, \varphi(b)) - S(a, \varphi(a))
   \end{aligned}
   $$
   이다. 등호가 성립하는 것은 정확히 $\varphi$가 (2)의 $y$와 같은 조건을 만족할 때이다.
4. (한 점에서 잰 작용) $J$, $J_1$, $I$, $Y$, $x_0$, $G$가 [[field-from-a-family|극값곡선의 족이 만드는 장]]의 것이고, 모든 $\alpha \in I$에서 $Y(x_0, \alpha)$가 같은 실수이며 $J_1$의 모든 원소가 $x_0$보다 크다고 하자. $x \in J_1$과 $\alpha \in I$에 대하여
   $$
   \begin{aligned}
   &S(x, Y(x, \alpha)) \\
   &\quad = \mathfrak{J}_L\bigl(Y(\cdot, \alpha)|_{[x_0, x]}\bigr)
   \end{aligned}
   $$
   로 정한 $S : G \to \mathbb{R}$는 해이다.
:::

:::english
Let $L$ be twice continuously differentiable on $\Omega$ with $L_{pp}>0$, and suppose that for each $(x,y)$ the set of $p$ with $(x,y,p)\in\Omega$ is empty or an interval. Let $H:\Omega^*\to\mathbb{R}$ be its Hamiltonian and let $G\subseteq\mathbb{R}^2$ be nonempty and open. A twice continuously differentiable $S:G\to\mathbb{R}$ is a **solution** of the **Hamilton–Jacobi equation** of $L$ on $G$ if $(x,y,\partial_2S(x,y))\in\Omega^*$ and $\partial_1S(x,y)+H(x,y,\partial_2S(x,y))=0$ for all $(x,y)\in G$. (1) If $(p,S)$ is a field of extremals of $L$ on $G$, then $S$ is a solution and $p(x,y)=H_z(x,y,\partial_2S(x,y))$. Conversely, if $S$ is a solution and $p$ is defined by this formula, then $(p,S)$ is a field. (2) If $S$ is a solution and $y:[a,b]\to\mathbb{R}$ is differentiable with graph in $G$ and $y'(x)=H_z(x,y(x),\partial_2S(x,y(x)))$, then $y$ is an extremal, its momentum is $\partial_2S(x,y(x))$, and $\mathfrak{J}_L(y)=S(b,y(b))-S(a,y(a))$. (3) If $S$ is a solution, then $\mathfrak{J}_L(\varphi)\ge S(b,\varphi(b))-S(a,\varphi(a))$ for every $\varphi\in\mathsf{PC}^1[a,b]$ in $\Omega$ with graph in $G$, with equality exactly when $\varphi$ satisfies the conditions on $y$ in (2). (4) For a family of extremals as in the theorem on fields from a family that all pass through one point with abscissa $x_0$, with every element of $J_1$ greater than $x_0$, the function $S(x,Y(x,\alpha))=\mathfrak{J}_L(Y(\cdot,\alpha)|_{[x_0,x]})$ on $G$ is a solution.
:::

## 직관

장은 기울기 함수 $p$와 함수 $S$의 쌍이고 두 등식을 만족합니다. $L_{pp} > 0$이면 운동량 $L_p$에서 기울기를 되찾을 수 있으므로, $\partial_2 S = L_p$에서 $p$를 $\partial_2 S$로 나타낼 수 있습니다. 이것을 $\partial_1 S = L - pL_p$에 넣으면 $p$가 사라지고 $S$만의 방정식이 남습니다. $L - pL_p$가 바로 $-H$이기 때문입니다.

이 방정식은 극값곡선을 전혀 말하지 않습니다. 그런데 해를 하나 찾으면 $y' = H_z(x, y, \partial_2 S)$라는 일계 미분방정식을 풀어 극값곡선을 얻습니다. 이계인 오일러–라그랑주 방정식이 일계로 낮아진 셈입니다. 게다가 (3)에 의해 그 곡선들은 $G$ 안에서 끝점이 같은 함수들 가운데 범함수를 가장 작게 합니다.

$S$의 등고선은 물결의 앞머리처럼 볼 수 있습니다. 한 점에서 나온 극값곡선을 따라 $\mathfrak{J}_L$을 재면 그 값이 같은 점들이 앞머리를 이룹니다. (4)는 이 함수가 해밀턴–야코비 방정식을 만족한다는 것입니다. 길이의 문제에서는 한 점에서의 거리가 그런 함수입니다.

## 증명

:::idea
$H$의 정의에 의해 $z = L_p(x, y, p)$이면 $H(x, y, z) = pL_p - L$이다. 장의 두 등식은 $\partial_2 S = z$와 $\partial_1 S = -H$로 읽힌다. 나머지는 장의 성질이다.
:::

:::hint
$(x, y, z) \in \Omega^*$이면 $L_p(x, y, p) = z$인 $p$는 하나뿐이고 그것이 $H_z(x, y, z)$이다.
:::

:::hint
(3)의 등호에서는 초과함수가 $q \ne p$일 때 양수라는 것을 써라.
:::

:::proof
"해밀턴 (n)"은 [[hamiltonian-and-canonical-equations|해밀토니안과 정준방정식]]의 번호이고, "장 (n)"은 [[field-of-extremals|극값곡선의 장]]의 번호이다. $\theta$는 해밀토니안의 정의에 나오는 함수이다. 해밀턴 (2)에 의해 $H_z = \theta$이다.

**(1).** $(p, S)$가 장이면 장 (1)에 의해 $S$는 두 번 연속미분가능하다. $(x, y) \in G$이고 $p = p(x, y)$이면 $\partial_2 S(x, y) = L_p(x, y, p)$이므로 $(x, y, \partial_2 S(x, y)) \in \Omega^*$이고 $\theta(x, y, \partial_2 S(x, y)) = p$이다. 따라서 $p = H_z(x, y, \partial_2 S(x, y))$이고
$$
\begin{aligned}
&H(x, y, \partial_2 S(x, y)) \\
&\quad = p\,L_p(x, y, p) - L(x, y, p) \\
&\quad = -\partial_1 S(x, y)
\end{aligned}
$$
이다.

거꾸로 $S$가 해이고 $p(x, y) = H_z(x, y, \partial_2 S(x, y))$라 하자. 해밀턴 (2)에 의해 $H$는 두 번 연속미분가능하고 $\partial_2 S$는 [[continuously-differentiable-map|연속미분가능]]하므로 $p$는 연속미분가능하다. $p(x, y) = \theta(x, y, \partial_2 S(x, y))$이므로 $(x, y, p(x, y)) \in \Omega$이고 $L_p(x, y, p(x, y)) = \partial_2 S(x, y)$이다. 또
$$
\begin{aligned}
\partial_1 S &= -H(x, y, \partial_2 S) \\
&= L(x, y, p) - p\,L_p(x, y, p)
\end{aligned}
$$
이다. 오른쪽의 $p$는 $p(x, y)$이다. 따라서 $(p, S)$는 장이다.

**(2).** (1)의 장을 $(p, S)$라 하면 $y'(x) = p(x, y(x))$이다. $y$는 연속이므로 $y'$도 연속이고 $y$는 장의 곡선이다. 장 (3)의 (i)에 의해 극값곡선이고 $\mathfrak{J}_L(y)$의 식이 성립한다. 운동량은 $L_p(x, y(x), p(x, y(x))) = \partial_2 S(x, y(x))$이다.

**(3).** (1)의 장 $(p, S)$에 장 (2)를 쓰면
$$
\begin{aligned}
&\mathfrak{J}_L(\varphi) - S(b, \varphi(b)) + S(a, \varphi(a)) \\
&\ = \int_a^b \mathcal{E}_L\bigl(x, \varphi, p(x, \varphi), \varphi'\bigr)\,dx
\end{aligned}
$$
이다. $\mathcal{E}_L$은 [[weierstrass-excess-function|바이어슈트라스 초과함수]]이다. 그 항목의 (2)와 두 가정 (가), (나)에 의해 $q \ne r$이면 $\mathcal{E}_L(x, u, r, q) > 0$이고, $q = r$이면 $0$이다. 따라서 적분은 $0$ 이상이다. 적분이 $0$이면 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (4)에 의해 피적분함수의 모든 한쪽 값이 $0$이므로 모든 한쪽 값에서 $\varphi'(c\pm) = p(c, \varphi(c))$이다. 같은 항목의 (5)에 의해 $\varphi$는 꺾인 점이 없고 모든 $x$에서 $\varphi'(x) = p(x, \varphi(x))$이다. 거꾸로 이 식이 성립하면 (2)에 의해 등호가 성립한다.

**(4).** 극값곡선의 족이 만드는 장의 (2)와 (3)에 의해 이 $S$는 $G$ 위의 어떤 장 $(p, S)$의 둘째 성분이다. (1)에 의해 해이다.
:::

## 예시와 반례

:::example[$L = \tfrac{1}{2}p^2$]
$H = \tfrac{1}{2}z^2$이므로 방정식은 $\partial_1 S + \tfrac{1}{2}(\partial_2 S)^2 = 0$입니다. $\alpha$가 실수이면 $S = \alpha y - \tfrac{1}{2}\alpha^2x$는 $\mathbb{R}^2$에서 해이고, $S = y^2/(2x)$는 $x > 0$에서 해입니다. 앞의 것은 $y' = \alpha$인 평행한 직선들을, 뒤의 것은 $y' = y/x$인, 원점에서 나오는 직선들을 줍니다.
:::

:::example[길이]
$L = \sqrt{1 + p^2}$이면 $z = p/\sqrt{1 + p^2}$이므로 $\Omega^* = \{(x, y, z) : |z| < 1\}$이고 $H = -\sqrt{1 - z^2}$입니다. 방정식은 $\partial_1 S = \sqrt{1 - (\partial_2 S)^2}$이고, 이것은
$$
\begin{gathered}
(\partial_1 S)^2 + (\partial_2 S)^2 = 1, \\
\partial_1 S > 0
\end{gathered}
$$
과 같습니다. 원점에서의 거리 $S = \sqrt{x^2 + y^2}$은 $x > 0$에서 해입니다. (3)은 $x > 0$에서 두 점을 잇는 그래프의 길이가 원점에서의 거리의 차 이상이라는 부등식이 됩니다.
:::

:::counterexample[부호가 다른 함수]
$L = \sqrt{1 + p^2}$에서 $S(x, y) = -x$는 $(\partial_1 S)^2 + (\partial_2 S)^2 = 1$을 만족하지만 $\partial_1 S = -1 < 0$이므로 해가 아닙니다. $\mathfrak{J}_L(\varphi) \ge S(b, \varphi(b)) - S(a, \varphi(a)) = -(b - a)$는 성립하지만 등호가 되는 $\varphi$는 없습니다. 제곱한 방정식만 보면 장이 아닌 것이 섞입니다.
:::

## 역사와 맥락

출처로 삼은 역사 글에 따르면 해밀턴이 1834년과 1835년의 논문에서 역학의 문제를 함수 하나의 편도함수를 살피는 일로 바꾸었고, 1838년에 야코비가 해가 있을 조건을 분명히 하고 방정식을 줄였습니다. 그래서 두 사람의 이름이 함께 붙었습니다.

## 확인 질문

:::check[$S$가 해이고 $C$가 실수이면 $S + C$도 해인가?]
해입니다. 방정식에는 $S$의 편도함수만 나옵니다. 두 해가 정하는 기울기 함수도 같습니다.
:::

:::check[$S$가 두 번 연속미분가능하다는 가정은 어디에 쓰이는가?]
$p(x, y) = H_z(x, y, \partial_2 S(x, y))$가 연속미분가능하다는 데 쓰입니다. 장의 정의가 이것을 요구하고, 장의 곡선이 극값곡선이라는 증명은 $\partial_1\partial_2 S = \partial_2\partial_1 S$를 씁니다.
:::
