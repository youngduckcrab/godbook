---
written_by: Claude
status: reviewed
sources:
  - ref: sondow-e-is-irrational
    loc: "7절 CANTOR'S THEOREM, Theorem 2 뒤의 예 (p.5) — 문제 '숫자가 n − 1 인 급수'와 같은 발상(계승을 분모로 하고 분자가 n − 1 인 급수의 합을 망원 합으로 구한다. 그 예의 급수는 합이 1 인 유리수이고 이 문제의 급수는 분모가 (n + 1)! 이다)"
  - ref: keilthy-ni-ruairi-niven-theorem
    loc: "Theorem 3.11 (p.10), Theorem 4.4 (p.13) — 문제 '제곱이 유리수인 코사인과 탄젠트'의 답을 품는 정리(자연수 n 에 대하여 유리수 각의 코사인이나 탄젠트의 n 제곱이 유리수일 때의 값을 모두 찾는다)"
added: 2026-12-23
---

:::exercise[두 분수의 정수 결합]
$x_1 = \dfrac{3}{10}$, $x_2 = \dfrac{4}{15}$라 하자.

1. $c_0$, $c_1$, $c_2$가 정수이고 $c_0 + c_1 x_1 + c_2 x_2 \ne 0$이면 $|c_0 + c_1 x_1 + c_2 x_2| \ge \dfrac{1}{30}$임을 보이고, 등호가 성립하는 $c_0$, $c_1$, $c_2$를 하나 찾아라.
2. $q$, $p$가 정수일 때 $|q x_1 - p|$의 $0$이 아닌 값 가운데 가장 작은 것과, $|q x_2 - p|$의 $0$이 아닌 값 가운데 가장 작은 것을 구하라.
:::

:::solution
**1.** $x_1 = \dfrac{9}{30}$, $x_2 = \dfrac{8}{30}$이므로
$$
c_0 + c_1 x_1 + c_2 x_2 = \frac{30 c_0 + 9 c_1 + 8 c_2}{30}
$$
이다. 분자 $m = 30 c_0 + 9 c_1 + 8 c_2$는 정수이고([[even-and-odd|짝수와 홀수]]에서 받아들인 정수의 합과 곱), 왼쪽이 $0$이 아니므로 $m \ne 0$이다. $0$이 아닌 정수의 절댓값은 양의 정수이므로 [[prime-number|소수]]의 (Z1)에 의해 $|m| \ge 1$이고, 따라서 왼쪽의 절댓값은 $\dfrac{1}{30}$ 이상이다.

$c_0 = 0$, $c_1 = 1$, $c_2 = -1$이면 $m = 9 - 8 = 1$이므로 값은 $\dfrac{1}{30}$이고 등호가 성립한다.

**2.** [[irrationality-by-small-integer-combinations|작은 정수 결합과 무리수 판정]]의 (1)을 $x_1 = \dfrac{3}{10}$에 쓰면 $0$이 아닌 $|q x_1 - p|$는 $\dfrac{1}{10}$ 이상이다. $q = 3$, $p = 1$이면 $\dfrac{9}{10} - 1 = -\dfrac{1}{10}$이므로 가장 작은 값은 $\dfrac{1}{10}$이다.

같은 (1)을 $x_2 = \dfrac{4}{15}$에 쓰면 $0$이 아닌 $|q x_2 - p|$는 $\dfrac{1}{15}$ 이상이다. $q = 4$, $p = 1$이면 $\dfrac{16}{15} - 1 = \dfrac{1}{15}$이므로 가장 작은 값은 $\dfrac{1}{15}$이다.

두 수를 함께 쓰면 하나씩 쓸 때보다 작은 값 $\dfrac{1}{30}$을 얻지만, 둘 다 유리수이므로 $\dfrac{1}{30}$보다 작은 양수는 얻지 못한다.
:::

:::exercise[숫자가 n − 1 인 급수]
$$
x = \sum_{n=1}^{\infty} \frac{n - 1}{(n + 1)!}
$$
이라 하자.

1. [[cantor-series-irrationality|칸토어 급수의 무리성 판정]]의 (4)로 이 급수가 수렴하고 $x$가 무리수임을 보여라.
2. $x = 3 - e$임을 보이고, 1에서 $e$가 무리수라는 것을 다시 끌어내라.
:::

:::solution
**1.** $a_0 = 0$이라 하고 자연수 $n$에서 $b_n = n + 1$, $a_n = n - 1$로 두자. $b_n \ge 2$이고 $0 \le a_n \le n = b_n - 1$이므로 칸토어 급수의 가정이 성립한다. $B_0 = 1$이고 $B_n = B_{n-1}(n + 1)$이므로 귀납법으로 $B_n = (n + 1)!$이다. 따라서 $x = \sum_{n=1}^{\infty} \dfrac{a_n}{B_n}$이고, 칸토어 급수의 무리성 판정의 (1)에 의해 이 급수는 수렴한다.

$p$를 소수, $M$을 자연수라 하자. $n = p(M + 1) - 1$로 두면 $p \ge 2$이므로 $n \ge 2M + 1 > M$이고, $b_n = p(M + 1)$은 $p$로 나누어떨어진다. 곧 (4)의 가정이 성립한다. $n \ge 2$이면 $a_n = n - 1 > 0$이고, 모든 $n$에서 $a_n = n - 1 < n = b_n - 1$이다. 따라서 모든 자연수 $M$에 대하여 $a_n > 0$인 $n > M$도, $a_n < b_n - 1$인 $n > M$도 있고, (4)에 의해 $x$는 무리수이다.

**2.** 자연수 $n$에서 $n - 1 = (n + 1) - 2$이고 $\dfrac{n + 1}{(n + 1)!} = \dfrac{1}{n!}$이므로([[factorial-from-zero|0부터의 계승]]의 (4))
$$
\frac{n - 1}{(n + 1)!} = \frac{1}{n!} - \frac{2}{(n + 1)!}
$$
이다. [[exponential-power-series|지수함수의 멱급수]]의 (2)에 의해 $e = \sum_{k=0}^{\infty} \dfrac{1}{k!}$이다. 앞의 한 항 또는 두 항을 떼면([[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 (8))
$$
\begin{aligned}
\sum_{n=1}^{\infty} \frac{1}{n!} &= e - 1, \\
\sum_{n=1}^{\infty} \frac{1}{(n + 1)!} &= \sum_{k=2}^{\infty} \frac{1}{k!} \\
&= e - 2
\end{aligned}
$$
이다. 둘째 줄에서 첨자를 옮긴 것은 [[sum-of-a-series|급수의 합의 기호]]의 (7)이다. 같은 항목의 (3)에 의해
$$
x = (e - 1) - 2(e - 2) = 3 - e
$$
이다. $e = 3 - x$이고 $x$는 무리수이므로, [[arithmetic-of-irrational-numbers|무리수의 산술과 로그의 비]]의 (1)의 (i)에 의해 $e$는 무리수이다.
:::

:::exercise[제곱이 유리수인 코사인과 탄젠트]
$r$을 유리수라 하자.

1. $(\cos(r\pi))^2$이 유리수이면 그 값은 $0$, $\dfrac{1}{4}$, $\dfrac{1}{2}$, $\dfrac{3}{4}$, $1$ 가운데 하나임을 보이고, 다섯 값이 모두 나타남을 보여라.
2. $\cos(r\pi) \ne 0$이고 $\Bigl(\dfrac{\sin(r\pi)}{\cos(r\pi)}\Bigr)^2$이 유리수일 때, 그 값이 될 수 있는 수를 모두 구하라.
:::

:::solution
**1.** [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해
$$
\cos(2r\pi) = 2(\cos(r\pi))^2 - 1
$$
이다. $(\cos(r\pi))^2$이 유리수이면 오른쪽이 유리수이고, $2r$도 유리수이므로 [[rational-cosine-values|니븐 정리]]의 (2)에 의해 $\cos(2r\pi)$는 $-1$, $-\dfrac{1}{2}$, $0$, $\dfrac{1}{2}$, $1$ 가운데 하나이다. $(\cos(r\pi))^2 = \dfrac{1 + \cos(2r\pi)}{2}$이므로 그 값은 차례로 $0$, $\dfrac{1}{4}$, $\dfrac{1}{2}$, $\dfrac{3}{4}$, $1$이다.

다섯 값은 모두 나타난다. $r$이 $\dfrac{1}{2}$, $\dfrac{1}{3}$, $\dfrac{1}{4}$, $\dfrac{1}{6}$, $0$이면 $\cos(r\pi)$는 차례로 $0$, $\dfrac{1}{2}$, $\dfrac{\sqrt{2}}{2}$, $\dfrac{\sqrt{3}}{2}$, $1$이고(니븐 정리의 (3)과 [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (1), (2)), 그 제곱은 차례로 $0$, $\dfrac{1}{4}$, $\dfrac{1}{2}$, $\dfrac{3}{4}$, $1$이다.

**2.** $c = (\cos(r\pi))^2$으로 두면 $c \ne 0$이고, [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $(\sin(r\pi))^2 = 1 - c$이다. 따라서 주어진 제곱을 $t$라 하면
$$
t = \frac{1 - c}{c} = \frac{1}{c} - 1
$$
이고 $c(t + 1) = 1$이다. $t$가 유리수이면 $t + 1 \ne 0$이고 $c = \dfrac{1}{t + 1}$도 유리수이다. 1에 의해 $c$는 $\dfrac{1}{4}$, $\dfrac{1}{2}$, $\dfrac{3}{4}$, $1$ 가운데 하나이고, $t$는 차례로 $3$, $1$, $\dfrac{1}{3}$, $0$이다. 1에서 본 $r = \dfrac{1}{3}$, $\dfrac{1}{4}$, $\dfrac{1}{6}$, $0$이 이 값을 차례로 준다. 따라서 될 수 있는 값은 $0$, $\dfrac{1}{3}$, $1$, $3$이다.
:::

:::exercise[π 의 유리수 배가 아닌 두 각의 합]
$\alpha = \arccos \dfrac{5}{13}$, $\beta = \arccos \dfrac{8}{17}$, $\gamma = \arccos \dfrac{12}{13}$라 하자.

1. $\dfrac{\alpha}{\pi}$, $\dfrac{\beta}{\pi}$, $\dfrac{\gamma}{\pi}$는 모두 무리수임을 보여라.
2. $\dfrac{\alpha + \beta}{\pi}$는 무리수임을 보여라.
3. $\dfrac{\alpha + \gamma}{\pi}$를 구하라.
:::

:::solution
**1.** $5^2 + 12^2 = 169 = 13^2$이고 $8^2 + 15^2 = 289 = 17^2$이다. [[rational-sine-and-tangent-values|유리수 각의 사인과 탄젠트]]의 (4)를 $(a, b, h) = (5, 12, 13)$, $(8, 15, 17)$, $(12, 5, 13)$에 쓰면 세 수는 모두 무리수이다.

**2.** [[inverse-cosine|아크코사인]]의 (2)와 (4)의 (i)에 의해
$$
\begin{aligned}
\cos \alpha &= \frac{5}{13}, & \sin \alpha &= \frac{12}{13}, \\
\cos \beta &= \frac{8}{17}, & \sin \beta &= \frac{15}{17}
\end{aligned}
$$
이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)에 의해
$$
\begin{aligned}
\cos(\alpha + \beta) &= \frac{5 \cdot 8 - 12 \cdot 15}{13 \cdot 17} \\
&= -\frac{140}{221}, \\
\sin(\alpha + \beta) &= \frac{12 \cdot 8 + 5 \cdot 15}{13 \cdot 17} \\
&= \frac{171}{221}
\end{aligned}
$$
이다. 두 값은 $0$이 아닌 유리수이고 제곱의 합은 $1$이다([[cosine-and-sine|코사인과 사인]]의 (4)). 유리수 각의 사인과 탄젠트의 (3)에 의해 $\dfrac{\alpha + \beta}{\pi}$는 무리수이다.

**3.** 1과 같은 방법으로 $\cos \gamma = \dfrac{12}{13}$, $\sin \gamma = \dfrac{5}{13}$이므로
$$
\cos(\alpha + \gamma) = \frac{5 \cdot 12 - 12 \cdot 5}{13 \cdot 13} = 0
$$
이다. $\alpha$와 $\gamma$의 코사인은 양수이므로 아크코사인의 (5)에 의해 $\alpha < \dfrac{\pi}{2}$, $\gamma < \dfrac{\pi}{2}$이고, (2)에 의해 $0 \le \alpha$, $0 \le \gamma$이다. 곧 $0 \le \alpha + \gamma < \pi$이다. 아크코사인의 (2)와 (3)에 의해 $\alpha + \gamma = \arccos 0 = \dfrac{\pi}{2}$이고, $\dfrac{\alpha + \gamma}{\pi} = \dfrac{1}{2}$이다.

$\pi$의 유리수 배가 아닌 두 각을 더한 것은 2에서처럼 다시 유리수 배가 아닐 수도 있고, 3에서처럼 유리수 배일 수도 있다.
:::

:::exercise[로그의 비가 유리수인 두 수]
$a$, $b$가 $2$ 이상인 정수라 하자.

1. $\dfrac{\ln a}{\ln b}$가 유리수인 것은 정확히 $a = c^s$이고 $b = c^t$인 $2$ 이상인 정수 $c$와 자연수 $s$, $t$가 있을 때임을 보여라.
2. $2 \le b \le 100$인 정수 $b$ 가운데 $\dfrac{\ln b}{\ln 8}$이 유리수인 것을 모두 구하라.
:::

:::solution
**1.** *$a = c^s$, $b = c^t$일 때.* $a^t = c^{st} = b^s$이므로([[power-of-a-real-number|실수의 거듭제곱]]의 (2)의 (ii)) [[arithmetic-of-irrational-numbers|무리수의 산술과 로그의 비]]의 (4)의 (i)에 의해 $\dfrac{\ln a}{\ln b}$는 유리수이다.

*$\dfrac{\ln a}{\ln b}$가 유리수일 때.* $a, b \ge 2$이므로 [[natural-logarithm|자연로그]]의 (3)에 의해 $\ln a > 0$, $\ln b > 0$이고 비는 양수이다. [[rational-numbers-field|유리수체]]의 (2)의 (ii)에 의해 $\dfrac{\ln a}{\ln b} = \dfrac{t'}{m'}$, $m' \ge 1$, $\gcd(t', m') = 1$인 정수 $t'$, $m'$이 있고, 비가 양수이므로 $t' \ge 1$이다. $s = t'$, $t = m'$으로 쓰면 $t \ln a = s \ln b$이고, [[real-power|양수의 실수 거듭제곱]]의 (1)에 의해 $a^t = b^s$이다.

[[bezout-identity|베주 항등식]]에 의해 $su + tv = 1$인 정수 $u$, $v$가 있다. $c = a^u b^v$로 두자. 지수는 음수일 수도 있고, $a^u$, $b^v$는 양수의 실수 거듭제곱의 것이다. 그 항목의 (1), (2)에 의해 $a^u$과 $b^v$은 양의 유리수이므로 $c$도 양의 유리수이다. 같은 항목의 (4)와 $a^t = b^s$에 의해
$$
\begin{aligned}
c^s &= a^{su} (b^s)^v = a^{su} (a^t)^v \\
&= a^{su + tv} = a, \\
c^t &= (a^t)^u b^{tv} = (b^s)^u b^{tv} \\
&= b^{su + tv} = b
\end{aligned}
$$
이다.

$c$가 정수임을 보이자. $c = \dfrac{k}{l}$, $l \ge 1$, $\gcd(k, l) = 1$로 쓰면 $c > 0$이므로 $k \ge 1$이고, $c^s = a$에서 $k^s = a\,l^s$이다. $l \ge 2$라 하면 [[prime-factorization-exists|소인수분해의 존재]]에 의해 $l$을 나누는 소수 $p$가 있다. $s \ge 1$이므로 $p \mid a\,l^s = k^s$이고, [[euclids-lemma|유클리드 보조정리]]의 (2)에 의해 $p \mid k$이다. 그러면 $p$는 $k$와 $l$의 $1$보다 큰 공약수이므로 $\gcd(k, l) = 1$과 어긋난다. 따라서 $l = 1$이고 $c$는 양의 정수이다. $c = 1$이면 $a = 1$이므로 $c \ge 2$이다.

**2.** $\dfrac{\ln b}{\ln 8}$이 유리수라 하자. 1에 의해 $b = c^s$, $8 = c^t$인 정수 $c \ge 2$와 자연수 $s$, $t$가 있다. $c = 2$이거나 $c \ge 3$이다. $c \ge 3$일 때 $t \ge 2$이면 $t = 2$에서 $c^2 = 9$이거나 $c^2 \ge 16$이고 $t \ge 3$에서 $c^t \ge 27$이므로 $c^t = 8$일 수 없다. 따라서 $t = 1$이고 $c = 8 = 2^3$이다. 어느 경우에나 $b$는 $2$의 거듭제곱이다.

거꾸로 $b = 2^k$($k \ge 1$)이면 $8 = 2^3$이므로 1에 의해 $\dfrac{\ln b}{\ln 8}$은 유리수이다. $2^6 = 64 \le 100 < 128 = 2^7$이므로 구하는 $b$는
$$
2,\ 4,\ 8,\ 16,\ 32,\ 64
$$
이다.
:::

:::exercise[계승을 곱한 각의 사인]
1. $\theta_n = n!\,e - n!\,s_n$이라 하자. 여기서 $s_n = \sum_{k=0}^{n} \dfrac{1}{k!}$이다. 모든 자연수 $n$에서 $\sin(2\pi\,n!\,e) = \sin(2\pi \theta_n)$임을 보여라.
2. $\displaystyle\lim_{n \to \infty} n \sin(2\pi\,n!\,e) = 2\pi$임을 보여라.
3. $x$가 유리수이면 $\displaystyle\lim_{n \to \infty} n \sin(2\pi\,n!\,x) = 0$임을 보여라. 따라서 2에서도 $e$가 무리수임을 알 수 있다.
:::

:::solution
**1.** [[irrationality-of-e|e 는 무리수이다]]의 (1)에 의해 $n!\,s_n$은 정수이다. $2\pi\,n!\,e = 2\pi \theta_n + 2\pi\,(n!\,s_n)$이므로 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 두 사인의 값은 같다.

**2.** 같은 (1)에 의해 $\dfrac{1}{n + 1} < \theta_n < \dfrac{1}{n}$이다. $y_n = 2\pi\theta_n$으로 두면 $0 < y_n < \dfrac{2\pi}{n}$이고
$$
n \sin(2\pi\,n!\,e) = 2\pi \cdot n\theta_n \cdot \frac{\sin y_n}{y_n}
$$
이다.

*$n\theta_n$의 극한.* $\dfrac{n}{n + 1} < n\theta_n < 1$이고 $\dfrac{n}{n + 1} = 1 - \dfrac{1}{n + 1} \ge 1 - \dfrac{1}{n}$이다. 양 끝 $1 - \dfrac{1}{n}$과 $1$은 $1$로 수렴하므로([[basic-limits|기본적인 극한]]의 (1), (2)와 [[limit-of-sum-and-product|극한의 사칙연산]]의 (2)) [[squeeze-lemma|조임 정리]]의 (1)에 의해 $\lim_{n \to \infty} n\theta_n = 1$이다.

*$\dfrac{\sin y_n}{y_n}$의 극한.* $\varepsilon$을 양의 실수라 하자. [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (4)에 의해, $0 < |y| < \delta$인 모든 실수 $y$에서 $\Bigl|\dfrac{\sin y}{y} - 1\Bigr| < \varepsilon$인 양의 실수 $\delta$가 있다. [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 자연수 $K$가 있어 $K$ 이상인 모든 $n$에서 $\dfrac{1}{n} < \dfrac{\delta}{2\pi}$이고, 이때 $0 < y_n < \delta$이다. 따라서 $\dfrac{\sin y_n}{y_n}$은 $1$로 수렴한다.

극한의 사칙연산의 (3)과 (5)에 의해 구하는 극한은 $2\pi \cdot 1 \cdot 1 = 2\pi$이다.

**3.** $x = \dfrac{a}{b}$($a$는 정수, $b$는 자연수)라 하자. $n \ge b$이면 $b$는 $n! = 1 \cdot 2 \cdots n$의 한 인수이므로 $n!\,x$는 정수이다. 삼각함수의 주기성의 (5)에 의해 $\pi$의 정수배에서 사인은 $0$이므로 $\sin(2\pi\,n!\,x) = 0$이다. 곧 $b$번째 항부터 모든 항이 $0$이므로 극한은 $0$이다.

$e$가 유리수라면 극한이 $0$인데, 2에 의해 극한은 $2\pi$이고 $2\pi \ne 0$이므로 [[limit-is-unique|극한의 유일성]]과 어긋난다.
:::

:::exercise[소수 2 가 빠진 분모]
자연수 $n$에서 $b_n = 2n + 1$, $a_n = n$, $B_n = 3 \cdot 5 \cdots (2n + 1)$이라 하고
$$
x = \sum_{n=1}^{\infty} \frac{n}{3 \cdot 5 \cdots (2n + 1)}
$$
이라 하자.

1. $2$가 아닌 모든 소수 $p$와 모든 자연수 $M$에 대하여 $n > M$이고 $p \mid b_n$인 $n$이 있음을 보여라.
2. 모든 자연수 $n$에서 $0 < a_n < b_n - 1$임을 보여라.
3. $x$를 구하고, [[cantor-series-irrationality|칸토어 급수의 무리성 판정]]의 (4)에서 "모든 소수"를 "$2$가 아닌 모든 소수"로 바꾸면 성립하지 않음을 설명하라.
:::

:::solution
**1.** $2$가 아닌 소수 $p$는 홀수이다(짝수이면 $2$가 $p$의 양의 약수이므로 $p = 2$이다). $p(2M + 1)$은 홀수끼리의 곱이므로 홀수이고, $p(2M + 1) = 2n + 1$인 정수 $n$이 있다. $p \ge 3$이므로 $2n + 1 \ge 6M + 3 > 2M + 1$이고 $n > M$이다. $b_n = p(2M + 1)$은 $p$로 나누어떨어진다.

**2.** $n \ge 1$이므로 $0 < n < 2n = b_n - 1$이다.

**3.** 모든 자연수 $N$에서
$$
\sum_{n=1}^{N} \frac{n}{B_n} = \frac{1}{2} - \frac{1}{2 B_N}
$$
임을 귀납법으로 보인다. $N = 1$이면 왼쪽은 $\dfrac{1}{3}$이고 오른쪽은 $\dfrac{1}{2} - \dfrac{1}{6} = \dfrac{1}{3}$이다. $N$에서 성립하면 $B_{N+1} = (2N + 3) B_N$이므로
$$
\begin{aligned}
\sum_{n=1}^{N+1} \frac{n}{B_n} &= \frac{1}{2} - \frac{2N + 3}{2 B_{N+1}} + \frac{N + 1}{B_{N+1}} \\
&= \frac{1}{2} - \frac{1}{2 B_{N+1}}
\end{aligned}
$$
이다. 인수가 모두 $1$보다 크므로 $B_N \ge 2N + 1 > N$이고 $0 < \dfrac{1}{2B_N} < \dfrac{1}{N}$이다. [[comparison-with-null-sequence|0 으로 가는 수열과의 비교]]의 (3)과 [[basic-limits|기본적인 극한]]의 (2)에 의해 부분합은 $\dfrac{1}{2}$로 수렴한다. 곧 $x = \dfrac{1}{2}$이다.

$b_n \ge 2$이고 2에 의해 $0 \le a_n \le b_n - 1$이므로 $x$는 $a_0 = 0$인 칸토어 급수이다. 1에 의해 $2$가 아닌 소수는 모두 $b_n$을 끝없이 자주 나누고, 2에 의해 $a_n > 0$인 $n$도 $a_n < b_n - 1$인 $n$도 끝없이 나온다. 그런데 $x = \dfrac{1}{2}$은 유리수이다. $b_n$은 모두 홀수이므로 소수 $2$는 어느 $b_n$도 나누지 않고, (4)를 쓸 수 없다. 이처럼 소수 하나만 빠져도 (4)의 결론은 성립하지 않을 수 있다.
:::
