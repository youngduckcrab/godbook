---
title: 고정점에 다가가는 사상
title_en: Maps That Move Every Point Closer to a Fixed Point
aliases: [고정점까지의 거리가 줄어드는 사상, 일차원 사상의 대역적 수렴, global convergence to a fixed point, enveloping]
kind: theorem
field: dynamical-systems
msc: ["37E05", "39A30", "26A18"]
level: undergrad
summary: 구간 위의 연속함수가 점 p 를 뺀 모든 점을 p 에 더 가까이 옮기면, p 는 하나뿐인 고정점이고 모든 점의 반복이 p 로 수렴하며 다른 주기점은 없다. 거리가 줄어드는 비율이 1 에 얼마든지 가까워도 된다. 양수의 구간에서는 로그로 잰 거리를 써도 같다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, continuous-function, square-root-exists, mathematical-induction, laws-of-logarithm, attracting-and-repelling-fixed-points, iterates-of-a-map, periodic-point-of-a-map, natural-logarithm, interval, limit-of-sequence, triangle-inequality, monotone-convergence-theorem, exponential-function, composition-of-continuous-functions, sequences-and-continuity]
sources:
  - ref: luis-rodrigues-discrete-population
    loc: "1절 Introduction, Theorem 1.1, 1.2 와 포락의 정의 (p.2), Theorem 1.3, 1.4 (p.3)"
    checked: original
    note: "출처는 h(h(x)) = x 인 감소함수 h 의 그래프와 대각선 사이에 f 의 그래프가 끼어 있으면(포락, enveloping) 양수인 모든 점의 반복이 1 로 수렴한다는 것을 Theorem 1.4 로 적고, 증명은 다른 문헌에 맡긴다. 정의역이 양의 실수 전체이고 p = 1 일 때, h(x) = 2 − x 인 포락의 조건은 (1)–(3)의 가정과 같고, h(x) = 1/x 인 포락의 조건은 (4)의 가정과 같다. 이 항목은 일반적인 h 를 다루지 않고 이 두 경우를 거리의 말로 적어 직접 증명한다. 출처 Theorem 1.1, 1.2 는 닫힌구간에서 주기 2 인 점이 없는 것과 수렴의 관계를 말한다. 이 항목의 (3)은 가정에서 주기점이 없다는 것을 끌어내는 것이고, 거꾸로 된 방향은 다루지 않는다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 한 점 구간의 경우와 반복의 식의 꼴을 고치고 리커 사상의 수렴 진술을 강하게 했다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
proof: full
---

:::statement
반복 $f^n$, 고정점, 구간 사상은 [[iterates-of-a-map|함수의 반복과 궤도]]의 것이고, 주기점은 [[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 것이다. $\ln$은 [[natural-logarithm|자연로그]]의 것이다. $I$는 [[interval|구간]]이고 $f : I \to I$는 연속함수이며 $p \in I$라 하자. "$f^n(x)$가 $p$로 수렴한다"는 $n$번째 항이 $f^n(x)$인 실수열이 $p$로 [[limit-of-sequence|수렴한다]]는 뜻이다.

(1)–(3)에서는 $x \ne p$인 모든 $x \in I$에서
$$
|f(x) - p| < |x - p|
$$
라고 가정한다.

1. (고정점) $f(p) = p$이고, $f$의 고정점은 $p$뿐이다.
2. (수렴) 모든 $x \in I$에서 $f^n(x)$는 $p$로 수렴한다. 또 $0$ 이상인 모든 정수 $n$에서 $|f^{n+1}(x) - p| \le |f^n(x) - p|$이고, 등호는 정확히 $f^n(x) = p$일 때 성립한다.
3. (주기점) $f$의 주기점은 $p$뿐이다.
4. (로그로 잰 거리) $I$의 모든 원소가 양수라 하자. 위의 가정 대신 $x \ne p$인 모든 $x \in I$에서
   $$
   |\ln f(x) - \ln p| < |\ln x - \ln p|
   $$
   라고 가정해도 (1), (3)과 (2)의 첫 문장이 성립한다. 또 $0$ 이상인 모든 정수 $n$에서 $|\ln f^{n+1}(x) - \ln p| \le |\ln f^n(x) - \ln p|$이다.
:::

:::english
The iterates $f^n$, fixed points and interval maps are as in the entry on iterates and orbits of a map, and periodic points are as in the entry on periodic points and least periods. The function $\ln$ is the natural logarithm. Let $I$ be an interval, let $f : I \to I$ be a continuous function, and let $p \in I$. "$f^n(x)$ converges to $p$" means that the sequence of real numbers whose $n$th term is $f^n(x)$ converges to $p$.

In (1)–(3) we assume that for every $x \in I$ with $x \ne p$
$$
|f(x) - p| < |x - p|.
$$

1. (Fixed point) We have $f(p) = p$, and $p$ is the only fixed point of $f$.
2. (Convergence) For every $x \in I$, $f^n(x)$ converges to $p$. Moreover $|f^{n+1}(x) - p| \le |f^n(x) - p|$ for every integer $n \ge 0$, with equality exactly when $f^n(x) = p$.
3. (Periodic points) The only periodic point of $f$ is $p$.
4. (Distance measured by the logarithm) Suppose that every element of $I$ is positive. If, in place of the assumption above, we assume that for every $x \in I$ with $x \ne p$
   $$
   |\ln f(x) - \ln p| < |\ln x - \ln p|,
   $$
   then (1), (3) and the first sentence of (2) still hold. Moreover $|\ln f^{n+1}(x) - \ln p| \le |\ln f^n(x) - \ln p|$ for every integer $n \ge 0$.
:::

## 직관

함수를 한 번 적용할 때마다 점이 $p$에 조금이라도 더 가까워진다고 합시다. 그러면 계속 되풀이할 때 $p$로 갈까요? 얼핏 당연해 보이지만 의심할 여지가 있습니다. 가까워지는 정도가 점점 작아져서, $p$에서 거리 $1$만큼 떨어진 곳 앞에서 멈출 수도 있지 않을까요?

연속성이 이것을 막습니다. 거리가 $d > 0$까지만 줄어든다고 하면, 점들은 $p$에서 거리가 $d$인 자리, 곧 $p + d$나 $p - d$ 가까이로 모입니다. 그런데 그 자리의 점도 한 번 옮기면 거리가 $d$보다 작아집니다. 연속이므로 그 자리에 아주 가까운 점도 한 번에 거리 $d$ 안쪽으로 들어갑니다. 거리가 $d$ 아래로 내려가지 않는다는 가정과 어긋납니다.

[[banach-fixed-point-theorem|바나흐 고정점 정리]]의 축소 사상은 거리가 $1$보다 작은 정해진 비율로 줄어듭니다. 여기서는 그런 비율을 요구하지 않습니다. 대신 구간 위의 이야기이고, 고정점의 후보 $p$를 미리 알고 있어야 합니다.

[[attracting-and-repelling-fixed-points|미분계수의 판정]]은 $p$에 가까운 점만 말합니다. 이 항목은 구간의 모든 점을 말하고, 미분계수의 절댓값이 $1$이어서 그 판정이 답을 주지 않을 때도 쓸 수 있습니다.

(4)는 같은 말을 로그자로 잰 것입니다. 로그자에서는 $2p$와 $\frac p2$가 $p$에서 같은 거리에 있습니다. 몇 배인가가 중요한 함수에는 이 자가 더 잘 맞습니다.

## 증명

:::idea
$p$까지의 거리는 줄어들기만 하므로 수렴한다. 극한이 양수이면, 그 거리에 있는 점(많아야 둘)에서의 연속성과 모순이다. (4)는 $\ln$으로 옮겨 앞의 결과를 쓴다.
:::

:::hint
$d_n = |f^n(x) - p|$의 극한을 $d$라 하고 $d > 0$이라 하자. $p + d$와 $p - d$ 가운데 $I$에 드는 점에서 $f$의 연속성을 쓴다.
:::

:::hint
$f^n(x) \ge p + d$이면 $p \le p + d \le f^n(x)$이므로 $p + d \in I$이다.
:::

:::proof
**(1)** $f(p) \ne p$라 하고 $\varepsilon = \frac12|f(p) - p| > 0$이라 하자. $f$는 $p$에서 연속이므로 양수 $\delta \le \varepsilon$이 있어, $|x - p| < \delta$인 모든 $x \in I$에서 $|f(x) - f(p)| < \varepsilon$이다. 구간 $I$에는 $p$와 다른 점 $q$가 있고 $p$와 $q$ 사이의 점은 모두 $I$에 드므로, $0 < |x - p| < \delta$인 $x \in I$가 있다. 가정과 [[triangle-inequality|삼각부등식]]에 의해
$$
\begin{aligned}
&|f(p) - p| \\
&\quad \le |f(p) - f(x)| + |f(x) - p| \\
&\quad < \varepsilon + |x - p| < 2\varepsilon
\end{aligned}
$$
이다. 이것은 $\varepsilon$의 정의와 모순이므로 $f(p) = p$이다. $x \ne p$이면 가정에 의해 $|f(x) - p| \ne |x - p|$이므로 $f(x) \ne x$이다.

**(2)** $x \in I$라 하고 $d_n = |f^n(x) - p|$라 하자. $f^n(x) \ne p$이면 가정에 의해 $d_{n+1} < d_n$이고, $f^n(x) = p$이면 (1)에 의해 $d_{n+1} = 0 = d_n$이다. 이것이 둘째 문장이다. 수열 $(d_n)$은 단조감소이고 아래로 유계이므로 [[monotone-convergence-theorem|단조수렴정리]]에 의해 그 하한 $d \ge 0$으로 수렴하고, 모든 $n$에서 $d \le d_n$이다.

$d > 0$이라고 하자. $C$를 $p - d$, $p + d$ 가운데 $I$에 드는 점의 집합이라 하자. $c \in C$이면 $c \ne p$이므로 $|f(c) - p| < |c - p| = d$이다. $f$가 $c$에서 연속이므로 양수 $\delta_c$가 있어, $|y - c| < \delta_c$인 모든 $y \in I$에서 $|f(y) - p| < d$이다. 원소가 많아야 둘인 $C$의 모든 $c$에서 $\delta \le \delta_c$인 양수 $\delta$를 잡는다.

$(d_n)$이 $d$로 수렴하므로 $d \le d_N < d + \delta$인 $N$이 있다. $y = f^N(x)$라 하자. $y > p$이면 $y = p + d_N$이고 $p < p + d \le y$이므로, $I$가 구간인 것에서 $c = p + d \in C$이고 $|y - c| = d_N - d < \delta$이다. $y < p$이면 같은 꼴로 $c = p - d \in C$이고 $|y - c| = d_N - d < \delta$이다. $d_N > 0$이므로 $y \ne p$이다. 어느 쪽이든 $d_{N+1} = |f(y) - p| < d$이다. 이것은 $d \le d_{N+1}$과 모순이다. 따라서 $d = 0$이고 $f^n(x)$는 $p$로 수렴한다.

**(3)** $x$가 주기점이고 $f^k(x) = x$인 자연수 $k$가 있다고 하자. $x \ne p$이면 (2)에 의해 $|f^k(x) - p| \le |f(x) - p| < |x - p|$이므로 $f^k(x) \ne x$이다. 따라서 $x = p$이다. $p$는 고정점이므로 주기점이다.

**(4)** $L = \{\ln x : x \in I\}$라 하자. $\ln$은 단사이므로 $L$에는 서로 다른 두 원소가 있다. $\ln x < s < \ln z$이고 $x$, $z \in I$이면 [[exponential-function|지수함수]]는 순증가이고 $\ln$의 역함수이므로 $x < \exp(s) < z$이고, $\exp(s) \in I$이므로 $s \in L$이다. 따라서 $L$은 구간이다. $s \in L$에서 $F(s) = \ln f(\exp(s))$로 정하면 $F : L \to L$이고, [[composition-of-continuous-functions|연속함수의 합성]]에 의해 $F$는 연속이다. $q = \ln p$라 하자. $s \in L$이고 $s \ne q$이면 $x = \exp(s)$는 $p$와 다르므로 가정에 의해 $|F(s) - q| < |s - q|$이다. 곧 $F$, $L$, $q$는 (1)–(3)의 가정을 만족한다.

귀납법에 의해 모든 $x \in I$와 $0$ 이상인 모든 정수 $n$에서 $F^n(\ln x) = \ln f^n(x)$이다. 그러므로 $f^n(x) = x$인 것은 $F^n(\ln x) = \ln x$인 것과 같고, $f$의 고정점과 주기점은 각각 $F$의 고정점과 주기점에 $\exp$를 적용한 것이다. 따라서 (1)과 (3)이 $f$에 대해 성립한다. (2)에 의해 $F^n(\ln x)$는 $q$로 수렴하고, $\exp$는 연속이므로 $f^n(x) = \exp(F^n(\ln x))$는 $\exp(q) = p$로 수렴한다([[sequences-and-continuity|수열과 연속]]의 (2)). 마지막 부등식은 (2)의 둘째 문장을 $F$에 쓴 것이다.
:::

## 예시와 반례

:::example[미분계수가 1 이어도 모든 점이 다가온다]
$I$를 $0$ 이상인 실수 전체, $p = 0$, $f(x) = \dfrac{x}{1 + x}$라 합시다. $x > 0$이면 $0 < f(x) < x$이므로 가정이 성립하고, 모든 점의 반복이 $0$으로 갑니다. $f'(0) = 1$이므로 미분계수의 판정은 답을 주지 않습니다. 또 $\frac{f(x)}{x} = \frac{1}{1 + x}$은 $x$가 $0$에 가까울 때 $1$에 얼마든지 가까우므로, 거리가 정해진 비율로 줄어들지도 않습니다.
:::

:::example[로그로 재야만 가정이 성립하는 함수]
$I$를 양의 실수 전체, $p = 1$, $f(x) = \dfrac{1}{\sqrt x}$라 합시다. $\ln f(x) = -\frac12\ln x$이므로 (4)의 가정이 성립하고, 모든 $x > 0$에서 $f^n(x)$는 $1$로 수렴합니다. 그러나 $f\left(\frac{1}{16}\right) = 4$이고 $|4 - 1| = 3$은 $\left|\frac{1}{16} - 1\right| = \frac{15}{16}$보다 큽니다. 그냥 잰 거리로는 가정이 깨지므로 (2)를 바로 쓸 수 없습니다. 이 예는 (1)–(3)의 가정이 수렴에 꼭 필요한 조건이 아니라는 것도 보여 줍니다.
:::

:::counterexample[거리가 그대로이면 수렴하지 않을 수 있다]
$\mathbb{R}$ 위의 $f(x) = -x$와 $p = 0$에서는 모든 $x$에서 $|f(x)| = |x|$입니다. 부등호 $<$를 $\le$로 바꾼 조건은 성립하지만, $x \ne 0$이면 $f^n(x)$는 $x$와 $-x$를 오가며 수렴하지 않고, $x$는 주기 $2$인 점입니다. (2)와 (3)이 모두 깨집니다.
:::

:::counterexample[연속이 아니면 중간에 멈출 수 있다]
$0$ 이상인 실수 $x$에 대하여 $x \le 1$이면 $f(x) = \frac x2$, $x > 1$이면 $f(x) = \frac{x + 1}{2}$라 합시다. $p = 0$이면 $x > 0$인 모든 $x$에서 $0 < f(x) < x$이므로 거리는 늘 줄어듭니다. 그러나 $x > 1$이면 $f(x) - 1 = \frac{x - 1}{2}$이므로 $f^n(x)$는 $1$보다 크게 남아 $1$로 수렴합니다. $f$는 $1$에서 연속이 아닙니다. 바로 그 거리 $1$의 자리에서 증명이 무너집니다.
:::

## 확인 질문

:::check[가정이 p 에 가까운 점에서만 성립하면 어떻게 될까요?]
모든 점이 $p$로 간다고 말할 수 없습니다. $\mathbb{R}$ 위의 $f(x) = x^2$과 $p = 0$을 보면, $0 < |x| < 1$에서는 $|f(x)| < |x|$이지만 $f(1) = 1$이어서 $1$은 다른 고정점입니다. 다만 $p - \rho$와 $p + \rho$ 사이의 열린구간에서 가정이 성립하고 그 구간이 $I$에 들면, 그 구간은 $f$-불변이므로 거기로 제한해 정리를 쓸 수 있습니다.
:::

:::check[(2)에서 거리가 줄어드는 것과 점이 한 방향으로 움직이는 것은 같은 말일까요?]
아닙니다. $\mathbb{R}$ 위의 $f(x) = -\frac x2$와 $p = 0$은 가정을 만족하고 거리는 매번 절반이 되지만, 점은 $0$의 양쪽을 번갈아 오갑니다. 이 정리가 말하는 것은 $p$까지의 거리이고, 어느 쪽에서 다가오는지는 말하지 않습니다.
:::
