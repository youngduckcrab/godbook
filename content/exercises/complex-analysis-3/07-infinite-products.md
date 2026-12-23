---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-guide-complex-analysis
    loc: "8.2.2 소절, Exercise 8.2.8 (p.205) — 문제 'n⁴이 나오는 무한곱'의 풀이와 가까운 발상(출처는 sinh 의 인수분해를 구하게 한다. 이 문제는 사인의 곱에 s = i 를 넣어 그 한 점의 값만 쓴다)"
added: 2026-12-23
---

:::exercise[이웃한 인수가 지워지는 무한곱 둘]
(1) $n \ge 2$에서 정해진 $1 - \dfrac{2}{n(n + 1)}$의 무한곱이 절대수렴함을 보이고 그 값을 구하라.

(2) $N \ge 2$인 정수 $N$에 대하여 $Q_N$을 (1)의 인수를 $n = 2$부터 $n = N$까지 곱한 것이라 하자. $Q_N$과 (1)의 값의 차가 $1/100$보다 작은 가장 작은 $N$을 구하라.

(3) $\displaystyle\prod_{n=2}^{\infty} \frac{n^3 - 1}{n^3 + 1}$을 구하라.
:::

:::solution
**(1)** 인수에서 $1$을 뺀 것의 절댓값은 $2/(n(n + 1))$이고, 이것을 $n$번째 항으로 하는 급수는 수렴한다([[comparison-test|비교 판정법]]의 (5)). 앞의 유한 개의 항을 빼도 수렴하므로 무한곱은 절대수렴한다. 인수를 고쳐 쓰면
$$
\begin{aligned}
1 - \frac{2}{n(n + 1)} &= \frac{n^2 + n - 2}{n(n + 1)} \\
&= \frac{(n - 1)(n + 2)}{n(n + 1)}
\end{aligned}
$$
이다. $n = 2$부터 $N$까지 $\dfrac{n - 1}{n}$을 곱하면 $\dfrac{1}{N}$, $\dfrac{n + 2}{n + 1}$를 곱하면 $\dfrac{N + 2}{3}$이므로
$$
Q_N = \frac{N + 2}{3N}
$$
이다. 이것은 $1/3$로 수렴하므로 무한곱의 값은 $1/3$이다.

**(2)** $Q_N - \dfrac13 = \dfrac{2}{3N}$이다. 이것이 $1/100$보다 작은 것은 정확히 $N > 200/3$일 때이고, $66 < 200/3 < 67$이므로 가장 작은 $N$은 $67$이다.

**(3)** 인수에서 $1$을 뺀 것의 절댓값은 $2/(n^3 + 1) \le 2/n^3$이므로 비교 판정법의 (2), (6)에 의해 무한곱은 절대수렴한다. $a_n = n^2 + n + 1$로 두면 $a_{n-1} = n^2 - n + 1$이고
$$
\begin{aligned}
\frac{n^3 - 1}{n^3 + 1} &= \frac{(n - 1)(n^2 + n + 1)}{(n + 1)(n^2 - n + 1)} \\
&= \frac{n - 1}{n + 1} \cdot \frac{a_n}{a_{n-1}}
\end{aligned}
$$
이다. $n = 2$부터 $N$까지 곱하면
$$
\frac{1 \cdot 2}{N(N + 1)} \cdot \frac{a_N}{a_1} = \frac{2}{3} \cdot \frac{N^2 + N + 1}{N(N + 1)}
$$
이고 이것은 $2/3$로 수렴한다. 구하는 값은 $2/3$이다.
:::

:::exercise[n⁴이 나오는 무한곱]
다음 두 무한곱이 절대수렴함을 보이고 값을 실수의 지수함수와 $\pi$로 나타내라.
$$
\prod_{n=1}^{\infty} \Bigl(1 + \frac{1}{n^2}\Bigr), \qquad \prod_{n=2}^{\infty} \Bigl(1 - \frac{1}{n^4}\Bigr)
$$
:::

:::solution
"무한곱 (n)"은 [[infinite-product|절대수렴하는 무한곱]]의 번호이다. $1/n^2$과 $1/n^4$의 급수가 수렴하므로([[comparison-test|비교 판정법]]의 (6)) 두 무한곱은 절대수렴한다.

첫째 값을 $P$라 하자. [[infinite-product-examples|무한곱의 예]]의 (1)의 (i)에 $s = i$를 넣으면 $1 - i^2/n^2 = 1 + 1/n^2$이고 $\pi i \cdot i = -\pi$이므로
$$
iP = \frac{\exp(-\pi) - \exp(\pi)}{2\pi i}
$$
이다. 양변을 $i$로 나누면 $i \cdot i = -1$이므로
$$
P = \frac{\exp(\pi) - \exp(-\pi)}{2\pi}
$$
이다.

둘째 곱에서 $1 - \dfrac{1}{n^4} = \Bigl(1 - \dfrac{1}{n^2}\Bigr)\Bigl(1 + \dfrac{1}{n^2}\Bigr)$이다. 무한곱 (4)에서 첫 인수 $1 + 1 = 2$를 떼면 $n \ge 2$에서 정해진 $1 + 1/n^2$의 무한곱의 값은 $P/2$이다. 또
$$
1 - \frac{1}{n^2} = \frac{n - 1}{n} \cdot \frac{n + 1}{n}
$$
이므로 $n = 2$부터 $N$까지 곱하면 $\dfrac{1}{N} \cdot \dfrac{N + 1}{2}$이고, $n \ge 2$에서 정해진 $1 - 1/n^2$의 무한곱의 값은 $1/2$이다. 무한곱 (5)의 (i)에 의해 둘째 값은
$$
\frac12 \cdot \frac{P}{2} = \frac{\exp(\pi) - \exp(-\pi)}{8\pi}
$$
이다. 소수로 쓰면 첫째 값은 약 $3.676$, 둘째 값은 약 $0.919$이다.
:::

:::exercise[제곱과 세제곱이 같은 두 정함수]
(1) 정함수 $p$, $q$가 모든 복소수 $z$에서 $p(z)^2 = q(z)^3$을 만족한다고 하자. 모든 $z$에서 $p(z) = h(z)^3$이고 $q(z) = h(z)^2$인 정함수 $h$가 정확히 하나 있음을 보여라.

(2) $p(z)^2 = q(z)^4$를 만족하는 정함수 $p$, $q$ 가운데, 모든 $z$에서 $p(z) = h(z)^4$이고 $q(z) = h(z)^2$인 정함수 $h$가 없는 것의 예를 들어라.
:::

:::solution
**(1)** $q$가 영함수이면 $p$도 영함수이고, $h$는 영함수 하나이다. $q(w) \ne 0$인 $w$가 있다고 하자. $p(w)^2 = q(w)^3 \ne 0$이므로 $p$도 영함수가 아니다.

$q$의 영점 $s$를 잡고 그 중복도를 $\nu$라 하자. $p(s)^2 = 0$이므로 $s$는 $p$의 영점이고, 그 중복도를 $\mu$라 하자. [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (1)의 (나)에 의해 $p(z) = (z - s)^\mu a(z)$, $q(z) = (z - s)^\nu b(z)$이고 $a(s) \ne 0$, $b(s) \ne 0$인 정함수 $a$, $b$가 있다. 그러면
$$
(z - s)^{2\mu} a(z)^2 = (z - s)^{3\nu} b(z)^3
$$
이고 $a(s)^2$, $b(s)^3$은 $0$이 아니므로, 같은 번호의 유일성에 의해 $2\mu = 3\nu$이다. 따라서 $\nu = 2(\mu - \nu)$는 짝수이다. $q$의 모든 영점의 중복도가 $2$의 배수이므로 [[weierstrass-factorization-theorem|바이어슈트라스 인수분해 정리]]의 (5)의 (i)에 의해 모든 $z$에서 $h_0(z)^2 = q(z)$인 정함수 $h_0$이 있다.

모든 $z$에서
$$
\begin{aligned}
&\bigl(p(z) - h_0(z)^3\bigr)\bigl(p(z) + h_0(z)^3\bigr) \\
&\quad = p(z)^2 - q(z)^3 = 0
\end{aligned}
$$
이다. $p(w) - h_0(w)^3$과 $p(w) + h_0(w)^3$의 합은 $2p(w) \ne 0$이므로 둘 가운데 하나는 $0$이 아니다. $0$이 아닌 쪽은 연속이므로 $w$를 중심으로 하는 어떤 열린 공에서 $0$이 아니고, 그 공에서 다른 쪽이 $0$이다. [[identity-theorem|일치 정리]]의 (3)에 의해 다른 쪽은 $\mathbb{C}$ 전체에서 $0$이다. 곧 $p = h_0^3$이거나 $p = -h_0^3 = (-h_0)^3$이다. 앞의 경우 $h = h_0$, 뒤의 경우 $h = -h_0$으로 두면 된다.

유일성: $h_1$도 그런 정함수라 하자. $q(z) \ne 0$이면 $h(z)$와 $h_1(z)$는 $0$이 아니고 둘 다 $p(z)/q(z)$와 같다. $q(w) \ne 0$이므로 $w$를 중심으로 하는 어떤 열린 공에서 $h = h_1$이고, 일치 정리의 (3)에 의해 $h = h_1$이다.

**(2)** $q(z) = z$, $p(z) = z^2$으로 두면 $p(z)^2 = z^4 = q(z)^4$이다. 정함수 $h$가 $h(z)^2 = z$를 만족한다면 바이어슈트라스 인수분해 정리의 (5)의 (i)에 의해 $z$의 영점 $0$의 중복도 $1$이 $2$의 배수여야 하므로, 그런 $h$는 없다. (1)에서는 $2\mu = 3\nu$에서 $\nu$가 짝수라는 것이 나오지만, 여기서는 $2\mu = 4\nu$에서 $\mu = 2\nu$만 나온다.
:::

:::exercise[$1/(\exp(z) - 1)$에서 $1/z$을 뺀 유리형 함수]
$z$에서의 값이 $\exp(z) - 1$인 정함수를 $E$라 하고, $f = 1/E$, $g(z) = 1/z$을 $\mathbb{C}$ 위의 유리형 함수로 보자.

(1) $f$의 극의 집합과 극의 위수를 구하라.

(2) 공통의 영점이 없는 정함수 $p$, $h$로 유리형 함수 $f - g$를 $p/h$ 꼴로 나타내라.

(3) $f - g$의 극의 집합과 극의 위수, 그리고 $0$에서의 값을 구하라.
:::

:::solution
"유리형 (n)"은 [[meromorphic-function|유리형 함수]]의 번호이다. $f - g$는 $f$와 $-g$의 합이다.

**(1)** $E(z) = 0$인 것은 정확히 정수 $n$이 있어 $z = 2\pi i n$일 때이다([[complex-exponential-is-onto|복소 지수함수의 상]]의 (3)). $E'(z) = \exp(z)$는 $0$이 아니므로 영점의 중복도는 모두 $1$이다([[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (3)의 (iii)). 분자가 값이 $1$인 상수함수이므로 유리형 (4)에 의해 $f$의 극의 집합은 $\{2\pi i n : n \in \mathbb{Z}\}$이고 위수는 모두 $1$이다.

**(2)** $\exp$의 멱급수에서 $E(z)$의 $0$차 계수는 $0$, $1$차 계수는 $1$이고, $z - E(z) = z + 1 - \exp(z)$의 $0$차와 $1$차 계수는 $0$, $2$차 계수는 $-1/2$이다. [[taylor-coefficients-of-complex-power-series|복소 멱급수의 계수와 도함수]]의 (6)에 의해 모든 $z$에서
$$
\begin{gathered}
E(z) = z\,h(z), \\
z - E(z) = z^2 p(z)
\end{gathered}
$$
이고 $h(0) = 1$, $p(0) = -\tfrac12$인 정함수 $h$, $p$가 있다. $z$가 $2\pi i n$ 꼴이 아니면
$$
\begin{aligned}
f(z) - g(z) &= \frac{1}{E(z)} - \frac{1}{z} \\
&= \frac{z - E(z)}{z E(z)} \\
&= \frac{z^2 p(z)}{z^2 h(z)} = \frac{p(z)}{h(z)}
\end{aligned}
$$
이다. 정수 $n$에서의 $2\pi i n$ 전체의 집합은 집적점을 갖지 않으므로 유리형 (2)에 의해 유리형 함수로서 $f - g = p/h$이다.

$h(0) = 1$이고 $z \ne 0$이면 $h(z) = E(z)/z$이므로, $h$의 영점은 정확히 $n \ne 0$인 정수 $n$에서의 $2\pi i n$이다. 그 점 $z$에서 $E(z) = 0$이므로 $p(z) = z/z^2 = 1/z \ne 0$이다. 따라서 $p$와 $h$에는 공통의 영점이 없다.

**(3)** $n \ne 0$이면 $E$의 영점 $2\pi i n$의 중복도가 $1$이고 그 점에서 $z \ne 0$이므로 $h$의 영점으로서의 중복도도 $1$이다. 유리형 (4)에 의해 $f - g$의 극의 집합은 $\{2\pi i n : n \in \mathbb{Z},\ n \ne 0\}$이고 위수는 모두 $1$이다. $0$은 극이 아니고, 그 점에서의 값은 $p(0)/h(0) = -1/2$이다. $0$은 $f$와 $g$의 극이지만 빼면 극이 지워진다.
:::

:::exercise[제곱수에서만 0이 되는 정함수와 두 급수의 합]
$W(z) = \displaystyle\prod_{n=1}^{\infty} \Bigl(1 - \frac{z}{n^2}\Bigr)$으로 두자.

(1) $W$가 정함수이고 영점이 정확히 제곱수 $1, 4, 9, \dots$이며 중복도가 모두 $1$임을 보여라.

(2) 모든 복소수 $z$에서 다음을 보여라.
$$
W(z) = \sum_{k=0}^{\infty} \frac{(-1)^k \pi^{2k}}{(2k + 1)!}\,z^k
$$

(3) $W'/W$와 그 도함수의 $0$에서의 값으로 $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^2}$과 $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^4}$을 구하라.
:::

:::solution
"곱 (n)"은 [[weierstrass-product-theorem|바이어슈트라스 곱 정리]]의 번호이다.

**(1)** $a_n = n^2$이라 하면 $|a_n|^{-1} = 1/n^2$의 급수가 수렴하므로([[comparison-test|비교 판정법]]의 (6)) 곱 (4)의 (ii)에서 $m = 0$으로 둘 수 있다. $\mathsf{E}_0(z/n^2) = 1 - z/n^2$이므로 곱 (3)에 의해 $W$는 정함수이고, 영점은 정확히 $n^2$ 꼴의 수이며, $a_n = a$인 $n$이 하나뿐이므로 중복도는 모두 $1$이다.

**(2)** $z = 0$이면 양쪽이 모두 $1$이다. $z \ne 0$이면 $s^2 = z$인 $s \ne 0$을 잡자. [[infinite-product-examples|무한곱의 예]]의 (1)의 (i)에 의해
$$
s\,W(s^2) = \frac{\exp(\pi i s) - \exp(-\pi i s)}{2\pi i}
$$
이다. 오른쪽에서 두 지수함수의 급수를 빼면 짝수 차의 항은 지워지고 홀수 차의 항은 두 배가 되므로
$$
\begin{aligned}
s\,W(s^2) &= \frac{1}{\pi i} \sum_{k=0}^{\infty} \frac{(\pi i s)^{2k+1}}{(2k + 1)!} \\
&= \sum_{k=0}^{\infty} \frac{(-1)^k \pi^{2k}}{(2k + 1)!}\,s^{2k+1}
\end{aligned}
$$
이다. $(\pi i)^{2k} = (-1)^k\pi^{2k}$를 썼다. $s$로 나누고 $s^2 = z$를 넣으면 된다.

**(3)** (2)와 [[taylor-coefficients-of-complex-power-series|복소 멱급수의 계수와 도함수]]의 (4)에 의해
$$
\begin{gathered}
W(0) = 1, \qquad W'(0) = -\frac{\pi^2}{6}, \\
W''(0) = 2 \cdot \frac{\pi^4}{120} = \frac{\pi^4}{60}
\end{gathered}
$$
이다. (1)에 의해 $\mathbb{D}$에는 $W$의 영점이 없으므로 $\mathbb{D}$에서 $L = W'/W$는 정칙함수이고, 곱 (3)에 $m_n = 0$을 넣으면 $\mathbb{D}$의 모든 $z$에서
$$
L(z) = \sum_{n=1}^{\infty} \frac{1}{z - n^2}
$$
이다. $z = 0$을 넣으면 $L(0) = -\sum_{n=1}^{\infty} 1/n^2$이고 $L(0) = W'(0)/W(0) = -\pi^2/6$이므로
$$
\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}
$$
이다.

$a \in \mathbb{D}$이고 $r = (1 - |a|)/2$이면 $B(a, r)$의 모든 $z$에서 $|z| < 1 - r$이고
$$
\begin{aligned}
|z - n^2| &\ge n^2 - |z| \\
&\ge n^2 - (1 - r)n^2 = r n^2
\end{aligned}
$$
이므로 $|1/(z - n^2)| \le 1/(rn^2)$이다. 곧 $L$의 급수는 $\mathbb{D}$에서 원판마다 누르는 조건을 만족하고, [[series-of-holomorphic-functions|정칙함수항 급수의 항별 미분]]의 (2)에 의해
$$
L'(0) = \sum_{n=1}^{\infty} \frac{-1}{(0 - n^2)^2} = -\sum_{n=1}^{\infty} \frac{1}{n^4}
$$
이다. 한편 $L' = (W''W - (W')^2)/W^2$이므로
$$
L'(0) = \frac{\pi^4}{60} - \frac{\pi^4}{36} = -\frac{\pi^4}{90}
$$
이다. 따라서 $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^4} = \frac{\pi^4}{90}$이다. 두 값은 [[zeta-at-even-integers|짝수에서의 제타 함수의 값]]의 (4)의 값과 같다.
:::

:::exercise[자연수의 제곱근에서 단순극을 갖는 함수]
$S = \{\sqrt{n} : n \in \mathbb{N}\}$이라 하자.

(1) $n$번째 항이 $|\sqrt{n}|^{-(m+1)}$인 급수가 수렴하는 가장 작은 정수 $m \ge 0$을 구하라.

(2) $\mathbb{C} - S$의 모든 $z$에서
$$
f(z) = \sum_{n=1}^{\infty} \Bigl( \frac{1}{z - \sqrt{n}} + \frac{1}{\sqrt{n}} + \frac{z}{n} \Bigr)
$$
의 급수가 절대수렴하고, $f$는 극의 집합이 $S$인 유리형 함수이며 극 $\sqrt{n}$에서의 주요부의 $z$에서의 값이 $1/(z - \sqrt{n})$임을 보여라.

(3) $z \notin S$이고 $z \ne 0$이면 $n$번째 항이 $\dfrac{1}{z - \sqrt{n}} + \dfrac{1}{\sqrt{n}}$인 급수는 수렴하지 않음을 보여라.

(4) (1)의 $m$으로 $W(z) = \displaystyle\prod_{n=1}^{\infty} \mathsf{E}_m\Bigl(\frac{z}{\sqrt{n}}\Bigr)$로 두면 $\mathbb{C} - S$에서 $W'/W = f$임을 보여라.
:::

:::solution
**(1)** $|\sqrt{n}|^{-(m+1)} = n^{-(m+1)/2}$이므로 [[p-series|p-급수]]의 (1)에 의해 급수가 수렴하는 것은 정확히 $(m + 1)/2 > 1$, 곧 $m > 1$일 때이다. 가장 작은 $m$은 $2$이다.

**(2)** $S$의 점 가운데 절댓값이 $R$ 이하인 것은 $n \le R^2$인 $n$에서의 $\sqrt{n}$뿐이므로 [[weierstrass-product-theorem|바이어슈트라스 곱 정리]]의 (1)에 의해 $S$는 집적점을 갖지 않고, $S$의 크기순 열거는 $a_n = \sqrt{n}$이다. $S$의 원소 $s$마다 $P_s(z) = 1/(z - s)$로 정하고 [[mittag-leffler-theorem|미타그레플레르 정리]]의 기호를 쓴다. $|z| < \sqrt{n}$에서
$$
\begin{aligned}
p_n(z) &= \frac{1}{z - \sqrt{n}} \\
&= -\frac{1}{\sqrt{n}} \sum_{j=0}^{\infty} \Bigl(\frac{z}{\sqrt{n}}\Bigr)^j
\end{aligned}
$$
이므로 $q_{n,2}(z) = -\dfrac{1}{\sqrt{n}} - \dfrac{z}{n}$이고
$$
\begin{aligned}
&p_n(z) - q_{n,2}(z) \\
&\quad = \frac{1}{z - \sqrt{n}} + \frac{1}{\sqrt{n}} + \frac{z}{n} \\
&\quad = \frac{z^2}{n(z - \sqrt{n})}
\end{aligned}
$$
이다. 끝의 등식은 $\dfrac{1}{\sqrt n} + \dfrac{z}{n} = \dfrac{z + \sqrt n}{n}$과 $(z + \sqrt n)(z - \sqrt n) = z^2 - n$에서 나온다.

$K_n = 2$가 알맞은 차수의 열임을 보이자. $R > 0$이라 하고 $N$을 $4R^2$ 이상인 자연수로 두자. $n > N$이면 $\sqrt{n} > 2R$이므로 $|a_n| > R$이고, $|z| \le R$이면 $|z - \sqrt{n}| \ge \sqrt{n} - R \ge \sqrt{n}/2$이다. 따라서
$$
|p_n(z) - q_{n,2}(z)| \le \frac{2R^2}{n\sqrt{n}}
$$
이다. p-급수의 (1)에 의해 $n^{-3/2}$의 급수는 수렴하므로 조건이 성립한다. $0 \notin S$이므로 미타그레플레르 정리의 (2)의 (i)에 의해 급수는 절대수렴하고 $f$는 정칙함수이며 $\sqrt{n}$에서의 주요부는 $P_{\sqrt{n}}$이다. 같은 정리의 (3)에 의해 $f$는 극의 집합이 $S$인 유리형 함수이고 극은 모두 단순극이다.

**(3)** 그 급수가 수렴한다고 하자. (2)의 급수도 수렴하므로 항마다 뺀 차 $z/n$의 급수가 수렴하고, $z \ne 0$이므로 $z^{-1}$을 곱하면 $1/n$의 급수가 수렴한다. [[harmonic-series-diverges|조화급수의 발산]]의 (2)에 어긋난다. 따라서 이 급수는 수렴하지 않고, 특히 $K_n = 1$은 알맞은 차수의 열이 아니다.

**(4)** 모든 $\sqrt{n}$은 $0$이 아니고 (1)에 의해 바이어슈트라스 곱 정리의 (4)의 (ii)를 $m = 2$로 쓸 수 있다. 그 정리의 (3)에 의해 $W$는 정함수이고 영점의 집합은 $S$이며, $\mathbb{C} - S$의 모든 $z$에서
$$
\begin{aligned}
\frac{W'(z)}{W(z)} &= \sum_{n=1}^{\infty} \frac{(z/\sqrt{n})^2}{z - \sqrt{n}} \\
&= \sum_{n=1}^{\infty} \frac{z^2}{n(z - \sqrt{n})} = f(z)
\end{aligned}
$$
이다.
:::

:::exercise[순서를 바꾸면 극한이 달라지는 부분곱]
자연수 $n$마다 $c_n = \exp\Bigl(\dfrac{(-1)^n i}{n}\Bigr)$로 두고, $N$째 부분곱을 $P_N = c_1 \cdots c_N$이라 하자.

(1) $(P_N)$이 $0$이 아닌 수로 수렴함을 보이고 극한을 구하라.

(2) $(c_n)$의 무한곱이 절대수렴하지 않음을 보여라.

(3) $|u| = 1$인 모든 복소수 $u$에 대하여, $N$째 부분곱 $c_{\sigma(1)} \cdots c_{\sigma(N)}$이 $u$로 수렴하는 전단사 $\sigma : \mathbb{N} \to \mathbb{N}$이 있음을 보여라.
:::

:::solution
$x_n = (-1)^n/n$, $S_N = \sum_{n=1}^{N} x_n$으로 두자. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1)에 의해 $P_N = \exp(iS_N)$이다.

**(1)** [[logarithm-power-series|로그함수의 멱급수]]의 (2)에 의해 $(S_N)$은 $-\ln 2$로 수렴한다. $\exp$는 연속이므로 $(P_N)$은 $\exp(-i\ln 2)$로 수렴하고, 이 수의 절댓값은 $1$이다.

**(2)** $\exp'(0) = 1$이므로([[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)) $w$가 $0$이 아니면서 $0$으로 갈 때 $(\exp(w) - 1)/w$는 $1$로 수렴한다. $w_n = ix_n$은 $0$이 아니고 $0$으로 수렴하며 $|w_n| = 1/n$이므로
$$
\begin{aligned}
&\lim_{n \to \infty} \frac{|c_n - 1|}{1/n} \\
&\quad = \lim_{n \to \infty} \Bigl| \frac{\exp(w_n) - 1}{w_n} \Bigr| = 1
\end{aligned}
$$
이다. [[harmonic-series-diverges|조화급수의 발산]]의 (2)와 [[limit-comparison-test|극한 비교 판정법]]의 (1)에 의해 $|c_n - 1|$의 급수는 발산한다. 여기서 $c_n \ne 1$이므로 $|c_n - 1|$은 양수이다. $0 < |x_n| < 2\pi$여서 $ix_n$이 $2\pi i$의 정수배가 아니기 때문이다([[complex-exponential-is-onto|복소 지수함수의 상]]의 (3)).

**(3)** [[complex-exponential-is-onto|복소 지수함수의 상]]의 (1)에 의해 $\exp(w) = u$인 $w$가 있고, $|\exp(w)| = \exp(\operatorname{Re} w) = 1$이므로 $w = it$인 실수 $t$가 있다. [[alternating-series-test|교대급수 판정법]]의 (4)에 의해 $(x_n)$의 급수는 조건수렴하므로, [[riemann-rearrangement-theorem|리만 재배열 정리]]의 (1)에 의해 $\sum_{n=1}^{\infty} x_{\sigma(n)} = t$인 전단사 $\sigma$가 있다. $N$째 부분곱은
$$
c_{\sigma(1)} \cdots c_{\sigma(N)} = \exp\Bigl( i \sum_{n=1}^{N} x_{\sigma(n)} \Bigr)
$$
이므로 $\exp$의 연속에 의해 $\exp(it) = u$로 수렴한다.

[[infinite-product|절대수렴하는 무한곱]]의 (6)에 의하면 절대수렴하는 무한곱은 순서를 바꾸어도 값이 같다. 부분곱이 $0$이 아닌 수로 수렴한다는 것만으로는 이 성질을 얻지 못한다.
:::
