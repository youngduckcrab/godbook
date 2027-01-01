---
title: 에르미트 다항식
title_en: Hermite Polynomials
aliases: ["Hermite polynomials"]
kind: definition
field: special-functions
msc: ["33C45", "42C05"]
level: undergrad
summary: "실수 전체에서 exp(−x²) 을 가중치로 하는 직교다항식을 계수로 정의한다. 도함수와 점화식, 미분방정식, 로드리그 공식, 직교와 노름의 값을 증명하고, 제곱한 변수의 라게르 다항식으로 쓰는 식을 얻는다."
requires: [continuous-function, exponential-function, exponential-power-series, chain-rule, derivative-rules, factorial-from-zero, series-indexed-from-zero, mathematical-induction, rising-factorial, polynomial-function, product-of-polynomial-functions, coefficients-of-polynomial-function, higher-derivative, finite-sums-of-functions, improper-integral-on-open-interval, properties-of-improper-integrals, absolute-convergence-of-improper-integrals, gaussian-integral, norm-in-inner-product-space, ratio-test-for-series, laguerre-polynomials]
sources:
  - ref: koornwinder-orthogonal-polynomials
    loc: "4.4절 Hermite polynomials, 식 (4.8), (4.9)와 로드리그 공식, p.10; 4.1절의 정리 4.1, p.8"
    checked: original
    note: "출처는 에르미트 다항식을 직교성과 최고차계수 2^n 으로 정하고 식 (4.8)을 그 표현으로 적는다. 이 항목은 (4.8)을 정의로 삼고 직교를 증명한다. (2)의 도함수와 미분방정식, (3)의 로드리그 공식은 출처와 같고, 출처처럼 (4.9)의 마지막 등식을 되풀이해 로드리그 공식을 얻는다. 정리 4.1 은 짝함수인 가중치의 직교다항식을 제곱한 변수의 직교다항식으로 쓸 수 있다는 것이고, (7)은 그 한 경우를 계수까지 맞추어 적은 것에 해당한다."
  - ref: petronilho-orthogonal-polynomials
    loc: "8장 3.1절 Hermite functional, 식 (8.35), (8.36), p.101; 5.4절 Explicit formula for Hermite polynomials, 식 (8.68)–(8.72), p.110–111; 9장 연습문제 12, p.140"
    checked: original
    note: "출처는 최고차계수가 1 인 다항식의 점화식에서 0 에서의 값을 얻고 매클로린 공식으로 계수를 구한다. (8.72)가 이 항목의 정의식이다. 확인 질문 '0 에서의 값'은 (8.70)을 이 항목의 정규화로 적은 것이다. (8.68)은 (2)의 도함수의 식을 k 번 되풀이한 것이고, 9장 연습문제 12 는 초기하급수의 꼴을 묻는다."
  - ref: mathlib4-special-functions
    loc: "Polynomial.hermite, hermite_add_two, coeff_hermite_explicit, Mathlib/RingTheory/Polynomial/Hermite/Basic.lean:49, 86, 161; Polynomial.deriv_gaussian_eq_hermite_mul_gaussian, Mathlib/RingTheory/Polynomial/Hermite/Gaussian.lean:34"
    checked: original
    note: "출처의 다항식은 가중치 exp(−x²/2) 에 맞춘 확률론의 에르미트 다항식이고 최고차계수가 1 이다. 점화식과 로드리그 공식의 귀납 증명이 (2), (3)과 같은 꼴이며, 눈금을 바꾸는 식은 반례 '가중치의 눈금을 바꾸면 깨지는 직교'에 적었다. coeff_hermite_explicit 는 계수를 직접 적은 식으로, 이 항목의 정의식에 대응한다."
  - ref: lebl-diffyqs
    loc: "7.2절 Series solutions of linear second-order ODEs, Example 7.2.3, p.338–340; 연습문제 2.1.10, p.83"
    checked: original
    note: "쪽수는 2026년 12월 11일의 6.12판 PDF 로 확인했다. 출처는 (2)의 미분방정식을 차수 n 인 에르미트 방정식이라 부르고, 멱급수로 풀어 다항식인 해를 얻는다. 연습문제 2.1.10 은 n = 2 인 경우이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 항등식을 기호 계산으로 확인하고 라게르 생성함수의 증명을 직접 증명으로 바꾸었다. 지휘자가 진술·증명과 예시의 값을 다시 계산했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$\exp$는 [[exponential-function|지수함수]], 계승은 [[factorial-from-zero|0부터의 계승]], $0$부터의 급수는 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 것이다. 다항함수는 [[polynomial-function|다항함수]], 차수와 최고차계수는 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]], $f^{(n)}$은 [[higher-derivative|고계 도함수]]의 것이다. 가중 내적의 공간 $C_w(\mathbb{R})$과 그 내적 $\langle \cdot, \cdot \rangle_w$, 노름 $\lVert \cdot \rVert_w$, 라게르 다항식 $\operatorname{Lag}^{(\alpha)}_m$은 [[laguerre-polynomials|라게르 다항식]]의 것이고, $\int_{-\infty}^{\infty}$는 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 것이다. $n$은 $0$ 이상인 정수이고, 이 항목에서
$$
w(x) = \exp(-x^2) \qquad (x \in \mathbb{R})
$$
이다.

**에르미트 다항식.** 모든 실수 $x$에서 값이
$$
\begin{aligned}
&\operatorname{Hr}_n(x) \\
&\quad = \sum_{0 \le 2k \le n} \frac{(-1)^k\,n!}{k!\,(n - 2k)!}\,(2x)^{n-2k}
\end{aligned}
$$
인 다항함수 $\operatorname{Hr}_n$을 $n$번째 **에르미트 다항식**(Hermite polynomial)이라 한다. 합은 $0 \le 2k \le n$인 정수 $k$에 걸친다.

다음이 성립한다.

1. (차수와 대칭) $\operatorname{Hr}_n$은 차수가 $n$이고 최고차계수가 $2^n$이며, 모든 실수 $x$에서 $\operatorname{Hr}_n(-x) = (-1)^n \operatorname{Hr}_n(x)$이다. 처음 다섯은
   $$
   \begin{aligned}
   \operatorname{Hr}_0(x) &= 1, \\
   \operatorname{Hr}_1(x) &= 2x, \\
   \operatorname{Hr}_2(x) &= 4x^2 - 2, \\
   \operatorname{Hr}_3(x) &= 8x^3 - 12x, \\
   \operatorname{Hr}_4(x) &= 16x^4 - 48x^2 + 12
   \end{aligned}
   $$
   이다.
2. (**도함수, 점화식, 미분방정식**) $n \ge 1$이면 $\operatorname{Hr}_n' = 2n \operatorname{Hr}_{n-1}$이고 모든 실수 $x$에서
   $$
   \begin{aligned}
   &\operatorname{Hr}_{n+1}(x) \\
   &\quad = 2x \operatorname{Hr}_n(x) - 2n \operatorname{Hr}_{n-1}(x)
   \end{aligned}
   $$
   이다. $n \ge 0$이면 모든 실수 $x$에서
   $$
   \begin{gathered}
   \operatorname{Hr}_{n+1}(x) = 2x \operatorname{Hr}_n(x) - \operatorname{Hr}_n'(x), \\
   \operatorname{Hr}_n''(x) + 2n \operatorname{Hr}_n(x) = 2x \operatorname{Hr}_n'(x)
   \end{gathered}
   $$
   이다.
3. (**로드리그 공식**) $w$는 무한 번 미분가능하고 모든 실수 $x$에서
   $$
   w^{(n)}(x) = (-1)^n \operatorname{Hr}_n(x) \exp(-x^2)
   $$
   이다.
4. (다항함수와의 적분) 다항함수는 모두 $C_w(\mathbb{R})$에 들고, $p$가 다항함수이면 $p\,w$의 이상적분은 수렴하며
   $$
   \int_{-\infty}^{\infty} \operatorname{Hr}_n\,p\;w = \int_{-\infty}^{\infty} p^{(n)}\,w
   $$
   이다.
5. (**직교와 노름**) $p$가 영함수이거나 차수가 $n$보다 작은 다항함수이면 $\langle \operatorname{Hr}_n, p \rangle_w = 0$이고,
   $$
   \lVert \operatorname{Hr}_n \rVert_w^2 = 2^n\,n!\,\sqrt{\pi}
   $$
   이다. 거꾸로 차수가 $n$인 다항함수 $f$가 차수가 $n$보다 작은 모든 다항함수와 직교하면 $f = c \operatorname{Hr}_n$인 실수 $c$가 있다.
6. (노름의 급수) $0$ 이상인 모든 실수 $r$에서 $\sum_{n=0}^{\infty} \frac{r^n}{n!}\,\lVert \operatorname{Hr}_n \rVert_w$는 수렴한다.
7. (**라게르 다항식과의 관계**) $m$이 $0$ 이상인 정수이면 모든 실수 $x$에서
   $$
   \begin{aligned}
   &\operatorname{Hr}_{2m}(x) \\
   &\quad = (-1)^m 4^m\,m!\,\operatorname{Lag}^{(-1/2)}_m(x^2), \\
   &\operatorname{Hr}_{2m+1}(x) \\
   &\quad = (-1)^m 2^{2m+1}\,m!\;x \operatorname{Lag}^{(1/2)}_m(x^2)
   \end{aligned}
   $$
   이다.
:::

:::english
$\exp$ is the exponential function, factorials are those of the entry on factorials from zero, and series from $0$ those of the entry on series indexed from zero. Polynomial functions are those of the entry on polynomial functions, degree and leading coefficient those of the entry on coefficients and degree, and $f^{(n)}$ that of the entry on higher derivatives. The space $C_w(\mathbb{R})$ of a weighted inner product with its inner product $\langle \cdot, \cdot \rangle_w$ and norm $\lVert \cdot \rVert_w$, and the Laguerre polynomials $\operatorname{Lag}^{(\alpha)}_m$, are those of the entry on Laguerre polynomials, and $\int_{-\infty}^{\infty}$ is that of the entry on integrals improper at both ends. Here $n$ is an integer at least $0$, and in this entry
$$
w(x) = \exp(-x^2) \qquad (x \in \mathbb{R}) .
$$

**Hermite polynomials.** The polynomial function $\operatorname{Hr}_n$ whose value at every real $x$ is
$$
\begin{aligned}
&\operatorname{Hr}_n(x) \\
&\quad = \sum_{0 \le 2k \le n} \frac{(-1)^k\,n!}{k!\,(n - 2k)!}\,(2x)^{n-2k}
\end{aligned}
$$
is called the $n$th Hermite polynomial. The sum is over the integers $k$ with $0 \le 2k \le n$.

The following hold.

1. (Degree and symmetry) $\operatorname{Hr}_n$ has degree $n$ and leading coefficient $2^n$, and $\operatorname{Hr}_n(-x) = (-1)^n \operatorname{Hr}_n(x)$ for every real $x$. The first five are
   $$
   \begin{aligned}
   \operatorname{Hr}_0(x) &= 1, \\
   \operatorname{Hr}_1(x) &= 2x, \\
   \operatorname{Hr}_2(x) &= 4x^2 - 2, \\
   \operatorname{Hr}_3(x) &= 8x^3 - 12x, \\
   \operatorname{Hr}_4(x) &= 16x^4 - 48x^2 + 12 .
   \end{aligned}
   $$
2. (Derivative, recurrence, differential equation) If $n \ge 1$, then $\operatorname{Hr}_n' = 2n \operatorname{Hr}_{n-1}$, and for every real $x$
   $$
   \begin{aligned}
   &\operatorname{Hr}_{n+1}(x) \\
   &\quad = 2x \operatorname{Hr}_n(x) - 2n \operatorname{Hr}_{n-1}(x) .
   \end{aligned}
   $$
   If $n \ge 0$, then for every real $x$
   $$
   \begin{gathered}
   \operatorname{Hr}_{n+1}(x) = 2x \operatorname{Hr}_n(x) - \operatorname{Hr}_n'(x), \\
   \operatorname{Hr}_n''(x) + 2n \operatorname{Hr}_n(x) = 2x \operatorname{Hr}_n'(x) .
   \end{gathered}
   $$
3. (Rodrigues' formula) $w$ is infinitely differentiable, and for every real $x$
   $$
   w^{(n)}(x) = (-1)^n \operatorname{Hr}_n(x) \exp(-x^2) .
   $$
4. (Integral against a polynomial function) All polynomial functions belong to $C_w(\mathbb{R})$, and if $p$ is a polynomial function, then the improper integral of $p\,w$ converges and
   $$
   \int_{-\infty}^{\infty} \operatorname{Hr}_n\,p\;w = \int_{-\infty}^{\infty} p^{(n)}\,w .
   $$
5. (Orthogonality and norm) If $p$ is the zero function or a polynomial function of degree less than $n$, then $\langle \operatorname{Hr}_n, p \rangle_w = 0$, and
   $$
   \lVert \operatorname{Hr}_n \rVert_w^2 = 2^n\,n!\,\sqrt{\pi} .
   $$
   Conversely, if a polynomial function $f$ of degree $n$ is orthogonal to every polynomial function of degree less than $n$, then there is a real number $c$ with $f = c \operatorname{Hr}_n$.
6. (Series of the norms) For every real $r$ at least $0$, $\sum_{n=0}^{\infty} \frac{r^n}{n!}\,\lVert \operatorname{Hr}_n \rVert_w$ converges.
7. (Relation to Laguerre polynomials) If $m$ is an integer at least $0$, then for every real $x$
   $$
   \begin{aligned}
   &\operatorname{Hr}_{2m}(x) \\
   &\quad = (-1)^m 4^m\,m!\,\operatorname{Lag}^{(-1/2)}_m(x^2), \\
   &\operatorname{Hr}_{2m+1}(x) \\
   &\quad = (-1)^m 2^{2m+1}\,m!\;x \operatorname{Lag}^{(1/2)}_m(x^2) .
   \end{aligned}
   $$
:::

## 직관

$\exp(-x^2)$을 미분하면 $-2x \exp(-x^2)$이고, 몇 번을 미분해도 어떤 다항함수에 $\exp(-x^2)$을 곱한 꼴이 됩니다. 그 다항함수를 부호만 고른 것이 에르미트 다항식이고, (3)이 이것을 말합니다. 한 번 더 미분할 때 다항함수가 어떻게 바뀌는지를 적으면 (2)의 셋째 식입니다.

직교도 같은 데서 나옵니다. $\operatorname{Hr}_n w$가 부호를 빼면 $w$의 $n$계 도함수이므로, 다항함수 $p$를 곱해 적분하면 부분적분으로 미분이 모두 $p$로 옮겨 갑니다. 양 끝에서 $\exp(-x^2)$이 어떤 다항함수보다도 빠르게 줄어들어 경계의 항은 남지 않습니다.

가중치가 짝함수이므로 에르미트 다항식은 짝수 번째가 짝함수, 홀수 번째가 홀함수입니다. 짝함수인 다항함수는 $x^2$의 다항함수이고, $u = x^2$으로 치환하면 $\exp(-x^2)\,dx$에서 $u^{-1/2}\exp(-u)\,du$가 나옵니다. (7)에서 매개변수가 $-\frac{1}{2}$인 라게르 다항식이 나타나는 까닭입니다. 홀함수에서는 앞으로 빼낸 $x$가 제곱되어 $u$가 하나 더 붙고 매개변수는 $\frac{1}{2}$이 됩니다.

많은 책이 이 다항식을 $H_n$으로 쓰고, 이 사이트에서는 $H$가 여러 뜻으로 쓰이므로 $\operatorname{Hr}_n$으로 적습니다. 확률론의 책은 가중치 $\exp(-x^2/2)$에 맞춘 것을 에르미트 다항식이라 부르고 $He_n$으로 적기도 하는데, 눈금과 최고차계수가 다릅니다. 에르미트 행렬이나 에르미트 보간과는 이름만 같습니다.

## 성질의 증명

:::proof
$0 \le 2k \le n$일 때 $h^n_k = \frac{(-1)^k\,n!}{k!\,(n - 2k)!}$로 쓴다. $\operatorname{Hr}_n(x)$는 $h^n_k\,(2x)^{n-2k}$의 합이다.

**1의 증명.** 지수 $n - 2k$가 가장 큰 항은 $k = 0$인 $(2x)^n$이고 나머지 항의 차수는 $n$보다 작다. $n - 2k$와 $n$은 홀짝이 같으므로 $x$에 $-x$를 넣으면 모든 항에 $(-1)^n$이 곱해진다. 처음 다섯은 정의식을 계산한 것이다.

**2의 증명.** $n \ge 1$이라 하자. $2k = n$인 항은 상수이므로 도함수에는 $2k \le n - 1$인 항만 남고
$$
\begin{aligned}
&h^n_k \cdot 2(n - 2k)(2x)^{n-2k-1} \\
&\quad = 2n\,h^{n-1}_k\,(2x)^{n-1-2k}
\end{aligned}
$$
이다. 더하면 $\operatorname{Hr}_n' = 2n \operatorname{Hr}_{n-1}$이다.

다음으로 $2x \operatorname{Hr}_n(x) - 2n \operatorname{Hr}_{n-1}(x)$를 $(2x)^{n+1-2k}$의 합으로 쓴다. $0 \le 2k \le n + 1$인 $k$에서, 첫째 항이 주는 계수는 $2k \le n$이면 $h^n_k$이고 $2k = n + 1$이면 $0$이다. 어느 쪽이든
$$
\frac{(-1)^k\,n!}{k!\,(n + 1 - 2k)!}\,(n + 1 - 2k)
$$
과 같다. 둘째 항이 주는 계수는 $k \ge 1$이면
$$
\begin{aligned}
-2n\,h^{n-1}_{k-1} &= \frac{(-1)^k\,2\,n!}{(k - 1)!\,(n + 1 - 2k)!} \\
&= \frac{(-1)^k\,n!}{k!\,(n + 1 - 2k)!}\,2k
\end{aligned}
$$
이고 $k = 0$이면 $0$이므로 역시 마지막 식과 같다. 두 계수의 합은 $\frac{(-1)^k\,n!\,(n + 1)}{k!\,(n + 1 - 2k)!} = h^{n+1}_k$이다.

셋째 식은 $n \ge 1$이면 앞의 두 식을 합친 것이고, $n = 0$이면 $2x = 2x \cdot 1 - 0$이다. 미분방정식은 $n = 0$이면 분명하다. $n \ge 1$이면 셋째 식에 $n$ 대신 $n - 1$을 넣고 $2n$을 곱한다. $2n \operatorname{Hr}_{n-1} = \operatorname{Hr}_n'$이므로 $2n \operatorname{Hr}_n(x) = 2x \operatorname{Hr}_n'(x) - \operatorname{Hr}_n''(x)$이다.

**3의 증명.** [[chain-rule|연쇄 법칙]]에 의해 $w'(x) = -2x\,w(x)$이다. 따라서 곱의 미분법과 (2)의 셋째 식에 의해
$$
\begin{aligned}
&(\operatorname{Hr}_n w)'(x) \\
&\quad = \bigl(\operatorname{Hr}_n'(x) - 2x \operatorname{Hr}_n(x)\bigr)w(x) \\
&\quad = -\operatorname{Hr}_{n+1}(x)\,w(x) \qquad (\ast)
\end{aligned}
$$
이다. $w = \operatorname{Hr}_0 w$에서 시작해 $(\ast)$와 [[higher-derivative|고계 도함수]]의 (2), (1)로 귀납하면 모든 $n$에서 $w$는 $n$번 미분가능하고 $w^{(n)} = (-1)^n \operatorname{Hr}_n w$이다.

**4의 증명.** $k$를 $0$ 이상인 정수라 하자. $y \ge 0$이면 [[exponential-power-series|지수함수의 멱급수]]의 (3)에 의해 $\frac{y^k}{k!} \le \exp(y)$이다. $y = \frac{x^2}{2}$으로 두면 $x^{2k} \le 2^k k! \exp(x^2/2)$이고, $|x|^k \le 1 + x^{2k}$이므로 $K_k = 1 + 2^k k!$로 둘 때 모든 실수 $x$에서
$$
|x|^k \exp(-x^2) \le K_k \exp(-x^2/2) \;\; (\ast\ast)
$$
이다. 오른쪽의 이상적분은 [[gaussian-integral|가우스 적분]]의 (5)에 의해 수렴하므로, [[absolute-convergence-of-improper-integrals|이상적분의 절대수렴과 조건수렴]]의 (4)에 의해 $x^k w(x)$의 이상적분은 절대수렴한다. 다항함수와 $w$의 곱은 이런 함수의 일차결합이므로 그 이상적분이 수렴하고, 다항함수의 제곱도 다항함수이므로 다항함수는 모두 $C_w(\mathbb{R})$에 든다. 또 $\exp(x^2/2) \ge 1 + \frac{x^2}{2}$이므로 $(\ast\ast)$의 오른쪽은 $\infty$와 $-\infty$에서 $0$으로 수렴하고, 다항함수와 $w$의 곱도 그렇다.

등식은 $n$에 대한 귀납법으로 보인다. $n = 0$이면 두 쪽이 같다. $n \ge 1$이고 $n - 1$에서 모든 다항함수에 대하여 성립하면, $(\ast)$에 의해 $\operatorname{Hr}_n w = -(\operatorname{Hr}_{n-1} w)'$이고 $p \operatorname{Hr}_{n-1} w$는 양 끝에서 $0$으로 수렴하므로 [[properties-of-improper-integrals|이상적분의 성질]]의 (6)의 (ii)에 의해
$$
\begin{aligned}
\int_{-\infty}^{\infty} \operatorname{Hr}_n\,p\;w &= \int_{-\infty}^{\infty} \operatorname{Hr}_{n-1}\,p'\;w \\
&= \int_{-\infty}^{\infty} (p')^{(n-1)}\,w
\end{aligned}
$$
이다. [[higher-derivative|고계 도함수]]의 (4)에 의해 $(p')^{(n-1)} = p^{(n)}$이다.

**5의 증명.** $p$가 영함수이거나 차수가 $n$보다 작으면 $p^{(n)}$은 영함수이므로([[higher-derivative|고계 도함수]]의 (8)의 (ii)) (4)에 의해 적분은 $0$이다. $p = \operatorname{Hr}_n$이면 (1)에 의해 $p^{(n)}$은 값이 $2^n n!$인 상수함수이고, [[gaussian-integral|가우스 적분]]의 (5)에 의해 $\int_{-\infty}^{\infty} w = \sqrt{\pi}$이다.

$f$가 마지막 문장과 같다고 하자. $f$의 최고차계수를 $2^n$으로 나눈 수를 $c$로 두면 $h = f - c \operatorname{Hr}_n$은 영함수이거나 차수가 $n$보다 작다. $f$와 $\operatorname{Hr}_n$이 모두 $h$와 직교하므로 $\langle h, h \rangle_w = 0$이고, 내적의 조건에 의해 $h$는 영함수이다.

**6의 증명.** $r = 0$이면 $n \ge 1$인 항이 모두 $0$이다. $r > 0$이라 하고 $a_n = \frac{r^n}{n!}\lVert \operatorname{Hr}_n \rVert_w$로 두면 (5)에 의해 $a_n > 0$이고
$$
\frac{a_{n+1}}{a_n} = \frac{r}{n + 1}\sqrt{2(n + 1)} = \frac{\sqrt{2}\,r}{\sqrt{n + 1}}
$$
이다. 이것은 $0$으로 수렴하므로 [[ratio-test-for-series|급수의 비 판정법]]의 (2)에 의해 급수가 수렴한다.

**7의 증명.** [[rising-factorial|올림 계승]]의 (4)에 $a = 1$과 $a = 2$를 넣고 $1^{\overline{j}} = j!$을 쓰면, $0$ 이상인 정수 $j$에서
$$
\begin{aligned}
(2j)! &= 1^{\overline{2j}} = 4^j\,j!\,\Bigl(\frac{1}{2}\Bigr)^{\overline{j}}, \\
(2j + 1)! &= 2^{\overline{2j}} = 4^j\,j!\,\Bigl(\frac{3}{2}\Bigr)^{\overline{j}}
\end{aligned}
$$
이다. 둘째 줄의 첫 등식은 $1^{\overline{2j+1}} = 1 \cdot 2^{\overline{2j}}$이다. $0 \le j \le m$이라 하자. 올림 계승의 (1)에 의해 $a^{\overline{m}} = a^{\overline{j}}\,(a + j)^{\overline{m-j}}$이므로
$$
\begin{aligned}
\frac{(2m)!}{(2j)!} &= 4^{m-j}\,\frac{m!}{j!}\,\Bigl(j + \frac{1}{2}\Bigr)^{\overline{m-j}}, \\
\frac{(2m + 1)!}{(2j + 1)!} &= 4^{m-j}\,\frac{m!}{j!}\,\Bigl(j + \frac{3}{2}\Bigr)^{\overline{m-j}}
\end{aligned}
$$
이다.

$\operatorname{Hr}_{2m}$에서 $k = m - j$인 항은
$$
\begin{aligned}
&\frac{(-1)^{m-j}\,(2m)!}{(m - j)!\,(2j)!}\,4^j x^{2j} \\
&\quad = (-1)^m 4^m\,m! \\
&\qquad \cdot (-1)^j\,\frac{(j + \frac{1}{2})^{\overline{m-j}}}{(m - j)!\,j!}\,(x^2)^j
\end{aligned}
$$
이다. 둘째 인수는 $\operatorname{Lag}^{(-1/2)}_m(x^2)$의 $j$번째 항이다. $\operatorname{Hr}_{2m+1}$에서 $k = m - j$인 항은
$$
\begin{aligned}
&\frac{(-1)^{m-j}\,(2m + 1)!}{(m - j)!\,(2j + 1)!}\,2^{2j+1} x^{2j+1} \\
&\quad = (-1)^m 2^{2m+1}\,m!\;x \\
&\qquad \cdot (-1)^j\,\frac{(j + \frac{3}{2})^{\overline{m-j}}}{(m - j)!\,j!}\,(x^2)^j
\end{aligned}
$$
이고, 둘째 인수는 $\operatorname{Lag}^{(1/2)}_m(x^2)$의 $j$번째 항이다. $j$에 대하여 더하면 (7)이다.
:::

## 예시와 반례

:::example[거듭제곱을 에르미트 다항식으로]
$\operatorname{Hr}_3(x) = 8x^3 - 12x$이고 $\operatorname{Hr}_1(x) = 2x$이므로
$$
x^3 = \frac{1}{8}\bigl(\operatorname{Hr}_3(x) + 6 \operatorname{Hr}_1(x)\bigr)
$$
입니다. (5)를 쓰면 $\int_{-\infty}^{\infty} x^6 \exp(-x^2)\,dx$는 $x^3$의 노름의 제곱이고
$$
\begin{aligned}
&\frac{1}{64}\bigl(\lVert \operatorname{Hr}_3 \rVert_w^2 + 36\,\lVert \operatorname{Hr}_1 \rVert_w^2\bigr) \\
&\quad = \frac{1}{64}(48 + 72)\sqrt{\pi} = \frac{15}{8}\sqrt{\pi}
\end{aligned}
$$
입니다.
:::

:::example[m = 1 에서 라게르 다항식과 맞추어 보기]
$\operatorname{Lag}^{(-1/2)}_1(u) = \frac{1}{2} - u$이므로 (7)의 첫 식은 $-4\bigl(\frac{1}{2} - x^2\bigr) = 4x^2 - 2$를 줍니다. $\operatorname{Lag}^{(1/2)}_1(u) = \frac{3}{2} - u$이므로 둘째 식은 $-8x\bigl(\frac{3}{2} - x^2\bigr) = 8x^3 - 12x$를 줍니다. 둘 다 (1)의 목록과 같습니다.
:::

:::counterexample[가중치의 눈금을 바꾸면 깨지는 직교]
가중치를 $\exp(-x^2/2)$로 바꾸면 $\operatorname{Hr}_2$는 상수와 직교하지 않습니다. $\int_{-\infty}^{\infty} \exp(-x^2/2)\,dx$와 $\int_{-\infty}^{\infty} x^2 \exp(-x^2/2)\,dx$가 모두 $\sqrt{2\pi}$이므로
$$
\begin{aligned}
&\int_{-\infty}^{\infty} (4x^2 - 2)\exp(-x^2/2)\,dx \\
&\quad = 2\sqrt{2\pi} \ne 0
\end{aligned}
$$
입니다. 이 가중치의 직교다항식은 눈금을 바꾼 $2^{-n/2}\operatorname{Hr}_n(x/\sqrt{2})$이고, 최고차계수는 $1$입니다. $n = 2$이면 $x^2 - 1$입니다. 확률론의 책이나 Mathlib 이 에르미트 다항식이라 부르는 것이 이것입니다.
:::

## 확인 질문

:::check[0 에서의 값]
$\operatorname{Hr}_n(0)$을 구하십시오.

**답.** 정의식에 $x = 0$을 넣으면 지수 $n - 2k$가 $0$인 항만 남습니다. $n$이 홀수이면 그런 항이 없으므로 $0$이고, $n = 2m$이면 $k = m$인 항에서 $\operatorname{Hr}_{2m}(0) = (-1)^m \frac{(2m)!}{m!}$입니다. $m = 2$이면 $\frac{24}{2} = 12$로 (1)의 목록과 맞습니다.
:::

:::check[다섯째 다항식]
점화식으로 $\operatorname{Hr}_5$를 구하십시오.

**답.** (2)에 $n = 4$를 넣으면
$$
\begin{aligned}
\operatorname{Hr}_5(x) &= 2x(16x^4 - 48x^2 + 12) \\
&\quad - 8(8x^3 - 12x) \\
&= 32x^5 - 160x^3 + 120x
\end{aligned}
$$
입니다. 도함수가 $160x^4 - 480x^2 + 120 = 10 \operatorname{Hr}_4(x)$이므로 도함수의 식과도 맞습니다.
:::
