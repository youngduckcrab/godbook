---
title: p진 로그
title_en: The p-adic Logarithm
aliases: [p진 로그함수, p진 로그급수, p진 로그의 극한 공식, p-adic logarithm, p-adic logarithm as a limit]
kind: theorem
field: number-theory
msc: ["11S80"]
level: undergrad
summary: "1 과의 차가 p 의 배수인 p진 정수 u 에 대하여 로그급수가 p진수체에서 수렴한다. 그 값은 u 의 p의 거듭제곱 제곱에서 1 을 빼고 그 지수로 나눈 것의 극한이고, 곱을 합으로 바꾼다. 1 의 거듭제곱근의 로그는 0 이다."
requires: [convergent-sequence-is-bounded, prime-number, p-adic-numbers, p-adic-integers, p-adic-exponential, p-adic-series, continuity-of-field-operations, natural-logarithm, discrete-logarithm, basic-limits, limit-of-sum-and-product, ratio-test-for-sequences, squeeze-lemma, exponent-of-p-in-factorials-bound, p-adic-absolute-value, binomial-theorem, binomial-coefficient, finite-sums-in-a-ring, non-archimedean-absolute-value, geometric-sequence-limit, group-homomorphism]
proof: full
sources:
  - ref: caruso-mezzarobba-p-adic-functions
    loc: "3.1절 Logarithm, p.3–4"
    checked: original
    note: "출처는 ℚ_p 의 유한 확대체 위에서 p진 로그를 log(1 − t) = −Σ t^i/i 로 정하고, 1 을 중심으로 하는 열린 단위 원판에서 수렴한다고 적는다. t = −x 로 두면 이 항목의 급수이다. 곱을 합으로 바꾸는 성질은 값을 계산하는 알고리즘에서 증명 없이 쓴다(p.4). Lemma 3.3 의 증명(p.4)은 u^i/i 의 지수를 i·val(u) − log_p i 이상으로 어림한다. 거기의 log_p 는 밑이 p 인 실수의 로그이다. (1)의 수렴과 같은 어림이다."
  - ref: sarkar-p-adic-logarithm
    loc: "1절 Introduction and Motivation, p.1"
    checked: original
    note: "출처는 log_p(1 + x) = x − x²/2 + x³/3 − ⋯ 가 1 가까이의 가역원의 군에서 수렴한다고 적는다. 기호 log_p 와 급수의 꼴이 이 항목과 같다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이다. $p$진수체 $\mathbb{Q}_p$와 $|\cdot|_p$, 유리수를 $\mathbb{Q}_p$의 원소로 읽는 약속은 [[p-adic-numbers|p진수체]]의 것이고, $\widehat{\mathbb{Z}}_p$, $p\widehat{\mathbb{Z}}_p$, $1 + p\widehat{\mathbb{Z}}_p$는 [[p-adic-integers|p진 정수환]]의 것이다. $1 + p\widehat{\mathbb{Z}}_p$는 $|u - 1|_p < 1$인 $u \in \mathbb{Q}_p$ 전체의 집합이고, 곱셈에 대하여 군이다([[p-adic-exponential|p진 지수함수]]의 (1)). $\mathbb{Q}_p$의 급수와 그 합은 [[p-adic-series|p진 급수]]의 것이고, $\mathbb{Q}_p$의 수열의 극한은 [[continuity-of-field-operations|절댓값과 극한]]의 것이다.

다음이 성립한다.

1. (수렴하는 범위) $x \in \mathbb{Q}_p$에 대하여 급수
   $$
   \sum_{k=1}^{\infty} \frac{(-1)^{k-1} x^k}{k}
   $$
   이 $\mathbb{Q}_p$에서 수렴하는 것은 정확히 $|x|_p < 1$일 때이다.

**$p$진 로그.** $u \in 1 + p\widehat{\mathbb{Z}}_p$에서의 값이
$$
\log_p(u) = \sum_{k=1}^{\infty} \frac{(-1)^{k-1} (u - 1)^k}{k}
$$
인 함수 $\log_p : 1 + p\widehat{\mathbb{Z}}_p \to \mathbb{Q}_p$를 **$p$진 로그**($p$-adic logarithm)라 한다. 아래첨자 $p$는 $\mathbb{Q}_p$에서 더한다는 표시이다. $\log_p$는 밑이 $p$인 로그가 아니고, 실수의 [[natural-logarithm|자연로그]] $\ln$이나 [[discrete-logarithm|이산로그]] $\log_g$와도 다른 함수이다.

아래에서 $u, v \in 1 + p\widehat{\mathbb{Z}}_p$이다.

2. (값의 크기) $\log_p(u) \in p\widehat{\mathbb{Z}}_p$이다.
3. (극한으로 나타내기) $n$번째 항이 $(u^{p^n} - 1)/p^n$인 $\mathbb{Q}_p$의 수열은 $\log_p(u)$로 수렴한다. 곧
   $$
   \log_p(u) = \lim_{n \to \infty} \frac{u^{p^n} - 1}{p^n}
   $$
   이다.
4. (곱셈 법칙)
   - (i) $\log_p(uv) = \log_p(u) + \log_p(v)$이다.
   - (ii) $\log_p(1) = 0$이고, 모든 정수 $a$에서 $\log_p(u^a) = a \log_p(u)$이다.
5. ($1$의 거듭제곱근) $u^m = 1$인 자연수 $m$이 있으면 $\log_p(u) = 0$이다. 특히 $\log_2(-1) = 0$이다.
:::

:::english
Let $p$ be a prime. The field $\mathbb{Q}_p$, the absolute value $|\cdot|_p$, and the convention for reading rational numbers as elements of $\mathbb{Q}_p$ are those of the field of $p$-adic numbers, and $\widehat{\mathbb{Z}}_p$, $p\widehat{\mathbb{Z}}_p$, $1 + p\widehat{\mathbb{Z}}_p$ are those of the ring of $p$-adic integers. The set $1 + p\widehat{\mathbb{Z}}_p$ consists of all $u \in \mathbb{Q}_p$ with $|u - 1|_p < 1$, and it is a group under multiplication by (1) of the item on the $p$-adic exponential function. Series in $\mathbb{Q}_p$ and their sums are those of $p$-adic series, and limits of sequences in $\mathbb{Q}_p$ are those for a field with an absolute value.

The following hold.

1. (Range of convergence) For $x \in \mathbb{Q}_p$, the series
   $$
   \sum_{k=1}^{\infty} \frac{(-1)^{k-1} x^k}{k}
   $$
   converges in $\mathbb{Q}_p$ if and only if $|x|_p < 1$.

**The $p$-adic logarithm.** The function $\log_p : 1 + p\widehat{\mathbb{Z}}_p \to \mathbb{Q}_p$ whose value at $u \in 1 + p\widehat{\mathbb{Z}}_p$ is
$$
\log_p(u) = \sum_{k=1}^{\infty} \frac{(-1)^{k-1} (u - 1)^k}{k}
$$
is called the **$p$-adic logarithm**. The subscript $p$ indicates that the sum is taken in $\mathbb{Q}_p$. The function $\log_p$ is not a logarithm to the base $p$, and it is different from the real natural logarithm $\ln$ and from the discrete logarithm $\log_g$.

Below, $u, v \in 1 + p\widehat{\mathbb{Z}}_p$.

2. (Size of the values) $\log_p(u) \in p\widehat{\mathbb{Z}}_p$.
3. (Expression as a limit) The sequence in $\mathbb{Q}_p$ with $n$th term $(u^{p^n} - 1)/p^n$ converges to $\log_p(u)$. That is,
   $$
   \log_p(u) = \lim_{n \to \infty} \frac{u^{p^n} - 1}{p^n}.
   $$
4. (Multiplication law)
   - (i) $\log_p(uv) = \log_p(u) + \log_p(v)$.
   - (ii) $\log_p(1) = 0$, and $\log_p(u^a) = a \log_p(u)$ for every integer $a$.
5. (Roots of unity) If $u^m = 1$ for some natural number $m$, then $\log_p(u) = 0$. In particular $\log_2(-1) = 0$.
:::

## 직관

로그급수의 계수는 $1/k$입니다. $1/k$의 $p$진 크기는 아무리 커도 $k$이고, $|x|_p < 1$이면 $|x|_p^k$이 작아지는 속도가 이를 이깁니다. 그래서 $1/n!$이 들어간 지수급수보다 넓은 곳에서 수렴합니다. $p = 2$일 때도 정의역을 한 자리 더 좁힐 필요가 없습니다.

(3)은 로그를 다르게 보는 방법입니다. 실수에서 $(u^h - 1)/h$는 $h$가 $0$으로 갈 때 $\ln u$로 갑니다. $p$진수체에서는 정수 $p^n$이 $0$으로 가므로, $h$ 자리에 $p^n$을 넣으면 됩니다. 지수가 정수이니 $u$를 거듭 곱하기만 하면 되고, 지수함수를 먼저 정해 둘 필요도 없습니다.

이 꼴에서는 곱셈 법칙이 거의 계산 없이 보입니다. $uv$의 거듭제곱에서 $1$을 뺀 것은 $u$ 쪽과 $v$ 쪽을 더하고 둘의 곱을 더한 것인데, 곱은 $p^n$으로 나누어도 여전히 $0$으로 갑니다. 급수의 식에 $uv$를 넣어 항을 정리하려면 훨씬 번거롭습니다.

## 증명

:::idea
(3)이 중심이다. $(1 + x)^{p^n}$을 이항정리로 펼쳐 $p^n$으로 나누면 $x^k/k$의 계수가 $C(p^n - 1, k - 1)$이 된다. 이 이항계수가 $p$진으로 $(-1)^{k-1}$에 가깝다는 것을 파스칼 규칙으로 보인다. (4)는 (3)의 극한에서 읽는다.
:::

:::hint
$0 \le r < 1$이면 $k^2 r^k$은 실수로서 $0$으로 간다.
:::

:::hint
$c_j = (-1)^j C(N - 1, j)$로 두고 $c_j - c_{j-1}$을 구해 보자. $N = p^n$이면 $C(N, j)$의 $p$진 절댓값은 $p^{-n} j$ 이하이다.
:::

:::hint
$(uv)^N - 1 = (u^N - 1) + (v^N - 1) + (u^N - 1)(v^N - 1)$이다.
:::

:::proof
**준비.** $r$이 $0 \le r < 1$인 실수이면 $k$번째 항이 $k^2 r^k$인 실수열은 $0$으로 수렴한다. $r = 0$이면 모든 항이 $0$이다. $r > 0$이면 이웃한 두 항의 비 $(1 + 1/k)^2\,r$은 $r$로 수렴하고([[basic-limits|기본적인 극한]]의 (2), [[limit-of-sum-and-product|극한의 사칙연산]]의 (5), (6)) $r < 1$이므로 [[ratio-test-for-sequences|수열의 비 판정법]]의 (1)을 쓴다. $0 \le k r^k \le k^2 r^k$이므로 $k$번째 항이 $k r^k$인 수열도 $0$으로 수렴한다([[squeeze-lemma|조임 정리]]).

**(1).** 자연수 $k$에서 [[exponent-of-p-in-factorials-bound|n! 의 p진 크기]]의 (4)에 의해 $|x^k/k|_p \le k\,|x|_p^{\,k}$이다. $|x|_p < 1$이면 준비에 의해 오른쪽이 $0$으로 가므로 급수가 수렴한다([[p-adic-series|p진 급수]]의 (2)). $|x|_p \ge 1$이면 $|k|_p \le 1$이므로([[p-adic-absolute-value|p진 절댓값]]의 (3)의 (i)) $|x^k/k|_p \ge 1$이고, 항이 $0$으로 가지 않아 급수가 발산한다.

**(2).** $x = u - 1$이라 하면 $|x|_p \le 1/p$이다([[p-adic-numbers|p진수체]]의 (3)의 (iii)). 자연수 $k$에서 $p$의 지수를 $e$라 하자. $p^e$은 $k$의 약수이므로 $k \ge p^e$이고, $e$에 대한 귀납법으로 $p^e \ge 2^e \ge e + 1$이다. 따라서
$$
\left| \frac{x^k}{k} \right|_p = |x|_p^{\,k}\,p^e \le p^{-(k - e)} \le \frac{1}{p}
$$
이다. [[p-adic-series|p진 급수]]의 (3)의 (i)에 의해 $|\log_p(u)|_p \le 1/p$이고, 이것은 $\log_p(u) \in p\widehat{\mathbb{Z}}_p$라는 뜻이다([[p-adic-integers|p진 정수환]]의 (3)의 (i)).

**(3).** $x = u - 1$, $r = |x|_p$라 하면 $r < 1$이다. 자연수 $n$에 대하여 $N = p^n$이라 하자. [[binomial-theorem|이항정리]]의 (1)에 의해 $u^N = (x + 1)^N = \sum_{k=0}^{N} C(N, k)\,x^k$이고 $k = 0$인 항은 $1$이다. $1 \le k \le N$이면 [[binomial-coefficient|이항계수]]의 (4)에 의해 $k\,C(N, k) = N\,C(N - 1, k - 1)$이므로
$$
\frac{u^N - 1}{N} = \sum_{k=1}^{N} C(N - 1, k - 1)\,\frac{x^k}{k}
$$
이다.

이제 $1 \le k \le N$에서
$$
\begin{aligned}
&\bigl| C(N - 1, k - 1) - (-1)^{k-1} \bigr|_p \\
&\quad \le p^{-n} k
\end{aligned}
$$
임을 보인다. 이것을 이항계수의 어림이라 부르자. $j \ge 0$에 대하여 $c_j = (-1)^j C(N - 1, j)$라 하자. $c_0 = 1$이다. $1 \le j \le N$이면 [[binomial-coefficient|이항계수]]의 파스칼 규칙에 의해
$$
\begin{aligned}
&c_j - c_{j-1} \\
&\quad = (-1)^j \bigl( C(N - 1, j) \\
&\qquad\qquad + C(N - 1, j - 1) \bigr) \\
&\quad = (-1)^j C(N, j)
\end{aligned}
$$
이다. $C(N, j) = (N/j)\,C(N - 1, j - 1)$이고 이항계수는 정수이므로 $|C(N, j)|_p \le p^{-n}\,|1/j|_p \le p^{-n} j$이다([[exponent-of-p-in-factorials-bound|n! 의 p진 크기]]의 (4)). $c_{k-1} - 1$은 $1 \le j \le k - 1$에서 $c_j - c_{j-1}$을 더한 망원 합이므로([[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (vi)), $k \ge 2$이면 [[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (3)의 (i)에 의해 $|c_{k-1} - 1|_p \le p^{-n} k$이고, $k = 1$이면 $c_0 - 1 = 0$이다. $C(N - 1, k - 1) - (-1)^{k-1} = (-1)^{k-1}(c_{k-1} - 1)$이므로 이항계수의 어림이 성립한다.

자연수 $k$에 대하여 $w_k \in \mathbb{Q}_p$를, $k \le N$이면 $\bigl( (-1)^{k-1} - C(N - 1, k - 1) \bigr) x^k/k$로, $k > N$이면 $(-1)^{k-1} x^k/k$로 정한다. [[p-adic-series|p진 급수]]의 (4)의 (i), (iii)에 의해
$$
\log_p(u) - \frac{u^N - 1}{N} = \sum_{k=1}^{\infty} w_k
$$
이다. 모든 $k$에서 $|w_k|_p \le p^{-n} k^2 r^k$이다. $k \le N$이면 이항계수의 어림과 $|x^k/k|_p \le k r^k$에서 나오고, $k > N$이면 $p^{-n} k > 1$이므로 $|w_k|_p \le k r^k \le p^{-n} k^2 r^k$이다. 준비에 의해 $k$번째 항이 $k^2 r^k$인 실수열은 수렴하므로 유계이다([[convergent-sequence-is-bounded|수렴하는 수열은 유계이다]]의 (2)). 모든 $k$에서 $k^2 r^k \le B$인 실수 $B$를 하나 잡으면, $B$는 $n$과 관계없고 [[p-adic-series|p진 급수]]의 (3)의 (i)에 의해
$$
\left| \log_p(u) - \frac{u^{p^n} - 1}{p^n} \right|_p \le p^{-n} B
$$
이다. $n$이 커지면 오른쪽이 $0$으로 가므로([[geometric-sequence-limit|등비수열의 극한]]의 (1)) 주장이 나온다([[continuity-of-field-operations|절댓값과 극한]]의 (1)).

**(4).** (i) $N = p^n$에 대하여 $\alpha_n = (u^N - 1)/N$, $\beta_n = (v^N - 1)/N$이라 하자. $\alpha_n$은 $\log_p(u)$로, $\beta_n$은 $\log_p(v)$로 수렴한다. $u^N v^N - 1 = (u^N - 1) + (v^N - 1) + (u^N - 1)(v^N - 1)$을 $N$으로 나누면
$$
\frac{(uv)^N - 1}{N} = \alpha_n + \beta_n + p^n \alpha_n \beta_n
$$
이다. $p^n$은 $\mathbb{Q}_p$에서 $0$으로 가므로 [[continuity-of-field-operations|절댓값과 극한]]의 (2)에 의해 오른쪽은 $\log_p(u) + \log_p(v)$로 수렴한다. $uv \in 1 + p\widehat{\mathbb{Z}}_p$이므로 왼쪽은 (3)에 의해 $\log_p(uv)$로 수렴한다.

(ii) (i)에 의해 $\log_p$는 군 $1 + p\widehat{\mathbb{Z}}_p$에서 덧셈군 $\mathbb{Q}_p$로의 [[group-homomorphism|군 준동형]]이다. 그 항목의 (1), (3), (6)에 의해 $\log_p(1) = 0$이고 $\log_p(u^a) = a \log_p(u)$이다.

**(5).** (4)에 의해 $m \log_p(u) = \log_p(u^m) = \log_p(1) = 0$이다. $\mathbb{Q}_p$는 체이고 표수가 $0$이므로([[p-adic-numbers|p진수체]]의 (5)의 (i)) $m \ne 0$이고 $\log_p(u) = 0$이다. $p = 2$이면 $-1 - 1 = -2$이므로 $-1 \in 1 + 2\widehat{\mathbb{Z}}_2$이고, $(-1)^2 = 1$이다.
:::

## 예시와 반례

:::example[log₃(4)를 두 가지로 구하기]
$p = 3$, $u = 4$라 합시다. 급수는 $3 - 9/2 + 27/3 - 81/4 + \cdots$입니다. $k \ge 4$인 항은 모두 $27$의 배수이고, $1/2 \equiv 2 \pmod 3$이므로 $9/2 \equiv 18 \pmod{27}$입니다. 따라서 $\log_3(4) \equiv 3 - 18 + 9 = -6 \equiv 21 \pmod{27}$입니다.

(3)의 식으로는 $n = 2$에서 $(4^9 - 1)/9 = 262143/9 = 29127$이고, $29127 = 27 \cdot 1078 + 21$입니다. 두 계산이 법 $27$에서 같습니다.
:::

:::example[값이 정의역보다 한 자리 작아지는 경우]
$p = 2$, $u = 3$이면 $u - 1 = 2$이지만 $\log_2(3)$은 $4$의 배수입니다. $3^2 = 9$이고 $\log_2(9) = 8 - 32 + 512/3 - \cdots$에서 $k \ge 2$인 항은 모두 $16$의 배수이므로 $\log_2(9)$는 $8$의 배수이고 $16$의 배수는 아닙니다. (4)에 의해 $2\log_2(3) = \log_2(9)$이므로 $|\log_2(3)|_2 = 1/4$입니다. $|u - 1|_2 = 1/2$과 다릅니다. (2)는 값이 $2$의 배수라는 것까지만 말합니다.
:::

:::counterexample[로그가 0 이지만 1 이 아닌 수]
실수에서 $\ln u = 0$이면 $u = 1$입니다. $2$진 로그에서는 $\log_2(-1) = 0$이고 $-1 \ne 1$이므로 이 말이 성립하지 않습니다. 그래서 $\log_2$는 $1 + 2\widehat{\mathbb{Z}}_2$에서 단사가 아닙니다. 예컨대 (4)에 의해 $\log_2(3) = \log_2(-3)$입니다.
:::

:::counterexample[p 의 로그를 급수로 정하려는 시도]
$\log_p$의 정의역은 $1$과의 차가 $p$의 배수인 수로 되어 있습니다. $u = p$이면 $|p - 1|_p = 1$이므로 (1)에 의해 급수가 발산합니다. $p = 3$일 때 $u = 2$도 $|2 - 1|_3 = 1$이라 정의역에 들지 않습니다. "$\log_p(p) = 1$"은 밑이 $p$인 실수의 로그에 대한 식이고, 이 항목의 $\log_p$와는 관계가 없습니다.
:::

## 확인 질문

:::check[$p = 5$일 때 $\log_5(6)$, $\log_5(4)$, $\log_5(16)$ 가운데 정의되는 것은 무엇입니까?]
$6 - 1 = 5$와 $16 - 1 = 15$는 $5$의 배수이고 $4 - 1 = 3$은 아닙니다. 따라서 $\log_5(6)$과 $\log_5(16)$은 정의되고 $\log_5(4)$는 정의되지 않습니다. $16 = 4^2$이지만, $4$가 정의역에 없으므로 $\log_5(16)$을 "$2\log_5(4)$"로 쓸 수는 없습니다.
:::

:::check[$u \in 1 + p\widehat{\mathbb{Z}}_p$일 때 $u^{p^n}$은 어떤 수로 수렴합니까? (3)에서 찾아봅시다.]
$u^{p^n} - 1$은 $p^n$과 $(u^{p^n} - 1)/p^n$의 곱입니다. 앞의 것은 $\mathbb{Q}_p$에서 $0$으로, 뒤의 것은 $\log_p(u)$로 가므로 곱은 $0$으로 갑니다. 따라서 $u^{p^n}$은 $1$로 수렴합니다.
:::
