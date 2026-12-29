---
title: 두 점을 지나는 사이클로이드
title_en: The Cycloid Through Two Points
aliases: [사이클로이드 호, 최단강하선의 후보, 첨점에서 출발하는 사이클로이드, cycloid arc through a given point]
kind: theorem
field: calculus-of-variations
msc: ["49-01", "26A06"]
level: undergrad
summary: 원점의 뾰족한 점에서 출발해 아래로 내려가는 사이클로이드 가운데, 원점보다 높지 않은 오른쪽의 주어진 점에서 한 바퀴를 넘지 않고 끝나는 것은 정확히 하나이다. 그 호는 함수의 그래프이고 출발점에서 미분가능하지 않다. 끝점이 멀고 얕으면 호는 바닥을 지나 다시 올라온다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, interval, real-valued-function, continuous-function, intermediate-value-theorem, inverse-of-strictly-monotone-function, derivative, derivative-rules, derivative-and-monotonicity, derivative-of-inverse-function, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, trigonometric-addition-formulas, examples-of-regular-curves, piecewise-c1-function]
proof: full
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "Example 12의 풀이 (pp.55–56), Remark 26 (p.56)"
    checked: original
    note: "출처는 최적제어의 조건에서 사이클로이드를 얻고, 끝점의 높이가 출발점과 같은 경우의 매개변수를 구한 뒤 나머지 끝점은 최적 궤적의 성질로 다룬다. 바닥을 지나는지의 경계 y = −(2/π)x 도 적는다. 출처의 y축은 위를 향한다. Remark 26 은 끝점의 높이를 정하지 않으면 접선이 수평인 곳에서 끝난다는 것이고, 예시 '바닥에서 끝나는 호'가 그 모양이다. 이 항목은 최적성을 쓰지 않고 비 (θ − sin θ)/(1 − cos θ)가 순증가라는 것으로 증명한다."
  - ref: ferguson-history-of-calculus-of-variations
    loc: "The Brachistochrone 절의 끝 문단 (p.10)"
    checked: original
    note: "원점과 주어진 점을 지나는 사이클로이드가 하나뿐이고 반지름을 알맞게 고르면 얻는다고 증명 없이 적은 자리이다. (3)이 이것이다. 이 항목은 한 바퀴 안의 호로 한정해 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\cos$, $\sin$은 [[cosine-and-sine|코사인과 사인]], $\pi$는 [[definition-of-pi|원주율]]의 것이고, 순증가는 [[derivative-and-monotonicity|도함수와 증가·감소]], $\mathsf{PC}^1[a, b]$는 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이다. $y$의 값이 클수록 아래쪽이라고 생각한다. $r > 0$이고 $0 < \theta_1 \le 2\pi$일 때, [[examples-of-regular-curves|원, 나선, 사이클로이드와 삼차 포물선]]의 사이클로이드를 $r$배 한
$$
\begin{aligned}
x &= r(\theta - \sin\theta), \\
y &= r(1 - \cos\theta) \\
&\qquad (0 \le \theta \le \theta_1)
\end{aligned}
$$
를 생각한다. 다음이 성립한다.

1. (호는 함수의 그래프) $l = r(\theta_1 - \sin\theta_1)$로 두면 $l > 0$이고, 모든 $\theta \in [0, \theta_1]$에서
   $$
   \begin{aligned}
   &y_0(r(\theta - \sin\theta)) \\
   &\quad = r(1 - \cos\theta)
   \end{aligned}
   $$
   인 $y_0 : [0, l] \to \mathbb{R}$가 정확히 하나 있다. 이것을 $r$, $\theta_1$의 **사이클로이드 호**라 하자.
   - (i) $y_0$은 연속이고 $y_0(0) = 0$이며 $(0, l)$에서 $0 < y_0 \le 2r$이다.
   - (ii) $y_0$은 $(0, l)$에서 두 번 미분가능하다. $x = r(\theta - \sin\theta)$이고 $0 < \theta < \theta_1$이면 $y_0'(x) = \cos(\theta/2)/\sin(\theta/2)$이고, $y_0\,(1 + (y_0')^2) = 2r$, $y_0'' = -r/y_0^2$이다.
   - (iii) $y_0$은 $0$에서 미분가능하지 않다. 따라서 $y_0 \notin \mathsf{PC}^1[0, l]$이다.
2. (두 좌표의 비) $0 < \theta < 2\pi$에서
   $$
   q(\theta) = \frac{\theta - \sin\theta}{1 - \cos\theta}
   $$
   로 정한 함수 $q$는 연속이고 순증가이며, 치역은 양의 실수 전체이다. $q(\pi) = \pi/2$이다.
3. (끝점을 지나는 호는 하나) $l > 0$, $B \ge 0$이면 $r > 0$, $0 < \theta_1 \le 2\pi$이고
   $$
   \begin{aligned}
   r(\theta_1 - \sin\theta_1) &= l, \\
   r(1 - \cos\theta_1) &= B
   \end{aligned}
   $$
   인 $(r, \theta_1)$이 정확히 하나 있다. $B = 0$이면 $\theta_1 = 2\pi$, $r = l/(2\pi)$이고, $B > 0$이면 $\theta_1$은 $q(\theta_1) = l/B$인 수이다.
4. (바닥을 지나는가) (3)의 호 $y_0$에서 $\theta_1 > \pi$인 것은 정확히 $2l > \pi B$일 때이다. 이때 $y_0$은 $[0, \pi r]$에서 순증가, $[\pi r, l]$에서 순감소이고 가장 큰 값은 $y_0(\pi r) = 2r$이다. $2l \le \pi B$이면 $y_0$은 $[0, l]$에서 순증가이다.
:::

:::english
Measure $y$ downward. For $r>0$ and $0<\theta_1\le2\pi$ the arc $x=r(\theta-\sin\theta)$, $y=r(1-\cos\theta)$, $0\le\theta\le\theta_1$, is the graph of a continuous function $y_0$ on $[0,l]$ with $y_0(0)=0$ and $y_0>0$ on $(0,l)$. On $(0,l)$ it satisfies $y_0'=\cot(\theta/2)$, $y_0(1+y_0'^2)=2r$ and $y_0''=-r/y_0^2$, but it is not differentiable at $0$. The quotient $q(\theta)=(\theta-\sin\theta)/(1-\cos\theta)$ increases strictly from $0$ to $\infty$ on $(0,2\pi)$. Hence for every $l>0$, $B\ge0$ there is exactly one pair $(r,\theta_1)$ whose arc ends at $(l,B)$. For $B=0$ it has $\theta_1=2\pi$. The arc passes its lowest point before the end iff $2l>\pi B$.
:::

## 직관

반지름 $r$인 바퀴가 수평선 아래쪽에 매달려 굴러간다고 생각하면, 바퀴 위 한 점은 수평선에 닿은 곳에서 출발해 아래로 내려갔다가 한 바퀴 뒤에 다시 수평선에 닿습니다. $\theta$는 바퀴가 돈 각입니다.

바퀴의 크기를 바꾸면 이 곡선은 원점을 중심으로 닮은꼴로 커집니다. 그래서 끝점의 높이와 거리를 따로 맞출 필요가 없습니다. 먼저 원점에서 끝점을 바라보는 방향, 곧 비 $l/B$로 얼마나 굴러가야 하는지 $\theta_1$을 정하고, 다음에 크기 $r$을 맞춥니다. 비 $q(\theta)$가 순증가이므로 방향마다 $\theta_1$이 하나입니다.

출발할 때 곡선은 수직으로 떨어집니다. 처음에 빨리 속력을 얻는 데는 좋지만, 기울기가 무한히 커지므로 $y_0$은 끝점에서 미분가능한 함수들의 모임에 들지 않습니다.

## 증명

:::idea
$x$는 $\theta$의 순증가 함수이므로 역함수를 써서 $y$를 $x$의 함수로 본다. $q'$의 부호는 $\sin\varphi - \varphi\cos\varphi$의 부호로 정리된다($\varphi = \theta/2$).
:::

:::hint
$1 - \cos\theta = 2(\sin(\theta/2))^2$과 $\sin\theta = 2\sin(\theta/2)\cos(\theta/2)$를 써서 모두 $\theta/2$로 바꾸어 보라.
:::

:::proof
[[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 $1 - \cos\theta = 2(\sin(\theta/2))^2$이고 $\sin\theta = 2\sin(\theta/2)\cos(\theta/2)$이다. 원주율의 (2), (3)과 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2), (5)에 의해 $\sin$은 $(0, \pi)$에서 양수, $(\pi, 2\pi)$에서 음수이고, $0 < \theta < 2\pi$이면 $1 - \cos\theta > 0$이다. 특히 $0 < \theta < 2\pi$이면 $\sin(\theta/2) > 0$이다. 사인과 코사인의 도함수와 부등식은 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1), (3), (4)의 것이다.

**(1).** $X(\theta) = r(\theta - \sin\theta)$로 두면 $0 < \theta < 2\pi$에서 $X'(\theta) = r(1 - \cos\theta) > 0$이므로 $X$는 $[0, \theta_1]$에서 순증가이고 연속이며 $X(0) = 0$, $X(\theta_1) = l > 0$이다. [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]에 의해 $X : [0, \theta_1] \to [0, l]$은 연속인 역함수 $\Theta$를 갖고, $y_0(x) = r(1 - \cos\Theta(x))$가 조건을 만족하는 하나뿐인 함수이다. (i)은 $0 < 1 - \cos\theta \le 2$에서 나온다.

(ii). [[derivative-of-inverse-function|역함수의 미분]]의 (2)에 의해 $\Theta$는 $(0, l)$에서 미분가능하고 $\Theta'(x) = 1/X'(\theta)$이다. 여기서 $\theta = \Theta(x)$이다. 따라서
$$
\begin{aligned}
y_0'(x) &= \frac{r\sin\theta}{r(1 - \cos\theta)} \\
&= \frac{\cos(\theta/2)}{\sin(\theta/2)}
\end{aligned}
$$
이고, $1 + y_0'(x)^2 = 1/(\sin(\theta/2))^2$이므로 $y_0(1 + (y_0')^2) = 2r$이다. $\cos(\theta/2)/\sin(\theta/2)$를 $\theta$로 미분하면 $-1/(2(\sin(\theta/2))^2)$이므로
$$
\begin{aligned}
y_0''(x) &= -\frac{1}{2(\sin(\theta/2))^2} \\
&\quad \cdot \frac{1}{2r(\sin(\theta/2))^2} \\
&= -\frac{1}{4r(\sin(\theta/2))^4} \\
&= -\frac{r}{y_0(x)^2}
\end{aligned}
$$
이다.

(iii). $0 < \theta < \theta_1$이고 $x = X(\theta)$이면 $y_0(x)/x = 1/q(\theta)$이다. $0 < \theta \le 1$이면 $\theta - \sin\theta \le \theta^3/6$이고 $1 - \cos\theta \ge \theta^2/2 - \theta^4/24 \ge \theta^2/3$이므로
$$
0 < q(\theta) \le \frac{\theta}{2}
$$
이다. 이것을 (가)라 하자. $x$가 $0$에 가까우면 $\Theta$의 연속에 의해 $\theta$도 $0$에 가까우므로 차분몫 $y_0(x)/x \ge 2/\theta$는 유계가 아니다. 따라서 $y_0$은 $0$에서 미분가능하지 않다. $\mathsf{PC}^1[0, l]$의 함수는 조각마다 연속미분가능한 함수의 (5)의 (i)에 의해 $0$에서 미분가능하므로 $y_0$은 거기에 들지 않는다.

**(2).** $q$는 분모가 $0$이 아닌 연속함수의 몫이다. $\varphi = \theta/2$로 두면 $q'(\theta)$의 분자는
$$
\begin{aligned}
&(1 - \cos\theta)^2 - (\theta - \sin\theta)\sin\theta \\
&\quad = 2 - 2\cos\theta - \theta\sin\theta \\
&\quad = 4\sin\varphi\,(\sin\varphi - \varphi\cos\varphi)
\end{aligned}
$$
이다. $\sin\varphi - \varphi\cos\varphi$는 $\varphi = 0$에서 $0$이고 도함수가 $\varphi\sin\varphi$이므로 $0 < \varphi < \pi$에서 양수이다. 따라서 $q' > 0$이고 $q$는 순증가이다. $0 < \theta < 2\pi$에서 $\theta - \sin\theta > 0$이므로 $q > 0$이다. (가)에 의해 $q$는 얼마든지 작은 양수 값을 갖는다. $\pi \le \theta < 2\pi$이면 $\sin\theta \le 0$이므로 $\theta - \sin\theta \ge \pi$이고, $\theta$가 $2\pi$에 가까우면 $1 - \cos\theta$는 얼마든지 작은 양수이므로 $q$는 얼마든지 큰 값을 갖는다. [[intermediate-value-theorem|사잇값 정리]]에 의해 치역은 양의 실수 전체이다. $q(\pi) = (\pi - 0)/2$이다.

**(3).** $B = 0$이면 둘째 식에서 $\cos\theta_1 = 1$이고 $0 < \theta_1 \le 2\pi$이므로 $\theta_1 = 2\pi$이다. 첫 식에서 $r = l/(2\pi)$이고, 이것은 두 식을 만족한다. $B > 0$이면 $\theta_1 \ne 2\pi$이고, 두 식을 나누면 $q(\theta_1) = l/B$이다. (2)에 의해 그런 $\theta_1 \in (0, 2\pi)$는 정확히 하나이고, $r = B/(1 - \cos\theta_1) > 0$으로 두면 $r(\theta_1 - \sin\theta_1) = Bq(\theta_1) = l$이므로 두 식이 성립한다. $r$은 둘째 식으로 정해진다.

**(4).** $B = 0$이면 $\theta_1 = 2\pi > \pi$이고 $2l > 0 = \pi B$이다. $B > 0$이면 (2)에 의해 $\theta_1 > \pi$인 것은 정확히 $l/B = q(\theta_1) > \pi/2$일 때이다. $1 - \cos\theta$의 도함수 $\sin\theta$는 $0 < \theta < \pi$에서 양수, $\pi < \theta < 2\pi$에서 음수이고 $\Theta$는 순증가이며 $X(\pi) = \pi r$이므로, 증가와 감소에 관한 말이 나온다. $y_0(\pi r) = r(1 - \cos\pi) = 2r$이다.
:::

## 예시와 반례

:::example[바닥에서 끝나는 호]
$l = \pi$, $B = 2$이면 $l/B = \pi/2 = q(\pi)$이므로 $\theta_1 = \pi$이고 $r = B/2 = 1$입니다. 이 호는 가장 낮은 점에서 끝나고, 끝에서 기울기는 $\cos(\pi/2)/\sin(\pi/2) = 0$입니다.
:::

:::example[바닥을 지나 올라오는 호]
$l = 2$, $B = 1$이면 $2l = 4 > \pi = \pi B$이므로 호는 바닥을 지납니다. 계산하면 $\theta_1 \approx 3.508$, $r \approx 0.517$이고, 가장 깊은 곳의 깊이는 $2r \approx 1.034$로 끝점의 깊이 $1$보다 조금 깊습니다.
:::

:::counterexample[한 바퀴를 넘기면 하나가 아니다]
$l > 0$, $B = 0$일 때 $\theta_1 \le 2\pi$라는 조건을 빼면 $\theta_1 = 4\pi$, $r = l/(4\pi)$도 두 식을 만족합니다. 이 호는 중간에 수평선에 한 번 닿는 두 아치입니다. 그러므로 (3)의 유일성에는 한 바퀴를 넘지 않는다는 조건이 필요합니다.
:::

## 확인 질문

:::check[높이가 같은 두 점]
$l = 2\pi$, $B = 0$인 호의 가장 깊은 점은 어디입니까?

---

$r = l/(2\pi) = 1$이고 $\theta_1 = 2\pi$입니다. 가장 깊은 점은 $x = \pi r = \pi$이고 깊이는 $2r = 2$입니다.
:::

:::check[경사가 급한 끝점]
$B$가 $l$보다 훨씬 크면 $\theta_1$은 어떻게 됩니까?

---

$l/B$가 작으므로 $q(\theta_1) = l/B$인 $\theta_1$도 작습니다. $q$가 순증가이고 $0$ 가까이에서 $0$에 가까운 값을 갖기 때문입니다. 곧 바퀴가 조금만 구른, 거의 수직인 부분만 씁니다.
:::
