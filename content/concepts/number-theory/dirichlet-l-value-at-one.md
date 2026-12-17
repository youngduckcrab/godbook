---
title: L(1, χ)
title_en: The Value L(1, χ)
aliases: [디리클레 L 값, 디리클레 지표의 급수, χ(n)/n 의 급수, L-value at 1, "L(1, chi)"]
kind: theorem
field: number-theory
msc: ["11M06", "40A05"]
level: undergrad
summary: 주 지표가 아닌 법 q 의 디리클레 지표 χ 에서 χ(n)/n 의 급수는 수렴하고, 그 합을 L(1, χ) 라 한다. M 부터의 꼬리의 크기는 φ(q)/M 이하이고, 실수 y 까지의 부분합 T_χ(y) 와 L(1, χ) 의 차는 φ(q)/(⌊y⌋ + 1) 이하, 따라서 φ(q)/y 보다 작다. 켤레 지표의 값은 켤레이고 실수값 지표의 값은 실수이다.
requires: [function, real-number-arithmetic, order-properties-of-reals, absolute-value, floor-function, sequence, limit-of-sequence, basic-limits, harmonic-series-diverges, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-triangle-inequality, complex-finite-sum, complex-series, euler-phi-function, dirichlet-character, products-and-conjugates-of-dirichlet-characters, real-dirichlet-characters, partial-sums-of-dirichlet-characters, dirichlet-characters-examples, tail-bound-for-complex-dirichlet-series-test]
proof: full
sources:
  - ref: metamath-set-mm
    loc: "set.mm:413649, dchrmusumlema; set.mm:414284, dchrvmaeq0; set.mm:413624, dchrisum"
    checked: original
    note: "출처의 dchrmusumlema(set.mm:413649)는 주석(413646–413648)이 'Apply ~ dchrisum for the function ` 1 / y `' 라고 적는 대로, 주 지표가 아닌 X 와 F(a) = X(L(a))/a(가정 dchrisumn0.f, 413645)에 대해 부분합 수열이 어떤 t 로 수렴하고, 0 이상인 실수 c 가 있어 1 이상인 모든 실수 y 에서 |seq 1 (+, F)(⌊y⌋) − t| ≤ c/y 라는 것이다. 이 항목의 (1)과 (3)이 같은 내용이고, 증명도 dchrisum(set.mm:413624)을 1/n 에 쓰는 이 항목의 길과 같다. 출처는 상수 c 를 밝히지 않으며, (2)와 (3)의 상수 φ(q) 와 φ(q)/(⌊y⌋ + 1) 은 이 사이트가 정한 것이다. dchrvmaeq0(set.mm:414284)의 가정 dchrvmaeq0.w(414279)는 주 지표가 아닌 지표 가운데 sum_ m e. NN ((y ` (L ` m)) / m) = 0 인 것의 집합 W 를 정의하고, 그 주석은 이 합을 'the sum sum_ n e. NN , X ( n ) / n' 이라 부른다. 이 항목의 L(1, χ) 가 이 합이다."
  - ref: avigad-morris-dirichlet-character
    loc: "3.3절 Dirichlet characters and L-series, main.tex:310–314 (p.17); 3.4절 Contemporary proofs of Dirichlet's theorem, main.tex:363 (p.19)"
    checked: original
    note: "출처(main.tex:310–314, p.17)는 법 k 의 디리클레 지표 χ 와 복소수 s 에 대해 Dirichlet L-function L(s, χ) = Σ_{n=1}^∞ χ(n)/n^s 를 정의하고, 이 급수가 Re s > 1 이면 수렴한다고 적는다. 이 항목은 s = 1 인 경우만 다루고, 주 지표가 아닌 지표에서 χ(n)/n 의 급수의 합을 한 덩어리 기호 L(1, χ) 로 쓴다. 출처(main.tex:363, p.19)는 주 지표가 아닌 모든 지표에서 L(s, χ) 가 s → 1 일 때 'a finite nonzero limit' 을 갖는다는 것을 보이는 것이 증명의 핵심이라고 적는다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 작은 y 경우의 상수와 법 3 의 예를 다시 계산"
---

:::statement
$q$는 자연수이다. $\mathfrak{X}_q$, 주 지표 $\chi_0$와 그 성질의 번호는 [[dirichlet-character|법 q 의 디리클레 지표]], 켤레 지표 $\overline{\chi}$는 [[products-and-conjugates-of-dirichlet-characters|디리클레 지표의 곱과 켤레]], 실수값 디리클레 지표는 [[real-dirichlet-characters|실수값 디리클레 지표]], $\varphi$는 [[euler-phi-function|오일러 피 함수]], 바닥 $\lfloor y \rfloor$는 [[floor-function|바닥 함수]]의 것이다. 유한 합 $\sum_{n=M}^{K}$은 [[complex-finite-sum|복소수의 유한 합]], 첫 번호가 $M$인 항의 급수와 그 합 $\sum_{n=M}^{\infty}$는 [[complex-series|복소 급수]]의 것이다. $\chi(n)/n$은 $\chi(n)$과, 실수 $1/n$을 복소수로 읽은 것의 곱이다.

**부분합 $T_\chi$.** $\chi \in \mathfrak{X}_q$와 실수 $y$에 대하여
$$
T_\chi(y) = \begin{cases} \displaystyle\sum_{n=1}^{\lfloor y \rfloor} \frac{\chi(n)}{n} & (y \ge 1), \\ 0 & (y < 1) \end{cases}
$$
로 둔다. $y \ge 1$이면 $\lfloor y \rfloor \ge 1$이다. 이 강의에서 $T_\chi$는 이 함수를 가리킨다.

다음이 성립한다. (1)–(5)에서 $\chi \in \mathfrak{X}_q$이고 $\chi \ne \chi_0$이다.

1. (수렴) $q \ge 3$이고 $\varphi(q) \ge 2$이다. $n \ge 1$에서 정해진 항 $\chi(n)/n$의 급수는 수렴한다. 그 합을
   $$
   L(1, \chi) = \sum_{n=1}^{\infty} \frac{\chi(n)}{n}
   $$
   로 쓴다. $L(1, \chi)$는 한 덩어리 기호이고, 이 사이트는 $1$이 아닌 수 $s$에서 $L(s, \chi)$를 정의하지 않는다.
2. (구간합과 꼬리) $M$이 자연수이고 $K$가 $M - 1 \le K$인 정수이면
   $$
   \Bigl|\sum_{n=M}^{K} \frac{\chi(n)}{n}\Bigr| \le \frac{\varphi(q)}{M}
   $$
   이다. 또 모든 자연수 $M$에서 $n \ge M$에서 정해진 항 $\chi(n)/n$의 급수는 수렴하고
   $$
   \Bigl|\sum_{n=M}^{\infty} \frac{\chi(n)}{n}\Bigr| \le \frac{\varphi(q)}{M}
   $$
   이다.
3. (실수 $y$까지의 부분합) 모든 실수 $y$에서 $|T_\chi(y)| \le \varphi(q)$이다. $y$가 양의 실수이면
   $$
   L(1, \chi) - T_\chi(y) = \sum_{n=\lfloor y \rfloor + 1}^{\infty} \frac{\chi(n)}{n}
   $$
   이고
   $$
   \begin{aligned}
   \bigl|L(1, \chi) - T_\chi(y)\bigr| &\le \frac{\varphi(q)}{\lfloor y \rfloor + 1} \\
   &< \frac{\varphi(q)}{y}
   \end{aligned}
   $$
   이다. 특히 $|L(1, \chi)| \le \varphi(q)$이다.
4. (켤레와 실수값) $\overline{\chi} \ne \chi_0$이고, $L(1, \overline{\chi}) = \overline{L(1, \chi)}$이며, 모든 실수 $y$에서 $T_{\overline{\chi}}(y) = \overline{T_\chi(y)}$이다. $\chi$가 실수값 디리클레 지표이고 [[real-dirichlet-characters|실수값 디리클레 지표]]의 (2)에 의해 $\chi = \iota \circ s$이면, $n \ge 1$에서 정해진 실수 항 $s(n)/n$의 급수가 수렴하고 $L(1, \chi) = \iota\bigl(\sum_{n=1}^{\infty} s(n)/n\bigr)$이다. 곧 $L(1, \chi)$는 실수인 복소수이다.
5. (부분합 하나로 하는 판정) 양의 실수 $y$에서 $|T_\chi(y)| > \varphi(q)/(\lfloor y \rfloor + 1)$이면 $L(1, \chi) \ne 0$이다.
:::

:::english
Let $q$ be a natural number. $\mathfrak{X}_q$, the principal character $\chi_0$, the conjugate character, real Dirichlet characters, $\varphi$, the floor, finite sums and complex series are those of the corresponding entries. $\chi(n)/n$ is the product of $\chi(n)$ and the real number $1/n$ read as a complex number.

**Partial sums $T_\chi$.** For $\chi \in \mathfrak{X}_q$ and a real number $y$, let $T_\chi(y) = \sum_{n=1}^{\lfloor y \rfloor} \chi(n)/n$ if $y \ge 1$ and $T_\chi(y) = 0$ if $y < 1$. In this course $T_\chi$ denotes this function.

The following hold; in (1)–(5), $\chi \in \mathfrak{X}_q$ and $\chi \ne \chi_0$.

1. (Convergence) $q \ge 3$ and $\varphi(q) \ge 2$. The series of the terms $\chi(n)/n$, $n \ge 1$, converges; its sum is written $L(1, \chi)$. $L(1, \chi)$ is a single symbol; this site does not define $L(s, \chi)$ for $s \ne 1$.
2. (Block sums and tails) For a natural number $M$ and an integer $K \ge M - 1$, $\bigl|\sum_{n=M}^{K} \chi(n)/n\bigr| \le \varphi(q)/M$. For every natural number $M$, the series of the terms $\chi(n)/n$, $n \ge M$, converges and $\bigl|\sum_{n=M}^{\infty} \chi(n)/n\bigr| \le \varphi(q)/M$.
3. (Partial sums up to a real $y$) $|T_\chi(y)| \le \varphi(q)$ for every real $y$. For a positive real $y$, $L(1, \chi) - T_\chi(y) = \sum_{n=\lfloor y \rfloor + 1}^{\infty} \chi(n)/n$ and $|L(1, \chi) - T_\chi(y)| \le \varphi(q)/(\lfloor y \rfloor + 1) < \varphi(q)/y$. In particular $|L(1, \chi)| \le \varphi(q)$.
4. (Conjugates and real values) $\overline{\chi} \ne \chi_0$, $L(1, \overline{\chi}) = \overline{L(1, \chi)}$, and $T_{\overline{\chi}}(y) = \overline{T_\chi(y)}$ for every real $y$. If $\chi$ is a real Dirichlet character with $\chi = \iota \circ s$, then the series of the real terms $s(n)/n$, $n \ge 1$, converges and $L(1, \chi) = \iota\bigl(\sum_{n=1}^{\infty} s(n)/n\bigr)$; that is, $L(1, \chi)$ is a real complex number.
5. (A test from one partial sum) If $|T_\chi(y)| > \varphi(q)/(\lfloor y \rfloor + 1)$ for some positive real $y$, then $L(1, \chi) \ne 0$.
:::

## 직관

주 지표가 아닌 지표는 연속한 $q$개의 정수에서 더하면 $0$이 되므로, 아무 구간에서 더해도 합의 크기가 $\varphi(q)$를 넘지 않습니다([[partial-sums-of-dirichlet-characters|디리클레 지표의 부분합]]). 여기에 줄어드는 무게 $1/n$을 곱하면 [[tail-bound-for-complex-dirichlet-series-test|복소수 항의 디리클레 판정법과 꼬리 어림]]이 그대로 적용되어 급수가 수렴하고, $M$부터의 꼬리는 $\varphi(q)$에 그 자리의 무게 $1/M$을 곱한 것보다 작습니다. 모든 $\chi(n)$을 $1$로 바꾼 조화급수는 발산하지만, 여기서는 연속한 $q$개의 값의 합이 $0$이라 부분합이 자라지 않기 때문에 수렴합니다.

(3)은 이 어림을 정수가 아닌 끝점 $y$에서 쓰는 꼴입니다. 뒤 단원은 $y = x/d$ 같은 실수에서 $T_\chi(y)$를 다루므로 이 꼴이 필요합니다. (5)는 $L(1, \chi) \ne 0$을 보이는 가장 손쉬운 길입니다. 어떤 부분합이 꼬리의 한계보다 크면, 꼬리를 더해도 $0$이 될 수 없습니다. 다만 이 판정은 법 $q$ 하나와 지표 하나마다 계산을 해야 하고, 모든 지표에서 $L(1, \chi) \ne 0$이라는 것은 5단원과 6단원에서 다른 방법으로 보입니다.

## 증명

:::idea
꼬리 어림 항목을 $a_n = \chi(n)$, $b_n = 1/n$, $B = \varphi(q)$에 씁니다. (3)은 $\lfloor y \rfloor$에서 급수를 쪼갠 것이고, (4)는 켤레와 실수부를 급수와 바꾸는 복소 급수의 성질입니다.
:::

:::proof
**1의 증명.** [[dirichlet-character|법 q 의 디리클레 지표]]의 (4)에 의해 $\chi_0$이 아닌 지표가 있으므로 $\varphi(q) \ge 2$이고 $q \ge 3$이다.

[[tail-bound-for-complex-dirichlet-series-test|복소수 항의 디리클레 판정법과 꼬리 어림]]을 $m = 1$, $a_n = \chi(n)$, $b_n = 1/n$, $B = \varphi(q)$로 쓴다. (가) 자연수 $n$에서 $0 < n < n + 1$이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (6)의 (ii)에 의해 $1/(n + 1) < 1/n$이다. (나) $j$번째 항이 $b_j = 1/j$인 수열은 [[basic-limits|기본적인 극한]]의 (2)에 의해 $0$으로 수렴한다. (다) $1 \le M \le K$이면 [[partial-sums-of-dirichlet-characters|디리클레 지표의 부분합]]의 (4)와 (1)에 의해 $\bigl|\sum_{n=M}^{K} \chi(n)\bigr| \le \varphi(q)$이다. 따라서 그 항목의 (3)을 $M = 1$에 쓰면 $n \ge 1$에서 정해진 항 $\chi(n)/n$의 급수가 수렴한다.

**2의 증명.** $M \le K$이면 꼬리 어림 항목의 (2)에 의해 구간합의 크기는 $B\,b_M = \varphi(q)/M$ 이하이다. $K = M - 1$이면 [[complex-finite-sum|복소수의 유한 합]]의 (2)에 의해 빈 합 $0$이고, $0 \le \varphi(q)/M$이다. 꼬리의 수렴과 어림은 꼬리 어림 항목의 (3)이다.

**3의 증명.** $y < 1$이면 $T_\chi(y) = 0$이다. $y \ge 1$이면 $N = \lfloor y \rfloor \ge 1$이고 (2)를 $M = 1$, $K = N$에 써서 $|T_\chi(y)| \le \varphi(q)$이다.

$y$가 양의 실수이고 $N = \lfloor y \rfloor$라 하자. [[floor-function|바닥 함수]]의 (2)에 의해 $0 = \lfloor 0 \rfloor \le N$이다. [[complex-series|복소 급수]]의 (4)를 $m = 1$, $K = N$에 쓰면($0 \le N$)
$$
L(1, \chi) = \sum_{n=1}^{N} \frac{\chi(n)}{n} + \sum_{n=N+1}^{\infty} \frac{\chi(n)}{n}
$$
이다. 가운데 합은 $N \ge 1$이면 $T_\chi(y)$이고, $N = 0$이면 빈 합 $0$이며 이때 $y < 1$이므로 $T_\chi(y) = 0$이다. 따라서 $L(1, \chi) - T_\chi(y)$는 $N + 1$부터의 꼬리이고, (2)를 $M = N + 1$에 쓰면 그 크기는 $\varphi(q)/(N + 1)$ 이하이다. 바닥 함수의 (1)에 의해 $0 < y < N + 1$이고 $0 < \varphi(q)$이므로 $\varphi(q)/(N + 1) < \varphi(q)/y$이다.

마지막 문장: $y = 1/2$로 두면 $N = 0$이고 $T_\chi(1/2) = 0$이므로 $|L(1, \chi)| \le \varphi(q)/1$이다.

**4의 증명.** [[products-and-conjugates-of-dirichlet-characters|디리클레 지표의 곱과 켤레]]의 (1)에 의해 $\overline{\chi} \in \mathfrak{X}_q$이고, 그 항목의 (2)에 의해 $\overline{\chi} = \chi_0$인 것은 정확히 $\chi = \chi_0$일 때이므로 $\overline{\chi} \ne \chi_0$이다. 따라서 $L(1, \overline{\chi})$가 정해진다. $1/n$은 실수이므로 [[complex-conjugate|켤레복소수]]의 (2), (4)에 의해 $\overline{\chi(n)/n} = \overline{\chi(n)}/n = \overline{\chi}(n)/n$이다. 복소 급수의 (6)에 의해
$$
\begin{aligned}
\overline{L(1, \chi)} &= \sum_{n=1}^{\infty} \overline{\frac{\chi(n)}{n}} \\
&= \sum_{n=1}^{\infty} \frac{\overline{\chi}(n)}{n} = L(1, \overline{\chi})
\end{aligned}
$$
이다. 같은 계산과 복소수의 유한 합의 (5)에 의해 $y \ge 1$에서 $T_{\overline{\chi}}(y) = \overline{T_\chi(y)}$이고, $y < 1$이면 두 쪽이 모두 $0$이다.

$\chi = \iota \circ s$이면 [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 환 준동형이므로 $\chi(n)/n = \iota(s(n))\,\iota(1/n) = \iota(s(n)/n)$이다. 복소 급수의 (3)에 의해 실수 항 $s(n)/n$의 급수가 수렴하고 $L(1, \chi) = \iota\bigl(\sum_{n=1}^{\infty} s(n)/n\bigr)$이다.

**5의 증명.** $N = \lfloor y \rfloor$로 둔다. [[complex-triangle-inequality|복소수의 삼각부등식]]의 (5)와, $|T_\chi(y) - L(1, \chi)| = |L(1, \chi) - T_\chi(y)|$([[modulus-of-complex-number|복소수의 절댓값]]의 (2))에 이 항목의 (3)을 쓰면
$$
\begin{aligned}
|T_\chi(y)| &\le |T_\chi(y) - L(1, \chi)| + |L(1, \chi)| \\
&\le \frac{\varphi(q)}{N + 1} + |L(1, \chi)|
\end{aligned}
$$
이다. 가정에 의해 $\varphi(q)/(N + 1) < |T_\chi(y)|$이므로 $0 < |L(1, \chi)|$이고, 복소수의 절댓값의 (1)에 의해 $L(1, \chi) \ne 0$이다. $\blacksquare$
:::

## 예시와 반례

:::example[법 3 의 지표에서 y = 1 과 y = 4]
법 $3$의 주 지표가 아닌 지표 $\chi$는 $n$이 법 $3$으로 $1, 2, 0$이면 값이 $1, -1, 0$입니다([[dirichlet-characters-examples|디리클레 지표의 예]]의 (1)). $\varphi(3) = 2$입니다.

- $y = 1$이면 $T_\chi(1) = 1$이고, (3)에 의해 $|L(1, \chi) - 1| \le 2/2 = 1$입니다. 이것만으로는 $L(1, \chi) \ne 0$을 알 수 없습니다.
- $y = 4$이면
  $$
  T_\chi(4) = 1 - \frac12 + 0 + \frac14 = \frac34
  $$
  이고 $\varphi(3)/(\lfloor 4 \rfloor + 1) = 2/5$입니다. $3/4 > 2/5$이므로 (5)에 의해 $L(1, \chi) \ne 0$이고, (3)에 의해 $L(1, \chi)$는 $3/4$에서 $2/5$ 이내, 곧 $7/20$ 이상 $23/20$ 이하인 실수입니다((4)).

프로그램으로 계산한 값은 $L(1, \chi) \approx 0.6046$입니다.
:::

:::counterexample[법 1 의 주 지표에서는 급수가 발산한다]
$q = 1$이면 $\mathfrak{X}_1 = \{\chi_0\}$이고 모든 정수 $n$에서 $\chi_0(n) = 1$입니다([[dirichlet-character|법 q 의 디리클레 지표]]의 (4)). 그러면 $\chi_0(n)/n = \iota(1/n)$이고, [[complex-series|복소 급수]]의 (3)에 의해 이 급수가 수렴하는 것은 조화급수가 수렴할 때뿐인데, 조화급수는 [[harmonic-series-diverges|조화급수의 발산]]의 (2)에 의해 발산합니다. 그래서 $L(1, \chi)$는 $\chi \ne \chi_0$일 때만 정의합니다. 또 자연수 $N$에서 $T_{\chi_0}(N)$은 조화급수의 $N$번째 부분합을 복소수로 읽은 것이고, 조화급수의 발산의 (3)에 의해 이 부분합은 어떤 실수보다도 커집니다. 그래서 (3)의 첫 문장 $|T_\chi(y)| \le \varphi(q)$도 주 지표에서는 성립하지 않습니다.
:::

## 확인 질문

:::check[(3)의 $\varphi(q)/(\lfloor y \rfloor + 1)$과 $\varphi(q)/y$는 언제 많이 다릅니까?]
$y$가 작을 때입니다. 예컨대 $0 < y < 1$이면 $\lfloor y \rfloor + 1 = 1$이라 앞의 한계는 $\varphi(q)$이지만, 뒤의 한계 $\varphi(q)/y$는 $y$가 $0$에 가까워질수록 커집니다. $y$가 정수이면 앞의 한계는 $\varphi(q)/(y + 1)$입니다.
:::

:::check[법 $4$의 주 지표가 아닌 지표 $\chi$와 $y = 2$에 (5)를 써 보십시오.]
$\chi(1) = 1$, $\chi(2) = 0$이므로 $T_\chi(2) = 1$이고 $\varphi(4)/(2 + 1) = 2/3$입니다. $1 > 2/3$이므로 $L(1, \chi) \ne 0$입니다.
:::
