---
title: 리커 사상
title_en: The Ricker Map
aliases: [리커 모형, 리커 방정식, Ricker model, Ricker equation]
kind: theorem
field: mathematical-biology
msc: ["92D25", "39A30", "37E05"]
level: undergrad
summary: 사상 x exp(r(1 − x)) 의 반복을 매개변수 r 에 따라 살핀다. 0 < r ≤ 2 이면 양수인 모든 점이 고정점 1 로 수렴한다. r > 2 이면 1 은 밀어내는 고정점이 되고, 주기 2 인 궤도가 정확히 하나 생기며 그 두 점의 합은 2 이다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, natural-logarithm, laws-of-exponential-function, laws-of-logarithm, square-root-exists, differentiable-implies-continuous, limit-of-sequence, derivative-and-monotonicity, iterates-of-a-map, periodic-point-of-a-map, attracting-and-repelling-fixed-points, exponential-function, derivative-rules, chain-rule, mean-value-theorem, maps-that-approach-a-fixed-point, intermediate-value-theorem, attracting-periodic-orbits]
sources:
  - ref: luis-rodrigues-discrete-population
    loc: "4.1절 Ricker model, (4.1) (pp.10–11)"
    checked: original
    note: "출처는 0 < r ≤ 2 일 때 h(x) = 2 − x 가 이 사상을 포락한다는 것으로 고정점 1 이 양수인 모든 점을 끌어들인다고 적는다. (2)의 첫 부등식이 그 포락이고, 여기서는 함수 ln(2 − x) − ln x − 2(1 − x) 의 부호로 증명한 뒤 고정점에 다가가는 사상의 (2)를 쓴다. (3)과 (4)는 r > 2 인 경우를 직접 계산한 것이다. 출처는 재척도하지 않은 꼴 x exp(r − x) 도 언급한다(p.11)."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 한 점 구간의 경우와 반복의 식의 꼴을 고치고 리커 사상의 수렴 진술을 강하게 했다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
proof: full
---

:::statement
반복 $f^n$, 고정점은 [[iterates-of-a-map|함수의 반복과 궤도]]의 것이고, 주기 $2$인 점과 주기 궤도는 [[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 것이며, 끌어당기는 고정점과 밀어내는 고정점은 [[attracting-and-repelling-fixed-points|끌어당기는 고정점과 밀어내는 고정점]]의 것이다. $\exp$는 [[exponential-function|지수함수]]의 것이다. $r$는 양의 실수이고 $I$는 $0$ 이상인 실수 전체의 집합이라 하자. $x \in I$에서
$$
f(x) = x\exp\bigl(r(1 - x)\bigr)
$$
로 정한 함수 $f : I \to I$를 **리커 사상**(Ricker map)이라 한다.

1. (고정점) $f$의 고정점은 $0$과 $1$이다. $f$는 미분가능하고 $f'(x) = (1 - rx)\exp\bigl(r(1 - x)\bigr)$이며, $f'(0) = \exp(r)$, $f'(1) = 1 - r$이다. $0$은 밀어내는 고정점이다. $r < 2$이면 $1$은 끌어당기는 고정점이고, $2 < r$이면 $1$은 밀어내는 고정점이다.
2. ($r \le 2$) $r \le 2$이고 $0 < x$라 하자. $x \ne 1$이면 $|f(x) - 1| < |x - 1|$이다. $f^n(x)$는 $1$로 수렴한다. 주기 $2$인 점은 없다.
3. ($r > 2$일 때의 주기 $2$인 궤도) $2 < r$이면 $f$의 주기 $2$인 주기 궤도는 정확히 하나이다. 그것은 $\exp(-r) < q < 1$인 어떤 실수 $q$에 대하여 $\{q, 2 - q\}$이다.
4. ($r > 2$일 때의 수렴) $2 < r$이고 $x \in I$라 하자. $f^n(x)$가 $1$로 수렴하는 것은 정확히 $f^N(x) = 1$인 $0$ 이상의 정수 $N$이 있을 때이다.
:::

:::english
The iterates $f^n$ and fixed points are as in the entry on iterates and orbits of a map, points of period $2$ and periodic orbits are as in the entry on periodic points and least periods, and attracting and repelling fixed points are as in the entry of that name. The function $\exp$ is the exponential function. Let $r$ be a positive real number and let $I$ be the set of all real numbers that are at least $0$. The function $f : I \to I$ defined for $x \in I$ by
$$
f(x) = x\exp\bigl(r(1 - x)\bigr)
$$
is called the **Ricker map**.

1. (Fixed points) The fixed points of $f$ are $0$ and $1$. The function $f$ is differentiable with $f'(x) = (1 - rx)\exp\bigl(r(1 - x)\bigr)$, and $f'(0) = \exp(r)$, $f'(1) = 1 - r$. The point $0$ is a repelling fixed point. If $r < 2$, then $1$ is an attracting fixed point, and if $2 < r$, then $1$ is a repelling fixed point.
2. ($r \le 2$) Let $r \le 2$ and $0 < x$. If $x \ne 1$, then $|f(x) - 1| < |x - 1|$. The iterates $f^n(x)$ converge to $1$. There is no point of period $2$.
3. (The orbit of period $2$ for $r > 2$) If $2 < r$, then $f$ has exactly one periodic orbit of period $2$. It is $\{q, 2 - q\}$ for some real number $q$ with $\exp(-r) < q < 1$.
4. (Convergence for $r > 2$) Let $2 < r$ and $x \in I$. Then $f^n(x)$ converges to $1$ exactly when there is an integer $N \ge 0$ with $f^N(x) = 1$.
:::

## 직관

[[beverton-holt-map|베버턴–홀트 사상]]에서는 수가 많아져도 다음 해의 수가 줄지는 않았습니다. 리커 사상은 지나치게 많으면 다음 해의 수가 오히려 크게 줄어드는 식입니다. $x$에 곱하는 몫 $\exp(r(1 - x))$가 $x < 1$이면 $1$보다 크고 $x > 1$이면 $1$보다 작으며, $x$가 커지면 $0$에 가까워집니다. 그래프는 $x = \frac1r$까지 올라갔다가 내려가는 산이고 오른쪽 꼬리가 길게 $0$으로 다가갑니다. $r$는 그 반응이 얼마나 센지를 정합니다.

$r$가 작으면 $1$로 부드럽게 다가갑니다. $r$가 $1$보다 크면 $1$이 산의 내리막에 놓여, $1$보다 조금 적은 점이 다음에는 $1$을 넘어섭니다. 이 넘어섬이 너무 크지 않으면 오르내리면서도 $1$로 모이고, 너무 크면 모이지 못합니다.

경계는 직선 $y = 2 - x$로 잴 수 있습니다. $2 - x$는 $1$을 가운데 두고 $x$를 맞은편으로 옮긴 점입니다. $f(x)$가 $x$와 $2 - x$ 사이에 있으면 $1$까지의 거리가 줄어듭니다. $r \le 2$이면 $x = 1$을 뺀 어디서나 그렇습니다. $r > 2$이면 $1$ 가까이에서 $f(x)$가 맞은편 점 $2 - x$를 넘어서고, 그래프가 직선 $y = 2 - x$와 새로 만나는 점이 생깁니다. 거기서는 $x$가 정확히 맞은편 $2 - x$로 갔다가 되돌아옵니다. 이것이 주기 $2$인 궤도입니다.

[[logistic-map-period-two|로지스틱 사상의 주기 2인 점]]에서도 매개변수가 경계를 넘을 때 같은 일이 일어났습니다. 그쪽은 이차방정식으로 두 점을 구했고, 여기서는 두 점을 식으로 쓰지 않고 정확히 하나의 궤도가 있다는 것만 보입니다.

## 증명

:::idea
$f(x)$를 $2 - x$와 견주는 것은 로그를 취하면 $G_r(x) = \ln(2 - x) - \ln x - r(1 - x)$의 부호를 보는 것이다. (2)에서는 $r = 2$일 때의 부호로 충분하고, (3)에서는 $G_r$의 근을 센다.
:::

:::hint
$f(f(x)) = x$이고 $x > 0$이면 두 지수를 더한 값이 $0$이다. 거기서 $x + f(x) = 2$를 얻는다.
:::

:::hint
$G_r'(x) = r - \dfrac{2}{x(2 - x)}$이고 $x(2 - x) = 1 - (1 - x)^2$이다.
:::

:::proof
$r > 0$일 때 $0 < x < 2$에서
$$
G_r(x) = \ln(2 - x) - \ln x - r(1 - x)
$$
로 둔다. 이때 $f(x) > 0$이고 $\ln f(x) = \ln x + r(1 - x)$이므로 $G_r(x) = \ln(2 - x) - \ln f(x)$이다. $\ln$은 순증가이므로 다음이 성립하고, 이것을 ($\ast$)라 한다: $f(x) < 2 - x$인 것은 정확히 $0 < G_r(x)$일 때이고, $f(x) = 2 - x$인 것은 정확히 $G_r(x) = 0$일 때이다. 또 $G_r(1) = 0$, $G_r(2 - x) = -G_r(x)$이고
$$
\begin{aligned}
G_r'(x) &= -\frac{1}{2 - x} - \frac1x + r \\
&= r - \frac{2}{x(2 - x)}
\end{aligned}
$$
이다. $x(2 - x) = 1 - (1 - x)^2$이다.

**(1)** $x > 0$이면 $f(x) = x$인 것은 $\exp(r(1 - x)) = 1$인 것, 곧 $x = 1$인 것과 같다. $f(0) = 0$이다. [[derivative-rules|미분법의 규칙]]과 [[chain-rule|연쇄 법칙]]에 의해 $f'(x) = (1 - rx)\exp(r(1 - x))$이다. $0 < r$이므로 $f'(0) = \exp(r) > 1$이고, $|f'(1)| = |1 - r|$는 $0 < r < 2$이면 $1$보다 작고 $2 < r$이면 $1$보다 크다. 끌어당기는 고정점과 밀어내는 고정점의 (1), (2)를 쓴다.

**(2)** $r \le 2$라 하자. $0 < x < 2$이고 $x \ne 1$이면 $0 < x(2 - x) < 1$이므로 $G_2'(x) < 0$이다. [[mean-value-theorem|평균값 정리]]에 의해 $0 < x < 1$이면 $G_2(x) > G_2(1) = 0$이고, $1 < x < 2$이면 $G_2(x) < 0$이다.

- $0 < x < 1$이면 $1 - x > 0$이므로 $x < f(x) \le x\exp(2(1 - x))$이다. $G_2(x) > 0$이므로 ($\ast$)를 $r = 2$에 쓰면 마지막 수는 $2 - x$보다 작다. 따라서 $x < f(x) < 2 - x$이다.
- $1 < x < 2$이면 $1 - x < 0$이므로 $x\exp(2(1 - x)) \le f(x) < x$이다. $G_2(x) < 0$이므로 첫 수는 $2 - x$보다 크다. 따라서 $2 - x < f(x) < x$이다.
- $2 \le x$이면 $2 - x \le 0 < f(x) < x$이다.

세 경우 모두 $|f(x) - 1| < |x - 1|$이다. $0 < x$이면 $0 < f(x)$이므로 $f$를 양의 실수 전체의 구간으로 제한할 수 있고, [[maps-that-approach-a-fixed-point|고정점에 다가가는 사상]]의 (2)를 $p = 1$로 쓰면 $f^n(x)$는 $1$로 수렴한다. 그 (3)에 의해 양수인 주기점은 $1$뿐이고, $0$은 고정점이므로 주기 $2$인 점은 없다.

**(3)** $2 < r$라 하자.

**(가) 주기 $2$인 점은 $G_r$의 근이다.** $x$가 주기 $2$인 점이라 하자. $0$과 $1$은 고정점이므로 $x > 0$이고 $x \ne 1$이며, $f(x) \ne x$이다. $f(f(x)) = x\exp\bigl(r(1 - x) + r(1 - f(x))\bigr) = x$이므로 $r\bigl(2 - x - f(x)\bigr) = 0$, 곧 $f(x) = 2 - x$이다. $f(x) > 0$이므로 $0 < x < 2$이고, ($\ast$)에 의해 $G_r(x) = 0$이다. 거꾸로 $0 < x < 2$, $x \ne 1$이고 $G_r(x) = 0$이면 $f(x) = 2 - x \ne x$이고, $G_r(2 - x) = -G_r(x) = 0$이므로 $f(2 - x) = x$이다. 따라서 $x$는 주기 $2$인 점이고 그 궤도는 $\{x, 2 - x\}$이다. $x$와 $2 - x$ 가운데 정확히 하나가 $1$보다 작으므로, 주기 $2$인 주기 궤도의 개수는 $0 < x < 1$인 $G_r$의 근의 개수와 같다.

**(나) $0 < x < 1$인 근은 정확히 하나이다.** $a = 1 - \sqrt{1 - \frac2r}$이라 하면 $0 < a < 1$이고 $a(2 - a) = \frac2r$이다. $x(2 - x) = 1 - (1 - x)^2$은 $0 < x \le 1$에서 순증가하므로, $0 < x < a$이면 $G_r'(x) < 0$이고 $a < x \le 1$이면 $0 < G_r'(x)$이다. $a \le x < 1$이면 평균값 정리에 의해 $G_r(x) < G_r(1) = 0$이므로 여기에는 근이 없다. 또 $b = \exp(-r)$라 하면 $0 < b < 1$이고
$$
\begin{aligned}
G_r(b) &= \ln(2 - b) + r - r(1 - b) \\
&= \ln(2 - b) + rb > 0
\end{aligned}
$$
이므로 $b < a$이다. $G_r$는 연속이고 $G_r(a) < 0 < G_r(b)$이므로 [[intermediate-value-theorem|사잇값 정리]]의 (1)에 의해 $b < q < a$이고 $G_r(q) = 0$인 $q$가 있다. 평균값 정리에 의해 $G_r$는 $0 < x < a$에서 순감소하므로 여기의 근은 $q$뿐이다.

(가)와 (나)에 의해 주기 $2$인 주기 궤도는 $\{q, 2 - q\}$ 하나이고 $\exp(-r) < q < 1$이다.

**(4)** $f^N(x) = 1$이면 $n \ge N$에서 $f^n(x) = 1$이므로 $1$로 수렴한다. 거꾸로 $f^n(x)$가 $1$로 수렴한다고 하자. (1)에 의해 $1$은 밀어내는 고정점이므로 양수 $\delta$가 있어, $0 < |y - 1| < \delta$인 모든 $y \in I$에 대하여 $|f^n(y) - 1| \ge \delta$인 자연수 $n$이 있다. 수렴하므로 $n \ge N$인 모든 $n$에서 $|f^n(x) - 1| < \delta$인 $N$이 있다. $y = f^N(x)$라 하면 모든 자연수 $n$에서 $|f^n(y) - 1| < \delta$이므로 $0 < |y - 1|$일 수 없다. 따라서 $f^N(x) = 1$이다.
:::

## 예시와 반례

:::example[두 점을 정확히 쓸 수 있는 경우]
$r = 2\ln 3$이면 $3 > e$에서 $\ln 3 > 1$이므로 $r > 2$입니다. $f\left(\frac12\right) = \frac12\exp(\ln 3) = \frac32$이고 $f\left(\frac32\right) = \frac32\exp(-\ln 3) = \frac12$입니다. 따라서 (3)의 궤도는 $\left\{\frac12, \frac32\right\}$입니다. 곱셈인자는
$$
\begin{aligned}
&f'\bigl(\tfrac12\bigr)f'\bigl(\tfrac32\bigr) \\
&\quad = (1 - \ln 3) \cdot 3 \cdot (1 - 3\ln 3) \cdot \tfrac13 \\
&\quad = (1 - \ln 3)(1 - 3\ln 3)
\end{aligned}
$$
이고 약 $0.226$입니다. 절댓값이 $1$보다 작으므로 [[attracting-periodic-orbits|끌어당기는 주기 궤도와 곱셈인자]]의 (3)에 의해 이 궤도는 가까운 점을 끌어당깁니다.
:::

:::example[r = 2 일 때의 몇 걸음]
$r = 2$이면 $f'(1) = -1$이어서 미분계수의 판정은 답을 주지 않습니다. 그래도 (2)에 의해 모든 양수가 $1$로 갑니다. $\frac12$에서 출발하면 $\frac12\exp(1)$은 약 $1.359$이고, 그다음은 약 $0.663$, $1.301$, $0.713$입니다. $1$의 양쪽을 오가며 거리가 $0.5$, $0.359$, $0.337$, $0.301$, $0.287$로 천천히 줄어듭니다.
:::

:::counterexample[주기 2 인 궤도가 언제나 끌어당기지는 않는다]
$r = 3$이면 $q$는 약 $0.1414$이고 $2 - q$는 약 $1.8586$입니다. 곱셈인자 $f'(q)f'(2 - q)$에서 두 지수의 곱은 $\exp(r(1 - q))\exp(r(q - 1)) = 1$이므로, 곱셈인자는 $(1 - rq)(1 - r(2 - q))$이고 약 $-2.63$입니다. 절댓값이 $1$보다 크므로 [[attracting-periodic-orbits|끌어당기는 주기 궤도와 곱셈인자]]의 (4)에 의해 이 궤도는 밀어냅니다. $r > 2$인 것만으로 점들이 $1$ 대신 주기 $2$인 궤도로 모인다고 말할 수는 없습니다.
:::

## 확인 질문

:::check[r = 1 이면 점들이 1 의 양쪽을 오갈까요?]
오가지 않습니다. $f'(x) = (1 - x)\exp(1 - x)$이므로 $f$는 $x = 1$에서 최댓값 $f(1) = 1$을 갖습니다. 따라서 $0 < x$이면 $0 < f(x) \le 1$이고, 한 걸음 뒤부터는 모두 $1$ 이하입니다. $0 < x < 1$에서 $f(x) > x$이므로 그 뒤로는 커지기만 하면서 $1$로 다가갑니다.
:::

:::check[r > 2 일 때에도 1 로 수렴하는 양수가 1 말고 있을까요?]
있습니다. (4)에 의해 몇 걸음 만에 정확히 $1$에 닿는 점이면 됩니다. $f\left(\frac1r\right) = \frac1r\exp(r - 1)$은 $1$보다 크고 $f(0) = 0$이므로, [[intermediate-value-theorem|사잇값 정리]]에 의해 $0$과 $\frac1r$ 사이에 $f(x) = 1$인 $x$가 있습니다. $\frac1r < 1$이므로 이 $x$는 $1$이 아닙니다. $\exp(r - 1) > r$인 것은 $r \ne 1$인 모든 $r$에서 성립하는 부등식 $1 + (r - 1) < \exp(r - 1)$입니다.
:::
