---
title: 르장드르 방정식과 생성함수
title_en: Legendre's Equation and the Generating Function
aliases: [르장드르 방정식, Legendre equation, Legendre differential equation, 르장드르 다항식의 생성함수, generating function of Legendre polynomials, 르장드르 다항식의 코사인 꼴]
kind: theorem
field: special-functions
msc: ["33C45", "33C55"]
level: undergrad
summary: "르장드르 다항식은 이계 미분방정식 하나를 만족하고, 그 도함수들도 같은 꼴의 방정식을 만족한다. 1 − 2xt + t² 의 제곱근의 역수를 t 의 멱급수로 펼치면 계수가 르장드르 다항식의 값이다. 그 계수를 양수 계수의 코사인 합으로 쓰면 [−1, 1] 에서 값의 절댓값이 1 이하인 것이 나온다."
requires: [legendre-polynomials, orthogonal-polynomials, weight-function, polynomial-function, product-of-polynomial-functions, coefficients-of-polynomial-function, higher-derivative, derivative-rules, derivative-of-power, chain-rule, integration-by-parts, mathematical-induction, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, square-root-exists, real-power, factorial-from-zero, finite-sum-of-reals, series-indexed-from-zero, power-series, radius-of-convergence, binomial-series, algebra-of-power-series, termwise-differentiation-of-power-series, uniqueness-of-power-series-coefficients, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, power-of-a-complex-number, complex-finite-sum, complex-series, absolute-convergence-of-complex-series, cauchy-product-of-complex-series, cosine-and-sine, addition-law-of-complex-exponential, definition-of-pi, periodicity-of-trigonometric-functions]
proof: full
sources:
  - ref: frye-efthimiou-spherical-harmonics
    loc: "4.3절 Legendre Polynomials, Proposition 4.15 p.64–65, Proposition 4.20 p.70–71, Theorem 4.22 p.72–73; 4.4절 Boundary Value Problems, Theorem 4.28 p.84"
    checked: original
    note: "Proposition 4.20 은 p 차원의 르장드르 다항식이 만족하는 미분방정식이고, p = 3 으로 두면 (1)의 (ii)이다. 출처는 미분한 식을 르장드르 다항식의 일차결합으로 쓰고 부분적분을 두 번 하여 낮은 차수의 계수가 0 임을 보이며, 최고차항의 계산은 독자에게 맡긴다. (1)의 증명은 같은 길을 p = 3 에서 간 것이다. Theorem 4.22 의 증명은 그 방정식을 되풀이해 미분하면 차원과 차수만 바뀐 같은 꼴의 방정식이 된다는 것을 쓰며, p = 3 에서 이것을 식으로 적으면 (1)의 (iii)이다. Proposition 4.15 는 르장드르 다항식의 절댓값이 1 이하라는 것을 정규직교 기저로 쓴 식과 코시–슈바르츠 부등식으로 보이고, (3)은 코사인 꼴로 보인다. Theorem 4.28 은 다른 생성함수이다. 거기서는 계수에 구면조화함수의 차원이 곱해지고 오른쪽이 (1 − r²)/(1 − 2rt + r²)^{p/2} 이다."
  - ref: koornwinder-orthogonal-polynomials
    loc: "7절 The q-case, 게겐바우어 다항식의 생성함수 식 p.16"
    checked: original
    note: "게겐바우어 다항식의 생성함수 (1 − 2xt + t²)^{−λ} 을 증명 없이 적는다. λ = 1/2 로 두면 왼쪽이 (2)의 왼쪽이다."
  - ref: teschl-ode-dynamical-systems
    loc: "4.2절 The Frobenius method for second-order equations, Problem 4.14 p.128"
    checked: original
    note: "르장드르 방정식 (1)의 (ii)에 멱급수를 대입하여 다항식인 해가 있음을 보이라는 문제이다. 이 항목은 거꾸로 이미 정한 르장드르 다항식이 그 방정식을 만족함을 직교성으로 보인다."
  - ref: temme-uniform-asymptotic
    loc: "2.4절 Generating functions; Darboux's method, Example 2.3, 식 (2.17) p.9"
    checked: original
    note: "(2)의 생성함수를 −1 ≤ x ≤ 1, |w| < 1 에서 증명 없이 적는다. 출처는 이 식에서 차수가 클 때의 어림을 끌어낸다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 출처의 절 번호와 빠진 조건을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
르장드르 다항식 $\operatorname{Leg}_n$과 그 최고차계수 $\kappa_n$은 [[legendre-polynomials|르장드르 다항식]]의 것이다. $f^{(m)}$은 [[higher-derivative|고계 도함수]]이고 $f^{(0)} = f$이다. 0부터의 급수는 [[series-indexed-from-zero]]의 것이다. $n$과 $m$은 $0$ 이상인 정수이다. $0$ 이상인 정수 $k$에서
$$
u_k = \frac{(2k)!}{4^k\,(k!)^2}
$$
으로 둔다. $u_0 = 1$, $u_1 = \frac{1}{2}$, $u_2 = \frac{3}{8}$이고 모든 $u_k$는 양수이다.

1. (르장드르 방정식) 모든 실수 $x$에서 다음이 성립한다.
   - (i) $x$에서의 값이 $(1 - x^2)\operatorname{Leg}_n'(x)$인 함수의 도함수를 $q_n$이라 하면
     $$
     q_n(x) + n(n + 1)\operatorname{Leg}_n(x) = 0
     $$
     이다.
   - (ii)
     $$
     \begin{aligned}
     &(1 - x^2)\operatorname{Leg}_n''(x) - 2x\operatorname{Leg}_n'(x) \\
     &\quad + n(n + 1)\operatorname{Leg}_n(x) = 0
     \end{aligned}
     $$
     이다.
   - (iii) (도함수의 방정식)
     $$
     \begin{aligned}
     &(1 - x^2)\operatorname{Leg}_n^{(m+2)}(x) \\
     &\quad - 2(m + 1)x\operatorname{Leg}_n^{(m+1)}(x) \\
     &\quad + (n - m)(n + m + 1) \\
     &\qquad\quad \cdot \operatorname{Leg}_n^{(m)}(x) = 0
     \end{aligned}
     $$
     이다.
2. (생성함수) $|x| \le 1$이고 $|t| < 1$인 실수 $x$, $t$에서 $1 - 2xt + t^2 > 0$이고
   $$
   \begin{aligned}
   &\frac{1}{\sqrt{1 - 2xt + t^2}} \\
   &\quad = \sum_{n=0}^{\infty} \operatorname{Leg}_n(x)\,t^n
   \end{aligned}
   $$
   이다.
3. (코사인 꼴과 크기) 모든 실수 $\theta$에서
   $$
   \begin{aligned}
   &\operatorname{Leg}_n(\cos\theta) \\
   &= \sum_{k=0}^{n} u_k u_{n-k}\cos((n - 2k)\theta)
   \end{aligned}
   $$
   이고 $\sum_{k=0}^{n} u_k u_{n-k} = 1$이다. 따라서 $|x| \le 1$이면 $|\operatorname{Leg}_n(x)| \le 1$이다.
4. (이웃한 도함수의 차) $n \ge 1$이면 모든 실수 $x$에서
   $$
   \begin{aligned}
   &\operatorname{Leg}_{n+1}'(x) - \operatorname{Leg}_{n-1}'(x) \\
   &\quad = (2n + 1)\operatorname{Leg}_n(x)
   \end{aligned}
   $$
   이다.
:::

:::english
The **Legendre polynomial** $\operatorname{Leg}_n$ and its leading coefficient $\kappa_n$ are as defined earlier. $f^{(m)}$ is the $m$th derivative and $f^{(0)} = f$. Series start at index $0$. The letters $n$ and $m$ denote nonnegative integers. For an integer $k \ge 0$ put $u_k = (2k)!/(4^k (k!)^2)$. Then $u_0 = 1$, $u_1 = \frac{1}{2}$, $u_2 = \frac{3}{8}$, and every $u_k$ is positive.

1. (**Legendre's equation**) The following hold for every real $x$.
   - (i) If $q_n$ is the derivative of the function with value $(1 - x^2)\operatorname{Leg}_n'(x)$ at $x$, then $q_n(x) + n(n + 1)\operatorname{Leg}_n(x) = 0$.
   - (ii) $(1 - x^2)\operatorname{Leg}_n''(x) - 2x\operatorname{Leg}_n'(x) + n(n + 1)\operatorname{Leg}_n(x) = 0$.
   - (iii) (The equation for the derivatives) $(1 - x^2)\operatorname{Leg}_n^{(m+2)}(x) - 2(m + 1)x\operatorname{Leg}_n^{(m+1)}(x) + (n - m)(n + m + 1)\operatorname{Leg}_n^{(m)}(x) = 0$.
2. (**Generating function**) For real $x$, $t$ with $|x| \le 1$ and $|t| < 1$ we have $1 - 2xt + t^2 > 0$ and $1/\sqrt{1 - 2xt + t^2} = \sum_{n=0}^{\infty} \operatorname{Leg}_n(x)\,t^n$.
3. (Cosine form and size) For every real $\theta$, $\operatorname{Leg}_n(\cos\theta) = \sum_{k=0}^{n} u_k u_{n-k}\cos((n - 2k)\theta)$, and $\sum_{k=0}^{n} u_k u_{n-k} = 1$. Hence $|\operatorname{Leg}_n(x)| \le 1$ whenever $|x| \le 1$.
4. (Difference of neighbouring derivatives) If $n \ge 1$, then $\operatorname{Leg}_{n+1}'(x) - \operatorname{Leg}_{n-1}'(x) = (2n + 1)\operatorname{Leg}_n(x)$ for every real $x$.
:::

## 직관

르장드르 다항식은 구간 $[-1, 1]$에서 낮은 차수의 다항함수와 모두 직교하는 다항함수로 정해졌습니다. 이 성질 하나가 미분방정식을 줍니다. 함수 $f$를 $(1 - x^2)f'$의 도함수로 보내는 일은 다항함수의 차수를 올리지 않습니다. 또 $1 - x^2$이 양 끝에서 $0$이어서, 부분적분을 두 번 하면 이 연산을 적분 안에서 곱해진 다른 다항함수로 옮길 수 있습니다. 그래서 $\operatorname{Leg}_n$에 이 연산을 해도 낮은 차수의 다항함수와 직교하는 성질이 남고, 그런 $n$차 다항함수는 $\operatorname{Leg}_n$의 상수배뿐입니다.

생성함수의 뿌리는 두 점 사이의 거리입니다. 평면이나 공간에서 길이가 $1$인 벡터와 길이가 $t$인 벡터가 각 $\theta$를 이루면 두 끝점 사이의 거리의 제곱은 $1 - 2t\cos\theta + t^2$입니다. 그러므로 (2)는 거리의 역수를 $t$의 거듭제곱으로 펼칠 때 나오는 계수가 $\operatorname{Leg}_n(\cos\theta)$라는 말입니다.

복소수로 보면 $1 - 2t\cos\theta + t^2$은 $1 - te^{i\theta}$와 그 켤레의 곱입니다. 인수마다 제곱근의 역수를 이항급수로 펼쳐 곱한 것이 (3)의 코사인 합입니다. 계수가 모두 양수이므로 합은 모든 코사인이 $1$인 $\theta = 0$에서 가장 크고, 그 값이 $\operatorname{Leg}_n(1) = 1$입니다.

## 증명

:::idea
(1)과 (4)는 낮은 차수와의 직교를 확인하고 최고차계수를 맞춘다. 그러면 [[orthogonal-polynomials|직교다항식]]의 판정이 르장드르 다항식의 상수배라고 말해 준다. (2)와 (3)은 함께 증명한다. 이항급수를 복소수 $te^{i\theta}$에 쓰고 켤레와 곱하여 생성함수의 계수를 코사인 합으로 구한 다음, 생성함수가 만족하는 일계 미분방정식에서 그 계수의 점화식을 읽는다. 그것이 르장드르 다항식의 점화식과 같다.
:::

:::hint
$r$가 차수가 $n$보다 작은 다항함수일 때 $\int_{-1}^1 q_n r$을 두 번 부분적분해 보라. 경계항은 왜 사라지는가?
:::

:::hint
$|w| < 1$인 실수 $w$에서 $(1 - w)^{-1/2} = \sum u_k w^k$임을 보이고 제곱하면 $\sum_k u_k u_{n-k}$의 값을 얻는다. 같은 셈이 복소수 $w = te^{i\theta}$에서는 무엇을 주는가?
:::

:::hint
$h(t) = (1 - 2xt + t^2)^{-1/2}$이면 $(1 - 2xt + t^2)h'(t) = (x - t)h(t)$이다. 양쪽을 멱급수로 쓰고 $t^n$의 계수를 비교하라.
:::

:::proof
다항함수는 무한 번 미분가능하고 도함수도 다항함수이며, 차수가 $d \ge 1$이고 최고차계수가 $c$인 다항함수의 도함수는 차수가 $d - 1$이고 최고차계수가 $dc$이다([[higher-derivative|고계 도함수]]의 (8)). 차수가 $0$인 다항함수의 도함수는 영함수이다. 값이 $1$인 상수함수를 가중치로 하는 내적은 $[-1, 1]$ 위의 곱의 적분이다([[weight-function|가중치 함수와 가중 내적]]의 (5)). 그 가중치의 $n$번째 직교다항식은 $\kappa_n^{-1}\operatorname{Leg}_n$이다([[legendre-polynomials|르장드르 다항식]]의 (3)). 그러므로 [[orthogonal-polynomials|직교다항식]]의 (2)의 (ii)는 다음을 말한다.

(가) 차수가 $n$이고 최고차계수가 $c$인 다항함수 $p$가 $\deg r < n$인 모든 다항함수 $r$에서 $\int_{-1}^1 pr = 0$을 만족하면 $p = c\,\kappa_n^{-1}\operatorname{Leg}_n$이다.

**(1)의 (i)** $n = 0$이면 $\operatorname{Leg}_0$은 상수함수이므로 $q_0 = 0$이고 등식이 성립한다. $n \ge 1$이라 하자. $(1 - x^2)\operatorname{Leg}_n'(x)$는 차수가 $n + 1$이고 최고차계수가 $-n\kappa_n$인 다항함수이므로, $q_n$은 차수가 $n$이고 최고차계수가 $-n(n + 1)\kappa_n$인 다항함수이다. $r$를 $\deg r < n$인 다항함수라 하고, $x$에서의 값이 $(1 - x^2)r'(x)$인 함수의 도함수를 $s$라 하자. $1 - x^2$은 $-1$과 $1$에서 $0$이므로 [[integration-by-parts|부분적분]]의 (1)을 두 번 쓰면
$$
\begin{aligned}
&\int_{-1}^1 q_n(x)\,r(x)\,dx \\
&= -\int_{-1}^1 (1 - x^2)\operatorname{Leg}_n'(x)\,r'(x)\,dx \\
&= \int_{-1}^1 \operatorname{Leg}_n(x)\,s(x)\,dx
\end{aligned}
$$
이다. 첫째 등호에서는 $(1 - x^2)\operatorname{Leg}_n'(x)$와 $r$를, 둘째 등호에서는 $\operatorname{Leg}_n$과 $(1 - x^2)r'(x)$를 짝으로 잡았다. $r$의 차수가 $0$이면 $s$는 영함수이다. $r$의 차수가 $d \ge 1$이면 $(1 - x^2)r'(x)$의 차수는 $d + 1$이고 $s$의 차수는 $d < n$이다. 어느 쪽이든 르장드르 다항식의 (2)에 의해 마지막 적분은 $0$이다. 따라서 (가)에 의해 $q_n = -n(n + 1)\kappa_n \cdot \kappa_n^{-1}\operatorname{Leg}_n = -n(n + 1)\operatorname{Leg}_n$이다.

**(1)의 (ii)** 곱의 미분법([[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (4))으로 $q_n(x) = (1 - x^2)\operatorname{Leg}_n''(x) - 2x\operatorname{Leg}_n'(x)$이므로 (i)과 같은 식이다.

**(1)의 (iii)** $n(n + 1) - m(m + 1) = (n - m)(n + m + 1)$이다. $m$에 대한 귀납법을 쓴다. $m = 0$이면 (ii)이다. $m$에서 성립한다고 하고 양변을 미분하면
$$
\begin{aligned}
&(1 - x^2)\operatorname{Leg}_n^{(m+3)}(x) \\
&\quad - 2x\operatorname{Leg}_n^{(m+2)}(x) \\
&\quad - 2(m + 1)x\operatorname{Leg}_n^{(m+2)}(x) \\
&\quad - 2(m + 1)\operatorname{Leg}_n^{(m+1)}(x) \\
&\quad + \bigl(n(n + 1) - m(m + 1)\bigr) \\
&\qquad\quad \cdot \operatorname{Leg}_n^{(m+1)}(x)
\end{aligned}
$$
가 $0$이다. $x\operatorname{Leg}_n^{(m+2)}(x)$의 계수는 모두 $-2(m + 2)$이고, $\operatorname{Leg}_n^{(m+1)}(x)$의 계수는 모두
$$
\begin{aligned}
&n(n + 1) - m(m + 1) - 2(m + 1) \\
&\quad = n(n + 1) - (m + 1)(m + 2)
\end{aligned}
$$
이다. 이것이 $m + 1$에서의 등식이다.

**(4)** $n \ge 1$이고 $D = \operatorname{Leg}_{n+1}' - \operatorname{Leg}_{n-1}'$이라 하자. $\operatorname{Leg}_{n+1}'$은 차수가 $n$이고 최고차계수가 $(n + 1)\kappa_{n+1}$이며, $\operatorname{Leg}_{n-1}'$은 영함수이거나 차수가 $n$보다 작다. 따라서 $D$는 차수가 $n$이고 최고차계수가 $(n + 1)\kappa_{n+1}$인 다항함수이다. 또
$$
\begin{aligned}
\frac{\kappa_{n+1}}{\kappa_n} &= \frac{(2n + 2)(2n + 1)}{2(n + 1)^2} \\
&= \frac{2n + 1}{n + 1}
\end{aligned}
$$
이므로 그 최고차계수는 $(2n + 1)\kappa_n$이다. $r$를 $\deg r < n$인 다항함수라 하고 $g = \operatorname{Leg}_{n+1} - \operatorname{Leg}_{n-1}$로 두면, 부분적분으로
$$
\begin{aligned}
&\int_{-1}^1 D(x)\,r(x)\,dx \\
&\quad = g(1)r(1) - g(-1)r(-1) \\
&\qquad - \int_{-1}^1 g(x)\,r'(x)\,dx
\end{aligned}
$$
이다. 르장드르 다항식의 (1)의 (iii)에 의해 $g(1) = 1 - 1 = 0$이고 $g(-1) = (-1)^{n+1} - (-1)^{n-1} = 0$이다. $r'$은 영함수이거나 차수가 $n - 1$보다 작으므로 $\operatorname{Leg}_{n+1}$과도 $\operatorname{Leg}_{n-1}$과도 직교하고, 마지막 적분은 $0$이다. (가)에 의해 $D = (2n + 1)\operatorname{Leg}_n$이다.

**(2)와 (3)의 준비: $u_k$** $u_k$의 정의에서
$$
\begin{aligned}
\frac{u_{k+1}}{u_k} &= \frac{(2k + 2)(2k + 1)}{4(k + 1)^2} \\
&= \frac{2k + 1}{2k + 2}
\end{aligned}
$$
이다. 따라서 모든 $k$에서 $0 < u_k \le 1$이다. 또 [[binomial-series|이항급수]]의 계수 $\binom{-1/2}{k}$는 $\binom{-1/2}{0} = 1$이고
$$
\begin{aligned}
\binom{-1/2}{k+1} &= \binom{-1/2}{k}\cdot\frac{-\frac{1}{2} - k}{k + 1} \\
&= -\frac{2k + 1}{2k + 2}\binom{-1/2}{k}
\end{aligned}
$$
를 만족하므로, 귀납법으로 $u_k = (-1)^k\binom{-1/2}{k}$이다. $|w| < 1$인 실수 $w$에서 이항급수의 (4)를 $x = -w$로 쓰면
$$
(1 - w)^{-1/2} = \sum_{k=0}^{\infty} u_k w^k
$$
이다. $0 < u_k \le 1$이므로 이 급수는 $|w| < 1$에서 절대수렴한다. 양변을 제곱하면 왼쪽은 [[real-power|양수의 실수 거듭제곱]]의 (4)에 의해 $(1 - w)^{-1} = \sum_{n=0}^{\infty} w^n$이고, 오른쪽은 [[algebra-of-power-series|멱급수의 합과 곱]]의 (2)에 의해 계수가 $\sum_{k=0}^{n} u_k u_{n-k}$인 멱급수의 합이다. [[uniqueness-of-power-series-coefficients|멱급수의 계수는 하나로 정해진다]]의 (4)에 의해
$$
\sum_{k=0}^{n} u_k u_{n-k} = 1 \qquad (n \ge 0)
$$
이다. 이것이 (3)의 둘째 식이다.

**켤레와 곱하기** $\theta$를 실수, $t$를 $|t| < 1$인 실수라 하고 $z = t\exp(i\theta)$로 두자. $|z| = |t| < 1$이고 $|u_k z^k| \le |t|^k$이므로, [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (3)에 의해
$$
A = \sum_{k=0}^{\infty} u_k z^k
$$
은 절대수렴한다. [[complex-series|복소 급수]]의 (6)에 의해 $\overline{A} = \sum_{k=0}^{\infty} u_k \overline{z}^k$이고 이것도 절대수렴한다. [[cauchy-product-of-complex-series|복소 급수의 코시 곱]]의 (4)를 두 번 쓴다. 먼저 $A$와 $A$의 곱에서, 준비의 식과 복소 등비급수(복소 급수의 절대수렴의 (6)의 (i))로
$$
\begin{aligned}
A^2 &= \sum_{n=0}^{\infty}\Bigl(\sum_{k=0}^{n} u_k u_{n-k}\Bigr)z^n \\
&= \sum_{n=0}^{\infty} z^n = \frac{1}{1 - z}
\end{aligned}
$$
이다. 다음으로 $\overline{z} = t\exp(-i\theta)$이므로 $z^k\,\overline{z}^{n-k} = t^n\exp(i(2k - n)\theta)$이고([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]), $A$와 $\overline{A}$의 곱에서
$$
\begin{aligned}
|A|^2 &= A\,\overline{A} = \sum_{n=0}^{\infty} d_n t^n, \\
d_n &= \sum_{k=0}^{n} u_k u_{n-k}\exp(i(2k - n)\theta)
\end{aligned}
$$
이다. $d_n$의 켤레는 지수의 부호를 바꾼 합이고, $k$를 $n - k$로 바꾸어 더하면 다시 $d_n$이다. 그러므로 $d_n$은 실수이고 실수부만 모으면 $d_n = \sum_{k=0}^{n} u_k u_{n-k}\cos((2k - n)\theta)$이다. 코사인은 짝함수이므로
$$
d_n = \sum_{k=0}^{n} u_k u_{n-k}\cos((n - 2k)\theta)
$$
이다. 코사인의 절댓값은 $1$ 이하이므로 $|d_n| \le \sum_{k=0}^{n} u_k u_{n-k} = 1$이다.

**거리의 역수** $x = \cos\theta$로 두면
$$
\begin{aligned}
|1 - z|^2 &= (1 - t\cos\theta)^2 + (t\sin\theta)^2 \\
&= 1 - 2xt + t^2
\end{aligned}
$$
이고, $|z| < 1$이어서 $z \ne 1$이므로 이 값은 양수이다. $h(t) = \sum_{n=0}^{\infty} d_n t^n$은 $|A|^2$과 같으므로 $0$ 이상인 실수이고
$$
h(t)^2 = |A^2|^2 = \frac{1}{1 - 2xt + t^2}
$$
이다. 따라서 $|t| < 1$인 모든 $t$에서
$$
h(t) = (1 - 2xt + t^2)^{-1/2}
$$
이다.

**계수의 점화식** $h$는 $|t| < 1$에서 수렴하는 멱급수의 합이므로 항별로 미분할 수 있고 $h'(t) = \sum_{n=0}^{\infty}(n + 1)d_{n+1}t^n$이다([[termwise-differentiation-of-power-series|멱급수의 항별 미분]]의 (2)). 한편 [[chain-rule|연쇄 법칙]]과 양수의 실수 거듭제곱의 (7)에 의해
$$
\begin{aligned}
h'(t) &= -\tfrac{1}{2}(1 - 2xt + t^2)^{-3/2} \\
&\qquad \cdot (-2x + 2t),
\end{aligned}
$$
곧
$$
(1 - 2xt + t^2)\,h'(t) = (x - t)\,h(t)
$$
이다. 양쪽을 멱급수로 쓰고(멱급수의 합과 곱의 (1), (4)) 계수를 비교한다. $t^0$의 계수에서 $d_1 = x\,d_0$이다. $n \ge 1$이면 $t^n$의 계수에서
$$
\begin{aligned}
&(n + 1)d_{n+1} - 2xn\,d_n + (n - 1)d_{n-1} \\
&\quad = x\,d_n - d_{n-1},
\end{aligned}
$$
곧
$$
(n + 1)d_{n+1} = (2n + 1)x\,d_n - n\,d_{n-1}
$$
이다($n = 1$이면 왼쪽의 셋째 항은 $0$이고, $t^2h'(t)$에는 $t^1$의 항이 없으므로 맞다). $d_0 = u_0^2 = 1 = \operatorname{Leg}_0(x)$이고 $d_1 = x = \operatorname{Leg}_1(x)$이다. 르장드르 다항식의 (4)에 의해 $\operatorname{Leg}_n(x)$도 같은 점화식을 만족하므로, 귀납법으로 모든 $n$에서 $d_n = \operatorname{Leg}_n(x) = \operatorname{Leg}_n(\cos\theta)$이다. 이것이 (3)의 첫째 식이다.

**마무리** $|x| \le 1$이면 $x = \cos\theta$인 실수 $\theta$가 있다. $x \ge 0$이면 [[definition-of-pi|원주율]]의 (6)에 의해 그렇고, $x < 0$이면 $\cos\theta' = -x$인 $\theta'$을 잡아 $\theta = \theta' + \pi$로 두면 된다([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)). 그러므로 $|\operatorname{Leg}_n(x)| = |d_n| \le 1$이고, $h(t)$의 두 식에서 (2)가 나온다.
:::

## 예시와 반례

:::example[3차 르장드르 다항식의 코사인 꼴]
$n = 3$이면 $u_0u_3 = \frac{5}{16}$이고 $u_1u_2 = \frac{3}{16}$이므로 (3)은
$$
\begin{aligned}
&\operatorname{Leg}_3(\cos\theta) \\
&\quad = \tfrac{5}{8}\cos(3\theta) + \tfrac{3}{8}\cos\theta
\end{aligned}
$$
입니다. $\cos(3\theta) = 4(\cos\theta)^3 - 3\cos\theta$를 넣으면 $\frac{5}{2}(\cos\theta)^3 - \frac{3}{2}\cos\theta$가 되어 $\operatorname{Leg}_3(x) = \frac{1}{2}(5x^3 - 3x)$와 맞습니다. 계수의 합은 $\frac{5}{8} + \frac{3}{8} = 1$입니다.
:::

:::example[생성함수에 특별한 x 넣기]
$x = 1$이면 $1 - 2t + t^2 = (1 - t)^2$이므로 생성함수는 $\frac{1}{1 - t}$이고, 계수는 모두 $\operatorname{Leg}_n(1) = 1$입니다. $x = 0$이면 생성함수는 $(1 + t^2)^{-1/2}$입니다. 이것을 이항급수로 펼치면 홀수 차수의 항이 없고 $t^{2k}$의 계수가 $(-1)^k u_k$입니다. 그래서 $\operatorname{Leg}_{2k+1}(0) = 0$이고
$$
\operatorname{Leg}_{2k}(0) = (-1)^k u_k
$$
입니다. $k = 1$이면 $-\frac{1}{2}$, $k = 2$이면 $\frac{3}{8}$이고, 이것은 $\operatorname{Leg}_2(0)$, $\operatorname{Leg}_4(0)$과 같습니다.
:::

:::counterexample[구간 밖에서는 크기가 1을 넘는다]
(3)의 부등식에는 $|x| \le 1$이 필요합니다. $x = 2$이면 $\operatorname{Leg}_2(2) = \frac{1}{2}(12 - 1) = \frac{11}{2}$입니다. (2)의 급수도 $|t| < 1$ 전체에서 성립하지 않습니다. $x = 2$이고 $t = \frac{1}{2}$이면 $1 - 2xt + t^2 = -\frac{3}{4}$이므로 왼쪽의 제곱근이 없습니다.
:::

## 확인 질문

:::check[왜 1 − x² 을 곱해 두고 미분하는가?]
부분적분을 두 번 할 때 나오는 경계항을 없애기 위해서입니다. $1 - x^2$이 $x = 1$과 $x = -1$에서 $0$이므로 어떤 다항함수 $r$와 곱해도 경계항이 $0$입니다. 이 인수 없이 $\operatorname{Leg}_n''$만 생각하면 경계항이 남고, 차수도 $n - 2$로 내려가서 $\operatorname{Leg}_n$의 상수배가 될 수 없습니다($n \ge 2$).
:::

:::check[m 이 n 과 같으면 도함수의 방정식은 무엇을 말하는가?]
$m = n$이면 (1)의 (iii)의 마지막 계수가 $0$입니다. $\operatorname{Leg}_n^{(n)}$은 상수함수이므로 $\operatorname{Leg}_n^{(n+1)}$과 $\operatorname{Leg}_n^{(n+2)}$는 영함수이고, 등식은 $0 = 0$입니다. $m > n$이어도 세 항이 모두 $0$입니다.
:::
