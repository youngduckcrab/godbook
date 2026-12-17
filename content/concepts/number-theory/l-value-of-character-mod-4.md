---
title: 법 4 의 L(1, χ)
title_en: The Value L(1, χ) for the Character Modulo 4
aliases: [법 4 의 L 값, "L(1, χ) = π/4", 라이프니츠 급수와 디리클레 지표, L-value of the character mod 4, Leibniz series as an L-value]
kind: proposition
field: number-theory
msc: ["11M06", "40A05"]
level: undergrad
summary: 법 4 의 주 지표가 아닌 지표 χ 에서 홀수 번째와 그다음 짝수 번째의 부분합 T_χ(2k − 1), T_χ(2k) 는 모두 라이프니츠 급수 1 − 1/3 + 1/5 − ⋯ 의 k번째 부분합이고, L(1, χ) = π/4 이다. L(1, χ) 의 꼬리 어림을 쓰면 라이프니츠 급수의 k번째 부분합과 π/4 의 차가 1/k 이하라는 것도 얻는다.
requires: [even-and-odd, congruence-modulo-n, real-number-arithmetic, absolute-value, power-of-a-real-number, floor-function, sequence, limit-of-sequence, limit-is-unique, basic-limits, subsequence, finite-sum-of-reals, series-and-partial-sums, sum-of-a-series, terms-of-convergent-series-tend-to-zero, definition-of-pi, pointwise-convergence-examples, complex-number, complex-field, modulus-of-complex-number, complex-finite-sum, complex-series, euler-phi-function, dirichlet-character, real-dirichlet-characters, dirichlet-characters-examples, dirichlet-l-value-at-one]
proof: full
sources:
  - ref: metamath-set-mm
    loc: "set.mm:397976, leibpilem2 (가정 leibpi.1 397967–397968, leibpilem2.2 397970–397971); set.mm:398022, leibpi; set.mm:398124, leibpisum"
    checked: original
    note: "출처의 leibpilem2(set.mm:397976)는 0 이상인 정수 n 에서 (−1)ⁿ/(2n + 1) 인 F(가정 leibpi.1)와, 0 이상인 정수 k 에서 k = 0 이거나 2 가 k 를 나누면 0 이고 아니면 (−1)^{(k−1)/2}/k 인 G(가정 leibpilem2.2)에 대해, F 의 부분합 수열이 A 로 수렴하는 것과 G 의 부분합 수열이 A 로 수렴하는 것이 같다는 것이다. k ≥ 1 에서 G(k) 는 이 항목의 실수 s(k)/k 와 같다. 이 항목의 (1)의 P_{2k−1} = P_{2k} = ℓ_k 는 두 급수의 부분합 사이의 같은 관계를 적은 것이다. 출처는 두 급수의 수렴이 동치라는 꼴로 진술하고, 이 항목은 법 4 의 지표의 급수가 수렴한다는 것을 L(1, χ) 의 (1)에서 먼저 얻은 뒤 짝수 번째 부분합의 부분수열로 값을 정한다. leibpi(set.mm:398022)는 F 의 부분합 수열이 π/4 로 수렴한다는 것이고, 그 주석(398011–398021)은 증명이 교대급수 판정, arctan 의 테일러 급수, 아벨 정리를 쓴다고 적는다. 이 항목은 π/4 라는 값을 푸리에 급수 강의의 점별 수렴의 예 (1)에서 가져온다. leibpisum(set.mm:398124)은 같은 등식을 합의 기호로 적은 것이다. (3)의 상수 1/k 는 이 사이트가 정한 것이다."
  - ref: avigad-morris-dirichlet-character
    loc: "6절 Later presentations, 6.6소절 Kronecker, main.tex:834–838 (p.42)"
    checked: original
    note: "출처(main.tex:834–838, p.42)는 크로네커가 라이프니츠의 급수 π/4 = 1 − 1/3 + 1/5 − 1/7 + ⋯ 를 π 의 '전적으로 정수론적인 성격'의 정의라고 칭찬했다고 적는다. 이 항목의 (2)는 이 급수가 법 4 의 지표의 급수라는 것이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 법 3·4·5·8 의 부분합과 구간을 분수로 다시 계산"
updated: 2026-12-17
---

:::statement
$\chi$는 법 $4$의 주 지표가 아닌 디리클레 지표, 곧 [[dirichlet-characters-examples|디리클레 지표의 예]]의 (2)의 $\chi$이다. $n$이 법 $4$로 $1$이면 $\chi(n) = 1$, $3$이면 $\chi(n) = -1$, $n$이 짝수이면 $\chi(n) = 0$이다. 부분합 $T_\chi$와 $L(1, \chi)$는 [[dirichlet-l-value-at-one|L(1, χ)]]의 것이다. $\chi$는 실수값 디리클레 지표이므로 [[real-dirichlet-characters|실수값 디리클레 지표]]의 (2)에 의해 $\chi = \iota \circ s$인 함수 $s : \mathbb{Z} \to \mathbb{Z}$가 정확히 하나 있다. 실수의 유한 합은 [[finite-sum-of-reals|실수의 유한 합]], 급수의 합 $\sum_{k=1}^{\infty}$는 [[sum-of-a-series|급수의 합의 기호]], 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이고, 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]]의 것이다.

**라이프니츠 급수의 부분합.** 자연수 $k$에서
$$
\ell_k = \sum_{j=1}^{k} \frac{(-1)^{j-1}}{2j - 1}
$$
로 둔다. 이것은 $j$번째 항이 $(-1)^{j-1}/(2j - 1)$인 실수열의 $k$번째 부분합이다.

다음이 성립한다.

1. (부분합) 모든 자연수 $k$에서
   $$
   T_\chi(2k - 1) = T_\chi(2k) = \ell_k
   $$
   이다. 또 실수 항 $s(n)/n$의 급수의 $N$번째 부분합을 $P_N$이라 하면 $P_{2k-1} = P_{2k} = \ell_k$이다.
2. (값) $L(1, \chi) = \pi/4$이다. 곧 $n \ge 1$에서 정해진 실수 항 $s(n)/n$의 급수는 수렴하고 그 합은 $\pi/4$이다.
3. (라이프니츠 급수의 어림) 모든 자연수 $k$에서
   $$
   \Bigl|\frac{\pi}{4} - \ell_k\Bigr| \le \frac{1}{k}
   $$
   이다.
:::

:::english
$\chi$ is the non-principal Dirichlet character modulo $4$, i.e. the $\chi$ of (2) of the entry on examples of Dirichlet characters: $\chi(n) = 1$ if $n \equiv 1$, $\chi(n) = -1$ if $n \equiv 3 \pmod 4$, and $\chi(n) = 0$ if $n$ is even. The partial sums $T_\chi$ and $L(1, \chi)$ are those of the entry on $L(1, \chi)$. Since $\chi$ is real, there is exactly one function $s : \mathbb{Z} \to \mathbb{Z}$ with $\chi = \iota \circ s$.

**Partial sums of the Leibniz series.** For a natural number $k$, let $\ell_k = \sum_{j=1}^{k} (-1)^{j-1}/(2j - 1)$, the $k$th partial sum of the real sequence whose $j$th term is $(-1)^{j-1}/(2j - 1)$.

The following hold.

1. (Partial sums) $T_\chi(2k - 1) = T_\chi(2k) = \ell_k$ for every natural number $k$. If $P_N$ is the $N$th partial sum of the series of the real terms $s(n)/n$, then $P_{2k-1} = P_{2k} = \ell_k$.
2. (The value) $L(1, \chi) = \pi/4$; that is, the series of the real terms $s(n)/n$, $n \ge 1$, converges and its sum is $\pi/4$.
3. (A bound for the Leibniz series) $|\pi/4 - \ell_k| \le 1/k$ for every natural number $k$.
:::

## 직관

법 $4$의 지표는 짝수에서 $0$이고 홀수에서 $1, -1$을 번갈아 냅니다. 그래서 $\chi(n)/n$의 급수에서 $0$인 항을 빼면 $1 - 1/3 + 1/5 - 1/7 + \cdots$, 곧 라이프니츠 급수가 남습니다. 푸리에 급수 강의는 이 급수의 합이 $\pi/4$임을 이미 보였으므로, 남은 일은 $0$인 항을 끼워 넣어도 합이 바뀌지 않는다는 것입니다.

부분합만 보면 $T_\chi(2k)$가 $\ell_k$이므로 짝수 번째 부분합의 수열은 $\pi/4$로 수렴합니다. 하지만 짝수 번째 부분합이 수렴한다고 급수가 수렴하는 것은 아닙니다(아래 반례). 여기서는 [[dirichlet-l-value-at-one|L(1, χ)]]의 (1)이 급수의 수렴을 먼저 알려 주므로, 수렴하는 수열의 부분수열은 같은 극한으로 간다는 것만으로 값이 정해집니다. 거꾸로 이 강의의 꼬리 어림 $\varphi(4)/(\lfloor y \rfloor + 1)$을 라이프니츠 급수에 옮기면 (3)이 됩니다.

## 증명

:::idea
두 항씩 묶으면 짝수 번째 항이 $0$이므로 $P_{2k}$와 $\ell_k$가 같은 점화식을 따릅니다. 수렴하는 부분합 수열의 부분수열 $(P_{2k})$가 $\pi/4$로 가므로 합이 $\pi/4$입니다. (3)은 [[dirichlet-l-value-at-one|L(1, χ)]]의 (3)에 $y = 2k - 1$을 넣은 것입니다.
:::

:::proof
자연수 $n$에서 $x_n = s(n)/n$으로 두고, $P_N = \sum_{n=1}^{N} x_n$을 [[series-and-partial-sums|급수와 부분합]]의 뜻으로 수열 $(x_n)$의 $N$번째 부분합이라 하자.

**$s$의 값.** [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 단사이고 $\iota(1) = 1$, $\iota(-1) = -1$, $\iota(0) = 0$이다. 따라서 $\chi(n) = \iota(s(n))$에서 $s(n)$은 $n$이 법 $4$로 $1$이면 $1$, $3$이면 $-1$, 짝수이면 $0$이다. 자연수 $k$에 대하여 [[even-and-odd|짝수와 홀수]]에 의해 $k$는 짝수이거나 홀수이다. $k = 2a$($a$는 정수)이면 $2k + 1 = 4a + 1$이고 $(2k + 1) - 1 = 4a$이므로 [[congruence-modulo-n|합동]]의 정의에 의해 $2k + 1 \equiv 1 \pmod 4$이다. 이때 [[power-of-a-real-number|실수의 거듭제곱]]의 (5)에 의해 $(-1)^k = 1$이다. $k = 2a + 1$이면 $2k + 1 = 4a + 3 \equiv 3 \pmod 4$이고 $(-1)^k = -1$이다. 두 경우 모두
$$
s(2k + 1) = (-1)^k
$$
이다. 또 $2k$는 짝수이므로 $s(2k) = 0$이고, $1 \equiv 1 \pmod 4$이므로 $s(1) = 1$이다.

**1의 증명.** $k$에 대한 귀납으로 $P_{2k} = \ell_k$를 보인다. $P_2 = x_1 + x_2 = 1 + 0 = 1 = \ell_1$이다. $P_{2k} = \ell_k$이면 급수와 부분합의 (2)에 의해
$$
\begin{aligned}
P_{2k+2} &= P_{2k} + x_{2k+1} + x_{2k+2} \\
&= \ell_k + \frac{(-1)^k}{2k + 1} + 0 = \ell_{k+1}
\end{aligned}
$$
이다. 마지막 등호는 $\ell_{k+1}$이 $j$번째 항이 $(-1)^{j-1}/(2j - 1)$인 수열의 $(k+1)$번째 부분합이므로 $\ell_k$에 $(k+1)$번째 항 $(-1)^k/(2k + 1)$을 더한 것이라는 데서 나온다(같은 항목의 (2)). 또 같은 항목의 (2)에 의해 $P_{2k} = P_{2k-1} + x_{2k} = P_{2k-1}$이다.

[[floor-function|바닥 함수]]의 (3)에 의해 정수 $N \ge 1$에서 $\lfloor N \rfloor = N$이므로, $T_\chi(N) = \sum_{n=1}^{N} \chi(n)/n$이다. $\chi(n)/n = \iota(s(n))\,\iota(1/n) = \iota(x_n)$이고([[complex-field|복소수체]]의 (2)), [[complex-finite-sum|복소수의 유한 합]]의 (6)에 의해 $T_\chi(N) = \iota(P_N)$이다. 실수를 복소수 자리에 쓰는 약속으로 $T_\chi(2k - 1) = T_\chi(2k) = \ell_k$이다.

**2의 증명.** [[dirichlet-l-value-at-one|L(1, χ)]]의 (4)에 의해 실수 항 $x_n$의 급수는 수렴하고, 그 합을 $\ell$이라 하면 $L(1, \chi) = \iota(\ell)$이다. 급수의 합의 정의([[series-and-partial-sums|급수와 부분합]])에 의해 부분합 수열 $(P_N)$은 $\ell$로 수렴한다.

$i$에서의 값이 $2i$인 함수 $\mathbb{N} \to \mathbb{N}$은 모든 $i$에서 $2i < 2i + 2$이므로 [[subsequence|부분수열]]의 (2)에 의해 첨자열이고, 그 항목의 (3)에 의해 부분수열 $(P_{2i})$는 $\ell$로 수렴한다. (1)에 의해 이 부분수열은 $(\ell_i)$이다.

한편 [[pointwise-convergence-examples|점별 수렴의 예]]의 (1)에 의해 $j$번째 항이 $(-1)^{j-1}/(2j - 1)$인 실수열의 급수는 수렴하고 그 합은 $\pi/4$이므로, 그 부분합 수열 $(\ell_i)$는 $\pi/4$로 수렴한다. [[limit-is-unique|극한의 유일성]]에 의해 $\ell = \pi/4$이고, $L(1, \chi) = \iota(\pi/4)$, 곧 약속에 따라 $L(1, \chi) = \pi/4$이다.

**3의 증명.** [[euler-phi-function|오일러 피 함수]]에 의해 $\varphi(4) = 2$이다($1, 2, 3, 4$ 가운데 $4$와 서로소인 것은 $1$, $3$). $y = 2k - 1$은 양의 실수이고 $\lfloor y \rfloor = 2k - 1$이므로, [[dirichlet-l-value-at-one|L(1, χ)]]의 (3)에 의해
$$
\bigl|L(1, \chi) - T_\chi(2k - 1)\bigr| \le \frac{2}{2k} = \frac{1}{k}
$$
이다. (1)과 (2)에 의해 왼쪽은 $\iota(\pi/4) - \iota(\ell_k) = \iota(\pi/4 - \ell_k)$의 절댓값이고([[complex-field|복소수체]]의 (2)), [[modulus-of-complex-number|복소수의 절댓값]]의 (5)에 의해 이것은 실수 $\pi/4 - \ell_k$의 절댓값과 같다. $\blacksquare$
:::

## 예시와 반례

:::example[$k = 3$에서의 부분합과 어림]
$\ell_3 = 1 - \dfrac13 + \dfrac15 = \dfrac{13}{15}$이고, (1)에 의해 $T_\chi(5) = T_\chi(6) = 13/15 \approx 0.8667$입니다. (3)은 $|\pi/4 - 13/15| \le 1/3$을 줍니다. 실제로 $\pi/4 \approx 0.7854$이므로 차는 약 $0.0813$입니다.

[[dirichlet-l-value-at-one|L(1, χ)]]의 (3)을 $y = 6$에 쓰면 한계는 $\varphi(4)/7 = 2/7 \approx 0.2857$로 $1/3$보다 작습니다. (3)은 홀수 $y = 2k - 1$만 써서 깔끔한 꼴을 얻은 것이고, $y = 2k$를 쓰면 $2/(2k + 1)$이 됩니다.
:::

:::counterexample[짝수 번째 부분합이 수렴해도 급수는 발산할 수 있다]
$n$번째 항이 $(-1)^n$인 수열 $(x_n)$의 부분합은 $P_{2k} = 0$, $P_{2k-1} = -1$이므로 짝수 번째 부분합의 수열은 $0$으로 수렴합니다. 그러나 [[power-of-a-real-number|실수의 거듭제곱]]의 (5)에 의해 이 수열은 [[basic-limits|기본적인 극한]]의 (3)의 수열이고 발산하므로, [[terms-of-convergent-series-tend-to-zero|수렴하는 급수의 항은 0 으로 수렴한다]]의 (2)에 의해 그 급수는 발산합니다. 그래서 (2)의 증명은 $(P_{2k})$의 극한만 보지 않고, 급수가 수렴한다는 것을 [[dirichlet-l-value-at-one|L(1, χ)]]의 (1)에서 먼저 가져옵니다.
:::

## 확인 질문

:::check[(1)에서 $T_\chi(2k - 1)$과 $T_\chi(2k)$가 같은 까닭은 무엇입니까?]
$T_\chi(2k)$는 $T_\chi(2k - 1)$에 $\chi(2k)/(2k)$를 더한 것이고, $2k$는 짝수라 $\chi(2k) = 0$이기 때문입니다.
:::

:::check[(3)은 $k = 1$에서 무엇을 말합니까?]
$\ell_1 = 1$이므로 $|\pi/4 - 1| \le 1$, 곧 $0 \le \pi/4 \le 2$를 말합니다. 실제 차는 약 $0.2146$이므로 작은 $k$에서 (3)은 느슨합니다. [[dirichlet-l-value-at-one|L(1, χ)]]의 확인 질문 '법 $4$의 주 지표가 아닌 지표 $\chi$와 $y = 2$에 (5)를 써 보십시오.'는 같은 부분합 $T_\chi(2) = 1$로 $L(1, \chi) \ne 0$을 보입니다.
:::
