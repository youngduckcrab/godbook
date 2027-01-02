---
title: N-파와 긴 시간의 행동
title_en: N-Waves and Long-Time Behaviour
aliases: [N-파, N파, 긴 시간의 점근, 버거스 방정식의 점근 행동, N-wave, long-time asymptotics of the Burgers equation]
kind: theorem
field: partial-differential-equations
msc: ["35L65", "35B40", "35L67"]
level: grad
summary: 유계인 구간 밖에서 영인 초깃값에서 출발한 버거스 방정식의 엔트로피 해는 시간이 지나면 기울기가 시각의 역수인 직선 하나와 양 끝의 충격파로 된 모양에 가까워진다. 이 모양은 초깃값의 적분에서 나오는 두 수로 정해지고, 두 수는 시각에 따라 변하지 않는다. 적분으로 잰 차이는 시각의 제곱근에 반비례하여 줄어든다.
requires: [lax-oleinik-formula, hopf-lax-formula, decay-of-entropy-solutions, entropy-solution, integral-on-an-open-set, wave-interactions, extreme-value-theorem]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "shock_waves.tex, Asymptotic Behaviour, 첫째 정리 (1473–1484행)"
    checked: original
    note: "출처는 콤팩트한 받침의 초깃값에서 해의 상한에 시각의 제곱근을 곱한 것이 상수로 간다는 것을 증명 없이 적는다. 이 항목은 버거스 방정식에서 해의 모양과 적분으로 잰 차이의 크기를 적고, 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$F(s) = \tfrac12s^2$이고 $R > 0$이며, $f : \mathbb{R} \to \mathbb{R}$는 유계이고 상자마다 적분가능하며 $|x| > R$인 모든 $x$에서 $f(x) = 0$이라 하자. $u : E_\infty \to \mathbb{R}$와 최소점 $y^-(x, t)$, $y^+(x, t)$는 이 $F$와 $f$의 [[lax-oleinik-formula|랙스–올레이닉 공식]]의 것이다. 곧 $u$는 초깃값이 $f$인 [[entropy-solution|엔트로피 해]]이고 $t > 0$에서 $u(x, t) = (x - y^+(x, t))/t$이다. $\int_{\mathbb{R}}$은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이다.

$h_0(y) = \int_{-R}^y f$로 두고
$$
\begin{aligned}
p &= -2\min_{y \in \mathbb{R}} h_0(y), \\
q &= 2\max_{y \in \mathbb{R}} \int_y^{R} f
\end{aligned}
$$
라 하자. $h_0$은 연속이고 $y \le -R$에서 $0$, $y \ge R$에서 상수이므로 [[extreme-value-theorem|최대·최소 정리]]에 의해 최솟값과 최댓값이 있고, $p \ge 0$, $q \ge 0$이다. $r = \max\{p, q\}$로 둔다. $t > 0$에서
$$
N(x, t) = \begin{cases} \dfrac{x}{t} & (-\sqrt{pt} < x < \sqrt{qt}) \\ 0 & (\text{나머지}) \end{cases}
$$
로 정한 함수를 $p$, $q$의 **N-파**(N-wave)라 한다.

다음이 성립한다.

1. (직선 가까이) $t > 0$이고 $u(x, t) \ne 0$이면 $y^+(x, t) \in [-R, R]$이고
   $$
   \Bigl|u(x, t) - \frac{x}{t}\Bigr| \le \frac{R}{t}
   $$
   이다.
2. (양 끝의 자리) $t > 0$이라 하자.
   - (i) $x > \sqrt{qt} + R$이거나 $x < -\sqrt{pt} - R$이면 $u(x, t) = 0$이다.
   - (ii) $-\sqrt{pt} + R < x < \sqrt{qt} - R$이면 $y^-(x, t)$와 $y^+(x, t)$는 $[-R, R]$에 들고, 따라서 (1)의 부등식이 성립한다.
3. (**N-파로 간다**) 모든 $t > 0$에서
   $$
   \begin{aligned}
   &\int_{\mathbb{R}} |u(x, t) - N(x, t)|\,dx \\
   &\quad \le 10R\sqrt{\frac{r}{t}} + \frac{8R^2}{t}
   \end{aligned}
   $$
   이다.
4. (변하지 않는 두 수)
   - (i) $\int_{\mathbb{R}} f = \tfrac12(q - p)$이다.
   - (ii) 모든 $t \ge 0$에서
     $$
     \begin{aligned}
     p &= -2\min_{x \in \mathbb{R}} \int_{-\infty}^{x} u(z, t)\,dz, \\
     q &= 2\max_{x \in \mathbb{R}} \int_x^{\infty} u(z, t)\,dz
     \end{aligned}
     $$
     이다.
5. (비율을 높일 수 없다) $f$가 $[1, 2)$에서 $1$, 나머지에서 $0$이면 $p = 0$, $q = 2$이고, $t \ge 2$일 때
   $$
   \begin{aligned}
   &\int_{\mathbb{R}} |u(x, t) - N(x, t)|\,dx \\
   &\quad = \frac{2\sqrt{2t} - 1}{t}
   \end{aligned}
   $$
   이다.
:::

:::english
Let $F(s) = \tfrac12s^2$, $R > 0$, and let $f : \mathbb{R} \to \mathbb{R}$ be bounded and integrable on every box with $f(x) = 0$ for all $|x| > R$. Let $u : E_\infty \to \mathbb{R}$ and the minimizers $y^-(x, t)$, $y^+(x, t)$ be those of the Lax–Oleinik formula for this $F$ and $f$; thus $u$ is an entropy solution with initial value $f$ and $u(x, t) = (x - y^+(x, t))/t$ for $t > 0$. The integral $\int_{\mathbb{R}}$ is that of the item on integrals over an open set.

Put $h_0(y) = \int_{-R}^y f$, $p = -2\min_{y \in \mathbb{R}} h_0(y)$ and $q = 2\max_{y \in \mathbb{R}} \int_y^R f$. Since $h_0$ is continuous, $0$ for $y \le -R$ and constant for $y \ge R$, the minimum and maximum exist, and $p \ge 0$, $q \ge 0$. Put $r = \max\{p, q\}$. For $t > 0$ let $N(x, t) = x/t$ if $-\sqrt{pt} < x < \sqrt{qt}$ and $N(x, t) = 0$ otherwise; this is the **N-wave** of $p$, $q$. The following hold.

1. (Near a straight line) If $t > 0$ and $u(x, t) \ne 0$, then $y^+(x, t) \in [-R, R]$ and $|u(x, t) - \frac{x}{t}| \le \frac{R}{t}$.
2. (Positions of the two ends) Let $t > 0$. (i) If $x > \sqrt{qt} + R$ or $x < -\sqrt{pt} - R$, then $u(x, t) = 0$. (ii) If $-\sqrt{pt} + R < x < \sqrt{qt} - R$, then $y^-(x, t)$ and $y^+(x, t)$ lie in $[-R, R]$, so the inequality in (1) holds.
3. (**Convergence to the N-wave**) For all $t > 0$, $\int_{\mathbb{R}} |u(x, t) - N(x, t)|\,dx \le 10R\sqrt{\frac{r}{t}} + \frac{8R^2}{t}$.
4. (Two invariants) (i) $\int_{\mathbb{R}} f = \tfrac12(q - p)$. (ii) For all $t \ge 0$, $p = -2\min_{x \in \mathbb{R}} \int_{-\infty}^x u(z, t)\,dz$ and $q = 2\max_{x \in \mathbb{R}} \int_x^{\infty} u(z, t)\,dz$.
5. (The rate cannot be improved) If $f$ is $1$ on $[1, 2)$ and $0$ elsewhere, then $p = 0$, $q = 2$ and $\int_{\mathbb{R}} |u(x, t) - N(x, t)|\,dx = \frac{2\sqrt{2t} - 1}{t}$ for $t \ge 2$.
:::

## 직관

아주 멀리서 보면 처음의 덩어리는 원점에 있는 점 하나로 보입니다. 시각 $t$에 $x$에 있는 값은 원점 가까이에서 출발해 거기까지 온 것이므로 빠르기가 $x/t$쯤이고, 버거스 방정식에서는 빠르기가 곧 값입니다. 그래서 $u$가 $0$이 아닌 곳에서는 그래프가 직선 $x/t$에 붙습니다. 이것이 (1)입니다. 초깃값의 자세한 모양은 오차 $R/t$ 안으로 숨습니다.

남는 것은 직선이 어디에서 끊기느냐입니다. 오른쪽 끝은 $x = \sqrt{qt}$쯤입니다. 직선 아래의 넓이가 $\tfrac12\sqrt{qt}\cdot\sqrt{q/t} = \tfrac q2$이므로 $\tfrac q2$는 오른쪽으로 나가는 양의 넓이입니다. 왼쪽으로 나가는 음의 넓이는 $\tfrac p2$입니다. $p$와 $q$가 모두 양수이면 그래프는 $0$에서 뚝 떨어졌다가 곧게 올라와 다시 뚝 떨어지는 글자 N의 모양입니다.

$q$가 양수인 부분 전체의 넓이가 아니라는 데에 주의하십시오. 양의 덩어리의 오른쪽에 음의 덩어리가 있으면 둘이 부딪쳐 상쇄됩니다. $\int_y^R f$의 최댓값은 상쇄하고도 오른쪽으로 빠져나가는 몫을 잽니다. 전체 적분 $\tfrac12(q - p)$만 보존되는 것이 아니라 $p$와 $q$가 따로 보존된다는 것이 (4)이고, 이것은 [[hopf-lax-formula|호프–랙스 공식]]이 최솟값을 바꾸지 않는다는 사실의 다른 말입니다.

## 증명

:::idea
$(x, t)$에서의 비용 $\tfrac{(x - y)^2}{2t} + h_0(y)$의 최소점이 $[-R, R]$ 안에 있으면 $u$는 $x/t$에 가깝고, 밖에 있으면 $u = 0$이다. 어느 쪽인지는 밖에서의 가장 작은 비용과 안에서의 비용을 견주어 안다.
:::

:::hint
$x > R$이고 최소점이 $R$의 오른쪽에 있으면 비용은 $h_0(R)$ 이상입니다. $h_0$의 최소점에서 출발한 비용과 견주어 보세요.
:::

:::hint
(4)의 (ii)에서는 $\int_{-\infty}^x u(z, t)\,dz$가 $x$까지의 가장 작은 비용이라는 것을 쓰세요. 두 번의 최솟값은 차례를 바꿀 수 있습니다.
:::

:::proof
$\mathsf{L}(s) = \tfrac12s^2$이고 $\Theta(s) = s$이다. $h_0$과 $h(y) = \int_0^y f$의 차는 상수이므로 최소점은 $h_0$으로 계산해도 같다. $t > 0$에서
$$
\begin{aligned}
\Psi(x, y) &= \frac{(x - y)^2}{2t} + h_0(y), \\
w_0(x, t) &= \min_{y \in \mathbb{R}} \Psi(x, y)
\end{aligned}
$$
라 하고 $w_0(x, 0) = h_0(x)$, $e = h_0(R)$로 둔다. 랙스–올레이닉 공식의 (4)에 의해 $\int_a^b u(x, t)\,dx = w_0(b, t) - w_0(a, t)$이다. $\min h_0 = -\tfrac p2$이고, $\int_y^R f = e - h_0(y)$이므로 $\tfrac q2 = e - \min h_0$이다. 두 식에서 $e = \tfrac12(q - p)$, 곧 (4)의 (i)이다. 또 $[-R, R]$에 $h_0(y_*) = -\tfrac p2 = e - \tfrac q2$인 $y_*$가 있다.

**1의 증명.** $y = y^+(x, t)$가 $[-R, R]$에 들지 않으면 $f$는 $y$의 가까이에서 $0$이므로 $y$에서 연속이고, 랙스–올레이닉 공식의 (2)의 (iii)에 의해 $u(x, t) = f(y) = 0$이다. 그러므로 $u(x, t) \ne 0$이면 $|y| \le R$이고 $|u(x, t) - \tfrac xt| = \tfrac{|y|}{t} \le \tfrac Rt$이다.

**2의 증명.** (i) $x > \sqrt{qt} + R$이라 하자. $y \le R$이면 $x - y \ge x - R > \sqrt{qt}$이므로
$$
\begin{aligned}
\Psi(x, y) &> \frac q2 + \min h_0 = e \\
&= \Psi(x, x)
\end{aligned}
$$
이다. 따라서 최소점은 모두 $R$보다 크고, (1)에 의해 $u(x, t) = 0$이다. $x < -\sqrt{pt} - R$이면 $y \ge -R$에서 $\Psi(x, y) > \tfrac p2 - \tfrac p2 = 0 = \Psi(x, x)$이므로 같다.

(ii) $y > R$이 최소점이 아님을 보인다. $x \le R$이면 $(x - R)^2 < (x - y)^2$이고 $h_0(R) = h_0(y)$이므로 $\Psi(x, R) < \Psi(x, y)$이다. $R < x < \sqrt{qt} - R$이면 $0 < x - y_* \le x + R < \sqrt{qt}$이므로
$$
\begin{aligned}
\Psi(x, y_*) &< \frac q2 + e - \frac q2 \\
&= e \le \Psi(x, y)
\end{aligned}
$$
이다. $y < -R$인 경우도 같다. $x \ge -R$이면 $\Psi(x, -R) < \Psi(x, y)$이고, $-\sqrt{pt} + R < x < -R$이면 $0 < y_* - x < \sqrt{pt}$이므로 $\Psi(x, y_*) < 0 \le \Psi(x, y)$이다. 따라서 최소점은 모두 $[-R, R]$에 들고, $|u(x, t) - \tfrac xt| = \tfrac{|y^+(x, t)|}{t} \le \tfrac Rt$이다.

**3의 증명.** 직선을 세 부분으로 나눈다.

- $-\sqrt{pt} + R < x < \sqrt{qt} - R$이면 $N(x, t) = \tfrac xt$이고 (2)의 (ii)에 의해 차는 $\tfrac Rt$ 이하이다. 이 구간의 길이는 $2\sqrt{rt}$ 이하이므로(비어 있으면 $0$) 적분은 $2R\sqrt{r/t}$ 이하이다.
- $x > \sqrt{qt} + R$이거나 $x < -\sqrt{pt} - R$이면 (2)의 (i)에 의해 $u = 0 = N$이다.
- 나머지 $x$는 길이가 $2R$인 두 구간 $|x - \sqrt{qt}| \le R$, $|x + \sqrt{pt}| \le R$의 합집합에 든다. 거기서 $|x| \le \sqrt{rt} + R$이므로 (1)에 의해 $|u(x, t)| \le \tfrac{|x| + R}{t} \le \sqrt{r/t} + \tfrac{2R}{t}$이고, $|N(x, t)| \le \sqrt{r/t}$이다. 적분은 $4R\bigl(2\sqrt{r/t} + \tfrac{2R}{t}\bigr)$ 이하이다.

셋을 더하면 (3)이다.

**4의 증명.** (i)은 보였다. (ii) $t = 0$이면 정의이다. $t > 0$이라 하자. $a < -\sqrt{pt} - R$이면 (2)의 (i)의 증명에서 $a$의 최소점이 모두 $-R$보다 작고, 거기서 $h_0 = 0$이므로 $w_0(a, t) = 0$이다. 그러므로 $\int_{-\infty}^x u(z, t)\,dz = w_0(x, t)$이다. 모든 $x$에서 $w_0(x, t) \ge \min h_0$이고, $x = y_*$이면 $w_0(y_*, t) \le \Psi(y_*, y_*) = \min h_0$이므로 그 최솟값은 $\min h_0 = -\tfrac p2$이다. 같은 까닭으로 $b$가 크면 $w_0(b, t) = e$이므로 $\int_x^\infty u(z, t)\,dz = e - w_0(x, t)$이고, 그 최댓값은 $e - \min h_0 = \tfrac q2$이다.

**5의 증명.** $h_0 \ge 0$이므로 $p = 0$이고 $q = 2$이다. [[wave-interactions|파의 만남을 따라가는 방법]]의 (다)의 해를 $1$만큼 옮긴 것은 초깃값이 $f$인 엔트로피 해이므로(엔트로피 해의 (6)의 (i)) $u$와 거의 같다. $t \ge 2$이면 그 값은 $1 \le x < 1 + \sqrt{2t}$에서 $\tfrac{x - 1}{t}$, 나머지에서 $0$이다. $N$은 $0 < x < \sqrt{2t}$에서 $\tfrac xt$이다. $m = \sqrt{2t} \ge 2$라 하면 차의 절댓값은 $(0, 1)$에서 $\tfrac xt$, $(1, m)$에서 $\tfrac1t$, $(m, 1 + m)$에서 $\tfrac{x - 1}{t}$이고 적분은
$$
\begin{aligned}
&\frac{1}{2t} + \frac{m - 1}{t} + \frac{m^2 - (m - 1)^2}{2t} \\
&\quad = \frac{2m - 1}{t}
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[양쪽으로 갈라지는 두 덩어리]
$f$가 $[-1, 0)$에서 $-1$, $[0, 1)$에서 $1$, 나머지에서 $0$이라 합시다. 전체 적분은 $0$입니다. $h_0$의 최솟값은 $y = 0$에서 $-1$이므로 $p = 2$이고 $q = 2$입니다. 왼쪽 덩어리는 왼쪽으로, 오른쪽 덩어리는 오른쪽으로 가므로 상쇄되지 않습니다. $t \ge 2$이면 $|x| < \sqrt{2t}$에서 $u = x/t$로 N-파와 같고, $\int_{\mathbb{R}} |u(x, t)|\,dx$는 늘 $2$입니다.
:::

:::counterexample[적분의 값만으로는 모양이 정해지지 않는다]
앞의 예에서 두 덩어리의 부호를 바꾸어 $[-1, 0)$에서 $1$, $[0, 1)$에서 $-1$이라 합시다. 전체 적분은 역시 $0$입니다. 이번에는 $h_0 \ge 0$이고 $h_0(1) = 0$이므로 $p = q = 0$이고 N-파는 $0$입니다. 두 덩어리가 $x = 0$의 충격파에서 부딪쳐 사라지기 때문입니다. $t \ge 1$이면 $-1 < x < 0$에서 $u = \tfrac{x + 1}{t}$, $0 < x < 1$에서 $u = \tfrac{x - 1}{t}$이고 $\int_{\mathbb{R}} |u(x, t)|\,dx = \tfrac1t$입니다. 상한 (3)은 $r = 0$일 때의 꼴 $\tfrac{8R^2}{t}$입니다.
:::

:::counterexample[점마다 재면 가까워지지 않는 곳이 있다]
(5)의 예에서 $\sqrt{2t} < x < 1 + \sqrt{2t}$이면 $N = 0$인데 $u = \tfrac{x - 1}{t}$입니다. 오른쪽 끝 가까이에서 차는 $\sqrt{2/t}$이고, 이것은 $u$의 높이 전체와 같습니다. 곧 차의 상한은 해의 크기에 견주어 작아지지 않습니다. 어긋난 곳의 너비가 $1$로 머물고 파의 너비는 $\sqrt{2t}$로 커지므로 적분으로 재면 작아집니다.
:::

## 확인 질문

:::check[f가 0 이상이고 영함수와 거의 같지 않으면 p와 q는 무엇인가?]
$h_0$은 단조증가이고 $0$에서 시작하므로 $p = 0$입니다. $q = 2\int_{\mathbb{R}} f > 0$입니다. N-파는 $0 < x < \sqrt{qt}$ 위의 직각삼각형이고 넓이는 $\tfrac q2 = \int_{\mathbb{R}} f$입니다. 시각 $t$의 높이 $\sqrt{q/t}$는 [[decay-of-entropy-solutions|엔트로피 해의 감소]]의 (2)의 상한 $\sqrt{\tfrac2t\int f}$와 같습니다.
:::

:::check[R을 더 큰 수로 바꾸면 p와 q가 변하는가?]
변하지 않습니다. $R$ 밖에서 $f = 0$이므로 $h_0$의 값과 $\int_y^R f$의 값이 그대로입니다. 변하는 것은 (3)의 상한뿐이므로, 상한을 작게 하려면 $f$가 $0$이 아닌 곳을 담는 가장 작은 $R$을 쓰는 것이 좋습니다. 원점을 옮겨 $R$을 줄일 수도 있습니다.
:::
