---
title: 에어리 함수의 점근 전개
title_en: Asymptotics of the Airy Function
aliases: [에어리 함수의 점근 공식, 에어리 함수의 영점, "asymptotic expansion of the Airy function", "zeros of the Airy function"]
kind: theorem
field: special-functions
msc: ["33C10", "41A60", "34C10"]
level: undergrad
summary: "에어리 함수는 x 가 양수로 커질 때 exp(−(2/3)x^(3/2)) 의 빠르기로 작아지고, 음수 쪽에서는 진폭이 천천히 줄며 떨린다. 양수 쪽의 점근 전개를 모든 x > 0 에서 통하는 오차의 부등식과 함께 증명하고, 음수 쪽의 어림과 부호, 영점이 모두 음수라는 것을 보인다."
requires: [airy-function, exponential-function, real-power, square-root-exists, definition-of-pi, cosine-and-sine, factorial-from-zero, derivative, asymptotic-expansion, finite-set, sturm-comparison-theorem, derivatives-of-cosine-and-sine, calculus-of-complex-valued-improper-integrals, improper-integral-of-complex-valued-function, gamma-of-one-half, bessel-function-asymptotics, trigonometric-addition-formulas, trigonometric-values-and-pi-estimates, derivative-and-monotonicity, intermediate-value-theorem]
proof: full
sources:
  - ref: temme-uniform-asymptotic
    loc: "4.2.1절 A few remarks on Airy-type expansions, 식 (4.28)과 그 뒤의 설명 (p.24); Figure 2 (p.22)"
    checked: original
    note: "에어리 함수가 음수 쪽에서 떨리고 양수 쪽에서 지수함수처럼 빨리 작아진다고 말로 적는다. 이 항목의 (1)과 (2)가 그 말을 부등식으로 적은 것이다. 전개의 계수와 오차의 부등식은 에어리 함수의 (3)의 적분에서 구한다."
  - ref: teschl-ode-dynamical-systems
    loc: "5.5절 Oscillation theory, Problem 5.31 (p.175)"
    checked: original
    note: "베셀 방정식의 해의 점근식이다. (2)는 차수가 1/3 과 −1/3 인 베셀 함수에서 위상을 정한 그 식을 더한 것이다."
  - ref: singer-differential-galois
    loc: "Example 1.4.4 (Airy Equation), p.28; Definition 1.4.12, Theorem 1.4.13, pp.31–32"
    checked: original
    note: "무한대에서 같은 방정식의 형식적인 해를 적는다. 두 해의 앞에 붙는 인수는 x^(−1/4) 과 지수함수의 ±(2/3)x^(3/2) 에서의 값이고, 에어리 함수는 (1)에 의해 음의 부호 쪽이다. 곱해지는 급수의 계수는 적지 않고 다른 문헌을 가리킨다. 어느 방향이든 그 방향을 품는 부채꼴에서 형식적인 해를 점근 전개로 갖는 해가 있다는 일반 정리는 증명 없이 적는다."
  - ref: zakrzewski-zoladek-hypergeometric
    loc: "2.2절, Example 2.5 (p.10); 2.3.3소절, Theorem 3, 식 (2.42)와 (2.43) (p.16)"
    checked: original
    note: "에어리 함수를 이루는 두 급수 u₁, u₂ 는 위쪽 매개변수가 없는 초기하함수이고, Theorem 3 은 그런 함수의 무한대에서의 첫째 항을 상수까지 적는다. 양수 쪽에서 이것은 u₁ 과 u₂ 가 저마다 커지는 모양이다. 에어리 함수에서는 그 커지는 항이 서로 지워지므로 (1)은 적분에서 따로 구한다."
  - ref: lebl-diffyqs
    loc: "7.2절, Example 7.2.2 (p.338), Figure 7.3 (p.339)"
    checked: original
    note: "0 에서의 값으로 정한 두 해가 음수 쪽에서는 떨리고 양수 쪽에서는 한없이 커진다고 증명 없이 적는다. 음수 쪽의 말은 (2), (4)와 같고, 양수 쪽에서는 에어리 함수가 이 두 해와 달리 작아진다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
에어리 함수 $\operatorname{Ai}$는 [[airy-function|에어리 함수]]의 것이고, 여기서는 실수에서만 본다. 지수함수는 [[exponential-function]], 양수의 실수 거듭제곱은 [[real-power]], 제곱근은 [[square-root-exists]], $\pi$는 [[definition-of-pi|원주율]], 사인은 [[cosine-and-sine|코사인과 사인]], 계승은 [[factorial-from-zero]], 도함수는 [[derivative]], 점근 전개는 [[asymptotic-expansion|점근 전개]], 유한집합은 [[finite-set]]의 것이다. 함숫값이 $0$인 실수를 **영점**이라 하고, 이웃한 영점은 [[sturm-comparison-theorem|스투름 비교 정리]]의 것이다.

$x > 0$일 때 $\zeta = \frac23x^{3/2}$로, $0$ 이상인 정수 $n$에 대하여
$$
c_n = \frac{(6n)!}{576^n\,(2n)!\,(3n)!}
$$
로 둔다. $c_0 = 1$, $c_1 = \frac{5}{48}$, $c_2 = \frac{385}{4608}$이다. 다음이 성립한다.

1. (**양수 쪽**) $0$ 이상인 모든 정수 $N$과 모든 $x > 0$에서
   $$
   \begin{aligned}
   &\Bigl| 2\sqrt{\pi}\,x^{1/4}\exp(\zeta)\operatorname{Ai}(x) \\
   &\quad - \sum_{n=0}^{N-1} (-1)^n c_n x^{-3n/2} \Bigr| \\
   &\quad \le c_N x^{-3N/2}
   \end{aligned}
   $$
   이다($N = 0$이면 합은 $0$이다). 따라서 $x$에서의 값이 $2\sqrt{\pi}\,x^{1/4}\exp(\zeta)\operatorname{Ai}(x)$인 함수 $(0, \infty) \to \mathbb{R}$는 급수 $\sum (-1)^nc_nx^{-3n/2}$을 점근 전개로 갖는다. 어느 $x > 0$에서도 이 급수는 수렴하지 않는다.
2. (**음수 쪽**) 실수 $C$가 있어 모든 $x \ge 2$에서
   $$
   \begin{aligned}
   &\Bigl| \sqrt{\pi}\,x^{1/4}\operatorname{Ai}(-x) - \sin\Bigl(\zeta + \frac{\pi}{4}\Bigr) \Bigr| \\
   &\quad \le C x^{-3/2}
   \end{aligned}
   $$
   이다.
3. (부호) $x \ge 0$인 모든 실수 $x$에서 $\operatorname{Ai}(x) > 0$이고 $\operatorname{Ai}'(x) < 0$이다. 따라서 $\operatorname{Ai}$는 $[0, \infty)$에서 순감소한다.
4. (**영점**)
   - (i) $\operatorname{Ai}$의 영점은 모두 음수이고, 영점에서 $\operatorname{Ai}'$은 $0$이 아니다.
   - (ii) 모든 실수 $r$에 대하여 $r$보다 작은 영점이 있다. $p < q$이면 $[p, q]$에 있는 영점의 집합은 유한집합이다.
   - (iii) $r > 0$이고 $\alpha < \beta \le -r$이 이웃한 영점이면 $\beta - \alpha \le \frac{\pi}{\sqrt{r}}$이다.
:::

:::english
The Airy function $\operatorname{Ai}$ is that of its entry, considered here only at real numbers. The exponential function, real powers of positive numbers, square roots, $\pi$, sine, factorials, derivatives, asymptotic expansions and finite sets are those of their entries. A real number at which the function is $0$ is called a **zero**, and consecutive zeros are those of the entry on the Sturm comparison theorem.

For $x > 0$ put $\zeta = \frac23x^{3/2}$, and for a nonnegative integer $n$ put
$$
c_n = \frac{(6n)!}{576^n\,(2n)!\,(3n)!} .
$$
Then $c_0 = 1$, $c_1 = \frac{5}{48}$, $c_2 = \frac{385}{4608}$. The following hold.

1. (**Positive side**) For every nonnegative integer $N$ and every $x > 0$
   $$
   \begin{aligned}
   &\Bigl| 2\sqrt{\pi}\,x^{1/4}\exp(\zeta)\operatorname{Ai}(x) \\
   &\quad - \sum_{n=0}^{N-1} (-1)^n c_n x^{-3n/2} \Bigr| \\
   &\quad \le c_N x^{-3N/2}
   \end{aligned}
   $$
   (for $N = 0$ the sum is $0$). Hence the function $(0, \infty) \to \mathbb{R}$ with value $2\sqrt{\pi}\,x^{1/4}\exp(\zeta)\operatorname{Ai}(x)$ at $x$ has the series $\sum (-1)^nc_nx^{-3n/2}$ as its asymptotic expansion. This series converges for no $x > 0$.
2. (**Negative side**) There is a real number $C$ such that for every $x \ge 2$
   $$
   \begin{aligned}
   &\Bigl| \sqrt{\pi}\,x^{1/4}\operatorname{Ai}(-x) - \sin\Bigl(\zeta + \frac{\pi}{4}\Bigr) \Bigr| \\
   &\quad \le C x^{-3/2} .
   \end{aligned}
   $$
3. (Signs) $\operatorname{Ai}(x) > 0$ and $\operatorname{Ai}'(x) < 0$ for every real $x \ge 0$. Hence $\operatorname{Ai}$ is strictly decreasing on $[0, \infty)$.
4. (**Zeros**)
   - (i) All zeros of $\operatorname{Ai}$ are negative, and $\operatorname{Ai}'$ is not $0$ at a zero.
   - (ii) For every real $r$ there is a zero less than $r$. If $p < q$, the set of zeros in $[p, q]$ is finite.
   - (iii) If $r > 0$ and $\alpha < \beta \le -r$ are consecutive zeros, then $\beta - \alpha \le \frac{\pi}{\sqrt{r}}$.
:::

## 직관

$y'' = xy$에서 $x$가 거의 상수라고 여기면 해는 $\exp(\pm\sqrt{x}\,t)$ 꼴입니다. $x$가 천천히 변하므로 지수에는 $\sqrt{x}$를 모아 더한 것, 곧 $\int_0^x \sqrt{s}\,ds = \frac23x^{3/2} = \zeta$가 들어갑니다. $\operatorname{Ai}$는 작아지는 쪽이라 $\exp(-\zeta)$가 나옵니다. 음수 쪽에서는 같은 $\zeta$가 떨림의 위상이 됩니다. 앞에 붙는 $x^{-1/4}$은 떨림이 빨라질수록 진폭이 줄어드는 몫입니다.

적분으로 보면 이 차이는 길을 어디에 놓느냐입니다. $x > 0$일 때 적분하는 길을 높이 $\sqrt{x}$로 올리면 위상의 일차항이 사라지고 가우스 적분이 남습니다. $x < 0$이면 위상 함수 $\frac{t^3}{3} + xt$의 도함수가 실수 $t = \sqrt{|x|}$에서 $0$이 되고, [[stationary-phase|정지 위상 방법]]에서 본 것과 같은 모양의 떨림이 생깁니다. 이 항목의 증명은 음수 쪽에서 베셀 함수의 점근식을 빌려 씁니다.

(1)의 부등식은 $x$가 클 때만이 아니라 모든 $x > 0$에서 성립하고 상수도 분명합니다. 오차가 첫 번째로 버린 항을 넘지 않는다는 말입니다. 그래도 급수는 발산하므로, 주어진 $x$에서 얻을 수 있는 정확도에는 한계가 있습니다.

## 증명

:::idea
에어리 함수의 (3)의 적분에서 $y = \sqrt{x}$로 두고 코사인을 테일러 다항식으로 바꾸면 (1)이다. (2)는 베셀 함수로 쓴 식에 점근식을 넣는다. (3)과 (4)는 방정식에서 나온다.
:::

:::hint
$y = \sqrt{x}$로 둔 뒤 $t = x^{-1/4}u$로 치환하면 지수는 $-u^2$이 된다.
:::

:::hint
(3)에서는 $\operatorname{Ai}\operatorname{Ai}'$의 도함수의 부호를 보자. $\operatorname{Ai}(x)$가 $0$으로 간다는 것은 (1)에서 안다.
:::

:::proof
**1의 부등식.** $x > 0$이라 하자. 에어리 함수의 (3)에 $y = \sqrt{x}$를 넣으면 $x - y^2 = 0$이고 $\frac{y^3}{3} - xy = -\frac23x^{3/2} = -\zeta$이다. $t = x^{-1/4}u$로 치환하면([[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (2))
$$
\begin{aligned}
&\operatorname{Ai}(x) = \frac{\exp(-\zeta)}{\pi x^{1/4}} \\
&\quad \cdot \int_0^\infty \exp(-u^2)\cos\Bigl(\frac{u^3}{3x^{3/4}}\Bigr)\,du
\end{aligned}
$$
이다. 모든 실수 $\theta$에서
$$
\begin{aligned}
&\Bigl| \cos\theta - \sum_{n=0}^{N-1} \frac{(-1)^n\theta^{2n}}{(2n)!} \Bigr| \\
&\quad \le \frac{\theta^{2N}}{(2N)!}
\end{aligned}
$$
이다. $N \ge 1$이면 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (4)의 (i)에서 $2N - 1$차 테일러 다항식을 쓴 것이고, $N = 0$이면 $|\cos\theta| \le 1$이다. $\theta = \frac{u^3}{3x^{3/4}}$을 넣고 $\exp(-u^2)$을 곱해 적분하자. $0$ 이상인 정수 $n$에서 [[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 (4)에 의해
$$
\begin{aligned}
&\frac{1}{(2n)!}\int_0^\infty \exp(-u^2)\Bigl(\frac{u^3}{3x^{3/4}}\Bigr)^{2n}du \\
&\quad = \frac{x^{-3n/2}}{9^n(2n)!} \cdot \frac{(6n)!\,\sqrt{\pi}}{2 \cdot 4^{3n}(3n)!} \\
&\quad = \frac{\sqrt{\pi}}{2}\,c_n x^{-3n/2}
\end{aligned}
$$
이므로([[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (5)와 (6)의 (i))
$$
\begin{aligned}
&\Bigl| \pi x^{1/4}\exp(\zeta)\operatorname{Ai}(x) \\
&\quad - \frac{\sqrt{\pi}}{2}\sum_{n=0}^{N-1} (-1)^nc_nx^{-3n/2} \Bigr| \\
&\quad \le \frac{\sqrt{\pi}}{2}\,c_Nx^{-3N/2}
\end{aligned}
$$
이다. $\frac{2}{\sqrt{\pi}}$를 곱하면 (1)의 부등식이다.

**1의 나머지.** 지수 $\lambda_n = \frac{3n}{2}$은 순증가하고 위로 유계가 아니므로, 점근 전개의 (2)에 의해 이 부등식에서 점근 전개라는 것이 나온다. 계승을 약분하면
$$
\frac{c_{n+1}}{c_n} = \frac{(6n + 1)(6n + 5)}{48(n + 1)}
$$
이고, 이것은 $n$이 커질 때 위로 유계가 아니게 커진다. $x > 0$을 고정하면 이웃한 두 항의 비의 절댓값 $\frac{c_{n+1}}{c_n}x^{-3/2}$이 어떤 번호부터 $1$보다 크므로, 항의 크기는 그 번호부터 순증가하고 $0$으로 수렴하지 않는다. 따라서 급수는 수렴하지 않는다.

**2의 증명.** $x \ge 2$이면 $\zeta \ge \frac23 \cdot 2\sqrt2 > 1$이다. [[bessel-function-asymptotics|베셀 함수의 점근 전개]]의 (1)을 $\nu = \frac13$과 $\nu = -\frac13$에 쓰고 더하면, 실수 $C_1$이 있어
$$
\begin{aligned}
&\Bigl| \operatorname{J}_{1/3}(\zeta) + \operatorname{J}_{-1/3}(\zeta) \\
&\quad - \sqrt{\frac{2}{\pi\zeta}}\Bigl(\cos\Bigl(\zeta - \frac{\pi}{4} - \frac{\pi}{6}\Bigr) \\
&\qquad + \cos\Bigl(\zeta - \frac{\pi}{4} + \frac{\pi}{6}\Bigr)\Bigr) \Bigr| \\
&\quad \le C_1\zeta^{-3/2}
\end{aligned}
$$
이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1), (2)와 [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2)에 의해 두 코사인의 합은
$$
\begin{aligned}
&2\cos\frac{\pi}{6}\cos\Bigl(\zeta - \frac{\pi}{4}\Bigr) \\
&\quad = \sqrt3\,\sin\Bigl(\zeta + \frac{\pi}{4}\Bigr)
\end{aligned}
$$
이다. 에어리 함수의 (5)에 의해 위의 부등식에 $\sqrt{\pi}\,x^{1/4} \cdot \frac{\sqrt{x}}{3}$를 곱하면 첫 항은 $\sqrt{\pi}\,x^{1/4}\operatorname{Ai}(-x)$가 된다. $\zeta = \frac23x^{3/2}$에서 $\sqrt{\frac{2}{\pi\zeta}} = \sqrt{\frac{3}{\pi}}\,x^{-3/4}$이므로 둘째 항은 $\sin\bigl(\zeta + \frac{\pi}{4}\bigr)$가 되고, 오른쪽은 $x^{3/4}\zeta^{-3/2}$, 곧 $x^{-3/2}$의 상수배가 된다.

**3의 증명.** $g = \operatorname{Ai}\operatorname{Ai}'$으로 두면 에어리 함수의 (1)에 의해 $x \ge 0$에서
$$
g'(x) = \operatorname{Ai}'(x)^2 + x\operatorname{Ai}(x)^2 \ge 0
$$
이므로 $g$는 $[0, \infty)$에서 단조증가이다. 어떤 $p \ge 0$에서 $g(p) \ge 0$이라 해 보자. 그러면 $[p, \infty)$에서 $(\operatorname{Ai}^2)' = 2g \ge 0$이므로 $\operatorname{Ai}^2$은 $[p, \infty)$에서 단조증가이다. 그런데 (1)에서 $N = 0$으로 두면 $|\operatorname{Ai}(x)| \le \frac{\exp(-\zeta)}{2\sqrt{\pi}\,x^{1/4}}$이므로 $\operatorname{Ai}^2$은 $\infty$에서 $0$으로 수렴한다. $0$ 이상이고 단조증가인 함수가 $0$으로 수렴하므로 $[p, \infty)$에서 $\operatorname{Ai} = 0$이다. 한편 (1)에서 $N = 1$로 두면 $x \ge 1$에서
$$
\begin{aligned}
&2\sqrt{\pi}\,x^{1/4}\exp(\zeta)\operatorname{Ai}(x) \\
&\quad \ge 1 - \frac{5}{48} > 0
\end{aligned}
$$
이어서 어긋난다. 따라서 모든 $x \ge 0$에서 $g(x) < 0$이다. 특히 $\operatorname{Ai}$는 $[0, \infty)$에서 $0$이 되지 않고 $\operatorname{Ai}(0) > 0$이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 늘 양수이다. 그러면 $\operatorname{Ai}'$은 늘 음수이고, 순감소한다는 것은 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)이다.

**4의 증명.** (3)에 의해 영점은 모두 음수이다. $v(t) = \operatorname{Ai}(-t)$로 두면 $v''(t) = \operatorname{Ai}''(-t) = -t\,v(t)$이므로 $v$는 $\mathbb{R}$ 위에서 $v'' + tv = 0$의 해이고 값이 $0$인 상수함수가 아니다. 스투름 비교 정리의 (1)의 (i)과 (ii)에서 (i)의 둘째 문장과 (ii)의 둘째 문장이 나온다. $p \ge 1$이면 $[p, p + \pi]$에서 $t \ge 1$이므로 그 정리의 (4)의 (i)에 의해 $v$는 $[p, p + \pi]$에 영점을 갖는다. 실수 $r$에 대하여 $p \ge 1$이고 $p > -r$인 $p$를 잡으면, 그 영점의 부호를 바꾼 것이 $r$보다 작은 $\operatorname{Ai}$의 영점이다. (iii)에서는 $-\beta < -\alpha$가 $v$의 이웃한 영점이고 $[-\beta, -\alpha]$에서 $t \ge r = (\sqrt{r})^2$이므로 그 정리의 (4)의 (ii)에 의해 간격은 $\frac{\pi}{\sqrt{r}}$ 이하이다.
:::

## 예시와 반례

:::example[$\operatorname{Ai}(5)$의 어림]
$x = 5$이면 $\zeta = 7.4535\ldots$입니다. (1)의 합에서 항을 $N$개 썼을 때의 $\operatorname{Ai}(5)$의 어림값은 다음과 같습니다.

| $N$ | 어림값 |
|---|---|
| $1$ | $1.092981 \cdot 10^{-4}$ |
| $2$ | $1.082798 \cdot 10^{-4}$ |
| $3$ | $1.083528 \cdot 10^{-4}$ |
| $4$ | $1.083428 \cdot 10^{-4}$ |

실제 값은 $1.083444\ldots \cdot 10^{-4}$입니다. 항을 하나만 써도 (1)에 의해 오차는 어림값의 $\frac{5}{48 \cdot 5^{3/2}}$배, 곧 $1$퍼센트를 넘지 않습니다.
:::

:::example[첫 영점의 자리]
(2)에서 $\sin\bigl(\zeta + \frac{\pi}{4}\bigr)$가 $0$이 되는 가장 작은 양수 $\zeta$는 $\frac{3\pi}{4}$이고, 이때 $x = \bigl(\frac{9\pi}{8}\bigr)^{2/3} = 2.3202\ldots$입니다. $\operatorname{Ai}$의 $0$에 가장 가까운 영점은 $-2.3381\ldots$입니다. (2)는 이렇게 작은 $x$에서 어림이 좋다는 것을 말해 주지 않으므로, 두 수가 가까운 것은 수치로 확인한 사실입니다.
:::

:::counterexample[항을 더할수록 좋아진다는 생각]
$x = 1$에서 $2\sqrt{\pi}\exp\bigl(\frac23\bigr)\operatorname{Ai}(1) = 0.93413\ldots$이고, 항을 $1$, $2$, $3$, $4$개 쓴 합과의 차의 크기는 차례로 $0.0658\ldots$, $0.0382\ldots$, $0.0452\ldots$, $0.0829\ldots$입니다. 두 개를 쓸 때가 이 넷 가운데 가장 좋고, 그 뒤로는 나빠집니다. $x$가 클수록 $c_nx^{-3n/2}$이 다시 커지기 시작하는 번호가 뒤로 밀립니다.
:::

## 확인 질문

:::check[양수 쪽에서 $\operatorname{Ai}(x)$의 오차는 왜 첫 번째로 버린 항을 넘지 않는가?]
코사인의 테일러 다항식의 오차가 첫 번째로 버린 항의 크기를 넘지 않기 때문입니다. 그 부등식에 양수인 가중치 $\exp(-u^2)$을 곱해 적분해도 부등식은 그대로이고, 버린 항의 적분이 바로 $c_Nx^{-3N/2}$에 해당합니다.
:::

:::check[$\operatorname{Ai}$의 영점은 음수 쪽으로 멀리 갈수록 촘촘해지는가?]
그렇습니다. (4)의 (iii)에 의해 $-r$보다 왼쪽에 있는 이웃한 두 영점의 간격은 $\frac{\pi}{\sqrt{r}}$를 넘지 않고, 이것은 $r$이 커질 때 $0$으로 갑니다. 방정식에서는 $|x|$가 클수록 당기는 힘이 커져 떨림이 빨라지는 것입니다.
:::
