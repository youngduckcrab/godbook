---
title: 끌어당기는 주기 궤도와 곱셈인자
title_en: Attracting Periodic Orbits and Multipliers
aliases: [끌어당기는 주기 궤도, 밀어내는 주기 궤도, 곱셈인자, multiplier, attracting periodic orbit, repelling periodic orbit]
kind: theorem
field: dynamical-systems
msc: ["37E05", "37C25", "26A18"]
level: undergrad
summary: 주기 n인 점의 궤도를 따라 미분계수를 모두 곱한 수를 그 주기 궤도의 곱셈인자라 한다. 이 수는 궤도의 어느 점에서 시작해도 같은 fⁿ 의 미분계수이고, 절댓값이 1 보다 작으면 주기 궤도가 끌어당기며 1 보다 크면 밀어낸다는 것을 증명한다.
requires: [function, mathematical-induction, division-theorem, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, power-of-a-real-number, square-root-exists, finite-sum-of-vectors, finite-product-of-reals, sequence, limit-of-sequence, interval, real-valued-function, continuous-function, composition-of-continuous-functions, continuity-of-sum-and-product, continuity-preserves-convergence, convergence-in-metric-spaces, continuity-agrees-with-analysis, derivative, derivative-rules, derivative-of-power, chain-rule, differentiable-implies-continuous, iterates-of-a-map, periodic-point-of-a-map, attracting-and-repelling-fixed-points]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "10.2절 Fixed and periodic points, 'attracting' 과 'repelling' 의 정의와 그 아래 문단, Theorem 10.1 (p.283), (10.17) (p.284); 11.1절 Period doubling, (11.6) 아래 문단 (p.293)"
    checked: original
    note: "출처 Theorem 10.1 은 ℝⁿ 의 열린집합 위의 연속미분가능한 함수의 주기점을 미분의 고윳값으로 판정하고, (10.17)에서 연쇄법칙으로 fⁿ 의 미분을 궤도를 따라 곱한 것으로 적는다. (1), (3), (4)의 판정은 그 n = 1 차원 경우이고 가정은 궤도의 점에서의 미분가능뿐이다. 출처는 주기 궤도의 한 점이 끌어당기면(밀어내면) 나머지 점도 그렇다는 것을 보이라고 독자에게 맡긴다. (5)가 끌어당기는 쪽이다. 밀어낸다는 말의 정의가 출처와 달라서, 이 항목은 모든 점이 밀어낼 때를 밀어내는 주기 궤도라 한다. 출처는 'multipliers' 를 주기 선형계의 플로케 이론(p.93)에서 다른 것의 이름으로 쓴다."
  - ref: dionne-numerical-analysis
    loc: "부록 Elementary Concepts of Discrete Dynamical Systems, discrete_dyn.tex:165–203; Qualitative Study, discrete_dyn.tex:255–279"
    checked: original
    note: "출처는 연속인 역함수가 있는 연속함수에서 주기 궤도의 안정성이 궤도의 어느 점으로 보아도 같다는 것을 증명한다(173–203행). (5)와 닮은 물음이고, 이 항목은 역함수를 가정하지 않는다. 출처는 고정점의 판정을 f 의 n 번 반복에 써서 주기점을 판정하고(261–266행), μ = 3.4 인 로지스틱 사상의 주기 2 인 점을 예로 든다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
proof: full
---

:::statement
반복 $f^n$과 궤도는 [[iterates-of-a-map|함수의 반복과 궤도]], 주기 $n$인 점(가장 작은 주기가 $n$인 점)과 주기 궤도는 [[periodic-point-of-a-map|주기점과 가장 작은 주기]], 끌어당기는 고정점과 밀어내는 고정점은 [[attracting-and-repelling-fixed-points|끌어당기는 고정점과 밀어내는 고정점]]의 것이다. 실수의 열의 곱은 [[finite-product-of-reals|실수의 유한 곱]]의 것이고 빈 곱은 $1$이다. $I$가 구간이고 $f : I \to I$가 함수라 하자.

**끌어당기는 주기 궤도와 밀어내는 주기 궤도.** $O$가 $f$의 주기 $n$인 주기 궤도라 하자. $O$의 모든 점은 $f^n$의 고정점이다. $O$가 **끌어당기는 주기 궤도**(attracting periodic orbit)인 것은 정확히 $O$의 모든 점이 $f^n$의 끌어당기는 고정점일 때이고, **밀어내는 주기 궤도**(repelling periodic orbit)인 것은 정확히 $O$의 모든 점이 $f^n$의 밀어내는 고정점일 때이다.

다음이 성립한다.

1. (반복의 미분계수) $x \in I$이고 $k \ge 0$이 정수이며, $0 \le i \le k - 1$인 모든 정수 $i$에서 $f$가 $f^i(x)$에서 미분가능하면, $f^k$는 $x$에서 미분가능하고
   $$
   \begin{aligned}
   &(f^k)'(x) \\
   &= f'(x)\,f'(f(x)) \\
   &\quad \cdots f'(f^{k-1}(x))
   \end{aligned}
   $$
   이다.
2. (곱셈인자) $x$가 $f$의 주기 $n$인 점이고 $f$가 $x$의 궤도 $O$의 모든 점에서 미분가능하면, $O$의 모든 점 $y$에서 $(f^n)'(y)$는 같은 수이다. 이 수, 곧
   $$
   f'(x)\,f'(f(x)) \cdots f'(f^{n-1}(x))
   $$
   를 $O$의 **곱셈인자**(multiplier)라 한다. $n = 1$이면 곱셈인자는 $f'(x)$이다.
3. (끌어당기는 판정) (2)에서 곱셈인자의 절댓값이 $1$보다 작으면 $O$는 끌어당기는 주기 궤도이다. 이때 양의 실수 $\delta$가 있어, $|y - x| < \delta$인 모든 $y \in I$에서 $m$번째 항이 $|f^m(y) - f^m(x)|$인 수열이 $0$으로 수렴한다.
4. (밀어내는 판정) (2)에서 곱셈인자의 절댓값이 $1$보다 크면 $O$는 밀어내는 주기 궤도이다.
5. (한 점으로 충분한 경우) $f$가 연속이고 주기 $n$인 주기 궤도 $O$의 어떤 점이 $f^n$의 끌어당기는 고정점이면 $O$는 끌어당기는 주기 궤도이다.
:::

:::english
The iterates $f^n$ and orbits are as in the entry on iterates and orbits of a map; points of period $n$ (points whose least period is $n$) and periodic orbits are as in the entry on periodic points and least periods; attracting and repelling fixed points are as in the entry of that name. Products of sequences of real numbers are finite products of reals, and the empty product is $1$. Let $I$ be an interval and $f : I \to I$ a function.

**Attracting and repelling periodic orbits.** Let $O$ be a periodic orbit of period $n$ of $f$. Every point of $O$ is a fixed point of $f^n$. The orbit $O$ is an **attracting periodic orbit** exactly when every point of $O$ is an attracting fixed point of $f^n$, and a **repelling periodic orbit** exactly when every point of $O$ is a repelling fixed point of $f^n$.

The following hold.

1. (The derivative of an iterate) If $x \in I$, $k \ge 0$ is an integer, and $f$ is differentiable at $f^i(x)$ for every integer $i$ with $0 \le i \le k - 1$, then $f^k$ is differentiable at $x$ and
   $$
   \begin{aligned}
   &(f^k)'(x) \\
   &= f'(x)\,f'(f(x)) \\
   &\quad \cdots f'(f^{k-1}(x)).
   \end{aligned}
   $$
2. (Multipliers) If $x$ is a point of period $n$ of $f$ and $f$ is differentiable at every point of the orbit $O$ of $x$, then $(f^n)'(y)$ is the same number for every point $y$ of $O$. This number,
   $$
   f'(x)\,f'(f(x)) \cdots f'(f^{n-1}(x)),
   $$
   is called the **multiplier** of $O$. If $n = 1$, the multiplier is $f'(x)$.
3. (Test for attraction) If in (2) the absolute value of the multiplier is less than $1$, then $O$ is an attracting periodic orbit. In this case there is a positive real number $\delta$ such that, for every $y \in I$ with $|y - x| < \delta$, the sequence whose $m$th term is $|f^m(y) - f^m(x)|$ converges to $0$.
4. (Test for repulsion) If in (2) the absolute value of the multiplier is greater than $1$, then $O$ is a repelling periodic orbit.
5. (When one point suffices) If $f$ is continuous and some point of a periodic orbit $O$ of period $n$ is an attracting fixed point of $f^n$, then $O$ is an attracting periodic orbit.
:::

## 직관

주기 궤도는 $f^n$으로 보면 고정점들입니다. 그래서 새로운 판정을 만들 필요 없이 $f^n$에 고정점의 판정을 쓰면 됩니다. 필요한 것은 $f^n$의 미분계수이고, 그것은 연쇄법칙이 알려 줍니다. 궤도를 한 바퀴 도는 동안 작은 어긋남이 첫 점에서 $f'(x)$배, 다음 점에서 $f'(f(x))$배로 차례로 바뀌므로 한 바퀴의 배율은 그 곱입니다.

곱셈인자가 궤도의 어느 점에서 재어도 같은 까닭도 여기서 보입니다. 출발점을 바꾸면 곱하는 차례만 한 칸 밀릴 뿐 곱하는 수들은 그대로입니다. 한 점에서 배율이 크더라도 다른 점에서 충분히 작으면 한 바퀴의 배율은 $1$보다 작을 수 있습니다. 끌어당기는 궤도의 모든 점에서 $|f'|$이 $1$보다 작아야 하는 것은 아닙니다.

(3)의 뒷부분은 가까운 점 $y$가 궤도에 다가갈 뿐 아니라 박자까지 맞춘다는 말입니다. $m$번째에 $f^m(y)$는 바로 그때의 $f^m(x)$ 가까이에 있습니다.

(5)에서 한 점의 끌어당김이 다른 점으로 옮겨 가는 것은, 다른 점 가까이에서 출발해도 몇 걸음 뒤에 그 한 점 가까이를 지나기 때문입니다. 밀어내는 쪽에는 같은 논법이 통하지 않습니다. 지나는 길에 서로 다른 점들이 한 점으로 합쳐질 수 있어서입니다(아래 반례).

## 증명

:::proof
$f^i(x)$를 $x_i$로 쓴다. $O$의 모든 점이 $f^n$의 고정점이라는 것은 [[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 (2)에 의한다.

**1의 증명.** $k$에 대한 귀납법을 쓴다. $k = 0$이면 $f^0$은 항등함수이고 [[derivative]]의 (1)에 의해 미분계수는 $1$, 곧 빈 곱이다. $k$에서 성립하고 $f$가 $x_0, \dots, x_k$에서 미분가능하다고 하자. $f^{k+1} = f \circ f^k$이고 $f^k(x) = x_k$이므로 [[chain-rule|연쇄법칙]]의 (1)에 의해 $(f^{k+1})'(x) = f'(x_k)\,(f^k)'(x)$이다. 귀납 가정과 [[finite-product-of-reals|실수의 유한 곱]]의 (1)에 의해 이것은 $f'(x_0) \cdots f'(x_k)$이다.

**2의 증명.** (1)에 의해 $(f^n)'(x) = f'(x_0) \cdots f'(x_{n-1})$이다. $x_1$의 궤도도 $O$이고 $x_n = x_0$이므로, (1)을 $x_1$에 쓰면
$$
\begin{aligned}
&(f^n)'(x_1) \\
&= f'(x_1) \cdots f'(x_{n-1})\,f'(x_0) \\
&= f'(x_0)\,f'(x_1) \cdots f'(x_{n-1}) \\
&= (f^n)'(x_0)
\end{aligned}
$$
이다. 둘째 등호는 실수의 유한 곱의 (1), (2)와 곱셈의 교환법칙에 의한다($n = 1$이면 $x_1 = x_0$이다). 같은 것을 $x_1, x_2, \dots$에 되풀이하면 모든 $i$에서 $(f^n)'(x_i) = (f^n)'(x_0)$이다.

**3의 증명.** $O$의 모든 점은 $f^n$의 고정점이고 그 점에서 $f^n$의 미분계수는 곱셈인자이다. [[attracting-and-repelling-fixed-points|끌어당기는 고정점과 밀어내는 고정점]]의 (1)을 $f^n$에 쓰면 $O$의 모든 점은 $f^n$의 끌어당기는 고정점이다. 곧 $O$는 끌어당기는 주기 궤도이다.

$x$가 $f^n$의 끌어당기는 고정점이므로 양의 실수 $\delta$가 있어 $|y - x| < \delta$인 모든 $y \in I$에서 $f^{nj}(y)$가 $j$가 커질 때 $x$로 수렴한다. 이런 $y$를 고정하고 $\varepsilon$을 양의 실수라 하자. $0 \le r \le n - 1$인 정수 $r$마다 $f^r$은 (1)에 의해 $x$에서 미분가능하고, 따라서 [[differentiable-implies-continuous|미분가능한 함수의 연속]]의 (1)에 의해 $x$에서 연속이다. 유한 개의 $r$에 대한 $\delta$ 가운데 가장 작은 것을 잡으면, 양의 실수 $\eta$가 있어 $|z - x| < \eta$인 모든 $z \in I$와 모든 $r$에서 $|f^r(z) - f^r(x)| < \varepsilon$이다. $j \ge J$이면 $|f^{nj}(y) - x| < \eta$인 자연수 $J$를 잡는다. $m \ge nJ$인 자연수 $m$을 [[division-theorem|나눗셈 정리]]로 $m = nj + r$, $0 \le r < n$으로 쓰면 $j \ge J$이다. $j < J$이면 $m < nj + n \le nJ$가 되기 때문이다. $f^m(x) = f^r(f^{nj}(x)) = f^r(x)$이므로
$$
\begin{aligned}
&|f^m(y) - f^m(x)| \\
&\quad = |f^r(f^{nj}(y)) - f^r(x)| < \varepsilon
\end{aligned}
$$
이다.

**4의 증명.** 같은 항목의 (2)를 $f^n$과 $O$의 각 점에 쓴다.

**5의 증명.** $x$를 $f^n$의 끌어당기는 고정점인 $O$의 점이라 하고, $\delta$를 $|z - x| < \delta$인 모든 $z \in I$에서 $(f^n)^j(z)$가 $x$로 수렴하는 양의 실수라 하자. $O$의 점은 $x_i$, $0 \le i \le n - 1$이다. $f^{n-i}(x_i) = x_n = x$이고 $f^{n-i}$는 연속이므로, 양의 실수 $\delta'$이 있어 $|y - x_i| < \delta'$인 모든 $y \in I$에서 $|f^{n-i}(y) - x| < \delta$이다. 이런 $y$에서 $z = f^{n-i}(y)$로 두면 $f^{nj}(z)$는 $x$로 수렴한다. $f^i$는 연속이므로 $f^i(f^{nj}(z))$는 $f^i(x) = x_i$로 수렴한다([[continuity-preserves-convergence|연속함수와 수렴]]의 (2). 구간 위의 두 뜻의 연속과 수렴은 [[continuity-agrees-with-analysis|구간 위의 두 가지 연속의 일치]]의 (2)와 [[convergence-in-metric-spaces|거리공간의 수렴]]의 (2)에 의해 같다). 그런데 $f^i(f^{nj}(z)) = f^{i + nj + n - i}(y) = (f^n)^{j+1}(y)$이다. 따라서 $(f^n)^j(y)$는 $x_i$로 수렴하고, $x_i$는 $f^n$의 끌어당기는 고정점이다.
:::

## 예시와 반례

:::example[곱셈인자가 0 인 주기 궤도]
$f(x) = x^2 - 1$로 정한 $f : \mathbb{R} \to \mathbb{R}$에서 $f(0) = -1$, $f(-1) = 0$이므로 $\{0, -1\}$은 주기 $2$인 주기 궤도입니다. $f'(x) = 2x$이므로 곱셈인자는 $f'(0)f'(-1) = 0 \cdot (-2) = 0$이고, (3)에 의해 이 궤도는 끌어당깁니다. $f'(-1) = -2$의 절댓값은 $1$보다 크지만 $0$에서의 배율이 이것을 누릅니다. $x = 0.1$에서 출발하면 $-0.99$, $-0.0199$, $-0.99960399$로 두 점에 번갈아 빠르게 다가갑니다.
:::

:::example[1 − 2x² 의 고정점과 주기 2인 궤도]
$f(x) = 1 - 2x^2$으로 정한 $f : [-1, 1] \to [-1, 1]$을 봅시다. $f'(x) = -4x$입니다. 고정점은 $2x^2 + x - 1 = (2x - 1)(x + 1) = 0$의 해 $\frac12$과 $-1$이고, 미분계수는 각각 $-2$와 $4$이므로 둘 다 밀어냅니다.

$f(x) = y$, $f(y) = x$이고 $x \ne y$이면 두 식을 빼서 $y - x = 2(y - x)(y + x)$, 곧 $x + y = \frac12$을 얻습니다. 이것을 $1 - 2x^2 = y$에 넣으면 $4x^2 - 2x - 1 = 0$이고 해는 $\dfrac{1 + \sqrt5}{4}$, $\dfrac{1 - \sqrt5}{4}$입니다. 두 수의 합은 $\frac12$이고 곱은 $-\frac14$입니다. 이 둘이 주기 $2$인 주기 궤도를 이루고, 곱셈인자는 $(-4x)(-4y) = 16xy = -4$이므로 (4)에 의해 밀어냅니다.
:::

:::counterexample[한 점만 밀어내는 고정점인 주기 궤도]
$f : \mathbb{R} \to \mathbb{R}$를 다음과 같이 정합니다.
$$
f(x) = \begin{cases} 1 + 2|x| & (x \le \frac14) \\ 3 - 6x & (\frac14 < x \le \frac12) \\ 0 & (\frac12 < x \le 1) \\ 2(x - 1) & (1 < x) \end{cases}
$$
이웃한 식의 값이 $\frac14$, $\frac12$, $1$에서 맞으므로 $f$는 연속이고, $f(0) = 1$, $f(1) = 0$입니다. $|x| \le \frac14$이면 $f(x) = 1 + 2|x|$이고 $f^2(x) = 4|x|$이므로 $0$은 $f^2$의 밀어내는 고정점입니다($\delta = \frac14$). 그러나 $\frac12 < y < 1$이면 $f(y) = 0$이고 $f^2(y) = 1$이므로, $1$ 바로 왼쪽의 점은 $f^2$에 의해 $1$로 옮겨집니다. 따라서 $1$은 $f^2$의 밀어내는 고정점이 아닙니다. (5)의 "끌어당기는"을 "밀어내는"으로 바꿀 수 없습니다. $f$는 $0$과 $1$에서 미분가능하지 않으므로 (4)와 어긋나지 않습니다.
:::

## 확인 질문

:::check[1 − x² 의 주기 2인 궤도]
$f(x) = 1 - x^2$으로 정한 $f : \mathbb{R} \to \mathbb{R}$에서 $\{0, 1\}$이 주기 궤도임을 보이고 곱셈인자를 구해 보세요. $-1$에서 출발하면 어떻게 될까요?

---

$f(0) = 1$이고 $f(1) = 0$이므로 주기 $2$인 주기 궤도입니다. $f'(x) = -2x$이므로 곱셈인자는 $f'(0)f'(1) = 0 \cdot (-2) = 0$이고, 이 궤도는 끌어당깁니다. $f(-1) = 0$이므로 $-1$은 한 번 만에 이 궤도에 들어갑니다. $-1$의 궤도는 유한집합 $\{-1, 0, 1\}$이지만 $-1$은 주기점이 아닙니다.
:::

:::check[미분계수가 −3/2 인 고정점과 두 번 반복]
$p$가 미분가능한 $f : I \to I$의 고정점이고 $f'(p) = -\frac32$입니다. $f^2$의 고정점으로서 $p$는 끌어당길까요, 밀어낼까요?

---

(1)에 의해 $(f^2)'(p) = f'(p)f'(p) = \frac94$이므로 $p$는 $f^2$의 고정점으로서도 밀어냅니다. $f$에서는 $p$ 가까이의 점이 $p$의 양쪽을 번갈아 오가며 멀어지고, $f^2$에서는 같은 쪽에 머물며 멀어집니다.
:::
