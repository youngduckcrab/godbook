---
title: 점근 전개
title_en: Asymptotic Expansions
aliases: [점근급수, 푸앵카레의 점근 전개, asymptotic expansion, asymptotic series, Poincaré expansion]
kind: definition
field: special-functions
msc: ["41A60"]
level: undergrad
summary: "x 가 커질 때 함수 f 를 x 의 거듭제곱의 유한 합으로 어림하고, 남는 차가 마지막 항보다 빨리 작아지는 것을 점근 전개라 한다. 계수는 하나로 정해지고, 더하고 곱하는 것이 계수끼리의 계산으로 옮겨진다. 그러나 급수가 수렴할 필요는 없고, 서로 다른 함수가 같은 전개를 가질 수도 있다."
requires: [unbounded-interval-notation, complex-number, complex-field, modulus-of-complex-number, real-power, complex-finite-sum, limit-at-infinity, series-indexed-from-zero, improper-integral-of-complex-valued-function, complex-series, factorial-from-zero, exponential-function, limits-of-exponential-logarithm-and-powers, cauchy-product-of-complex-series, complex-gamma-function, absolute-convergence-of-complex-series, limit-laws-at-infinity]
proof: full
sources:
  - ref: temme-uniform-asymptotic
    loc: "1.2절 Asymptotic expansions, 식 (1.9)–(1.11), p.4, 수렴에 관한 문단, p.5; Example 1.1 과 식 (1.12)–(1.15), p.5"
    checked: original
    note: "출처는 F(z) = a₀ + a₁/z + ⋯ + a_{n−1}/z^{n−1} + Rₙ(z) 에서 모든 n 마다 Rₙ(z) 가 z^{−n} 의 상수배로 눌리는 것을 점근 전개로 정의한다. 이 항목은 z 를 양의 실수 x 로 두고, 지수를 0, 1, 2, … 대신 늘어나는 실수 λ₀ < λ₁ < ⋯ 로 넓혔으며, 나머지에 x^{λ_N} 을 곱한 것이 0 으로 간다는 꼴로 정의했다. 두 꼴이 같다는 것이 (2)이다. 출처가 쓰는 점근 기호와 크기 기호는 쓰지 않는다. 급수가 수렴할 것을 요구하지 않는다는 말은 출처도 정의 바로 뒤에 적는다. (5)의 E(x) 에 x 를 곱한 것이 출처 Example 1.1 의 F(z) 이다. 출처는 부분적분을 되풀이하여 나머지를 얻고, 이 항목은 1/(1 + t) 의 유한 등비합으로 얻는다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 예시의 수치와 매개변수 적분의 연속의 근거, 단원 글의 일반 문장을 고쳤다. 지휘자가 진술·증명을 읽고 수치 예를 다시 계산했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
유계가 아닌 구간 $(X, \infty)$는 [[unbounded-interval-notation|유계가 아닌 구간의 기호]], 복소수는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 양수의 실수 거듭제곱 $x^r$은 [[real-power]], 복소수의 유한 합과 빈 합은 [[complex-finite-sum]]의 것이다. 실함수가 $\infty$에서 수렴한다는 것과 "충분히 큰 $x$에서"는 [[limit-at-infinity|무한대에서의 극한]]의 것이고, $0$부터 번호가 붙은 실수열은 [[series-indexed-from-zero]]의 것이다. 이상적분은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]], 복소 급수의 수렴은 [[complex-series|복소 급수]], 계승은 [[factorial-from-zero|0부터의 계승]], 지수함수는 [[exponential-function]]의 것이다.

아래에서 $X$는 $0$ 이상인 실수이고 $f, g : (X, \infty) \to \mathbb{C}$는 함수이다.

**$N$번째 항까지의 전개.** $N$이 $0$ 이상인 정수이고 $\lambda_0 < \lambda_1 < \cdots < \lambda_N$이 실수이며 $a_0, \dots, a_N$이 복소수라 하자. $f$가 $\sum_{n=0}^{N} a_n x^{-\lambda_n}$을 **$N$번째 항까지의 점근 전개**로 갖는다는 것은 정확히, $x$에서의 값이
$$
x^{\lambda_N} \Bigl| f(x) - \sum_{n=0}^{N} a_n x^{-\lambda_n} \Bigr|
$$
인 실함수 $(X, \infty) \to \mathbb{R}$가 $\infty$에서 $0$으로 수렴할 때이다.

**점근 전개.** $(\lambda_n)_{n \ge 0}$이 모든 $n$에서 $\lambda_n < \lambda_{n+1}$이고 위로 유계가 아닌 실수열이고, $0$ 이상인 정수 $n$마다 복소수 $a_n$이 정해져 있다고 하자. $f$가 급수 $\sum a_n x^{-\lambda_n}$을 **점근 전개**(asymptotic expansion)로 갖는다는 것은 정확히, $0$ 이상인 모든 정수 $N$에서 $f$가 $\sum_{n=0}^{N} a_n x^{-\lambda_n}$을 $N$번째 항까지의 점근 전개로 가질 때이다. $a_n$을 전개의 **계수**라 한다. 이 정의는 급수 $\sum a_n x^{-\lambda_n}$의 수렴을 요구하지 않는다.

다음이 성립한다. 아래에서 $(\lambda_n)_{n \ge 0}$은 위와 같은 실수열이다.

1. (앞부분) $f$가 $\sum_{n=0}^{N} a_n x^{-\lambda_n}$을 $N$번째 항까지의 점근 전개로 갖고 $0 \le m \le N$이면, $f$는 $\sum_{n=0}^{m} a_n x^{-\lambda_n}$을 $m$번째 항까지의 점근 전개로 갖는다.
2. (어림으로 쓰기) $f$가 $\sum a_n x^{-\lambda_n}$을 점근 전개로 갖는 것은 정확히, $0$ 이상인 모든 정수 $N$에 대하여 실수 $C$, $K$가 있어 $x > X$이고 $x \ge K$인 모든 $x$에서
   $$
   \Bigl| f(x) - \sum_{n=0}^{N-1} a_n x^{-\lambda_n} \Bigr| \le C x^{-\lambda_N}
   $$
   일 때이다. $C$와 $K$는 $N$마다 달라도 되고, $N = 0$이면 왼쪽의 합은 빈 합이다.
3. (**계수는 하나뿐이다**) $f$가 $\sum_{n=0}^{N} a_n x^{-\lambda_n}$과 $\sum_{n=0}^{N} b_n x^{-\lambda_n}$을 모두 $N$번째 항까지의 점근 전개로 가지면, $0 \le n \le N$인 모든 $n$에서 $a_n = b_n$이다. 따라서 $f$가 지수가 $(\lambda_n)_{n \ge 0}$인 점근 전개를 가지면 그 계수는 $f$와 $(\lambda_n)_{n \ge 0}$으로 정해진다.
4. (일차결합과 곱) $f$와 $g$가 각각 $\sum a_n x^{-\lambda_n}$과 $\sum b_n x^{-\lambda_n}$을 점근 전개로 갖고 $u$, $v$가 복소수라 하자.
   - (i) $uf + vg$는 $\sum (u a_n + v b_n) x^{-\lambda_n}$을 점근 전개로 갖는다.
   - (ii) 모든 $n$에서 $\lambda_n = n$이면, $fg$는 계수가 $\sum_{k=0}^{n} a_k b_{n-k}$인 급수
     $$
     \sum \Bigl( \sum_{k=0}^{n} a_k b_{n-k} \Bigr) x^{-n}
     $$
     을 점근 전개로 갖는다.
5. (**수렴할 필요가 없다**) $x > 0$이면 이상적분
   $$
   \mathsf{E}(x) = \int_0^\infty \frac{\exp(-xt)}{1 + t}\,dt
   $$
   는 수렴하고, $0$ 이상인 모든 정수 $N$에서
   $$
   \Bigl| \mathsf{E}(x) - \sum_{n=0}^{N-1} \frac{(-1)^n n!}{x^{n+1}} \Bigr| \le \frac{N!}{x^{N+1}}
   $$
   이다. 따라서 $\mathsf{E} : (0, \infty) \to \mathbb{C}$는 $\sum (-1)^n n!\, x^{-(n+1)}$을 점근 전개로 갖는다. 그러나 어느 $x > 0$에서도 급수 $\sum_{n=0}^{\infty} (-1)^n n!\, x^{-(n+1)}$은 수렴하지 않는다.
6. (**함수를 정하지 않는다**) $x$에서의 값이 $\exp(-x)$인 함수 $(X, \infty) \to \mathbb{C}$는 지수가 $(\lambda_n)_{n \ge 0}$이고 계수가 모두 $0$인 급수를 점근 전개로 갖는다. 따라서 $f$가 $\sum a_n x^{-\lambda_n}$을 점근 전개로 가지면, $x$에서의 값이 $f(x) + \exp(-x)$인 함수도 같은 급수를 점근 전개로 갖는다.
:::

:::english
The unbounded interval $(X, \infty)$ is that of the entry on notation for unbounded intervals; complex numbers are those of the entry on complex numbers, the convention of writing a real number in place of a complex number is that of the entry on the field of complex numbers, moduli are those of the entry on the modulus, real powers $x^r$ of positive numbers are those of the entry on real powers, and finite sums of complex numbers and empty sums are those of the entry on finite sums of complex numbers. Convergence of a real function at $\infty$ and "for sufficiently large $x$" are those of the entry on limits at infinity, and real sequences indexed from $0$ are those of the entry on series indexed from zero. Improper integrals are those of the entry on improper integrals of complex-valued functions, convergence of complex series is that of the entry on complex series, factorials are those of the entry on factorials from zero, and the exponential function is that of its own entry.

Below, $X$ is a real number with $X \ge 0$, and $f, g : (X, \infty) \to \mathbb{C}$ are functions.

**Expansion up to the $N$th term.** Let $N$ be an integer with $N \ge 0$, let $\lambda_0 < \lambda_1 < \cdots < \lambda_N$ be real numbers and $a_0, \dots, a_N$ complex numbers. We say that $f$ has $\sum_{n=0}^{N} a_n x^{-\lambda_n}$ as **asymptotic expansion up to the $N$th term** exactly when the real function $(X, \infty) \to \mathbb{R}$ whose value at $x$ is
$$
x^{\lambda_N} \Bigl| f(x) - \sum_{n=0}^{N} a_n x^{-\lambda_n} \Bigr|
$$
converges to $0$ at $\infty$.

**Asymptotic expansion.** Let $(\lambda_n)_{n \ge 0}$ be a real sequence with $\lambda_n < \lambda_{n+1}$ for every $n$ which is not bounded above, and let a complex number $a_n$ be given for each integer $n \ge 0$. We say that $f$ has the series $\sum a_n x^{-\lambda_n}$ as **asymptotic expansion** exactly when, for every integer $N \ge 0$, $f$ has $\sum_{n=0}^{N} a_n x^{-\lambda_n}$ as asymptotic expansion up to the $N$th term. The $a_n$ are called the **coefficients** of the expansion. This definition does not require the series $\sum a_n x^{-\lambda_n}$ to converge.

The following hold. Below, $(\lambda_n)_{n \ge 0}$ is a real sequence as above.

1. (Initial parts) If $f$ has $\sum_{n=0}^{N} a_n x^{-\lambda_n}$ as asymptotic expansion up to the $N$th term and $0 \le m \le N$, then $f$ has $\sum_{n=0}^{m} a_n x^{-\lambda_n}$ as asymptotic expansion up to the $m$th term.
2. (In terms of bounds) $f$ has $\sum a_n x^{-\lambda_n}$ as asymptotic expansion exactly when, for every integer $N \ge 0$, there are real numbers $C$, $K$ such that
   $$
   \Bigl| f(x) - \sum_{n=0}^{N-1} a_n x^{-\lambda_n} \Bigr| \le C x^{-\lambda_N}
   $$
   for all $x$ with $x > X$ and $x \ge K$. Here $C$ and $K$ may depend on $N$, and for $N = 0$ the sum on the left is the empty sum.
3. (**The coefficients are unique**) If $f$ has both $\sum_{n=0}^{N} a_n x^{-\lambda_n}$ and $\sum_{n=0}^{N} b_n x^{-\lambda_n}$ as asymptotic expansions up to the $N$th term, then $a_n = b_n$ for all $n$ with $0 \le n \le N$. Hence if $f$ has an asymptotic expansion with exponents $(\lambda_n)_{n \ge 0}$, its coefficients are determined by $f$ and $(\lambda_n)_{n \ge 0}$.
4. (Linear combinations and products) Let $f$ and $g$ have $\sum a_n x^{-\lambda_n}$ and $\sum b_n x^{-\lambda_n}$, respectively, as asymptotic expansions, and let $u$, $v$ be complex numbers.
   - (i) $uf + vg$ has $\sum (u a_n + v b_n) x^{-\lambda_n}$ as asymptotic expansion.
   - (ii) If $\lambda_n = n$ for every $n$, then $fg$ has the series with coefficients $\sum_{k=0}^{n} a_k b_{n-k}$,
     $$
     \sum \Bigl( \sum_{k=0}^{n} a_k b_{n-k} \Bigr) x^{-n},
     $$
     as asymptotic expansion.
5. (**No convergence is needed**) If $x > 0$, the improper integral
   $$
   \mathsf{E}(x) = \int_0^\infty \frac{\exp(-xt)}{1 + t}\,dt
   $$
   converges, and for every integer $N \ge 0$
   $$
   \Bigl| \mathsf{E}(x) - \sum_{n=0}^{N-1} \frac{(-1)^n n!}{x^{n+1}} \Bigr| \le \frac{N!}{x^{N+1}}.
   $$
   Hence $\mathsf{E} : (0, \infty) \to \mathbb{C}$ has $\sum (-1)^n n!\, x^{-(n+1)}$ as asymptotic expansion. However, the series $\sum_{n=0}^{\infty} (-1)^n n!\, x^{-(n+1)}$ converges for no $x > 0$.
6. (**The function is not determined**) The function $(X, \infty) \to \mathbb{C}$ whose value at $x$ is $\exp(-x)$ has the series with exponents $(\lambda_n)_{n \ge 0}$ and all coefficients $0$ as asymptotic expansion. Hence if $f$ has $\sum a_n x^{-\lambda_n}$ as asymptotic expansion, so does the function whose value at $x$ is $f(x) + \exp(-x)$.
:::

## 직관

수렴하는 급수와 점근 전개는 고정하는 것이 다릅니다. 급수가 수렴한다는 것은 $x$를 고정하고 항의 개수 $N$을 늘릴 때의 이야기입니다. 점근 전개는 $N$을 고정하고 $x$를 키울 때의 이야기입니다. $N$번째 항까지 쓰고 남은 차가 마지막으로 쓴 $x^{-\lambda_N}$보다 빨리 작아지기만 하면 됩니다.

그래서 계수는 차례로 하나씩 드러납니다. $x^{\lambda_0} f(x)$의 극한이 $a_0$이고, $a_0 x^{-\lambda_0}$을 뺀 뒤 $x^{\lambda_1}$을 곱한 것의 극한이 $a_1$입니다. 이렇게 읽으면 (3)은 극한이 하나뿐이라는 말과 같습니다.

(5)의 급수는 계수 $n!$이 너무 빨리 커져서 어느 $x$에서도 수렴하지 않습니다. 그래도 $x = 10$쯤이면 처음 몇 항만으로 좋은 어림값을 줍니다. 어림의 오차가 그다음 항의 크기 $N!/x^{N+1}$ 이하이기 때문입니다.

(6)은 $\exp(-x)$가 $x$의 어떤 거듭제곱보다도 빨리 작아져서, 거듭제곱의 눈금으로는 $0$과 구별되지 않는다는 뜻입니다.

## 증명

"무한대 (n)"은 [[limit-at-infinity|무한대에서의 극한]], "무한대 법칙 (n)"은 [[limit-laws-at-infinity|무한대에서의 극한의 성질]], "유한 합 (n)"은 [[complex-finite-sum]], "거듭제곱 (n)"은 [[real-power]]의 번호입니다.

:::idea
$N$번째 항까지의 나머지를 $R_N$으로 두고 모든 것을 $x^{\lambda_N}|R_N(x)|$의 극한으로 씁니다. 항 하나를 더하거나 뺄 때 생기는 $x^{\lambda_m - \lambda_n}$($m < n$)은 지수가 음수라서 $0$으로 갑니다.
:::

:::hint
(3)은 두 전개가 처음으로 달라지는 번호 $m$을 잡고, $m$번째 항까지의 두 나머지의 차에 $x^{\lambda_m}$을 곱해 보세요.
:::

:::hint
(5)는 $\dfrac{1}{1 + t} = \sum_{n=0}^{N-1} (-t)^n + \dfrac{(-t)^N}{1 + t}$에 $\exp(-xt)$를 곱해 적분합니다.
:::

:::proof
$R_N(x) = f(x) - \sum_{n=0}^{N} a_n x^{-\lambda_n}$으로 쓰고, $R_{-1} = f$로 둔다. 유한 합 (8)에 의해 $N \ge 0$이면 $R_{N-1}(x) = R_N(x) + a_N x^{-\lambda_N}$이다. $r < 0$이면 $x^r$은 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (3)에 의해 $\infty$에서 $0$으로 수렴한다(사실 P). 지수법칙은 거듭제곱 (4)이다.

**1의 증명.** $x > X$이고 $x \ge 1$이라 하자. $m = N$이면 보일 것이 없다. $m < N$이면 유한 합 (8)에 의해 $R_m(x) = R_N(x) + \sum_{n=m+1}^{N} a_n x^{-\lambda_n}$이므로, 유한 합 (7)에 의해
$$
\begin{aligned}
x^{\lambda_m} |R_m(x)| &\le x^{\lambda_m - \lambda_N} \cdot x^{\lambda_N} |R_N(x)| \\
&\quad + \sum_{n=m+1}^{N} |a_n|\, x^{\lambda_m - \lambda_n}
\end{aligned}
$$
이다. $\lambda_m - \lambda_N < 0$이고 $m < n$이면 $\lambda_m - \lambda_n < 0$이므로, 사실 P와 가정과 무한대 법칙 (2)에 의해 오른쪽은 $\infty$에서 $0$으로 수렴한다. 무한대 법칙 (3)의 (iii)에 의해 왼쪽도 $0$으로 수렴한다.

**2의 증명.** $f$가 $\sum a_n x^{-\lambda_n}$을 점근 전개로 갖는다고 하고 $N \ge 0$이라 하자. 실수 $K \ge 1$이 있어 $x > X$, $x \ge K$이면 $x^{\lambda_N}|R_N(x)| < 1$이다(무한대 (2)의 (iii), (iv)). 그러면 $|R_{N-1}(x)| \le |R_N(x)| + |a_N| x^{-\lambda_N} \le (1 + |a_N|)\, x^{-\lambda_N}$이므로 $C = 1 + |a_N|$으로 충분하다.

거꾸로 모든 $N$에서 그런 $C$, $K$가 있다고 하자. $N \ge 0$을 고정하고 $N + 1$에 대한 $C$, $K$를 잡으면, $x > X$, $x \ge K$, $x \ge 1$인 $x$에서 $|R_N(x)| \le C x^{-\lambda_{N+1}}$이므로
$$
0 \le x^{\lambda_N} |R_N(x)| \le C x^{\lambda_N - \lambda_{N+1}}
$$
이다. $\lambda_N - \lambda_{N+1} < 0$이므로 사실 P와 무한대 법칙 (3)의 (iii)에 의해 가운데는 $0$으로 수렴한다.

**3의 증명.** $a_n \ne b_n$인 $n$이 있다고 하고 그 가운데 가장 작은 것을 $m$이라 하자. (1)에 의해 $f$는 $\sum_{n=0}^{m} a_n x^{-\lambda_n}$과 $\sum_{n=0}^{m} b_n x^{-\lambda_n}$을 모두 $m$번째 항까지의 점근 전개로 갖는다. 그 나머지를 $R_m$, $T_m$이라 하면 $n < m$에서 $a_n = b_n$이므로 $R_m(x) - T_m(x) = (b_m - a_m)x^{-\lambda_m}$이고, 따라서 모든 $x > X$에서
$$
\begin{aligned}
|b_m - a_m| &\le x^{\lambda_m}|R_m(x)| \\
&\quad + x^{\lambda_m}|T_m(x)|
\end{aligned}
$$
이다. 오른쪽은 $0$으로 수렴하므로 무한대 법칙 (3)의 (ii)에 의해 $|b_m - a_m| \le 0$이고 $a_m = b_m$이다. 이것은 $m$을 잡은 것에 어긋난다. 둘째 문장은 첫 문장을 모든 $N$에서 쓴 것이다.

**4의 (i)의 증명.** $g$의 나머지를 $T_N$이라 하자. 유한 합 (4)에 의해 $uf + vg$에서 $\sum_{n=0}^{N}(ua_n + vb_n)x^{-\lambda_n}$을 뺀 것은 $uR_N + vT_N$이고, $x^{\lambda_N}|uR_N(x) + vT_N(x)| \le |u|\,x^{\lambda_N}|R_N(x)| + |v|\,x^{\lambda_N}|T_N(x)|$의 오른쪽은 $0$으로 수렴한다.

**4의 (ii)의 증명.** $N \ge 0$을 고정하고 $A_N(x) = \sum_{n=0}^{N} a_n x^{-n}$, $B_N(x) = \sum_{n=0}^{N} b_n x^{-n}$으로 둔다. $f = A_N + R_N$, $g = B_N + T_N$이므로
$$
\begin{aligned}
fg &= A_N B_N + A_N T_N \\
&\quad + R_N B_N + R_N T_N
\end{aligned}
$$
이다. $M = \sum_{n=0}^{N} (|a_n| + |b_n|)$으로 두면 $x \ge 1$에서 $|A_N(x)| \le M$이고 $|B_N(x)| \le M$이다. 또 $x \ge 1$이면 $|T_N(x)| \le x^N|T_N(x)|$이므로, $x \ge 1$에서
$$
\begin{aligned}
&x^N |A_N T_N + R_N B_N + R_N T_N| \\
&\quad \le M x^N|T_N| + M x^N|R_N| \\
&\qquad + x^N|R_N| \cdot x^N|T_N|
\end{aligned}
$$
이고(함수는 모두 $x$에서의 값이다), 오른쪽은 $0$으로 수렴한다.

남은 것은 $A_N B_N$이다. $n \le N$이면 $a'_n = a_n$, $b'_n = b_n$, $n > N$이면 $a'_n = b'_n = 0$으로 두고 $d_n = \sum_{k=0}^{n} a'_k b'_{n-k}$로 둔다. $n \le N$이면 합에 나오는 $k$와 $n - k$가 모두 $N$ 이하이므로 $d_n = \sum_{k=0}^{n} a_k b_{n-k}$이다. $n > 2N$이면 $k$와 $n - k$ 가운데 하나가 $N$보다 크므로 $d_n = 0$이다. $x > 0$을 고정하면 $n$에서의 값이 $a'_n x^{-n}$인 수열과 $b'_n x^{-n}$인 수열은 $N$ 뒤의 항이 모두 $0$이므로 그 급수는 절대수렴하고 합이 각각 $A_N(x)$, $B_N(x)$이며, 두 수열의 [[cauchy-product-of-complex-series|코시 곱]]의 $n$에서의 값은 $\sum_{k=0}^{n} a'_k x^{-k} b'_{n-k} x^{-(n-k)} = d_n x^{-n}$이다. 그 항목의 (3)에 의해 $A_N(x)B_N(x) = \sum_{n=0}^{2N} d_n x^{-n}$이다. 따라서 $x \ge 1$이면
$$
\begin{aligned}
&x^N \Bigl| A_N(x)B_N(x) - \sum_{n=0}^{N} d_n x^{-n} \Bigr| \\
&\quad \le \sum_{n=N+1}^{2N} |d_n|\, x^{N-n} \\
&\quad \le \frac{1}{x} \sum_{n=N+1}^{2N} |d_n|
\end{aligned}
$$
이고($N = 0$이면 합은 빈 합이다) 오른쪽은 $0$으로 수렴한다. 두 어림을 더하면 $fg$는 $\sum_{n=0}^{N} d_n x^{-n}$을 $N$번째 항까지의 점근 전개로 갖고, $n \le N$에서 $d_n = \sum_{k=0}^{n} a_k b_{n-k}$이다.

**5의 증명.** $x > 0$이라 하자. $0$ 이상인 정수 $n$에서 [[complex-gamma-function|복소 감마함수]]의 (6)과 (4)를 $s = n + 1$, $\lambda = x$로 쓰면
$$
\int_0^\infty t^n \exp(-xt)\,dt = \frac{n!}{x^{n+1}}
$$
이고 이 이상적분은 절대수렴한다. $t > 0$이면 $0 < \exp(-xt)/(1 + t) \le \exp(-xt)$이고 왼쪽은 $t$의 연속함수이므로, [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (1)의 (ii)와 (6)의 (i)에 의해 $\mathsf{E}(x)$의 이상적분은 수렴한다.

유한 합 (9)를 $z = -t$로 쓰면 $t > 0$에서
$$
\frac{1}{1 + t} = \sum_{n=0}^{N-1} (-t)^n + \frac{(-t)^N}{1 + t}
$$
이다($N = 0$이면 첫 합은 빈 합이다). $\exp(-xt)$를 곱하고 같은 항목의 (5)로 항마다 적분하면
$$
\begin{aligned}
&\mathsf{E}(x) - \sum_{n=0}^{N-1} \frac{(-1)^n n!}{x^{n+1}} \\
&\quad = \int_0^\infty \frac{(-t)^N \exp(-xt)}{1 + t}\,dt
\end{aligned}
$$
이고, 오른쪽의 절댓값은 같은 항목의 (6)의 (i)에 의해 $\int_0^\infty t^N\exp(-xt)\,dt = N!/x^{N+1}$ 이하이다. (2)를 $\lambda_n = n + 1$, $a_n = (-1)^n n!$, $X = 0$으로 쓰면($N$에 대한 $C$는 $N!$, $K$는 $1$) 점근 전개를 얻는다.

$x > 0$을 고정하고 $z_n = (-1)^n n!\,x^{-(n+1)}$으로 두자. $z_n \ne 0$이고 $|z_{n+1}| = \frac{n+1}{x}|z_n|$이므로, $x \le M$인 자연수 $M$을 잡으면 $n \ge M$인 모든 $n$에서 $|z_{n+1}| \ge |z_n|$이다. [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (4)의 (ii)에 의해 $z_n$의 급수는 발산한다(첫 항 하나는 수렴에 영향을 주지 않는다).

**6의 증명.** $N \ge 0$이면 $x^{\lambda_N}\exp(-x)$는 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)에 의해 $\infty$에서 $0$으로 수렴한다. 이것이 계수가 모두 $0$인 급수에 대한 정의의 조건이다. 둘째 문장은 (4)의 (i)을 $u = v = 1$로 쓴 것이다.
:::

## 예시와 반례

:::example[$1/(x + 1)$의 점근 전개]
$x > 0$에서 $f(x) = \dfrac{1}{x + 1}$이라 합시다. 유한 등비합으로

$$
\begin{aligned}
&\frac{1}{x + 1} - \sum_{n=0}^{N-1} (-1)^n x^{-(n+1)} \\
&\quad = \frac{(-1)^N x^{-N}}{x + 1}
\end{aligned}
$$

이고 오른쪽의 절댓값은 $x^{-(N+1)}$보다 작습니다. (2)에 의해 $f$는 $\sum (-1)^n x^{-(n+1)}$을 점근 전개로 갖습니다. 이 급수는 $x > 1$에서는 $f(x)$로 수렴하고 $0 < x \le 1$에서는 발산합니다. 점근 전개라는 말은 큰 $x$만 보므로 둘째 사실은 상관이 없습니다.
:::

:::example[발산하는 급수로 얻는 어림값]
(5)에서 $x = 10$이면 $\mathsf{E}(10) = 0.0915633\ldots$입니다. 처음 네 항의 합은 $0.1 - 0.01 + 0.002 - 0.0006 = 0.0914$이고, 차는 $0.00016$쯤으로 (5)의 한계 $4!/10^5 = 0.00024$보다 작습니다. 한계 $N!/10^{N+1}$은 $N = 9$와 $N = 10$에서 가장 작아 $0.000037$쯤이 되고, 그 뒤로는 다시 커집니다. 그래서 항을 더 더한다고 늘 나아지지는 않습니다.
:::

:::counterexample[$x^{-1/2}$은 지수가 $0, 1, 2, \ldots$인 점근 전개를 갖지 않는다]
$f(x) = x^{-1/2}$($x > 0$)이 $\sum a_n x^{-n}$을 점근 전개로 갖는다고 합시다. $N = 0$의 조건은 $|x^{-1/2} - a_0|$이 $0$으로 수렴한다는 것이므로 $a_0 = 0$입니다. $N = 1$의 조건은 $x\,|x^{-1/2} - a_1 x^{-1}| = |x^{1/2} - a_1|$이 $0$으로 수렴한다는 것인데, $x^{1/2}$은 위로 유계가 아니므로 이것은 성립하지 않습니다. 지수로 $\lambda_n = n + \tfrac12$을 쓰면 $a_0 = 1$이고 나머지 계수가 $0$인 점근 전개를 갖습니다. 지수를 무엇으로 잡는지도 정해 두어야 하는 까닭입니다.
:::

## 확인 질문

:::check[$f$가 미분가능하고 점근 전개를 가지면 $f'$도 같은 꼴의 점근 전개를 갖는가?]
아닙니다. $f(x) = \exp(-x)\sin(\exp(2x))$($x > 0$)라 합시다. $|f(x)| \le \exp(-x)$이므로 (6)과 같은 까닭으로 $f$는 계수가 모두 $0$인 점근 전개를 갖습니다. 그러나 $f'(x) = -\exp(-x)\sin(\exp(2x)) + 2\exp(x)\cos(\exp(2x))$입니다. $\exp(2x) = 2\pi k$($k$는 자연수)인 $x$에서 $f'(x) = 2\exp(x)$이므로, $f'$은 지수가 $0, 1, 2, \ldots$인 점근 전개를 가질 수 없습니다. 그런 전개를 가지면 충분히 큰 $x$에서 유계이기 때문입니다.
:::

:::check[(4)의 (ii)에서 $f$와 $g$의 전개를 각각 $1$번째 항까지만 알면 $fg$의 전개를 몇 번째 항까지 알 수 있는가?]
$1$번째 항까지입니다. 증명에서 $N = 1$로 두면 $fg$의 계수 $a_0 b_0$과 $a_0 b_1 + a_1 b_0$을 얻습니다. $x^{-2}$의 계수 $a_0 b_2 + a_1 b_1 + a_2 b_0$에는 모르는 $a_2$와 $b_2$가 들어갑니다.
:::
