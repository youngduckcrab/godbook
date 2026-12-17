---
title: 복소수 항의 디리클레 판정법과 꼬리 어림
title_en: Dirichlet's Test for Complex Terms with a Tail Bound
aliases: [복소 디리클레 판정법, 꼬리 어림, 아벨의 부분합, Dirichlet's test for complex series, tail estimate]
kind: theorem
field: complex-analysis
msc: ["40A05"]
level: undergrad
summary: 복소수 a_n 의 모든 구간합의 크기가 B 이하이고 실수 b_n 이 단조감소하며 0 으로 수렴하면, 구간합 Σ_{n=M}^{K} a_n b_n 의 크기는 B b_M 이하이고, M 부터의 급수 Σ a_n b_n 은 수렴하며 그 합의 크기도 B b_M 이하이다. 처음부터의 부분합이 C 이하이면 구간합은 2C 이하이다.
requires: [mathematical-induction, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, sequence, limit-of-sequence, tail-of-a-sequence, limits-preserve-inequalities, harmonic-series-diverges, dirichlet-test, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, complex-finite-sum, convergence-of-complex-sequences, complex-series]
proof: full
sources:
  - ref: lebl-basic-analysis
    loc: "2.5.7절 Exercise 2.5.17 (p.99); 2.6.6절 Exercise 2.6.12 (p.111); 5.4.3절 Exercise 5.4.4 (p.212)"
    checked: original
    note: "출처 Exercise 2.5.17(p.99, 'Challenging')은 'Abel's theorem' 이라는 이름으로, 실수 항 Σ x_n 의 부분합 수열이 유계이고 lim λ_n = 0 이며 Σ |λ_{n+1} − λ_n| 이 수렴하면 Σ λ_n x_n 이 수렴한다는 정리를 증명하게 한다. 이 항목의 (3)은 λ_n 이 단조감소인 경우를 복소수 항 a_n 으로 진술한 것이고, (2)와 (3)의 어림 B b_M 은 실수 항의 디리클레 판정법 항목의 (1)의 |S| ≤ B b_1 과 같은 꼴이다. 반례 '무게가 단조감소가 아니면 0으로 수렴해도 급수가 발산할 수 있다'는 Exercise 2.6.12(p.111, 'Challenging')가 교대급수 판정법에서 단조성이 필요함을, 곧 0 으로 수렴하는 양수열 x_n 으로 Σ(−1)^n x_n 이 발산하는 것을 찾게 하는 것과 같은 발상이다. 예시 '주기가 4인 부호와 1/n'의 허수부 1/2 − 1/4 + 1/6 − ⋯ 는 Exercise 5.4.4(p.212)가 극한을 구하게 하는 교대 조화급수 1 − 1/2 + 1/3 − ⋯ 의 절반이다."
  - ref: lebl-basic-analysis-2
    loc: "11.1.2절 Complex numbers and limits (pp.141–142)"
    checked: original
    note: "출처 11.1.2절(p.141)은 복소수열이 수렴하는 것이 실수부와 허수부가 수렴하는 것과 같다고 적은 뒤 'feel free to … apply results about real numbers to the real and imaginary parts' 라 하고, 복소 급수의 수렴을 부분합으로 정의한다. 이 항목의 (3)의 수렴은 이 방법대로 실수부와 허수부에 실수 항의 디리클레 판정법을 쓴 것이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 꼬리 어림 증명 통독, 예의 수치와 출처 인용 대조"
updated: 2026-12-17
---

:::statement
복소수, $\operatorname{Re}$, $\operatorname{Im}$은 [[complex-number|복소수]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]], 절댓값은 [[modulus-of-complex-number|복소수의 절댓값]], 유한 합 $\sum_{n=M}^{K}$는 [[complex-finite-sum|복소수의 유한 합]], 첫 번호가 $M$인 항의 급수, 그 수렴과 합 $\sum_{n=M}^{\infty}$는 [[complex-series|복소 급수]]의 것이다. 실수열의 수렴은 [[limit-of-sequence|수열의 극한]]의 것이다.

$m$을 자연수라 하고, $m$ 이상인 정수 $n$마다 복소수 $a_n$과 실수 $b_n$이 하나씩 정해져 있다고 하자. $a_n b_n$은 $a_n$과 $b_n$을 복소수로 읽은 것의 곱이다. 다음을 가정한다.

- (가) $m$ 이상인 모든 정수 $n$에서 $b_{n+1} \le b_n$이다.
- (나) $j$번째 항이 $b_{j+m-1}$인 실수열이 $0$으로 수렴한다.
- (다) 실수 $B$가 있어, $m \le M \le K$인 모든 정수 $M$, $K$에서 $\Bigl|\sum_{n=M}^{K} a_n\Bigr| \le B$이다.

그러면 다음이 성립한다.

1. ($b_n$과 $B$의 부호) $m \le n \le k$인 정수 $n$, $k$에서 $b_k \le b_n$이다. $m$ 이상인 모든 정수 $n$에서 $0 \le b_n$이고, $0 \le B$이다.
2. (구간합의 어림) $m \le M \le K$인 모든 정수 $M$, $K$에서
   $$
   \Bigl|\sum_{n=M}^{K} a_n b_n\Bigr| \le B\,b_M
   $$
   이다.
3. (수렴과 꼬리 어림) $m$ 이상인 모든 정수 $M$에서 $n \ge M$에서 정해진 항 $a_n b_n$의 급수는 수렴하고
   $$
   \Bigl|\sum_{n=M}^{\infty} a_n b_n\Bigr| \le B\,b_M
   $$
   이다. 특히 $M = m$으로 두면 $n \ge m$에서 정해진 항 $a_n b_n$의 급수가 수렴한다.
4. (처음부터의 부분합으로 주어진 경우) 실수 $C$가 있어 $m$ 이상인 모든 정수 $K$에서 $\Bigl|\sum_{n=m}^{K} a_n\Bigr| \le C$이면, $0 \le C$이고 (다)가 $B = 2C$로 성립한다. 따라서 이때 (1)–(3)이 $B = 2C$로 성립한다.
:::

:::english
Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$, the field operations of $\mathbb{C}$ and the convention for writing real numbers in place of complex numbers, the modulus, the finite sums $\sum_{n=M}^{K}$, and series of terms indexed from $M$ with their convergence and sums $\sum_{n=M}^{\infty}$ are those of the corresponding entries.

Let $m$ be a natural number, and for each integer $n \ge m$ let a complex number $a_n$ and a real number $b_n$ be given; $a_n b_n$ is the product with $b_n$ read as a complex number. Assume:

- (a) $b_{n+1} \le b_n$ for every integer $n \ge m$;
- (b) the real sequence whose $j$th term is $b_{j+m-1}$ converges to $0$;
- (c) there is a real number $B$ such that $\bigl|\sum_{n=M}^{K} a_n\bigr| \le B$ for all integers $M$, $K$ with $m \le M \le K$.

Then:

1. (Signs) $b_k \le b_n$ for integers $m \le n \le k$; $0 \le b_n$ for every integer $n \ge m$; and $0 \le B$.
2. (Bound on block sums) $\bigl|\sum_{n=M}^{K} a_n b_n\bigr| \le B\,b_M$ for all integers $m \le M \le K$.
3. (Convergence and tail bound) For every integer $M \ge m$ the series of the terms $a_n b_n$, $n \ge M$, converges and $\bigl|\sum_{n=M}^{\infty} a_n b_n\bigr| \le B\,b_M$. In particular, with $M = m$, the series of the terms $a_n b_n$, $n \ge m$, converges.
4. (Partial sums from the start) If there is a real number $C$ with $\bigl|\sum_{n=m}^{K} a_n\bigr| \le C$ for every integer $K \ge m$, then $0 \le C$ and (c) holds with $B = 2C$; hence (1)–(3) hold with $B = 2C$.
:::

## 직관

$a_n$의 합이 어느 구간에서도 크게 자라지 않고, 거기에 곱하는 무게 $b_n$이 조금씩 줄어 $0$으로 가면, 무게를 붙인 합도 크게 자라지 않습니다. 계단 하나하나를 보면, 구간 $[M, K]$의 합은 "$M$부터 $n$까지의 부분합"에 무게가 줄어든 양 $b_n - b_{n+1}$을 곱해 모은 것과 마지막 부분합에 $b_K$를 곱한 것으로 다시 쓸 수 있습니다(아벨의 부분합). 부분합은 모두 $B$ 이하이고 줄어든 양을 모두 더하면 $b_M - b_K$이므로, 전체는 $B(b_M - b_K) + B\,b_K = B\,b_M$ 이하입니다.

실수 항의 [[dirichlet-test|디리클레 판정법]]은 첫 번호 $1$부터의 합만 어림합니다. 이 항목은 아무 번호 $M$부터의 꼬리를 $b_M$으로 어림하므로, 꼬리가 $M$이 커질수록 얼마나 빨리 작아지는지를 바로 읽을 수 있습니다. 또 $b_n$이 처음 몇 항에서는 줄지 않아도 되도록 첫 번호 $m$을 두었습니다.

## 증명

:::idea
(1)은 단조성과 극한의 부등식입니다. (2)는 아벨의 부분합 등식을 $K$에 대한 귀납으로 증명하면서, 나머지 합의 크기가 $B(b_M - b_K)$ 이하임을 함께 귀납으로 보입니다. (3)의 수렴은 실수부와 허수부에 실수 항의 디리클레 판정법을 쓰고, 어림은 (2)의 부분합 어림에서 극한으로 넘어갑니다. (4)는 구간합을 처음부터의 부분합 두 개의 차로 씁니다.
:::

:::hint
- 실수 $x$와 복소수 $z$에서 $\operatorname{Re}(xz) = x \operatorname{Re} z$, $\operatorname{Im}(xz) = x\operatorname{Im} z$입니다([[complex-field|복소수체]]의 (2)의 (ii)).
- $0 \le x$인 실수 $x$에서 $|xz| = x\,|z|$입니다([[modulus-of-complex-number|복소수의 절댓값]]의 (3), (5)).
- 꼬리를 $1$부터 다시 번호 붙인 수열은 [[tail-of-a-sequence|수열의 꼬리]]입니다.
:::

:::proof
**1의 증명.** $n$을 $m$ 이상인 정수로 정하고, $n$ 이상인 정수 $k$에 대한 귀납으로 $b_k \le b_n$을 보인다. $k = n$이면 $b_n \le b_n$이다. $b_k \le b_n$이면 (가)에 의해 $b_{k+1} \le b_k \le b_n$이다.

$c_j = b_{j+m-1}$로 두면 (나)에 의해 $(c_j)$는 $0$으로 수렴한다. $m$ 이상인 정수 $n$을 정하고 $K = n - m$이라 하자. $K = 0$이면 모든 자연수 $j$에서 $c_j = b_{j+n-1}$이다. $K$가 자연수이면 $(c_j)$의 $K$-꼬리의 $j$번째 항은 $c_{j+K} = b_{j+n-1}$이고, [[tail-of-a-sequence|수열의 꼬리]]의 (1)에 의해 이 꼬리도 $0$으로 수렴한다. 어느 경우든 $j$번째 항이 $b_{j+n-1}$인 실수열이 $0$으로 수렴하고, $j + n - 1 \ge n$이므로 위에서 보인 것에 의해 모든 항이 $b_n$ 이하이다. [[limits-preserve-inequalities|극한은 부등식을 보존한다]]의 (3)에 의해 $0 \le b_n$이다.

(다)를 $M = K = m$에 쓰면 [[complex-finite-sum|복소수의 유한 합]]의 (2)에 의해 $|a_m| \le B$이고, [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해 $0 \le |a_m|$이므로 $0 \le B$이다.

**2의 증명.** $m \le M$인 정수 $M$을 정한다. $M$ 이상인 정수 $k$마다 $S_k = \sum_{n=M}^{k} a_n$으로 두면 (다)에 의해 $|S_k| \le B$이다. $M$ 이상인 정수 $K$마다
$$
R_K = \sum_{n=M}^{K-1} S_n\,(b_n - b_{n+1})
$$
로 둔다($K = M$이면 빈 합 $0$이다). $M$ 이상인 정수 $K$에 대한 귀납으로 다음 두 가지를 함께 보인다.
$$
\begin{aligned}
&\text{(가′)}\ \sum_{n=M}^{K} a_n b_n = S_K b_K + R_K, \\
&\text{(나′)}\ |R_K| \le B\,(b_M - b_K).
\end{aligned}
$$
$K = M$이면 복소수의 유한 합의 (2)에 의해 왼쪽은 $a_M b_M$이고 $S_M = a_M$, $R_M = 0$이므로 (가′)가 성립하고, (나′)는 $0 \le 0$이다.

$K$에서 성립한다고 하자. 복소수의 유한 합의 (2)에 의해 $S_{K+1} = S_K + a_{K+1}$이고 $R_{K+1} = R_K + S_K(b_K - b_{K+1})$이다. 따라서
$$
\begin{aligned}
&S_{K+1} b_{K+1} + R_{K+1} \\
&\quad = S_K b_{K+1} + a_{K+1}b_{K+1} \\
&\qquad + R_K + S_K b_K - S_K b_{K+1} \\
&\quad = (S_K b_K + R_K) + a_{K+1}b_{K+1}
\end{aligned}
$$
이고, 귀납 가정 (가′)와 복소수의 유한 합의 (2)에 의해 이것은 $\sum_{n=M}^{K+1} a_n b_n$이다. 또 (가)에 의해 $0 \le b_K - b_{K+1}$이므로 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)와 복소수의 절댓값의 (3), (5)에 의해
$$
\begin{aligned}
|R_{K+1}| &\le |R_K| + |S_K|\,(b_K - b_{K+1}) \\
&\le B\,(b_M - b_K) \\
&\qquad + B\,(b_K - b_{K+1}) \\
&= B\,(b_M - b_{K+1})
\end{aligned}
$$
이다. 둘째 줄은 귀납 가정 (나′)와 $|S_K| \le B$에 $0 \le b_K - b_{K+1}$을 곱한 것이다.

이제 $m \le M \le K$이면 (1)에 의해 $0 \le b_K$이므로 (가′), (나′)와 삼각부등식에 의해
$$
\begin{aligned}
\Bigl|\sum_{n=M}^{K} a_n b_n\Bigr| &\le |S_K|\,b_K + |R_K| \\
&\le B\,b_K + B\,(b_M - b_K) \\
&= B\,b_M
\end{aligned}
$$
이다.

**3의 증명.** $m$ 이상인 정수 $M$을 정하고, 자연수 $j$마다 실수 $\alpha_j = \operatorname{Re} a_{j+M-1}$, $\beta_j = \operatorname{Im} a_{j+M-1}$, $\gamma_j = b_{j+M-1}$로 둔다.

먼저 $(\alpha_j)$의 $k$번째 부분합의 절댓값이 $B$ 이하임을 보인다. 복소수의 유한 합의 (3)의 첨자 옮기기를 $r = M - 1$로 쓰면 $\sum_{j=1}^{k} a_{j+M-1} = \sum_{n=M}^{k+M-1} a_n$이고, 복소수의 유한 합의 (1)에 의해
$$
\sum_{j=1}^{k} \alpha_j = \operatorname{Re} \sum_{n=M}^{k+M-1} a_n
$$
이다. 복소수의 절댓값의 (6)과 (다)에 의해 이것의 절댓값은 $\bigl|\sum_{n=M}^{k+M-1} a_n\bigr| \le B$ 이하이다. 같은 방법으로 $(\beta_j)$의 부분합의 절댓값도 $B$ 이하이다.

$(\gamma_j)$는 (가)에 의해 단조감소한다. $M = m$이면 $(\gamma_j)$는 (나)의 수열이고, $M > m$이면 $(\gamma_j)$는 (나)의 수열의 $(M - m)$-꼬리이므로 수열의 꼬리의 (1)에 의해 어느 경우든 $0$으로 수렴한다. [[dirichlet-test|디리클레 판정법]]의 (1)에 의해 $j$번째 항이 $\alpha_j\gamma_j$인 급수와 $\beta_j\gamma_j$인 급수는 수렴한다. [[complex-field|복소수체]]의 (2)의 (ii)에 의해 $\alpha_j\gamma_j = \operatorname{Re}(a_{j+M-1}b_{j+M-1})$이고 $\beta_j\gamma_j = \operatorname{Im}(a_{j+M-1}b_{j+M-1})$이므로, [[complex-series|복소 급수]]의 (2)에 의해 $n \ge M$에서 정해진 항 $a_n b_n$의 급수는 수렴한다. 그 합을 $S$라 하자.

$|S| \le B\,b_M$임을 귀류로 보인다. $B\,b_M < |S|$라 하고 $\varepsilon = |S| - B\,b_M$이라 하자. 복소 급수의 (1)에 의해 $S$는 $k$번째 항이 $P_k = \sum_{n=M}^{k+M-1} a_n b_n$인 복소수열의 극한이므로, [[convergence-of-complex-sequences|복소수열의 수렴]]의 (1)에 의해 $|P_k - S| < \varepsilon$인 자연수 $k$가 있다. (2)를 $K = k + M - 1$에 써서 $|P_k| \le B\,b_M$이고, 복소수의 삼각부등식의 (2)에 의해
$$
\begin{aligned}
|S| &\le |S - P_k| + |P_k| \\
&< \varepsilon + B\,b_M = |S|
\end{aligned}
$$
이 되어 모순이다. 따라서 $|S| \le B\,b_M$이다.

**4의 증명.** 가정을 $K = m$에 쓰면 $|a_m| \le C$이므로 $0 \le C$이다. $m \le M \le K$라 하자. $M = m$이면 $\bigl|\sum_{n=M}^{K} a_n\bigr| \le C \le 2C$이다. $M > m$이면 $m \le M - 1 \le K$이므로 복소수의 유한 합의 (3)의 쪼개기와 (4)에 의해
$$
\sum_{n=M}^{K} a_n = \sum_{n=m}^{K} a_n - \sum_{n=m}^{M-1} a_n
$$
이고, 복소수의 삼각부등식의 (2)에 의해 이것의 절댓값은 $C + C = 2C$ 이하이다. $\blacksquare$
:::

## 예시와 반례

:::example[주기가 4인 부호와 1/n]
$m = 1$이고 $a_n$이 $n$을 $4$로 나눈 나머지가 $1, 2, 3, 0$일 때 각각 $1, i, -1, -i$이며 $b_n = 1/n$이라 하자. 네 항의 합 $1 + i - 1 - i$는 $0$이므로 처음부터의 부분합은 $1$, $1 + i$, $i$, $0$을 되풀이하고, 그 절댓값은 $\sqrt{2}$ 이하입니다. (4)에 의해 $B = 2\sqrt{2}$로 (다)가 성립하고, $(1/n)$은 단조감소하며 $0$으로 수렴하므로 (3)에 의해 $\sum_{n=1}^{\infty} a_n/n$이 수렴하고, 모든 $M$에서 $\bigl|\sum_{n=M}^{\infty} a_n/n\bigr| \le 2\sqrt{2}/M$입니다.

실제 값은 $1 - \tfrac13 + \tfrac15 - \cdots$와 $\tfrac12 - \tfrac14 + \tfrac16 - \cdots$를 실수부와 허수부로 하는 수이고, 수치로는 약 $0.7854 + 0.3466i$입니다. $M = 2$에서 꼬리는 이 값에서 $1$을 뺀 것이라 절댓값이 약 $0.4076$이고, 어림 $2\sqrt{2}/2 \approx 1.414$보다 작습니다.
:::

:::counterexample[무게가 줄지 않으면 구간합이 유계여도 급수가 발산할 수 있다]
$m = 1$, $a_n = (-1)^n$, $b_n = 1$이라 하면 구간합은 $0$, $1$, $-1$ 가운데 하나라 (다)가 $B = 1$로 성립하고 (가)도 성립하지만 (나)가 성립하지 않습니다. 이때 $a_n b_n = (-1)^n$은 $0$으로 수렴하지 않으므로 급수는 발산합니다([[complex-series|복소 급수]]의 (7)). (나)를 뺄 수 없습니다.
:::

:::counterexample[무게가 단조감소가 아니면 0으로 수렴해도 급수가 발산할 수 있다]
$m = 1$이고, 자연수 $k$에서 $a_{2k-1} = 1$, $a_{2k} = -1$, $b_{2k-1} = 1/k$, $b_{2k} = 1/(2k)$라 하면 구간합은 $0$, $1$, $-1$ 가운데 하나이고 $b_n \to 0$이지만 $(b_n)$은 단조감소가 아닙니다. 두 항씩 묶은 합 $a_{2k-1}b_{2k-1} + a_{2k}b_{2k} = 1/k - 1/(2k) = 1/(2k)$이므로 $2K$번째 부분합은 $\tfrac12\sum_{k=1}^{K} 1/k$이고, [[harmonic-series-diverges|조화급수의 발산]]의 (3)에 의해 이 값들은 위로 유계가 아닙니다. 부분합 수열이 유계가 아니므로 수렴하지 않고([[convergence-of-complex-sequences|복소수열의 수렴]]의 (4)), 급수는 발산합니다. (가)를 뺄 수 없습니다.
:::

## 확인 질문

:::check[(2)에서 $M = K$이면 어림은 무엇을 말하는가?]
$|a_M b_M| \le B\,b_M$입니다. $0 \le b_M$이므로 왼쪽은 $|a_M|\,b_M$이고, (다)를 $M = K$에 쓴 $|a_M| \le B$에 $b_M$을 곱한 것과 같습니다.
:::

:::check[모든 $n$에서 $b_n = 0$이면 (1)–(3)은 무엇이 되는가?]
(가), (나)가 성립하고, 모든 구간합과 급수의 합이 $0$이므로 (2), (3)의 어림은 $0 \le 0$입니다. $B$는 (다)를 만족하는 아무 실수이고 (1)에 의해 $0$ 이상입니다.
:::
