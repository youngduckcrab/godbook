---
title: 디리클레 지표의 짝 급수
title_en: Companion Series of Dirichlet Characters
aliases: [χ(n) ln n / n 의 급수, χ(n)/√n 의 급수, J_χ, companion series, twisted log series]
kind: theorem
field: number-theory
msc: ["11M06", "40A05"]
level: undergrad
summary: 주 지표가 아닌 법 q 의 디리클레 지표 χ 에서 χ(n) ln n/n 의 급수와 χ(n)/√n 의 급수는 수렴한다. ln n/n 은 n ≥ 3 에서 순감소하고, χ(n) ln n/n 의 M 부터의 꼬리는 φ(q) ln M/M 이하이다. 그 합 J_χ 와 실수 y 까지의 부분합 U_χ(y) 의 차는 y ≥ 1 에서 2φ(q)(1 + ln y)/y 이하이고, |J_χ| ≤ 2φ(q) 이다. χ(n)/√n 의 M 부터의 구간합과 꼬리는 φ(q)/√M 이하이다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, archimedean-property, floor-function, square-root-exists, sequence, limit-of-sequence, tail-of-a-sequence, limit-at-infinity, natural-logarithm, laws-of-logarithm, real-power, limits-of-exponential-logarithm-and-powers, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-triangle-inequality, complex-finite-sum, complex-series, euler-phi-function, dirichlet-character, products-and-conjugates-of-dirichlet-characters, real-dirichlet-characters, partial-sums-of-dirichlet-characters, dirichlet-characters-examples, tail-bound-for-complex-dirichlet-series-test, dirichlet-l-value-at-one]
proof: full
sources:
  - ref: metamath-set-mm
    loc: "set.mm:414052, dchrvmasumlema; set.mm:414819, dchrisum0lema; set.mm:413944, dchrvmasum.1; set.mm:413947, dchrvmasum.2; set.mm:391082, logdivle"
    checked: original
    note: "출처의 dchrvmasumlema(set.mm:414052)는 주석(414048–414051)이 'Apply ~ dchrisum for the function ` log ( y ) / y ` , which is decreasing above ` _e ` (or above 3, the nearest integer bound)' 라고 적는 대로, 주 지표가 아닌 X 와 F(a) = X(L(a))·(log a/a)(가정 dchrvmasumlema.f, 414046)에 대해 부분합 수열이 어떤 t 로 수렴하고, 0 이상인 실수 c 가 있어 3 이상인 모든 실수 y 에서 |seq 1 (+, F)(⌊y⌋) − t| ≤ c·(log y/y) 라는 것이다. 이 항목의 (2)와 (3)이 같은 꼴의 내용이고(출처의 오차 어림은 y ≥ 3 에서만 진술한다), 증명도 dchrisum 을 이 무게에 쓰는 같은 길이다. 단조감소는 출처에서 logdivle(set.mm:391082; log x/x 는 e 이상의 실수에서 감소한다)로 얻고, 이 항목의 (1)은 n ≥ 3 인 정수에서 자연로그의 어림으로 증명한다. dchrvmasumlem2 의 가정 dchrvmasum.1(413944)과 dchrvmasum.2(413947)는 m ≥ 3 에서 |F − T| ≤ C·(log m/m), 1 ≤ m < 3 에서 |F − T| ≤ R 로 두 범위를 나누어 가정한다. 이 항목의 (3)은 1 ≤ y < 2 를 따로 다루어 1 이상인 모든 y 에서 한 식으로 진술한다. dchrisum0lema(set.mm:414819)는 주석(414817–414818)이 'Apply ~ dchrisum for the function ` 1 / sqrt y `' 라고 적는 대로 F(a) = X(L(a))/√a(가정 dchrisum0lem1.f, 414815)에 대해 1 이상인 모든 실수 y 에서 오차가 c/√y 이하라는 것이고, 이 항목의 (4)의 꼬리 어림과 같은 꼴이다. 출처는 상수 c 를 밝히지 않으며, 이 항목의 상수 φ(q) ln M/M, 2φ(q)(1 + ln y)/y, φ(q)/√M 은 이 사이트가 정한 것이다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 작은 y 경우의 상수와 법 3 의 예를 다시 계산"
---

:::statement
$q$는 자연수이다. $\mathfrak{X}_q$, 주 지표 $\chi_0$와 그 성질의 번호는 [[dirichlet-character|법 q 의 디리클레 지표]], 켤레 지표 $\overline{\chi}$는 [[products-and-conjugates-of-dirichlet-characters|디리클레 지표의 곱과 켤레]], 실수값 디리클레 지표는 [[real-dirichlet-characters|실수값 디리클레 지표]], $\varphi$는 [[euler-phi-function|오일러 피 함수]], 바닥 $\lfloor y \rfloor$는 [[floor-function|바닥 함수]], 자연로그 $\ln$은 [[natural-logarithm|자연로그]], 제곱근 $\sqrt{n}$은 [[square-root-exists|제곱근의 존재]]의 것이다. 유한 합 $\sum_{n=M}^{K}$은 [[complex-finite-sum|복소수의 유한 합]], 첫 번호가 $M$인 항의 급수와 그 합 $\sum_{n=M}^{\infty}$는 [[complex-series|복소 급수]]의 것이다. $\chi(n) \ln n/n$과 $\chi(n)/\sqrt{n}$은 $\chi(n)$과, 실수 $\ln n/n$, $1/\sqrt{n}$을 복소수로 읽은 것의 곱이다.

**부분합 $U_\chi$.** $\chi \in \mathfrak{X}_q$와 실수 $y$에 대하여
$$
U_\chi(y) = \begin{cases} \displaystyle\sum_{n=1}^{\lfloor y \rfloor} \frac{\chi(n) \ln n}{n} & (y \ge 1), \\ 0 & (y < 1) \end{cases}
$$
로 둔다. 이 강의에서 $U_\chi$는 이 함수를 가리킨다.

다음이 성립한다. (2)–(5)에서 $\chi \in \mathfrak{X}_q$이고 $\chi \ne \chi_0$이다.

1. (단조) $3$ 이상인 모든 정수 $n$에서
   $$
   \frac{\ln(n + 1)}{n + 1} < \frac{\ln n}{n}
   $$
   이다. 또 $3$ 이상인 정수 $n$에서 $0 < \ln n/n$이고, $n$번째 항이 $\ln n/n$인 수열은 $0$으로 수렴한다.
2. (짝 급수와 꼬리) $n \ge 1$에서 정해진 항 $\chi(n) \ln n/n$의 급수는 수렴한다. 그 합을
   $$
   J_\chi = \sum_{n=1}^{\infty} \frac{\chi(n) \ln n}{n}
   $$
   로 쓰고, 이 강의에서 $J_\chi$는 이 수를 가리킨다. $M$이 $3$ 이상인 정수이고 $K$가 $M - 1 \le K$인 정수이면
   $$
   \Bigl|\sum_{n=M}^{K} \frac{\chi(n) \ln n}{n}\Bigr| \le \frac{\varphi(q) \ln M}{M}
   $$
   이고, $n \ge M$에서 정해진 항 $\chi(n) \ln n/n$의 급수는 수렴하며
   $$
   \Bigl|\sum_{n=M}^{\infty} \frac{\chi(n) \ln n}{n}\Bigr| \le \frac{\varphi(q) \ln M}{M}
   $$
   이다.
3. (고른 어림) $1$ 이상인 모든 실수 $y$에서
   $$
   \bigl|J_\chi - U_\chi(y)\bigr| \le \frac{2\varphi(q)\,(1 + \ln y)}{y}
   $$
   이다. $y \ge 2$이면 왼쪽은 $\varphi(q)(1 + \ln y)/y$ 이하이다. 특히 $|J_\chi| \le 2\varphi(q)$이다.
4. ($1/\sqrt{n}$을 곱한 급수) $M$이 자연수이고 $K$가 $M - 1 \le K$인 정수이면
   $$
   \Bigl|\sum_{n=M}^{K} \frac{\chi(n)}{\sqrt{n}}\Bigr| \le \frac{\varphi(q)}{\sqrt{M}}
   $$
   이다. 모든 자연수 $M$에서 $n \ge M$에서 정해진 항 $\chi(n)/\sqrt{n}$의 급수는 수렴하고, 그 합의 크기도 $\varphi(q)/\sqrt{M}$ 이하이다. 특히 $y$가 양의 실수이고 $K$가 $\lfloor y \rfloor \le K$인 정수이면
   $$
   \begin{aligned}
   \Bigl|\sum_{n=\lfloor y \rfloor + 1}^{K} \frac{\chi(n)}{\sqrt{n}}\Bigr| &\le \frac{\varphi(q)}{\sqrt{\lfloor y \rfloor + 1}} \\
   &< \frac{\varphi(q)}{\sqrt{y}}
   \end{aligned}
   $$
   이다.
5. (켤레와 실수값) $J_{\overline{\chi}} = \overline{J_\chi}$이고, 모든 실수 $y$에서 $U_{\overline{\chi}}(y) = \overline{U_\chi(y)}$이다. $\chi$가 실수값 디리클레 지표이면 $J_\chi$는 실수인 복소수이다.
:::

:::english
Let $q$ be a natural number; $\mathfrak{X}_q$, $\chi_0$, conjugate and real Dirichlet characters, $\varphi$, the floor, $\ln$, square roots, finite sums and complex series are those of the corresponding entries. $\chi(n)\ln n/n$ and $\chi(n)/\sqrt{n}$ are products of $\chi(n)$ with the real numbers $\ln n/n$, $1/\sqrt{n}$ read as complex numbers.

**Partial sums $U_\chi$.** For $\chi \in \mathfrak{X}_q$ and a real $y$, let $U_\chi(y) = \sum_{n=1}^{\lfloor y \rfloor} \chi(n)\ln n/n$ if $y \ge 1$ and $U_\chi(y) = 0$ if $y < 1$.

The following hold; in (2)–(5), $\chi \in \mathfrak{X}_q$ and $\chi \ne \chi_0$.

1. (Monotonicity) $\ln(n+1)/(n+1) < \ln n/n$ for every integer $n \ge 3$. Also $0 < \ln n/n$ for integers $n \ge 3$, and the sequence with $n$th term $\ln n/n$ converges to $0$.
2. (The companion series and its tails) The series of the terms $\chi(n)\ln n/n$, $n \ge 1$, converges; its sum is written $J_\chi$. For an integer $M \ge 3$ and an integer $K \ge M - 1$, $\bigl|\sum_{n=M}^{K} \chi(n)\ln n/n\bigr| \le \varphi(q)\ln M/M$; the series of the terms with $n \ge M$ converges and its sum has modulus at most $\varphi(q)\ln M/M$.
3. (Uniform bound) For every real $y \ge 1$, $|J_\chi - U_\chi(y)| \le 2\varphi(q)(1 + \ln y)/y$. If $y \ge 2$, the left side is at most $\varphi(q)(1 + \ln y)/y$. In particular $|J_\chi| \le 2\varphi(q)$.
4. (The series with weight $1/\sqrt{n}$) For a natural number $M$ and an integer $K \ge M - 1$, $\bigl|\sum_{n=M}^{K} \chi(n)/\sqrt{n}\bigr| \le \varphi(q)/\sqrt{M}$. For every natural number $M$, the series of the terms $\chi(n)/\sqrt{n}$, $n \ge M$, converges and its sum has modulus at most $\varphi(q)/\sqrt{M}$. In particular, for a positive real $y$ and an integer $K \ge \lfloor y \rfloor$, $\bigl|\sum_{n=\lfloor y \rfloor + 1}^{K} \chi(n)/\sqrt{n}\bigr| \le \varphi(q)/\sqrt{\lfloor y \rfloor + 1} < \varphi(q)/\sqrt{y}$.
5. (Conjugates and real values) $J_{\overline{\chi}} = \overline{J_\chi}$ and $U_{\overline{\chi}}(y) = \overline{U_\chi(y)}$ for every real $y$. If $\chi$ is a real Dirichlet character, $J_\chi$ is a real complex number.
:::

## 직관

[[dirichlet-l-value-at-one|L(1, χ)]]에서 무게 $1/n$에 쓴 꼬리 어림을 다른 무게에도 쓸 수 있습니다. 무게가 단조감소하며 $0$으로 가기만 하면 되기 때문입니다. 이 항목은 뒤 단원에서 쓸 두 무게 $\ln n/n$과 $1/\sqrt{n}$을 다룹니다. 앞의 것은 4단원에서 지표를 곱한 폰 망골트 함수의 합을 계산할 때, 뒤의 것은 6단원에서 실수값 지표의 $L(1, \chi) \ne 0$을 보일 때 나옵니다.

$\ln n/n$은 처음부터 줄어들지는 않습니다. $n = 1, 2, 3$에서 값이 $0$, $\ln 2/2$, $\ln 3/3$으로 늘어나고, $n = 3$부터 줄어듭니다. 그래서 꼬리 어림은 $M \ge 3$에서만 쓰고, (3)에서 $1 \le y < 2$이면 앞의 두 항을 따로 셉니다. 그 경우에 상수 $2$가 필요하고, 그것을 닫는 데 주 지표가 아닌 지표에서 $\varphi(q) \ge 2$라는 것을 씁니다.

## 증명

:::idea
(1)은 $\ln(n + 1) = \ln n + \ln(1 + 1/n)$과 $\ln(1 + 1/n) < 1/n$, $\ln n \ge \ln 3 > 1$을 씁니다. (2)와 (4)는 꼬리 어림 항목을 각 무게에 쓴 것입니다. (3)은 $y \ge 2$이면 $\lfloor y \rfloor + 1$부터의 꼬리를 (2)로 누르고, $1 \le y < 2$이면 $U_\chi(y) = 0$이라 $J_\chi$ 전체를 어림합니다.
:::

:::proof
**1의 증명.** $n$을 $3$ 이상인 정수라 하자. [[laws-of-logarithm|로그의 성질]]의 (1)에 의해 $\ln(n + 1) = \ln n + \ln\bigl((n + 1)/n\bigr)$이다. $(n + 1)/n \ne 1$이므로 [[natural-logarithm|자연로그]]의 (6)에 의해 $\ln\bigl((n + 1)/n\bigr) < (n + 1)/n - 1 = 1/n$이고, 따라서
$$
n \ln(n + 1) < n \ln n + 1
$$
이다. 한편 [[real-power|양수의 실수 거듭제곱]]의 (8)에 의해 $e < 3 \le n$이고, 그 항목의 (5)에 의해 $\ln e = 1$이므로 자연로그의 (3)에 의해 $1 < \ln n$이다. 그러면
$$
\begin{aligned}
&(n + 1) \ln n - n \ln(n + 1) \\
&\quad > (n + 1)\ln n - n \ln n - 1 \\
&\quad = \ln n - 1 > 0
\end{aligned}
$$
이다. 양변을 양수 $n(n + 1)$로 나누면 $\ln n/n - \ln(n + 1)/(n + 1) > 0$이다. 또 $1 < \ln n$과 $0 < n$에서 $0 < \ln n/n$이다.

마지막 문장: [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 $\mathbb{R}_{>0}$ 위에서 $x$에서의 값이 $\ln x/x$인 함수는 $\infty$에서 $0$으로 수렴한다. $\mathbb{N} \subseteq \mathbb{R}_{>0}$이므로 [[limit-at-infinity|무한대에서의 극한]]의 (7)의 (ii)에 의해 $n$번째 항이 $\ln n/n$인 수열은 $0$으로 수렴한다.

**2의 증명.** [[dirichlet-character|법 q 의 디리클레 지표]]의 (4)에 의해 $\varphi(q) \ge 2$이다. [[tail-bound-for-complex-dirichlet-series-test|복소수 항의 디리클레 판정법과 꼬리 어림]]을 $m = 3$, $a_n = \chi(n)$, $b_n = \ln n/n$, $B = \varphi(q)$로 쓴다. (가)는 (1)의 첫 문장이다. (나) $j$번째 항이 $b_{j+2}$인 수열은 $n$번째 항이 $\ln n/n$인 수열의 $2$-꼬리이므로, (1)과 [[tail-of-a-sequence|수열의 꼬리]]의 (1)에 의해 $0$으로 수렴한다. (다) $3 \le M \le K$이면 [[partial-sums-of-dirichlet-characters|디리클레 지표의 부분합]]의 (4)와 (1)에 의해 $\bigl|\sum_{n=M}^{K} \chi(n)\bigr| \le \varphi(q)$이다.

그 항목의 (2)에 의해 $3 \le M \le K$에서 구간합의 크기는 $\varphi(q)\ln M/M$ 이하이다. $K = M - 1$이면 빈 합 $0$이고 (1)에 의해 $0 < \varphi(q)\ln M/M$이다. 그 항목의 (3)에 의해 $M \ge 3$이면 $n \ge M$에서 정해진 항의 급수가 수렴하고 그 합의 크기가 $\varphi(q)\ln M/M$ 이하이다. 특히 $n \ge 3$에서 정해진 항의 급수가 수렴하므로, [[complex-series|복소 급수]]의 (4)를 $m = 1$, $K = 2$에 쓰면 $n \ge 1$에서 정해진 항의 급수도 수렴한다.

**3의 증명.** $y \ge 1$이라 하고 $N = \lfloor y \rfloor$로 두면 [[floor-function|바닥 함수]]의 (1), (2)에 의해 $1 \le N \le y < N + 1$이다. 복소 급수의 (4)를 $m = 1$, $K = N$에 쓰면
$$
J_\chi - U_\chi(y) = \sum_{n=N+1}^{\infty} \frac{\chi(n)\ln n}{n}
$$
이다. 또 [[natural-logarithm|자연로그]]의 (3)에 의해 $0 \le \ln y$이다.

$y \ge 2$인 경우: $N \ge 2$이므로 $N + 1 \ge 3$이고, (2)에 의해 $|J_\chi - U_\chi(y)| \le \varphi(q)\ln(N + 1)/(N + 1)$이다. $N + 1 \le y + 1 \le 2y$이므로 자연로그의 (3)과 로그의 성질의 (1), 자연로그의 (6)에 의해
$$
\begin{aligned}
\ln(N + 1) &\le \ln(2y) = \ln 2 + \ln y \\
&< 1 + \ln y
\end{aligned}
$$
이다. 또 (1)에 의해 $0 < \ln(N + 1)$이고 $y < N + 1$이므로 $1/(N + 1) < 1/y$이다. 두 부등식을 곱해
$$
\begin{aligned}
\frac{\varphi(q)\ln(N + 1)}{N + 1} &\le \frac{\varphi(q)(1 + \ln y)}{y} \\
&\le \frac{2\varphi(q)(1 + \ln y)}{y}
\end{aligned}
$$
이다.

$1 \le y < 2$인 경우: $N = 1$이고 $\ln 1 = 0$이므로 $U_\chi(y) = \chi(1)\ln 1/1 = 0$이다. 복소 급수의 (4)를 $m = 1$, $K = 2$에 쓰면 $J_\chi = 0 + \chi(2)\ln 2/2 + \sum_{n=3}^{\infty} \chi(n)\ln n/n$이다. 디리클레 지표의 (3)에 의해 $|\chi(2)| \le 1$이고, 자연로그의 (6)에 의해 $\ln 2 < 1$, $\ln 3 < 2$이므로, [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)와 (2)를 $M = 3$에 쓴 것에 의해
$$
|J_\chi| \le \frac{\ln 2}{2} + \frac{\varphi(q)\ln 3}{3} < \frac12 + \frac{2\varphi(q)}{3}
$$
이다. $\varphi(q) \ge 2$이므로 $\tfrac12 \le \tfrac{\varphi(q)}{4} < \tfrac{\varphi(q)}{3}$이고, 따라서 $|J_\chi| < \varphi(q)$이다. 한편 $1 + \ln y \ge 1$이고 $0 < y < 2$이므로 $2\varphi(q)(1 + \ln y)/y > 2\varphi(q)/2 = \varphi(q)$이다. 두 부등식을 이으면 된다.

마지막 문장: $y = 1$이면 $U_\chi(1) = 0$이고 $2\varphi(q)(1 + \ln 1)/1 = 2\varphi(q)$이다.

**4의 증명.** 꼬리 어림 항목을 $m = 1$, $a_n = \chi(n)$, $b_n = 1/\sqrt{n}$, $B = \varphi(q)$로 쓴다. (가) $n < n + 1$이므로 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $0 < \sqrt{n} < \sqrt{n + 1}$이고, [[order-properties-of-reals|실수의 순서의 성질]]의 (6)의 (ii)에 의해 $1/\sqrt{n + 1} < 1/\sqrt{n}$이다. (나) $\varepsilon$이 양의 실수이면 [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 $1/N < \varepsilon\varepsilon$인 자연수 $N$이 있다. $n \ge N$이면 위와 같이 $1/\sqrt{n} \le 1/\sqrt{N}$이고, $(1/\sqrt{N})(1/\sqrt{N}) = 1/N < \varepsilon\varepsilon$이며 $0 < 1/\sqrt{N}$, $0 < \varepsilon$이므로 제곱근의 존재의 (2)에 의해 $1/\sqrt{N} < \varepsilon$이다. 따라서 $|1/\sqrt{n} - 0| < \varepsilon$이고 이 수열은 $0$으로 수렴한다. (다)는 2의 증명과 같다.

구간합과 꼬리의 어림은 꼬리 어림 항목의 (2), (3)이고, $K = M - 1$이면 빈 합 $0$이다. 마지막 문장: $N = \lfloor y \rfloor \ge 0$이고 $M = N + 1$은 자연수이므로 앞 문장에 의해 왼쪽은 $\varphi(q)/\sqrt{N + 1}$ 이하이다. $0 < y < N + 1$이므로 제곱근의 존재의 (2)에 의해 $\sqrt{y} < \sqrt{N + 1}$이고, 실수의 순서의 성질의 (6)의 (ii)에 의해 $\varphi(q)/\sqrt{N + 1} < \varphi(q)/\sqrt{y}$이다.

**5의 증명.** [[dirichlet-l-value-at-one|L(1, χ)]]의 (4)의 증명에서 $1/n$을 실수 $\ln n/n$으로 바꾸면 같다. 곧 [[products-and-conjugates-of-dirichlet-characters|디리클레 지표의 곱과 켤레]]의 (1), (2)에 의해 $\overline{\chi} \in \mathfrak{X}_q$이고 $\overline{\chi} \ne \chi_0$이며, [[complex-conjugate|켤레복소수]]의 (2), (4)와 복소 급수의 (6), [[complex-finite-sum|복소수의 유한 합]]의 (5)에 의해 켤레가 급수와 유한 합을 지나간다. $\chi = \iota \circ s$이면 [[complex-field|복소수체]]의 (2)에 의해 $\chi(n)\ln n/n = \iota\bigl(s(n)\ln n/n\bigr)$이고, 복소 급수의 (3)에 의해 $J_\chi$는 실수 항의 급수의 합을 $\iota$로 옮긴 것이다. $\blacksquare$
:::

## 예시와 반례

:::counterexample[ln n/n 은 n = 1, 2, 3 에서 늘어난다]
$\ln 1/1 = 0 < \ln 2/2$입니다([[natural-logarithm|자연로그]]의 (6)의 $0 < \ln 2$). 또 [[laws-of-logarithm|로그의 성질]]의 (3)에 의해 $3\ln 2 = \ln 8 < \ln 9 = 2\ln 3$이므로 $\ln 2/2 < \ln 3/3$입니다. 그래서 (1)의 단조는 $n = 1, 2$에서 성립하지 않고, 꼬리 어림 항목을 쓸 때 첫 번호 $m$을 $3$으로 둡니다. 수치로는 $\ln 2/2 \approx 0.3466$, $\ln 3/3 \approx 0.3662$, $\ln 4/4 \approx 0.3466$입니다.
:::

:::example[법 4 의 지표에서 y = 3]
법 $4$의 주 지표가 아닌 지표 $\chi$는 $n$이 법 $4$로 $1$이면 $1$, $3$이면 $-1$, 짝수이면 $0$입니다([[dirichlet-characters-examples|디리클레 지표의 예]]의 (2)). $y = 3$이면
$$
U_\chi(3) = 0 + 0 - \frac{\ln 3}{3} \approx -0.3662
$$
이고, (3)에 의해 $|J_\chi - U_\chi(3)| \le \varphi(4)(1 + \ln 3)/3 = 2(1 + \ln 3)/3 \approx 1.399$입니다. 프로그램으로 계산한 값은 $J_\chi \approx -0.1929$로, 차는 약 $0.173$입니다. (5)에 의해 $J_\chi$는 실수인 복소수입니다.
:::

## 확인 질문

:::check[(4)의 마지막 식에서 $K = \lfloor y \rfloor$이면 왼쪽은 무엇입니까?]
$\sum_{n=\lfloor y \rfloor + 1}^{\lfloor y \rfloor}$은 빈 합이므로 $0$이고, 부등식은 $0 \le \varphi(q)/\sqrt{\lfloor y \rfloor + 1}$이 되어 참입니다.
:::

:::check[(3)에서 $y \ge 2$일 때 상수 $1$로 충분한 까닭은 무엇입니까?]
$y \ge 2$이면 $J_\chi - U_\chi(y)$는 $\lfloor y \rfloor + 1 \ge 3$부터의 꼬리이므로 (2)의 꼬리 어림이 바로 쓰이고, $\ln(\lfloor y \rfloor + 1) \le \ln(2y) < 1 + \ln y$입니다. $1 \le y < 2$이면 꼬리가 $n = 2$부터 시작해 무게가 단조감소하지 않는 항 $\chi(2)\ln 2/2$가 들어오므로, 이 항을 따로 세느라 상수 $2$를 씁니다.
:::
