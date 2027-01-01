---
title: 야코비 다항식
title_en: Jacobi Polynomials
aliases: ["Jacobi polynomials"]
kind: definition
field: special-functions
msc: ["33C45", "42C05"]
level: undergrad
summary: "구간 (−1, 1) 에서 (1 − x) 의 α 제곱과 (1 + x) 의 β 제곱의 곱을 가중치로 하는 직교다항식을, 올림 계승으로 적은 계수로 정의한다. 매개변수를 하나씩 내리고 차수를 하나 올리는 관계식에서 로드리그 공식과 직교, 노름의 값을 얻고, 르장드르 다항식과 체비쇼프 다항식이 그 특별한 경우라는 것을 증명한다."
requires: [interval, real-power, factorial-from-zero, series-indexed-from-zero, mathematical-induction, rising-factorial, polynomial-function, product-of-polynomial-functions, coefficients-of-polynomial-function, derivative-rules, chain-rule, higher-derivative, finite-sums-of-functions, limits-of-exponential-logarithm-and-powers, limit-of-composition, improper-integral-on-open-interval, properties-of-improper-integrals, gamma-function, gamma-functional-equation, other-forms-of-the-beta-integral, weight-function, orthogonal-polynomials, roots-of-orthogonal-polynomials, legendre-polynomials, chebyshev-polynomials]
sources:
  - ref: koornwinder-orthogonal-polynomials
    loc: "4.1절 Jacobi polynomials, 식 (4.2)–(4.5)와 로드리그 공식, Special cases, p.7–8; 4.5절 General method to derive the standard formulas, p.10–11"
    checked: original
    note: "출처는 야코비 다항식을 직교성과 1 에서의 값으로 정하고 식 (4.2)를 그 표현으로 적는다. 이 항목은 (4.2)의 둘째 줄을 정의로 삼고 직교를 증명한다. (3)의 두 식은 (4.5)와 (4.4)이다. 출처는 4.5절에서 이런 식을 부분적분과 직교다항식의 유일성으로 얻는 방법을 말하고, 이 항목은 계수를 직접 비교한다. (4)는 출처처럼 (4.5)를 되풀이한 것이다. 출처는 (2)의 대칭을 직교성에서 얻고, 이 항목은 (3)에서 얻는다. 노름은 출처가 4.5절 끝에서 매개변수를 올리는 점화식을 되풀이해 얻는다고 적은 것을, 이 항목은 (5)의 적분으로 계산한다. (8)의 체비쇼프 다항식과 예시 '처음 두 다항식과 둘째 종류의 체비쇼프 다항식'의 다항식은 출처의 Special cases 에 있다."
  - ref: petronilho-orthogonal-polynomials
    loc: "8장 Remark 8.7, p.99; 3.3절 Jacobi functional, 식 (8.41), p.103; 5.2절 Explicit formula for Jacobi polynomials, 식 (8.60)–(8.65), p.108–109; 8장 연습문제 5, p.112; 9장 연습문제 12, p.140; 2장 연습문제 3–5, p.24–25"
    checked: original
    note: "출처는 로드리그 공식에서 출발해 라이프니츠의 규칙으로 (x − 1)^k (x + 1)^(n − k) 의 합 (8.60)을 얻는다. (1)의 두 끝점의 값과 (2)의 대칭이 (8.61)–(8.64)와 그 뒤의 번호 없는 식에 있고, (8.65)는 (3)의 도함수의 식을 k 번 되풀이한 것에 해당한다. 연습문제 5 가 (x − 1)/2 의 거듭제곱으로 쓴 식을 묻는다. 9장 연습문제 12 는 초기하급수로 쓴 꼴을 묻는다. 가중치의 적분이 수렴하는 까닭은 3.3절에 있다. (8)의 두 경우와 예시 '처음 두 다항식과 둘째 종류의 체비쇼프 다항식'의 경우는 Remark 8.7 에 적혀 있고, 2장 연습문제 3–5 가 그 세 다항식의 직교를 묻는다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 항등식을 기호 계산으로 확인하고 라게르 생성함수의 증명을 직접 증명으로 바꾸었다. 지휘자가 진술·증명과 예시의 값을 다시 계산했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
올림 계승 $a^{\overline{n}}$은 [[rising-factorial|올림 계승]], 양수의 실수 거듭제곱은 [[real-power|양수의 실수 거듭제곱]], 계승은 [[factorial-from-zero|0부터의 계승]], $0$부터의 유한 합은 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 것이다. 다항함수는 [[polynomial-function|다항함수]], 차수와 최고차계수는 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]], $f^{(n)}$은 [[higher-derivative|고계 도함수]]의 것이다. 감마함수 $\Gamma$는 양의 실수에서 정한 [[gamma-function|감마함수]]이다. 가중치 함수와 가중 내적 $\langle \cdot, \cdot \rangle_w$, 노름 $\lVert \cdot \rVert_w$는 [[weight-function|가중치 함수]], 직교다항식은 [[orthogonal-polynomials|직교다항식]], $\int_{-1}^1$은 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 것이다. $\alpha$와 $\beta$는 $-1$보다 큰 실수이고 $n$은 $0$ 이상인 정수이다.

**야코비 다항식.** 모든 실수 $x$에서 값이
$$
\begin{aligned}
&\operatorname{Jcb}^{(\alpha,\beta)}_n(x) \\
&\quad = \sum_{k=0}^{n} c_k \Bigl(\frac{x - 1}{2}\Bigr)^k, \\
&c_k = \frac{(\alpha + k + 1)^{\overline{n-k}}\,(n + \alpha + \beta + 1)^{\overline{k}}}{k!\,(n - k)!}
\end{aligned}
$$
인 다항함수 $\operatorname{Jcb}^{(\alpha,\beta)}_n$을 매개변수가 $\alpha$, $\beta$인 $n$번째 **야코비 다항식**(Jacobi polynomial)이라 한다. 또 $(-1, 1)$에서
$$
w_{\alpha,\beta}(x) = (1 - x)^\alpha (1 + x)^\beta
$$
으로 둔다.

다음이 성립한다.

1. (차수와 끝점의 값) $\operatorname{Jcb}^{(\alpha,\beta)}_n$은 차수가 $n$이고 최고차계수가
   $$
   \kappa = \frac{(n + \alpha + \beta + 1)^{\overline{n}}}{2^n\,n!}
   $$
   인 다항함수이며 $\kappa > 0$이다. 또
   $$
   \begin{aligned}
   \operatorname{Jcb}^{(\alpha,\beta)}_n(1) &= \frac{(\alpha + 1)^{\overline{n}}}{n!}, \\
   \operatorname{Jcb}^{(\alpha,\beta)}_n(-1) &= (-1)^n\,\frac{(\beta + 1)^{\overline{n}}}{n!}
   \end{aligned}
   $$
   이다.
2. (대칭) 모든 실수 $x$에서
   $$
   \operatorname{Jcb}^{(\alpha,\beta)}_n(-x) = (-1)^n \operatorname{Jcb}^{(\beta,\alpha)}_n(x)
   $$
   이다.
3. (**올림 관계와 도함수**) $n \ge 1$이고 $q = \operatorname{Jcb}^{(\alpha+1,\beta+1)}_{n-1}$이라 하자. 모든 실수 $x$에서
   $$
   \begin{aligned}
   &(1 - x^2)\,q'(x) \\
   &\quad + \bigl(\beta - \alpha - (\alpha + \beta + 2)x\bigr)\,q(x) \\
   &\; = -2n \operatorname{Jcb}^{(\alpha,\beta)}_n(x)
   \end{aligned}
   $$
   이고
   $$
   \begin{aligned}
   &\bigl(\operatorname{Jcb}^{(\alpha,\beta)}_n\bigr)'(x) \\
   &\quad = \frac{n + \alpha + \beta + 1}{2}\,q(x)
   \end{aligned}
   $$
   이다.
4. (**로드리그 공식**) $(-1, 1)$에서 $w_{\alpha+n,\beta+n}$은 $n$번 미분가능하고
   $$
   \begin{aligned}
   &w_{\alpha,\beta}(x) \operatorname{Jcb}^{(\alpha,\beta)}_n(x) \\
   &\quad = \frac{(-1)^n}{2^n\,n!}\,\bigl(w_{\alpha+n,\beta+n}\bigr)^{(n)}(x)
   \end{aligned}
   $$
   이다.
5. (다항함수와의 적분) $w_{\alpha,\beta}$는 $(-1, 1)$ 위의 가중치 함수이다. $p$가 다항함수이면
   $$
   \begin{aligned}
   &\int_{-1}^1 \operatorname{Jcb}^{(\alpha,\beta)}_n\,p\;w_{\alpha,\beta} \\
   &\quad = \frac{1}{2^n\,n!} \int_{-1}^1 p^{(n)}\,w_{\alpha+n,\beta+n}
   \end{aligned}
   $$
   이다.
6. (**직교**) $p$가 영함수이거나 차수가 $n$보다 작은 다항함수이면 $\langle \operatorname{Jcb}^{(\alpha,\beta)}_n, p \rangle_{w_{\alpha,\beta}} = 0$이다. 따라서 $w_{\alpha,\beta}$의 최고차계수가 $1$인 $n$번째 직교다항식을 $p_n$이라 하면 $\operatorname{Jcb}^{(\alpha,\beta)}_n = \kappa\,p_n$이다. $n \ge 1$이면 $\operatorname{Jcb}^{(\alpha,\beta)}_n$은 $(-1, 1)$ 안에 서로 다른 근을 꼭 $n$개 갖는다.
7. (**노름**)
   $$
   \begin{aligned}
   &\lVert \operatorname{Jcb}^{(\alpha,\beta)}_n \rVert_{w_{\alpha,\beta}}^2 \\
   &\quad = \frac{2^{\alpha+\beta+1}\,(n + \alpha + \beta + 1)^{\overline{n}}}{n!} \\
   &\qquad \cdot \frac{\Gamma(n + \alpha + 1)\,\Gamma(n + \beta + 1)}{\Gamma(2n + \alpha + \beta + 2)}
   \end{aligned}
   $$
   이다. $n \ge 1$이면 이 값은
   $$
   \begin{aligned}
   &\frac{2^{\alpha+\beta+1}}{2n + \alpha + \beta + 1} \\
   &\quad \cdot \frac{\Gamma(n + \alpha + 1)\,\Gamma(n + \beta + 1)}{n!\;\Gamma(n + \alpha + \beta + 1)}
   \end{aligned}
   $$
   과 같다.
8. (르장드르와 체비쇼프) [[legendre-polynomials|르장드르 다항식]] $\operatorname{Leg}_n$과 [[chebyshev-polynomials|체비쇼프 다항식]] $\operatorname{Cheb}_n$에 대하여
   $$
   \begin{aligned}
   \operatorname{Jcb}^{(0,0)}_n &= \operatorname{Leg}_n, \\
   \operatorname{Jcb}^{(-1/2,-1/2)}_n &= \frac{(1/2)^{\overline{n}}}{n!}\,\operatorname{Cheb}_n
   \end{aligned}
   $$
   이다.
:::

:::english
The rising factorial $a^{\overline{n}}$ is that of the entry on the rising factorial, real powers of positive numbers those of the entry on real powers, factorials those of the entry on factorials from zero, and finite sums from $0$ those of the entry on series indexed from zero. Polynomial functions are those of the entry on polynomial functions, degree and leading coefficient those of the entry on coefficients and degree, and $f^{(n)}$ that of the entry on higher derivatives. The gamma function $\Gamma$ is the one defined on the positive reals. Weight functions, the weighted inner product $\langle \cdot, \cdot \rangle_w$ and the norm $\lVert \cdot \rVert_w$ are those of the entry on weight functions, orthogonal polynomials those of the entry with that name, and $\int_{-1}^1$ is that of the entry on integrals improper at both ends. Here $\alpha$ and $\beta$ are real numbers greater than $-1$, and $n$ is an integer at least $0$.

**Jacobi polynomials.** The polynomial function $\operatorname{Jcb}^{(\alpha,\beta)}_n$ whose value at every real $x$ is
$$
\begin{aligned}
&\operatorname{Jcb}^{(\alpha,\beta)}_n(x) \\
&\quad = \sum_{k=0}^{n} c_k \Bigl(\frac{x - 1}{2}\Bigr)^k, \\
&c_k = \frac{(\alpha + k + 1)^{\overline{n-k}}\,(n + \alpha + \beta + 1)^{\overline{k}}}{k!\,(n - k)!}
\end{aligned}
$$
is called the $n$th Jacobi polynomial with parameters $\alpha$, $\beta$. On $(-1, 1)$ we also put
$$
w_{\alpha,\beta}(x) = (1 - x)^\alpha (1 + x)^\beta .
$$

The following hold.

1. (Degree and values at the endpoints) $\operatorname{Jcb}^{(\alpha,\beta)}_n$ is a polynomial function of degree $n$ with leading coefficient
   $$
   \kappa = \frac{(n + \alpha + \beta + 1)^{\overline{n}}}{2^n\,n!} ,
   $$
   and $\kappa > 0$. Also
   $$
   \begin{aligned}
   \operatorname{Jcb}^{(\alpha,\beta)}_n(1) &= \frac{(\alpha + 1)^{\overline{n}}}{n!}, \\
   \operatorname{Jcb}^{(\alpha,\beta)}_n(-1) &= (-1)^n\,\frac{(\beta + 1)^{\overline{n}}}{n!} .
   \end{aligned}
   $$
2. (Symmetry) For every real $x$,
   $$
   \operatorname{Jcb}^{(\alpha,\beta)}_n(-x) = (-1)^n \operatorname{Jcb}^{(\beta,\alpha)}_n(x) .
   $$
3. (Raising relation and derivative) Let $n \ge 1$ and $q = \operatorname{Jcb}^{(\alpha+1,\beta+1)}_{n-1}$. For every real $x$,
   $$
   \begin{aligned}
   &(1 - x^2)\,q'(x) \\
   &\quad + \bigl(\beta - \alpha - (\alpha + \beta + 2)x\bigr)\,q(x) \\
   &\; = -2n \operatorname{Jcb}^{(\alpha,\beta)}_n(x)
   \end{aligned}
   $$
   and
   $$
   \begin{aligned}
   &\bigl(\operatorname{Jcb}^{(\alpha,\beta)}_n\bigr)'(x) \\
   &\quad = \frac{n + \alpha + \beta + 1}{2}\,q(x) .
   \end{aligned}
   $$
4. (Rodrigues' formula) On $(-1, 1)$ the function $w_{\alpha+n,\beta+n}$ is $n$ times differentiable, and
   $$
   \begin{aligned}
   &w_{\alpha,\beta}(x) \operatorname{Jcb}^{(\alpha,\beta)}_n(x) \\
   &\quad = \frac{(-1)^n}{2^n\,n!}\,\bigl(w_{\alpha+n,\beta+n}\bigr)^{(n)}(x) .
   \end{aligned}
   $$
5. (Integral against a polynomial function) $w_{\alpha,\beta}$ is a weight function on $(-1, 1)$. If $p$ is a polynomial function, then
   $$
   \begin{aligned}
   &\int_{-1}^1 \operatorname{Jcb}^{(\alpha,\beta)}_n\,p\;w_{\alpha,\beta} \\
   &\quad = \frac{1}{2^n\,n!} \int_{-1}^1 p^{(n)}\,w_{\alpha+n,\beta+n} .
   \end{aligned}
   $$
6. (Orthogonality) If $p$ is the zero function or a polynomial function of degree less than $n$, then $\langle \operatorname{Jcb}^{(\alpha,\beta)}_n, p \rangle_{w_{\alpha,\beta}} = 0$. Hence, if $p_n$ is the $n$th orthogonal polynomial of $w_{\alpha,\beta}$ with leading coefficient $1$, then $\operatorname{Jcb}^{(\alpha,\beta)}_n = \kappa\,p_n$. If $n \ge 1$, then $\operatorname{Jcb}^{(\alpha,\beta)}_n$ has exactly $n$ distinct roots in $(-1, 1)$.
7. (Norm)
   $$
   \begin{aligned}
   &\lVert \operatorname{Jcb}^{(\alpha,\beta)}_n \rVert_{w_{\alpha,\beta}}^2 \\
   &\quad = \frac{2^{\alpha+\beta+1}\,(n + \alpha + \beta + 1)^{\overline{n}}}{n!} \\
   &\qquad \cdot \frac{\Gamma(n + \alpha + 1)\,\Gamma(n + \beta + 1)}{\Gamma(2n + \alpha + \beta + 2)} .
   \end{aligned}
   $$
   If $n \ge 1$, this value equals
   $$
   \begin{aligned}
   &\frac{2^{\alpha+\beta+1}}{2n + \alpha + \beta + 1} \\
   &\quad \cdot \frac{\Gamma(n + \alpha + 1)\,\Gamma(n + \beta + 1)}{n!\;\Gamma(n + \alpha + \beta + 1)} .
   \end{aligned}
   $$
8. (Legendre and Chebyshev) For the Legendre polynomials $\operatorname{Leg}_n$ and the Chebyshev polynomials $\operatorname{Cheb}_n$,
   $$
   \begin{aligned}
   \operatorname{Jcb}^{(0,0)}_n &= \operatorname{Leg}_n, \\
   \operatorname{Jcb}^{(-1/2,-1/2)}_n &= \frac{(1/2)^{\overline{n}}}{n!}\,\operatorname{Cheb}_n .
   \end{aligned}
   $$
:::

## 직관

가중치 함수를 하나 정하면 직교다항식은 저절로 정해지지만, 그 계수가 간단한 식이 되는 일은 드뭅니다. 구간 $(-1, 1)$에서 $(1 - x)^\alpha (1 + x)^\beta$은 그 드문 경우입니다. $\alpha$는 오른쪽 끝, $\beta$는 왼쪽 끝을 얼마나 무겁게 볼지를 정합니다. 지수가 음수이면 그 끝 가까이에서 가중치가 한없이 커지고, 양수이면 $0$으로 줄어듭니다.

계산이 잘 되는 까닭은 미분에 있습니다. $w_{\alpha+1,\beta+1}$에 다항함수를 곱해 미분하면 $w_{\alpha,\beta}$에 차수가 하나 높은 다항함수를 곱한 꼴이 됩니다. (3)의 첫 식은 야코비 다항식에서 출발하면 야코비 다항식이 나온다는 말입니다. 이것을 $n$번 되풀이하면 로드리그 공식이고, 적분 안에서 거꾸로 쓰면 부분적분을 할 때마다 상대 다항함수가 한 번 미분됩니다. $n$번 미분하면 차수가 $n$보다 작은 다항함수는 사라지므로 직교가 바로 보입니다.

(7)의 첫 식에는 나눗셈의 분모가 $0$이 될 걱정이 없습니다. 책에서 흔히 보는 식은 둘째 것인데, $n = 0$이고 $\alpha + \beta = -1$이면 $2n + \alpha + \beta + 1$이 $0$이 되어 그대로 쓸 수 없습니다. 체비쇼프 가중치가 바로 그런 경우입니다.

많은 책이 이 다항식을 $P^{(\alpha,\beta)}_n$으로 씁니다. 이 사이트는 $P$를 다른 뜻으로 여러 번 쓰므로 $\operatorname{Jcb}$로 적습니다. 야코비의 이름이 붙은 야코비 행렬, 야코비 방정식과는 다른 대상입니다.

## 성질의 증명

:::proof
실수 $a$의 올림 계승은 실수의 곱이므로 실수이고, $a > 0$이면 양수이다. $N = n + \alpha + \beta + 1$로 둔다. $\alpha + \beta > -2$이므로 $n \ge 1$이면 $N > n - 1 \ge 0$이다.

**3의 증명.** $n \ge 1$이라 하고 $s = \frac{x - 1}{2}$로 쓴다. $q$의 매개변수는 $\alpha + 1$, $\beta + 1$이고 번호는 $n - 1$이며 $(n - 1) + (\alpha + 1) + (\beta + 1) + 1 = N + 1$이므로, $q(x) = \sum_{k=0}^{n-1} b_k s^k$이고
$$
b_k = \frac{(\alpha + k + 2)^{\overline{n-1-k}}\,(N + 1)^{\overline{k}}}{k!\,(n - 1 - k)!}
$$
이다. $b_{-1} = b_n = 0$으로 둔다.

*도함수.* $0 \le k \le n - 1$이면 [[rising-factorial|올림 계승]]의 (1)에 의해 $N^{\overline{k+1}} = N\,(N + 1)^{\overline{k}}$이므로
$$
\begin{aligned}
&(k + 1)\,c_{k+1} \\
&\quad = \frac{(\alpha + k + 2)^{\overline{n-k-1}}\,N^{\overline{k+1}}}{k!\,(n - k - 1)!} \\
&\quad = N\,b_k
\end{aligned}
$$
이다. $x$로 미분하면 $s^{k+1}$의 도함수는 $\frac{k+1}{2}s^k$이므로([[derivative-rules|미분의 선형성과 곱·몫의 법칙]], [[finite-sums-of-functions|함수의 유한 합]]의 (6)의 (iii)) $(\operatorname{Jcb}^{(\alpha,\beta)}_n)' = \frac{N}{2}\,q$이다.

*올림 관계.* $x = 1 + 2s$이므로 $1 - x^2 = -4s(1 + s)$이고
$$
\begin{aligned}
&\beta - \alpha - (\alpha + \beta + 2)x \\
&\quad = -2\bigl(\alpha + 1 + (\alpha + \beta + 2)s\bigr)
\end{aligned}
$$
이다. 또 $q'(x) = \frac{1}{2}\sum_{k=1}^{n-1} k\,b_k s^{k-1}$이다. 따라서 올림 관계의 왼쪽은
$$
\begin{aligned}
-2\Bigl[\,&(s + s^2)\sum_{k=1}^{n-1} k\,b_k s^{k-1} \\
&+ \bigl(\alpha + 1 + (\alpha + \beta + 2)s\bigr)\,q(x)\Bigr]
\end{aligned}
$$
이다. 대괄호 안을 $s$의 거듭제곱으로 모으면 $0 \le k \le n$에서 $s^k$의 계수는
$$
\begin{aligned}
d_k &= (\alpha + k + 1)\,b_k \\
&\quad + (\alpha + \beta + k + 1)\,b_{k-1}
\end{aligned}
$$
이다. $d_k = n\,c_k$를 보이면 된다.

올림 계승의 (1)에 의해 $N\,(N + 1)^{\overline{k}} = N^{\overline{k}}\,(N + k)$이고 $(\alpha + k + 1)(\alpha + k + 2)^{\overline{n-1-k}} = (\alpha + k + 1)^{\overline{n-k}}$이므로, $0 \le k \le n - 1$이면
$$
(\alpha + k + 1)\,b_k = \frac{(n - k)(N + k)}{N}\,c_k
$$
이다. $k = n$이면 두 쪽이 모두 $0$이다. 또 $1 \le k \le n$이면 $N\,(N + 1)^{\overline{k-1}} = N^{\overline{k}}$이므로
$$
b_{k-1} = \frac{k}{N}\,c_k
$$
이고, $k = 0$이면 두 쪽이 모두 $0$이다. $\alpha + \beta + k + 1 = N - n + k$이므로
$$
\begin{aligned}
d_k &= \frac{c_k}{N}\bigl[(n - k)(N + k) \\
&\qquad\quad + k\,(N - n + k)\bigr] \\
&= \frac{c_k}{N} \cdot nN = n\,c_k
\end{aligned}
$$
이다.

**2의 증명.** $n$에 대한 귀납법을 쓴다. $n = 0$이면 두 쪽이 모두 $1$이다. $n \ge 1$이고 $n - 1$에서 모든 매개변수에 대하여 성립한다고 하자. $q^* = \operatorname{Jcb}^{(\beta+1,\alpha+1)}_{n-1}$로 두면 $q(-x) = (-1)^{n-1}q^*(x)$이고, 양변을 미분하면 $q'(-x) = (-1)^n (q^*)'(x)$이다. (3)의 첫 식의 $x$에 $-x$를 넣으면
$$
\begin{aligned}
&-2n \operatorname{Jcb}^{(\alpha,\beta)}_n(-x) \\
&\quad = (-1)^n \bigl[(1 - x^2)\,(q^*)'(x) \\
&\qquad + \bigl(\alpha - \beta - (\alpha + \beta + 2)x\bigr)\,q^*(x)\bigr]
\end{aligned}
$$
이다. $\alpha$와 $\beta$를 바꾼 (3)에 의해 대괄호 안은 $-2n \operatorname{Jcb}^{(\beta,\alpha)}_n(x)$이다.

**1의 증명.** $s^n = \bigl(\frac{x-1}{2}\bigr)^n$은 차수가 $n$이고 최고차계수가 $2^{-n}$이며, $k < n$인 항의 차수는 $n$보다 작다. 따라서 $x^n$의 계수는 $2^{-n}c_n = \kappa$이다. $n = 0$이면 $\kappa = 1$이고, $n \ge 1$이면 $N > 0$이므로 $\kappa > 0$이다. $x = 1$이면 $s = 0$이므로 값은 $c_0 = (\alpha + 1)^{\overline{n}}/n!$이다. $x = -1$에서의 값은 (2)에 의해 $(-1)^n \operatorname{Jcb}^{(\beta,\alpha)}_n(1)$이다.

**4의 증명.** $a$, $b$가 실수일 때 $(-1, 1)$에서 $w_{a,b}(x) = (1 - x)^a (1 + x)^b$으로 쓰면, [[real-power|양수의 실수 거듭제곱]]의 (7)의 (ii)와 [[chain-rule|연쇄 법칙]], 곱의 미분법에 의해
$$
\begin{aligned}
&(w_{\alpha+1,\beta+1})'(x) \\
&\quad = w_{\alpha,\beta}(x)\,\bigl[-(\alpha + 1)(1 + x) \\
&\qquad\qquad + (\beta + 1)(1 - x)\bigr] \\
&\quad = w_{\alpha,\beta}(x)\,\bigl[\beta - \alpha - (\alpha + \beta + 2)x\bigr]
\end{aligned}
$$
이다. $w_{\alpha+1,\beta+1}(x) = w_{\alpha,\beta}(x)(1 - x^2)$이므로, $n \ge 1$일 때 (3)에 의해
$$
(w_{\alpha+1,\beta+1}\,q)' = -2n\,w_{\alpha,\beta} \operatorname{Jcb}^{(\alpha,\beta)}_n \quad (\ast)
$$
이다.

이제 $n$에 대한 귀납법으로, 모든 $\alpha, \beta > -1$에서 $w_{\alpha+n,\beta+n}$이 $n$번 미분가능하고 그 $n$계 도함수가 $(-1)^n 2^n n!\,w_{\alpha,\beta} \operatorname{Jcb}^{(\alpha,\beta)}_n$임을 보인다. $n = 0$이면 분명하다. $n \ge 1$이고 $n - 1$에서 성립한다고 하자. $w_{\alpha+n,\beta+n} = w_{(\alpha+1)+(n-1),\,(\beta+1)+(n-1)}$이므로 귀납 가정에 의해 이 함수는 $n - 1$번 미분가능하고 $n - 1$계 도함수는 $(-1)^{n-1}2^{n-1}(n - 1)!\,w_{\alpha+1,\beta+1}\,q$이다. 이것은 미분가능하므로 [[higher-derivative|고계 도함수]]의 (2), (1)과 $(\ast)$에 의해 $n$에서도 성립한다.

**5의 증명.** $w_{\alpha,\beta}$는 연속이고 양의 값을 가지며, [[other-forms-of-the-beta-integral|베타 적분의 다른 꼴]]의 (3)에 의해 그 이상적분이 수렴하므로 가중치 함수이다. 따라서 다항함수를 곱해 적분한 것은 모두 수렴한다([[weight-function|가중치 함수]]의 (1)).

$n \ge 1$이라 하자. $v = w_{\alpha+1,\beta+1}\,q$로 두면 $p$와 $v$는 $(-1, 1)$에서 연속미분가능하다. $\alpha + 1 > 0$이고 $\beta + 1 > 0$이므로 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (3)과 [[limit-of-composition|극한의 합성]]에 의해 $v$는 두 끝에서 $0$으로 수렴하고, 다항함수 $p$는 $[-1, 1]$에서 유계이므로 $pv$도 그렇다. $(\ast)$와 [[properties-of-improper-integrals|이상적분의 성질]]의 (6)의 (ii)에 의해
$$
\begin{aligned}
&\int_{-1}^1 \operatorname{Jcb}^{(\alpha,\beta)}_n\,p\;w_{\alpha,\beta} \\
&\quad = -\frac{1}{2n}\int_{-1}^1 p\,v' \\
&\quad = \frac{1}{2n}\int_{-1}^1 \operatorname{Jcb}^{(\alpha+1,\beta+1)}_{n-1}\,p'\;w_{\alpha+1,\beta+1}
\end{aligned}
$$
이다. 이제 $n$에 대한 귀납법을 쓴다. $n = 0$이면 두 쪽이 같은 적분이다. $n - 1$에서 모든 매개변수와 모든 다항함수에 대하여 성립하면, 위의 식의 오른쪽에 $p'$과 $\alpha + 1$, $\beta + 1$로 귀납 가정을 쓴다. [[higher-derivative|고계 도함수]]의 (4)에 의해 $(p')^{(n-1)} = p^{(n)}$이고 $\frac{1}{2n} \cdot \frac{1}{2^{n-1}(n-1)!} = \frac{1}{2^n n!}$이므로 $n$에서도 성립한다.

**6의 증명.** $p$가 영함수이거나 차수가 $n$보다 작으면 [[higher-derivative|고계 도함수]]의 (8)의 (ii)에 의해 $p^{(n)}$은 영함수이므로 (5)의 적분은 $0$이다. 둘째 문장은 (1)과 [[orthogonal-polynomials|직교다항식]]의 (2)의 (ii)에서, 셋째 문장은 [[roots-of-orthogonal-polynomials|직교다항식의 근]]의 (1)에서 나온다.

**7의 증명.** (5)에 $p = \operatorname{Jcb}^{(\alpha,\beta)}_n$을 넣는다. 최고차계수가 $\kappa$이므로 $p^{(n)}$은 값이 $n!\,\kappa = N^{\overline{n}}/2^n$인 상수함수이다. [[other-forms-of-the-beta-integral|베타 적분의 다른 꼴]]의 (3)을 $\alpha + n$, $\beta + n$에 쓰면
$$
\begin{aligned}
&\int_{-1}^1 w_{\alpha+n,\beta+n} = 2^{\alpha+\beta+2n+1} \\
&\quad \cdot \frac{\Gamma(\alpha + n + 1)\,\Gamma(\beta + n + 1)}{\Gamma(\alpha + \beta + 2n + 2)}
\end{aligned}
$$
이고, 여기에 $\frac{1}{2^n n!} \cdot \frac{N^{\overline{n}}}{2^n}$을 곱하면 첫 식이다.

$n \ge 1$이면 $N > 0$이다. [[gamma-functional-equation|감마함수의 점화식과 계승]]의 (1)을 되풀이하면 $\Gamma(N + n) = N^{\overline{n}}\,\Gamma(N)$이고, 한 번 더 쓰면
$$
\begin{aligned}
&\Gamma(2n + \alpha + \beta + 2) \\
&\quad = (2n + \alpha + \beta + 1)\,N^{\overline{n}}\,\Gamma(N)
\end{aligned}
$$
이다. 이것을 첫 식에 넣으면 둘째 식이다.

**8의 증명.** $\alpha = \beta = 0$이면 $w_{0,0}$은 값이 $1$인 상수함수이므로, (6)과 [[legendre-polynomials|르장드르 다항식]]의 (3)에 의해 $\operatorname{Jcb}^{(0,0)}_n$과 $\operatorname{Leg}_n$은 같은 $p_n$의 상수배이다. $1$에서의 값은 (1)에 의해 $1^{\overline{n}}/n! = 1$이고 르장드르 다항식의 (1)의 (iii)에 의해 $\operatorname{Leg}_n(1) = 1$이다. $0$이 아닌 값이 같으므로 두 상수가 같고, 두 다항함수는 같다.

$\alpha = \beta = -\frac{1}{2}$이면 $w_{\alpha,\beta}(x) = 1/\sqrt{1 - x^2}$이다. [[orthogonal-polynomials|직교다항식]]의 (8)에 의해 $\operatorname{Cheb}_n$은 이 가중치의 $p_n$의 상수배이고, [[chebyshev-polynomials|체비쇼프 다항식]]의 (2)의 (iii)에 의해 $\operatorname{Cheb}_n(1) = 1$이다. (1)에 의해 $\operatorname{Jcb}^{(-1/2,-1/2)}_n(1) = (1/2)^{\overline{n}}/n!$이므로 둘째 식이 나온다.
:::

## 예시와 반례

:::example[처음 두 다항식과 둘째 종류의 체비쇼프 다항식]
정의에 $n = 0, 1$을 넣으면 $\operatorname{Jcb}^{(\alpha,\beta)}_0(x) = 1$이고
$$
\operatorname{Jcb}^{(\alpha,\beta)}_1(x) = \frac{(\alpha + \beta + 2)x + \alpha - \beta}{2}
$$
입니다. $\alpha = \beta = \frac{1}{2}$이면 $\operatorname{Jcb}_1(x) = \frac{3}{2}x$이고, $n = 2$에서는 $c_0 = \frac{15}{8}$, $c_1 = c_2 = 10$이므로
$$
\begin{aligned}
&\operatorname{Jcb}^{(1/2,1/2)}_2(x) \\
&\quad = \frac{15}{8} + 10 \cdot \frac{x - 1}{2} \cdot \frac{x + 1}{2} \\
&\quad = \frac{5}{8}(4x^2 - 1)
\end{aligned}
$$
입니다. $2x$와 $4x^2 - 1$은 $\sin(2\theta)/\sin\theta$와 $\sin(3\theta)/\sin\theta$를 $x = \cos\theta$로 적은 것으로, 둘째 종류의 체비쇼프 다항식이라 불립니다.
:::

:::example[오른쪽을 무겁게 보는 가중치]
$\alpha = 0$, $\beta = 1$이면 가중치는 $1 + x$이고 $\operatorname{Jcb}^{(0,1)}_1(x) = \frac{3x - 1}{2}$입니다. 상수와 직교하는지 보면
$$
\begin{aligned}
&\int_{-1}^1 \frac{3x - 1}{2}\,(1 + x)\,dx \\
&\quad = \frac{1}{2}\int_{-1}^1 (3x^2 + 2x - 1)\,dx = 0
\end{aligned}
$$
입니다. (7)의 첫 식은 $\frac{4 \cdot 3}{1} \cdot \frac{\Gamma(2)\Gamma(3)}{\Gamma(5)} = 1$을 줍니다. 직접 적분해도 $\frac{1}{4}\int_{-1}^1 (3x - 1)^2(1 + x)\,dx = 1$입니다. 근은 $\frac{1}{3}$으로, 가중치가 큰 오른쪽으로 치우쳐 있습니다.
:::

:::counterexample[α = −1 을 넣은 정의식]
$\alpha = -1$, $\beta = 0$을 정의식에 넣어도 $n = 1$에서 $\frac{x - 1}{2}$라는 다항함수가 나옵니다. 그러나 가중치가 되어야 할 $(1 - x)^{-1}$은 $(-1, 1)$에서 이상적분이 수렴하지 않습니다. 상수함수 $1$의 노름부터 정해지지 않으므로 (5)–(7)은 뜻을 잃습니다. $\alpha$와 $\beta$가 $-1$보다 크다는 조건은 식을 쓰기 위해서가 아니라 적분이 수렴하기 위해서 필요합니다.
:::

:::counterexample[노름의 둘째 식에 n = 0 을 넣기]
$\alpha = \beta = -\frac{1}{2}$이고 $n = 0$이면 (7)의 둘째 식의 분모에 $2n + \alpha + \beta + 1 = 0$과 $\Gamma(0)$이 나타나 값을 정할 수 없습니다. 첫 식에서는 올림 계승이 빈 곱 $1$이므로 $\frac{1 \cdot 1}{1} \cdot \frac{\Gamma(1/2)^2}{\Gamma(1)} = \pi$입니다. 이것은 $\int_{-1}^1 \frac{dx}{\sqrt{1 - x^2}}$의 값과 맞습니다.
:::

## 확인 질문

:::check[두 매개변수가 같을 때의 짝수·홀수]
$\alpha = \beta$이고 $n$이 홀수이면 $\operatorname{Jcb}^{(\alpha,\alpha)}_n(0)$은 얼마입니까? $\alpha \ne \beta$이면 어떻습니까?

**답.** (2)에 $x = 0$과 $\alpha = \beta$를 넣으면 $\operatorname{Jcb}^{(\alpha,\alpha)}_n(0) = -\operatorname{Jcb}^{(\alpha,\alpha)}_n(0)$이므로 $0$입니다. $\alpha \ne \beta$이면 (2)는 서로 다른 두 다항함수를 잇는 식이어서 그런 결론을 주지 않습니다. 실제로 $\operatorname{Jcb}^{(\alpha,\beta)}_1(0) = \frac{\alpha - \beta}{2}$는 $0$이 아닙니다.
:::

:::check[x² 과의 적분을 부분적분 없이]
(5)를 써서 $\int_{-1}^1 \operatorname{Leg}_2(x)\,x^2\,dx$를 구하십시오.

**답.** $\operatorname{Leg}_2 = \operatorname{Jcb}^{(0,0)}_2$이고 $p(x) = x^2$의 이계도함수는 $2$이므로
$$
\begin{aligned}
&\int_{-1}^1 \operatorname{Leg}_2(x)\,x^2\,dx \\
&\quad = \frac{1}{2^2 \cdot 2!}\int_{-1}^1 2\,(1 - x^2)^2\,dx \\
&\quad = \frac{1}{4} \cdot \frac{16}{15} = \frac{4}{15}
\end{aligned}
$$
입니다. $\operatorname{Leg}_2(x) = \frac{1}{2}(3x^2 - 1)$로 직접 계산해도 $\frac{1}{2}\bigl(\frac{6}{5} - \frac{2}{3}\bigr) = \frac{4}{15}$입니다.
:::
