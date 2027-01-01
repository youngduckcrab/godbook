---
title: 수렴원 위의 초기하급수
title_en: The Hypergeometric Series on the Circle of Convergence
aliases: [초기하급수의 경계에서의 수렴, 초기하급수의 계수의 크기, "convergence of the hypergeometric series on the unit circle"]
kind: theorem
field: special-functions
msc: ["33C05", "40A05"]
level: undergrad
summary: "초기하급수의 n 번째 계수는 n^(−1−(c−a−b)) 의 상수배에 가까워진다. 그래서 c − a − b 의 실수부가 양수이면 급수는 닫힌 원판에서 고르게 절대수렴하고 x → 1 에서의 극한이 1 에서의 합이다. a, b, c 가 양수이고 c ≤ a + b 이면 x 가 1 로 갈 때 값이 한없이 커진다."
requires: [complex-number, complex-field, modulus-of-complex-number, complex-plane-as-metric-space, complex-power-of-a-positive-real, rising-factorial, gamma-limit-product, extended-gamma-function, gamma-function, complex-gamma-function, hypergeometric-series, absolute-convergence-of-complex-series, limit-laws-for-complex-sequences, p-series, harmonic-series-diverges, uniform-convergence-and-complex-valued-integrals, one-sided-limit]
proof: full
sources:
  - ref: petronilho-orthogonal-polynomials
    loc: "9장 2절 Hypergeometric series, 식 (9.33)과 정리 9.7, p.123–125; 3절, 정리 9.8 의 3, p.126"
    checked: original
    note: "출처는 매개변수의 개수가 q + 1, q 인 급수에서 |x| = 1 인 점의 수렴을 셋으로 나눈다. (2)의 절대수렴이 그 (i)이고 증명의 길도 같다. 계수의 크기를 n 의 거듭제곱과 견주는 것이다. 출처의 (ii)와 (iii), 곧 x 가 1 이 아닐 때의 조건수렴과, 두 합의 차의 실수부가 1 이상일 때의 발산은 이 항목에 넣지 않았다. (1)은 (9.33)을 매개변수가 셋인 경우에 극한으로 적은 것이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 공식과 예시의 값을 25자리로 계산해 맞추고 경계에서 거짓이던 설명 문장 아홉을 고쳤다. 지휘자가 진술·증명의 계수 계산과 예시를 다시 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
복소수와 $\operatorname{Re}$는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 닫힌 공 $C(0, 1)$은 [[complex-plane-as-metric-space|복소평면의 거리]], 자연수의 복소 거듭제곱은 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 것이다. 올림 계승은 [[rising-factorial|올림 계승]], 정함수 $\mathsf{G}$는 [[gamma-limit-product|감마함수의 역수를 만드는 극한]], $P$와 $\Gamma$는 [[extended-gamma-function|감마함수의 연장과 극]], ${}_2F_1$은 [[hypergeometric-series|초기하급수]]의 것이다. 급수의 절대수렴은 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]], 함수항 급수의 고른 수렴은 [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]], 왼쪽에서의 극한은 [[one-sided-limit|한쪽 극한]]의 것이고, 복소수값 함수에서는 실수부와 허수부에서 따로 취한다.

$a$, $b$는 복소수이고 $c \in P$라 하자. $\delta = c - a - b$로 두고, 초기하급수의 계수를
$$
A_n = \frac{a^{\overline{n}}\,b^{\overline{n}}}{c^{\overline{n}}\,n!}
$$
으로 쓴다. 다음이 성립한다.

1. (**계수의 크기**)
   $$
   \lim_{n \to \infty} n^{1 + \delta}\,A_n = \Gamma(c)\,\mathsf{G}(a)\,\mathsf{G}(b)
   $$
   이다. 따라서 $a$, $b$, $c$로 정해지는 실수 $C$가 있어 모든 자연수 $n$에서 $|A_n| \le C\,n^{-1 - \operatorname{Re}\delta}$이다. 특히 $c = a + b$이면 $n A_n$이 $\Gamma(a + b)\,\mathsf{G}(a)\,\mathsf{G}(b)$로 수렴한다.
2. (**닫힌 원판에서의 수렴**) $\operatorname{Re}\delta > 0$이라 하자. $|z| \le 1$인 모든 $z$에서 초기하급수는 절대수렴하고, 함수항 급수로서 $C(0, 1)$ 위에서 고르게 수렴한다. 따라서 $z$에서의 값이 ${}_2F_1(a, b; c; z)$인 함수 $C(0, 1) \to \mathbb{C}$는 연속이다. 특히 $n A_n$은 $0$으로 수렴하고, 실수 $x$에 대하여
   $$
   \begin{aligned}
   &\lim_{x \to 1^-} {}_2F_1(a, b; c; x) \\
   &\quad = {}_2F_1(a, b; c; 1)
   \end{aligned}
   $$
   이다.
3. (**$1$에서 커지는 경우**) $a$, $b$, $c$가 양의 실수이고 $c \le a + b$이면 ${}_2F_1(a, b; c; x)$는 $0 \le x < 1$에서 $x$의 순증가함수이고 위로 유계가 아니다. 곧 모든 실수 $B$에 대하여 $0 \le x_0 < 1$인 실수 $x_0$이 있어 $x_0 \le x < 1$이면 ${}_2F_1(a, b; c; x) > B$이다. 이때 초기하급수는 $z = 1$에서 발산한다.
:::

:::english
Complex numbers and $\operatorname{Re}$ are those of the entry on complex numbers, the convention for writing real numbers in the place of complex numbers that of the entry on the field of complex numbers, the absolute value that of the entry on the modulus, the closed ball $C(0, 1)$ that of the entry on the metric of the complex plane, and complex powers of natural numbers those of the entry on complex powers of a positive real. Rising factorials are those of the entry on rising factorials, the entire function $\mathsf{G}$ that of the entry on the limit giving the reciprocal of the gamma function, $P$ and $\Gamma$ those of the entry on the extension of the gamma function and its poles, and ${}_2F_1$ that of the entry on the hypergeometric series. Absolute convergence of series is that of the entry on absolute convergence of complex series, uniform convergence of series of functions that of the entry on uniform convergence and integrals of complex-valued functions, and limits from the left those of the entry on one-sided limits.

Let $a$, $b$ be complex numbers and $c \in P$. Put $\delta = c - a - b$ and write the coefficients of the hypergeometric series as
$$
A_n = \frac{a^{\overline{n}}\,b^{\overline{n}}}{c^{\overline{n}}\,n!} .
$$
The following hold.

1. (Size of the coefficients)
   $$
   \lim_{n \to \infty} n^{1 + \delta}\,A_n = \Gamma(c)\,\mathsf{G}(a)\,\mathsf{G}(b) .
   $$
   Hence there is a real number $C$ determined by $a$, $b$, $c$ such that $|A_n| \le C\,n^{-1 - \operatorname{Re}\delta}$ for every natural number $n$. In particular, if $c = a + b$, then $n A_n$ converges to $\Gamma(a + b)\,\mathsf{G}(a)\,\mathsf{G}(b)$.
2. (Convergence on the closed disc) Let $\operatorname{Re}\delta > 0$. For every $z$ with $|z| \le 1$ the hypergeometric series converges absolutely, and as a series of functions it converges uniformly on $C(0, 1)$. Hence the function $C(0, 1) \to \mathbb{C}$ whose value at $z$ is ${}_2F_1(a, b; c; z)$ is continuous. In particular $n A_n$ converges to $0$, and for real $x$
   $$
   \begin{aligned}
   &\lim_{x \to 1^-} {}_2F_1(a, b; c; x) \\
   &\quad = {}_2F_1(a, b; c; 1) .
   \end{aligned}
   $$
3. (The case of growth at $1$) If $a$, $b$, $c$ are positive real numbers and $c \le a + b$, then ${}_2F_1(a, b; c; x)$ is a strictly increasing function of $x$ for $0 \le x < 1$ and is not bounded above. That is, for every real number $B$ there is a real number $x_0$ with $0 \le x_0 < 1$ such that ${}_2F_1(a, b; c; x) > B$ whenever $x_0 \le x < 1$. In this case the hypergeometric series diverges at $z = 1$.
:::

## 직관

수렴 반지름이 $1$이라는 것만으로는 $|z| = 1$인 점에서 무슨 일이 일어나는지 알 수 없습니다. 그곳에서는 $z^n$이 항을 줄여 주지 않으므로 계수가 스스로 작아져야 합니다. 얼마나 빨리 작아지는지는 $\delta = c - a - b$ 하나로 정해집니다. 항이 도중에 $0$이 되지 않으면 계수는 $n^{-1-\delta}$의 상수배처럼 움직입니다. $\sum n^{-p}$은 $p > 1$일 때에만 수렴하므로 $\operatorname{Re}\delta = 0$이 경계가 됩니다.

$\delta$의 실수부가 양수이면 급수는 경계까지 잘 수렴하고, 안쪽의 값은 경계의 값으로 이어집니다. $z = 1$에서의 합을 계산해 두면 $1$ 근처의 함숫값까지 알게 되는 셈입니다. 매개변수가 모두 양수이고 $\delta \le 0$이면 계수가 $\frac{1}{n}$의 상수배보다 작아지지 않아, 조화급수가 발산하는 것과 같은 까닭으로 $x$가 $1$로 갈 때 값이 한없이 커집니다. $\delta = 0$은 겨우 커지는 경우입니다. 예를 들어 ${}_2F_1$의 첨자를 빼고 $F$로 쓰면 $F(1, 1; 2; x)$의 계수는 $\frac{1}{n + 1}$이고 합은 로그입니다. 아래의 예시에서도 첨자를 빼고 씁니다.

## 증명

:::idea
계수를 올림 계승의 몫 둘의 곱 $\frac{a^{\overline{n}}}{c^{\overline{n}}} \cdot \frac{b^{\overline{n}}}{1^{\overline{n}}}$으로 나누어 각각의 크기를 안다. (2)는 $\sum n^{-1-\operatorname{Re}\delta}$으로 누르는 판정법이고, (3)은 조화급수의 부분합으로 아래에서 받치는 것이다.
:::

:::hint
두 올림 계승의 몫 $\frac{a^{\overline{n}}}{c^{\overline{n}}}$은 $n$의 몇 제곱처럼 움직이는가?
:::

:::hint
(3)에서 부분합 $\sum_{n=N}^{K} A_n x^n$은 $x$의 다항식이다. $K$를 먼저 고르고 $x$를 나중에 $1$로 보낸다.
:::

:::proof
**1의 증명.** $n! = 1^{\overline{n}}$이고 $1 \in P$이므로, [[rising-factorial|올림 계승]]의 (7)을 $(a, c)$와 $(b, 1)$에 쓰면
$$
\begin{aligned}
\frac{a^{\overline{n}}}{c^{\overline{n}}}\,n^{c-a} &\to \Gamma(c)\,\mathsf{G}(a), \\
\frac{b^{\overline{n}}}{1^{\overline{n}}}\,n^{1-b} &\to \Gamma(1)\,\mathsf{G}(b) = \mathsf{G}(b)
\end{aligned}
$$
이다. $(c - a) + (1 - b) = 1 + \delta$이므로 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (3)의 (i)과 [[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (2)에 의해 첫 식이 나온다. 같은 항목의 (4)에 의해 수렴하는 수열의 절댓값은 수렴하므로 유계이고, $|n^{1+\delta}| = n^{1 + \operatorname{Re}\delta}$이므로 둘째 문장이 나온다. 셋째 문장은 $\delta = 0$인 경우이다.

**2의 증명.** $p = 1 + \operatorname{Re}\delta > 1$이라 하자. $|z| \le 1$이고 $n \ge 1$이면 (1)에 의해 $|A_n z^n| \le C n^{-p}$이고, $n = 0$이면 $|A_0| = 1$이다. [[p-series|p-급수]]의 (1)에 의해 $\sum_{n=1}^{\infty} n^{-p}$은 수렴하므로, [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]]의 (3)의 (iv)에 의해 급수는 절대수렴하고 $C(0, 1)$ 위에서 고르게 수렴한다. 부분합은 $z$의 다항식이므로 연속이고, 같은 항목의 (2)에 의해 합도 연속이다. $|n A_n| \le C n^{-\operatorname{Re}\delta}$이고 p-급수의 (5)에 의해 오른쪽은 $0$으로 수렴한다. 마지막 식은 $1$에서의 연속을 $0 \le x < 1$인 실수에서 쓴 것이다.

**3의 증명.** $A_0 = 1$이고 모든 $A_n$은 양수이다. $0 \le x < y < 1$이면 모든 $n$에서 $A_n x^n \le A_n y^n$이고 $n = 1$에서는 순부등식이 성립하므로 $F(x) < F(y)$이다. 여기서 $F(x) = {}_2F_1(a, b; c; x)$이다.

$1 + \delta \le 1$이다. 양의 실수에서 $\mathsf{G}$의 값은 $1/\Gamma$이고 $\Gamma$의 값은 양수이므로([[complex-gamma-function|복소 감마함수]]의 (2), [[gamma-function|감마함수]]의 (3)) (1)의 극한 $L = \Gamma(c)\,\mathsf{G}(a)\,\mathsf{G}(b)$는 양수이다. 따라서 자연수 $N$이 있어 $n \ge N$이면 $n^{1+\delta} A_n \ge \frac{L}{2}$이고, $n^{1+\delta} \le n$이므로
$$
A_n \ge \frac{L}{2n}
$$
이다.

$B$를 실수라 하자. [[harmonic-series-diverges|조화급수의 발산]]의 (3)에 의해 자연수 $K \ge N$이 있어 $\sum_{n=N}^{K} \frac{L}{2n} > |B| + 1$이다. $p(x) = \sum_{n=N}^{K} A_n x^n$은 연속이고 $p(1) > |B| + 1$이므로, $0 \le x_0 < 1$인 $x_0$이 있어 $x_0 \le x < 1$이면 $p(x) > |B|$이다. 나머지 항은 $0$ 이상이므로 그런 $x$에서 $F(x) \ge p(x) > |B| \ge B$이다. 초기하급수가 $1$에서 수렴한다면 모든 $0 \le x < 1$에서 $F(x) \le \sum_{n=0}^{\infty} A_n$이 되어 방금 보인 것과 어긋난다.
:::

## 예시와 반례

:::example[$F(1, 1; 3; z)$]
$\delta = 1$이므로 닫힌 원판 전체에서 수렴합니다. $3^{\overline{n}} = \frac{(n + 2)!}{2}$이므로 계수는
$$
A_n = \frac{2\,n!}{(n + 2)!} = \frac{2}{(n + 1)(n + 2)}
$$
입니다. $n^2 A_n$은 $2$로 수렴하고, (1)의 오른쪽도 $\Gamma(3)\,\mathsf{G}(1)^2 = 2$입니다. $1$에서의 합은 $2\sum_{n=0}^{\infty}\bigl(\frac{1}{n + 1} - \frac{1}{n + 2}\bigr) = 2$입니다.
:::

:::example[$c = a + b$인 경우의 계수]
$a = b = \frac{1}{2}$, $c = 1$이면 $A_n = \Bigl(\frac{(1/2)^{\overline{n}}}{n!}\Bigr)^2$이고, (1)에 의해 $n A_n$은 $\mathsf{G}(1/2)^2 = \frac{1}{\pi}$로 수렴합니다. (3)에 의해 $F(\frac{1}{2}, \frac{1}{2}; 1; x)$는 $x$가 $1$로 갈 때 한없이 커집니다.
:::

:::counterexample[양수라는 가정이 없으면 커지지 않을 수 있다]
(3)에서 $a$, $b$, $c$가 양수라는 가정을 빼면 $c \le a + b$만으로는 모자랍니다. $a = -1$, $b = 3$, $c = 1$이면 $c \le a + b = 2$이지만
$$
F(-1, 3; 1; x) = 1 - 3x
$$
이므로 $0 \le x < 1$에서 $1$ 이하입니다. 이 경우 (1)의 극한은 $\mathsf{G}(-1) = 0$ 때문에 $0$입니다.
:::

## 확인 질문

:::check[$1$에서 수렴하는 $c$]
$c$가 양의 실수일 때 $F(\frac{1}{2}, 1; c; z)$의 급수가 $z = 1$에서 수렴하는 $c$를 모두 구하십시오.

**답.** $\delta = c - \frac{3}{2}$입니다. $c > \frac{3}{2}$이면 (2)에 의해 수렴하고, $0 < c \le \frac{3}{2}$이면 (3)에 의해 발산합니다. 따라서 $c > \frac{3}{2}$일 때입니다.
:::

:::check[도함수와 경계]
$F(1, 1; 3; x)$는 $x \to 1^-$에서 수렴합니다. 그 도함수도 수렴합니까?

**답.** 아닙니다. 도함수는 $\frac{1}{3}F(2, 2; 4; x)$이고, 이 급수에서는 $c = a + b = 4$이므로 (3)에 의해 위로 유계가 아닙니다. 도함수를 취하면 $a$, $b$, $c$가 $1$씩 커져 $c - a - b$가 $1$ 줄어듭니다.
:::
