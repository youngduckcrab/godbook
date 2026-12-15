---
title: 소수의 역수의 합은 발산한다
title_en: The Sum of the Reciprocals of the Primes Diverges
aliases: [소수의 역수의 합, 소수 역수 급수의 발산, divergence of the prime reciprocal series, sum of prime reciprocals]
kind: theorem
field: number-theory
msc: ["11N05", "11A41"]
level: undergrad
summary: N 이하인 소수의 역수의 합 s_N = Σ_{p≤N} 1/p 로 정한 수열은 단조증가이고 위로 유계가 아니며, 따라서 수렴하지 않는다. 에르되시의 세는 논법으로 증명하고, 오일러 곱의 부등식으로 하는 다른 증명도 적는다.
requires: [set, subset, set-operations, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, mathematical-induction, real-number-arithmetic, real-order-axioms, order-properties-of-reals, upper-bound-and-supremum, least-upper-bound-property, finite-sum-of-reals, archimedean-property, sequence, limit-of-sequence, convergent-sequence-is-bounded, square-root-exists, power-of-a-real-number, prime-power-divisors, sum-over-a-finite-set, counting-by-fibres, natural-logarithm, laws-of-logarithm, prime-counting, multiples-up-to-n, squarefree-number, euler-product-inequality, erdos-lower-bound-for-prime-count, proof-by-contradiction]
proof: full
sources:
  - ref: mathlib4-prime-estimates
    loc: SumOfPrimeReciprocalsDiverges.lean:12–37 (파일 머리의 증명 줄거리); 정리 sum_lt_half_of_not_tendsto (71행), range_sdiff_eq_biUnion (101행), card_le_mul_sum (118행), card_le_two_pow_mul_sqrt (166행), Real.tendsto_sum_one_div_prime_atTop (198행); Mathlib/NumberTheory/SumPrimeReciprocals.lean 의 머리 주석 (SumPrimeReciprocals.lean:12–26), one_half_le_sum_primes_ge_one_div (79행), not_summable_one_div_on_primes (102행)
    checked: original
    note: "출처는 '100 Theorems List' 의 81번(소수의 역수의 합의 발산)을 에르되시의 위·아래 어림으로 형식화한다고 적는다. 줄거리는 (1) 합이 수렴한다고 가정하고, (2) k 보다 큰 소수의 역수의 합이 1/2 보다 작은 k 를 잡고, (3) x 이하의 수를 소인수가 모두 k 이하인 것(M)과 k 보다 큰 소인수를 갖는 것(U)으로 나누고, (4) |U| < x/2, (5) |M| ≤ 2^k √x 를 보이고, (6) x = (2^{k+1})² 으로 두어 모순을 얻는 것이다. 이 항목의 증명은 같은 길을 가되, 수렴 대신 '위로 유계'를 가정해 상한으로 k 를 잡고, U 를 각 원소의 k 보다 큰 가장 작은 소인수로 나누어 세며, |M| 을 2^{|Pr(k)|} 로 어림한다. 출처는 수의 범위를 0 부터 x − 1 로 잡고 e + 1 을 다룬다. 같은 출처의 SumPrimeReciprocals.lean 도 소수의 역수의 합의 발산을 'Proofs from THE BOOK' 에 실린 에르되시의 증명으로 형식화한다고 적고(12–26행), one_half_le_sum_primes_ge_one_div 에서 2N₀ 이하의 수를 소인수가 k 보다 작은 수(smoothNumbers)와 나머지(roughNumbers)로 나누어 세며, not_summable_one_div_on_primes 가 발산을 진술한다(79–122행)."
  - ref: mestrovic-infinitude-of-primes-survey
    loc: 2.4절 (pp.19–20)
    checked: original
    note: "출처는 1737 년 오일러가 소수의 역수의 합이 발산함을 보였다고 적고(p.19), 1938 년 에르되시의 세는 증명을 소개한다(p.20). 증명의 세부는 적지 않는다. 반례 '제곱수의 역수의 합' 의 대상 Σ 1/n² 이 수렴한다는 것은 출처가 실베스터의 곱 ∏(1 + 1/p) 의 논법(p.19)과 반 덴 에인던의 증명(p.20)에서 쓰는 사실과 같은 대상이다."
  - ref: villarino-mertens-proof
    loc: 1.1절 Euler, Theorem 1 과 그 뒤 문단 (pp.2–3)
    checked: original
    note: "출처는 오일러의 Theorema 19 를 Theorem 1 로 옮겨 '소수의 역수의 합은 무한히 크다'고 적는다. 이 항목의 (2)와 같은 내용이고, 출처는 오일러의 증명을 'Euler's attempted proof' 라 부르며 그 마지막 줄 '1/2 + 1/3 + 1/5 + 1/7 + 1/11 + ⋯ = ln ln ∞' 를 옮긴다(p.3). 이 항목의 '오일러 곱으로 하는 다른 증명'은 오일러 곱의 부등식의 (4)의 (ii)를 쓴다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
소수 위의 합 $\sum_{p \le N}$은 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이고, 수열, 단조증가, 위로 유계와 수렴은 [[sequence|수열]]과 [[limit-of-sequence|수열의 극한]]의 것이다. 자연수 $N$마다 실수
$$
s_N = \sum_{p \le N} \frac{1}{p}
$$
가 정해지므로 $N$번째 항이 $s_N$인 수열 $(s_N)$이 있다(수열의 (1)).

1. (단조증가) $(s_N)$은 단조증가이다.
2. (위로 유계가 아니다) 모든 실수 $B$에 대하여 $B < s_N$인 자연수 $N$이 있고, $N \le M$인 모든 자연수 $M$에서도 $B < s_M$이다.
3. (수렴하지 않는다) $(s_N)$은 수렴하지 않는다.
:::

:::english
Sums over primes $\sum_{p \le N}$ are as in the entry on the set and number of primes up to $x$, and sequences, monotone increasing, bounded above and convergence are as in the entries on sequences and on limits of sequences. For each natural number $N$ the real number
$$
s_N = \sum_{p \le N} \frac{1}{p}
$$
is determined, so there is a sequence $(s_N)$ whose $N$th term is $s_N$ ((1) of the entry on sequences).

1. (Monotone increasing) $(s_N)$ is monotone increasing.
2. (Not bounded above) For every real number $B$ there is a natural number $N$ with $B < s_N$, and $B < s_M$ for every natural number $M$ with $N \le M$.
3. (Not convergent) $(s_N)$ does not converge.
:::

## 직관

소수가 무한히 많다는 것만으로는 역수의 합이 커진다고 말할 수 없습니다. $1, 4, 9, 16, \dots$처럼 무한히 많은 수의 역수의 합도 위로 유계일 수 있기 때문입니다. 에르되시의 논법은 거꾸로 생각합니다. 역수의 합이 어딘가에서 멈춘다면, 어떤 $k$부터는 "$k$보다 큰 소수의 역수의 합"이 $\tfrac{1}{2}$보다 작습니다. 그러면 $N$ 이하의 수 가운데 $k$보다 큰 소인수를 갖는 것은 $p$의 배수가 $N/p$개쯤이므로 모두 합쳐 $N/2$개보다 적고, 소인수가 모두 $k$ 이하인 것은 에르되시의 어림에 의해 많아야 $2^{k}\sqrt{N}$개라 $N$이 크면 $N$의 일부밖에 안 됩니다. 두 무리를 합쳐도 $N$개가 되지 않으니 모순입니다.

## 증명

:::idea
위로 유계라 하고 상한 $L$을 잡아 $s_k > L - \tfrac{1}{2}$인 $k$를 얻는다. $N = 2^{2k+2}$ 이하의 수를 "소인수가 모두 $k$ 이하"와 "$k$보다 큰 소인수가 있다"로 나눠 세면 둘을 합쳐도 $N$보다 작다.
:::

:::hint
$k$보다 큰 소인수가 있는 $n$에, $k$보다 큰 소인수 가운데 가장 작은 것 $u(n)$을 대응시키세요. $u(n) = p$인 $n$은 $N$ 이하인 $p$의 배수입니다.
:::

:::proof
**(1)** 자연수 $N$에 대하여 $N \le N + 1$이므로 [[prime-counting|x 이하인 소수의 집합과 개수]]의 (5)의 (iii)에 의해 $s_N \le s_{N+1}$이다.

**(2)** 첫 문장을 [[proof-by-contradiction|귀류법]]으로 보인다. 어떤 실수 $B$에 대하여 모든 자연수 $N$에서 $s_N \le B$라 하자. 값의 집합 $E = \{s_N : N \in \mathbb{N}\}$은 공집합이 아니고 $B$가 그 상계이므로 [[least-upper-bound-property|최소상계 성질]] (U)에 의해 상한 $L$을 갖는다. $L - \tfrac{1}{2} < L$이므로 [[upper-bound-and-supremum|상계와 상한]]의 (4)에 의해 $L - \tfrac{1}{2} < s_k$인 자연수 $k$가 있다. 이 $k$를 하나 두자.

*$N$을 정한다.* 정수의 거듭제곱으로 $N = 2^{2k+2}$로 둔다. [[prime-power-divisors|소수의 거듭제곱인 약수]]의 (1)의 (ii)에 의해 $N = 2^{k+1} \cdot 2^{k+1}$이다. $r$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $r < 2^r$이므로($0 < 1$이고, $r < 2^r$이면 $r + 1 \le 2^r < 2^r + 2^r = 2^{r+1}$) 그 항목의 (2)에 의해 $k < 2^k \le 2^{2k+2} = N$이다. 또 $2^{k+1}$은 $0$ 이상이고 제곱하여 $N$이 되므로, [[squarefree-number|제곱 인수가 없는 수]]의 (4)와 [[square-root-exists|제곱근의 존재]]의 (1)의 유일성에 의해 $\sqrt{N} = 2^{k+1}$이다.

*꼬리의 합.* $J = \operatorname{Pr}(N) - \operatorname{Pr}(k)$로 두면 x 이하인 소수의 집합과 개수의 (5)에 의해 $J$는 $k < p \le N$인 소수 $p$ 전체의 집합이고
$$
\sum_{p \in J} \frac{1}{p} = s_N - s_k \le L - s_k < \frac{1}{2}
$$
이다.

*나누기.* 소인수가 모두 $k$ 이하인 $\{1, \dots, N\}$의 원소 전체의 집합을 $M$이라 하고 $U = \{1, \dots, N\} - M$이라 하자. $M$은 [[erdos-lower-bound-for-prime-count|에르되시의 소수 개수의 아래 어림]]의 $M(N, k)$이다. $\{1, \dots, N\}$은 서로소인 $M$과 $U$의 합집합이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (i)과 (F2)에 의해 $N = |M| + |U|$이다.

*$|M|$의 어림.* 소인수가 모두 $k$ 이하인 수에 대한 에르되시의 어림의 (1)과 위의 $\sqrt{N}$에 의해 $|M| \le 2^{|\operatorname{Pr}(k)|} \cdot 2^{k+1}$이다. x 이하인 소수의 집합과 개수의 (1)의 (iii)에 의해 $|\operatorname{Pr}(k)| \le k - 1$이므로, 소수의 거듭제곱인 약수의 (2)와 (1)의 (ii)에 의해
$$
|M| \le 2^{k-1} \cdot 2^{k+1} = 2^{2k} = \frac{N}{4}
$$
이다.

*$|U|$의 어림.* $n \in U$이면 $n$은 $k$보다 큰 소인수를 갖는다. 그런 소인수 전체의 집합은 $\mathbb{N}$의 공집합이 아닌 부분집합이므로 [[well-ordering-principle|정렬 원리]]의 (2)에 의해 최소 원소를 갖고, 그것을 $u(n)$이라 하자. $u(n)$은 $n$의 양의 약수이므로 $u(n) \le n \le N$이고 $u(n) \in J$이다. 이렇게 함수 $u : U \to J$가 정해진다. $p \in J$일 때 섬유 $u^{-1}(\{p\})$의 원소 $n$은 $p \mid n$이고 $n \le N$이므로, 섬유는 [[multiples-up-to-n|x 이하인 d 의 배수의 개수]]의 집합 $\{m \in \mathbb{N} : m \le N,\ p \mid m\}$의 부분집합이다. 유한집합의 부분집합의 (1)과 그 항목의 (2)에 의해 $|u^{-1}(\{p\})| \le \dfrac{N}{p}$이다. $J$는 유한집합이므로 [[counting-by-fibres|섬유로 나누어 세기]]의 (2)와 유한집합 위의 합의 (4)의 (i), (ii)에 의해
$$
|U| = \sum_{p \in J} \bigl| u^{-1}(\{p\}) \bigr| \le \sum_{p \in J} \frac{N}{p} = N \sum_{p \in J} \frac{1}{p} < \frac{N}{2}
$$
이다(마지막 부등식은 $0 < N$).

*모순.* $N = |M| + |U| < \dfrac{N}{4} + \dfrac{N}{2} = \dfrac{3N}{4}$이고 $0 < N$이므로 이것은 $N < N$이 되어 순서 공리와 어긋난다. 따라서 모든 실수 $B$에 대하여 $B < s_N$인 자연수 $N$이 있다.

둘째 문장: (1)과 [[sequence|수열]]의 (4)에 의해 $N \le M$이면 $s_N \le s_M$이므로 $B < s_M$이다.

**(3)** $(s_N)$이 수렴하면 [[convergent-sequence-is-bounded|수렴하는 수열은 유계이다]]의 (2)에 의해 모든 $N$에서 $|s_N| \le B$인 실수 $B$가 있고, 특히 $s_N \le B$이다. 이것은 (2)와 어긋난다.
:::

:::remark[오일러 곱으로 하는 다른 증명]
(2)는 [[euler-product-inequality|오일러 곱의 부등식]]의 (4)의 (ii) $s_N \ge \ln \ln(N + 1) - 1$로도 얻는다. 실수 $B$가 주어지면 [[laws-of-logarithm|로그의 법칙]]의 (5)에 의해 $K < y$인 모든 양수 $y$에서 $B + 1 < \ln y$인 양수 $K$가 있고, 다시 (5)에 의해 $K' < x$인 모든 양수 $x$에서 $K < \ln x$인 양수 $K'$이 있다. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $K' < N$인 자연수 $N$이 있고, 그러면 $K' < N + 1$이므로 $K < \ln(N + 1)$이고 $B + 1 < \ln \ln(N + 1)$이다. 따라서 $B < \ln \ln(N + 1) - 1 \le s_N$이다. 이 길은 $s_N$이 적어도 $\ln \ln(N + 1) - 1$만큼 자란다는 것도 알려 준다.
:::

## 예시와 반례

:::example[처음 몇 항]
$s_1 = 0$, $s_2 = \dfrac{1}{2}$, $s_3 = s_4 = \dfrac{5}{6}$, $s_5 = s_6 = \dfrac{31}{30}$입니다. $s_{10} = \dfrac{247}{210} \approx 1.18$, $s_{100} \approx 1.80$, $s_{1000} \approx 2.20$으로 아주 느리게 자랍니다. (2)는 이 수열이 언젠가 $3$도, $100$도 넘는다는 것을 말하지만, 그 $N$이 얼마나 큰지는 말하지 않습니다.
:::

:::counterexample[제곱수의 역수의 합]
"무한히 많은 자연수의 역수를 더하면 발산한다"는 일반 문장은 거짓입니다. 제곱수 $1, 4, 9, \dots$의 역수의 합 $\sum_{n=1}^{N} \dfrac{1}{n^2}$은 $n \ge 2$에서 $\dfrac{1}{n^2} \le \dfrac{1}{n(n-1)} = \dfrac{1}{n-1} - \dfrac{1}{n}$이므로 $1 + \left(1 - \dfrac{1}{N}\right)$ 이하, 곧 $2$보다 작고, 위로 유계입니다. 소수는 제곱수보다 훨씬 촘촘히 있어서 (2)가 성립합니다.
:::

## 확인 질문

:::check[증명의 나누기를 $k = 1$에 그대로 해 보면 $|U|$는 $N/2$보다 작은가?]
작지 않습니다. $k = 1$이면 $N = 2^4 = 16$이고, $|\operatorname{Pr}(1)| = 0$이므로 $M$은 소인수가 없는 수만의 집합 $\{1\}$입니다. 그래서 $U = \{2, \dots, 16\}$은 원소가 $15$개로 $16/2 = 8$보다 많습니다. 증명에서 $|U| < N/2$는 꼬리의 합 $\sum_{1 < p \le 16} \dfrac{1}{p}$이 $\dfrac{1}{2}$보다 작다는 데서 나왔는데, 실제로 이 합은 $\dfrac{1}{2} + \dfrac{1}{3} + \dfrac{1}{5} + \dfrac{1}{7} + \dfrac{1}{11} + \dfrac{1}{13} \approx 1.34$입니다. 증명의 $k$는 수열이 위로 유계라는 가정에서만 잡히는 수입니다.
:::

:::check[(2)에서 $B = 1$이면 어떤 $N$을 잡을 수 있는가?]
위 예에서 $s_5 = \dfrac{31}{30} > 1$이므로 $N = 5$를 잡을 수 있고, (1)에 의해 $5$ 이상인 모든 $M$에서 $s_M > 1$입니다. $s_4 = \dfrac{5}{6} < 1$이므로 $5$가 가장 작은 것입니다.
:::
