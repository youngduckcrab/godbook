---
title: 끌어당기는 고정점과 밀어내는 고정점
title_en: Attracting and Repelling Fixed Points
aliases: [끌어당기는 고정점, 밀어내는 고정점, attracting fixed point, repelling fixed point, derivative test for fixed points]
kind: theorem
field: dynamical-systems
msc: ["37E05", "37C25", "26A18"]
level: undergrad
summary: 구간에서 자기 자신으로 가는 함수의 고정점 p 가 가까운 점의 반복을 모두 p 로 수렴하게 하면 끌어당긴다고 하고, 가까운 다른 점을 모두 일정한 거리 밖으로 내보내면 밀어낸다고 한다. p 에서 미분계수의 절댓값이 1 보다 작으면 끌어당기고 1 보다 크면 밀어내며, 정확히 1 이면 미분계수만으로는 정해지지 않음을 증명한다.
requires: [function, mathematical-induction, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, square-root-exists, power-of-a-real-number, sequence, limit-of-sequence, monotone-convergence-theorem, comparison-with-null-sequence, geometric-sequence-limit, limit-of-sum-and-product, interval, real-valued-function, limit-of-a-function, continuous-function, continuity-of-sum-and-product, derivative, derivative-rules, derivative-of-power, chain-rule, composition-of-continuous-functions, subsequence, intermediate-value-theorem, iterates-of-a-map, periodic-point-of-a-map]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "10.2절 Fixed and periodic points, 'attracting' 과 'repelling' 의 정의, Theorem 10.1 과 그 증명 (p.283); Problem 10.5 (p.284)"
    checked: original
    note: "출처 Theorem 10.1 은 ℝⁿ 의 열린집합 U 위의 연속미분가능한 f : U → U 와 주기점에 대하여 미분의 고윳값으로 말하는 정리이다. (1)과 (2)의 앞부분은 그 정리의 n = 1, 고정점인 경우에 해당하고, 이 항목은 p 에서의 미분가능만 가정하며 끝점도 허락한다. 출처는 평균값 정리와 국소 역함수로 증명하고, 이 항목은 차분몫의 극한으로 직접 증명한다. (2)의 뒷부분(연속이면 끌어당기지 않는다)의 증명은 이 사이트가 썼다. 끌어당긴다는 말의 뜻은 출처와 같다. 밀어낸다는 말은 다르다. 출처는 가까운 모든 점에 p 로 거슬러 가는 과거의 점들이 있다는 것으로 정하고, 이 항목은 앞으로 반복하면 일정한 거리 밖으로 나간다는 것으로 정한다. 출처는 자기 정의에서 U 의 모든 점이 언젠가 U 를 떠난다고 덧붙인다. 예시의 로지스틱 꼴 함수 4x(1 − x) 에서 0 이 밀어내는 고정점이라는 것과 0 으로 돌아오는 점이 있다는 것은 출처 Problem 10.5 와 같은 물음을 다룬다."
  - ref: dionne-numerical-analysis
    loc: "부록 Qualitative Study, discrete_dyn.tex:213–251"
    checked: original
    note: "출처는 |f′(p)| < 1 이면 'asymptotically stable' 이고, |f′(p)| > 1 이면 p 를 품는 열린구간 I 가 있어 I 의 p 가 아닌 모든 점이 언젠가 I 밖으로 나간다고 진술한다(222–230행). (1)과 (2)의 앞부분이 같은 말이고, 이 항목의 밀어낸다는 정의는 이 결론의 꼴이다. 출처는 고정점 정리의 증명과 비슷하다고만 적는다. 출처의 'attracting', 'repelling' 은 미분계수의 절댓값으로 정한 이름이다(232–241행)."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
proof: full
---

:::statement
반복 $f^n$과 고정점은 [[iterates-of-a-map|함수의 반복과 궤도]]의 것이고, 구간은 [[interval]], 미분가능과 미분계수 $f'(p)$는 [[derivative|미분계수]]의 것이다. $I$가 구간이고 $f : I \to I$가 함수이며 $p \in I$가 $f$의 고정점이라 하자. $p$는 $I$의 끝점이어도 되고, $f$의 연속은 필요한 곳에서만 가정한다. "$f^n(x)$가 $p$로 수렴한다"는 $n$번째 항이 $f^n(x)$인 실수열이 $p$로 [[limit-of-sequence|수렴한다]]는 뜻이다.

**끌어당긴다.** $p$가 **끌어당기는 고정점**(attracting fixed point)인 것은 정확히, 양의 실수 $\delta$가 있어 $|x - p| < \delta$인 모든 $x \in I$에서 $f^n(x)$가 $p$로 수렴할 때이다.

**밀어낸다.** $p$가 **밀어내는 고정점**(repelling fixed point)인 것은 정확히, 양의 실수 $\delta$가 있어 $0 < |x - p| < \delta$인 모든 $x \in I$에 대하여 $|f^n(x) - p| \ge \delta$인 자연수 $n$이 있을 때이다.

다음이 성립한다. (1)–(3)에서 $f$는 $p$에서 미분가능하다.

1. (미분계수의 절댓값이 $1$보다 작을 때) $|f'(p)| < k < 1$이면, 양의 실수 $\delta$가 있어 $|x - p| < \delta$인 모든 $x \in I$와 $0$ 이상인 모든 정수 $n$에서
   $$
   |f^n(x) - p| \le k^n\,|x - p|
   $$
   이다. 따라서 $|f'(p)| < 1$이면 $p$는 끌어당기는 고정점이다. 이때 $p$는 밀어내는 고정점이 아니다.
2. (미분계수의 절댓값이 $1$보다 클 때) $|f'(p)| > 1$이면 $p$는 밀어내는 고정점이다. 이때 $f$가 연속이면 $p$는 끌어당기는 고정점이 아니다.
3. (미분계수의 절댓값이 $1$일 때) $|f'(p)| = 1$이면 $f'(p)$만으로는 어느 쪽인지 정해지지 않는다. $I = \{x \in \mathbb{R} : -1 \le x \le 1\}$ 위의 $x - x^3$, $\mathbb{R}$ 위의 $x + x^3$과 $x$는 모두 고정점 $0$에서 미분계수가 $1$인데, $0$은 차례로 끌어당기는 고정점이고, 밀어내는 고정점이고, 둘 다 아니다. 세 함수에 $-1$을 곱하면 $0$에서 미분계수가 $-1$이고 결론이 차례로 같은 세 예가 된다.
:::

:::english
The iterates $f^n$ and fixed points are as in the entry on iterates and orbits of a map; intervals, differentiability and the derivative $f'(p)$ are as in their entries. Let $I$ be an interval, $f : I \to I$ a function, and $p \in I$ a fixed point of $f$. The point $p$ may be an endpoint of $I$, and continuity of $f$ is assumed only where needed. "$f^n(x)$ converges to $p$" means that the sequence of real numbers whose $n$th term is $f^n(x)$ converges to $p$.

**Attracting.** The point $p$ is an **attracting fixed point** exactly when there is a positive real number $\delta$ such that $f^n(x)$ converges to $p$ for every $x \in I$ with $|x - p| < \delta$.

**Repelling.** The point $p$ is a **repelling fixed point** exactly when there is a positive real number $\delta$ such that for every $x \in I$ with $0 < |x - p| < \delta$ there is a natural number $n$ with $|f^n(x) - p| \ge \delta$.

The following hold. In (1)–(3), $f$ is differentiable at $p$.

1. (When the absolute value of the derivative is less than $1$) If $|f'(p)| < k < 1$, there is a positive real number $\delta$ such that
   $$
   |f^n(x) - p| \le k^n\,|x - p|
   $$
   for every $x \in I$ with $|x - p| < \delta$ and every integer $n \ge 0$. Hence if $|f'(p)| < 1$, then $p$ is an attracting fixed point. In this case $p$ is not a repelling fixed point.
2. (When the absolute value of the derivative is greater than $1$) If $|f'(p)| > 1$, then $p$ is a repelling fixed point. In this case, if $f$ is continuous, $p$ is not an attracting fixed point.
3. (When the absolute value of the derivative is $1$) If $|f'(p)| = 1$, then $f'(p)$ alone does not decide which case occurs. The functions $x - x^3$ on $I = \{x \in \mathbb{R} : -1 \le x \le 1\}$, and $x + x^3$ and $x$ on $\mathbb{R}$, all have derivative $1$ at the fixed point $0$, and $0$ is, respectively, an attracting fixed point, a repelling fixed point, and neither. Multiplying the three functions by $-1$ gives three examples with derivative $-1$ at $0$ and with the same three conclusions.
:::

## 직관

고정점 가까이에서 $f$는 거의 일차함수처럼 움직입니다. $p$에서 $x - p$만큼 떨어진 점은 $f$를 거치면 대략 $f'(p)(x - p)$만큼 떨어진 점이 됩니다. 떨어진 거리가 한 번에 $|f'(p)|$배쯤 되는 셈이니, 이 배율이 $1$보다 작으면 거리가 줄기를 되풀이하고 $1$보다 크면 늘기를 되풀이합니다. $f'(p)$의 부호는 방향만 정합니다. 음수이면 $p$의 왼쪽과 오른쪽을 번갈아 오갑니다.

"대략"이라고 한 오차를 다스리는 방법이 배율에 여유를 두는 것입니다. (1)에서 $f'(p)$ 대신 조금 큰 $k < 1$을 쓰면, $p$에 충분히 가까운 곳에서는 오차까지 합해도 거리가 $k$배 이하가 됩니다. 한 번 가까이 있으면 다음에도 가까이 있으므로 같은 어림을 끝없이 되풀이할 수 있습니다.

(2)에서는 사정이 다릅니다. 거리가 늘어나면 점이 $p$ 가까이를 벗어나고, 벗어난 뒤에는 어림이 더는 맞지 않습니다. 그래서 "밀어낸다"는 $p$에서 영영 멀어진다는 뜻이 아니라 한 번은 $\delta$ 밖으로 나간다는 뜻입니다. 나간 점이 나중에 되돌아오거나 정확히 $p$에 떨어지는 일도 있습니다.

배율이 정확히 $1$이면 일차 어림이 거리를 줄이지도 늘리지도 않으므로, 버려 두었던 오차가 승부를 가릅니다. (3)의 $-x^3$은 조금씩 안쪽으로, $+x^3$은 조금씩 바깥쪽으로 밉니다.

## 증명

:::proof
**1의 증명.** $|f'(p)| < k < 1$이라 하고 $\varepsilon = k - |f'(p)| > 0$이라 하자. 차분몫 $q(x) = (f(x) - p)(x - p)^{-1}$은 $p$에서 $f'(p)$로 수렴하므로($f(p) = p$), 양의 실수 $\delta$가 있어 $0 < |x - p| < \delta$인 모든 $x \in I$에서 $|q(x) - f'(p)| < \varepsilon$이다. 이런 $x$에서 [[triangle-inequality|삼각부등식]]에 의해 $|q(x)| \le |f'(p)| + |q(x) - f'(p)| < k$이므로
$$
\begin{aligned}
|f(x) - p| &= |q(x)|\,|x - p| \\
&\le k\,|x - p|
\end{aligned}
$$
이고, $x = p$에서도 양변이 $0$이다. $|x - p| < \delta$라 하고 $|f^n(x) - p| \le k^n|x - p|$라 하자($n = 0$에서는 등식이다). $0 < k < 1$이므로 [[power-of-a-real-number]]의 (6)에 의해 $k^n \le 1$이고 $|f^n(x) - p| < \delta$이다. 따라서 $f^n(x)$에 위의 부등식을 쓰면 $|f^{n+1}(x) - p| \le k\,|f^n(x) - p| \le k^{n+1}|x - p|$이다. 귀납법에 의해 어림이 성립한다.

$|f'(p)| < 1$이면 $k = \dfrac{|f'(p)| + 1}{2}$로 두어 위를 쓴다. $0 < k < 1$이므로 [[geometric-sequence-limit]]의 (1)과 [[limit-of-sum-and-product]]의 (5)에 의해 $k^n|x - p|$는 $0$으로 수렴하고, [[comparison-with-null-sequence|0으로 가는 수열과의 비교]]의 (3)에 의해 $f^n(x)$는 $p$로 수렴한다. 따라서 $p$는 끌어당긴다.

$\delta'$을 아무 양의 실수라 하자. $I$는 구간이므로 $p$와 다른 점 $z$를 갖고, $0 < t \le 1$인 실수 $t$에 대하여 $p + t(z - p)$는 $z$이거나 $p$와 $z$ 사이에 있으므로 $I$의 원소이다. $t$를 충분히 작게 잡으면 $x = p + t(z - p)$는 $0 < |x - p| < \min\{\delta, \delta'\}$을 만족하고, 모든 자연수 $n$에서 $|f^n(x) - p| \le |x - p| < \delta'$이다. 곧 $\delta'$은 밀어낸다는 조건을 만족하지 않는다. $\delta'$은 임의였으므로 $p$는 밀어내는 고정점이 아니다.

**2의 증명.** $k = \dfrac{1 + |f'(p)|}{2}$라 하면 $1 < k < |f'(p)|$이다. $\varepsilon = |f'(p)| - k$에 대하여 양의 실수 $\delta$가 있어 $0 < |x - p| < \delta$인 모든 $x \in I$에서 $|q(x) - f'(p)| < \varepsilon$이고, 이때 삼각부등식에 의해 $|q(x)| \ge |f'(p)| - |q(x) - f'(p)| > k$이다. 따라서
$$
|f(x) - p| \ge k\,|x - p|
$$
이다. $0 < |x - p| < \delta$인 $x \in I$에 대하여 모든 자연수 $n$에서 $|f^n(x) - p| < \delta$라고 가정하자. 그러면 귀납법에 의해 모든 $n \ge 0$에서 $|f^n(x) - p| \ge k^n|x - p| > 0$이다. 실제로 $n$에서 성립하면 $0 < |f^n(x) - p| < \delta$이므로 위의 부등식을 $f^n(x)$에 쓸 수 있다. 따라서 모든 자연수 $n$에서 $k^n < \delta\,|x - p|^{-1}$이 되어, $k > 1$일 때 $n$번째 항이 $k^n$인 수열이 유계가 아니라는 [[geometric-sequence-limit]]의 (3)에 어긋난다. 그러므로 $|f^n(x) - p| \ge \delta$인 자연수 $n$이 있고 $p$는 밀어낸다.

이제 $f$가 연속이라 하고, $p$가 끌어당기는 고정점이기도 하다고 가정하여 모순을 이끌어 낸다. $F = f^2$이라 하자. $F$는 연속이고 $F(p) = p$이며, [[chain-rule|연쇄법칙]]에 의해 $F'(p) = f'(p)f'(p) > 1$이다. $f^n(x)$가 $p$로 수렴하면 그 부분수열인 $F^n(x) = f^{2n}(x)$도 $p$로 수렴한다. $1 < k < F'(p)$인 $k$를 잡으면, 앞에서처럼 양의 실수 $\delta$가 있어 $0 < |x - p| < \delta$인 모든 $x \in I$에서 $F$의 차분몫이 $k$보다 크고 $F^n(x)$가 $p$로 수렴한다. $I$는 구간이므로 $p$보다 큰 점이나 작은 점을 갖는다. 큰 점을 갖는 경우를 다룬다. 작은 점을 갖는 경우는 아래의 부등호를 모두 뒤집으면 된다.

(가) $p < w < p + \delta$이고 $w \in I$이면 $F(w) - p > k(w - p) > w - p$이므로 $F(w) > w$이다.

(나) $p < x_0 < p + \delta$인 $x_0 \in I$를 하나 고정하고 $y_n = F^n(x_0)$라 하자. $(y_n)$은 $p$로 수렴하므로, $n \ge M$인 모든 $n$에서 $|y_n - p| < \delta$인 자연수 $M$이 있다. $y_M \ne p$이면 귀납법에 의해 $n \ge 0$에서 $|y_{M+n} - p| \ge k^n|y_M - p|$이고, 왼쪽은 늘 $\delta$보다 작으므로 앞 문단과 같은 모순이 생긴다. 따라서 $y_M = p$, 곧 $F^M(x_0) = p$이다.

(다) $G = F^M$은 연속이고 $G(p) = p$이다. $0 \le i \le M - 1$인 정수 $i$마다 $F^i$는 $p$에서 연속이고 $F^i(p) = p$이므로, $p$에 충분히 가까운 모든 $w \in I$에서 $|F^i(w) - p| < \delta$이다. 이런 $i$는 유한 개이므로 모두에 통하는 $w$를 $p < w < x_0$에서 잡을 수 있다. (가)를 차례로 쓰면 $w < F(w) < F^2(w) < \dots < F^M(w)$, 곧 $G(w) > w$이다. 한편 $G(x_0) = p < x_0$이다. 연속함수 $G(x) - x$는 $w$에서 양수이고 $x_0$에서 음수이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 $w < c < x_0$이고 $G(c) = c$인 $c$가 있다.

그러면 모든 자연수 $j$에서 $F^{jM}(c) = c \ne p$이다. $0 < |c - p| < \delta$이므로 $F^n(c)$는 $p$로 수렴해야 하지만, $|F^n(c) - p| = |c - p|$인 $n$이 얼마든지 크게 있으므로 수렴하지 않는다. 이 모순으로 $p$는 끌어당기는 고정점이 아니다.

**3의 증명.** [[derivative-rules|미분법의 규칙]]과 [[derivative-of-power|거듭제곱의 미분]]에 의해 세 함수의 $0$에서의 미분계수는 $1 - 3 \cdot 0^2 = 1$, $1 + 3 \cdot 0^2 = 1$, $1$이다.

$f(x) = x - x^3 = x(1 - x^2)$라 하자. $|x| \le 1$이면 $0 \le 1 - x^2 \le 1$이므로 $|f(x)| = |x|(1 - x^2) \le |x| \le 1$이다. 따라서 $f$는 $I$에서 $I$로 가고, $x \in I$이면 $n$번째 항이 $|f^n(x)|$인 수열은 단조감소이고 아래로 유계이므로 [[monotone-convergence-theorem|단조수렴정리]]에 의해 어떤 $L$로 수렴하며 $0 \le L \le 1$이다. $|f^{n+1}(x)| = |f^n(x)| - |f^n(x)|^3$이므로 [[limit-of-sum-and-product]]의 (2), (6)에 의해 $L = L - L^3$이고 $L = 0$이다. 따라서 $f^n(x)$는 $0$으로 수렴하고 $0$은 끌어당긴다.

$g(x) = x + x^3 = x(1 + x^2)$라 하자. $x \ne 0$이면 $c = 1 + x^2 > 1$이다. $|g(y)| = |y|(1 + y^2)$이므로 $|y| \ge |x|$이면 $|g(y)| \ge c|y| \ge |x|$이고, 귀납법에 의해 $|g^n(x)| \ge c^n|x|$이다. $c > 1$이므로 이 값은 유계가 아니고, $|g^n(x)| \ge 1$인 자연수 $n$이 있다. 곧 $\delta = 1$로 두면 $0$은 밀어낸다.

$h(x) = x$에서는 $h^n(x) = x$이다. $x \ne 0$이면 $h^n(x)$는 $0$으로 수렴하지 않으므로 $0$은 끌어당기지 않고, 어떤 $\delta > 0$에 대해서도 $x = \frac{\delta}{2}$는 $|h^n(x)| = \frac{\delta}{2} < \delta$를 만족하므로 밀어내지 않는다.

세 함수를 $f$로 쓰고 $F(x) = -f(x)$라 하자. $F'(0) = -1$이고 $F$도 같은 구간에서 자신으로 간다. 세 함수는 모두 $f(-x) = -f(x)$를 만족하므로 $|f(x)|$는 $|x|$로 정해지고, 귀납법에 의해 모든 $n$에서 $|F^n(x)| = |f^n(x)|$이다. $0$으로 수렴하는지와 $0$에서의 거리가 $\delta$ 이상이 되는지는 이 절댓값만으로 정해지므로 결론이 $f$에서와 같다.
:::

## 예시와 반례

:::example[제곱하는 함수의 두 고정점]
$f(x) = x^2$으로 정한 $f : \mathbb{R} \to \mathbb{R}$의 고정점은 $x^2 = x$의 해 $0$과 $1$입니다. $f'(x) = 2x$이므로 $f'(0) = 0$, $f'(1) = 2$입니다. (1)에 의해 $0$은 끌어당기고 (2)에 의해 $1$은 밀어냅니다. 실제로 $f^n(x) = x^{2^n}$이어서 $|x| < 1$이면 $0$으로 갑니다. $1$보다 조금 작은 점은 $0$으로 끌려가고 조금 큰 점은 끝없이 커집니다. $1$ 가까이에서 출발했지만 한 번도 거리 $\frac12$을 벗어나지 않는 점은 $1$뿐입니다.
:::

:::example[부호가 음수인 배율]
$f(x) = 1 - \dfrac{x}{2}$로 정한 $f : \mathbb{R} \to \mathbb{R}$의 고정점은 $p = \frac23$이고 $f'(p) = -\frac12$입니다. $f(x) - p = -\frac12(x - p)$이므로 $f^n(x) - p = \left(-\frac12\right)^n(x - p)$이고, $p$는 끌어당깁니다. $x = 0$에서 출발하면 $1$, $\frac12$, $\frac34$, $\frac58$로 $\frac23$의 양쪽을 번갈아 오가며 다가갑니다.
:::

:::counterexample[밀려났다가 고정점에 정확히 떨어지는 점]
$f(x) = 4x(1 - x)$로 정한 $f : [0, 1] \to [0, 1]$에서 $f'(x) = 4 - 8x$이므로 $f'(0) = 4$이고 $0$은 밀어내는 고정점입니다. 그러나 $f\left(\frac12\right) = 1$이고 $f(1) = 0$이므로 $n \ge 2$이면 $f^n\left(\frac12\right) = 0$입니다. $\frac12$보다 $0$에 가까운 곳에도 이런 점이 있습니다. $a = \dfrac{2 - \sqrt2}{4}$이면 $f(a) = \frac12$이므로 세 번 만에 $0$에 닿습니다. 밀어내는 고정점이라고 해서 다른 점의 반복이 그 점으로 수렴하지 않는 것은 아닙니다.
:::

:::counterexample[연속이 아니어서 끌어당기면서 밀어내는 고정점]
$f : \mathbb{R} \to \mathbb{R}$를 $0 < |x| < 1$이면 $f(x) = 1$, 그 밖의 $x$에서 $f(x) = 0$으로 정합니다. $0$은 고정점입니다. $0 < |x| < 1$이면 $f(x) = 1$, $f^2(x) = f(1) = 0$이므로 $n \ge 2$에서 $f^n(x) = 0$이고, $0$은 끌어당깁니다. 그런데 $|f(x) - 0| = 1$이므로 $\delta = 1$로 두면 $0$은 밀어내기도 합니다. $f$는 $0$에서 연속이 아니고, 따라서 미분가능하지도 않아 (1)과 (2)를 쓸 수 없습니다.
:::

## 확인 질문

:::check[x의 3분의 1과 역수의 합]
$I = \{x \in \mathbb{R} : x > 0\}$ 위의 $f(x) = \dfrac{x}{3} + \dfrac{1}{x}$에서 고정점을 구하고, 끌어당기는지 밀어내는지 판정해 보세요.

---

$x = \frac{x}{3} + \frac1x$이면 $\frac23x^2 = 1$이므로 $I$에 있는 고정점은 $p = \sqrt{\frac32}$ 하나입니다. $f'(x) = \frac13 - \frac{1}{x^2}$이므로 $f'(p) = \frac13 - \frac23 = -\frac13$입니다. $|f'(p)| < 1$이므로 (1)에 의해 끌어당깁니다.
:::

:::check[미분계수가 −1 인 고정점]
$\mathbb{R}$ 위의 $f(x) = -x$에서 고정점 $0$은 끌어당길까요, 밀어낼까요?

---

$f'(0) = -1$이므로 (1), (2)로는 알 수 없습니다. 직접 보면 $|f^n(x)| = |x|$이므로 $x \ne 0$인 점은 $0$으로 수렴하지도 않고 $0$에서 더 멀어지지도 않습니다. $0$은 끌어당기지도 밀어내지도 않습니다. $0$이 아닌 점은 모두 주기 $2$인 점입니다.
:::
