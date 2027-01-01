---
title: 베셀 함수의 영점
title_en: Zeros of Bessel Functions
aliases: [베셀 함수의 양의 영점, "zeros of Bessel functions", "positive zeros of Bessel functions"]
kind: definition
field: special-functions
msc: ["33C10", "34C10"]
level: undergrad
summary: "실수 차수의 베셀 함수는 양의 영점을 무한히 많이 가지고, 영점을 작은 것부터 늘어놓을 수 있다. 영점은 모두 단순하고, 이웃한 영점의 간격은 π 로 수렴하며, 간격이 늘어나는지 줄어드는지는 차수의 절댓값이 1/2 보다 작은지 큰지로 정해진다. 처음 몇 영점을 어림한다."
requires: [bessel-function, derivative, finite-set, definition-of-pi, square-root-exists, sequence, limit-of-sequence, sequence-diverges-to-infinity, sturm-comparison-theorem, bessel-differential-equation, one-sided-limit, maximum-of-finite-set, recursion-theorem, intermediate-value-theorem, bessel-recurrence-relations, periodicity-of-trigonometric-functions, squeeze-lemma, alternating-series-test]
sources:
  - ref: hill-bessel-zeros
    loc: "1절 Introduction (p.1)"
    checked: original
    note: "양의 영점을 작은 것부터 늘어놓아 번호를 붙이는 표기이다. 출처는 영점이 무한히 많다는 것을 증명 없이 쓴다."
  - ref: teschl-ode-dynamical-systems
    loc: "5.5절 Oscillation theory, Theorem 5.20 (p.170–171); Problem 5.31 (p.175)"
    checked: original
    note: "스투름의 비교 정리와, 베셀 방정식의 해에 제곱근을 곱해 1계 항을 없애는 변환이다. 이 항목은 둘을 이어 영점의 간격을 얻는다. 출처의 연습문제는 그 변환으로 해의 점근식을 구한다."
  - ref: langowski-nowak-bessel-zeros
    loc: "1절 Introduction (p.1); 2.2소절 (p.2); Proposition 5.1 의 증명 (p.9)"
    checked: original
    note: "차수가 −1/2 과 1/2 일 때의 영점을 적는다. (3)의 (ii)의 등식이 이것이다. p.2 는 양의 영점이 무한히 많고 고립되어 있다고 적고, p.9 는 (2)의 (i)의 부등식을 영점의 제곱의 역수의 합에서 얻는다."
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 2, Two dimensions, 2. Disk (p.17)"
    checked: original
    note: "차수가 0, 1, 2 인 함수의 그래프에서 처음 네 근을 2.40, 3.83, 5.13, 5.52 로 읽는다. (4)는 이 네 영점을 구간으로 가둔 것이다. 출처는 넷째 수를 차수 1 의 둘째 근으로 인쇄했는데, (4)에 의해 차수 0 의 둘째 영점이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
베셀 함수 $\operatorname{J}_\nu : (0, \infty) \to \mathbb{R}$는 [[bessel-function|베셀 함수]]의 것이다. 도함수는 [[derivative]], 유한집합은 [[finite-set]], $\pi$는 [[definition-of-pi|원주율]], 제곱근은 [[square-root-exists]], 수열과 그 극한은 [[sequence]], [[limit-of-sequence]]의 것이고, $\infty$로 발산하는 수열은 [[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 것이다. $\nu$는 실수이다. $\operatorname{J}_\nu(x) = 0$인 양수 $x$를 $\operatorname{J}_\nu$의 **양의 영점**이라 한다.

**영점의 열.** 아래 (1)의 (iii)에 의해, 모든 자연수 $n$에서 $j_n < j_{n+1}$이고 항 전체의 집합이 $\operatorname{J}_\nu$의 양의 영점 전체의 집합인 수열 $(j_n)$이 정확히 하나 있다. 그 $n$번째 항을 $j_{\nu,n}$으로 쓰고 $\operatorname{J}_\nu$의 $n$**번째 양의 영점**이라 한다.

다음이 성립한다. $n$은 자연수이다.

1. (영점의 집합)
   - (i) (단순한 영점) $x > 0$이고 $\operatorname{J}_\nu(x) = 0$이면 $\operatorname{J}_\nu'(x) \ne 0$이다.
   - (ii) 모든 양수 $r$에서 $r$ 이하인 $\operatorname{J}_\nu$의 양의 영점은 유한 개이다. 따라서 양수 $\delta$가 있어 $0 < x < \delta$인 모든 $x$에서 $\operatorname{J}_\nu(x) \ne 0$이다.
   - (iii) 모든 양수 $r$에 대하여 $r$보다 큰 $\operatorname{J}_\nu$의 영점이 있다. 위의 수열 $(j_{\nu,n})$은 정확히 하나 있고 $\infty$로 발산한다.
   - (iv) $m$이 정수이면 모든 $n$에서 $j_{-m,n} = j_{m,n}$이다.
2. (부호) $\nu > -1$이라 하자.
   - (i) $j_{\nu,1} > 2\sqrt{\nu + 1}$이다.
   - (ii) $0 < x < j_{\nu,1}$이면 $\operatorname{J}_\nu(x) > 0$이고, $j_{\nu,n} < x < j_{\nu,n+1}$이면 $(-1)^n\operatorname{J}_\nu(x) > 0$이다.
   - (iii) $(-1)^n\operatorname{J}_\nu'(j_{\nu,n}) > 0$이다.
3. (이웃한 영점의 간격) $d_n = j_{\nu,n+1} - j_{\nu,n}$, $c = \bigl|\nu^2 - \frac{1}{4}\bigr|$로 두자.
   - (i) $|\nu| < \frac{1}{2}$이면 모든 $n$에서 $d_n < d_{n+1} < \pi$이고
     $$
     \frac{\pi}{\sqrt{1 + c\,j_{\nu,n}^{-2}}} \le d_n
     $$
     이다.
   - (ii) $|\nu| = \frac{1}{2}$이면 모든 $n$에서 $d_n = \pi$이고, $j_{1/2,n} = n\pi$, $j_{-1/2,n} = \bigl(n - \frac{1}{2}\bigr)\pi$이다.
   - (iii) $|\nu| > \frac{1}{2}$이면 모든 $n$에서 $d_n > d_{n+1} > \pi$이고, $j_{\nu,n}^2 > c$인 모든 $n$에서
     $$
     d_n \le \frac{\pi}{\sqrt{1 - c\,j_{\nu,n}^{-2}}}
     $$
     이다.
   - (iv) 모든 실수 $\nu$에서 수열 $(d_n)$은 $\pi$로 수렴한다.
4. (처음 몇 영점)
   $$
   \begin{aligned}
   2.40 &< j_{0,1} < 2.41, \\
   5.51 &< j_{0,2} < 5.53, \\
   3.83 &< j_{1,1} < 3.84, \\
   5.13 &< j_{2,1} < 5.14
   \end{aligned}
   $$
   이다.
:::

:::english
The Bessel functions $\operatorname{J}_\nu : (0, \infty) \to \mathbb{R}$ are those of their entry. Derivatives, finite sets, $\pi$, square roots, sequences, limits, and sequences diverging to $\infty$ are those of their entries. Here $\nu$ is a real number. A positive number $x$ with $\operatorname{J}_\nu(x) = 0$ is called a **positive zero** of $\operatorname{J}_\nu$.

**The sequence of zeros.** By (1)(iii) below there is exactly one sequence $(j_n)$ with $j_n < j_{n+1}$ for every natural number $n$ whose set of terms is the set of all positive zeros of $\operatorname{J}_\nu$. Its $n$th term is written $j_{\nu,n}$ and called the **$n$th positive zero** of $\operatorname{J}_\nu$.

The following hold. Here $n$ is a natural number.

1. (The set of zeros)
   - (i) (Zeros are simple) If $x > 0$ and $\operatorname{J}_\nu(x) = 0$, then $\operatorname{J}_\nu'(x) \ne 0$.
   - (ii) For every positive $r$ there are only finitely many positive zeros of $\operatorname{J}_\nu$ that are at most $r$. Hence there is a positive $\delta$ with $\operatorname{J}_\nu(x) \ne 0$ whenever $0 < x < \delta$.
   - (iii) For every positive $r$ there is a zero of $\operatorname{J}_\nu$ larger than $r$. The sequence $(j_{\nu,n})$ above exists, is unique, and diverges to $\infty$.
   - (iv) If $m$ is an integer, then $j_{-m,n} = j_{m,n}$ for every $n$.
2. (Signs) Let $\nu > -1$.
   - (i) $j_{\nu,1} > 2\sqrt{\nu + 1}$.
   - (ii) If $0 < x < j_{\nu,1}$ then $\operatorname{J}_\nu(x) > 0$, and if $j_{\nu,n} < x < j_{\nu,n+1}$ then $(-1)^n\operatorname{J}_\nu(x) > 0$.
   - (iii) $(-1)^n\operatorname{J}_\nu'(j_{\nu,n}) > 0$.
3. (Gaps between consecutive zeros) Put $d_n = j_{\nu,n+1} - j_{\nu,n}$ and $c = \bigl|\nu^2 - \frac{1}{4}\bigr|$.
   - (i) If $|\nu| < \frac{1}{2}$, then $d_n < d_{n+1} < \pi$ for every $n$ and
     $$
     \frac{\pi}{\sqrt{1 + c\,j_{\nu,n}^{-2}}} \le d_n .
     $$
   - (ii) If $|\nu| = \frac{1}{2}$, then $d_n = \pi$ for every $n$, and $j_{1/2,n} = n\pi$, $j_{-1/2,n} = \bigl(n - \frac{1}{2}\bigr)\pi$.
   - (iii) If $|\nu| > \frac{1}{2}$, then $d_n > d_{n+1} > \pi$ for every $n$, and for every $n$ with $j_{\nu,n}^2 > c$
     $$
     d_n \le \frac{\pi}{\sqrt{1 - c\,j_{\nu,n}^{-2}}} .
     $$
   - (iv) For every real $\nu$ the sequence $(d_n)$ converges to $\pi$.
4. (The first few zeros)
   $$
   \begin{aligned}
   2.40 &< j_{0,1} < 2.41, \\
   5.51 &< j_{0,2} < 5.53, \\
   3.83 &< j_{1,1} < 3.84, \\
   5.13 &< j_{2,1} < 5.14 .
   \end{aligned}
   $$
:::

## 직관

베셀 함수에 $\sqrt{x}$를 곱한 $v(x) = \sqrt{x}\,\operatorname{J}_\nu(x)$는 영점이 $\operatorname{J}_\nu$와 같고
$$
v'' + \Bigl(1 - \frac{\nu^2 - \frac{1}{4}}{x^2}\Bigr)v = 0
$$
을 만족합니다. $x$가 크면 괄호 안은 거의 $1$이므로 이 방정식은 $v'' + v = 0$을 닮고, 해는 사인과 코사인처럼 거의 $\pi$마다 $0$을 지납니다. 괄호 안이 $1$보다 크면 떨림이 조금 빨라 간격이 $\pi$보다 좁고, $1$보다 작으면 조금 느려 간격이 $\pi$보다 넓습니다. 그 갈림길이 $\nu^2 = \frac{1}{4}$이고, 그때 $v$는 정확히 사인이나 코사인의 상수배입니다.

차수가 $0$, $1$, $2$일 때 계산기로 구한 처음 네 영점은 다음과 같습니다.

| $n$ | $j_{0,n}$ | $j_{1,n}$ | $j_{2,n}$ |
|---|---|---|---|
| $1$ | $2.4048$ | $3.8317$ | $5.1356$ |
| $2$ | $5.5201$ | $7.0156$ | $8.4172$ |
| $3$ | $8.6537$ | $10.1735$ | $11.6198$ |
| $4$ | $11.7915$ | $13.3237$ | $14.7960$ |

이 표는 모양을 보려고 실은 것이고 증명에는 쓰지 않습니다. 뒤에서 수의 크기가 필요하면 (4)의 부등식을 씁니다. $0$열에서는 간격이 $3.1153$, $3.1336$, $3.1378$로 늘어나며 $\pi = 3.1416$에 다가가고, $1$열과 $2$열에서는 줄어들며 다가갑니다.

원점 $x = 0$은 양의 영점이 아닙니다. $\operatorname{J}_1(0) = 0$이지만 $j_{1,1}$은 $0$이 아니라 $3.83$쯤 되는 수입니다.

## 성질의 증명

:::idea
$v(x) = \sqrt{x}\,\operatorname{J}_\nu(x)$의 방정식에 스투름 비교 정리를 쓴다. 영점을 늘어놓으려면 아래에서 쌓이지 않는다는 것과 위로 끝나지 않는다는 것이 필요하다. 간격의 증감은 $v(x)$를 그것을 옮긴 $v(x + d_n)$과 비교해 얻는다.
:::

:::hint
$0$ 근처에서는 $x^{-\nu}\operatorname{J}_\nu(x)$의 극한을 보자. 음의 정수 차수만 따로 다루면 된다.
:::

:::hint
$w(x) = v(x + d_n)$은 $j_{\nu,n}$에서 $0$이다. $w$의 다음 영점은 어디인가?
:::

:::hint
(4)에서는 급수의 부분합으로 부호를 정하고, 그 영점이 몇 번째인지는 간격의 아래 한계로 정하자.
:::

:::proof
"스투름 (n)"은 [[sturm-comparison-theorem|스투름 비교 정리]]의 번호이고, "이웃한 영점"도 그 항목의 말이다. $(0, \infty)$에서
$$
\begin{aligned}
v(x) &= \sqrt{x}\,\operatorname{J}_\nu(x), \\
Q(x) &= 1 - \frac{\nu^2 - \frac{1}{4}}{x^2}
\end{aligned}
$$
로 두자. [[bessel-differential-equation|베셀 방정식]]의 (4)에 의해 $v$는 $v'' + Qv = 0$의 해이고, $v$의 영점은 $\operatorname{J}_\nu$의 양의 영점과 같다.

**1단계: (1)의 (iv)와 음의 정수 차수.** $m$이 정수이면 베셀 함수의 (3)의 (ii)에 의해 $\operatorname{J}_{-m} = (-1)^m\operatorname{J}_m$이므로 두 함수의 양의 영점의 집합은 같다. 그러므로 (1)의 (i)–(iii)을 $\nu$가 음의 정수가 아닐 때 보이면 음의 정수일 때도 성립하고, 수열이 하나뿐이므로 (iv)도 성립한다. 2단계와 3단계에서는 $\nu$가 음의 정수가 아니라고 하자.

**2단계: (1)의 (i)과 (ii).** 베셀 함수의 (4)의 (i)에 의해 $x^{-\nu}\operatorname{J}_\nu(x)$는 $0^+$에서 $0$이 아닌 수로 수렴한다. 따라서 양수 $\delta$가 있어 $0 < x < \delta$이면 $\operatorname{J}_\nu(x) \ne 0$이다([[one-sided-limit|한쪽 극한]]의 (5)와 (8)). 특히 $v$는 영함수가 아니다. $\nu$가 음의 정수이면 $v$는 차수 $-\nu$의 것과 부호만 다르므로 이때도 그렇다. $v(x) = 0$이면 스투름 (1)의 (i)에 의해 $v'(x) \ne 0$이고, $v'(x) = \sqrt{x}\,\operatorname{J}_\nu'(x)$이므로 (i)이 성립한다. $r$ 이하인 영점은 $r < \delta$이면 없고, $r \ge \delta$이면 $\bigl[\frac{\delta}{2}, r\bigr]$에 모두 들어 있으므로 스투름 (1)의 (ii)에 의해 유한 개이다.

**3단계: (1)의 (iii).** $r > 0$이라 하고 $T > r$을 $T^2 \ge 2\bigl|\nu^2 - \frac{1}{4}\bigr|$이 되게 잡자. $x \ge T$이면 $Q(x) \ge \frac{1}{2}$이므로 스투름 (4)의 (i)을 $m = \frac{1}{\sqrt{2}}$, $p = T$로 쓰면 $v$는 $[T, T + \pi\sqrt{2}]$에 영점을 갖는다.

양의 영점 전체의 집합을 $Z$라 하자. $s \ge 0$이면 $Z$의 원소 가운데 $s$보다 큰 것이 있고, 그 하나를 $z$라 하면 $s$보다 크고 $z$ 이하인 $Z$의 원소는 (ii)에 의해 유한 개이므로 그 가운데 가장 작은 것이 있다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)). 이것은 $s$보다 큰 $Z$의 원소 가운데 가장 작은 것이므로 $z$를 어떻게 잡든 같다. 그것을 $\sigma(s)$로 쓰고, $j_1 = \sigma(0)$, $j_{n+1} = \sigma(j_n)$으로 [[recursion-theorem|재귀적으로 정의]]한다. 그러면 $j_n < j_{n+1}$이고 모든 항은 $Z$의 원소이다. 어떤 $z \in Z$가 항이 아니라면, $j_1 < z$이고, $j_n < z$이면 $j_{n+1} = \sigma(j_n) \le z$이며 $j_{n+1} \ne z$이므로, 모든 $n$에서 $j_n < z$이다. 그러면 $z$ 이하인 영점이 무한히 많아 (ii)에 어긋난다. 따라서 항 전체의 집합은 $Z$이다.

$(j_n')$도 $j_n' < j_{n+1}'$이고 항 전체의 집합이 $Z$인 수열이라 하자. $j_1'$은 $Z$의 가장 작은 원소이고 $j_{n+1}'$은 $j_n'$보다 큰 $Z$의 원소 가운데 가장 작은 것이므로 귀납법에 의해 $j_n' = j_n$이다. $r > 0$이면 $r$ 이하인 항은 유한 개이므로 $(j_n)$은 $\infty$로 발산한다.

**4단계: (2).** $j_{\nu,1} > 2\sqrt{\nu + 1}$은 베셀 함수의 (6)이다. 그 항목에 의해 $0 < x \le 2\sqrt{\nu + 1}$에서 $\operatorname{J}_\nu(x) > 0$이고 $(0, j_{\nu,1})$에는 영점이 없으므로, [[intermediate-value-theorem|사잇값 정리]]에 의해 $(0, j_{\nu,1})$에서 $\operatorname{J}_\nu > 0$이다. $j_{\nu,0} = 0$으로 쓰고, $(j_{\nu,n-1}, j_{\nu,n})$에서 $(-1)^{n-1}\operatorname{J}_\nu > 0$이라 하자. $x < j_{\nu,n}$이 이 구간에 있으면
$$
\begin{aligned}
&(-1)^n\,\frac{\operatorname{J}_\nu(x) - \operatorname{J}_\nu(j_{\nu,n})}{x - j_{\nu,n}} \\
&\quad = \frac{(-1)^{n-1}\operatorname{J}_\nu(x)}{j_{\nu,n} - x} > 0
\end{aligned}
$$
이므로 $(-1)^n\operatorname{J}_\nu'(j_{\nu,n}) \ge 0$이고, (1)의 (i)에 의해 $0$이 아니다. 따라서 $(-1)^n\operatorname{J}_\nu$는 $j_{\nu,n}$의 오른쪽 가까이에서 양수이고, $(j_{\nu,n}, j_{\nu,n+1})$에 영점이 없으므로 그 구간 전체에서 양수이다. $n$에 대한 귀납법으로 (ii)와 (iii)을 얻는다.

**5단계: (3)의 (ii).** [[bessel-recurrence-relations|베셀 함수의 점화식과 반정수 차수]]의 (4)에 의해 $\operatorname{J}_{1/2}$과 $\operatorname{J}_{-1/2}$의 양의 영점은 $\sin$과 $\cos$의 양의 영점이다([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]).

**6단계: (3)의 간격의 크기.** $j_n = j_{\nu,n}$으로 줄여 쓴다. $j_n$, $j_{n+1}$은 $v$의 이웃한 영점이다.

$|\nu| < \frac{1}{2}$이면 $Q(x) = 1 + \frac{c}{x^2} > 1$이므로 스투름 (4)의 (ii)에 의해 $d_n < \pi$이다. $x \ge j_n$에서 $Q(x) \le 1 + c\,j_n^{-2}$이므로 스투름 (4)의 (iii)에 의해 (i)의 부등식이 성립한다.

$|\nu| > \frac{1}{2}$이면 $Q(x) = 1 - \frac{c}{x^2} < 1$이므로 스투름 (4)의 (iii)에 의해 $d_n > \pi$이다. $x \ge j_n$에서 $Q(x) \ge 1 - c\,j_n^{-2}$이고, 오른쪽이 양수이면 스투름 (4)의 (ii)에 의해 (iii)의 부등식이 성립한다.

(1)의 (iii)에 의해 $c\,j_n^{-2}$은 $0$으로 수렴하므로 [[squeeze-lemma|조임 정리]]에 의해 $(d_n)$은 $\pi$로 수렴한다. $|\nu| = \frac{1}{2}$이면 (ii)에서 분명하다.

**7단계: (3)의 단조.** $w(x) = v(x + d_n)$은 $(0, \infty)$에서 $w'' + Q(x + d_n)\,w = 0$의 해이다. $w$의 영점은 $v$의 영점에서 $d_n$을 뺀 수 가운데 양수인 것이므로, $w$는 $j_{n+1} - d_n = j_n$에서 $0$이고 그다음 영점은
$$
j_{n+2} - d_n = j_n + d_{n+1}
$$
이다.

$|\nu| < \frac{1}{2}$이면 $Q$는 순감소이므로 $Q(x + d_n) < Q(x)$이다. 스투름 (2)를 $u = w$, 이웃한 영점 $j_n$, $j_n + d_{n+1}$과 $v$에 쓰면 $v$는 $(j_n, j_n + d_{n+1})$에 영점을 갖는다. 그러므로 $j_{n+1} < j_n + d_{n+1}$, 곧 $d_n < d_{n+1}$이다.

$|\nu| > \frac{1}{2}$이면 $Q$는 순증가이므로 $Q(x) < Q(x + d_n)$이다. 스투름 (2)를 $u = v$, 이웃한 영점 $j_n$, $j_{n+1}$과 $w$에 쓰면 $w$는 $(j_n, j_{n+1})$에 영점을 갖는다. 그러므로 $j_n + d_{n+1} < j_{n+1}$, 곧 $d_{n+1} < d_n$이다.

**8단계: (4)의 부호.** $\nu$가 $0$, $1$, $2$ 가운데 하나이고 $t = \frac{x^2}{4}$이면
$$
\begin{aligned}
&\Bigl(\frac{2}{x}\Bigr)^\nu\operatorname{J}_\nu(x) \\
&\quad = \sum_{k=0}^{\infty} \frac{(-1)^k\,t^k}{k!\,(k + \nu)!}
\end{aligned}
$$
이다. $k \ge 2$이고 $t < 9$이면 항의 절댓값은 다음 항으로 가면서 $\frac{t}{(k + 1)(k + 1 + \nu)} < 1$배가 되고 $0$으로 수렴한다. 그러므로 $K \ge 2$이면 $k = K$까지의 합과 전체의 합의 차는 $K + 1$번째 항과 부호가 같거나 $0$이고 크기는 그 항의 크기 이하이다([[alternating-series-test|교대급수 판정법]]의 (1)). 다음 표의 부분합은 소수점 아래 여섯째 자리로 반올림한 값이고, 마지막 칸은 $K + 1$번째 항이 놓이는 범위이다.

| $\nu$ | $x$ | $K$ | 부분합 | 다음 항 |
|---|---|---|---|---|
| $0$ | $2.40$ | $4$ | $0.002921$ | $-0.0005$과 $0$ 사이 |
| $0$ | $2.41$ | $4$ | $-0.002253$ | $0$보다 작음 |
| $0$ | $5.51$ | $9$ | $-0.003478$ | $0$과 $0.0001$ 사이 |
| $0$ | $5.53$ | $9$ | $0.003324$ | $0$보다 큼 |
| $1$ | $3.83$ | $6$ | $0.000401$ | $-0.0001$과 $0$ 사이 |
| $1$ | $3.84$ | $6$ | $-0.001695$ | $0$보다 작음 |
| $2$ | $5.13$ | $8$ | $0.000292$ | $-0.0001$과 $0$ 사이 |
| $2$ | $5.14$ | $8$ | $-0.000223$ | $0$보다 작음 |

따라서 $\operatorname{J}_0$은 $2.40$에서 양수, $2.41$에서 음수, $5.51$에서 음수, $5.53$에서 양수이고, $\operatorname{J}_1$은 $3.83$에서 양수, $3.84$에서 음수이며, $\operatorname{J}_2$는 $5.13$에서 양수, $5.14$에서 음수이다. 사잇값 정리에 의해 네 구간에는 해당하는 함수의 영점이 있다.

**9단계: (4)의 번호.** $\nu = 1$이면 (2)의 (i)에 의해 $j_{1,1} > 2\sqrt{2} > 2.8$이고, $\nu = 2$이면 $j_{2,1} > 2\sqrt{3} > 3.4$이다. (3)의 (iii)에 의해 두 경우 모두 간격은 $\pi$보다 크다. $(3.83, 3.84)$의 영점이 첫째가 아니면 그보다 작은 영점이 $2.8$보다 크므로 간격이 $1.04$보다 작아 어긋난다. $(5.13, 5.14)$의 영점도 첫째가 아니면 간격이 $1.74$보다 작아 어긋난다.

$\nu = 0$이면 $j_{0,1} > 2$이고 $c = \frac{1}{4}$이므로 (3)의 (i)에 의해 모든 $n$에서
$$
d_n \ge \frac{\pi}{\sqrt{1 + \frac{1}{16}}} > 3
$$
이다. $(2.40, 2.41)$의 영점이 첫째가 아니면 간격이 $0.41$보다 작아 어긋난다. $(5.51, 5.53)$의 영점이 둘째가 아니면 $j_{0,1}$과의 차가 $6$보다 커야 하는데 그 차는 $3.13$보다 작다.
:::

## 예시와 반례

:::example[$\nu = \pm\frac{1}{2}$의 영점]
$\operatorname{J}_{1/2}(x) = \sqrt{\frac{2}{\pi x}}\,\sin x$의 영점은 $\pi, 2\pi, 3\pi, \dots$이고, $\operatorname{J}_{-1/2}(x) = \sqrt{\frac{2}{\pi x}}\,\cos x$의 영점은 $\frac{\pi}{2}, \frac{3\pi}{2}, \dots$입니다. 두 함수는 공통 영점이 없습니다. 일반으로 $\nu$가 정수가 아니면 $\operatorname{J}_\nu$와 $\operatorname{J}_{-\nu}$의 론스키안이 $0$이 되지 않으므로 둘은 공통 영점을 갖지 않습니다. (1)의 (iv)는 정수 차수에서만 하는 말입니다.
:::

:::example[간격으로 다음 영점 가두기]
$\nu = 1$이면 $c = \frac{3}{4}$입니다. $3.83 < j_{1,1} < 3.84$이므로 (3)의 (iii)에 의해 $j_{1,2} > 3.83 + \pi > 6.97$이고
$$
j_{1,2} \le 3.84 + \frac{\pi}{\sqrt{1 - \frac{0.75}{3.83^2}}} < 7.07
$$
입니다. 첫째 영점만 알아도 둘째 영점이 길이 $0.1$인 구간 안에 놓입니다.
:::

:::counterexample[차수가 $-1$보다 작으면 처음에 양수가 아닐 수 있다]
(2)의 (ii)는 $\nu \le -1$에서 성립하지 않습니다. $\nu = -1$이면 $\operatorname{J}_{-1} = -\operatorname{J}_1$은 $(0, j_{1,1})$에서 음수입니다. $\nu = -\frac{3}{2}$이면 급수의 첫 항의 계수 $\mathsf{G}\bigl(-\frac{1}{2}\bigr) = -\frac{1}{2}\mathsf{G}\bigl(\frac{1}{2}\bigr)$이 음수이므로 $\operatorname{J}_{-3/2}$은 $0$ 근처에서 음수입니다. (1)과 (3)은 이 차수들에서도 성립합니다.
:::

## 확인 질문

:::check[영점은 위로 유계가 아니다]
어떤 학생이 "$x$가 커지면 $\operatorname{J}_0(x)$가 $0$에 가까워지므로 나중에는 영점이 없을 수도 있다"고 말합니다. 무엇이 잘못되었습니까?

**답.** 값이 작아지는 것과 부호가 바뀌지 않는 것은 다릅니다. $v(x) = \sqrt{x}\,\operatorname{J}_0(x)$는 $x > 0$에서 계수가 $1$보다 큰 방정식의 해이므로, 길이가 $\pi$인 구간마다 영점을 갖습니다. 그래서 $\operatorname{J}_0$은 작아지면서도 끝없이 $0$을 지납니다.
:::

:::check[$j_{0,n}$의 간격의 범위]
모든 $n$에서 $3 < j_{0,n+1} - j_{0,n} < \pi$입니까?

**답.** 그렇습니다. (3)의 (i)에서 $d_n < \pi$입니다. 또 $d_n$은 $n$이 커지면 늘어나므로 $d_n \ge d_1 > 5.51 - 2.41 = 3.1$입니다.
:::
