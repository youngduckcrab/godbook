---
title: 주 지표의 폰 망골트 합
title_en: The von Mangoldt Sum for the Principal Character
aliases: [Λ(n)/n 의 합, 폰 망골트 함수의 로그 어림, 주 지표를 곱한 폰 망골트 합, S_χ, sum of Λ(n)/n, von Mangoldt sum for the principal character]
kind: theorem
field: number-theory
msc: ["11N05", "11N13"]
level: undergrad
summary: 법 q 의 디리클레 지표 χ 에서 x 까지의 χ(n)Λ(n)/n 의 합을 S_χ(x) 로 쓴다. x ≥ 1 이면 x 까지의 Λ(n)/n 의 합과 ln x 의 차는 −2 이상 2 + ln 4 이하이고, 그 가운데 n 이 q 와 서로소가 아닌 항의 합은 0 이상 ln q 이하이다. 따라서 주 지표의 S(x) 는 실수인 복소수이고, 그 실수부와 ln x 의 차는 −2 − ln q 이상 2 + ln 4 이하이다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, floor-function, finite-sum-of-reals, linearity-and-order-of-finite-sums, sum-over-a-finite-set, prime-number, greatest-common-divisor, common-divisor-divides-gcd, prime-power-divisors, prime-counting, natural-logarithm, laws-of-logarithm, bounds-for-log-factorial, von-mangoldt-function, chebyshev-psi, chebyshev-identity, divisor-pairs, complex-field, modulus-of-complex-number, complex-finite-sum, dirichlet-character]
proof: full
sources:
  - ref: metamath-set-mm
    loc: "set.mm:412887, vmadivsum; set.mm:412931, vmadivsumb; set.mm:413135, rpvmasumlem"
    checked: original
    note: "vmadivsum(set.mm:412887)의 주석(412884–412886)은 'The sum of the von Mangoldt function over n is asymptotic to log x + O(1)' 이라 하고 이것을 Shapiro 의 책의 Equation 9.2.13 이라 적으며, 진술은 양의 실수 x 에서 Σ_{n=1}^{⌊x⌋} Λ(n)/n − log x 가 O(1) 이라는 것이다. vmadivsumb(set.mm:412931)는 주석 'Give a total bound on the von Mangoldt sum.'(412929–412930)과 함께, 양의 실수 c 가 있어 1 이상인 모든 x 에서 |Σ_{n=1}^{⌊x⌋} Λ(n)/n − log x| ≤ c 라는 것이다. 이 항목의 (1)이 이 둘과 같은 내용이다. rpvmasumlem(set.mm:413135)의 주석(413131–413134)은 'Calculate the \"trivial case\" estimate sum_ n <_ x ( .1. ( n ) Lam ( n ) / n ) = log x + O(1), where .1. ( x ) is the principal Dirichlet character' 이라 하고 Equation 9.4.7 이라 적는다. 이 항목의 (3)이 같은 내용이다. Shapiro 의 번호는 set.mm 주석이 적는 것이고 이 사이트는 책에서 확인하지 못했다. set.mm 은 상수를 O(1) 이나 '있다'로만 두므로, (1)–(3)의 상수 2, 2 + ln 4, ln q 는 이 항목이 정했다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. set.mm 의 근거 줄과 폰 망골트 합의 어림을 수치로 확인"
updated: 2026-12-17
---

:::statement
$q$는 자연수이다. $\mathfrak{X}_q$, 주 지표 $\chi_0$와 그 성질의 번호는 [[dirichlet-character|법 q 의 디리클레 지표]]의 것이고, 폰 망골트 함수 $\Lambda$와 그 성질의 번호는 [[von-mangoldt-function|폰 망골트 함수]], 자연로그 $\ln$은 [[natural-logarithm|자연로그]], 최대공약수 $\gcd$는 [[greatest-common-divisor|최대공약수]], 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다. 실수의 유한 합 $\sum_{n=1}^{N}$은 [[finite-sum-of-reals|실수의 유한 합]], 유한집합 위의 실수의 합은 [[sum-over-a-finite-set|유한집합 위의 합]], 복소수의 유한 합은 [[complex-finite-sum|복소수의 유한 합]]의 것이다. 복소수 자리에 쓴 실수는 [[complex-field|복소수체]]의 (3)의 약속대로 $\iota$로 옮긴 것으로 읽고, 복소수의 절댓값은 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다.

**부분합 $S_\chi$.** $\chi \in \mathfrak{X}_q$와 실수 $y$에 대하여
$$
S_\chi(y) = \begin{cases} \displaystyle\sum_{n=1}^{\lfloor y \rfloor} \frac{\chi(n)\Lambda(n)}{n} & (y \ge 1), \\ 0 & (y < 1) \end{cases}
$$
로 둔다. $y \ge 1$이면 $\lfloor y \rfloor \ge 1$이다. 이 강의에서 $S_\chi$는 이 함수를 가리킨다.

**$q$와 서로소가 아닌 항.** $x \ge 1$인 실수 $x$에서 $\{n \in \mathbb{N} : n \le x,\ \gcd(n, q) \ne 1\}$은 $\{1, \dots, \lfloor x \rfloor\}$의 부분집합이므로 유한집합이고, 그 위의 $\Lambda(n)/n$의 합을
$$
\sum_{\substack{1 \le n \le x \\ \gcd(n, q) \ne 1}} \frac{\Lambda(n)}{n}
$$
로 쓴다. $q = 1$이면 이 집합은 공집합이고 합은 $0$이다.

다음이 성립한다. 아래에서 $x$는 $x \ge 1$인 실수이다.

1. ($\Lambda(n)/n$의 합)
   $$
   -2 \le \sum_{n=1}^{\lfloor x \rfloor} \frac{\Lambda(n)}{n} - \ln x \le 2 + \ln 4
   $$
   이다.
2. ($q$와 서로소가 아닌 항의 합)
   $$
   0 \le \sum_{\substack{1 \le n \le x \\ \gcd(n, q) \ne 1}} \frac{\Lambda(n)}{n} \le \ln q
   $$
   이다.
3. (주 지표) $S_{\chi_0}(x)$는 실수인 복소수이고
   $$
   \begin{aligned}
   S_{\chi_0}(x) = \iota\Bigl(&\sum_{n=1}^{\lfloor x \rfloor} \frac{\Lambda(n)}{n} \\
   &- \sum_{\substack{1 \le n \le x \\ \gcd(n, q) \ne 1}} \frac{\Lambda(n)}{n}\Bigr)
   \end{aligned}
   $$
   이다. 따라서 $\operatorname{Im} S_{\chi_0}(x) = 0$이고 다음이 성립한다.
   - (i) $-2 - \ln q \le \operatorname{Re} S_{\chi_0}(x) - \ln x \le 2 + \ln 4$이다.
   - (ii) $\bigl|S_{\chi_0}(x) - \ln x\bigr| \le 2 + \ln 4 + \ln q$이다.
:::

:::english
Let $q$ be a natural number; $\mathfrak{X}_q$, the principal character $\chi_0$, $\Lambda$, $\ln$, $\gcd$, the floor, real and complex finite sums and sums over finite sets are those of the corresponding entries, and a real number in a complex position stands for its image under $\iota$.

**The partial sums $S_\chi$.** For $\chi \in \mathfrak{X}_q$ and real $y$, let $S_\chi(y) = \sum_{n=1}^{\lfloor y \rfloor} \chi(n)\Lambda(n)/n$ if $y \ge 1$ and $S_\chi(y) = 0$ if $y < 1$. In this course $S_\chi$ denotes this function.

**Terms not coprime to $q$.** For real $x \ge 1$, the sum of $\Lambda(n)/n$ over the finite set $\{n \in \mathbb{N} : n \le x,\ \gcd(n, q) \ne 1\}$ is written with the conditions under the summation sign; it is $0$ when $q = 1$.

For real $x \ge 1$:

1. $-2 \le \sum_{n=1}^{\lfloor x \rfloor} \Lambda(n)/n - \ln x \le 2 + \ln 4$.
2. $0 \le \sum_{1 \le n \le x,\ \gcd(n, q) \ne 1} \Lambda(n)/n \le \ln q$.
3. (Principal character) $S_{\chi_0}(x)$ is the image under $\iota$ of the sum in (1) minus the sum in (2). Hence $\operatorname{Im} S_{\chi_0}(x) = 0$ and
   - (i) $-2 - \ln q \le \operatorname{Re} S_{\chi_0}(x) - \ln x \le 2 + \ln 4$;
   - (ii) $|S_{\chi_0}(x) - \ln x| \le 2 + \ln 4 + \ln q$.
:::

## 직관

$\Lambda(n)/n$은 $n$이 소수의 거듭제곱 $p^k$일 때만 $0$이 아니고 그때 $\ln p / p^k$입니다. (1)은 이 수들을 $x$까지 더하면 $\ln x$와 상수만큼밖에 차이가 나지 않는다는 것입니다. [[chebyshev-identity|체비쇼프 항등식]]은 $\ln N!$을 $\Lambda(n)\lfloor x/n \rfloor$의 합으로 쓰는데, $\lfloor x/n \rfloor$를 $x/n$으로 바꾸면 $x \sum \Lambda(n)/n$이 되고, 바꾸면서 생기는 오차는 $\psi(x)$ 이하입니다. 한편 $\ln N!$은 $N \ln N$과 $N$ 정도밖에 차이 나지 않으므로, $x$로 나누면 $\sum \Lambda(n)/n$이 $\ln x$와 상수만큼만 다릅니다.

주 지표 $\chi_0$은 $q$와 서로소인 $n$에서 $1$, 아닌 $n$에서 $0$입니다. 그래서 $S_{\chi_0}(x)$는 (1)의 합에서 $q$와 서로소가 아닌 항을 뺀 것입니다. 그런 항 가운데 $\Lambda(n) \ne 0$인 것은 $q$의 소인수 $p$의 거듭제곱 $p^k$뿐이고, 소인수 하나마다 그 항들의 합은 $\ln p \cdot (1/p + 1/p^2 + \cdots)$, 곧 $\ln p$보다 작습니다. 소인수들의 $\ln p$를 다 더해도 $\ln q$ 이하이므로 (2)의 한계가 나옵니다. $q = 1$이면 빼는 항이 없고 $\ln q = 0$이어서 (3)은 (1) 그대로입니다.

## 증명

:::idea
(1)의 위 어림은 체비쇼프 항등식의 (4)의 왼쪽 부등식에 $\ln N! \le N \ln N$과 $\psi(x) \le (2 + \ln 4)x$를, 아래 어림은 오른쪽 부등식에 $\ln N! \ge N \ln N - N + 1$을 넣고 $x \ln x$와 $N \ln N$의 차를 어림합니다. (2)는 [[von-mangoldt-function|폰 망골트 함수]]의 (5)로 소수마다 묶고, $q$를 나누지 않는 소수의 항이 $0$임을 쓴 뒤, 남은 소수 $p$마다 $1/p + \cdots + 1/p^c \le 1$과 $\sum_{d \mid q} \Lambda(d) = \ln q$를 씁니다. (3)은 $\chi_0$의 값을 넣어 (1)에서 (2)를 뺀 것입니다.
:::

:::hint
$1 \le N \le x < N + 1$이면 $x \ln x - N \ln N = N \ln(x/N) + (x - N)\ln x$이고, $N \ln(x/N) \le x - N$, $(x - N)\ln x \le \ln x$입니다.
:::

:::hint
소수 $p$와 $0$ 이상인 정수 $c$에서 $\sum_{k=1}^{c} 1/p^k \le 1 - 1/p^c$를 $c$에 대한 귀납으로 보입니다. 귀납 단계는 $2/p^{c+1} \le 1/p^c$, 곧 $2 \le p$입니다.
:::

:::proof
실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 번호를 "순서의"로, 폰 망골트 함수의 번호를 "폰 망골트의"로, [[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "집합 합의"로 인용한다. $N = \lfloor x \rfloor$로 두면 [[floor-function|바닥 함수]]의 (1)에 의해 $N$은 $1 \le N \le x < N + 1$인 정수이다. $A = \sum_{n=1}^{N} \Lambda(n)/n$으로 둔다.

**(1)의 위 어림.** [[chebyshev-identity|체비쇼프 항등식]]의 (4)의 왼쪽 부등식에 의해 $xA - \psi(x) \le \ln N!$이므로 $xA \le \ln N! + \psi(x)$이다. [[bounds-for-log-factorial|계승의 로그의 어림]]의 (3)에 의해 $\ln N! \le N \ln N$이고, [[chebyshev-psi|체비쇼프 함수 ψ]]의 (5)의 (iii)에 의해 $\psi(x) \le (2 + \ln 4)x$이다. [[natural-logarithm|자연로그]]의 (1)과 (3)에 의해 $0 = \ln 1 \le \ln N \le \ln x$이고 $0 < N \le x$이므로, 순서의 (4)의 (iii)을 두 번 쓰면 $N \ln N \le N \ln x \le x \ln x$이다. 따라서 $xA \le x\ln x + (2 + \ln 4)x$이고, 양변을 양수 $x$로 나누면(순서의 (6)의 (iv)) $A \le \ln x + 2 + \ln 4$이다.

**(1)의 아래 어림.** 체비쇼프 항등식의 (4)의 오른쪽 부등식과 계승의 로그의 어림의 (2)에 의해
$$
xA \ge \ln N! \ge N \ln N - N + 1
$$
이다. [[laws-of-logarithm|로그의 법칙]]의 (2)에 의해 $\ln x - \ln N = \ln(x/N)$이고, 자연로그의 (6)에 의해 $\ln(x/N) \le x/N - 1$이므로 $N(\ln x - \ln N) \le x - N$이다. 또 $0 \le x - N < 1$이고 $0 \le \ln x$이므로 순서의 (4)의 (iii)에 의해 $(x - N)\ln x \le \ln x$이다. 그래서
$$
\begin{aligned}
&x \ln x - N \ln N \\
&\quad = N(\ln x - \ln N) + (x - N)\ln x \\
&\quad \le (x - N) + \ln x
\end{aligned}
$$
이고, 이것을 위 부등식에 넣으면
$$
xA \ge x \ln x - x - \ln x + 1
$$
이다. 자연로그의 (6)에 의해 $\ln x \le x - 1 < x + 1$이므로 $-x - \ln x + 1 > -2x$이고, 따라서 $xA \ge x \ln x - 2x$이다. 양변을 $x$로 나누면 $A \ge \ln x - 2$이다.

**(2).** $E = \{n \in \mathbb{N} : n \le x,\ \gcd(n, q) \ne 1\}$로 두고, $1 \le n \le N$인 정수 $n$에서 $g(n)$을 $n \in E$이면 $1/n$, 아니면 $0$으로 둔다. 바닥 함수의 (1)에 의해 $n \le x$인 것은 정확히 $n \le N$일 때이므로 $E \subseteq \{1, \dots, N\}$이다. 집합 합의 (5)의 (iii)(등호의 경우)과 (2)의 (i)에 의해
$$
\sum_{n \in E} \frac{\Lambda(n)}{n} = \sum_{n=1}^{N} \Lambda(n)\, g(n)
$$
이다. 폰 망골트의 (1)의 (ii)에 의해 $\Lambda(n) \ge 0$이고 $1/n > 0$이므로 왼쪽은 $0$ 이상이다(집합 합의 (4)의 (ii)). 폰 망골트의 (5)에 의해 오른쪽은
$$
\sum_{p \le x} \ln p \sum_{k=1}^{c_p(x)} g(p^k)
$$
이다. 여기서 $p \le x$인 소수 $p$와 $1 \le k \le c_p(x)$인 $k$에서 폰 망골트의 (4)에 의해 $p^k \le x$이다.

- $p \nmid q$이면 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 (4)에 의해 $\gcd(p^k, q) = 1$이므로 $p^k \notin E$이고 $g(p^k) = 0$이다. 따라서 $p$의 항은 $0$이다.
- $p \mid q$이면 $k \ge 1$이므로 $p \mid p^k$이고, $p$는 $p^k$와 $q$의 공약수이므로 [[common-divisor-divides-gcd|공약수는 최대공약수를 나눈다]]에 의해 $p \mid \gcd(p^k, q)$이다. 그래서 $\gcd(p^k, q) \ne 1$이고 $g(p^k) = 1/p^k$이다.

이제 $0$ 이상인 모든 정수 $c$에서 $\sum_{k=1}^{c} 1/p^k \le 1 - 1/p^c$임을 $c$에 대한 귀납으로 보인다. $c = 0$이면 양변이 $0$이다([[finite-sum-of-reals|실수의 유한 합]]의 (2), $p^0 = 1$). $c$에서 성립하면 실수의 유한 합의 (3)에 의해
$$
\sum_{k=1}^{c+1} \frac{1}{p^k} \le 1 - \frac{1}{p^c} + \frac{1}{p^{c+1}}
$$
이고, $2 \le p$이므로 $2/p^{c+1} \le p/p^{c+1} = 1/p^c$, 곧 $-1/p^c + 1/p^{c+1} \le -1/p^{c+1}$이어서 오른쪽은 $1 - 1/p^{c+1}$ 이하이다. 따라서 $p \mid q$인 $p$의 항은 $\ln p \cdot \sum_{k=1}^{c_p(x)} 1/p^k \le \ln p$이다($\ln p > 0$, 순서의 (4)의 (iii)).

$P = \{p \in \operatorname{Pr}(x) : p \mid q\}$로 두자($\operatorname{Pr}(x)$와 $\sum_{p \le x}$는 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이다). $p \nmid q$인 소수의 항이 $0$이므로 집합 합의 (5)의 (iii)과 (4)의 (ii)에 의해
$$
\sum_{n \in E} \frac{\Lambda(n)}{n} \le \sum_{p \in P} \ln p
$$
이다. $P \subseteq \operatorname{Div}(q)$이고($\operatorname{Div}(q)$는 [[divisor-pairs|약수의 쌍]]의 것이다), $p \in P$에서 폰 망골트의 (1)의 (i)에 의해 $\ln p = \Lambda(p)$이다. $\operatorname{Div}(q)$의 모든 원소 $d$에서 $\Lambda(d) \ge 0$이므로 집합 합의 (5)의 (iii)과 폰 망골트의 (2)에 의해
$$
\sum_{p \in P} \Lambda(p) \le \sum_{d \mid q} \Lambda(d) = \ln q
$$
이다. 이것으로 (2)가 증명되었다. $q = 1$이면 $\gcd(n, 1) = 1$이므로 $E = \emptyset$이고 두 쪽이 모두 $0$이다.

**(3).** $1 \le n \le N$인 정수 $n$에서 $e(n)$을 $n \in E$이면 $1$, 아니면 $0$으로 둔다. $n \le N \le x$이므로 $n \in E$인 것은 정확히 $\gcd(n, q) \ne 1$일 때이고, [[dirichlet-character|법 q 의 디리클레 지표]]의 (4)에 의해 $\chi_0(n) = \iota(1 - e(n))$이다. 그래서 $\chi_0(n)\Lambda(n)/n = \iota\bigl(\Lambda(n)/n - e(n)\Lambda(n)/n\bigr)$이고, [[complex-finite-sum|복소수의 유한 합]]의 (1)과 (6), [[linearity-and-order-of-finite-sums|유한 합의 선형성과 순서]]의 (1)에 의해
$$
S_{\chi_0}(x) = \iota\Bigl(A - \sum_{n=1}^{N} \frac{e(n)\Lambda(n)}{n}\Bigr)
$$
이다. 집합 합의 (5)의 (iii)과 (2)의 (i)에 의해 $\sum_{n=1}^{N} e(n)\Lambda(n)/n = \sum_{n \in E} \Lambda(n)/n$이므로 진술의 식을 얻는다. 그 괄호 안의 실수를 $r$이라 하면 [[complex-field|복소수체]]의 (2)의 (ii)에 의해 $\operatorname{Re} S_{\chi_0}(x) = r$, $\operatorname{Im} S_{\chi_0}(x) = 0$이다.

(i): $r - \ln x = (A - \ln x) - \sum_{n \in E} \Lambda(n)/n$이다. (1)의 위 어림과 (2)의 왼쪽 부등식에서 $r - \ln x \le 2 + \ln 4$이고, (1)의 아래 어림과 (2)의 오른쪽 부등식에서 $r - \ln x \ge -2 - \ln q$이다.

(ii): $S_{\chi_0}(x) - \iota(\ln x) = \iota(r - \ln x)$이므로 [[modulus-of-complex-number|복소수의 절댓값]]의 (5)에 의해 그 절댓값은 실수 $|r - \ln x|$이다. $q \ge 1$이고 $4 > 1$이므로 자연로그의 (3)에 의해 $\ln q \ge 0$, $\ln 4 > 0$이고, (i)에서 $-(2 + \ln 4 + \ln q) \le r - \ln x \le 2 + \ln 4 + \ln q$이다. [[absolute-value|절댓값]]의 (7)에 의해 $|r - \ln x| \le 2 + \ln 4 + \ln q$이다.
:::

## 예시와 반례

:::example[x 가 1 이상 2 미만일 때]
$1 \le x < 2$이면 $\lfloor x \rfloor = 1$이고 $\Lambda(1) = 0$이므로 (1)의 합은 $0$이고, (1)의 가운데 수는 $-\ln x$입니다. 이것은 $-\ln 2 \approx -0.693$보다 크고 $0$ 이하이므로 두 한계 안에 있습니다. 이때 $S_{\chi_0}(x) = 0$이고, (3)의 (i)의 가운데 수도 $-\ln x$입니다.
:::

:::example[법 4 의 주 지표]
$q = 4$이면 $q$의 소인수는 $2$뿐이고, (2)의 합은 $x$ 이하인 $2$의 거듭제곱 $2^k$에서 $\ln 2 / 2^k$를 더한 것입니다. $x = 10$이면 $\ln 2 \cdot (1/2 + 1/4 + 1/8) \approx 0.6065$로 $\ln 4 \approx 1.386$보다 작습니다. 이때 (1)의 합은
$$
\begin{aligned}
&\ln 2 \Bigl(\frac{1}{2} + \frac{1}{4} + \frac{1}{8}\Bigr) + \ln 3 \Bigl(\frac{1}{3} + \frac{1}{9}\Bigr) \\
&\quad + \frac{\ln 5}{5} + \frac{\ln 7}{7} \approx 1.6947
\end{aligned}
$$
이므로 $\operatorname{Re} S_{\chi_0}(10) \approx 1.0881$이고, $\operatorname{Re} S_{\chi_0}(10) - \ln 10 \approx -1.214$입니다. 프로그램으로 계산하면 $x = 100, 1000, 10000$에서 이 값은 $-1.302$, $-1.271$, $-1.269$로, 한계 $-2 - \ln 4 \approx -3.386$과 $2 + \ln 4 \approx 3.386$ 사이의 좁은 범위에 머뭅니다.
:::

:::example[(2)의 합과 한계 ln q]
$q = 2$이면 (2)의 합은 $x$ 이하인 $2^k$에서 $\ln 2/2^k$를 더한 것이고, $x = 1024 = 2^{10}$에서 $\ln 2 \cdot (1 - 2^{-10}) \approx 0.69247$입니다. 한계 $\ln 2 \approx 0.69315$와의 차는 $\ln 2 / 2^{10}$이고, $x$가 커지면 이 차는 얼마든지 작아집니다. 한편 $q = 2^{10} = 1024$이면 $q$와 서로소가 아닌 $n$은 $q = 2$일 때와 같은 짝수이므로 $x = 1024$에서 (2)의 합은 같은 $0.69247$이지만, 한계는 $\ln 1024 = 10 \ln 2 \approx 6.931$입니다. (2)의 합은 $q$를 나누는 소수만으로 정해지고 $q$가 그 소수로 몇 번 나누어지는지와는 상관이 없습니다.
:::

## 역사와 맥락

해석적 정수론 입문 강의의 [[mertens-first-theorem|메르텐스의 제1 정리]]는 (1)의 합에서 소수의 항 $\ln p / p$만 더한 합 $A(N)$이 $\ln N$과 $3$보다 작은 차만 난다는 것입니다. (1)의 합은 여기에 $k \ge 2$인 거듭제곱 $p^k$의 항을 더한 것입니다. Metamath 의 set.mm 은 디리클레 정리의 형식 증명에서 이 어림과, 주 지표를 곱한 합의 어림을 "자명한 경우"의 어림이라는 주석과 함께 따로 정리로 둡니다.

## 확인 질문

:::check[$q = 1$이면 (3)의 (i)은 무엇을 말합니까?]
$\chi_0$은 모든 정수에서 $1$이고 $\ln 1 = 0$이며 (2)의 합은 빈 합이므로, $S_{\chi_0}(x)$는 (1)의 합을 복소수로 옮긴 것이고 (3)의 (i)은 (1) 그대로입니다.
:::

:::check[$x = 3$에서 (1)의 가운데 수는 얼마입니까?]
$\Lambda(1)/1 + \Lambda(2)/2 + \Lambda(3)/3 = \ln 2/2 + \ln 3/3 \approx 0.3466 + 0.3662 = 0.7128$이고 $\ln 3 \approx 1.0986$이므로 가운데 수는 약 $-0.386$입니다. $-2$와 $2 + \ln 4$ 사이에 있습니다.
:::
