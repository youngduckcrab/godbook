---
title: 자기일치 함수의 어림
title_en: Growth of Self-Concordant Functions
aliases: [자기일치 함수의 어림, 자기일치 함수의 위아래 어림, bounds for self-concordant functions]
kind: theorem
field: optimization
msc: ["90C51", "26B25"]
level: undergrad
summary: 자기일치 함수의 값이 접평면보다 얼마나 위에 있는지를 국소 노름 r 만으로 위와 아래에서 누른다. 아래 어림은 r − ln(1 + r), 위 어림은 r 가 1 보다 작을 때 −r − ln(1 − r) 이다. 또 자기일치 함수는 정의역 밖의 점으로 다가가면 값이 끝없이 커지는 닫힌 볼록함수이다.
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, self-concordant-function, first-order-optimality-and-normal-cone, epigraph-and-closed-convex-function, natural-logarithm, chain-rule, derivative-and-monotonicity, laws-of-logarithm, hessian-matrix, cauchy-schwarz-inequality]
proof: full
sources:
  - ref: chewi-lectures-on-optimization
    loc: "13.1 Self-concordant analysis of Newton's method, Definition 13.3 아래 문단 p.129, Lemma 13.6 과 증명 pp.130–131"
    checked: original
    note: "(2)의 두 부등식은 Lemma 13.6 의 3 이고, (3)의 (i) 가운데 아래 어림은 5 이다. 출처는 세 번째 미분으로 쓴 정의에서 출발해 국소 노름의 역수를 미분하고 적분으로 마무리한다. 이 항목은 두 점의 국소 노름을 비교하는 정의에서 출발하고, 적분 대신 도함수의 부호를 쓴다. (4)에 해당하는 성질을 출처는 Definition 13.3 의 regular 라는 가정에서 얻는다. 이 항목은 자기일치의 정의에서 증명한다. (1)과 (3)의 (ii), (iii)은 이 항목에서 증명을 새로 적은 것이다."
  - ref: bubeck-convex-optimization
    loc: "5.3.1 The barrier method p.318, 5.3.3 Self-concordant functions, Definition 5.1 아래 문단 p.323"
    checked: original
    note: "5.3.1 은 집합의 경계에 다가갈 때 값이 +∞ 로 가는 함수를 barrier 라 하고, Definition 5.1 아래 문단은 자기일치 함수가 그 집합의 barrier 라는 것을 정의의 쉬운 결과라고 적으며 증명은 다른 책을 가리킨다. (4)가 이 성질에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $D \subseteq \mathbb{R}^n$은 공집합이 아닌 열린 볼록집합이고 $f : D \to \mathbb{R}$는 [[self-concordant-function|자기일치 함수]], $\lVert \cdot \rVert_x$는 $f$가 $x \in D$에서 정하는 국소 노름이다. 그래디언트 $\operatorname{grad} f$는 [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]], 닫힌 볼록함수는 [[epigraph-and-closed-convex-function|에피그래프와 닫힌 볼록함수]], $\ln$은 [[natural-logarithm|자연로그]]의 것이다.

$$
\begin{aligned}
\eta(r) &= r - \ln(1 + r) &&(r \ge 0), \\
\eta_*(r) &= -r - \ln(1 - r) &&(0 \le r < 1)
\end{aligned}
$$
로 정한다.

1. (두 함수)
   - (i) $\eta$와 $\eta_*$는 순증가이고 $\eta(0) = \eta_*(0) = 0$이다. $r \ge 0$에서 $\eta'(r) = \dfrac{r}{1 + r}$이고 $0 \le r < 1$에서 $\eta_*'(r) = \dfrac{r}{1 - r}$이다.
   - (ii) 모든 $r \ge 0$에서 $\dfrac{r^2}{2(1 + r)} \le \eta(r) \le \dfrac{r^2}{2}$이고, $0 \le r < 1$이면 $\dfrac{r^2}{2} \le \eta_*(r) \le \dfrac{r^2}{2(1 - r)}$이다.
   - (iii) $0 \le \lambda < 1$이면 모든 $r \ge 0$에서 $\lambda r - \eta(r) \le \eta_*(\lambda)$이고, 등호는 정확히 $r = \dfrac{\lambda}{1 - \lambda}$일 때 성립한다.
   - (iv) $0 \le \lambda < 1$이고 $r \ge 0$이 $\eta(r) \le \lambda r$를 만족하면 $r \le \dfrac{4}{(1 - \lambda)^2}$이다.

$x, y \in D$이고 $r = \lVert y - x \rVert_x$라 하자.

2. (두 점에서 잰 거리) $\dfrac{r}{1 + r} \le \lVert y - x \rVert_y$이다. $r < 1$이면 $\lVert y - x \rVert_y \le \dfrac{r}{1 - r}$이다.
3. (그래디언트와 값의 어림)
   - (i) $q = \operatorname{grad} f(y) - \operatorname{grad} f(x)$로 쓰면 $\langle q, y - x \rangle \ge \dfrac{r^2}{1 + r}$이다. $r < 1$이면 $\langle q, y - x \rangle \le \dfrac{r^2}{1 - r}$이다.
   - (ii) $f(y) \ge f(x) + \langle \operatorname{grad} f(x), y - x \rangle + \eta(r)$이다.
   - (iii) $r < 1$이면 $f(y) \le f(x) + \langle \operatorname{grad} f(x), y - x \rangle + \eta_*(r)$이다.
4. (정의역의 가장자리) $\bar{x} \in \mathbb{R}^n$이고 $\bar{x} \notin D$이면, 모든 실수 $\alpha$에 대하여 양수 $\delta$가 있어 $\lVert y - \bar{x} \rVert < \delta$인 모든 $y \in D$에서 $f(y) > \alpha$이다. $f$는 닫힌 볼록함수이다.
:::

:::english
Let $n$ be a natural number and give $\mathbb{R}^n$ the standard inner product $\langle \cdot, \cdot \rangle$, the norm $\lVert \cdot \rVert$ and the Euclidean metric. Let $D \subseteq \mathbb{R}^n$ be a nonempty open convex set, $f : D \to \mathbb{R}$ a self-concordant function, and $\lVert \cdot \rVert_x$ the local norm determined by $f$ at $x \in D$. The gradient $\operatorname{grad} f$, closed convex functions and $\ln$ are as defined earlier.

Define
$$
\begin{aligned}
\eta(r) &= r - \ln(1 + r) &&(r \ge 0), \\
\eta_*(r) &= -r - \ln(1 - r) &&(0 \le r < 1).
\end{aligned}
$$

1. (The two functions)
   - (i) $\eta$ and $\eta_*$ are strictly increasing and $\eta(0) = \eta_*(0) = 0$. For $r \ge 0$ we have $\eta'(r) = \dfrac{r}{1 + r}$, and for $0 \le r < 1$ we have $\eta_*'(r) = \dfrac{r}{1 - r}$.
   - (ii) For all $r \ge 0$, $\dfrac{r^2}{2(1 + r)} \le \eta(r) \le \dfrac{r^2}{2}$; for $0 \le r < 1$, $\dfrac{r^2}{2} \le \eta_*(r) \le \dfrac{r^2}{2(1 - r)}$.
   - (iii) If $0 \le \lambda < 1$, then $\lambda r - \eta(r) \le \eta_*(\lambda)$ for all $r \ge 0$, with equality if and only if $r = \dfrac{\lambda}{1 - \lambda}$.
   - (iv) If $0 \le \lambda < 1$ and $r \ge 0$ satisfies $\eta(r) \le \lambda r$, then $r \le \dfrac{4}{(1 - \lambda)^2}$.

Let $x, y \in D$ and $r = \lVert y - x \rVert_x$.

2. (The distance measured at the two points) $\dfrac{r}{1 + r} \le \lVert y - x \rVert_y$. If $r < 1$, then $\lVert y - x \rVert_y \le \dfrac{r}{1 - r}$.
3. (Bounds for the gradient and the values)
   - (i) Writing $q = \operatorname{grad} f(y) - \operatorname{grad} f(x)$, we have $\langle q, y - x \rangle \ge \dfrac{r^2}{1 + r}$. If $r < 1$, then $\langle q, y - x \rangle \le \dfrac{r^2}{1 - r}$.
   - (ii) $f(y) \ge f(x) + \langle \operatorname{grad} f(x), y - x \rangle + \eta(r)$.
   - (iii) If $r < 1$, then $f(y) \le f(x) + \langle \operatorname{grad} f(x), y - x \rangle + \eta_*(r)$.
4. (The edge of the domain) If $\bar{x} \in \mathbb{R}^n$ and $\bar{x} \notin D$, then for every real $\alpha$ there is a positive $\delta$ such that $f(y) > \alpha$ for all $y \in D$ with $\lVert y - \bar{x} \rVert < \delta$. The function $f$ is a closed convex function.
:::

## 직관

볼록함수는 접평면 위에 있습니다. 얼마나 위에 있는지는 휘어짐이 정합니다. 이차함수라면 휘어짐이 어디서나 같으므로 접평면과의 차이는 정확히 $\tfrac{1}{2}r^2$입니다. 자기일치 함수의 휘어짐은 점마다 다르지만 정해진 비율 안에서만 바뀝니다. 그래서 차이도 $\tfrac{1}{2}r^2$을 사이에 둔 두 함수 $\eta(r)$와 $\eta_*(r)$ 사이에 듭니다.

두 함수의 모양은 꽤 다릅니다. 휘어짐이 가장 빨리 줄어드는 경우에도 차이는 $\eta(r) = r - \ln(1 + r)$만큼은 됩니다. $r$이 크면 거의 $r$처럼 자라므로, 국소 노름으로 한 칸에 $\lambda < 1$씩 내려가는 접평면을 따라가도 함수값은 결국 처음 값보다 높아집니다. (1)의 (iv)는 그 일이 늦어도 어디에서 일어나는지를 말하고, 최소점이 있다는 것을 보일 때 쓰입니다. 반대로 휘어짐이 가장 빨리 늘어나는 경우의 $\eta_*(r)$은 $r$이 $1$에 다가가면 끝없이 커집니다. 실제로 $x$에서 국소 노름으로 $1$만큼 떨어진 곳에는 정의역의 벽이 있을 수 있습니다.

(4)는 벽 이야기입니다. 정의역 밖으로 똑바로 걸어가면 벽까지 남은 거리는 국소 노름으로 재어 언제나 $1$ 이상입니다. 남은 매개변수가 $T - t$이면 속도의 국소 노름은 $1/(T - t)$ 이상이어야 한다는 뜻입니다. 휘어짐이 $1/(T - t)^2$ 이상이면 함수값은 $-\ln(T - t)$와 같은 빠르기로 커집니다. 그래서 벽에 다가가면 함수값이 끝없이 올라갑니다. 정의에는 함수값에 관한 말이 하나도 없는데도 벽이 저절로 생깁니다.

## 증명

:::idea
$x$와 $y$를 잇는 선분 위에서 $\varphi(t) = f(x + t(y - x))$를 봅니다. $\varphi''(t)$는 그 점에서 잰 $y - x$의 국소 노름의 제곱이므로, 자기일치의 정의가 $\varphi''$을 $r$와 $t$의 식으로 위아래에서 누릅니다. 두 번 되돌리면 (3)입니다. (4)는 끝점이 정의역 밖인 선분에서 같은 일을 합니다.
:::

:::hint
두 점의 역할을 바꾸어 정의를 써 보세요. $s = \lVert y - x \rVert_y < 1$이면 $r$를 $s$로 누를 수 있습니다.
:::

:::hint
(4)에서는 안쪽의 점 $z$를 하나 고정하고 $z$에서 $y$를 지나는 반직선이 정의역을 벗어나는 매개변수 $T$를 봅니다. $y$가 $\bar{x}$에 가까우면 $T$는 $1$에 가깝습니다.
:::

:::proof
"일계 (n)"은 일계 최적성 조건과 법선 뿔의 번호이다. 자기일치 함수의 정의의 두 조건을 (a), (b)로 쓴다.

**(1)의 (i).** 자연로그의 (2)와 [[chain-rule|연쇄 법칙]]에 의해 $\eta'(r) = 1 - (1 + r)^{-1} = r(1 + r)^{-1}$이고 $\eta_*'(r) = -1 + (1 - r)^{-1} = r(1 - r)^{-1}$이다. 두 도함수는 $r > 0$에서 양수이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 두 함수는 $r > 0$에서 순증가이고, (3)에 의해 $0$에서의 값 $0$은 다른 값보다 크지 않다. $0 < r$이면 $\eta(0) \le \eta(r/2) < \eta(r)$이므로 $0$을 넣어도 순증가이다. $\eta_*$도 같다.

**(1)의 (ii).** 네 식은 $r = 0$에서 모두 $0$이므로 도함수를 비교하면 된다. $\tfrac{1}{2}r^2(1 + r)^{-1}$의 도함수는 $\tfrac{1}{2}(2r + r^2)(1 + r)^{-2}$이고, $2r + r^2 \le 2r(1 + r)$이므로 $\eta'(r)$ 이하이다. $\tfrac{1}{2}r^2(1 - r)^{-1}$의 도함수는 $\tfrac{1}{2}(2r - r^2)(1 - r)^{-2}$이고, $2r - r^2 \ge 2r(1 - r)$이므로 $\eta_*'(r)$ 이상이다. 또 $r(1 + r)^{-1} \le r \le r(1 - r)^{-1}$이다. 각각의 차에 도함수와 증가·감소의 (3)을 쓴다.

**(1)의 (iii).** $G(r) = \lambda r - \eta(r)$의 도함수 $\lambda - r(1 + r)^{-1} = \lambda - 1 + (1 + r)^{-1}$은 $r_0 = \lambda(1 - \lambda)^{-1}$에서 $0$이고, $0 \le r < r_0$에서 양수, $r > r_0$에서 음수이다. 따라서 $r \ne r_0$이면 $G(r) < G(r_0)$이다(도함수와 증가·감소의 (4)를 $r$과 $r_0$ 사이의 점과 (3)에 함께 쓴다). $1 + r_0 = (1 - \lambda)^{-1}$이므로
$$
\begin{aligned}
G(r_0) &= (\lambda - 1)r_0 + \ln(1 + r_0) \\
&= -\lambda - \ln(1 - \lambda) = \eta_*(\lambda)
\end{aligned}
$$
이다.

**(1)의 (iv).** 가정은 $(1 - \lambda)r \le \ln(1 + r)$이다. [[laws-of-logarithm|로그의 성질]]의 (4)와 자연로그의 (6)에 의해
$$
\begin{aligned}
\ln(1 + r) &= 2\ln\sqrt{1 + r} \\
&\le 2(\sqrt{1 + r} - 1) \le 2\sqrt{r}
\end{aligned}
$$
이다. 끝 부등식은 $1 + r \le (1 + \sqrt{r})^2$에서 나온다. $r = 0$이면 결론이 성립하고, $r > 0$이면 $(1 - \lambda)\sqrt{r} \le 2$이므로 제곱하면 된다.

**(2).** $s = \lVert y - x \rVert_y$로 두자. $r < 1$이면 (b)에 $v = y - x$를 넣어 $s \le r(1 - r)^{-1}$을 얻는다. $s \ge 1$이면 $r(1 + r)^{-1} < 1 \le s$이다. $s < 1$이면 $\lVert x - y \rVert_y = s < 1$이므로 두 점의 역할을 바꾼 (b)에서 $r \le s(1 - s)^{-1}$이다. 곧 $r - rs \le s$이므로 $r(1 + r)^{-1} \le s$이다.

**(3).** $h = y - x$, $\varphi(t) = f(x + th)$ $(0 \le t \le 1)$라 하자. $D$가 볼록이므로 $x + th \in D$이고, [[hessian-matrix|헤세 행렬]]의 (4)에 의해 $\varphi$는 $2$번 미분가능하며
$$
\begin{aligned}
\varphi'(t) &= \langle \operatorname{grad} f(x + th), h \rangle, \\
\varphi''(t) &= \lVert h \rVert_{x+th}^2
\end{aligned}
$$
이다. $0 < t \le 1$이면 $\lVert th \rVert_x = tr$이므로 (2)를 $x$와 $x + th$에 쓰고 $t$로 나누어 $\lVert h \rVert_{x+th} \ge r(1 + tr)^{-1}$을 얻고, $r < 1$이면 $\lVert h \rVert_{x+th} \le r(1 - tr)^{-1}$을 얻는다. $t = 0$이면 두 부등식은 등호로 성립한다. 따라서
$$
\varphi''(t) \ge \frac{r^2}{(1 + tr)^2}
$$
이고, $r < 1$이면
$$
\varphi''(t) \le \frac{r^2}{(1 - tr)^2}
$$
이다.

*아래 어림.* $B(t) = \varphi(t) - \varphi(0) - t\varphi'(0) - \eta(tr)$로 두면 $B(0) = 0$이고
$$
B'(t) = \varphi'(t) - \varphi'(0) - \frac{tr^2}{1 + tr}
$$
이다. $tr^2(1 + tr)^{-1} = r - r(1 + tr)^{-1}$의 도함수는 $r^2(1 + tr)^{-2}$이므로 $B''(t) \ge 0$이다. $B'(0) = 0$이고 $B'$은 단조증가이므로 $B'(t) \ge 0$이고, 따라서 $B(t) \ge 0$이다. $B'(1) \ge 0$이 (i)의 아래 어림이고 $B(1) \ge 0$이 (ii)이다.

*위 어림.* $r < 1$이라 하고 $C(t) = \varphi(t) - \varphi(0) - t\varphi'(0) - \eta_*(tr)$로 두면 $C(0) = 0$이고 $C'(t) = \varphi'(t) - \varphi'(0) - tr^2(1 - tr)^{-1}$, $C'(0) = 0$이다. $tr^2(1 - tr)^{-1} = r(1 - tr)^{-1} - r$의 도함수는 $r^2(1 - tr)^{-2}$이므로 $C''(t) \le 0$이고, 같은 논법으로 $C'(t) \le 0$, $C(t) \le 0$이다. $C'(1) \le 0$이 (i)의 위 어림이고 $C(1) \le 0$이 (iii)이다.

**(4).** $z \in D$와 $B(z, \rho) \subseteq D$인 양수 $\rho$를 고정한다. $\bar{x} \notin D$이므로 $\lVert \bar{x} - z \rVert \ge \rho$이다. $y \in D$가 $\varepsilon = \lVert y - \bar{x} \rVert < \rho$를 만족한다고 하자. $y \ne \bar{x}$이므로 $\varepsilon > 0$이고, $\lVert \bar{x} - z \rVert \ge \rho > \varepsilon$이므로 $y \ne z$이다. $p_t = z + t(y - z)$로 쓰고
$$
J = \{t \ge 0 : p_t \in D\}
$$
라 하자. $D$가 볼록이므로 $J$는 $0$과 $1$을 품는 볼록집합이다.

*$J$는 유계이다.* $t \in J$, $t > 1$이면 $\varepsilon \ge (1 - t^{-1})\rho$이다. 아니라고 하자. $\theta = 1 - t^{-1}$로 두면 $0 < \theta < 1$이고 $y = (1 - \theta)p_t + \theta z$이므로
$$
\begin{aligned}
\bar{x} &= y + (\bar{x} - y) \\
&= (1 - \theta)p_t + \theta\bigl(z + \theta^{-1}(\bar{x} - y)\bigr)
\end{aligned}
$$
이다. $\lVert \theta^{-1}(\bar{x} - y) \rVert = \theta^{-1}\varepsilon < \rho$이므로 큰 괄호 안의 점은 $B(z, \rho)$에 들고, $\bar{x}$는 $D$의 두 점의 볼록 결합이 되어 $\bar{x} \in D$이다. 이것은 가정에 어긋난다. 따라서 $t^{-1} \ge 1 - \varepsilon\rho^{-1} > 0$이고, $T = \sup J$는 실수이며
$$
1 - \frac{1}{T} \le \frac{\varepsilon}{\rho}
$$
이다. $D$가 열린집합이고 $p_1 = y \in D$이므로 $T > 1$이다. 또 $p_T \notin D$이다. $p_T \in D$이면 $T$보다 큰 $J$의 원소가 있기 때문이다. $J$가 볼록이므로 $0 \le t < T$이면 $p_t \in D$이다.

*휘어짐의 아래 어림.* $0 \le t < T$라 하자. $p_t + (T - t)(y - z) = p_T \notin D$이므로 (a)에 의해 $\lVert (T - t)(y - z) \rVert_{p_t} \ge 1$이다. $\varphi(t) = f(p_t)$ $(0 \le t \le 1)$로 두면 (3)에서처럼
$$
\begin{aligned}
\varphi''(t) &= \lVert y - z \rVert_{p_t}^2 \\
&\ge \frac{1}{(T - t)^2}
\end{aligned}
$$
이다. $0 \le t \le 1$에서
$$
\begin{aligned}
E(t) &= \varphi(t) - \varphi(0) - t\varphi'(0) \\
&\quad + \ln\left(1 - \frac{t}{T}\right) + \frac{t}{T}
\end{aligned}
$$
로 두면 $E(0) = 0$이고
$$
\begin{aligned}
E'(t) &= \varphi'(t) - \varphi'(0) \\
&\quad - \frac{1}{T - t} + \frac{1}{T}
\end{aligned}
$$
이므로 $E'(0) = 0$, $E''(t) = \varphi''(t) - (T - t)^{-2} \ge 0$이다. 따라서 $E'(t) \ge 0$이고 $E(1) \ge 0$이다. $T^{-1} < 1$이고 $0 < 1 - T^{-1} \le \varepsilon\rho^{-1}$이며 $\ln$이 순증가이므로
$$
\begin{aligned}
f(y) &\ge f(z) + \langle \operatorname{grad} f(z), y - z \rangle \\
&\quad - \ln\left(1 - \frac{1}{T}\right) - \frac{1}{T} \\
&\ge f(z) \\
&\quad - \lVert \operatorname{grad} f(z) \rVert(\lVert \bar{x} - z \rVert + \rho) \\
&\quad - \ln\frac{\varepsilon}{\rho} - 1
\end{aligned}
$$
이다. 둘째 부등식에는 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]과 $\lVert y - z \rVert \le \varepsilon + \lVert \bar{x} - z \rVert$를 썼다. 마지막 식에서 $\varepsilon$에 매인 것은 $-\ln(\varepsilon\rho^{-1})$뿐이다. 로그의 성질의 (5)에 의해 양수 $\delta \le \rho$가 있어 $0 < \varepsilon < \delta$이면 마지막 식이 $\alpha$보다 크다. 이 $\delta$가 첫 문장의 것이다.

이제 $f$가 닫힌 볼록함수임을 보인다. 에피그래프와 닫힌 볼록함수의 (2)의 (d)를 확인하면 된다. $\bar{x} \notin D$이면 방금 보인 것이다. $\bar{x} \in D$이고 $\alpha < f(\bar{x})$이면 $f$가 연속이므로 양수 $\delta$가 있어 $\lVert y - \bar{x} \rVert < \delta$인 모든 $y \in D$에서 $\alpha < f(y)$이다.
:::

## 예시와 반례

:::example[두 어림이 모두 등식인 음의 로그]
$x > 0$에서 $f(x) = -\ln x$이면 $r = |y - x|/x$입니다. $y \ge x$이면 $y/x = 1 + r$이므로
$$
\begin{aligned}
f(y) &= f(x) - \ln(1 + r) \\
&= f(x) - r + \eta(r)
\end{aligned}
$$
이고, 접선의 몫은 $f'(x)(y - x) = -r$이므로 (3)의 (ii)가 등식입니다. $0 < y < x$이면 $y/x = 1 - r$이고 접선의 몫은 $r$이므로 $f(y) = f(x) + r + \eta_*(r)$, 곧 (iii)이 등식입니다. 두 어림의 식은 더 좋게 고칠 수 없습니다.
:::

:::example[이차함수]
$f(x) = \tfrac{1}{2}\langle Ax, x \rangle$이고 $A$가 양의 준정부호이면 접평면과의 차이는 정확히 $\tfrac{1}{2}r^2$입니다. (1)의 (ii)에서 $\eta(r) \le \tfrac{1}{2}r^2$이고 $r < 1$이면 $\tfrac{1}{2}r^2 \le \eta_*(r)$이므로 (3)과 맞습니다. $A$의 핵 방향으로 움직이면 $r = 0$이고 세 값이 모두 $0$입니다.
:::

:::counterexample[자기일치가 아닌 지수함수]
$\mathbb{R}$에서 $f(x) = \exp(x)$는 닫힌 볼록함수이지만 자기일치가 아니고, (3)의 (iii)도 성립하지 않습니다. $\exp(x) = 1/16$인 $x$와 $y = x + 2$를 잡으면 $\lVert v \rVert_x = |v|/4$이므로 $r = 1/2$입니다. 접선과의 차이는 $\tfrac{1}{16}(\exp(2) - 3)$, 약 $0.274$인데 $\eta_*(1/2) = \ln 2 - \tfrac{1}{2}$은 약 $0.193$입니다.
:::

## 확인 질문

:::check[벽까지의 거리]
$D \ne \mathbb{R}^n$이고 $f$가 비퇴화 자기일치 함수라 합시다. $x \in D$에서 국소 노름으로 재어 $D$ 밖의 점까지의 거리는 얼마 이상입니까?

---

$1$ 이상입니다. 거리가 $1$보다 작은 점은 정의의 (a)에 의해 $D$에 듭니다. $-\ln x$에서 $0$까지의 거리는 어느 $x$에서 재어도 정확히 $1$입니다.
:::

:::check[닫힌 정의역]
(4)에 따르면 자기일치 함수는 닫힌 볼록함수입니다. 그러면 정의역 $D$도 닫힌집합입니까?

---

아닙니다. 닫힌 것은 에피그래프입니다. $-\ln x$의 정의역 $\{x : x > 0\}$은 닫힌집합이 아닙니다. 가장자리로 갈 때 값이 끝없이 커지므로, 높이를 정해 두면 그 높이 아래의 그래프가 가장자리에 닿지 않습니다.
:::
