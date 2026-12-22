---
written_by: Claude
status: reviewed
sources:
  - ref: hol-light-prime-number-theorem
    loc: "MERTENS_LIMIT, pnt.ml:3428–3457"
    note: "문제 'A(N) − ln N 의 극한'과 결론이 겹친다: 출처는 n 이하인 소수 p 에 걸친 (log p)/p 의 합에서 log n 을 뺀 수열이 수렴한다는 것을 증명한다."
  - ref: garcia-prime-number-theorem-capstone
    loc: "11절 An Improper Integral, Lemma 11.1 (p.21–22)"
    note: "문제 '체비쇼프 함수 ϑ 의 이상적분'의 1과 같은 진술이다: 출처는 (ϑ(x) − x)/x² 의 1부터의 이상적분이 수렴한다는 것을 뉴먼의 정리에서 얻는다."
  - ref: mathlib4-prime-estimates
    loc: "psi_eq_log_lcmUpto, Mathlib/NumberTheory/Chebyshev.lean:310–313"
    note: "문제 '1부터 n 까지의 최소공배수'의 1과 같은 진술이다: 출처는 ψ(n) 이 1부터 n 까지의 최소공배수의 로그와 같다는 것을 증명한다."
added: 2026-12-22
---

:::exercise[1에서 5까지의 적분]
[[convergence-of-chebyshev-psi-integral|체비쇼프 함수의 이상적분]]의 (3)의 함수를 $1$에서 $5$까지 적분한 값
$$
I = \int_1^5 \frac{\psi(x) - x}{x^2}\,dx
$$
를 $\ln 2$, $\ln 3$, $\ln 5$로 나타내어라. 한 번은 그 항목의 (2)와 (3)으로, 한 번은 구간을 나눠 직접 적분하여 두 값이 같은지 확인하여라.
:::

:::solution
**항목의 식으로.** (3)에서 $c = 5$로, (2)에서 $T = \ln 5$로 두면 $\exp(T) = 5$이므로
$$
I = \sum_{n=1}^{5} \frac{\Lambda(n)}{n} - \frac{\psi(5)}{5} - \ln 5
$$
이다. [[von-mangoldt-function|폰 망골트 함수]]의 (1)의 (i)에 의해 $\Lambda(1) = 0$, $\Lambda(2) = \Lambda(4) = \ln 2$, $\Lambda(3) = \ln 3$, $\Lambda(5) = \ln 5$이므로 $\psi(5) = 2\ln 2 + \ln 3 + \ln 5$이다. 따라서
$$
\begin{aligned}
I &= \Bigl(\frac{1}{2} + \frac{1}{4} - \frac{2}{5}\Bigr)\ln 2 \\
&\quad + \Bigl(\frac{1}{3} - \frac{1}{5}\Bigr)\ln 3 \\
&\quad + \Bigl(\frac{1}{5} - \frac{1}{5}\Bigr)\ln 5 - \ln 5 \\
&= \frac{7}{20}\ln 2 + \frac{2}{15}\ln 3 - \ln 5
\end{aligned}
$$
이다.

**직접.** [[chebyshev-psi|체비쇼프 함수 ψ]]의 (1)과 (2)에 의해 $\psi$의 값은 $[1, 2)$에서 $0$, $[2, 3)$에서 $\ln 2$, $[3, 4)$에서 $\ln 2 + \ln 3$, $[4, 5)$에서 $2\ln 2 + \ln 3$이다. 양의 실수 $a < b$에서 $\int_a^b x^{-2}\,dx = \frac{1}{a} - \frac{1}{b}$이고($-x^{-1}$의 도함수가 $x^{-2}$이므로 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (2)), 구간의 끝점 하나에서 값이 달라도 적분은 같으므로([[changing-finitely-many-values|유한 개의 값을 바꾼 함수의 적분]]의 (2)), [[additivity-of-the-integral|적분의 구간 덧셈]]에 의해
$$
\begin{aligned}
\int_1^5 \frac{\psi(x)}{x^2}\,dx &= \frac{\ln 2}{6} + \frac{\ln 2 + \ln 3}{12} \\
&\quad + \frac{2\ln 2 + \ln 3}{20} \\
&= \frac{7}{20}\ln 2 + \frac{2}{15}\ln 3
\end{aligned}
$$
이다($\frac16 + \frac1{12} + \frac1{10} = \frac7{20}$, $\frac1{12} + \frac1{20} = \frac2{15}$). [[natural-logarithm|자연로그]]의 정의에 의해 $\int_1^5 x^{-1}\,dx = \ln 5$이므로 이것을 빼면 위의 값과 같다.
:::

:::exercise[극한이 1 이 아닌 경우]
$g : [1, \infty) \to \mathbb{R}$가 단조증가이고 $c$가 실수라 하자. $t$에서의 값이 $g(\exp(t))\exp(-t) - c$인 함수 $f_c : [0, \infty) \to \mathbb{R}$에 대하여 이상적분 $\int_0^\infty f_c$가 수렴한다고 하자.

1. $0 < c$이면 $\lim_{x \to \infty} g(x)/x = c$임을 보여라.
2. $c = 0$이면 $\lim_{x \to \infty} g(x)/x = 0$임을 보여라.
3. $c < 0$인 경우는 일어나지 않음을 보여라.
:::

:::solution
[[monotone-tauberian-lemma|단조함수의 이상적분과 비의 극한]]의 (1)에 의해 $g(\exp(t))\exp(-t) - 1$이 국소 적분가능하므로 $f_c$도 그렇다.

**1.** $\tilde g(x) = g(x)/c$로 두면 $0 < c$이므로 $\tilde g$도 단조증가이고
$$
\tilde g(\exp(t))\exp(-t) - 1 = \frac{f_c(t)}{c}
$$
이다. [[properties-of-improper-integrals|이상적분의 성질]]의 (1)에 의해 왼쪽의 이상적분이 수렴하므로, 단조함수의 이상적분과 비의 극한의 (3)에 의해 $g(x)/(cx)$는 $\infty$에서 $1$로 수렴한다. $c$를 곱하면 된다.

**2.** 위 어림부터 하자. $\varepsilon$을 양의 실수라 하고 $\kappa = 1 - \exp(-1)$로 두면 $0 < \kappa$이다. [[cauchy-criterion-for-improper-integrals|이상적분의 코시 판정법]]의 (1)에 의해 $0 \le r$인 실수 $r$가 있어, $r \le a$이면 $\bigl|\int_a^{a+1} f_0\bigr| < \varepsilon\kappa$이다. $a \le t \le a + 1$이면 $g$와 $\exp$가 단조증가이고 $0 < \exp(-t)$이므로 $f_0(t) \ge g(\exp(a))\exp(-t)$이다. 따라서
$$
\begin{aligned}
\varepsilon\kappa &> \int_a^{a+1} f_0 \\
&\ge g(\exp(a))\int_a^{a+1}\exp(-t)\,dt \\
&= g(\exp(a))\exp(-a)\,\kappa
\end{aligned}
$$
이고, $x = \exp(a)$로 쓰면 $\exp(r) \le x$인 모든 $x$에서 $g(x)/x < \varepsilon$이다.

아래로는 $g(x)/x \ge g(1)/x$이고 오른쪽은 $\infty$에서 $0$으로 수렴하므로([[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (4)) 충분히 큰 $x$에서 $-\varepsilon < g(x)/x$이다. 두 부등식에서 $g(x)/x$는 $\infty$에서 $0$으로 수렴한다.

**3.** $c < 0$이라 하자. $0 \le t$에서 $f_c(t) \ge g(1)\exp(-t) + |c|$이고, [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)에 의해 $g(1)\exp(-t)$는 $\infty$에서 $0$으로 수렴한다. 그러므로 $0 \le r_0$인 실수 $r_0$이 있어 $r_0 \le t$이면 $f_c(t) \ge |c|/2$이다. $r_0 \le a$이면 $\int_a^{a+1} f_c \ge |c|/2$이므로, 코시 판정법의 (1)을 $\varepsilon = |c|/2$로 쓰면 $\int_0^\infty f_c$는 수렴하지 않는다. 가정에 어긋난다.
:::

:::exercise[체비쇼프 함수 ϑ 의 이상적분]
$t$에서의 값이 $u(t) = \vartheta(\exp(t))\exp(-t) - 1$인 함수 $u : [0, \infty) \to \mathbb{R}$를 생각하자.

1. [[convergence-of-chebyshev-psi-integral|체비쇼프 함수의 이상적분]]의 (1)을 써서 $\int_0^\infty u$가 수렴하고
   $$
   -5 - \gamma_E \le \int_0^\infty u \le -1 - \gamma_E
   $$
   임을 보여라.
2. 1에서 $\lim_{x \to \infty} \vartheta(x)/x = 1$을 다시 얻어라.
:::

:::solution
**1.** [[chebyshev-theta|체비쇼프 함수 ϑ]]의 (2)에 의해 $\vartheta$는 단조증가이므로 [[monotone-tauberian-lemma|단조함수의 이상적분과 비의 극한]]의 (1)에 의해 $u$는 국소 적분가능하다. $f(t) = \psi(\exp(t))\exp(-t) - 1$로 두고
$$
\begin{aligned}
d(t) &= f(t) - u(t) \\
&= \bigl(\psi(\exp(t)) - \vartheta(\exp(t))\bigr) \\
&\quad \cdot \exp(-t)
\end{aligned}
$$
라 하자. $0 \le t$이면 $\sqrt{\exp(t)} = \exp(t/2)$이고 $\ln(\exp(t)) = t$이므로 [[chebyshev-psi|체비쇼프 함수 ψ]]의 (4)에 의해
$$
\begin{aligned}
0 \le d(t) &\le (\exp(t/2) - 1)\,t\exp(-t) \\
&\le t\exp(-t/2)
\end{aligned}
$$
이다. $-(2t + 4)\exp(-t/2)$의 도함수는 $t\exp(-t/2)$이므로 $0 < T$에서
$$
\begin{aligned}
&\int_0^T t\exp(-t/2)\,dt \\
&\quad = 4 - (2T + 4)\exp(-T/2)
\end{aligned}
$$
이고, [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)에 의해 이것은 $T$가 $\infty$로 갈 때 $4$로 수렴한다. [[comparison-test-for-improper-integrals|이상적분의 비교 판정법]]의 (1)의 (iii)에 의해 $\int_0^\infty d$는 수렴하고 그 값은 $0$ 이상 $4$ 이하이다. $u = f - d$이므로 [[properties-of-improper-integrals|이상적분의 성질]]의 (1)에 의해 $\int_0^\infty u$는 수렴하고
$$
\int_0^\infty u = -1 - \gamma_E - \int_0^\infty d
$$
이다. 구하는 두 부등식이 나온다.

**2.** $\vartheta$를 $[1, \infty)$로 제한한 함수는 단조증가이고 1에 의해 $\int_0^\infty u$가 수렴하므로, 단조함수의 이상적분과 비의 극한의 (3)에 의해 $\lim_{x \to \infty}\vartheta(x)/x = 1$이다. [[chebyshev-psi-asymptotics|비 ψ(x)/x 와 ϑ(x)/x 의 극한]]의 (2)와 같은 결론이다.
:::

:::exercise[A(N) − ln N 의 극한]
$2 \le N$인 정수 $N$에 대하여
$$
\begin{aligned}
A(N) &= \sum_{p \le N} \frac{\ln p}{p}, \\
L(N) &= \sum_{n=1}^{N} \frac{\Lambda(n)}{n}
\end{aligned}
$$
로 두고 $D(N) = L(N) - A(N)$이라 하자. [[mertens-first-theorem|메르텐스의 제1 정리]]의 (4)는 $|A(N) - \ln N| < 3$이라는 어림이다. 이제 극한이 있음을 보이자. 수열은 $N \ge 2$에서 정해진 항을 1부터 다시 번호 붙인 것으로 읽는다.

1. $L(N) - \ln N$이 $-\gamma_E$로 수렴함을 보여라.
2. $D(N) \le D(N + 1)$이고 $D(N) < \ln 2 + 1$임을 보여라.
3. $A(N) - \ln N$이 수렴하고, 그 극한이 $-\gamma_E$보다 작음을 보여라.
:::

:::solution
**1.** [[convergence-of-chebyshev-psi-integral|체비쇼프 함수의 이상적분]]의 (2)에서 $T = \ln N > 0$으로 두면 $\exp(T) = N$이므로
$$
L(N) - \ln N = \int_0^{\ln N} f + \frac{\psi(N)}{N}
$$
이다($f$는 그 항목의 함수이다). [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (2)에 의해 $\ln N$은 $\infty$로 발산하므로 그 항목의 (1)에 의해 첫째 항은 $-1 - \gamma_E$로 수렴하고, [[chebyshev-psi-asymptotics|비 ψ(x)/x 와 ϑ(x)/x 의 극한]]의 (1)에 의해 둘째 항은 $1$로 수렴한다. 합은 $-\gamma_E$로 수렴한다.

**2.** [[prime-counting|x 이하인 소수의 집합과 개수]]의 (4)의 (ii)에 의해, $N + 1$이 소수이면 $A(N + 1) - A(N) = \ln(N + 1)/(N + 1)$이고 이것은 $\Lambda(N + 1)/(N + 1)$과 같으므로 $D(N + 1) = D(N)$이다. $N + 1$이 소수가 아니면
$$
D(N + 1) - D(N) = \frac{\Lambda(N + 1)}{N + 1} \ge 0
$$
이다([[von-mangoldt-function|폰 망골트 함수]]의 (1)의 (ii)).

폰 망골트 함수의 (5)를 $x = N$, $g(n) = 1/n$으로 쓰면
$$
D(N) = \sum_{p \le N} \ln p \sum_{k=2}^{c_p(N)} \frac{1}{p^k}
$$
이다($p \le N$이면 $c_p(N) \ge 1$이고, $k = 1$인 항의 합이 $A(N)$이다). $c = c_p(N)$이라 하면 $\frac{1}{p^{k-1}} - \frac{1}{p^k} = \frac{p - 1}{p^k}$을 $k = 2$부터 $c$까지 더해
$$
\begin{aligned}
\sum_{k=2}^{c} \frac{1}{p^k} &= \frac{1}{p - 1}\Bigl(\frac{1}{p} - \frac{1}{p^{c}}\Bigr) \\
&< \frac{1}{p(p - 1)}
\end{aligned}
$$
을 얻는다($c = 1$이면 가운데 식은 $0$이다). 따라서 $D(N) < c_N$이다. 여기서 $c_N$은 메르텐스의 제1 정리의 것이고, 그 정리의 (2)에 의해 $c_N < \ln 2 + 1$이다.

**3.** 2와 [[monotone-convergence-theorem|단조수렴정리]]에 의해 $D(N)$은 어떤 실수 $D_\infty$로 수렴한다. $D(2) = D(3) = 0$이고 $D(4) = \Lambda(4)/4 = (\ln 2)/4$이므로 $4 \le N$이면 $D(N) \ge (\ln 2)/4$이고, [[limits-preserve-inequalities|극한과 부등식]]에 의해 $D_\infty \ge (\ln 2)/4 > 0$이다.
$$
\begin{aligned}
&A(N) - \ln N \\
&\quad = \bigl(L(N) - \ln N\bigr) - D(N)
\end{aligned}
$$
이므로 $A(N) - \ln N$은 $-\gamma_E - D_\infty$로 수렴하고 이 수는 $-\gamma_E$보다 작다.
:::

:::exercise[1부터 n 까지의 최소공배수]
자연수 $n$에 대하여 $1, 2, \dots, n$ 모두의 배수인 가장 작은 자연수를 $L_n$이라 하자($n!$이 그런 배수이므로 [[well-ordering-principle|정렬 원리]]에 의해 $L_n$이 정해진다). 예를 들어 $L_6 = 60$이다.

1. $\ln L_n = \psi(n)$임을 보여라.
2. $n$번째 항이 $L_n^{1/n}$인 수열이 $e$로 수렴함을 보여라.
3. 충분히 큰 모든 자연수 $n$에서 $2^n < L_n < 3^n$임을 보여라.
:::

:::solution
**1.** 자연수 $n$에 대한 귀납으로 다음 셋을 함께 보인다.

- (A) 자연수 $m$이 $1, \dots, n$ 모두의 배수인 것은 정확히 $L_n \mid m$일 때이다.
- (B) 소수 $q$와 자연수 $j$에 대하여 $q^j \mid L_n$이면 $q^j \le n$이다.
- (C) $\ln L_n = \psi(n)$이다.

$n = 1$이면 $L_1 = 1$이고 $\psi(1) = 0$이며, $q^j \ge 2$는 $1$의 약수가 아니므로 셋이 성립한다. $n \ge 2$이고 $n - 1$에서 셋이 성립한다고 하자. $L = L_{n-1}$로 쓴다. [[chebyshev-psi|체비쇼프 함수 ψ]]의 (2)에 의해 $\psi(n) = \psi(n - 1) + \Lambda(n)$이다.

**$n$이 소수의 거듭제곱이 아닐 때.** $n$의 소인수 $p$를 하나 잡고, [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (5)로 $n = p^r b$, $p \nmid b$로 쓰자. $p \mid n$이므로 $r \ge 1$이고, $n$이 $p$의 거듭제곱이 아니므로 $b \ge 2$이다. 그러면 $p^r < n$이고 $b < n$이므로 둘 다 $L$을 나눈다. 그 항목의 (4)에 의해 $\gcd(p^r, b) = 1$이므로 [[coprime-divisors-product-divides|서로소인 두 약수의 곱은 약수이다]]에 의해 $n \mid L$이다. 따라서 $1, \dots, n - 1$ 모두의 배수는 $L$의 배수이고 $n$의 배수이기도 하다. 곧 $1, \dots, n$ 모두의 배수인 것과 $1, \dots, n - 1$ 모두의 배수인 것이 같은 말이므로 $L_n = L$이고 (A)가 성립한다. (B)는 $n - 1 < n$에서 나오고, $\Lambda(n) = 0$이므로 (C)도 성립한다.

**$n = p^k$일 때**($p$는 소수, $k$는 자연수). $p^{k-1} \le n - 1$이므로 $p^{k-1} \mid L$이고, $n - 1 < p^k$이므로 (B)에 의해 $p^k \nmid L$이다. 따라서 $L = p^{k-1}u$로 쓰면 $p \nmid u$이다. $m$이 $1, \dots, n$ 모두의 배수이면 (A)에 의해 $L \mid m$이므로 $u \mid m$이고, 또 $p^k \mid m$이다. $\gcd(p^k, u) = 1$이므로 $p^k u = pL$이 $m$을 나눈다. 거꾸로 $pL$은 $L$의 배수이고 $p^k$의 배수이므로, $pL$의 배수는 모두 $1, \dots, n$ 모두의 배수이다. 그러므로 그런 자연수 가운데 가장 작은 것은 $L_n = pL$이고 (A)가 성립한다. (C)는
$$
\begin{aligned}
\ln L_n &= \ln p + \ln L \\
&= \Lambda(n) + \psi(n - 1) = \psi(n)
\end{aligned}
$$
이다. (B)를 보자. $q^j \mid pL$이라 하자. $q \ne p$이면 소수의 거듭제곱과 그 약수의 (4)에 의해 $q^j \mid L$이고 $q^j \le n - 1$이다. $q = p$이면 $p^{j-1} \mid L$이므로, $j = 1$이거나 귀납 가정에 의해 $p^{j-1} \le n - 1 < p^k$이다. 어느 경우에나 $j - 1 < k$이고 $p^j \le p^k = n$이다.

**2.** [[real-power|양수의 실수 거듭제곱]]의 정의와 1에 의해
$$
L_n^{1/n} = \exp\Bigl(\frac{\psi(n)}{n}\Bigr)
$$
이다. [[chebyshev-psi-asymptotics|비 ψ(x)/x 와 ϑ(x)/x 의 극한]]의 (1)에 의해 $\psi(n)/n$은 $1$로 수렴하고, $\exp$는 연속이므로 $L_n^{1/n}$은 $\exp(1) = e$로 수렴한다.

**3.** 양수의 실수 거듭제곱의 (8)에 의해 $2 < e < 3$이다. 2에 의해 충분히 큰 모든 $n$에서 $2 < L_n^{1/n} < 3$이고, $n$제곱하면 된다.
:::

:::exercise[비의 극한과 차의 크기]
[[chebyshev-psi-asymptotics|비 ψ(x)/x 와 ϑ(x)/x 의 극한]]에 의해 $\psi(x)/x$는 $\infty$에서 $1$로 수렴한다.

1. 실수 $a$와 $M$을 어떻게 잡아도 "$1 \le x$인 모든 실수 $x$에서 $|\psi(x) - ax| \le M$"은 성립하지 않음을 보여라.
2. $\psi$를 $\vartheta$로 바꾸어도 같음을 보여라.
3. $a = 1$일 때 1은 $\psi(x)/x$의 극한이 $1$이라는 것과 어긋나지 않는가?
:::

:::solution
**1.** 그런 $a$와 $M$이 있다고 하자. $p$를 소수라 하면 $1 \le p - 1$이므로 부등식을 $x = p$와 $x = p - 1$에 쓸 수 있다. [[chebyshev-psi|체비쇼프 함수 ψ]]의 (2)에 의해 $\psi(p) - \psi(p - 1) = \Lambda(p) = \ln p$이므로
$$
\begin{aligned}
\ln p &= \bigl(\psi(p) - ap\bigr) \\
&\quad - \bigl(\psi(p - 1) - a(p - 1)\bigr) + a \\
&\le 2M + |a|
\end{aligned}
$$
이다. 곧 모든 소수 $p$가 $\exp(2M + |a|)$ 이하이다. 이것은 [[set-of-primes-is-infinite|소수 전체의 집합은 무한집합이다]]의 (2)에 어긋난다.

**2.** $p$가 소수이면 [[chebyshev-theta|체비쇼프 함수 ϑ]]의 (3)에 의해 $\vartheta(p) - \vartheta(p - 1) = \ln p$이다. 나머지는 1과 같다.

**3.** 어긋나지 않는다. 비의 극한이 $1$이라는 것은 $(\psi(x) - x)/x$가 $\infty$에서 $0$으로 수렴한다는 말이다. 이것은 차 $\psi(x) - x$를 $x$로 나눈 것에 대한 말이고, 차 자체가 유계라는 말이 아니다. 실제로 소수 $p$에서 $\psi$는 $\ln p$만큼 뛰는데, $\ln p$는 어떤 실수보다도 커지지만 $(\ln p)/p$는 $p$가 클 때 $0$에 가깝다.
:::
