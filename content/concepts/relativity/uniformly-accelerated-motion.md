---
title: 등가속도 운동과 린들러 지평선
title_en: Uniformly Accelerated Motion and the Rindler Horizon
aliases: [등가속도 운동, 쌍곡운동, 린들러 지평선, hyperbolic motion, uniformly accelerated motion, Rindler horizon]
kind: theorem
field: relativity
msc: ["83A05", "53A04"]
level: undergrad
summary: 4-가속도가 크기도 방향도 바뀌지 않는 운동을 등가속도 운동이라 하고, 그런 세계선이 쌍곡코사인과 쌍곡사인으로 쓰인 쌍곡선임을 보인다. 속력은 빛의 빠르기에 가까워지지만 닿지 않는다. 영원히 등가속도로 달리는 관찰자에게는 신호를 보낼 수 없는 점이 있고, 그 경계가 린들러 지평선이다.
requires: [minkowski-form, causal-vectors, subspaces-of-minkowski-space, inertial-observer, proper-time, four-acceleration, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, curves-and-mean-value-inequality, derivative-and-monotonicity, interval, limit-at-infinity, function-diverges-to-infinity, exponential-function, intermediate-value-theorem]
proof: full
sources:
  - ref: minguzzi-differential-aging
    loc: "I.B절, p.2"
    checked: original
    note: "출처는 공간이 1차원이고 부호를 붙인 가속도가 상수인 경우에 끝점 사이의 시간을 구한다. 이 항목의 (2)는 그 운동의 세계선을 공간의 차원이 n 일 때 적은 것이다. 등가속도를 가속도의 도함수로 정하는 것, (3)의 비교, 지평선의 (5)는 이 항목에서 직접 증명한다."
  - ref: oblak-lorentz-celestial-sphere
    loc: "1.4절, 식 (1.23), p.14; 4.3.2절, p.49"
    checked: original
    note: "출처는 정지에서 출발해 한 축의 양의 방향으로 가속하는 운동에서 고유가속도를 고유시간으로 적분한 것이 신속도임을 보인다. 고유가속도가 상수 α 이면 신속도는 ατ 이고, 이것이 (4)의 속력의 식이다. p.49 에는 등가속도로 움직이는 관찰자가 지평선 너머에서 오는 빛을 받지 못한다는 말이 증명 없이 있다. (5)의 (i)에 해당한다."
  - ref: giulini-rich-structure-minkowski
    loc: "3.3절 Rigid motion, 식 (77)–(81), p.38"
    checked: original
    note: "출처는 막대가 모양을 지키며 가속하는 운동을 다루면서 막대의 점들이 쌍곡선 위를 움직인다는 것, 그 가속도의 크기가 원점까지의 거리의 역수에 비례한다는 것, 각 점과 동시인 초평면이 모두 원점을 지난다는 것을 적는다. (2)에서 c 를 원점으로 잡은 경우이다. (81)은 (4)의 속력과 고유시간의 관계를 쌍곡탄젠트의 역함수로 적은 것이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 $\eta$와 $q$, 표기 $x = (x_0, \mathbf{x})$는 [[minkowski-form|민코프스키 공간]], 미래 벡터는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]]의 것이다. 순간 정지 관찰자, 4-속도 $u$, 4-가속도 $a$, 고유가속도는 [[four-acceleration|4-가속도와 고유가속도]], 동시와 공간 거리는 [[inertial-observer|관성 관찰자와 4-속도]]의 것이다. $\cosh$, $\sinh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]], $\operatorname{arsinh}$는 [[hyperbolic-tangent-and-inverses|역쌍곡사인]]이다.

$I$가 [[interval|구간]]이고 $z : I \to \mathbb{R}^{1+n}$이 고유시간으로 매겨진 [[proper-time|시간꼴 세계선]]이며 세 번 연속미분가능하다고 하자.

**등가속도 운동.** 실수 $\alpha > 0$이 있어 모든 $\tau \in I$에서
$$
a'(\tau) = \alpha^2 u(\tau)
$$
일 때 $z$를 **등가속도 운동**(uniformly accelerated motion)이라 한다.

1. (정의의 뜻) $z$가 이 $\alpha$로 등가속도 운동이면 고유가속도는 늘 $\alpha$이다. 어떤 $\tau_0 \in I$에서 $a(\tau_0) \ne 0$이라 하자. $z$가 등가속도 운동인 것은 정확히 모든 $\tau \in I$에서 $a'(\tau)$가 $u(\tau)$의 실수배일 때이다.
2. (쌍곡선) $\alpha > 0$이고 $\tau_0 \in I$라 하자. $z$가 이 $\alpha$로 등가속도 운동인 것은 정확히 $c, f_0, f_1 \in \mathbb{R}^{1+n}$이 있어 $f_0$은 4-속도, $\eta(f_0, f_1) = 0$, $q(f_1) = 1$이고 모든 $\tau \in I$에서, $\theta = \alpha(\tau - \tau_0)$으로 쓸 때
   $$
   \begin{aligned}
   z(\tau) = c + \frac{1}{\alpha}\bigl(&\sinh\theta\, f_0 \\
   &+ \cosh\theta\, f_1\bigr)
   \end{aligned}
   $$
   일 때이다. 이때 $f_0 = u(\tau_0)$, $f_1 = a(\tau_0)/\alpha$이다. 또 모든 $\tau \in I$에서 $q(z(\tau) - c) = \alpha^{-2}$이고, $\tau$에서의 순간 정지 관찰자에게 $c$는 $z(\tau)$와 동시이며 공간 거리는 늘 $1/\alpha$이다.
3. (크기만 일정한 것과의 차이) $n = 1$이고 $\alpha > 0$이면, 고유시간으로 매겨지고 두 번 연속미분가능한 시간꼴 세계선의 고유가속도가 늘 $\alpha$인 것은 정확히 그 세계선이 세 번 연속미분가능하고 이 $\alpha$로 등가속도 운동일 때이다. $n \ge 2$이면 고유가속도가 $0$이 아닌 상수이지만 등가속도 운동이 아닌 것이 있다.
4. (정지에서 출발할 때) $\mathbf{e} \in \mathbb{R}^n$이 단위벡터, $\alpha > 0$이고 $z$가 $z(0) = 0$, $u(0) = (1, \mathbf{0})$, $a(0) = \alpha(0, \mathbf{e})$인 $\mathbb{R}$ 위의 등가속도 운동이라 하자. 시각 $t$로 매기면 $z$는 $(t, x(t)\mathbf{e})$이고
   $$
   \begin{aligned}
   x(t) &= \frac{1}{\alpha}\bigl(\sqrt{1 + \alpha^2t^2} - 1\bigr), \\
   x'(t) &= \frac{\alpha t}{\sqrt{1 + \alpha^2t^2}}
   \end{aligned}
   $$
   이다. $0$에서 시각 $t$까지의 고유시간은 $\frac{1}{\alpha}\operatorname{arsinh}(\alpha t)$이다($t < 0$이면 고유시간으로 매긴 매개변수의 값이 이것이다). 늘 $|x'(t)| < 1$이고 $\lim_{t \to \infty} x'(t) = 1$이며, 늘 $0 \le x(t) \le \frac{1}{2}\alpha t^2$이다.
5. (**린들러 지평선**) $\alpha > 0$이고 $z : \mathbb{R} \to \mathbb{R}^{1+n}$이
   $$
   \begin{aligned}
   z(\tau) = \frac{1}{\alpha}\bigl(&\sinh(\alpha\tau)\, e_0 \\
   &+ \cosh(\alpha\tau)\, e_1\bigr)
   \end{aligned}
   $$
   이라 하자. $p = (p_0, p_1, \dots, p_n) \in \mathbb{R}^{1+n}$이면
   - (i) $z(\tau) - p$가 미래 벡터인 $\tau \in \mathbb{R}$가 있는 것은 정확히 $p_0 < p_1$일 때이고,
   - (ii) $p - z(\tau)$가 미래 벡터인 $\tau \in \mathbb{R}$가 있는 것은 정확히 $p_0 > -p_1$일 때이다.

   초평면 $\{p : p_0 = p_1\}$을 이 세계선의 **린들러 지평선**(Rindler horizon)이라 한다.
:::

:::english
Let $n$ be a natural number, and let $\eta$, $q$, $x = (x_0, \mathbf{x})$ and future vectors be as in Minkowski space $\mathbb{R}^{1+n}$. Momentarily comoving observers, the four-velocity $u$, the four-acceleration $a$ and the proper acceleration are as in the definition of four-acceleration. Simultaneity and spatial distance are as in the definition of inertial observers.

Let $I$ be an interval and let $z : I \to \mathbb{R}^{1+n}$ be a timelike world line that is parametrized by proper time and three times continuously differentiable.

**Uniformly accelerated motion.** $z$ is called a **uniformly accelerated motion** if there is a real number $\alpha > 0$ such that for every $\tau \in I$
$$
a'(\tau) = \alpha^2 u(\tau) .
$$

1. (Meaning of the definition) If $z$ is a uniformly accelerated motion with this $\alpha$, then its proper acceleration is always $\alpha$. Suppose $a(\tau_0) \ne 0$ for some $\tau_0 \in I$. Then $z$ is a uniformly accelerated motion if and only if $a'(\tau)$ is a real multiple of $u(\tau)$ for every $\tau \in I$.
2. (Hyperbola) Let $\alpha > 0$ and $\tau_0 \in I$. Then $z$ is a uniformly accelerated motion with this $\alpha$ if and only if there are $c, f_0, f_1 \in \mathbb{R}^{1+n}$ such that $f_0$ is a four-velocity, $\eta(f_0, f_1) = 0$, $q(f_1) = 1$ and, with $\theta = \alpha(\tau - \tau_0)$,
   $$
   \begin{aligned}
   z(\tau) = c + \frac{1}{\alpha}\bigl(&\sinh\theta\, f_0 \\
   &+ \cosh\theta\, f_1\bigr)
   \end{aligned}
   $$
   for every $\tau \in I$. In this case $f_0 = u(\tau_0)$ and $f_1 = a(\tau_0)/\alpha$. Moreover $q(z(\tau) - c) = \alpha^{-2}$ for every $\tau \in I$, and for the momentarily comoving observer at $\tau$ the point $c$ is simultaneous with $z(\tau)$ and its spatial distance is always $1/\alpha$.
3. (Difference from constant magnitude) Let $n = 1$ and $\alpha > 0$. A timelike world line that is parametrized by proper time and twice continuously differentiable has proper acceleration $\alpha$ everywhere if and only if it is three times continuously differentiable and a uniformly accelerated motion with this $\alpha$. If $n \ge 2$, there is a world line whose proper acceleration is a nonzero constant but which is not a uniformly accelerated motion.
4. (Starting from rest) Let $\mathbf{e} \in \mathbb{R}^n$ be a unit vector, $\alpha > 0$, and let $z$ be the uniformly accelerated motion on $\mathbb{R}$ with $z(0) = 0$, $u(0) = (1, \mathbf{0})$ and $a(0) = \alpha(0, \mathbf{e})$. Parametrized by time $t$ it is $(t, x(t)\mathbf{e})$ with
   $$
   \begin{aligned}
   x(t) &= \frac{1}{\alpha}\bigl(\sqrt{1 + \alpha^2t^2} - 1\bigr), \\
   x'(t) &= \frac{\alpha t}{\sqrt{1 + \alpha^2t^2}} .
   \end{aligned}
   $$
   The proper time from $0$ to time $t$ is $\frac{1}{\alpha}\operatorname{arsinh}(\alpha t)$ (for $t < 0$ this is the value of the proper time parameter). Always $|x'(t)| < 1$ and $\lim_{t \to \infty} x'(t) = 1$, and always $0 \le x(t) \le \frac{1}{2}\alpha t^2$.
5. (**Rindler horizon**) Let $\alpha > 0$ and let $z : \mathbb{R} \to \mathbb{R}^{1+n}$ be given by
   $$
   \begin{aligned}
   z(\tau) = \frac{1}{\alpha}\bigl(&\sinh(\alpha\tau)\, e_0 \\
   &+ \cosh(\alpha\tau)\, e_1\bigr) .
   \end{aligned}
   $$
   For $p = (p_0, p_1, \dots, p_n) \in \mathbb{R}^{1+n}$,
   - (i) there is a $\tau \in \mathbb{R}$ for which $z(\tau) - p$ is a future vector if and only if $p_0 < p_1$, and
   - (ii) there is a $\tau \in \mathbb{R}$ for which $p - z(\tau)$ is a future vector if and only if $p_0 > -p_1$.

   The hyperplane $\{p : p_0 = p_1\}$ is called the **Rindler horizon** of this world line.
:::

## 직관

"가속도가 일정하다"는 말을 정하려면 누가 잰 가속도인지 정해야 합니다. 표준 관찰자가 잰 가속도가 $0$이 아닌 일정한 벡터이면 시간이 흐르며 속력이 얼마든지 커져 언젠가 $1$을 넘습니다. 그래서 타고 있는 쪽이 느끼는 가속도가 일정하다고 정합니다. 그런데 4-가속도 $a$는 4-속도에 직교해야 하므로, $u$가 바뀌면 $a$도 바뀔 수밖에 없습니다. 바뀌되 순간 정지 관찰자의 공간 안에서는 바뀌지 않는다는 것이 "$a'$이 $u$의 실수배"라는 조건입니다.

원 위의 점은 모두 중심에서 거리가 같고, (2)의 쌍곡선 위의 점은 모두 $c$에서 민코프스키의 뜻으로 거리가 같습니다. 원운동의 코사인과 사인이 여기서는 쌍곡코사인과 쌍곡사인으로 바뀝니다.

지평선은 이렇게 생깁니다. 앞서 달리는 쪽을 빛이 뒤쫓습니다. 달리는 쪽은 늘 빛보다 느리지만, 출발할 때 충분히 앞서 있고 계속 빨라지면 빛은 거리를 좁히기만 할 뿐 끝내 따라잡지 못합니다.

## 증명

:::idea
$u$와 $a/\alpha$를 더하고 뺀 두 벡터는 각각 자기 자신의 실수배를 도함수로 갖는다. 그러므로 지수함수를 곱하면 상수가 된다. 지평선에서는 $q$를 $(x_0 - x_1)(x_0 + x_1)$ 꼴로 인수분해한다.
:::

:::hint
$u + a/\alpha$를 미분하라.
:::

:::hint
(5)에서 $z(\tau)$의 시간 성분에서 첫째 공간 성분을 뺀 값은 얼마인가? 그 부호는 $\tau$에 따라 바뀌는가?
:::

:::proof
"쌍곡의 ($k$)"는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 번호이다. $\eta(x, y)$의 미분에는 곱의 규칙이 성립한다([[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)). 도함수가 $0$인 곡선이 상수라는 것은 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)을 성분마다 쓴 것이다.

**(1)의 증명.** [[four-acceleration|4-가속도와 고유가속도]]의 (1)에 의해 $\eta(u, a) = 0$이다. 미분하면 $q(a) + \eta(u, a') = 0$이다. $a' = \alpha^2 u$이면 $q(a) = \alpha^2$이다. 이제 모든 $\tau$에서 $a' = bu$인 실수 $b = b(\tau)$가 있다고 하자. 그러면 $q(a) = -\eta(u, bu) = b$이고, $q(a)' = 2\eta(a, a') = 2b\,\eta(a, u) = 0$이므로 $b$는 상수이다. $b = q(a(\tau_0)) > 0$이므로 $\alpha = \sqrt{b}$로 등가속도 운동이다. 거꾸로는 정의이다.

**(2)의 증명.** $z$가 등가속도 운동이라 하고 $f_0 = u(\tau_0)$, $f_1 = a(\tau_0)/\alpha$로 둔다. (1)에 의해 $q(f_1) = 1$이고 $\eta(f_0, f_1) = 0$이다. $g_\pm = u \pm a/\alpha$로 두면
$$
\begin{aligned}
g_\pm' &= a \pm \alpha u \\
&= \pm\alpha\, g_\pm
\end{aligned}
$$
이므로 $\exp(\mp\theta)g_\pm$의 도함수는 $0$이고, $g_\pm(\tau) = \exp(\pm\theta)(f_0 \pm f_1)$이다. 더하여 반으로 나누면 쌍곡의 정의에 의해
$$
u(\tau) = \cosh\theta\, f_0 + \sinh\theta\, f_1
$$
이다. 쌍곡의 (4)에 의해 적은 식의 오른쪽에서 $c$를 뺀 것의 도함수도 이것이므로 차 $z(\tau) - \frac{1}{\alpha}(\sinh\theta f_0 + \cosh\theta f_1)$은 상수이고, 그 값을 $c$로 둔다.

거꾸로 $z$가 적은 꼴이면 $u = \cosh\theta f_0 + \sinh\theta f_1$, $a = \alpha(\sinh\theta f_0 + \cosh\theta f_1)$, $a' = \alpha^2 u$이다. $\tau = \tau_0$에서 $f_0 = u(\tau_0)$, $f_1 = a(\tau_0)/\alpha$이다.

두 경우 모두 $z - c = a/\alpha^2$이다. 따라서 $q(z - c) = \alpha^{-2}$이다. $\tau$에서의 순간 정지 관찰자가 재는 $z(\tau)$와 $c$의 시간 차는 $-\eta(c - z, u) = \alpha^{-2}\eta(a, u) = 0$이고, 시간 차가 $0$이므로 공간 거리는 $\sqrt{q(z - c)} = 1/\alpha$이다([[inertial-observer|관성 관찰자와 4-속도]]의 (1)의 (iii)).

**(3)의 증명.** 등가속도 운동의 고유가속도는 (1)에 의해 $\alpha$이다. $n = 1$이고 고유가속도가 늘 $\alpha > 0$이라 하자. $u = (u_0, u_1)$이면 $m = (u_1, u_0)$은 $\eta(u, m) = 0$, $q(m) = 1$이고, $u^{\perp}$은 1차원이므로([[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]]의 (1)) $a = \beta m$이다. $\beta = \eta(a, m)$은 $\tau$의 연속함수이고 $\beta^2 = q(a) = \alpha^2$이므로, [[intermediate-value-theorem|사잇값 정리]]에 의해 $\beta$는 늘 $\alpha$이거나 늘 $-\alpha$인 상수이다. $a = \beta m$은 연속미분가능하므로 $z$는 세 번 연속미분가능하고
$$
a' = \beta(a_1, a_0) = \beta^2(u_0, u_1) = \alpha^2 u
$$
이다.

$n \ge 2$이면 $0 < v < 1$, $\gamma = 1/\sqrt{1 - v^2}$에 대하여 공간의 처음 두 좌표로 반지름이 $1$인 원을 도는
$$
\begin{aligned}
z(\tau) = (&\gamma\tau, \cos(v\gamma\tau), \\
&\sin(v\gamma\tau), 0, \dots, 0)
\end{aligned}
$$
을 본다. $q(z') = -\gamma^2 + \gamma^2v^2 = -1$이므로 고유시간으로 매겨져 있다. $a$의 시간 성분은 $0$이고 공간 성분은 길이가 $\gamma^2v^2$인 벡터이므로 고유가속도는 $\gamma^2v^2$으로 일정하다. $a'$의 시간 성분은 $0$이고 $a' \ne 0$인데 $u$의 시간 성분은 $\gamma \ne 0$이므로 $a'$은 $u$의 실수배가 아니다.

**(4)의 증명.** (2)에서 $\tau_0 = 0$, $f_0 = e_0$, $f_1 = (0, \mathbf{e})$이고 $z(0) = 0$에서 $c = -f_1/\alpha$이다. 따라서
$$
\begin{aligned}
t &= \frac{1}{\alpha}\sinh(\alpha\tau), \\
x &= \frac{1}{\alpha}\bigl(\cosh(\alpha\tau) - 1\bigr)
\end{aligned}
$$
이다. 첫 식에서 $\alpha\tau = \operatorname{arsinh}(\alpha t)$이고([[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (5)), 쌍곡의 (2), (3)에 의해 $\cosh(\alpha\tau) = \sqrt{1 + \alpha^2t^2}$이다. 미분하면 $x'(t)$의 식이 나온다. $|\alpha t| < \sqrt{1 + \alpha^2t^2}$이므로 $|x'(t)| < 1$이고, $t > 0$이면
$$
\begin{aligned}
1 - x'(t)^2 &= \frac{1}{1 + \alpha^2t^2}, \\
0 < 1 - x'(t) &\le 1 - x'(t)^2
\end{aligned}
$$
이고 $1/(1 + \alpha^2t^2)$은 $\infty$에서 $0$으로 수렴하므로 $x'(t)$는 $1$로 수렴한다([[function-diverges-to-infinity|무한대로 발산]]의 (10)의 (iii)과 (12)의 (vii)). 기호는 [[limit-at-infinity|무한대에서의 극한]]의 것이다. $s \ge 0$이면 $1 \le \sqrt{1 + s} \le 1 + \frac{s}{2}$이므로(제곱하여 비교) $0 \le x(t) \le \frac{1}{2}\alpha t^2$이다.

**(5)의 증명.** $z(\tau)$의 성분을 $z_0$, $z_1$로 쓰면 쌍곡의 (2)에 의해
$$
\begin{aligned}
z_0 - z_1 &= -\frac{1}{\alpha}\exp(-\alpha\tau), \\
z_0 + z_1 &= \frac{1}{\alpha}\exp(\alpha\tau)
\end{aligned}
$$
이다.

(i) $z(\tau) - p$가 미래 벡터이면 시간 성분은 공간 성분의 노름 이상이므로([[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]]의 (2)) $z_0 - p_0 \ge z_1 - p_1$이고, $p_0 - p_1 \le z_0 - z_1 < 0$이다. 거꾸로 $d = p_1 - p_0 > 0$이라 하자. $R = p_2^2 + \cdots + p_n^2$으로 쓰면($n = 1$이면 $R = 0$)
$$
\begin{aligned}
&-q(z(\tau) - p) \\
&\quad = \Bigl(d - \frac{1}{\alpha}\exp(-\alpha\tau)\Bigr) \\
&\qquad \cdot \Bigl(\frac{1}{\alpha}\exp(\alpha\tau) - p_0 - p_1\Bigr) - R
\end{aligned}
$$
이다. $\exp(\alpha\tau)$는 얼마든지 커지고 $\exp(-\alpha\tau)$는 얼마든지 작아지므로([[exponential-function|지수함수]]의 (4)) $\tau$를 크게 잡아 첫 인수를 $\frac{d}{2}$ 이상, 둘째 인수를 $\frac{2}{d}(R + 1)$ 이상으로 할 수 있다. 그러면 $-q(z(\tau) - p) \ge 1$이고, 두 인수가 양수이므로 그 합 $2(z_0 - p_0)$도 양수이다. 곧 $z(\tau) - p$는 미래 시간꼴 벡터이다.

(ii) $\mathsf{T}x = (-x_0, x_1, \dots, x_n)$으로 쓰면 $\mathsf{T}$는 $q$를 보존하고 $\mathsf{T}z(\tau) = z(-\tau)$이다. $p - z(\tau)$가 미래 벡터인 것은 $z(-\tau) - \mathsf{T}p = -\mathsf{T}(p - z(\tau))$가 미래 벡터인 것과 같다. 두 벡터의 시간 성분이 같고 $q$의 값이 같기 때문이다. (i)에 의해 이런 $\tau$가 있는 것은 $-p_0 < p_1$과 같다.
:::

## 예시와 반례

:::example[계산하기 좋은 순간]
(4)에서 $\alpha = 1$로 잡으면 $t = \frac{3}{4}$일 때 $\sqrt{1 + t^2} = \frac{5}{4}$이므로 $x = \frac{1}{4}$, 속력은 $\frac{3}{5}$이고 고유시간은 $\ln 2$로 약 $0.693$입니다. $t = \frac{4}{3}$이면 $x = \frac{2}{3}$, 속력은 $\frac{4}{5}$이고 고유시간은 $\ln 3$입니다.
:::

:::example[지평선 가까이에서 보낸 빛]
(5)에서 $n = 1$, $\alpha = 1$로 잡습니다. $p = (0, \frac{1}{2})$에서 오른쪽으로 보낸 빛 $(s, \frac{1}{2} + s)$는 $\sinh\tau = \cosh\tau - \frac{1}{2}$, 곧 $\exp(-\tau) = \frac{1}{2}$인 $\tau = \ln 2$에서 세계선을 만납니다. 만나는 점은 $(\frac{3}{4}, \frac{5}{4})$입니다. 원점에서 보낸 빛은 $\exp(-\tau) = 0$을 풀어야 하므로 만나지 못합니다.
:::

:::counterexample[고유가속도가 일정해도 등가속도 운동이 아닐 수 있다]
일정한 속력으로 원을 돌면 고유가속도는 일정합니다. 그러나 방향이 계속 바뀌므로 (1)의 조건을 만족하지 않고, 세계선도 쌍곡선이 아닙니다. 공간이 1차원일 때에만 크기가 일정하다는 말로 충분합니다.
:::

:::counterexample[언젠가 멈추면 지평선이 없다]
(5)는 $\tau \in \mathbb{R}$ 전체에서 가속한다는 가정을 씁니다. $\tau_1$까지만 가속하고 그 뒤로 그때의 4-속도 $w$로 곧게 가는 세계선을 봅시다. 시각이 흐르면 $-q(z(\tau_1) + \sigma w - p)$는 $\sigma^2$처럼 커지므로, 어느 점 $p$에서 보낸 신호도 언젠가 닿습니다.
:::

## 확인 질문

:::check[(2)에서 $c$는 세계선이 지나는 점인가?]
아닙니다. $q(z(\tau) - c) = \alpha^{-2} > 0$이므로 $c$는 세계선의 모든 점과 공간꼴로 떨어져 있습니다. (5)에서는 $c$가 원점이고 지평선 위에 있습니다.
:::

:::check[지평선 너머의 점 $p$, 곧 $p_0 \ge p_1$인 점에 이 관찰자가 신호를 보낼 수는 있는가?]
$p_0 > -p_1$이면 (ii)에 의해 보낼 수 있습니다. 예를 들어 $p = (1, 0)$은 (i)의 조건은 만족하지 않고 (ii)의 조건은 만족합니다. 보낼 수는 있지만 답을 받을 수는 없습니다.
:::
