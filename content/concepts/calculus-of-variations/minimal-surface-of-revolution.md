---
title: 최소 회전면
title_en: Minimal Surface of Revolution
aliases: [회전면의 넓이의 최소, 플라토 문제의 회전면, 골트슈미트 해, 현수면과 두 원판, minimal surface of revolution, Goldschmidt solution]
kind: theorem
field: calculus-of-variations
msc: ["49K05", "49Q05", "53A10"]
level: undergrad
summary: 반지름이 같은 두 원을 잇는 함수의 그래프를 회전한 곡면의 넓이를 견준다. 거리의 반과 반지름의 비가 약 0.5277 이하이면 얕은 현수선 하나만이 최소이고, 그보다 크면 넓이의 하한은 두 원판의 넓이의 합이며 이르지 못한다. 비가 약 0.6627 까지는 얕은 현수선이 강한 극소로 남고, 그 뒤로는 극값곡선도 없다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, upper-bound-and-supremum, continuous-function, intermediate-value-theorem, extreme-value-theorem, hyperbolic-cosine-and-sine, surface-of-revolution, area-of-a-parametrized-surface, piecewise-c1-function, variational-functional, weak-and-strong-minimum, euler-lagrange-equation, catenaries-through-two-points, catenary-calibration]
proof: full
sources:
  - ref: hollwieser-altarawneh-catenary
    loc: "III절 앞부분 (p.4), III.A절의 식 (1)–(13)과 그 아래 문단 (p.5), Appendix B의 식 (B3) (p.12)"
    checked: original
    note: "출처는 현수면의 넓이가 두 원판의 넓이와 같아지는 비 D/R ≈ 1.055 와 현수선이 사라지는 비 1.325 를 계산하고, 그 사이에서는 현수선이 국소적인 최소로만 남는다고 적는다. D 는 두 원 사이의 거리 전체이므로 두 수의 절반이 ρ_* 와 ρ₀ 이다. 출처는 현수선과 두 원판의 값만 견주고, 이 항목의 (1)–(3)은 다른 모든 함수와 견준다. 역사 절의 골트슈미트 해와 1831년도 III절 앞부분(p.4)에서 가져왔다."
  - ref: akamine-lopez-number-of-catenoids
    loc: "1 Introduction and motivation의 첫 문단 (p.1)"
    checked: original
    note: "두 임계비 1.056 과 1.325 를 증명 없이 요약한 자리이다."
  - ref: cerf-mariconda-lavrentiev-phenomenon
    loc: "§1의 식 (1)과 그 뒤 문단 (p.1), 최소 회전면을 다시 다룬 문단과 식 (5) (p.10)"
    checked: original
    note: "출처는 두 반지름이 다른 경우까지 포함해, 거리가 충분히 멀면 하한이 두 원판의 넓이의 합이고 최소가 없다고 증명 없이 적는다. p.10의 문단은 1계 방정식을 y²(1+y'²)=c² 이라 적는데, 바로 앞의 식에서 나오는 것은 y²=c²(1+y'²)이다."
  - ref: ferguson-history-of-calculus-of-variations
    loc: "오일러의 1744년 책을 다룬 문단 (p.12)"
    checked: original
    note: "역사 절의 오일러에 관한 말의 근거이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1[a, b]$는 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이고, $\mathfrak{J}_L$은 [[variational-functional|변분 문제와 범함수]], 전역 최소와 강한 극소와 "엄격한"은 [[weak-and-strong-minimum|약한 극소와 강한 극소]], 극값곡선은 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 것이다. 현수선, $L(x, y, p) = y\sqrt{1 + p^2}$, $s_0$, $\rho_0$은 [[catenaries-through-two-points|두 점을 지나는 현수선]]의 것이고, $s_*$와 $\rho_*$는 [[catenary-calibration|현수선 띠의 비교 함수]]의 것이다. 어림하면 $\rho_* \approx 0.5277$, $\rho_0 \approx 0.6627$이다. $R > 0$, $h > 0$이고
$$
\begin{aligned}
\mathscr{Y} = \{y \in {} &\mathsf{PC}^1[-h, h] : \\
&\text{모든 } x \text{에서 } y(x) > 0, \\
&y(-h) = y(h) = R\}, \\
I(y) = {} &\mathfrak{J}_L(y) \\
= {} &\int_{-h}^{h} y\sqrt{1 + (y')^2}
\end{aligned}
$$
로 둔다. $[-h, h]$를 $y$가 연속미분가능한 조각으로 나누면, 조각마다 그 그래프를 $x$축 둘레로 한 바퀴 돌린 [[surface-of-revolution|회전면]]의 [[area-of-a-parametrized-surface|넓이]]를 더한 것이 $2\pi I(y)$이다.

$h/R < \rho_0$이면 $s_1/\cosh s_1 = h/R$, $0 < s_1 < s_0$인 $s_1$이 하나 있다. 이때 $c = h/s_1$로 두고
$$
y_1(x) = c\cosh\frac{x}{c}
$$
로 정한 $y_1 \in \mathscr{Y}$를 **얕은 현수선**이라 하자. 다음이 성립한다.

1. (가까울 때) $h/R \le \rho_*$이면 $y_1$은 $\mathscr{Y}$에서 엄격한 전역 최소이고
   $$
   \begin{aligned}
   I(y_1) &= c^2(s_1 + \sinh s_1\cosh s_1) \\
   &\le R^2
   \end{aligned}
   $$
   이다. $I(y_1) = R^2$인 것은 정확히 $h/R = \rho_*$일 때이다.
2. (멀 때) $h/R \ge \rho_*$이면 모든 $y \in \mathscr{Y}$에서 $I(y) \ge R^2$이고, $\{I(y) : y \in \mathscr{Y}\}$의 하한은 $R^2$이다. $h/R > \rho_*$이면 모든 $y \in \mathscr{Y}$에서 $I(y) > R^2$이므로 전역 최소가 없다.
3. (극소로 남는 구간) $h/R < \rho_0$이면 $y_1$은 $\mathscr{Y}$에서 엄격한 강한 극소이다. 더 자세히, 모든 $x \in [-h, h]$에서 $|x| < \rho_0\,y(x)$인 모든 $y \in \mathscr{Y}$에서 $I(y) \ge I(y_1)$이고, 등호는 $y = y_1$일 때만 성립한다.
4. (극값곡선) $\mathscr{Y}$에 드는 극값곡선은 $h/R < \rho_0$이면 둘이고 그 하나가 $y_1$이다. $h/R = \rho_0$이면 하나이고, $h/R > \rho_0$이면 없다. 특히 $\rho_* < h/R \le \rho_0$이면 극값곡선은 있지만 전역 최소는 없다.

$2\pi R^2$은 반지름이 $R$인 두 원판의 넓이의 합이다. 두 원판은 $\mathscr{Y}$의 함수를 돌린 곡면이 아니다.
:::

:::english
Let $\mathscr{Y}$ be the set of positive $y\in\mathsf{PC}^1[-h,h]$ with $y(\pm h)=R$ and $I(y)=\int_{-h}^hy\sqrt{1+y'^2}$, so that $2\pi I(y)$ is the area of the surface of revolution. If $h/R<\rho_0\approx0.6627$, let $y_1(x)=c\cosh(x/c)$ be the shallow catenary in $\mathscr{Y}$. If $h/R\le\rho_*\approx0.5277$, then $y_1$ is the strict global minimum and $I(y_1)\le R^2$, with equality iff $h/R=\rho_*$. If $h/R\ge\rho_*$, then the infimum of $I$ is $R^2$, and it is not attained when $h/R>\rho_*$. For every $h/R<\rho_0$ the function $y_1$ is a strict strong local minimum. The number of extremals in $\mathscr{Y}$ is $2$, $1$, $0$ according as $h/R<\rho_0$, $h/R=\rho_0$, $h/R>\rho_0$. The value $2\pi R^2$ is the total area of two disks of radius $R$, which do not come from a function in $\mathscr{Y}$.
:::

## 직관

같은 축에 놓인 두 고리 사이에 비누막을 치면 허리가 잘록한 곡면이 됩니다. 고리를 천천히 떼어 놓으면 허리가 점점 가늘어지다가 어느 순간 막이 끊어져 고리마다 평평한 원판이 하나씩 남습니다. 이 정리는 함수의 그래프를 돌린 곡면끼리 넓이를 견주어 이 현상을 설명합니다.

견줄 상대는 "가는 관으로 이은 두 원판"입니다. 고리에서 곧장 축 가까이로 내려가 아주 가는 관으로 건너가면 넓이는 두 원판의 넓이 $2\pi R^2$에 얼마든지 가까워집니다. 고리가 가까우면 현수면이 이것보다 작고, 멀어지면 이것보다 커지다가 아예 없어집니다. 두 값이 같아지는 거리가 $h/R = \rho_*$입니다.

그 거리를 지나도 현수면이 곧바로 사라지지는 않습니다. $\rho_* < h/R < \rho_0$에서는 더 작은 넓이가 멀리 떨어진 곳에 있지만, 현수선에 가까운 다른 함수를 돌린 곡면은 모두 현수면보다 넓습니다. 골짜기 바닥에 있는데 옆에 더 깊은 골짜기가 있는 것과 같습니다. $h/R$이 $\rho_0$을 넘으면 그 골짜기마저 없어집니다.

:::figure{name="minimal-surface-of-revolution" alt="위에는 두 원을 잇는 허리가 잘록한 현수면이 있다. 아래에는 h/R에 따른 I/R²의 그래프가 있고, 얕은 현수선의 값이 ρ_*에서 두 원판의 값 1을 넘어서며, ρ_0에서 깊은 현수선의 값과 만나 끝난다."}
$R = 1$로 두고 두 원 사이의 거리 $2h$를 바꿉니다. $h/R$이 $\rho_*$를 넘으면 얕은 현수면(파랑)이 두 원판보다 넓어지고, $\rho_0$을 넘으면 현수면이 없어집니다. 주황 점선은 깊은 현수선이고, 위 그림에는 세로 단면에서의 모양만 그렸습니다. 값은 어림으로 계산한 것입니다.
:::

## 증명

:::idea
$x \ge 0$인 반쪽만 본다. 그래프가 반직선 $x = \rho_*\,y$의 왼쪽에 있는 동안은 현수선 띠의 비교 함수 $S$로, 그 오른쪽에 있는 동안은 $y^2/2$로 아래에서 어림한다. 반직선 위에서 두 함수의 값이 같으므로 어림이 이어진다.
:::

:::hint
모든 점에서 $y\sqrt{1 + (y')^2} > y|y'|$이다. 이것을 적분하면 $y^2/2$의 변화보다 크다.
:::

:::hint
$x/y(x)$는 $x = 0$에서 $0$이고 $x = h$에서 $h/R$이다. 이 값이 처음으로 $\rho_*$가 되는 점에서 구간을 나누어 보라.
:::

:::proof
$W$와 $S$는 현수선 띠의 비교 함수의 것이고, "띠 (n)"은 그 항목의 번호, "현수선 (n)"은 두 점을 지나는 현수선의 번호, "조각 (n)"은 조각마다 연속미분가능한 함수의 번호이다.

**넓이.** $y$가 $[a, b]$에서 연속미분가능하고 양수이면, 끝점 밖에서 접선으로 이어 $[a, b]$를 포함하는 어떤 열린구간에서 연속미분가능하고 양수가 되게 할 수 있다. $\alpha(t) = (y(t), t)$는 정칙 곡선이고 $\lVert \alpha'(t) \rVert = \sqrt{1 + y'(t)^2}$이므로, [[area-of-a-parametrized-surface|매개 곡면의 넓이]]의 (6)에서 $c = 0$, $d = 2\pi$로 두면 넓이는 $2\pi\int_a^b y\sqrt{1 + (y')^2}$이다. 조각마다 더하면 $2\pi I(y)$이다.

**반쪽의 어림.** $y \in \mathsf{PC}^1[0, h]$이고 모든 $x$에서 $y(x) > 0$이며 $y(h) = R$이라 하자. $y(0)$은 정하지 않는다. $I_+(y) = \int_0^h y\sqrt{1 + (y')^2}$으로 쓰고 다음을 보이자.

- (가) $h/R \le \rho_*$이면 $I_+(y) \ge S(h, R)$이다. 등호는 $c > 0$이 있어 $y(x) = c\cosh(x/c)$, $h < cs_0$일 때만 성립한다.
- (나) $h/R \ge \rho_*$이면 $I_+(y) \ge R^2/2$이고, $h/R > \rho_*$이면 $I_+(y) > R^2/2$이다.

두 가지를 쓴다. 첫째, $0 \le x_1 < x_2 \le h$이면 꺾인 점이 아닌 모든 점에서 $y\sqrt{1 + (y')^2} > y|y'| \ge yy'$이고 $yy'$은 $y^2/2$의 도함수이므로, 조각 (3), (4), (6)에 의해
$$
\begin{aligned}
&\int_{x_1}^{x_2} y\sqrt{1 + (y')^2} \\
&\quad > \frac{y(x_2)^2 - y(x_1)^2}{2}
\end{aligned}
$$
이다. 둘째, $[x_1, x_2]$에서 그래프가 $W$ 안에 있으면 띠 (3)에 의해 같은 적분은 $S(x_2, y(x_2)) - S(x_1, y(x_1))$ 이상이다. $v(x) = x/y(x)$로 두면 $v$는 연속이고 $v(0) = 0$, $v(h) = h/R$이며, $x \in [0, h]$에서 $(x, y(x)) \in W$인 것은 정확히 $v(x) < \rho_0$일 때이다. $v(x) = \rho_*$인 점에서는 띠 (4)의 (ii)에 의해 $S(x, y(x)) = y(x)^2/2$이다. 또 $S(0, y(0)) = 0$이다.

(나). [[intermediate-value-theorem|사잇값 정리]]에 의해 $v(x) = \rho_*$인 $x \in [0, h]$가 있다. 그런 $x$의 집합은 유계이고 닫혀 있으므로 가장 작은 원소 $\beta$가 있고, $\beta > 0$이며 $[0, \beta]$에서 $v \le \rho_* < \rho_0$이다. 따라서 $[0, \beta]$에서의 적분은 $S(\beta, y(\beta)) - 0 = y(\beta)^2/2$ 이상이다. $\beta = h$이면 이것이 $R^2/2$이고 $h/R = \rho_*$이다. $\beta < h$이면 $[\beta, h]$에서의 적분이 $(R^2 - y(\beta)^2)/2$보다 크므로 $I_+(y) > R^2/2$이다. $h/R > \rho_*$이면 $v(h) \ne \rho_*$이므로 $\beta < h$이다.

(가). 모든 $x \in [0, h]$에서 $v(x) < \rho_0$이면 띠 (3)을 $[0, h]$에 쓰면 되고, 등호의 조건도 거기서 나온다. $v(x) \ge \rho_0$인 $x$가 있다고 하자. $v(h) = h/R \le \rho_* < \rho_0$이므로 그 $x$는 $0$과 $h$ 사이에 있고, 그 왼쪽에도 오른쪽에도 $v = \rho_*$인 점이 있다. $v = \rho_*$인 가장 작은 점을 $\beta$, 가장 큰 점을 $\beta'$이라 하면 $0 < \beta < \beta' \le h$이다. 사잇값 정리에 의해 $[0, \beta]$에서 $v \le \rho_*$이다. $[\beta', h]$에서도 $v \le \rho_*$이다. $v(h) \le \rho_*$이므로, $\beta'$의 오른쪽에 $v > \rho_*$인 점이 있으면 그 점과 $h$ 사이에 $v = \rho_*$인 점이 있어 $\beta'$이 가장 크다는 것에 어긋나기 때문이다. 그러므로 $[0, \beta]$와 $[\beta', h]$에는 둘째 어림을, $[\beta, \beta']$에는 첫째 어림을 쓸 수 있다($\beta' = h$이면 가운데 것은 비어 있다). 세 어림을 더하면 $S(\beta, y(\beta)) = y(\beta)^2/2$와 $S(\beta', y(\beta')) = y(\beta')^2/2$가 지워져 $I_+(y) > S(h, R)$이다.

**대칭.** $y \in \mathscr{Y}$이면 $y$를 $[0, h]$로 제한한 것과, $x$에서의 값이 $y(-x)$인 함수를 $[0, h]$로 제한한 것은 모두 위의 가정을 만족하고, $I(y)$는 두 함수의 $I_+$의 합이다.

**(1).** 현수선 (5)의 (i)과 사잇값 정리에 의해 $s_1$은 정확히 하나 있고, $y_1(\pm h) = c\cosh s_1 = h\cosh s_1/s_1 = R$이다. $|x| \le h = cs_1 < cs_0$이므로 띠 (1)과 (3)에 의해 $[-h, h]$에서 $y_1$의 그래프는 $W$ 안에 있고
$$
\begin{aligned}
I(y_1) &= S(h, R) - S(-h, R) \\
&= 2S(h, R) \\
&= c^2(s_1 + \sinh s_1\cosh s_1)
\end{aligned}
$$
이다. $h/R \le \rho_*$이면 대칭과 (가)에 의해 모든 $y \in \mathscr{Y}$에서 $I(y) \ge 2S(h, R) = I(y_1)$이다. 등호가 성립하면 양쪽 반에서 등호가 성립하므로 $c_1$, $c_2 > 0$이 있어 $x \ge 0$에서 $y(x) = c_1\cosh(x/c_1)$, $x \le 0$에서 $y(x) = c_2\cosh(x/c_2)$이다. $h < c_1s_0$이고 $(h, R)$에서 띠 (1)의 $c$는 하나뿐이므로 $c_1 = c$이고, 같은 까닭으로 $c_2 = c$이다. 따라서 $y = y_1$이다. $h/R < \rho_*$이면 띠 (4)의 (i)에 의해 $2S(h, R) < R^2$이고, $h/R = \rho_*$이면 (ii)에 의해 $2S(h, R) = R^2$이다.

**(2).** 부등식은 대칭과 (나)에서 나온다. 하한이 $R^2$인 것을 보이자. $0 < \varepsilon < h$, $\varepsilon < R$인 $\varepsilon$에 대하여 $|x| \le h - \varepsilon$에서 $y_\varepsilon(x) = \varepsilon$이고, $h - \varepsilon \le |x| \le h$에서 $\varepsilon$에서 $R$까지 $|x|$의 일차함수로 올라가는 $y_\varepsilon \in \mathscr{Y}$를 생각한다. 올라가는 부분의 기울기의 절댓값은 $(R - \varepsilon)/\varepsilon$이고 그 위에서 $y_\varepsilon$의 적분은 $\varepsilon(R + \varepsilon)/2$이므로
$$
\begin{aligned}
I(y_\varepsilon) &= 2\varepsilon(h - \varepsilon) \\
&\quad + (R + \varepsilon)\sqrt{\varepsilon^2 + (R - \varepsilon)^2} \\
&\le 2\varepsilon h + (R + \varepsilon)R \\
&= R^2 + \varepsilon(R + 2h)
\end{aligned}
$$
이다. $\varepsilon$과 $R - \varepsilon$이 양수이므로 제곱근은 두 수의 합 $R$ 이하라는 것을 썼다. $\varepsilon$은 얼마든지 작게 잡을 수 있으므로 하한은 $R^2$이다. $h/R > \rho_*$이면 (나)에 의해 $I(y) > R^2$이므로 하한에 이르는 함수가 없다.

**(3).** 모든 $x$에서 $|x| < \rho_0\,y(x)$이면 $y$의 그래프는 $W$ 안에 있으므로 띠 (3)에 의해 $I(y) \ge 2S(h, R) = I(y_1)$이고, 등호이면 $y(x) = c'\cosh(x/c')$, $h < c's_0$인 $c' > 0$이 있다. $(h, R)$에서 띠 (1)의 $c$는 하나뿐이므로 $c' = c$이고 $y = y_1$이다. $[-h, h]$에서 연속함수 $y_1(x) - |x|/\rho_0$은 양수이므로 [[extreme-value-theorem|최대·최소 정리]]의 (2)에 의해 양수인 최솟값 $\delta$를 갖는다. 모든 $x$에서 $|y(x) - y_1(x)| < \delta$인 $y \in \mathscr{Y}$는 $y(x) > |x|/\rho_0$을 만족한다. 그러므로 $y_1$은 엄격한 강한 극소이다.

**(4).** 개수는 현수선 (5)의 (ii)이고, 그 식에서 $0 < s < s_0$인 쪽이 $y_1$이다. 마지막 문장은 (2)이다.
:::

## 예시와 반례

:::example[반지름이 1인 두 고리]
$R = 1$이라 합시다. $h = 1/2$이면 $h/R = 0.5 < \rho_*$이고, 얕은 현수선에서 $I(y_1) \approx 0.9536$입니다. 넓이는 약 $5.99$로 두 원판의 넓이 $2\pi \approx 6.28$보다 작습니다. $h = 0.6$이면 $\rho_* < h/R < \rho_0$이고 $I(y_1) \approx 1.114$로 $1$보다 큽니다. 현수선은 여전히 가까운 함수들 사이에서 최소이지만, $\varepsilon = 0.01$로 만든 꺾은선의 값 $I(y_\varepsilon) \le 1 + 0.01 \cdot 2.2 = 1.022$가 더 작습니다.
:::

:::example[깊은 현수선은 최소가 아니다]
$R = 1$, $h = 1/2$일 때 다른 극값곡선은 $s \approx 2.127$인 깊은 현수선이고, 같은 식으로 계산한 값은 약 $1.090$입니다. 얕은 현수선의 값 $0.954$보다도, 두 원판에 해당하는 값 $1$보다도 큽니다. 극값곡선이라는 것만으로는 최소라고 말할 수 없습니다.
:::

:::counterexample[거리가 멀면 최소가 없다]
$R = 1$, $h = 1$이면 $h/R > \rho_0$입니다. $I(y)$는 늘 $1$보다 크고, $I(y_\varepsilon) \le 1 + 3\varepsilon$이므로 $1$에 얼마든지 가까워집니다. $\varepsilon$을 $0$으로 보내면 $y_\varepsilon$은 끝점에서만 $1$이고 안에서는 $0$인 함수로 다가가는데, 이것은 연속함수가 아니어서 $\mathscr{Y}$에 들지 않습니다.
:::

## 역사와 맥락

한 역사 개관은 최소곡면을 오일러의 1744년 책에서 비롯한 주제로 꼽고, 현수선을 돌린 곡면이 자명하지 않은 최소곡면으로 처음 발견된 것이며 오일러가 찾았다고 적습니다. 두 원판을 축 위의 선분으로 이은 해는 골트슈미트 해라 불리며, 한 논문은 1831년에 발견되었다고 적습니다.

## 확인 질문

:::check[임계 거리에서]
$h/R = \rho_*$이면 하한 $R^2$에 이르는 함수가 있습니까? 그것은 몇 개입니까?

---

있습니다. (1)에 의해 $y_1$이 엄격한 전역 최소이고 $I(y_1) = R^2$이므로 정확히 하나입니다. (2)의 "이르지 못한다"는 $h/R > \rho_*$일 때의 말입니다.
:::

:::check[이 정리가 말하지 않는 것]
(1)에서 "두 원을 경계로 갖는 모든 곡면 가운데 현수면의 넓이가 가장 작다"고 결론지을 수 있습니까?

---

없습니다. 견준 것은 양수 값을 갖는 함수의 그래프를 돌린 곡면뿐입니다. 회전면이 아닌 곡면이나, 그래프가 아닌 곡선을 돌린 곡면은 $\mathscr{Y}$에 들지 않으므로 이 정리는 그것에 대해 아무 말도 하지 않습니다.
:::
