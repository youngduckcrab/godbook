---
title: 장의 예
title_en: Examples of Fields of Extremals
aliases: [극값곡선의 장의 예, 조화진동자의 장, 현수선의 장, examples of fields of extremals]
kind: proposition
field: calculus-of-variations
msc: ["49K05"]
level: undergrad
summary: 자유 입자, 조화진동자, 길이, 회전면의 넓이의 라그랑지언에서 장을 식으로 적는다. 조화진동자에서는 구간의 길이가 반주기보다 짧으면 모든 극값곡선이 엄격한 전역 최소이고, 반주기 이상이면 띠 전체를 덮는 장이 없음을 증명한다.
requires: [piecewise-c1-function, variational-functional, weak-and-strong-minimum, euler-lagrange-equation, dirichlet-wirtinger-inequality, weierstrass-excess-function, field-of-extremals, hamilton-jacobi-equation, catenary-calibration, catenaries-through-two-points, continuously-differentiable-map, open-set-in-metric-space, cosine-and-sine, definition-of-pi, hyperbolic-cosine-and-sine]
proof: full
sources:
  - ref: houchmandzadeh-hamilton-jacobi
    loc: "식 (9)와 그 앞 (pp.3–4), 식 (14)와 그 해 (pp.4–5)"
    checked: original
    note: "(1)의 두 함수를 견주었다. 출처는 자유 입자의 작용을 한 점에서 나온 것과 평면파의 두 꼴로 적는다."
  - ref: botelho-central-fields
    loc: "§2 (pp.2–6)"
    checked: original
    note: "장으로 최소를 얻는 순서를 견주었다. 이 항목의 식들은 정의의 두 등식에 넣어 확인했다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
장과 기울기 함수, 장의 곡선은 [[field-of-extremals|극값곡선의 장]]의 것이고, 극값곡선은 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 것이며, 변분 문제와 $\mathfrak{J}_L$은 [[variational-functional|변분 문제와 범함수]]의 것이다. 전역 최소와 "엄격한"은 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 것이고, 코사인과 사인은 [[cosine-and-sine|코사인과 사인]], $\pi$는 [[definition-of-pi|원주율]]의 것이다. (1)–(4)에서 $\Omega = \mathbb{R}^3$이다.

1. (자유 입자) $L = \tfrac{1}{2}p^2$이라 하자. $\alpha$가 실수이면 $\mathbb{R}^2$에서
   $$
   \begin{aligned}
   p(x, y) &= \alpha, \\
   S(x, y) &= \alpha y - \tfrac{1}{2}\alpha^2x
   \end{aligned}
   $$
   는 장이다. $(x_0, y_0) \in \mathbb{R}^2$이면 $\{(x, y) : x > x_0\}$에서
   $$
   \begin{aligned}
   p(x, y) &= \frac{y - y_0}{x - x_0}, \\
   S(x, y) &= \frac{(y - y_0)^2}{2(x - x_0)}
   \end{aligned}
   $$
   은 장이다.
2. (조화진동자) $k > 0$이고 $L = \tfrac{1}{2}p^2 - \tfrac{1}{2}k^2y^2$이라 하자. $A$, $B$, $x_0$이 실수이고 $f(x) = A\cos kx + B\sin kx$이면, $\{(x, y) : x_0 < x < x_0 + \pi/k\}$에서 $\kappa(x) = k\cos(k(x - x_0))/\sin(k(x - x_0))$로 두고 정한
   $$
   \begin{aligned}
   &p(x, y) \\
   &\ = f'(x) + \kappa(x)(y - f(x)), \\
   &S(x, y) \\
   &\ = \tfrac{1}{2}\kappa(x)(y - f(x))^2 \\
   &\quad + f'(x)(y - f(x)) \\
   &\quad + \tfrac{1}{2}f(x)f'(x)
   \end{aligned}
   $$
   는 장이고 $f$는 이 장의 곡선이다. 따라서 $a < b$이고 $b - a < \pi/k$이면, $[a, b]$에서 $f$는 $L$, $a$, $b$, $f(a)$, $f(b)$의 변분 문제의 엄격한 전역 최소이다.
3. (긴 구간) (2)의 $L$에서 $a < b$이고 $b - a \ge \pi/k$이면, $[a, b] \times \mathbb{R} \subseteq G$인 $\mathbb{R}^2$의 [[open-set-in-metric-space|열린집합]] $G$ 위에는 $L$의 장이 없다.
4. (길이) $L = \sqrt{1 + p^2}$이라 하자. $|\alpha| < \pi/2$이면 $\mathbb{R}^2$에서
   $$
   \begin{aligned}
   p(x, y) &= \frac{\sin\alpha}{\cos\alpha}, \\
   S(x, y) &= x\cos\alpha + y\sin\alpha
   \end{aligned}
   $$
   는 장이다. $(x_0, y_0) \in \mathbb{R}^2$이면 $\{(x, y) : x > x_0\}$에서
   $$
   \begin{aligned}
   p(x, y) &= \frac{y - y_0}{x - x_0}, \\
   S(x, y) &= \bigl((x - x_0)^2 \\
   &\qquad + (y - y_0)^2\bigr)^{1/2}
   \end{aligned}
   $$
   은 장이다.
5. (현수선) $\Omega = \{(x, y, p) \in \mathbb{R}^3 : y > 0\}$, $L = y\sqrt{1 + p^2}$이라 하고, 열린집합 $W$와 함수 $s$, $S : W \to \mathbb{R}$, 수 $s_0$은 [[catenary-calibration|현수선 띠의 비교 함수]]의 것이라 하고, $\cosh$와 $\sinh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 것이다. $p(x, y) = \sinh s(x, y)$로 두면 $(p, S)$는 $W$ 위의 $L$의 장이다. $c > 0$이고 $[a, b]$의 모든 $x$에서 $|x| < cs_0$이면 $y(x) = c\cosh(x/c)$는 $[a, b]$ 위의 이 장의 곡선이다.
:::

:::english
(1) For $L=\frac12p^2$ on $\mathbb{R}^3$, the pair $p=\alpha$, $S=\alpha y-\frac12\alpha^2x$ is a field of extremals on $\mathbb{R}^2$ for each real $\alpha$, and $p=\frac{y-y_0}{x-x_0}$, $S=\frac{(y-y_0)^2}{2(x-x_0)}$ is a field on $\{x>x_0\}$. (2) Let $k>0$, $L=\frac12p^2-\frac12k^2y^2$, $f(x)=A\cos kx+B\sin kx$ and $\kappa(x)=k\cos(k(x-x_0))/\sin(k(x-x_0))$. On $\{x_0<x<x_0+\pi/k\}$ the pair $p=f'+\kappa(y-f)$, $S=\frac12\kappa(y-f)^2+f'(y-f)+\frac12ff'$ is a field, and $f$ is a curve of it. Hence if $a<b$ and $b-a<\pi/k$, then $f$ on $[a,b]$ is a strict global minimum of the variational problem with its own boundary values. (3) If $b-a\ge\pi/k$, there is no field of this $L$ on any open $G\supseteq[a,b]\times\mathbb{R}$. (4) For $L=\sqrt{1+p^2}$, the pair $p=\frac{\sin\alpha}{\cos\alpha}$, $S=x\cos\alpha+y\sin\alpha$ with $|\alpha|<\pi/2$ is a field on $\mathbb{R}^2$, and $p=\frac{y-y_0}{x-x_0}$, $S=\sqrt{(x-x_0)^2+(y-y_0)^2}$ is a field on $\{x>x_0\}$. (5) For $L=y\sqrt{1+p^2}$ on $y>0$, let $W$, $s$, $S$ and $s_0$ be as in the item on the calibration by catenaries. With $p(x,y)=\sinh s(x,y)$, the pair $(p,S)$ is a field on $W$, and $y=c\cosh(x/c)$ is a curve of it on every $[a,b]$ on which $|x|<cs_0$, for $c>0$.
:::

## 직관

장을 찾는 길은 두 가지입니다. 극값곡선을 모두 안다면 영역을 한 겹으로 덮는 족을 골라 기울기를 읽습니다. 나란한 족을 고르기도 하고, 한 점에서 나오는 족을 고르기도 합니다. 같은 $L$에도 장은 여럿이고 $S$도 달라집니다.

조화진동자에서는 족을 어떻게 골라도 길이 $\pi/k$를 넘기지 못합니다. 한 점에서 나온 곡선들이 $\pi/k$만큼 간 곳에서 다시 모이기 때문입니다. (2)의 장은 $x = x_0$에서 $f$와 만나는 극값곡선의 다발입니다. $f$와의 차는 $\alpha\sin(k(x - x_0))$의 꼴이고, 그 변화율을 그 값으로 나눈 것이 $\kappa(x)$입니다. $x_0$과 $x_0 + \pi/k$에서 $\kappa$의 분모가 $0$이 됩니다.

구간이 $\pi/k$ 이상이면 장을 못 찾은 것이 아니라 띠 전체를 덮는 장이 없습니다. 장이 있으면 범함수가 끝점의 값만으로 정해지는 수보다 작아질 수 없는데, 이 구간에서는 범함수를 얼마든지 작게 할 수 있습니다.

## 증명

:::idea
(1), (2), (4), (5)는 두 등식 $\partial_1 S = L - pL_p$, $\partial_2 S = L_p$를 계산해 확인한다. (3)은 장이 있으면 끝점의 값이 같은 함수에서 $\mathfrak{J}_L$이 아래로 유계라는 것과 견준다.
:::

:::hint
$\kappa' = -k^2 - \kappa^2$이다.
:::

:::hint
$\sigma(x) = \sin(\pi(x - a)/(b - a))$를 더해 갈 때 $\mathfrak{J}_L$은 어떻게 변하는가? $b - a = \pi/k$이면 오른쪽 끝점의 값이 $0$이 아닌 함수에서 출발하라.
:::

:::proof
"장 (n)"은 [[field-of-extremals|극값곡선의 장]]의 번호이다. 각 함수가 [[continuously-differentiable-map|연속미분가능]]하다는 것은 식에서 분명하므로 두 등식만 확인한다.

**(1).** $L_p = p$이고 $L - pL_p = -\tfrac{1}{2}p^2$이다. 첫째 것은 $\partial_1 S = -\tfrac{1}{2}\alpha^2$, $\partial_2 S = \alpha$이다. 둘째 것은
$$
\begin{aligned}
\partial_1 S &= -\frac{(y - y_0)^2}{2(x - x_0)^2} = -\tfrac{1}{2}p(x, y)^2, \\
\partial_2 S &= \frac{y - y_0}{x - x_0} = p(x, y)
\end{aligned}
$$
이다.

**(2).** $0 < k(x - x_0) < \pi$이므로 $\sin(k(x - x_0)) > 0$이고 $\kappa$가 정해진다. $\kappa' = -k^2 - \kappa^2$이고 $f'' = -k^2f$이다. $v = y - f(x)$로 쓰면 $\partial_1 v = -f'$이고 $p(x, y) = f' + \kappa v$이다. $\partial_2 S = \kappa v + f' = p(x, y) = L_p$이다. 또
$$
\begin{aligned}
\partial_1 S = {} &\tfrac{1}{2}(-k^2 - \kappa^2)v^2 - \kappa vf' \\
&- k^2fv - (f')^2 \\
&+ \tfrac{1}{2}(f')^2 - \tfrac{1}{2}k^2f^2 \\
= {} &-\tfrac{1}{2}(f' + \kappa v)^2 \\
&- \tfrac{1}{2}k^2(f + v)^2
\end{aligned}
$$
이고, 이것은 $-\tfrac{1}{2}p(x, y)^2 - \tfrac{1}{2}k^2y^2 = L - pL_p$이다. $f'(x) = p(x, f(x))$이므로 $f$는 장의 곡선이다.

$b - a < \pi/k$이면 $x_0 < a$이고 $b < x_0 + \pi/k$인 $x_0$이 있다. $[a, b]$ 위의 모든 함수의 그래프는 이 $x_0$의 띠에 든다. $\mathcal{E}_L(x, y, r, q) = \tfrac{1}{2}(q - r)^2$은 $q \ne r$일 때 양수이므로([[weierstrass-excess-function|바이어슈트라스 초과함수]]), 장 (4)의 (i)과 (iii)에 의해 $f$는 엄격한 전역 최소이다.

**(3).** $G$ 위에 장 $(p, S)$가 있다고 하자. $\varphi$가 $[a, b]$에서 [[piecewise-c1-function|조각마다 연속미분가능]]하면 그래프가 $G$에 들고 $\mathcal{E}_L \ge 0$이므로 장 (2)에 의해
$$
\begin{aligned}
&\mathfrak{J}_L(\varphi) \\
&\quad \ge S(b, \varphi(b)) - S(a, \varphi(a))
\end{aligned}
$$
이다. 따라서 끝점의 값을 고정하면 $\mathfrak{J}_L$은 아래로 유계이다.

$b - a > \pi/k$이면 [[dirichlet-wirtinger-inequality|끝값이 0인 함수의 비르팅거 부등식]]의 (4)에 의해 $\mathfrak{J}_L$은 끝점의 값이 $0$인 함수들에서 아래로 유계가 아니므로 모순이다.

$b - a = \pi/k$라 하자. $\psi(x) = (x - a)/(b - a)$, $\sigma(x) = \sin(k(x - a))$로 두면 $\sigma(a) = \sigma(b) = 0$이다. $s$가 실수이면 $\psi + s\sigma$의 끝점의 값은 $0$과 $1$이고
$$
\begin{aligned}
&\mathfrak{J}_L(\psi + s\sigma) \\
&\quad = \mathfrak{J}_L(\psi) + s^2\,\mathfrak{J}_L(\sigma) \\
&\qquad + s\int_a^b (\psi'\sigma' - k^2\psi\sigma)
\end{aligned}
$$
이다. 같은 항목의 (4)에 의해 $\mathfrak{J}_L(\sigma) = 0$이다. $\sigma'' = -k^2\sigma$이므로 셋째 항의 피적분함수는 $\psi\sigma'$의 도함수이고, 그 적분은 $\psi(b)\sigma'(b) - \psi(a)\sigma'(a) = k\cos\pi = -k$이다. 따라서 $\mathfrak{J}_L(\psi + s\sigma) = \mathfrak{J}_L(\psi) - ks$이고, $s$를 크게 하면 얼마든지 작아진다. 끝점의 값이 $0$과 $1$로 고정되어 있으므로 모순이다.

**(4).** $L_p = p/\sqrt{1 + p^2}$이고 $L - pL_p = 1/\sqrt{1 + p^2}$이다. $p = \sin\alpha/\cos\alpha$이고 $\cos\alpha > 0$이면 $\sqrt{1 + p^2} = 1/\cos\alpha$이므로 두 값은 $\sin\alpha$와 $\cos\alpha$이고, 각각 $\partial_2 S$와 $\partial_1 S$이다. 둘째 것에서는 $x > x_0$이므로 $\sqrt{1 + p(x, y)^2} = S(x, y)/(x - x_0)$이다. 따라서
$$
\begin{aligned}
L_p &= \frac{y - y_0}{S(x, y)} = \partial_2 S, \\
L - pL_p &= \frac{x - x_0}{S(x, y)} = \partial_1 S
\end{aligned}
$$
이다.

**(5).** 현수선 띠의 비교 함수의 (1)에 의해 $s$는 $W$에서 연속미분가능하므로 $p$도 그렇다. $W$의 점에서 $y > 0$이므로 $(x, y, p(x, y)) \in \Omega$이다. 두 등식은 같은 항목의 (2)에 있다. $|x| < cs_0$이면 같은 항목의 (1)에 의해 $(x, c\cosh(x/c)) \in W$이고 그 점에서 $s = x/c$이므로, $y(x) = c\cosh(x/c)$의 도함수 $\sinh(x/c)$는 $p(x, y(x))$이다.
:::

## 예시와 반례

:::example[원점에서 나온 조화진동자]
(2)에서 $k = 1$, $x_0 = 0$, $A = B = 0$이면 $0 < x < \pi$에서
$$
\begin{aligned}
p(x, y) &= \frac{\cos x}{\sin x}\,y, \\
S(x, y) &= \frac{\cos x}{2\sin x}\,y^2
\end{aligned}
$$
입니다. 장의 곡선은 $\alpha\sin x$입니다. $x$가 $0$에 가까우면 $S(x, y)$는 $y^2/(2x)$에 가깝고, 이것은 원점에서 나온 자유 입자의 $S$입니다.
:::

:::example[삼각형 부등식]
(4)의 둘째 장과 [[hamilton-jacobi-equation|해밀턴–야코비 방정식]]의 (3)에서, $x_0 < a$이고 $\varphi \in \mathsf{PC}^1[a, b]$이면 $\varphi$의 그래프의 길이는 $(x_0, y_0)$에서 두 끝점까지의 거리의 차 이상입니다. 등호는 그래프가 $(x_0, y_0)$에서 나온 반직선 위에 있을 때입니다.
:::

:::counterexample[현수선의 장이 끝나는 곳]
(5)에서 $x$를 고정하고 $c\cosh(x/c)$를 $c$로 미분하면 $s = x/c$일 때 $\cosh s - s\sinh s$입니다. [[catenaries-through-two-points|두 점을 지나는 현수선]]의 $s_0$은 $s_0\sinh s_0 = \cosh s_0$인 양수이므로, 이 미분계수는 $|s| = s_0$에서 $0$입니다. $|s| > s_0$이면 음수입니다. 그곳에서는 $c$를 키울 때 곡선이 내려가서 앞의 곡선들과 만나므로, $W$를 넘어서까지 이 족으로 한 겹으로 덮을 수는 없습니다.
:::

## 확인 질문

:::check[(3)에서 $G$가 $[a, b] \times \mathbb{R}$ 전체를 포함하지 않아도 되면 장이 있을 수 있는가?]
$b - a \ge \pi/k$이면 $[a, b]$의 극값곡선 $f$를 곡선으로 갖는 장도 없습니다. 그런 장이 있으면 초과함수가 $0$ 이상이므로 $f$는 강한 극소이고, 따라서 약한 극소입니다. $b - a > \pi/k$이면 $f + s\sigma$로 견주어 볼 때 $s^2$의 계수가 음수이므로 그럴 수 없습니다. $b - a = \pi/k$이면 $s^2$의 계수가 $0$이어서 $f + s\sigma$와 $f$의 범함수의 값이 같습니다. 그런데 초과함수가 $q \ne r$일 때 양수이므로 [[field-of-extremals|극값곡선의 장]]의 (4)의 (iii)에 의해 $f$는 엄격한 강한 극소이고, $s \ne 0$이 작을 때의 $f + s\sigma$가 이것에 어긋납니다.
:::

:::check[(1)의 두 장에서 직선 $y = x$는 둘 다의 장의 곡선일 수 있는가?]
그렇습니다. 첫째 것에서 $\alpha = 1$로 두고, 둘째 것에서 $(x_0, y_0) = (0, 0)$으로 두면 $x > 0$에서 둘 다 $y = x$를 장의 곡선으로 갖습니다. 극값곡선 하나를 품는 장은 여럿이고, 어느 것을 써도 $[a, b]$에서 $S$의 두 끝점의 값의 차는 $\mathfrak{J}_L(y)$로 같습니다.
:::
