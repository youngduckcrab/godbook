---
title: 걸음을 줄인 뉴턴 방법
title_en: Damped Newton Method
aliases: [걸음을 줄인 뉴턴 방법, damped Newton method]
kind: theorem
field: optimization
msc: ["90C51", "49M15"]
level: undergrad
summary: 뉴턴 걸음을 1 + λ 로 나누어 옮기면(λ 는 뉴턴 감소량) 어디서 출발해도 점이 정의역을 벗어나지 않고 함수값이 걸음마다 λ − ln(1 + λ) 이상 줄어든다. 함수가 아래로 유계이면 정해진 걸음 수 안에 감소량이 1/4 이하가 되고, 거기서부터 온전한 뉴턴 걸음으로 바꾸면 최소점으로 이차로 수렴한다.
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, self-concordant-function, newton-decrement-and-quadratic-convergence, growth-of-self-concordant-functions, minimizers-of-closed-convex-functions, recursion-theorem, floor-function]
proof: full
sources:
  - ref: chewi-lectures-on-optimization
    loc: "13.1 Self-concordant analysis of Newton's method, Lemma 13.6 의 3 p.130, Theorem 13.8 p.132, 13.4 Convergence analysis, Lemma 13.16 의 증명 p.139"
    checked: original
    note: "출처가 분석하는 것은 뉴턴 걸음을 그대로 옮기는 반복이다. (3)은 Theorem 13.8 의 어림을 되풀이하고 Lemma 13.6 의 3 으로 거리를 옮긴 것이다. 걸음을 1 + dec(x) 로 나눈 반복에 대한 (1), (2)와 (4), (5)는 이 항목에서 증명을 새로 적은 것이다."
  - ref: bubeck-convex-optimization
    loc: "5.3.3 Self-concordant functions, Theorem 5.4 p.323 과 그 아래 문단 p.324"
    checked: original
    note: "감소량이 1/4 이하인 점에서 시작한 뉴턴 반복에서 감소량이 다음 걸음마다 제곱의 2 배 이하가 된다는 것이 여기에 있다. (3)의 첫 부등식은 그것을 풀어 쓴 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 [[norm-in-inner-product-space|노름]], [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $D \subseteq \mathbb{R}^n$은 공집합이 아닌 열린 볼록집합이고 $f : D \to \mathbb{R}$는 비퇴화 [[self-concordant-function|자기일치 함수]]이다. 뉴턴 걸음 $\operatorname{step}(x)$와 뉴턴 감소량 $\operatorname{dec}(x)$는 [[newton-decrement-and-quadratic-convergence|뉴턴 감소량과 이차 수렴]], $\eta(r) = r - \ln(1 + r)$ $(r \ge 0)$은 [[growth-of-self-concordant-functions|자기일치 함수의 어림]], 최소점은 [[minimizers-of-closed-convex-functions|닫힌 볼록함수의 최소점]]의 것이다. $f$가 아래로 유계라는 것은 모든 $y \in D$에서 $f(y) \ge m$인 실수 $m$이 있다는 뜻이다.

1. (한 걸음) $x \in D$이고 $\lambda = \operatorname{dec}(x)$이면
   $$
   x' = x + \frac{1}{1 + \lambda}\operatorname{step}(x)
   $$
   는 $D$의 점이고 $f(x') \le f(x) - \eta(\lambda)$이다. 따라서 $f$가 최소점 $x_*$를 가지면 모든 $x \in D$에서 $f(x) - f(x_*) \ge \eta(\operatorname{dec}(x))$이다.

$x_0 \in D$에서 시작하여 $0$ 이상인 모든 정수 $k$에서
$$
x_{k+1} = x_k + \frac{1}{1 + \operatorname{dec}(x_k)}\operatorname{step}(x_k)
$$
로 정한 점열을 $x_0$에서 시작하는 **걸음을 줄인 뉴턴 방법**(damped Newton method)이라 한다. (1)에 의해 모든 $x_k$가 $D$에 있으므로 점열이 정해진다.

2. (**걸음의 수**) 모든 $y \in D$에서 $f(y) \ge m$이고 $\delta$가 양수이면
   $$
   0 \le k \le \frac{f(x_0) - m}{\eta(\delta)}
   $$
   인 정수 $k$ 가운데 $\operatorname{dec}(x_k) \le \delta$인 것이 있다. 특히 $\operatorname{dec}(x_k) \le \tfrac{1}{4}$이고 $0 \le k \le 40(f(x_0) - m)$인 정수 $k$와, $\operatorname{dec}(x_k) \le \tfrac{1}{8}$이고 $0 \le k \le 144(f(x_0) - m)$인 정수 $k$가 있다.
3. (**온전한 걸음으로 바꾸기**) $y_0 \in D$이고 $\operatorname{dec}(y_0) \le \tfrac{1}{4}$이면, $0$ 이상인 모든 정수 $j$에서 $y_{j+1} = y_j + \operatorname{step}(y_j)$로 정한 점열은 모든 항이 $D$에 있고, $f$는 최소점 $x_*$를 정확히 하나 갖는다. $0$ 이상인 모든 정수 $j$에서
   $$
   \begin{aligned}
   \operatorname{dec}(y_j) &\le \frac{1}{2}\left(\frac{1}{2}\right)^{2^j}, \\
   \lVert y_j - x_* \rVert_{x_*} &\le \left(\frac{1}{2}\right)^{2^j}, \\
   f(y_j) - f(x_*) &\le \frac{1}{6}\left(\frac{1}{4}\right)^{2^j}
   \end{aligned}
   $$
   이다. 따라서 $(y_j)$는 $x_*$로 수렴한다.
4. (최소점의 존재) 다음 셋은 서로 같은 말이다. (a) $f$는 아래로 유계이다. (b) $f$는 최소점을 갖는다. (c) $\operatorname{dec}(x) < 1$인 $x \in D$가 있다.
5. (예) $\{x \in \mathbb{R} : x > 0\}$에서 $f(x) = x - \ln x$는 비퇴화 자기일치 함수이고 $\operatorname{step}(x) = x - x^2$, $\operatorname{dec}(x) = |1 - x|$이며 최소점은 $1$이다. $x \ge 2$이면 $x + \operatorname{step}(x) = x(2 - x)$는 정의역에 들지 않는다. (1)의 $x'$은 $x \ge 1$이면 $1$이고, $0 < x < 1$이면 $\dfrac{x(3 - 2x)}{2 - x}$이다.
:::

:::english
Let $n$ be a natural number and give $\mathbb{R}^n$ the standard inner product, the norm and the Euclidean metric. Let $D \subseteq \mathbb{R}^n$ be a nonempty open convex set and $f : D \to \mathbb{R}$ a nondegenerate self-concordant function. The Newton step $\operatorname{step}(x)$, the Newton decrement $\operatorname{dec}(x)$, the function $\eta(r) = r - \ln(1 + r)$ $(r \ge 0)$ and minimizers are as defined earlier. That $f$ is bounded below means that there is a real number $m$ with $f(y) \ge m$ for all $y \in D$.

1. (One step) If $x \in D$ and $\lambda = \operatorname{dec}(x)$, then
   $$
   x' = x + \frac{1}{1 + \lambda}\operatorname{step}(x)
   $$
   is a point of $D$ and $f(x') \le f(x) - \eta(\lambda)$. Hence, if $f$ has a minimizer $x_*$, then $f(x) - f(x_*) \ge \eta(\operatorname{dec}(x))$ for all $x \in D$.

The sequence of points starting at $x_0 \in D$ and defined for all integers $k \ge 0$ by
$$
x_{k+1} = x_k + \frac{1}{1 + \operatorname{dec}(x_k)}\operatorname{step}(x_k)
$$
is called the **damped Newton method** starting at $x_0$. By (1) every $x_k$ lies in $D$, so the sequence is defined.

2. (**Number of steps**) If $f(y) \ge m$ for all $y \in D$ and $\delta$ is a positive number, then among the integers $k$ with
   $$
   0 \le k \le \frac{f(x_0) - m}{\eta(\delta)}
   $$
   there is one with $\operatorname{dec}(x_k) \le \delta$. In particular there is an integer $k$ with $\operatorname{dec}(x_k) \le \tfrac{1}{4}$ and $0 \le k \le 40(f(x_0) - m)$, and an integer $k$ with $\operatorname{dec}(x_k) \le \tfrac{1}{8}$ and $0 \le k \le 144(f(x_0) - m)$.
3. (**Switching to full steps**) If $y_0 \in D$ and $\operatorname{dec}(y_0) \le \tfrac{1}{4}$, then all terms of the sequence defined by $y_{j+1} = y_j + \operatorname{step}(y_j)$ for all integers $j \ge 0$ lie in $D$, and $f$ has exactly one minimizer $x_*$. For all integers $j \ge 0$,
   $$
   \begin{aligned}
   \operatorname{dec}(y_j) &\le \frac{1}{2}\left(\frac{1}{2}\right)^{2^j}, \\
   \lVert y_j - x_* \rVert_{x_*} &\le \left(\frac{1}{2}\right)^{2^j}, \\
   f(y_j) - f(x_*) &\le \frac{1}{6}\left(\frac{1}{4}\right)^{2^j}.
   \end{aligned}
   $$
   Hence $(y_j)$ converges to $x_*$.
4. (Existence of a minimizer) The following three statements are equivalent. (a) $f$ is bounded below. (b) $f$ has a minimizer. (c) There is $x \in D$ with $\operatorname{dec}(x) < 1$.
5. (Example) On $\{x \in \mathbb{R} : x > 0\}$ the function $f(x) = x - \ln x$ is nondegenerate and self-concordant, $\operatorname{step}(x) = x - x^2$, $\operatorname{dec}(x) = |1 - x|$, and the minimizer is $1$. If $x \ge 2$, then $x + \operatorname{step}(x) = x(2 - x)$ is not in the domain. The point $x'$ of (1) is $1$ if $x \ge 1$, and $\dfrac{x(3 - 2x)}{2 - x}$ if $0 < x < 1$.
:::

## 직관

뉴턴 걸음은 감소량이 작을 때는 놀랍도록 잘 맞지만, 감소량이 크면 정의역 밖으로 튀어 나갈 수 있습니다. 그래서 큰 걸음은 줄입니다. 얼마나 줄이면 될까요? 국소 노름으로 재어 $1$보다 짧은 걸음은 언제나 안전합니다. 뉴턴 걸음의 길이가 $\lambda$이므로 $1 + \lambda$로 나누면 길이가 $\lambda/(1 + \lambda)$가 되어 늘 $1$보다 짧습니다. $\lambda$가 작으면 거의 온전한 걸음이고, $\lambda$가 크면 길이가 거의 $1$인 걸음입니다.

이렇게 옮기면 함수값이 걸음마다 $\eta(\lambda)$ 이상 줄어듭니다. 감소량이 $\tfrac{1}{4}$보다 큰 동안에는 한 걸음에 $\tfrac{1}{40}$ 넘게 줄어든다는 뜻입니다. 함수값이 아래로 끝없이 내려갈 수 없다면 이런 걸음은 유한 번만 할 수 있습니다. 계단 한 칸의 높이가 정해져 있으면 내려갈 수 있는 칸의 수도 정해지는 것과 같습니다.

감소량이 $\tfrac{1}{4}$ 이하가 되면 걸음을 줄이지 않습니다. 그때부터는 감소량이 걸음마다 제곱으로 작아져서 몇 걸음이면 컴퓨터가 다루는 정밀도에 닿습니다. (3)의 첫 어림은 $j = 5$에서 이미 $10^{-9}$보다 작습니다. 전체 걸음 수를 정하는 것은 앞의 느린 구간이고, 그 구간의 길이는 출발점의 함수값이 최솟값보다 얼마나 높은지에 비례하는 수로 눌립니다. 차원 $n$이나 헤세 행렬의 고윳값은 이 어림에 나타나지 않습니다.

## 증명

:::idea
(1)은 자기일치 함수의 위 어림에 길이가 $\lambda/(1 + \lambda)$인 걸음을 넣은 계산입니다. (2)는 줄어드는 양을 더해서 $m$ 아래로 내려갈 수 없다는 것을 씁니다. (3)은 감소량의 어림 $\operatorname{dec}(x_+) \le 2\operatorname{dec}(x)^2$을 되풀이한 것입니다.
:::

:::hint
(1)에서 $r = \lambda/(1 + \lambda)$이면 $1 - r = 1/(1 + \lambda)$입니다. $\eta_*(r)$를 $\lambda$로 써 보세요.
:::

:::hint
(2)에서 주어진 범위의 모든 $k$에서 $\operatorname{dec}(x_k) > \delta$라고 해 보세요. 범위의 마지막 정수에서 한 걸음 더 가면 함수값은 얼마보다 작습니까?
:::

:::proof
"감소량 (n)"은 뉴턴 감소량과 이차 수렴의, "어림 (n)"은 자기일치 함수의 어림의 번호이다.

**(1).** $r = \lVert x' - x \rVert_x = \lambda(1 + \lambda)^{-1}$은 $1$보다 작으므로 자기일치 함수의 정의의 (a)에 의해 $x' \in D$이다. 감소량 (1)의 (i)에 의해 $\langle \operatorname{grad} f(x), x' - x \rangle = -\lambda^2(1 + \lambda)^{-1}$이고, $1 - r = (1 + \lambda)^{-1}$이므로
$$
\eta_*(r) = -\frac{\lambda}{1 + \lambda} + \ln(1 + \lambda)
$$
이다. 어림 (3)의 (iii)에 의해
$$
\begin{aligned}
f(x') &\le f(x) - \frac{\lambda^2}{1 + \lambda} \\
&\quad - \frac{\lambda}{1 + \lambda} + \ln(1 + \lambda) \\
&= f(x) - \lambda + \ln(1 + \lambda) \\
&= f(x) - \eta(\lambda)
\end{aligned}
$$
이다. $x_*$가 최소점이면 $f(x_*) \le f(x') \le f(x) - \eta(\lambda)$이다.

**점열.** (1)에 의해 $x$에서의 값이 $x'$인 함수 $D \to D$가 있으므로 [[recursion-theorem|재귀 정리]]에 의해 점열이 하나 정해진다.

**(2).** 어림 (1)의 (i)에 의해 $\eta(\delta) > 0$이다. $M = (f(x_0) - m)\eta(\delta)^{-1}$은 $0$ 이상이고, $K = \lfloor M \rfloor$([[floor-function|바닥 함수]])라 하면 $0 \le K \le M < K + 1$이다. $0 \le k \le K$인 모든 정수 $k$에서 $\operatorname{dec}(x_k) > \delta$라고 하자. $\eta$가 순증가이므로 (1)에 의해 그런 $k$마다 $f(x_{k+1}) < f(x_k) - \eta(\delta)$이다. 이 $K + 1$개의 부등식을 더하면
$$
\begin{aligned}
f(x_{K+1}) &< f(x_0) - (K + 1)\eta(\delta) \\
&< f(x_0) - M\eta(\delta) = m
\end{aligned}
$$
이 되어 가정에 어긋난다. 따라서 $\operatorname{dec}(x_k) \le \delta$인 $k$가 있다.

어림 (1)의 (ii)에 의해
$$
\begin{aligned}
\eta\left(\tfrac{1}{4}\right) &\ge \frac{1}{16} \cdot \frac{2}{5} = \frac{1}{40}, \\
\eta\left(\tfrac{1}{8}\right) &\ge \frac{1}{64} \cdot \frac{4}{9} = \frac{1}{144}
\end{aligned}
$$
이므로 $f(x_0) - m \ge 0$에서 나머지가 나온다.

**(3).** $\lambda_j = \operatorname{dec}(y_j)$로 쓰자. $y_j \in D$이고 $\lambda_j \le \tfrac{1}{2}(\tfrac{1}{2})^{2^j}$이라는 것을 $j$에 관한 귀납법으로 보인다. $j = 0$이면 오른쪽이 $\tfrac{1}{4}$이므로 가정이다. $j$에서 성립하면 $\lambda_j \le \tfrac{1}{4}$이므로 감소량 (2)에 의해 $y_{j+1} \in D$이고
$$
\begin{aligned}
\lambda_{j+1} &\le 2\lambda_j^2 \le 2 \cdot \frac{1}{4}\left(\frac{1}{2}\right)^{2 \cdot 2^j} \\
&= \frac{1}{2}\left(\frac{1}{2}\right)^{2^{j+1}}
\end{aligned}
$$
이다.

$\lambda_0 < 1$이므로 감소량 (3)에 의해 최소점 $x_*$가 정확히 하나 있고, $r = \lVert x_* - y_j \rVert_{y_j}$는 $\lambda_j(1 - \lambda_j)^{-1} \le \tfrac{1}{3}$ 이하이다. 어림 (2)에 의해
$$
\begin{aligned}
\lVert x_* - y_j \rVert_{x_*} &\le \frac{r}{1 - r} \\
&\le \frac{\lambda_j}{1 - 2\lambda_j} \le 2\lambda_j
\end{aligned}
$$
이다. 여기서 $r(1 - r)^{-1}$이 $0 \le r < 1$에서 $r$에 대하여 증가한다는 것과 $1 - 2\lambda_j \ge \tfrac{1}{2}$을 썼다. 이것이 둘째 부등식이다. 감소량 (3)과 어림 (1)의 (ii)에 의해
$$
\begin{aligned}
f(y_j) - f(x_*) &\le \eta_*(\lambda_j) \\
&\le \frac{\lambda_j^2}{2(1 - \lambda_j)} \le \frac{2}{3}\lambda_j^2 \\
&\le \frac{1}{6}\left(\frac{1}{4}\right)^{2^j}
\end{aligned}
$$
이다. 자기일치 함수의 (1)의 (ii)에 의해 모든 $v$에서 $\lVert v \rVert_{x_*} \ge c\lVert v \rVert$인 양수 $c$가 있고 $2^j \ge j$이므로 $\lVert y_j - x_* \rVert \le c^{-1}(\tfrac{1}{2})^j$이다. 오른쪽은 $0$으로 수렴한다.

**(4).** (b)이면 $f(x_*)$가 아래의 경계이므로 (a)이다. (a)이면 $\delta = \tfrac{1}{4}$로 둔 (2)에 의해 (c)이다. (c)이면 감소량 (3)에 의해 (b)이다.

**(5).** 자기일치 함수의 (3)의 (i)과 (4)의 (i), (iv)에 의해 비퇴화 자기일치 함수이다. $f'(x) = 1 - x^{-1}$, $f''(x) = x^{-2}$이므로 걸음은 $-x^2(1 - x^{-1}) = x - x^2$이고 감소량은 $|x - x^2|x^{-1} = |1 - x|$이다. 감소량이 $0$인 점 $1$이 최소점이다. $x \ge 2$이면 $x(2 - x) \le 0$이다. $x \ge 1$이면 $1 + |1 - x| = x$이므로 $x' = x + (1 - x) = 1$이다. $0 < x < 1$이면 $1 + |1 - x| = 2 - x$이므로
$$
\begin{aligned}
x' &= x + \frac{x - x^2}{2 - x} \\
&= \frac{x(3 - 2x)}{2 - x}
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[느린 구간과 빠른 구간]
(5)의 함수에서 $x_0 = 0.01$로 시작합시다. 감소량은 $0.99$입니다. $x$가 작을 때 $x'$은 $x$의 약 $1.5$배이므로 처음에는 천천히 올라갑니다. 계산해 보면 $x_{11}$은 약 $0.635$, $x_{12}$는 약 $0.805$이고, 감소량이 처음으로 $\tfrac{1}{4}$ 이하가 되는 것은 $k = 12$일 때입니다. (2)가 보장하는 수는 $40(f(x_0) - 1)$, 약 $144.6$입니다. 어림은 넉넉한 편입니다. $x_{12}$에서 온전한 걸음으로 바꾸면 감소량은 약 $0.195$에서 $0.038$, $0.0014$로 줄어듭니다.
:::

:::example[줄어드는 양이 정확히 맞는 경우]
같은 함수에서 $x > 1$이면 한 걸음에 최소점 $1$에 닿고, 줄어든 양은 $f(x) - f(1) = x - 1 - \ln x$입니다. 감소량이 $\lambda = x - 1$이므로 이것은 정확히 $\eta(\lambda)$입니다. (1)의 두 부등식이 모두 등식이므로 $\eta$를 더 큰 함수로 바꿀 수 없습니다.
:::

:::counterexample[아래로 유계가 아닌 함수]
$x > 0$에서 $f(x) = -\ln x$는 아래로 유계가 아닙니다. 모든 점에서 감소량이 $1$이고 걸음은 $x$이므로, 걸음을 줄인 뉴턴 방법은 $x_{k+1} = \tfrac{3}{2}x_k$입니다. 함수값은 걸음마다 $\ln\tfrac{3}{2}$씩 줄어 끝없이 내려가고, 감소량은 $\tfrac{1}{4}$ 이하가 되지 않습니다.
:::

## 확인 질문

:::check[감소량이 1 보다 작은데 걸음을 줄이는 까닭]
$\operatorname{dec}(x) = 0.9$이면 온전한 뉴턴 걸음도 정의역 안에 떨어집니다. 그래도 걸음을 줄이는 편을 고르는 까닭은 무엇입니까?

---

온전한 걸음 뒤의 감소량에 대한 어림은 $(0.9/0.1)^2 = 81$이어서 나아졌다는 보장이 되지 않습니다. 줄인 걸음은 함수값이 $\eta(0.9) = 0.9 - \ln 1.9$, 약 $0.258$ 이상 줄어든다는 것을 보장합니다.
:::

:::check[늘 줄인 걸음만 쓰면]
감소량이 아주 작을 때도 걸음을 $1 + \operatorname{dec}(x)$로 나누면 이차 수렴이 사라집니까? (5)의 함수에서 $x = 1 - \lambda$, $0 < \lambda < 1$로 확인해 보세요.

---

이 함수에서는 사라지지 않습니다. $x' = \dfrac{(1 - \lambda)(1 + 2\lambda)}{1 + \lambda}$이므로 $1 - x' = \dfrac{2\lambda^2}{1 + \lambda}$입니다. 온전한 걸음의 $\lambda^2$보다 두 배 가까이 크지만 여전히 $\lambda^2$에 비례합니다.
:::
