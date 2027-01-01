---
title: 최단강하선
title_en: The Brachistochrone
aliases: [최속강하선, 최단강하곡선, 브라키스토크론, 최단 시간 강하 문제, brachistochrone problem, curve of fastest descent]
kind: theorem
field: calculus-of-variations
msc: ["49K05", "49-03"]
level: undergrad
summary: 정지한 점이 마찰 없이 중력만으로 원점에서 원점보다 높지 않은 주어진 점까지 미끄러져 내려가는 시간을, 두 점 사이에서 원점보다 낮은 함수의 그래프들 사이에서 견주면, 사이클로이드 호가 시간이 가장 짧은 하나뿐인 그래프이다. 높이의 제곱근으로 변수를 바꾸면 피적분함수가 순볼록해진다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, interval, upper-bound-and-supremum, continuous-function, limit-of-a-function, cosine-and-sine, derivatives-of-cosine-and-sine, trigonometric-addition-formulas, definition-of-pi, convex-function, convexity-by-hessian, positive-definite-matrix, hessian-matrix, improper-integral-of-nonnegative-function, piecewise-c1-function, variational-functional, first-variation, euler-lagrange-equation, convex-lagrangian-sufficiency, cycloid-through-two-points]
proof: full
sources:
  - ref: cerf-mariconda-lavrentiev-phenomenon
    loc: "Example 3 (pp.5–6)"
    checked: original
    note: "출처는 시간을 주는 적분을 세우고 답이 사이클로이드 호라고 증명 없이 적는다. 출처의 y 는 위를 향하는 높이이고, 이 항목의 y 는 출발점에서 잰 깊이이다."
  - ref: chua-variational-principles
    loc: "First integrals 소절의 최단강하선 예 (원고 801–852행), The second variation 절의 최단강하선 예 (원고 1512–1525행)"
    checked: original
    note: "출처는 첫 적분에서 사이클로이드의 매개식을 얻고, 뒤에서 이차 변분의 두 계수가 양수라는 것으로 사이클로이드가 시간을 최소로 한다고 적는다. 그 계산은 가까운 함수와 견주는 것이고 출발점에서 기울기가 무한한 것은 따지지 않는다. 이 항목은 이차 변분을 쓰지 않고 모든 함수와 견준다."
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "Example 12 (pp.53–56)"
    checked: original
    note: "출처는 최적제어의 조건으로 사이클로이드를 얻는다. 함수의 그래프인 길로 한정하지 않는 꼴이다. 이 항목은 높이의 제곱근으로 바꾸어 볼록성을 쓴다. 높이가 같은 끝점까지의 시간은 출처의 풀이(p.55)에도 있고 예시 '높이가 같은 두 점'과 같은 경우이다."
  - ref: ferguson-history-of-calculus-of-variations
    loc: "The Brachistochrone 절 (pp.7–10)"
    checked: original
    note: "앞부분(pp.7–8)이 역사 절의 근거이다. 뒷부분(pp.9–10)은 아래를 향하는 깊이로 시간의 적분을 세우고 첫 적분에서 사이클로이드의 매개식을 얻는다. 그 곡선이 최소라는 것은 따로 증명하지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1[\alpha, \beta]$와 조각마다 연속인 함수의 적분은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이고, 라그랑지언은 [[variational-functional|변분 문제와 범함수]], 극값곡선은 [[euler-lagrange-equation|오일러–라그랑주 방정식]], 사이클로이드 호는 [[cycloid-through-two-points|두 점을 지나는 사이클로이드]]의 것이다. $l > 0$, $B \ge 0$, $g > 0$이다. $y$의 값은 출발점에서 아래로 잰 깊이이고 $g$는 중력가속도이다.

**견주는 함수.** 다음을 만족하는 함수 $y : [0, l] \to \mathbb{R}$ 전체의 집합을 $\mathscr{Y}$라 한다.

- $y$는 연속이고 $y(0) = 0$, $y(l) = B$이며, $0 < x < l$인 모든 $x$에서 $y(x) > 0$이다.
- $0 < \alpha < \beta < l$인 모든 $\alpha$, $\beta$에서 $y|_{[\alpha, \beta]} \in \mathsf{PC}^1[\alpha, \beta]$이다.

**내려가는 시간.** $y \in \mathscr{Y}$에 대하여 집합
$$
\Bigl\{\int_\alpha^\beta \sqrt{\frac{1 + (y')^2}{2gy}} : 0 < \alpha < \beta < l\Bigr\}
$$
가 위로 유계이면 그 상한을 $T(y)$로 쓰고, 유계가 아니면 $T(y) = \infty$로 쓴다. 이것은 정지한 점이 깊이 $y$에서 속력 $\sqrt{2gy}$로 그래프를 따라 미끄러질 때 걸리는 시간이다. 꺾인 점에서 피적분함수의 값을 $0$ 이상인 아무 수로 정하면, $T(y)$가 실수일 때 그것은 $(0, l)$에서 양 끝이 이상인 [[improper-integral-of-nonnegative-function|0 이상인 함수의 이상적분]]의 (6)의 적분이다. 모든 실수 $t$에서 $t < \infty$라고 약속한다.

[[cycloid-through-two-points|두 점을 지나는 사이클로이드]]의 (3)에 의해 $(l, B)$에서 끝나는 사이클로이드 호가 하나 있다. 그 $r$, $\theta_1$과 함수 $y_0$을 쓴다. 다음이 성립한다.

1. (사이클로이드의 시간) $y_0 \in \mathscr{Y}$이고
   $$
   T(y_0) = \theta_1\sqrt{\frac{r}{g}}
   $$
   이다.
2. (최단강하선) 모든 $y \in \mathscr{Y}$에서 $T(y_0) \le T(y)$이고, $T(y) = T(y_0)$인 $y \in \mathscr{Y}$는 $y_0$뿐이다.
3. (극값곡선) $0 < \alpha < \beta < l$이면 $y_0|_{[\alpha, \beta]}$는 $\{(x, y, p) : y > 0\}$에서 $\sqrt{(1 + p^2)/y}$로 정한 라그랑지언의 극값곡선이다.
:::

:::english
Measure depth $y$ downward from the starting point. Let $\mathscr{Y}$ be the set of continuous $y$ on $[0,l]$ with $y(0)=0$, $y(l)=B\ge0$, $y>0$ on $(0,l)$, that are piecewise $C^1$ on every $[\alpha,\beta]\subset(0,l)$. For a particle released from rest under gravity $g$, the time of descent along the graph is $T(y)=\int_0^l\sqrt{(1+y'^2)/(2gy)}\,dx\in[0,\infty]$, understood as a supremum over $[\alpha,\beta]\subset(0,l)$. Let $y_0$ be the cycloid arc $x=r(\theta-\sin\theta)$, $y=r(1-\cos\theta)$, $0\le\theta\le\theta_1\le2\pi$, ending at $(l,B)$. Then $T(y_0)=\theta_1\sqrt{r/g}$, and $T(y)>T(y_0)$ for every other $y\in\mathscr{Y}$. On compact subintervals of $(0,l)$ the function $y_0$ is an extremal of $\sqrt{(1+p^2)/y}$.
:::

## 직관

가장 짧은 길은 선분이지만 가장 빠른 길은 선분이 아닙니다. 처음에 가파르게 떨어져 속력을 얻으면, 조금 돌아가더라도 나머지 길을 빨리 지나갈 수 있습니다. 너무 깊이 내려가면 길이가 늘어나 손해입니다. 사이클로이드가 그 둘을 가장 잘 맞춥니다. 끝점이 멀고 얕으면 끝점보다 더 깊이 내려갔다가 올라오는 편이 빠릅니다.

피적분함수 $\sqrt{(1 + p^2)/y}$에는 $x$가 없으므로 첫 적분으로 후보를 찾을 수 있습니다. 그러나 후보가 정말 최소인지는 따로 보아야 합니다. 깊이 $y$ 대신 속력에 비례하는 $u = \sqrt{2y}$를 쓰면 피적분함수가 $\sqrt{u^{-2} + (u')^2}$의 상수배가 되고, 이것은 $(u, u')$의 순볼록함수입니다. 볼록한 문제에서는 후보가 곧 최소입니다.

출발점에서 두 가지가 무한해집니다. 속력이 $0$이라 피적분함수의 분모가 $0$이고, 사이클로이드의 기울기도 무한합니다. 그래서 양 끝을 조금 잘라 낸 구간에서 견준 뒤 끝을 늘립니다.

:::figure{name="brachistochrone" alt="원점에서 (2, 1)까지 내려가는 선분, 사이클로이드 호, 원호. 사이클로이드는 선분보다 깊고 원호보다 얕다. 시각 1.5에 사이클로이드와 원호의 구슬은 선분의 구슬보다 깊이 내려가 있고, 도착 시각은 사이클로이드가 가장 이르다."}
$l = 2$일 때 원점에서 같은 시각에 놓은 세 구슬입니다. 시각의 단위는 $1/\sqrt{g}$이고, 원호는 중심이 출발점과 같은 높이에 있는 원의 일부입니다. 시각을 옮기면 사이클로이드의 구슬이 가장 먼저 도착합니다. 끝점의 깊이 $B$를 바꾸어도 그렇고, $B = 0$이면 선분의 구슬은 움직이지 않습니다.
:::

## 증명

:::idea
$u = \sqrt{2y}$로 바꾼 뒤 $[\alpha, \beta]$에서 접평면 부등식을 적분한다. 경계에 남는 항은 $\cos(\theta/2)$와 $u - u_0$의 곱이고, $\alpha$와 $\beta$를 끝으로 보내면 $0$으로 간다.
:::

:::hint
$f(u, v) = \sqrt{u^{-2} + v^2}$의 헤세 행렬을 계산해 보라.
:::

:::hint
$u_0 = \sqrt{2y_0}$은 $2\sqrt{r}\sin(\theta/2)$이다. 이때 $\partial_2 f(u_0, u_0')$은 아주 간단한 식이 된다.
:::

:::proof
"조각 (n)"은 조각마다 연속미분가능한 함수의 번호, "호 (n)"은 두 점을 지나는 사이클로이드의 번호, "볼록 (n)"은 [[convex-lagrangian-sufficiency|볼록 라그랑지언과 최소]]의 번호이다.

**변수 바꾸기.** $G = \{(u, v) \in \mathbb{R}^2 : u > 0\}$에서 $f(u, v) = \sqrt{u^{-2} + v^2}$로 둔다. $f > 0$이고 $f$는 두 번 연속미분가능하며
$$
\begin{aligned}
\partial_1 f &= -\frac{1}{u^3 f}, \qquad \partial_2 f = \frac{v}{f}, \\
\partial_1\partial_1 f &= \frac{2u^{-6} + 3u^{-4}v^2}{f^3}, \\
\partial_1\partial_2 f &= \frac{u^{-3}v}{f^3}, \\
\partial_2\partial_2 f &= \frac{u^{-2}}{f^3}
\end{aligned}
$$
이다. 헤세 행렬의 두 대각성분은 양수이고 행렬식은
$$
\begin{aligned}
&\frac{(2u^{-6} + 3u^{-4}v^2)u^{-2} - u^{-6}v^2}{f^6} \\
&\quad = \frac{2u^{-6}(u^{-2} + v^2)}{f^6} = \frac{2}{u^6 f^4} > 0
\end{aligned}
$$
이다. 따라서 헤세 행렬은 양의 정부호이고([[positive-definite-matrix|양의 정부호 행렬]]의 (10)의 (iii)), $G$는 볼록한 열린집합이므로 [[convexity-by-hessian|여러 변수 함수의 볼록 판정]]의 (3)에 의해 $f$는 순볼록이다. $M(x, u, v) = f(u, v)$는 $\{(x, u, v) : u > 0\}$ 위의 라그랑지언이고 모든 구간에서 $(u, v)$에 대해 볼록하다.

$y \in \mathscr{Y}$이고 $u = \sqrt{2y}$라 하자. $0 < \alpha < \beta < l$이면 조각 (8)의 (iii)에 의해 $u|_{[\alpha, \beta]} \in \mathsf{PC}^1[\alpha, \beta]$이고 $u' = y'/\sqrt{2y}$이므로
$$
\begin{aligned}
u^{-2} + (u')^2 &= \frac{1 + (y')^2}{2y}, \\
\sqrt{\frac{1 + (y')^2}{2gy}} &= \frac{1}{\sqrt{g}}\,f(u, u')
\end{aligned}
$$
이다. $F_{\alpha\beta}(u) = \int_\alpha^\beta f(u, u')$으로 쓰면 $T(y)$는 $F_{\alpha\beta}(u)/\sqrt{g}$의 상한이다.

**사이클로이드의 $u_0$.** 호 (1)에 의해 $y_0 \in \mathscr{Y}$이다. 실제로 $y_0'$은 $(0, l)$에서 미분가능하므로 연속이고, 호 (3)에 의해 $y_0(l) = B$이다. $u_0 = \sqrt{2y_0}$, $x = r(\theta - \sin\theta)$, $0 < \theta < \theta_1$로 두고 $\varphi = \theta/2$로 쓰자. $0 < \varphi < \pi$이고 $y_0 = 2r(\sin\varphi)^2$이므로 $u_0 = 2\sqrt{r}\sin\varphi$이다. $u_0' = y_0'/u_0$과 호 (1)의 (ii)에 의해
$$
\begin{aligned}
u_0' &= \frac{\cos\varphi}{2\sqrt{r}(\sin\varphi)^2}, \\
f(u_0, u_0') &= \sqrt{\frac{(\sin\varphi)^2 + (\cos\varphi)^2}{4r(\sin\varphi)^4}} \\
&= \frac{1}{2\sqrt{r}(\sin\varphi)^2}
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
\partial_2 f(u_0, u_0') &= \cos\varphi, \\
\partial_1 f(u_0, u_0') &= -\frac{2\sqrt{r}(\sin\varphi)^2}{8r\sqrt{r}(\sin\varphi)^3} \\
&= -\frac{1}{4r\sin\varphi}
\end{aligned}
$$
이다. $x$의 $\theta$에 대한 도함수가 $r(1 - \cos\theta) = 2r(\sin\varphi)^2$이므로 $\cos\varphi$를 $x$로 미분하면
$$
-\frac{\sin\varphi}{2}\cdot\frac{1}{2r(\sin\varphi)^2} = -\frac{1}{4r\sin\varphi}
$$
이다. 이것은 $\partial_1 f(u_0, u_0')$과 같으므로 오일러–라그랑주 방정식의 (5)에 의해 $u_0|_{[\alpha, \beta]}$는 $M$의 극값곡선이다.

**(1).** $\alpha = r(\theta_\alpha - \sin\theta_\alpha)$, $\beta = r(\theta_\beta - \sin\theta_\beta)$라 하면 조각 (12)의 치환에 의해
$$
\begin{aligned}
F_{\alpha\beta}(u_0) &= \int_{\theta_\alpha}^{\theta_\beta} \frac{2r(\sin(\theta/2))^2}{2\sqrt{r}(\sin(\theta/2))^2}\,d\theta \\
&= \sqrt{r}\,(\theta_\beta - \theta_\alpha)
\end{aligned}
$$
이다. $\theta_\alpha$와 $\theta_\beta$는 $0$과 $\theta_1$에 얼마든지 가까이 잡을 수 있으므로 상한은 $\sqrt{r}\,\theta_1$이고 $T(y_0) = \theta_1\sqrt{r/g}$이다.

**(2).** $y \in \mathscr{Y}$, $u = \sqrt{2y}$라 하자. 볼록 (1)과 오일러–라그랑주 방정식의 (4)에 의해
$$
\begin{aligned}
&F_{\alpha\beta}(u) - F_{\alpha\beta}(u_0) \ge b(\alpha, \beta), \\
&b(\alpha, \beta) = \cos\frac{\theta_\beta}{2}\,(u - u_0)(\beta) \\
&\qquad\qquad - \cos\frac{\theta_\alpha}{2}\,(u - u_0)(\alpha)
\end{aligned}
$$
이다. $u - u_0$은 $[0, l]$에서 연속이고 $0$과 $l$에서 $0$이므로, $\alpha$가 $0$에, $\beta$가 $l$에 가까워지면 $b(\alpha, \beta)$는 $0$으로 간다. $F_{\alpha\beta}(u) \le \sqrt{g}\,T(y)$이므로 $T(y)$가 실수이면
$$
\begin{aligned}
\sqrt{g}\,T(y) &\ge \sqrt{r}\,(\theta_\beta - \theta_\alpha) \\
&\quad + b(\alpha, \beta)
\end{aligned}
$$
이고, 끝으로 보내면 $T(y) \ge T(y_0)$이다. $T(y) = \infty$이면 분명하다.

$T(y) = T(y_0)$이라 하자. $D(\alpha, \beta) = F_{\alpha\beta}(u) - F_{\alpha\beta}(u_0) - b(\alpha, \beta)$는 접평면 부등식의 두 쪽의 차를 $[\alpha, \beta]$에서 적분한 것이다. 피적분함수가 $0$ 이상이므로 $D(\alpha, \beta) \ge 0$이고, 구간을 늘리면 $D$는 작아지지 않는다. 한편
$$
\begin{aligned}
D(\alpha, \beta) &\le \sqrt{r}\,\theta_1 - \sqrt{r}\,(\theta_\beta - \theta_\alpha) \\
&\quad - b(\alpha, \beta)
\end{aligned}
$$
이고 오른쪽은 $\alpha$, $\beta$를 끝으로 보내면 $0$으로 간다. 따라서 모든 $\alpha < \beta$에서 $D(\alpha, \beta) = 0$이다. 볼록 (1)의 등호 조건에 의해 $[\alpha, \beta]$의 유한 개의 점을 빼고 접평면 부등식이 등식이고, $f$가 순볼록이므로 그런 $x$에서 $u(x) = u_0(x)$이다([[convexity-by-hessian|여러 변수 함수의 볼록 판정]]의 (1)). 두 함수가 연속이므로 $[\alpha, \beta]$ 전체에서, 따라서 $(0, l)$ 전체에서 $u = u_0$이다. 곧 $y = y_0$이다.

**(3).** $K(x, y, p) = \sqrt{(1 + p^2)/y}$로 쓰자. 호 (1)의 (ii)에서 $1 + (y_0')^2 = 2r/y_0$이므로 $(x, y_0, y_0')$에서
$$
\begin{aligned}
K_p &= \frac{p}{\sqrt{y(1 + p^2)}} = \frac{y_0'}{\sqrt{2r}}, \\
K_y &= -\frac{\sqrt{1 + p^2}}{2y\sqrt{y}} = -\frac{\sqrt{2r}}{2y_0^2}
\end{aligned}
$$
이다. $y_0'' = -r/y_0^2$이므로 $K_p$를 $x$로 미분하면 $-r/(\sqrt{2r}\,y_0^2) = K_y$이고, 오일러–라그랑주 방정식의 (5)에 의해 극값곡선이다.
:::

## 예시와 반례

:::example[선분과 견주기]
$l = 2$, $B = 1$이라 합시다. $m = B/l$로 두면 선분 $y = mx$에서 피적분함수는 $\sqrt{(1 + m^2)/(2gmx)}$이고, 적분하면 $T = \sqrt{2(l^2 + B^2)/(gB)} = \sqrt{10/g} \approx 3.162/\sqrt{g}$입니다. 사이클로이드 호는 $\theta_1 \approx 3.508$, $r \approx 0.517$이므로 $T(y_0) \approx 2.523/\sqrt{g}$입니다. 선분보다 약 $20$퍼센트 빠릅니다. 이 호는 $\theta_1 > \pi$이므로 끝점보다 깊이 내려갔다가 올라옵니다.
:::

:::example[높이가 같은 두 점]
$B = 0$이면 $\theta_1 = 2\pi$, $r = l/(2\pi)$이므로 $T(y_0) = \sqrt{2\pi l/g}$입니다. 선분은 $y = 0$이라 $\mathscr{Y}$에 들지 않습니다. 정지한 점은 수평한 선분 위에서는 움직이지 않습니다.
:::

:::counterexample[시간이 무한한 함수]
$l = B = 1$이고 $y(x) = x^4$이라 합시다. $y \in \mathscr{Y}$이고 피적분함수는 $1/\sqrt{2gx^4} = 1/(\sqrt{2g}\,x^2)$ 이상입니다. $\int_\alpha^{1/2} x^{-2}\,dx = 1/\alpha - 2$는 위로 유계가 아니므로 $T(y) = \infty$입니다. 출발이 너무 평평하면 점은 유한한 시간 안에 떠나지 못합니다.
:::

## 역사와 맥락

갈릴레이는 1638년에 비슷한 문제를 다루었습니다. 요한 베르누이는 1696년 6월에 이 문제를 공개하며 풀이를 겨루자고 했고, 라이프니츠, 뉴턴, 로피탈과 형 야코프 베르누이가 풀었다고 한 역사 개관은 적습니다. 같은 글에 따르면 최단강하선의 원어 brachistochrone은 그리스어로 '가장 짧다'와 '시간'을 뜻하는 두 말을 붙인 것입니다.

## 확인 질문

:::check[무엇과 견주었는가]
이 정리는 두 점을 잇는 모든 곡선 가운데 사이클로이드가 가장 빠르다고 말합니까?

---

그렇게 말하지 않습니다. 견준 것은 함수의 그래프이고 두 끝점 사이에서 출발점보다 낮은 것들입니다. 뒤로 돌아가는 곡선이나 수직인 부분이 있는 곡선, 중간에 출발점의 높이로 되돌아오는 곡선은 $\mathscr{Y}$에 들지 않습니다.
:::

:::check[중력이 달라지면]
$g$가 네 배인 곳에서는 최단강하선의 모양과 걸리는 시간이 어떻게 바뀝니까?

---

$r$과 $\theta_1$은 $l$과 $B$만으로 정해지므로 모양은 그대로입니다. 시간은 $\theta_1\sqrt{r/g}$이므로 절반이 됩니다.
:::
