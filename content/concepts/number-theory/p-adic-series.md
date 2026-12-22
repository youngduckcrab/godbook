---
title: p진 급수
title_en: Series of p-adic Numbers
aliases: [p진수의 급수, p진 급수의 수렴 판정, p진 급수의 재배열, p진 급수의 곱, p-adic series, convergence of p-adic series]
kind: theorem
field: number-theory
msc: ["11S80", "40A05"]
level: undergrad
summary: "p진수를 항으로 하는 급수는 항이 0 으로 가기만 하면 수렴한다. 합의 p진 절댓값은 항의 p진 절댓값의 상계를 넘지 않는다. 항의 순서를 바꾸거나 이중합의 순서를 바꾸어도 합이 같고, 두 급수의 곱은 항을 전개하여 모은 급수의 합이다."
requires: [maximum-of-finite-set, prime-number, p-adic-numbers, finite-sums-in-a-ring, continuity-of-field-operations, series-indexed-from-zero, p-adic-expansion, injective-surjective-bijective, ultrametric-space, completeness-of-p-adic-numbers, cauchy-sequences-in-ultrametric-space, non-archimedean-absolute-value, sequence-in-a-space, finite-products-in-a-commutative-ring, harmonic-series-diverges]
proof: full
sources:
  - ref: caruso-p-adic-computations
    loc: "1.1.4절 Completeness, Corollary 1.3 과 증명 (p.7)"
    checked: original
    note: "출처는 (2)를 진술하고 증명한다. 부분합의 차를 강한 삼각부등식으로 재어 부분합이 코시 수열임을 보이는 증명이고, 이 항목은 같은 셈을 초거리 공간의 코시 수열 항목의 (1)에 맡긴다."
  - ref: semmes-p-adic-numbers
    loc: "p.5, 식 (31), 식 (34)–(37)과 그 앞뒤"
    checked: original
    note: "출처는 급수의 수렴을 부분합의 수렴으로 정하고, 부분합이 코시 수열인 것과 항이 0 으로 수렴하는 것이 같다고 적는다. 식 (34)가 이 항목의 (4)의 (i)이고, 식 (35)–(37)이 (5)의 등비급수이다. 식 (31)은 이웃한 두 항의 차가 0 으로 가는 것과 코시 수열인 것이 같다는 것이고, (2)의 증명과 같은 발상이다."
  - ref: chen-napkin
    loc: "Bonus: A hint of p-adic numbers 장, Analytic perspective 절과 그 소절 More fun with geometric series, tex/calculus/p-adic.tex:382–440"
    checked: original
    note: "382–393행이 급수의 수렴을 정하고, 394–399행이 자릿수로 만든 급수가 그 p진 정수로 수렴한다고 적는다. 이 항목의 (1)과 겹친다. 404–410행이 (2)이고 증명은 413–425행에 있으며 411행에서 실수의 조화급수와 견준다. 반례 '실수의 조화급수'와 겹친다. 430–440행의 등비급수는 (5)와 겹친다. 출처의 등비급수는 x 가 p진 정수이고 |x|_p < 1 일 때의 식이다."
  - ref: de-gosson-p-adic-differential-equations
    loc: "3절, 식 (3.2), p.6; 5절, 식 (5.2), p.10 과 식 (5.6) 뒤의 문장, p.11"
    checked: original
    note: "식 (3.2)에 x = 1 을 넣으면 n·n! 의 급수의 합이 −1 이라는 식이 된다. 예시 '모든 소수 p 에서 합이 −1 인 급수'와 겹친다. 식 (5.2)에 x = 1 을 넣어도 같은 식이고, p.11 은 정수를 넣어 얻는 합이 모든 ℚ_p 에서 성립한다고 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이다. $p$진수체 $\mathbb{Q}_p$와 $|\cdot|_p$, 유리수를 $\mathbb{Q}_p$의 원소로 읽는 약속은 [[p-adic-numbers|p진수체]]의 것이다. 유한 합의 기호 $\sum_{n=m}^{l}$은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이고, $\mathbb{Q}_p$의 수열의 수렴과 극한은 [[continuity-of-field-operations|절댓값과 극한]]의 것이다.

**급수.** $m$이 $0$ 이상인 정수이고, $n \ge m$인 정수 $n$마다 $x_n \in \mathbb{Q}_p$가 $n$에 대한 식이나 이미 정해진 대상으로 하나씩 정해져 있다고 하자. 자연수 $N$에 대하여 처음 $N$개의 항의 합
$$
S_N = \sum_{n=m}^{m+N-1} x_n
$$
을 $N$번째 **부분합**이라 한다. $N$번째 항이 $S_N$인 수열이 $\mathbb{Q}_p$에서 수렴할 때 **급수 $\sum_{n=m}^{\infty} x_n$이 $\mathbb{Q}_p$에서 수렴한다**고 하고, 그 극한을 급수의 **합**이라 하여 같은 기호 $\sum_{n=m}^{\infty} x_n$으로 쓴다. 수렴하지 않으면 급수가 $\mathbb{Q}_p$에서 **발산한다**고 한다. 이런 급수를 **$p$진 급수**($p$-adic series)라 한다. 기호는 실수의 급수([[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]])와 같지만 극한을 재는 절댓값이 다르다. 그래서 항이 모두 유리수이면 $\mathbb{R}$의 급수인지 $\mathbb{Q}_p$의 급수인지 밝혀 쓴다.

**$0$으로 가는 항.** "$x_n$이 $0$으로 간다"는 것은 정확히, 모든 양의 실수 $\varepsilon$에 대하여 $m$ 이상인 정수 $M$이 있어 $n \ge M$인 모든 정수 $n$에서 $|x_n|_p < \varepsilon$이라는 뜻이다. 이것은 $j$번째 항이 $x_{m+j-1}$인 $\mathbb{Q}_p$의 수열이 $0$으로 수렴한다는 것과 같은 말이다.

다음이 성립한다. (3), (4)에서 $x_n$과 $y_n$은 $n \ge m$인 정수 $n$마다, (6), (8)에서는 $n \ge 0$인 정수 $n$마다 위와 같이 정해진 $\mathbb{Q}_p$의 원소이다.

1. ($p$진 전개) $x \in \mathbb{Q}_p$이고 $(d_k)_{k \ge 0}$이 [[p-adic-expansion|p진 전개]]의 $p$진 자릿수열이면, 그 항목의 식 $x = d_0 + d_1 p + d_2 p^2 + \cdots$는 급수 $\sum_{k=0}^{\infty} d_k p^k$가 $\mathbb{Q}_p$에서 수렴하고 그 합이 $x$라는 것과 같은 말이다.
2. (수렴의 판정) 급수 $\sum_{n=m}^{\infty} x_n$이 $\mathbb{Q}_p$에서 수렴하는 것은 정확히 $x_n$이 $0$으로 갈 때이다.
3. (합의 크기) $\sum_{n=m}^{\infty} x_n$이 수렴한다고 하자.
   - (i) $c$가 $0$ 이상인 실수이고 모든 $n \ge m$에서 $|x_n|_p \le c$이면 $\bigl|\sum_{n=m}^{\infty} x_n\bigr|_p \le c$이다. $c > 0$이고 모든 $n \ge m$에서 $|x_n|_p < c$이면 $\bigl|\sum_{n=m}^{\infty} x_n\bigr|_p < c$이다.
   - (ii) $l \ge m$인 정수 $l$이 있어 $l$과 다른 모든 $n \ge m$에서 $|x_n|_p < |x_l|_p$이면 $\bigl|\sum_{n=m}^{\infty} x_n\bigr|_p = |x_l|_p$이다.
4. (항별 계산)
   - (i) $\sum_{n=m}^{\infty} x_n$과 $\sum_{n=m}^{\infty} y_n$이 수렴하고 $c \in \mathbb{Q}_p$이면 $\sum_{n=m}^{\infty} (x_n + y_n)$과 $\sum_{n=m}^{\infty} c\,x_n$도 수렴하고, 합은 차례로 $\sum_{n=m}^{\infty} x_n + \sum_{n=m}^{\infty} y_n$과 $c \sum_{n=m}^{\infty} x_n$이다.
   - (ii) $l \ge m$인 정수 $l$에 대하여, $\sum_{n=m}^{\infty} x_n$이 수렴하는 것은 정확히 $\sum_{n=l}^{\infty} x_n$이 수렴할 때이고, 이때
     $$
     \sum_{n=m}^{\infty} x_n = \sum_{n=m}^{l-1} x_n + \sum_{n=l}^{\infty} x_n
     $$
     이다.
   - (iii) $l \ge m$인 정수 $l$이 있어 $n \ge l$인 모든 정수 $n$에서 $x_n = 0$이면 $\sum_{n=m}^{\infty} x_n$은 수렴하고 합은 유한 합 $\sum_{n=m}^{l-1} x_n$이다.
5. (등비급수) $x \in \mathbb{Q}_p$라 하자. $\sum_{n=0}^{\infty} x^n$이 수렴하는 것은 정확히 $|x|_p < 1$일 때이고, 이때
   $$
   \sum_{n=0}^{\infty} x^n = \frac{1}{1 - x}
   $$
   이다.
6. (재배열) $\sum_{n=0}^{\infty} x_n$이 수렴하고 $\sigma$가 $0$ 이상인 정수 전체의 집합에서 자신으로의 [[injective-surjective-bijective|전단사]]이면, $\sum_{n=0}^{\infty} x_{\sigma(n)}$도 수렴하고 두 합은 같다.
7. (이중합의 순서) $0$ 이상인 정수의 쌍 $(i, j)$마다 $a_{i,j} \in \mathbb{Q}_p$가 정해져 있고, 모든 양의 실수 $\varepsilon$에 대하여 $0$ 이상인 정수 $M$이 있어 $i \ge M$이거나 $j \ge M$인 모든 $(i, j)$에서 $|a_{i,j}|_p < \varepsilon$이라 하자. 그러면 모든 $i$에서 $\sum_{j=0}^{\infty} a_{i,j}$가, 모든 $j$에서 $\sum_{i=0}^{\infty} a_{i,j}$가 수렴한다. 또 다음 세 급수가 모두 수렴하고 합이 같다.
   $$
   \begin{gathered}
   \sum_{i=0}^{\infty} \Bigl( \sum_{j=0}^{\infty} a_{i,j} \Bigr), \quad
   \sum_{j=0}^{\infty} \Bigl( \sum_{i=0}^{\infty} a_{i,j} \Bigr), \\
   \sum_{n=0}^{\infty} \Bigl( \sum_{i=0}^{n} a_{i,n-i} \Bigr)
   \end{gathered}
   $$
8. (곱) $\sum_{n=0}^{\infty} x_n$과 $\sum_{n=0}^{\infty} y_n$이 수렴하면
   $$
   \begin{aligned}
   &\Bigl( \sum_{n=0}^{\infty} x_n \Bigr) \Bigl( \sum_{n=0}^{\infty} y_n \Bigr) \\
   &\quad = \sum_{n=0}^{\infty} \Bigl( \sum_{i=0}^{n} x_i\,y_{n-i} \Bigr)
   \end{aligned}
   $$
   이고 오른쪽의 급수는 수렴한다.
:::

:::english
Let $p$ be a prime. The field $\mathbb{Q}_p$, the absolute value $|\cdot|_p$, and the convention for reading rational numbers as elements of $\mathbb{Q}_p$ are those of the field of $p$-adic numbers. The symbol $\sum_{n=m}^{l}$ is that of finite sums in a ring, and convergence and limits of sequences in $\mathbb{Q}_p$ are those for a field with an absolute value.

**Series.** Let $m \ge 0$ be an integer and suppose that for each integer $n \ge m$ an element $x_n \in \mathbb{Q}_p$ is determined, by a formula in $n$ or as an object already determined. For a natural number $N$, the sum of the first $N$ terms
$$
S_N = \sum_{n=m}^{m+N-1} x_n
$$
is the $N$th **partial sum**. If the sequence with $N$th term $S_N$ converges in $\mathbb{Q}_p$, we say that **the series $\sum_{n=m}^{\infty} x_n$ converges in $\mathbb{Q}_p$**; its limit is the **sum** of the series and is denoted by the same symbol $\sum_{n=m}^{\infty} x_n$. Otherwise the series **diverges** in $\mathbb{Q}_p$. Such a series is called a **$p$-adic series**. The symbol is the same as for real series, but the limit is measured by a different absolute value. So when all terms are rational we state whether the series is one in $\mathbb{R}$ or in $\mathbb{Q}_p$.

**Terms tending to $0$.** "$x_n$ tends to $0$" means precisely that for every real $\varepsilon > 0$ there is an integer $M \ge m$ such that $|x_n|_p < \varepsilon$ for all integers $n \ge M$. This is the same as saying that the sequence in $\mathbb{Q}_p$ with $j$th term $x_{m+j-1}$ converges to $0$.

The following hold. In (3) and (4), $x_n$ and $y_n$ are elements of $\mathbb{Q}_p$ determined as above for each integer $n \ge m$; in (6) and (8), for each integer $n \ge 0$.

1. ($p$-adic expansion) If $x \in \mathbb{Q}_p$ and $(d_k)_{k \ge 0}$ is a $p$-adic digit sequence, then the expression $x = d_0 + d_1 p + d_2 p^2 + \cdots$ of the item on $p$-adic expansions says the same as: the series $\sum_{k=0}^{\infty} d_k p^k$ converges in $\mathbb{Q}_p$ and its sum is $x$.
2. (Criterion for convergence) The series $\sum_{n=m}^{\infty} x_n$ converges in $\mathbb{Q}_p$ if and only if $x_n$ tends to $0$.
3. (Size of the sum) Suppose that $\sum_{n=m}^{\infty} x_n$ converges.
   - (i) If $c \ge 0$ is a real number and $|x_n|_p \le c$ for all $n \ge m$, then $\bigl|\sum_{n=m}^{\infty} x_n\bigr|_p \le c$. If $c > 0$ and $|x_n|_p < c$ for all $n \ge m$, then $\bigl|\sum_{n=m}^{\infty} x_n\bigr|_p < c$.
   - (ii) If there is an integer $l \ge m$ such that $|x_n|_p < |x_l|_p$ for all $n \ge m$ other than $l$, then $\bigl|\sum_{n=m}^{\infty} x_n\bigr|_p = |x_l|_p$.
4. (Termwise computation)
   - (i) If $\sum_{n=m}^{\infty} x_n$ and $\sum_{n=m}^{\infty} y_n$ converge and $c \in \mathbb{Q}_p$, then $\sum_{n=m}^{\infty} (x_n + y_n)$ and $\sum_{n=m}^{\infty} c\,x_n$ converge, with sums $\sum_{n=m}^{\infty} x_n + \sum_{n=m}^{\infty} y_n$ and $c \sum_{n=m}^{\infty} x_n$ respectively.
   - (ii) For an integer $l \ge m$, $\sum_{n=m}^{\infty} x_n$ converges if and only if $\sum_{n=l}^{\infty} x_n$ converges, and then
     $$
     \sum_{n=m}^{\infty} x_n = \sum_{n=m}^{l-1} x_n + \sum_{n=l}^{\infty} x_n .
     $$
   - (iii) If there is an integer $l \ge m$ such that $x_n = 0$ for all integers $n \ge l$, then $\sum_{n=m}^{\infty} x_n$ converges and its sum is the finite sum $\sum_{n=m}^{l-1} x_n$.
5. (Geometric series) Let $x \in \mathbb{Q}_p$. The series $\sum_{n=0}^{\infty} x^n$ converges if and only if $|x|_p < 1$, and then
   $$
   \sum_{n=0}^{\infty} x^n = \frac{1}{1 - x}.
   $$
6. (Rearrangement) If $\sum_{n=0}^{\infty} x_n$ converges and $\sigma$ is a bijection from the set of all integers $\ge 0$ to itself, then $\sum_{n=0}^{\infty} x_{\sigma(n)}$ converges and the two sums are equal.
7. (Order of a double sum) Suppose that $a_{i,j} \in \mathbb{Q}_p$ is determined for each pair $(i, j)$ of integers $\ge 0$, and that for every real $\varepsilon > 0$ there is an integer $M \ge 0$ such that $|a_{i,j}|_p < \varepsilon$ for all $(i, j)$ with $i \ge M$ or $j \ge M$. Then $\sum_{j=0}^{\infty} a_{i,j}$ converges for every $i$, and $\sum_{i=0}^{\infty} a_{i,j}$ converges for every $j$. Moreover the following three series all converge and have the same sum.
   $$
   \begin{gathered}
   \sum_{i=0}^{\infty} \Bigl( \sum_{j=0}^{\infty} a_{i,j} \Bigr), \quad
   \sum_{j=0}^{\infty} \Bigl( \sum_{i=0}^{\infty} a_{i,j} \Bigr), \\
   \sum_{n=0}^{\infty} \Bigl( \sum_{i=0}^{n} a_{i,n-i} \Bigr)
   \end{gathered}
   $$
8. (Product) If $\sum_{n=0}^{\infty} x_n$ and $\sum_{n=0}^{\infty} y_n$ converge, then
   $$
   \begin{aligned}
   &\Bigl( \sum_{n=0}^{\infty} x_n \Bigr) \Bigl( \sum_{n=0}^{\infty} y_n \Bigr) \\
   &\quad = \sum_{n=0}^{\infty} \Bigl( \sum_{i=0}^{n} x_i\,y_{n-i} \Bigr),
   \end{aligned}
   $$
   and the series on the right converges.
:::

## 직관

실수의 급수에서는 항이 $0$으로 간다는 것만으로는 부족합니다. 작은 항도 많이 모으면 커질 수 있기 때문입니다. $p$진 절댓값에서는 그런 일이 일어나지 않습니다. 크기가 $\varepsilon$보다 작은 수를 몇 개 더하든 합의 크기는 $\varepsilon$보다 작습니다. 그래서 항이 $0$으로 가면 부분합은 저절로 자리를 잡습니다. (2)가 그 말이고, 여기에 $\mathbb{Q}_p$가 완비라는 사실이 쓰입니다.

(3)도 같은 까닭에서 나옵니다. 급수의 합은 가장 큰 항의 크기를 넘지 못하고, 가장 큰 항이 하나뿐이면 그 항의 크기가 곧 합의 크기입니다. 실수에서는 무한 합의 크기를 알려면 꼬리를 모두 더해 보아야 하지만, 여기서는 항을 하나씩만 재면 됩니다.

(6)–(8)은 실수의 급수에서라면 절대수렴을 가정해야 하는 정리들입니다. $p$진 급수에는 그 가정이 필요 없습니다. 증명은 모두 한 가지 방법입니다. 크기가 $\varepsilon$ 이상일 수 있는 항은 유한 개이므로 그것만 떼어 내면, 남은 항을 어떤 순서로 더하든 결과는 $\varepsilon$ 이하입니다. 그래서 두 순서로 더한 값의 차가 $\varepsilon$ 이하이고, $\varepsilon$은 마음대로 작게 잡을 수 있습니다.

## 증명

:::idea
이웃한 두 부분합의 차는 항 하나이므로, 초거리 공간에서 코시 수열을 판정하는 방법이 그대로 (2)가 된다. 나머지 가운데 (6)과 (7)은 항을 유한 개의 큰 항과 크기가 $\varepsilon$ 이하인 나머지로 나누고, 큰 항 하나하나에는 $0$과 $1$만으로 된 급수를 쓴다.
:::

:::hint
$S_{N+1} - S_N$은 무엇인가?
:::

:::hint
$0$이 아닌 극한으로 수렴하는 수열에서는 어느 번호부터 $|S_N|_p$가 극한의 절댓값과 같다.
:::

:::hint
$i$에서만 $1$이고 나머지에서 $0$인 항의 급수는 어떤 순서로 더해도 합이 $1$이다.
:::

:::proof
$|\cdot|_p$는 비아르키메데스 절댓값이므로([[p-adic-numbers|p진수체]]의 (2)의 (i)) 그것이 정하는 거리로 $\mathbb{Q}_p$는 초거리 공간이다([[ultrametric-space|초거리 공간]]의 (3)).

**(1).** [[p-adic-expansion|p진 전개]]의 부분합 $A_N = \sum_{k=0}^{N-1} d_k p^k$는 $m = 0$이고 $k$번째 항이 $d_k p^k$인 급수의 부분합 $S_N$이다. 그 항목에서 $x = d_0 + d_1 p + d_2 p^2 + \cdots$는 $N$번째 항이 $A_N$인 수열의 극한이 $x$라는 말을 줄여 쓴 것이므로 두 말은 같다.

**(2).** [[finite-sums-in-a-ring|환의 유한 합]]의 (2)에 의해 $S_{N+1} - S_N = x_{m+N}$이다. 따라서 $S_N$과 $S_{N+1}$ 사이의 거리는 $|x_{m+N}|_p$이다. $\mathbb{Q}_p$는 완비이므로([[completeness-of-p-adic-numbers|p진수체는 유리수체의 완비화이다]]의 (1)) [[cauchy-sequences-in-ultrametric-space|초거리 공간의 코시 수열]]의 (1)에 의해 $N$번째 항이 $S_N$인 수열이 수렴하는 것은 정확히 $N$번째 항이 $|x_{m+N}|_p$인 실수열이 $0$으로 수렴할 때이다. 이것은 $x_n$이 $0$으로 간다는 뜻이다.

**(3).** $S = \sum_{n=m}^{\infty} x_n$이라 하자.

(i) $S = 0$이면 $|S|_p = 0$이므로 두 부등식이 모두 성립한다. $S \ne 0$이면 [[cauchy-sequences-in-ultrametric-space|초거리 공간의 코시 수열]]의 (3)의 (i)에 의해 $|S_N|_p = |S|_p$인 자연수 $N$이 있다. $S_N$은 항이 하나 이상인 유한 합이므로, [[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (3)의 (i)에 의해 모든 $|x_n|_p$가 $c$ 이하이면 $|S_N|_p \le c$이고, 모두 $c$보다 작으면 $|S_N|_p < c$이다.

(ii) $m + N - 1 \ge l$인 모든 자연수 $N$에서 [[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (3)의 (ii)에 의해 $|S_N|_p = |x_l|_p$이다. $N$번째 항이 $|S_N|_p$인 실수열은 $|S|_p$로 수렴하고([[continuity-of-field-operations|절댓값과 극한]]의 (1)) 어느 번호부터 모든 항이 $|x_l|_p$이므로 $|S|_p = |x_l|_p$이다.

**(4).** (i) [[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (i)과 (9)에 의해 새 급수의 부분합은 원래 부분합의 합과 $c$배이다. [[continuity-of-field-operations|절댓값과 극한]]의 (2)를 쓰면 된다. $c$배에는 모든 항이 $c$인 수열과의 곱으로 쓴다.

(ii) $l = m$이면 첫째 합이 빈 합 $0$이므로 분명하다. $l > m$이라 하고 $h = l - m$, $H = \sum_{n=m}^{l-1} x_n$이라 하자. $\sum_{n=l}^{\infty} x_n$의 $N$번째 부분합을 $T_N$이라 하면 [[finite-sums-in-a-ring|환의 유한 합]]의 (4)에 의해 모든 자연수 $N$에서 $S_{N+h} = H + T_N$이다. [[sequence-in-a-space|위상공간의 수열과 수렴]]의 (6)에 의해 $(S_N)$이 수렴하는 것은 정확히 $N$번째 항이 $S_{N+h}$인 수열이 수렴할 때이고, 극한은 같다. $T_N = S_{N+h} - H$이므로 [[continuity-of-field-operations|절댓값과 극한]]의 (2)에 의해 이것은 정확히 $(T_N)$이 수렴할 때이고, 극한 사이의 관계는 진술의 식과 같다.

(iii) 모든 항이 $0$인 급수는 부분합이 모두 $0$이므로 합이 $0$이다. (ii)를 쓰면 된다.

**(5).** $\sum_{n=0}^{\infty} x^n$이 수렴하는 것은 (2)에 의해 정확히 $x^n$이 $0$으로 갈 때이고, [[continuity-of-field-operations|절댓값과 극한]]의 (5)에 의해 정확히 $|x|_p < 1$일 때이다. 이때 $|1|_p = 1$이므로 $x \ne 1$이다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (11)의 (i)에 의해 $(1 - x)S_N = 1 - x^N$이므로 $S_N = (1 - x^N)/(1 - x)$이다. $x^N$이 $0$으로 가므로 $S_N$은 $1/(1 - x)$로 수렴한다([[continuity-of-field-operations|절댓값과 극한]]의 (2)).

**(6).** $\varepsilon$을 양의 실수라 하자. (2)에 의해 $n \ge M$인 모든 정수 $n$에서 $|x_n|_p < \varepsilon$인 자연수 $M$이 있다. $0 \le i < M$인 정수 $i$마다 $\sigma(j) = i$인 $j$는 하나이므로, 이 유한 개의 $j$보다 모두 큰 정수 $K$가 있다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)). $j \ge K$이면 $\sigma(j) \ge M$이므로 $|x_{\sigma(j)}|_p < \varepsilon$이다. $\varepsilon$이 임의의 양수이므로 $x_{\sigma(j)}$는 $0$으로 가고 $\sum_{j=0}^{\infty} x_{\sigma(j)}$는 수렴한다.

같은 $\varepsilon$과 $M$에 대하여, $0 \le i < M$인 정수 $i$마다 $\delta^{(i)}_n$을 $n = i$이면 $1$, 아니면 $0$으로 정하고, $z_n$을 $n \ge M$이면 $x_n$, 아니면 $0$으로 정한다. 그러면 모든 $n \ge 0$에서
$$
x_n = \sum_{i=0}^{M-1} x_i\,\delta^{(i)}_n + z_n
$$
이고 $|z_n|_p < \varepsilon$이다. $|z_n|_p \le |x_n|_p$이고 $|z_{\sigma(n)}|_p \le |x_{\sigma(n)}|_p$이므로 $\sum_{n=0}^{\infty} z_n$과 $\sum_{n=0}^{\infty} z_{\sigma(n)}$은 (2)에 의해 수렴한다. $\sigma$는 전단사이므로 $\delta^{(i)}_n$과 $\delta^{(i)}_{\sigma(n)}$은 각각 꼭 한 번호에서만 $1$이고 나머지에서 $0$이다. (4)의 (iii)과 [[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (v)에 의해 두 급수 $\sum_{n=0}^{\infty} \delta^{(i)}_n$과 $\sum_{n=0}^{\infty} \delta^{(i)}_{\sigma(n)}$의 합은 모두 $1$이다. (4)의 (i)을 유한 번 쓰면
$$
\begin{aligned}
\sum_{n=0}^{\infty} x_n &= \sum_{i=0}^{M-1} x_i + \sum_{n=0}^{\infty} z_n, \\
\sum_{n=0}^{\infty} x_{\sigma(n)} &= \sum_{i=0}^{M-1} x_i + \sum_{n=0}^{\infty} z_{\sigma(n)}
\end{aligned}
$$
이다. (3)의 (i)에 의해 $z$로 만든 두 합의 절댓값은 $\varepsilon$ 이하이므로, 두 식의 차의 절댓값도 $\varepsilon$ 이하이다([[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (2)의 (iii)). $\varepsilon$이 임의의 양수이므로 차는 $0$이다.

**(7).** 먼저 수렴을 보인다. $\varepsilon > 0$이라 하고 $M$을 진술의 가정이 주는 정수라 하자. $i$를 고정하면 $j \ge M$에서 $|a_{i,j}|_p < \varepsilon$이므로 (2)에 의해 $\sum_{j=0}^{\infty} a_{i,j}$가 수렴한다. 그 합을 $R_i$라 하자. $i \ge M$이면 모든 $j$에서 $|a_{i,j}|_p < \varepsilon$이므로 (3)의 (i)에 의해 $|R_i|_p < \varepsilon$이다. 따라서 $R_i$는 $0$으로 가고 $\sum_{i=0}^{\infty} R_i$가 수렴한다. $i$와 $j$를 바꾸어 같은 논법을 쓰면 $\sum_{i=0}^{\infty} a_{i,j}$와 그 합들의 급수도 수렴한다. $n \ge 2M$이고 $0 \le i \le n$이면 $i \ge M$이거나 $n - i \ge M$이다. $n$ 이하의 두 수가 모두 $M$보다 작으면 그 합이 $2M$보다 작기 때문이다. 그래서 $n \ge 2M$이면 $\bigl|\sum_{i=0}^{n} a_{i,n-i}\bigr|_p < \varepsilon$이고([[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (3)의 (i)), 셋째 급수도 수렴한다.

진술에 적힌 세 급수의 합을 차례로 $s_1(a)$, $s_2(a)$, $s_3(a)$라 하자. 가정을 만족하는 $a$, $b$와 $c \in \mathbb{Q}_p$에 대하여 $(i, j)$에서의 값이 $a_{i,j} + b_{i,j}$, $c\,a_{i,j}$인 것도 가정을 만족한다. 앞의 것은 두 $M$ 가운데 큰 것을 쓰고 $|a_{i,j} + b_{i,j}|_p \le \max\{|a_{i,j}|_p, |b_{i,j}|_p\}$를 쓰면 되고, 뒤의 것은 $c = 0$이면 분명하고 $c \ne 0$이면 $\varepsilon/|c|_p$에 대한 $M$을 쓰면 된다. (4)의 (i)과 [[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (i), (9)에 의해 $r = 1, 2, 3$에서 $s_r(a + b) = s_r(a) + s_r(b)$, $s_r(ca) = c\,s_r(a)$이다.

$\varepsilon > 0$에 대하여 가정이 주는 $M$을 잡는다. $M$은 더 크게 잡아도 되므로 자연수라 해도 된다. $0 \le k, l < M$인 정수 $k$, $l$마다 $\delta^{(k,l)}$을 $(k, l)$에서 $1$이고 다른 쌍에서 $0$인 것으로 정한다. 이것은 가정을 만족하고, $s_1$, $s_2$, $s_3$의 값이 모두 $1$이다. 실제로 $s_1$에서는 $i = k$일 때만, $s_2$에서는 $j = l$일 때만, $s_3$에서는 $n = k + l$일 때만 안쪽 합이 $1$이고 나머지에서는 $0$이다. $b_{i,j}$를 $i \ge M$이거나 $j \ge M$이면 $a_{i,j}$, 아니면 $0$으로 정하면
$$
a = \sum_{k=0}^{M-1} \sum_{l=0}^{M-1} a_{k,l}\,\delta^{(k,l)} + b
$$
이고, $|b_{i,j}|_p \le |a_{i,j}|_p$이므로 $b$도 가정을 만족하며, 모든 $(i, j)$에서 $|b_{i,j}|_p < \varepsilon$이다. (3)의 (i)과 [[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (3)의 (i)에 의해 $|s_r(b)|_p < \varepsilon$이다. 따라서 $r = 1, 2, 3$에서
$$
s_r(a) = \sum_{k=0}^{M-1} \sum_{l=0}^{M-1} a_{k,l} + s_r(b)
$$
이고, $s_1(a)$, $s_2(a)$, $s_3(a)$ 가운데 어느 둘의 차도 절댓값이 $\varepsilon$보다 작다. $\varepsilon$이 임의의 양수이므로 셋은 같다.

**(8).** $x_n$과 $y_n$이 $0$으로 가므로, 어떤 번호부터 $|x_n|_p < 1$이고 $|y_n|_p < 1$이다. 그 앞의 유한 개의 값과 $1$ 가운데 가장 큰 것을 $B$라 하면([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)) 모든 $n$에서 $|x_n|_p \le B$, $|y_n|_p \le B$이고 $B > 0$이다. $a_{i,j} = x_i y_j$로 두자. $\varepsilon > 0$에 대하여 $n \ge M$이면 $|x_n|_p < \varepsilon/B$이고 $|y_n|_p < \varepsilon/B$인 $M$을 잡으면, $i \ge M$이거나 $j \ge M$일 때 $|a_{i,j}|_p < (\varepsilon/B) \cdot B = \varepsilon$이다. 따라서 (7)을 쓸 수 있다. $Y = \sum_{j=0}^{\infty} y_j$라 하면 (4)의 (i)에 의해 $\sum_{j=0}^{\infty} x_i y_j = x_i Y$이고 $\sum_{i=0}^{\infty} x_i Y = \bigl(\sum_{i=0}^{\infty} x_i\bigr) Y$이다. (7)의 셋째 합이 진술의 오른쪽이다.
:::

## 예시와 반례

:::example[모든 소수 p 에서 합이 −1 인 급수]
$n \cdot n! = (n + 1)! - n!$이므로 망원 합으로
$$
\sum_{n=1}^{N} n \cdot n! = (N + 1)! - 1
$$
입니다. 처음 몇 개는 $1, 5, 23, 119$입니다. $k$가 자연수이고 $N \ge p^k$이면 $(N + 1)!$은 $p^k$의 배수이므로 $|(N + 1)!|_p \le p^{-k}$입니다. 그래서 $(N + 1)!$은 $\mathbb{Q}_p$에서 $0$으로 가고
$$
\sum_{n=1}^{\infty} n \cdot n! = -1
$$
입니다. 이 식은 $p$가 어떤 소수이든 $\mathbb{Q}_p$에서 성립합니다. $\mathbb{R}$에서 이 급수는 발산합니다.
:::

:::example[등비급수의 제곱]
$|x|_p < 1$이라 합시다. (5)의 급수를 자기 자신과 곱하면 (8)에 의해
$$
\frac{1}{(1 - x)^2} = \sum_{n=0}^{\infty} (n + 1)\,x^n
$$
입니다. $x^i x^{n-i} = x^n$이 $n + 1$번 더해지기 때문입니다. $p = 5$, $x = 5$이면 왼쪽은 $1/16$입니다. 처음 네 항의 합은 $1 + 10 + 75 + 500 = 586$이고 $16 \cdot 586 = 9376 = 1 + 15 \cdot 5^4$이므로, $586$과 $1/16$의 차의 $5$진 절댓값은 $5^{-5}$입니다.
:::

:::counterexample[실수의 조화급수]
$\mathbb{R}$에서는 (2)의 판정이 성립하지 않습니다. $1/n$은 실수로서 $0$으로 가지만 조화급수는 발산합니다([[harmonic-series-diverges|조화급수의 발산]]). 같은 급수를 $\mathbb{Q}_p$에서 보면 발산하는 까닭이 다릅니다. 모든 자연수 $n$에서 $|n|_p \le 1$이므로 $|1/n|_p \ge 1$이고, 항이 $0$으로 가지 않습니다.
:::

:::counterexample[행과 열이 모두 수렴하지만 두 순서의 합이 다른 표]
$a_{i,i} = 1$, $a_{i,i+1} = -1$이고 나머지는 모두 $0$이라 합시다. 어느 행의 합도 $1 - 1 = 0$이므로 행부터 더하면 $0$입니다. 열의 합은 $j = 0$에서 $1$이고 $j \ge 1$에서 $-1 + 1 = 0$이므로 열부터 더하면 $1$입니다. 행 하나하나, 열 하나하나에서는 항이 $0$으로 가지만, $i$가 아무리 커도 $|a_{i,i}|_p = 1$이므로 (7)의 가정은 성립하지 않습니다.
:::

## 확인 질문

:::check[등비급수 $\sum_{n=0}^{\infty} (2/3)^n$은 $\mathbb{R}$, $\mathbb{Q}_2$, $\mathbb{Q}_3$, $\mathbb{Q}_5$ 가운데 어디에서 수렴하고 합은 얼마입니까?]
$|2/3|_2 = 1/2$, $|2/3|_3 = 3$, $|2/3|_5 = 1$이므로 (5)에 의해 $\mathbb{Q}_2$에서는 수렴하고 $\mathbb{Q}_3$과 $\mathbb{Q}_5$에서는 발산합니다. $\mathbb{Q}_2$에서의 합은 $1/(1 - 2/3) = 3$입니다. $\mathbb{R}$에서도 $2/3 < 1$이므로 수렴하고 합은 $3$입니다. 두 급수는 서로 다른 절댓값으로 잰 극한이지만, 부분합의 식이 같고 $(2/3)^N$이 두 곳에서 모두 $0$으로 가므로 같은 유리수가 나옵니다.
:::

:::check[$\sum_{n=0}^{\infty} x_n$이 $\mathbb{Q}_p$에서 수렴하고 모든 항이 $p$진 정수이면 합도 $p$진 정수입니까?]
그렇습니다. 모든 $n$에서 $|x_n|_p \le 1$이므로 (3)의 (i)을 $c = 1$로 쓰면 합의 절댓값도 $1$ 이하입니다. 실수에서는 비슷한 말이 성립하지 않습니다. 절댓값이 $1$ 이하인 항 $1, 1/2, 1/4, \dots$의 합은 $2$입니다.
:::
