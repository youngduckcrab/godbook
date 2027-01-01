---
title: 야코비 다항식의 미분방정식과 전개
title_en: The Differential Equation of the Jacobi Polynomials and Expansions
aliases: ["야코비 미분방정식", "Jacobi differential equation", "야코비 전개", "Jacobi expansion", "야코비 다항식의 초기하 표현"]
kind: theorem
field: special-functions
msc: ["33C45", "33C05", "42C05"]
level: undergrad
summary: "야코비 다항식이 만족하는 이계 선형 미분방정식을 구하고, 그 방정식의 다항식인 해는 야코비 다항식의 상수배뿐임을 증명한다. 야코비 다항식을 끝나는 초기하급수로 적고, 닫힌구간의 연속함수를 야코비 다항식으로 전개한 부분합이 가중 평균제곱의 뜻으로 수렴한다는 것과 파스발 등식을 얻는다."
requires: [interval, continuous-function, real-power, natural-logarithm, factorial-from-zero, series-indexed-from-zero, rising-factorial, polynomial-function, coefficients-of-polynomial-function, higher-derivative, derivative-rules, chain-rule, norm-in-inner-product-space, orthogonal-vectors, orthonormal-list, weight-function, orthogonal-polynomials, legendre-polynomials, chebyshev-polynomials, hypergeometric-series, jacobi-polynomials]
proof: full
sources:
  - ref: koornwinder-orthogonal-polynomials
    loc: "4.1절 Jacobi polynomials, 식 (4.2)–(4.5), p.7; 3.1절의 5번과 6번 항목, p.4"
    checked: original
    note: "(1)의 첫 방정식은 식 (4.3)이고 (2)는 식 (4.2)이다. 출처는 (4.3)이 이동 연산자의 두 식 (4.4), (4.5)로 쪼개진다고 적으며, 이 항목은 그 두 식에 해당하는 야코비 다항식의 (3)을 합쳐 (1)을 얻는다. (3)은 최고차계수를 비교해 증명한다. (4)에 대하여 출처는 받침이 유계인 직교측도에서 다항식이 L² 에서 조밀하다는 일반 사실을 문헌을 가리키며 적고, 이 항목은 연속함수에 대하여 직교다항식의 수렴 정리를 쓴다."
  - ref: petronilho-orthogonal-polynomials
    loc: "9장 연습문제 12, p.140"
    checked: original
    note: "연습문제는 (2)의 초기하급수로 쓴 꼴을 보이라고 한다."
  - ref: lebl-diffyqs
    loc: "연습문제 7.2.6 (Chebyshev's equation of order p), p.341"
    checked: original
    note: "쪽수는 2026년 12월 11일의 6.12판 PDF 로 확인했다. 예시 '체비쇼프 다항식의 방정식과 초기하 꼴'의 방정식이다. 연습문제는 그것을 멱급수로 풀고 다항식인 해가 있는 p 를 찾으라고 한다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
야코비 다항식 $\operatorname{Jcb}^{(\alpha,\beta)}_n$과 $(-1, 1)$ 위의 함수 $w_{\alpha,\beta}$는 [[jacobi-polynomials|야코비 다항식]]의 것이다. 올림 계승 $a^{\overline{n}}$은 [[rising-factorial|올림 계승]], ${}_2F_1$은 [[hypergeometric-series|초기하급수]], $0$부터의 급수는 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 것이다. 다항함수는 [[polynomial-function|다항함수]], 차수는 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]], 이계도함수 $y''$은 [[higher-derivative|고계 도함수]]의 것이다. 가중 내적 $\langle \cdot, \cdot \rangle_w$와 노름 $\lVert \cdot \rVert_w$, 공간 $C([-1, 1], \mathbb{R})$은 [[weight-function|가중치 함수와 가중 내적]]의 것이다. $\alpha$와 $\beta$는 $-1$보다 큰 실수이고 $n$은 $0$ 이상인 정수이다.
$$
\lambda_n = n\,(n + \alpha + \beta + 1)
$$
로 둔다. 다음이 성립한다.

1. (**미분방정식**) $y = \operatorname{Jcb}^{(\alpha,\beta)}_n$이면 모든 실수 $x$에서
   $$
   \begin{aligned}
   &(1 - x^2)\,y''(x) \\
   &\quad + \bigl(\beta - \alpha - (\alpha + \beta + 2)x\bigr)\,y'(x) \\
   &\quad + \lambda_n\,y(x) = 0
   \end{aligned}
   $$
   이다. 또 $(-1, 1)$의 모든 $x$에서
   $$
   \begin{aligned}
   &\bigl(w_{\alpha+1,\beta+1}\,y'\bigr)'(x) \\
   &\quad = -\lambda_n\,w_{\alpha,\beta}(x)\,y(x)
   \end{aligned}
   $$
   이다.
2. (**초기하급수로 적기**) 모든 실수 $x$에서
   $$
   \begin{aligned}
   &\operatorname{Jcb}^{(\alpha,\beta)}_n(x) = \frac{(\alpha + 1)^{\overline{n}}}{n!} \\
   &\quad \cdot {}_2F_1\Bigl(-n, n + \alpha + \beta + 1; \\
   &\qquad\qquad \alpha + 1; \frac{1 - x}{2}\Bigr)
   \end{aligned}
   $$
   이다.
3. (**다항식인 해**) $\lambda$를 실수라 하자. 영함수가 아닌 다항함수 $f$가 모든 실수 $x$에서
   $$
   \begin{aligned}
   &(1 - x^2)\,f''(x) \\
   &\quad + \bigl(\beta - \alpha - (\alpha + \beta + 2)x\bigr)\,f'(x) \\
   &\quad + \lambda\,f(x) = 0
   \end{aligned}
   $$
   을 만족하면, $f$의 차수를 $n$이라 할 때 $\lambda = \lambda_n$이고
   $$
   f = \frac{f(1)}{\operatorname{Jcb}^{(\alpha,\beta)}_n(1)}\,\operatorname{Jcb}^{(\alpha,\beta)}_n
   $$
   이다. 또 $\lambda_0 < \lambda_1 < \lambda_2 < \cdots$이다. 따라서 $\lambda = \lambda_n$인 방정식의 다항식인 해는 $\operatorname{Jcb}^{(\alpha,\beta)}_n$의 실수배가 전부이다.
4. (**야코비 전개**) $w = w_{\alpha,\beta}$라 하고, $f \in C([-1, 1], \mathbb{R})$과 $0$ 이상인 정수 $N$에 대하여
   $$
   \begin{aligned}
   c_n &= \frac{\langle f, \operatorname{Jcb}^{(\alpha,\beta)}_n \rangle_w}{\lVert \operatorname{Jcb}^{(\alpha,\beta)}_n \rVert_w^2}, \\
   S_N f &= \sum_{n=0}^{N} c_n \operatorname{Jcb}^{(\alpha,\beta)}_n
   \end{aligned}
   $$
   으로 둔다. $N$이 커질 때 $\lVert f - S_N f \rVert_w$는 $0$으로 수렴하고
   $$
   \lVert f \rVert_w^2 = \sum_{n=0}^{\infty} c_n^2\,\lVert \operatorname{Jcb}^{(\alpha,\beta)}_n \rVert_w^2
   $$
   이다. 특히 모든 $n$에서 $c_n = 0$이면 $f$는 영함수이다.
:::

:::english
The Jacobi polynomials $\operatorname{Jcb}^{(\alpha,\beta)}_n$ and the function $w_{\alpha,\beta}$ on $(-1, 1)$ are those of the entry on Jacobi polynomials. The rising factorial $a^{\overline{n}}$ is that of the entry with that name, ${}_2F_1$ that of the entry on the hypergeometric series, and series from $0$ are those of the entry on series indexed from zero. Polynomial functions are those of the entry on polynomial functions, degree that of the entry on coefficients and degree, and the second derivative $y''$ that of the entry on higher derivatives. The weighted inner product $\langle \cdot, \cdot \rangle_w$, its norm $\lVert \cdot \rVert_w$ and the space $C([-1, 1], \mathbb{R})$ are those of the entry on weight functions and weighted inner products. Here $\alpha$ and $\beta$ are real numbers greater than $-1$ and $n$ is an integer at least $0$. We put
$$
\lambda_n = n\,(n + \alpha + \beta + 1) .
$$
The following hold.

1. (Differential equation) If $y = \operatorname{Jcb}^{(\alpha,\beta)}_n$, then for every real $x$
   $$
   \begin{aligned}
   &(1 - x^2)\,y''(x) \\
   &\quad + \bigl(\beta - \alpha - (\alpha + \beta + 2)x\bigr)\,y'(x) \\
   &\quad + \lambda_n\,y(x) = 0 .
   \end{aligned}
   $$
   Also, for every $x$ in $(-1, 1)$
   $$
   \begin{aligned}
   &\bigl(w_{\alpha+1,\beta+1}\,y'\bigr)'(x) \\
   &\quad = -\lambda_n\,w_{\alpha,\beta}(x)\,y(x) .
   \end{aligned}
   $$
2. (Expression by the hypergeometric series) For every real $x$
   $$
   \begin{aligned}
   &\operatorname{Jcb}^{(\alpha,\beta)}_n(x) = \frac{(\alpha + 1)^{\overline{n}}}{n!} \\
   &\quad \cdot {}_2F_1\Bigl(-n, n + \alpha + \beta + 1; \\
   &\qquad\qquad \alpha + 1; \frac{1 - x}{2}\Bigr) .
   \end{aligned}
   $$
3. (Polynomial solutions) Let $\lambda$ be a real number. If a polynomial function $f$ other than the zero function satisfies
   $$
   \begin{aligned}
   &(1 - x^2)\,f''(x) \\
   &\quad + \bigl(\beta - \alpha - (\alpha + \beta + 2)x\bigr)\,f'(x) \\
   &\quad + \lambda\,f(x) = 0
   \end{aligned}
   $$
   for every real $x$, then, writing $n$ for the degree of $f$, we have $\lambda = \lambda_n$ and
   $$
   f = \frac{f(1)}{\operatorname{Jcb}^{(\alpha,\beta)}_n(1)}\,\operatorname{Jcb}^{(\alpha,\beta)}_n .
   $$
   Moreover $\lambda_0 < \lambda_1 < \lambda_2 < \cdots$. Hence the polynomial solutions of the equation with $\lambda = \lambda_n$ are exactly the real multiples of $\operatorname{Jcb}^{(\alpha,\beta)}_n$.
4. (Jacobi expansion) Put $w = w_{\alpha,\beta}$, and for $f \in C([-1, 1], \mathbb{R})$ and an integer $N$ at least $0$ put
   $$
   \begin{aligned}
   c_n &= \frac{\langle f, \operatorname{Jcb}^{(\alpha,\beta)}_n \rangle_w}{\lVert \operatorname{Jcb}^{(\alpha,\beta)}_n \rVert_w^2}, \\
   S_N f &= \sum_{n=0}^{N} c_n \operatorname{Jcb}^{(\alpha,\beta)}_n .
   \end{aligned}
   $$
   As $N$ grows, $\lVert f - S_N f \rVert_w$ converges to $0$, and
   $$
   \lVert f \rVert_w^2 = \sum_{n=0}^{\infty} c_n^2\,\lVert \operatorname{Jcb}^{(\alpha,\beta)}_n \rVert_w^2 .
   $$
   In particular, if $c_n = 0$ for every $n$, then $f$ is the zero function.
:::

## 직관

야코비 다항식에는 서로 반대로 가는 두 식이 있습니다. 미분하면 차수가 하나 내려가고 매개변수가 하나씩 올라갑니다. 올림 관계는 차수를 하나 올리고 매개변수를 하나씩 내립니다. 둘을 이어서 하면 차수도 매개변수도 제자리로 돌아오고, 남는 것은 상수배뿐입니다. 이 사실을 식으로 적은 것이 (1)의 미분방정식입니다.

방정식의 왼쪽에서 $\lambda_n y$를 뺀 부분은 다항함수를 차수가 늘지 않는 다항함수로 보냅니다. 그래서 행렬로 적으면 삼각행렬이 되고, 대각선에 놓이는 수가 $-\lambda_0, -\lambda_1, -\lambda_2, \dots$입니다. 이 수들이 서로 다르므로 차수마다 해가 상수배를 빼고 하나씩만 나옵니다. (3)의 증명은 이것을 최고차계수만으로 말한 것입니다.

$x = 1 - 2t$로 바꾸면 (1)의 방정식은 매개변수가 $-n$, $n + \alpha + \beta + 1$, $\alpha + 1$인 [[hypergeometric-equation-at-zero|초기하 방정식]]이 됩니다. 구간의 두 끝 $x = 1$과 $x = -1$은 $t = 0$과 $t = 1$로 옮겨 갑니다. 첫 매개변수가 $0$ 이하의 정수라 급수가 도중에 끝나고, 그래서 해가 다항식입니다.

(4)에서 구간이 유계이고 닫혀 있으므로 라게르나 에르미트 다항식과 달리 바이어슈트라스 근사 정리를 바로 쓸 수 있습니다. 직교다항식의 수렴 정리가 이미 그 일을 해 두었습니다.

## 증명

:::idea
(1)은 야코비 다항식의 도함수의 식을 올림 관계에 넣은 것이고, (2)는 계수를 비교하는 것이다. (3)은 방정식의 최고차계수에서 차수와 $\lambda$의 관계를 읽고, 알맞은 상수배를 빼서 차수를 낮춘다. (4)는 직교다항식의 일반 정리를 정규화만 바꾸어 쓴다.
:::

:::hint
$n \ge 1$이면 $\operatorname{Jcb}^{(\alpha+1,\beta+1)}_{n-1}$은 $y'$의 상수배이다. 올림 관계의 $q$를 $y'$으로 바꾸어 보라.
:::

:::hint
$f$의 차수가 $m$일 때 방정식의 왼쪽에서 $x^m$의 계수는 무엇인가? $x^{m+1}$은 나타나는가?
:::

:::proof
**1단계: (1).** $n = 0$이면 $y$는 값이 $1$인 상수함수이고 $\lambda_0 = 0$이므로 두 식의 양쪽이 모두 $0$이다. $n \ge 1$이라 하고 $q = \operatorname{Jcb}^{(\alpha+1,\beta+1)}_{n-1}$이라 하자. [[jacobi-polynomials|야코비 다항식]]의 (3)에 의해 $y' = \frac{n + \alpha + \beta + 1}{2}\,q$이다. 같은 (3)의 첫 식에 $\frac{n + \alpha + \beta + 1}{2}$을 곱하면
$$
\begin{aligned}
&(1 - x^2)\,y''(x) \\
&\quad + \bigl(\beta - \alpha - (\alpha + \beta + 2)x\bigr)\,y'(x) \\
&\; = -n(n + \alpha + \beta + 1)\,y(x)
\end{aligned}
$$
이고, 이것이 첫 식이다. $(-1, 1)$에서
$$
\begin{aligned}
&(w_{\alpha+1,\beta+1})'(x) \\
&\quad = w_{\alpha,\beta}(x)\bigl(-(\alpha + 1)(1 + x) \\
&\qquad\qquad + (\beta + 1)(1 - x)\bigr) \\
&\quad = w_{\alpha,\beta}(x)\bigl(\beta - \alpha - (\alpha + \beta + 2)x\bigr)
\end{aligned}
$$
이고 $w_{\alpha+1,\beta+1}(x) = (1 - x^2)\,w_{\alpha,\beta}(x)$이므로, 첫 식에 $w_{\alpha,\beta}(x)$를 곱한 것이 둘째 식이다.

**2단계: (2).** $t = \frac{1 - x}{2}$로 두면 $\frac{x - 1}{2} = -t$이므로 야코비 다항식의 정의에 의해
$$
\begin{aligned}
&\operatorname{Jcb}^{(\alpha,\beta)}_n(x) \\
&\quad = \sum_{k=0}^{n} (-1)^k\,\frac{(\alpha + k + 1)^{\overline{n-k}}}{(n - k)!} \\
&\qquad \cdot \frac{(n + \alpha + \beta + 1)^{\overline{k}}}{k!}\,t^k
\end{aligned}
$$
이다. $0 \le k \le n$이면 [[rising-factorial|올림 계승]]의 (1)과 (3)에 의해
$$
\begin{aligned}
(\alpha + 1)^{\overline{n}} &= (\alpha + 1)^{\overline{k}}\,(\alpha + k + 1)^{\overline{n-k}}, \\
(-n)^{\overline{k}} &= (-1)^k\,\frac{n!}{(n - k)!}
\end{aligned}
$$
이다. $\alpha + 1 > 0$이므로 $(\alpha + 1)^{\overline{k}} > 0$이고,
$$
\begin{aligned}
&(-1)^k\,\frac{(\alpha + k + 1)^{\overline{n-k}}}{(n - k)!} \\
&\quad = \frac{(\alpha + 1)^{\overline{n}}}{n!} \cdot \frac{(-n)^{\overline{k}}}{(\alpha + 1)^{\overline{k}}}
\end{aligned}
$$
이다. 이것을 넣으면 위의 합은 $\frac{(\alpha + 1)^{\overline{n}}}{n!}$에 매개변수가 $-n$, $n + \alpha + \beta + 1$, $\alpha + 1$인 초기하급수의 $n$번째까지의 부분합을 곱한 것이다. [[hypergeometric-series|초기하급수]]의 (1)의 (i)에 의해 그 뒤의 항은 모두 $0$이고 이 급수는 모든 $t$에서 수렴하므로 (2)를 얻는다.

**3단계: (3).** $n \ge 0$이면
$$
\lambda_{n+1} - \lambda_n = 2n + \alpha + \beta + 2 > 0
$$
이므로 $\lambda_0 < \lambda_1 < \lambda_2 < \cdots$이다.

$f$가 영함수가 아닌 다항함수이고 $\lambda$의 방정식을 만족한다고 하자. $f$의 차수를 $n$, 최고차계수를 $c \ne 0$이라 하자. 방정식의 왼쪽은 차수가 $n$ 이하인 다항함수이거나 영함수이고, $x^n$의 계수는
$$
\begin{aligned}
&-n(n - 1)c - (\alpha + \beta + 2)nc + \lambda c \\
&\quad = (\lambda - \lambda_n)\,c
\end{aligned}
$$
이다. 이 값이 $0$이므로 $\lambda = \lambda_n$이다.

$y = \operatorname{Jcb}^{(\alpha,\beta)}_n$의 최고차계수를 $\kappa$라 하면 $\kappa > 0$이다(야코비 다항식의 (1)). $g = f - \frac{c}{\kappa}\,y$로 두자. 방정식은 선형이고 (1)에 의해 $y$도 $\lambda_n$의 방정식을 만족하므로 $g$도 그렇다. $g$가 영함수가 아니라면 차수 $m$은 $n$보다 작은데, 앞의 결과를 $g$에 쓰면 $\lambda_n = \lambda_m$이 되어 $\lambda_m < \lambda_n$과 모순이다. 따라서 $f = \frac{c}{\kappa}\,y$이다. 야코비 다항식의 (1)에 의해 $y(1) = \frac{(\alpha + 1)^{\overline{n}}}{n!} > 0$이므로 $x = 1$을 넣어 $\frac{c}{\kappa} = \frac{f(1)}{y(1)}$을 얻는다.

끝으로 $\lambda = \lambda_n$인 방정식의 영함수가 아닌 다항식인 해의 차수를 $m$이라 하면 $\lambda_m = \lambda_n$이므로 $m = n$이고, 해는 $y$의 실수배이다. 거꾸로 $y$의 실수배는 모두 해이다.

**4단계: (4).** 야코비 다항식의 (5)에 의해 $w = w_{\alpha,\beta}$는 가중치 함수이고, (6)에 의해 $w$의 최고차계수가 $1$인 $n$번째 직교다항식 $p_n$에 대하여 $\operatorname{Jcb}^{(\alpha,\beta)}_n = \kappa_n p_n$인 양수 $\kappa_n$이 있다. 따라서
$$
c_n \operatorname{Jcb}^{(\alpha,\beta)}_n = \frac{\langle f, p_n \rangle_w}{\lVert p_n \rVert_w^2}\,p_n
$$
이고, $S_N f$는 [[orthogonal-polynomials|직교다항식]]의 (5)의 것과 같다. 그 항목의 (6)에 의해 $\lVert f - S_N f \rVert_w$는 $0$으로 수렴한다. 그 (5)의 (ii)에 의해 $f - S_N f$는 $S_N f$와 직교하므로, [[orthogonal-vectors|직교]]의 (5)와 [[orthonormal-list|직교하는 열과 정규직교 열]]의 (3)에 의해
$$
\begin{aligned}
\lVert f \rVert_w^2 &= \sum_{n=0}^{N} c_n^2\,\lVert \operatorname{Jcb}^{(\alpha,\beta)}_n \rVert_w^2 \\
&\quad + \lVert f - S_N f \rVert_w^2
\end{aligned}
$$
이다. $N$을 키우면 파스발 등식을 얻는다. 모든 $c_n$이 $0$이면 $\lVert f \rVert_w = 0$이므로 $f$는 영함수이다.
:::

## 예시와 반례

:::example[차수가 1 인 경우의 확인]
$y(x) = \operatorname{Jcb}^{(\alpha,\beta)}_1(x) = \alpha + 1 + (\alpha + \beta + 2)\,\frac{x - 1}{2}$이고 $\lambda_1 = \alpha + \beta + 2$입니다. $y'' = 0$이고 $y' = \frac{\lambda_1}{2}$이므로 (1)의 첫 방정식의 왼쪽은
$$
\begin{aligned}
&\frac{\lambda_1}{2}\bigl(\beta - \alpha - \lambda_1 x\bigr) \\
&\quad + \frac{\lambda_1}{2}\bigl(2\alpha + 2 + \lambda_1(x - 1)\bigr) \\
&= \frac{\lambda_1}{2}\bigl(\alpha + \beta + 2 - \lambda_1\bigr) = 0
\end{aligned}
$$
입니다.
:::

:::example[체비쇼프 다항식의 방정식과 초기하 꼴]
$\alpha = \beta = -\frac{1}{2}$이면 $\lambda_n = n^2$이고, [[chebyshev-polynomials|체비쇼프 다항식]] $\operatorname{Cheb}_n$은 야코비 다항식의 상수배이므로(야코비 다항식의 (8)) $y = \operatorname{Cheb}_n$은
$$
(1 - x^2)\,y''(x) - x\,y'(x) + n^2\,y(x) = 0
$$
을 만족합니다. $\operatorname{Cheb}_n(1) = 1$이므로 (2)에서
$$
\operatorname{Cheb}_n(x) = {}_2F_1\Bigl(-n, n; \frac{1}{2}; \frac{1 - x}{2}\Bigr)
$$
입니다. $n = 2$이고 $t = \frac{1 - x}{2}$이면 오른쪽은 $1 - 8t + 8t^2 = 2x^2 - 1$입니다.
:::

:::example[유계가 아닌 가중치에서 꺾인 함수의 전개]
$\alpha = \beta = -\frac{1}{2}$이고 $f(x) = |x|$라 합시다. 가중치 $\frac{1}{\sqrt{1 - x^2}}$은 두 끝에서 유계가 아니지만 (4)를 쓸 수 있습니다. 상수배는 $c_n \operatorname{Jcb}^{(\alpha,\beta)}_n$을 바꾸지 않으므로 체비쇼프 다항식으로 계산합니다. $x = \cos\theta$로 치환하면
$$
\begin{aligned}
\int_0^\pi |\cos\theta|\,d\theta &= 2, \\
\int_0^\pi |\cos\theta|\cos(2\theta)\,d\theta &= \frac{2}{3}
\end{aligned}
$$
이고, $\operatorname{Cheb}_0$과 $\operatorname{Cheb}_2$의 노름의 제곱은 $\pi$와 $\frac{\pi}{2}$입니다. $|x|$는 짝함수라 $n = 1$의 계수는 $0$이므로
$$
S_2 f(x) = \frac{2}{\pi} + \frac{4}{3\pi}(2x^2 - 1)
$$
입니다. 파스발 등식의 왼쪽은 $\int_0^\pi (\cos\theta)^2\,d\theta = \frac{\pi}{2} = 1.5707\ldots$이고, 오른쪽의 처음 세 항의 합은 $\frac{4}{\pi} + \frac{8}{9\pi} = 1.5561\ldots$입니다.
:::

:::counterexample[다항식이 아닌 해]
(3)에서 다항식이라는 조건을 빼면 상수배가 아닌 해가 있습니다. $\alpha = \beta = 0$이고 $n = 0$이면 방정식은 $(1 - x^2)\,y'' - 2x\,y' = 0$, 곧 $\bigl((1 - x^2)\,y'\bigr)' = 0$입니다. $(-1, 1)$에서
$$
y(x) = \ln\frac{1 + x}{1 - x}
$$
로 두면 $y'(x) = \frac{2}{1 - x^2}$이므로 $(1 - x^2)\,y'(x) = 2$는 상수이고, $y$는 해입니다. 하지만 $y$는 상수함수가 아니며 $x$가 $1$에 가까워질 때 한없이 커집니다.
:::

## 확인 질문

:::check[오른쪽 끝점에서의 미분계수]
$\operatorname{Leg}_n'(1)$을 미분방정식만으로 구하십시오.

**답.** $\alpha = \beta = 0$이면 $\operatorname{Jcb}^{(0,0)}_n = \operatorname{Leg}_n$이고([[legendre-polynomials|르장드르 다항식]]) $\lambda_n = n(n + 1)$입니다. (1)에 $x = 1$을 넣으면 $y''$의 항이 사라져 $-2\operatorname{Leg}_n'(1) + n(n + 1)\operatorname{Leg}_n(1) = 0$입니다. $\operatorname{Leg}_n(1) = 1$이므로 $\operatorname{Leg}_n'(1) = \frac{n(n + 1)}{2}$입니다. $n = 2$이면 $\operatorname{Leg}_2'(x) = 3x$라 $3$이고 식과 맞습니다.
:::

:::check[다항식인 해가 없는 수]
$\alpha = \beta = 0$일 때 방정식 $(1 - x^2)\,f'' - 2x\,f' + 3f = 0$을 만족하는 다항함수 $f$를 모두 구하십시오.

**답.** 영함수뿐입니다. (3)에 의해 영함수가 아닌 다항식인 해가 있으려면 $3$이 $\lambda_n = n(n + 1)$ 가운데 하나여야 합니다. $\lambda_1 = 2$이고 $\lambda_2 = 6$이며 $\lambda_n$은 순증가하므로 $3$은 그 값이 아닙니다.
:::

:::check[두 매개변수의 합이 −1 인 경우]
$\alpha + \beta = -1$이면 $\lambda_n = n^2$입니다. $n = 0$일 때에도 (3)의 결론이 성립하는지 설명하십시오.

**답.** 성립합니다. 영함수가 아닌 다항식인 해의 차수를 $m$이라 하면 $\lambda_m = m^2 = 0$이므로 $m = 0$이고, 해는 상수함수, 곧 $\operatorname{Jcb}^{(\alpha,\beta)}_0$의 실수배입니다.
:::
