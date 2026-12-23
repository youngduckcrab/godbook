---
title: 절대수렴하는 무한곱
title_en: Absolutely Convergent Infinite Products
aliases: [무한곱, 절대수렴하는 곱, infinite product, absolutely convergent product]
kind: definition
field: complex-analysis
msc: ["40A20", "30A99"]
level: undergrad
summary: "인수에서 1 을 뺀 수들의 급수가 절대수렴하면 그 인수들의 무한곱이 절대수렴한다고 한다. 이때 부분곱은 수렴하고, 값이 0 인 것은 인수 가운데 0 이 있을 때뿐이며, 앞의 몇 인수를 떼거나 항별로 곱하거나 순서를 바꾸어도 된다."
requires: [complex-field, modulus-of-complex-number, complex-triangle-inequality, convergence-of-complex-sequences, limit-laws-for-complex-sequences, absolute-convergence-of-complex-series, sum-of-a-series, comparison-test, terms-of-convergent-series-tend-to-zero, rearrangement-of-absolutely-convergent-series, harmonic-series-diverges, finite-products-in-a-commutative-ring, product-over-a-finite-set-in-a-commutative-ring, integral-domain, finite-product-of-reals, finite-sum-of-reals, maximum-of-finite-set, injective-surjective-bijective, exponential-function, laws-of-exponential-function, sequences-and-continuity, limits-preserve-inequalities, monotone-convergence-theorem, complex-number]
sources:
  - ref: lebl-guide-complex-analysis
    loc: "8.1절, Definition 8.1.1, p.195; Proposition 8.1.2, p.196; Proposition 8.1.3, Proposition 8.1.4, p.197; Proposition 8.1.5, p.198; Exercise 8.1.3, p.199"
    checked: original
    note: "출처의 정의는 둘로 나뉜다. 부분곱의 극한이 있으면 무한곱이 수렴한다고 하고(극한이 0 이어도 된다), 1 + |a_n| 의 무한곱이 수렴하면 절대수렴한다고 한다. 이 항목은 뒤의 것만 정의로 삼고, 출처 Proposition 8.1.2 의 동치에 따라 |a_n| 의 급수로 정의했다. 두 정의가 같다는 것이 (7)이다. (2)의 수렴, (3), (6)은 출처 Proposition 8.1.3, 8.1.4, 8.1.5 에 있다. 출처는 셋을 로그 Log(1 + a_n) 의 급수로 증명하고, 이 항목은 로그 없이 (1)의 부등식으로 증명한다. 출처 p.196 은 인수가 0 이 아닌데 부분곱이 0 으로 가는 곱을 말하고, |1 + a_n| ≤ r < 1 인 경우가 Exercise 8.1.3 이다. 확인 질문 '모든 인수가 $1/2$인 무한곱은 절대수렴하는가?'가 그 경우이고, 반례 '인수가 모두 $0$이 아닌데 부분곱이 $0$으로 가는 열'도 같은 현상이다. 출처 pp.195–196 은 극한이 0 인 곱을 두고 'converges' 대신 'diverges to 0' 이라고 하는 저자들이 있다고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 복소수열과 그 수렴은 [[convergence-of-complex-sequences|복소수열의 수렴]], 복소수열의 급수가 절대수렴한다는 것은 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]], 실수 항의 급수와 그 합은 [[sum-of-a-series]]의 것이다. 복소수의 열 $c_1, \dots, c_N$의 곱 $c_1 \cdots c_N$과 빈 곱 $1$은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]을 $\mathbb{C}$에 쓴 것이다. 지수함수는 [[exponential-function]], 전단사는 [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이다.

$(c_n)$을 복소수열이라 하고 $u_n = c_n - 1$로 두자. $c_n$을 **인수**라 부른다. $0$ 이상인 정수 $N$마다
$$
P_N = c_1 \cdots c_N
$$
으로 두고 $N$째 **부분곱**(partial product)이라 한다. $P_0 = 1$이다.

**절대수렴하는 무한곱.** $(c_n)$의 **무한곱이 절대수렴한다**(the infinite product converges absolutely)는 것은 정확히 $(u_n)$의 급수가 절대수렴할 때, 곧 $n$번째 항이 $|c_n - 1|$인 실수열의 급수가 수렴할 때이다. 이때 아래 (2)에 의해 복소수열 $(P_N)$이 수렴한다. 그 극한을 $(c_n)$의 **무한곱의 값**, 줄여서 **무한곱**(infinite product)이라 하고
$$
\prod_{n=1}^{\infty} c_n = \lim_{N \to \infty} P_N
$$
으로 쓴다. 절대수렴하지 않으면 이 기호를 쓰지 않는다. 부분곱의 열이 수렴하는 것만으로는 무한곱이 수렴한다고 말하지 않는다.

$m$이 $0$ 이상인 정수이고 $m$ 이상인 정수 $n$마다 복소수 $c_n$이 정해져 있으면, $j$번째 항이 $c_{m+j-1}$인 복소수열의 무한곱이 절대수렴할 때 "$n \ge m$에서 정해진 $c_n$의 무한곱이 절대수렴한다"고 하고 그 값을 $\prod_{n=m}^{\infty} c_n$으로 쓴다. $m = 1$이면 위의 것과 같다.

다음이 성립한다.

1. (부분곱의 차) $0 \le K \le N$인 모든 정수 $K$, $N$에서
   $$
   \begin{aligned}
   &|P_N - P_K| \le |P_K| \\
   &\quad \cdot \Bigl( \exp\Bigl( \sum_{n=K+1}^{N} |u_n| \Bigr) - 1 \Bigr)
   \end{aligned}
   $$
   이다. 특히 $|P_N - 1| \le \exp\bigl(\sum_{n=1}^{N} |u_n|\bigr) - 1$이고 $|P_N| \le \exp\bigl(\sum_{n=1}^{N} |u_n|\bigr)$이다. 여기서는 절대수렴을 가정하지 않는다.
2. (수렴과 어림) $(M_n)$이 실수열이고 모든 자연수 $n$에서 $|u_n| \le M_n$이며 $(M_n)$의 급수가 수렴한다고 하자. 그러면 $(c_n)$의 무한곱은 절대수렴하고 $(P_N)$은 수렴한다. $M = \sum_{n=1}^{\infty} M_n$, $P = \prod_{n=1}^{\infty} c_n$으로 두면 $|P - 1| \le \exp(M) - 1$이고, $0$ 이상인 모든 정수 $K$에서
   $$
   \begin{aligned}
   &|P - P_K| \le \exp(M) \\
   &\quad \cdot \Bigl( \exp\Bigl( \sum_{n=K+1}^{\infty} M_n \Bigr) - 1 \Bigr)
   \end{aligned}
   $$
   이다. $M_n = |u_n|$으로 두면 이것은 절대수렴하는 모든 무한곱에 쓰인다.

(3)–(6)에서는 $(c_n)$의 무한곱이 절대수렴한다고 하고 $P = \prod_{n=1}^{\infty} c_n$으로 둔다.

3. (값이 $0$일 조건) $P = 0$인 것은 정확히 $c_n = 0$인 자연수 $n$이 있을 때이다.
4. (앞의 몇 인수 떼기) $K$를 $0$ 이상인 정수라 하자. $n \ge K + 1$에서 정해진 $c_n$의 무한곱은 절대수렴하고
   $$
   P = P_K \prod_{n=K+1}^{\infty} c_n
   $$
   이다. 거꾸로 임의의 복소수열 $(c_n)$에서 어떤 $K$에 대해 $n \ge K + 1$에서 정해진 $c_n$의 무한곱이 절대수렴하면 $(c_n)$의 무한곱도 절대수렴한다. 특히 $n > K$인 모든 $n$에서 $c_n = 1$이면 무한곱은 절대수렴하고 값은 $P_K$이다.
5. (항별 곱과 역수)
   - (i) $(d_n)$의 무한곱도 절대수렴하면 $(c_n d_n)$의 무한곱은 절대수렴하고 값은 $P \prod_{n=1}^{\infty} d_n$이다.
   - (ii) 모든 $c_n$이 $0$이 아니면 $(1/c_n)$의 무한곱은 절대수렴하고 값은 $1/P$이다.
6. (재배열) $\sigma : \mathbb{N} \to \mathbb{N}$이 전단사이면 $n$번째 인수가 $c_{\sigma(n)}$인 무한곱은 절대수렴하고 값은 $P$이다.
7. (절댓값의 곱으로 판정) 임의의 복소수열 $(c_n)$에 대하여 $R_N = (1 + |u_1|) \cdots (1 + |u_N|)$로 두자. 다음 셋은 서로 같은 말이다: $(c_n)$의 무한곱이 절대수렴한다, 실수열 $(R_N)$이 위로 유계이다, 실수열 $(R_N)$이 수렴한다.
:::

:::english
Complex numbers and $i$ are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ and the convention of writing real numbers in the place of complex numbers those of the entry on the complex field, and absolute values those of the entry on the modulus. Sequences of complex numbers and their convergence are those of the entry on convergence of complex sequences, absolute convergence of the series of a complex sequence is that of the entry on absolute convergence of complex series, and series with real terms and their sums are those of the entry on the sum of a series. The product $c_1 \cdots c_N$ of complex numbers $c_1, \dots, c_N$ and the empty product $1$ are the finite products in a commutative ring, applied to $\mathbb{C}$. The exponential function is that of the entry on the exponential function, and bijections are those of the entry on injective, surjective and bijective functions.

Let $(c_n)$ be a sequence of complex numbers and put $u_n = c_n - 1$. We call the $c_n$ the **factors**. For every integer $N$ at least $0$ put
$$
P_N = c_1 \cdots c_N,
$$
the $N$th **partial product**. We have $P_0 = 1$.

**Absolutely convergent infinite products.** The **infinite product** of $(c_n)$ **converges absolutely** exactly when the series of $(u_n)$ converges absolutely, that is, when the series of the real sequence whose $n$th term is $|c_n - 1|$ converges. In that case the sequence $(P_N)$ converges by (2) below. Its limit is called the **value of the infinite product** of $(c_n)$, or simply the **infinite product**, and is written
$$
\prod_{n=1}^{\infty} c_n = \lim_{N \to \infty} P_N.
$$
We do not use this symbol when the product does not converge absolutely. We do not say that an infinite product converges merely because the sequence of its partial products converges.

If $m$ is an integer at least $0$ and a complex number $c_n$ is given for every integer $n$ at least $m$, we say that "the infinite product of the $c_n$, $n \ge m$, converges absolutely" when the infinite product of the sequence whose $j$th term is $c_{m+j-1}$ does, and we write its value $\prod_{n=m}^{\infty} c_n$. For $m = 1$ this agrees with the above.

The following hold.

1. (Differences of partial products) For all integers $K$, $N$ with $0 \le K \le N$,
   $$
   \begin{aligned}
   &|P_N - P_K| \le |P_K| \\
   &\quad \cdot \Bigl( \exp\Bigl( \sum_{n=K+1}^{N} |u_n| \Bigr) - 1 \Bigr).
   \end{aligned}
   $$
   In particular $|P_N - 1| \le \exp\bigl(\sum_{n=1}^{N} |u_n|\bigr) - 1$ and $|P_N| \le \exp\bigl(\sum_{n=1}^{N} |u_n|\bigr)$. Absolute convergence is not assumed here.
2. (Convergence and an estimate) Let $(M_n)$ be a real sequence with $|u_n| \le M_n$ for all natural numbers $n$ whose series converges. Then the infinite product of $(c_n)$ converges absolutely and $(P_N)$ converges. With $M = \sum_{n=1}^{\infty} M_n$ and $P = \prod_{n=1}^{\infty} c_n$ we have $|P - 1| \le \exp(M) - 1$, and for every integer $K$ at least $0$
   $$
   \begin{aligned}
   &|P - P_K| \le \exp(M) \\
   &\quad \cdot \Bigl( \exp\Bigl( \sum_{n=K+1}^{\infty} M_n \Bigr) - 1 \Bigr).
   \end{aligned}
   $$
   With $M_n = |u_n|$ this applies to every absolutely convergent infinite product.

In (3)–(6) we assume that the infinite product of $(c_n)$ converges absolutely and put $P = \prod_{n=1}^{\infty} c_n$.

3. (When the value is $0$) $P = 0$ if and only if there is a natural number $n$ with $c_n = 0$.
4. (Splitting off the first factors) Let $K$ be an integer at least $0$. The infinite product of the $c_n$, $n \ge K + 1$, converges absolutely and
   $$
   P = P_K \prod_{n=K+1}^{\infty} c_n.
   $$
   Conversely, for an arbitrary complex sequence $(c_n)$, if for some $K$ the infinite product of the $c_n$, $n \ge K + 1$, converges absolutely, then so does the infinite product of $(c_n)$. In particular, if $c_n = 1$ for all $n > K$, then the infinite product converges absolutely and its value is $P_K$.
5. (Termwise products and reciprocals)
   - (i) If the infinite product of $(d_n)$ also converges absolutely, then the infinite product of $(c_n d_n)$ converges absolutely and its value is $P \prod_{n=1}^{\infty} d_n$.
   - (ii) If no $c_n$ is $0$, then the infinite product of $(1/c_n)$ converges absolutely and its value is $1/P$.
6. (Rearrangement) If $\sigma : \mathbb{N} \to \mathbb{N}$ is a bijection, then the infinite product whose $n$th factor is $c_{\sigma(n)}$ converges absolutely and its value is $P$.
7. (Test by the product of absolute values) For an arbitrary complex sequence $(c_n)$ put $R_N = (1 + |u_1|) \cdots (1 + |u_N|)$. The following three are equivalent: the infinite product of $(c_n)$ converges absolutely; the real sequence $(R_N)$ is bounded above; the real sequence $(R_N)$ converges.
:::

## 직관

무한히 많은 수를 곱해서 $0$이 아닌 값이 나오려면 인수는 $1$에 가까워져야 합니다. 그래서 인수 $c_n$ 자신보다 $1$에서 벗어난 양 $u_n = c_n - 1$을 봅니다. $1 + |u| \le \exp(|u|)$이므로 인수들의 곱은 $|u_n|$들의 합으로 눌립니다. 벗어난 양의 합이 유한하면 곱도 얌전하다는 것이 이 항목의 내용입니다.

부분곱이 수렴하는지만 보면 뜻밖의 일이 생깁니다. $1/2$을 계속 곱하면 부분곱은 $0$으로 수렴하지만 인수 가운데 $0$은 없습니다. 그런 곱에서는 "곱이 $0$이면 인수 가운데 $0$이 있다"는 규칙이 깨집니다. 절대수렴을 정의로 삼으면 (3)이 이 규칙을 돌려줍니다. 정칙함수를 무한히 곱해 영점을 만들 때 필요한 것이 이 규칙입니다.

책에 따라 정의가 다릅니다. 부분곱의 극한이 있기만 하면 무한곱이 수렴한다고 하는 책도 있고, 극한이 $0$이면 발산한다고 하는 책도 있습니다. 이 사이트는 절대수렴만 정의하므로 이 차이가 문제 되지 않습니다. (7)은 $1 + |u_n|$의 곱이 수렴하는 것으로 절대수렴을 정의한 책과 뜻이 같음을 말합니다.

## 증명

"곱 (n)"은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]], "집합 곱 (n)"은 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 번호입니다. $\mathbb{C}$는 [[complex-field]]의 (1)에 의해 체이므로 단위원을 갖는 가환환이고, $0$이 아닌 두 수의 곱은 $0$이 아니므로 [[integral-domain|정역]]입니다.

:::idea
$|c| \le 1 + |u| \le \exp(|u|)$를 부분곱의 차에 거듭 써서 (1)을 얻는다. 나머지는 (1)에서 꼬리의 합이 $0$으로 간다는 사실로 나온다.
:::

:::hint
$P_{N+1} - P_K = (P_N - P_K)(1 + u_{N+1}) + P_K u_{N+1}$입니다. $K$를 고정하고 $N$에 대한 귀납을 써 보세요.
:::

:::hint
(3)에서 $c_n$이 모두 $0$이 아니라고 합시다. 꼬리의 합이 작은 $K$에서는 $P_N$이 $P_K$에서 $|P_K|$의 일부만큼만 벗어날 수 있습니다.
:::

:::proof
**1의 증명.** $K$를 고정하고 $E_N = \exp\bigl(\sum_{n=K+1}^{N} |u_n|\bigr)$로 두어 $|P_N - P_K| \le |P_K|(E_N - 1)$을 $N \ge K$에 대한 귀납으로 보인다. $N = K$이면 합은 빈 합이고 $E_K = 1$이므로 양변이 $0$이다. $N$에서 성립한다고 하자. 곱 (2)에 의해 $P_{N+1} = P_N(1 + u_{N+1})$이므로
$$
\begin{aligned}
&P_{N+1} - P_K \\
&\quad = (P_N - P_K)(1 + u_{N+1}) \\
&\qquad + P_K u_{N+1}
\end{aligned}
$$
이다. $v = |u_{N+1}|$로 두면 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)와 [[modulus-of-complex-number]]의 (3), 귀납 가정에 의해
$$
\begin{aligned}
&|P_{N+1} - P_K| \\
&\quad \le |P_K|(E_N - 1)(1 + v) + |P_K| v \\
&\quad = |P_K|\bigl(E_N(1 + v) - 1\bigr) \\
&\quad \le |P_K|\bigl(E_N \exp(v) - 1\bigr)
\end{aligned}
$$
이다. 마지막 줄은 $1 + v \le \exp(v)$([[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4))와 $0 < E_N$에 의한다. 같은 항목의 (1)에 의해 $E_N \exp(v) = E_{N+1}$이므로 $N + 1$에서도 성립한다. $K = 0$이면 $P_0 = 1$이므로 둘째 문장의 첫 부등식이고, $|P_N| \le 1 + |P_N - 1|$에서 둘째 부등식이 나온다.

**2의 증명.** $0 \le |u_n| \le M_n$이므로 [[comparison-test]]의 (2)에 의해 $(|u_n|)$의 급수가 수렴한다. 곧 무한곱이 절대수렴한다. $T_K = \sum_{n=K+1}^{\infty} M_n$으로 두면 [[sum-of-a-series]]의 (2)에 의해 $T_K = M - \sum_{n=1}^{K} M_n$이고, 부분합이 $M$으로 수렴하므로 $(T_K)$는 $0$으로 수렴한다. $\exp$는 연속이고 $\exp(0) = 1$이므로([[exponential-function]]의 (1), (2)) [[sequences-and-continuity|수열로 본 극한과 연속]]의 (2)에 의해 $(\exp(T_K) - 1)$도 $0$으로 수렴한다.

$K \le N$이면 $\sum_{n=1}^{K} |u_n| \le M$이고 $\sum_{n=K+1}^{N} |u_n| \le T_K$이다([[sum-of-a-series]]의 (4)의 (ii), (iii)). $\exp$는 순증가이므로 (1)에 의해
$$
\begin{aligned}
&|P_N - P_K| \\
&\quad \le \exp(M)\bigl(\exp(T_K) - 1\bigr)
\end{aligned}
$$
이다. $N \ge K$일 때의 이 부등식을 (가)라 하자. $\varepsilon > 0$이면 (가)의 오른쪽이 $\varepsilon/2$보다 작은 자연수 $K$가 있고, $N, N' \ge K$이면 $|P_N - P_{N'}| < \varepsilon$이다. 따라서 $(P_N)$은 코시 수열이고 [[convergence-of-complex-sequences|복소수열의 수렴]]의 (5)에 의해 수렴한다. 그 극한이 $P$이다. $N \to \infty$일 때 $|P_N - P_K|$는 $|P - P_K|$로 수렴하므로([[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (1), (4)) [[limits-preserve-inequalities]]의 (3)에 의해 (가)에서 $|P - P_K| \le \exp(M)(\exp(T_K) - 1)$을 얻는다. 또 (1)에 의해 모든 $N$에서 $|P_N - 1| \le \exp(M) - 1$이므로 같은 방법으로 $|P - 1| \le \exp(M) - 1$이다.

아래에서는 $M_n = |u_n|$으로 둔 $M$과 $T_K$를 쓴다.

**3의 증명.** $c_m = 0$이면 곱 (7)에 의해 $N \ge m$인 모든 $N$에서 $P_N = 0$이므로 $P = 0$이다. 거꾸로 모든 $c_n$이 $0$이 아니라고 하자. $(\exp(T_K))$는 $1$로 수렴하므로 $\exp(T_K) < 2$인 자연수 $K$가 있다. $N \ge K$이면 (1)에 의해 $|P_N - P_K| \le |P_K|(\exp(T_K) - 1)$이므로
$$
\begin{aligned}
|P_N| &\ge |P_K| - |P_N - P_K| \\
&\ge |P_K|\bigl(2 - \exp(T_K)\bigr)
\end{aligned}
$$
이다. 곱 (7)에 의해 $P_K \ne 0$이므로 오른쪽은 $N$에 따르지 않는 양수이다. [[limits-preserve-inequalities]]의 (3)에 의해 $|P|$도 그 수 이상이고, 따라서 $P \ne 0$이다.

**4의 증명.** [[sum-of-a-series]]의 (2)에 의해 $n \ge K + 1$에서 정해진 $|u_n|$의 급수가 수렴하는 것은 정확히 $(|u_n|)$의 급수가 수렴할 때이다. 이것이 두 절대수렴에 관한 주장이다. $Q_N$을 $c_{K+1}, \dots, c_{K+N}$의 곱이라 하면 곱 (3)에 의해 $P_{K+N} = P_K Q_N$이다. $N \to \infty$로 두면 왼쪽은 $P$로([[convergence-of-complex-sequences|복소수열의 수렴]]의 (2)의 꼬리), 오른쪽은 $P_K \prod_{n=K+1}^{\infty} c_n$으로 수렴한다([[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (2)). $n > K$에서 $c_n = 1$이면 $Q_N = 1$이므로 값은 $P_K$이다.

**5의 증명.** (i) $v_n = d_n - 1$로 두면 $c_n d_n - 1 = u_n v_n + u_n + v_n$이다. $(|v_n|)$의 급수가 수렴하므로 $B = \sum_{n=1}^{\infty} |v_n|$으로 두면 모든 $n$에서 $|v_n| \le B$이고
$$
|c_n d_n - 1| \le (1 + B)|u_n| + |v_n|
$$
이다. 오른쪽의 급수는 [[sum-of-a-series]]의 (3)에 의해 수렴하므로 (2)에 의해 $(c_n d_n)$의 무한곱은 절대수렴한다. 곱 (5)에 의해 그 $N$째 부분곱은 두 부분곱의 곱이므로 극한 법칙의 (2)에 의해 값은 두 값의 곱이다.

(ii) [[terms-of-convergent-series-tend-to-zero|수렴하는 급수의 항은 0 으로 수렴한다]]의 (1)에 의해 자연수 $K$가 있어 $n > K$이면 $|u_n| < 1/2$이다. 이때 $|c_n| \ge 1 - |u_n| \ge 1/2$이고 $|1/c_n - 1| = |u_n|/|c_n| \le 2|u_n|$이다. 따라서 $n \ge K + 1$에서 정해진 $1/c_n$의 무한곱이 절대수렴하고, (4)에 의해 $(1/c_n)$의 무한곱이 절대수렴한다. 그 값을 $Q$라 하면 (i)과 (4)($K = 0$)에 의해 $PQ = 1$이다.

**6의 증명.** [[rearrangement-of-absolutely-convergent-series|절대수렴하는 급수의 재배열]]의 (2)에 의해 $(|u_{\sigma(n)}|)$의 급수가 수렴하므로 $(c_{\sigma(n)})$의 무한곱은 절대수렴한다. 그 부분곱을 $P'_N$, 값을 $P'$이라 하자. $0$ 이상인 정수 $K$를 고정하고
$$
\begin{aligned}
a_n &= c_n,\ b_n = 1 && (n \le K), \\
a_n &= 1,\ b_n = c_n && (n > K)
\end{aligned}
$$
으로 두면 모든 $n$에서 $c_n = a_n b_n$이다. $a_{\sigma(1)}, \dots, a_{\sigma(N)}$의 곱을 $A'_N$, $b_{\sigma(1)}, \dots, b_{\sigma(N)}$의 곱을 $B'_N$이라 하면 곱 (5)에 의해 $P'_N = A'_N B'_N$이다.

$1 \le n \le K$인 $n$의 $\sigma^{-1}(n)$ 전체는 유한집합이므로 $L$ 이하인 수들로만 이루어지게 하는 자연수 $L$이 있다. $N \ge L$이면 $S = \{\sigma(1), \dots, \sigma(N)\}$은 $\{1, \dots, K\}$를 포함한다. 집합 곱 (2)의 (i)과 (3)에 의해 $A'_N = \prod_{n \in S} a_n$이고, 집합 곱 (6)의 (ii)와 (4)의 (ii)에 의해 이것은 $\prod_{n \in \{1, \dots, K\}} a_n = P_K$이다.

$n$번째 항이 $|b_n - 1|$인 급수의 합은 $T_K$이고, 재배열해도 합이 같으므로 모든 $N$에서 $\sum_{j=1}^{N} |b_{\sigma(j)} - 1| \le T_K$이다. (1)을 $(b_{\sigma(n)})$에 쓰면 $|B'_N - 1| \le \exp(T_K) - 1$이다. 따라서 $N \ge L$이면
$$
\begin{aligned}
|P'_N - P_K| &= |P_K|\,|B'_N - 1| \\
&\le \exp(M)\bigl(\exp(T_K) - 1\bigr)
\end{aligned}
$$
이고, $N \to \infty$로 두면 $|P' - P_K| \le \exp(M)(\exp(T_K) - 1)$이다. $K$는 아무 $0$ 이상인 정수였으므로 $(P_K)$는 $P'$으로 수렴한다. 극한은 하나뿐이므로 $P' = P$이다.

**7의 증명.** $s_N = \sum_{n=1}^{N} |u_n|$으로 두면 모든 자연수 $N$에서
$$
1 + s_N \le R_N \le \exp(s_N)
$$
이다. $N$에 대한 귀납으로 보인다. $N = 1$이면 $R_1 = 1 + s_1 \le \exp(s_1)$이다. $N$에서 성립하고 $v = |u_{N+1}|$이면 [[finite-product-of-reals]]의 (1)에 의해 $R_{N+1} = R_N(1 + v)$이고,
$$
\begin{aligned}
(1 + s_N)(1 + v) &\ge 1 + s_N + v, \\
\exp(s_N)(1 + v) &\le \exp(s_N)\exp(v) \\
&= \exp(s_{N+1})
\end{aligned}
$$
이므로 $N + 1$에서도 성립한다. 따라서 $(R_N)$이 위로 유계인 것은 정확히 $(s_N)$이 위로 유계일 때이고, [[comparison-test]]의 (1)에 의해 정확히 $(|u_n|)$의 급수가 수렴할 때이다. $R_{N+1} = R_N(1 + v) \ge R_N$이므로 $(R_N)$은 단조증가이고, [[monotone-convergence-theorem]]에 의해 $(R_N)$이 위로 유계인 것은 정확히 수렴할 때이다.
:::

## 예시와 반례

:::example[이웃한 인수끼리 지워지는 무한곱]
$c_n = 1 - \dfrac{1}{(n+1)^2}$이라 합시다. $|u_n| = (n+1)^{-2} \le n^{-2}$이므로 무한곱은 절대수렴합니다([[comparison-test]]의 (2), (6)). $c_n = \dfrac{n(n+2)}{(n+1)^2}$이므로 부분곱은
$$
P_N = \frac{N + 2}{2(N + 1)}
$$
입니다. $N = 1$이면 $3/4$이고, $\dfrac{N+2}{2(N+1)} \cdot \dfrac{(N+1)(N+3)}{(N+2)^2} = \dfrac{N+3}{2(N+2)}$이므로 귀납으로 확인됩니다. 따라서 $\prod_{n=1}^{\infty} c_n = 1/2$입니다. 인수는 모두 $0$이 아니고 값도 $0$이 아니어서 (3)과 맞습니다.
:::

:::counterexample[인수가 모두 $0$이 아닌데 부분곱이 $0$으로 가는 열]
$c_n = 1 - \dfrac{1}{n+1} = \dfrac{n}{n+1}$이면 부분곱은 $P_N = \dfrac{1}{N+1}$이어서 $0$으로 수렴합니다. 그런데 어느 $c_n$도 $0$이 아닙니다. $|u_n| = \dfrac{1}{n+1}$이고 이 급수는 조화급수의 $1$-꼬리이므로 발산합니다([[harmonic-series-diverges]]의 (2), [[sum-of-a-series]]의 (2)). 곧 이 무한곱은 절대수렴하지 않습니다. 부분곱이 수렴한다는 것만으로는 (3)의 결론이 나오지 않는다는 것을 보여 줍니다.
:::

:::counterexample[부분곱이 $1$로 수렴하지만 절대수렴하지 않는 열]
자연수 $k$마다 $c_{2k-1} = 1 + \dfrac{1}{k}$, $c_{2k} = \dfrac{k}{k+1}$로 정합시다. $c_{2k-1} c_{2k} = 1$이므로 $P_{2k} = 1$이고 $P_{2k-1} = 1 + \dfrac{1}{k}$입니다. 부분곱의 열은 $1$로 수렴하고, 그 극한은 $0$이 아닙니다. 그래도 $|u_{2k-1}| = \dfrac{1}{k}$이므로 $\sum_{n=1}^{2N} |u_n| \ge \sum_{k=1}^{N} \dfrac{1}{k}$이고 오른쪽은 유계가 아닙니다. 이 무한곱은 절대수렴하지 않습니다.
:::

## 확인 질문

:::check[모든 인수가 $1/2$인 무한곱은 절대수렴하는가?]
절대수렴하지 않습니다. $|u_n| = 1/2$이 $0$으로 수렴하지 않으므로 $(|u_n|)$의 급수가 발산합니다. 부분곱 $2^{-N}$이 $0$으로 수렴하더라도 이 사이트에서는 이 곱에 $\prod$ 기호를 쓰지 않습니다.
:::

:::check[$c_1 = 0$이면 뒤의 인수가 무엇이든 무한곱이 절대수렴하고 값이 $0$인가?]
아닙니다. $c_1 = 0$이면 부분곱은 $P_1$부터 모두 $0$이지만, 절대수렴은 뒤의 인수에 달려 있습니다. $n \ge 2$에서 $c_n = 2$이면 $|u_n| = 1$이어서 절대수렴하지 않습니다. $n \ge 2$에서 $c_n = 1 + n^{-2}$이면 절대수렴하고 값은 $0$입니다.
:::

:::check[$c_n = 1 + i/2^n$의 무한곱은 $0$이 아닌가? 값은 $1$에서 얼마나 떨어질 수 있는가?]
$|u_n| = 2^{-n}$이고 그 급수의 합은 $1$이므로 무한곱은 절대수렴합니다. $c_n$의 실수부는 $1$이어서 어느 인수도 $0$이 아니고, (3)에 의해 값은 $0$이 아닙니다. (2)에서 $M = 1$로 두면 값과 $1$ 사이의 거리는 $\exp(1) - 1$ 이하입니다.
:::
