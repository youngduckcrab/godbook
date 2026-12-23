---
title: 베르누이 다항함수
title_en: Bernoulli Polynomials
aliases: [베르누이 다항함수, 베르누이 다항식, 거듭제곱의 합의 공식, Bernoulli polynomial, Bernoulli polynomials, sums of powers]
kind: theorem
field: real-analysis
msc: ["11B68", "26C05", "42A16"]
level: undergrad
summary: "도함수가 하나 앞의 함수의 배수이고 0부터 1까지의 적분이 0 이라는 조건으로 베르누이 다항함수의 열이 하나로 정해짐을 보인다. 한 칸 옮긴 차가 거듭제곱이라는 것과 구간의 가운데 점에 대한 대칭을 얻고, 짝수 번째 함수에서 0 에서의 값을 뺀 것이 0 과 1 사이에서 부호를 바꾸지 않는다는 것을 롤의 정리로 증명한다. 푸리에 급수로 0 에서의 값을 짝수에서의 제타 함수의 값과 잇고, 거듭제곱의 합의 공식으로 마친다."
requires: [real-number-arithmetic, order-properties-of-reals, real-valued-function, absolute-value, power-of-a-real-number, mathematical-induction, interval, finite-sum-of-reals, series-indexed-from-zero, telescoping-sum, factorial-from-zero, recursion-theorem, limit-of-sequence, limit-of-sum-and-product, sum-of-a-series, continuous-function, intermediate-value-theorem, derivative, derivative-rules, chain-rule, derivative-and-monotonicity, rolle-theorem, continuously-differentiable, riemann-integral, linearity-of-the-integral, monotonicity-of-the-integral, continuous-implies-integrable, antiderivative-and-integral-of-power, fundamental-theorem-of-calculus-first-form, integration-by-parts, change-of-variables, polynomial-function, coefficients-of-polynomial-function, cosine-and-sine, derivatives-of-cosine-and-sine, periodicity-of-trigonometric-functions, definition-of-pi, trigonometric-values-and-pi-estimates, periodic-function, fourier-coefficients, fourier-partial-sums, pointwise-convergence-for-piecewise-c1, zeta-at-even-integers, riemann-zeta-function]
proof: full
sources:
  - ref: dionne-numerical-analysis
    loc: "Bernoulli Polynomials 절, diff_int.tex:2013–2182"
    checked: original
    note: "2019–2026행의 정의는 이항계수가 든 합의 식 Σ C(n + 1, j)B_j(x) = (n + 1)xⁿ 으로 차례로 정하는 것이다. 이 항목은 도함수와 적분의 조건으로 정하고, 출처의 정의와 같은 다항함수라는 것은 출처의 2035–2045행의 명제에서 나온다. 그 명제에 도함수의 식, 한 칸 옮긴 차, 대칭이 있고, 이항계수로 적은 전개식도 있다. 2132–2182행의 보조정리가 (4)의 첫 문장이다. 출처는 근이 있다고 가정하고 번호를 내려가며 B₃ 의 근이 넷이 된다는 모순을 얻고, 이 항목은 홀수 번째 함수의 근을 번호를 올려 가며 다룬다."
  - ref: mathlib4-numerical-analysis
    loc: "bernoulli, Mathlib/NumberTheory/BernoulliPolynomials.lean:46; derivative_bernoulli, 같은 파일:115; sum_range_pow_eq_bernoulli_sub, 같은 파일:151; bernoulli_eval_one_add, 같은 파일:201; bernoulli_eval_one_sub, 같은 파일:239; integral_bernoulliFun, Mathlib/NumberTheory/ZetaValues.lean:114; bernoulliFourierCoeff_eq, 같은 파일:248; hasSum_zeta_nat, 같은 파일:429"
    checked: original
    note: "베르누이 수를 계수로 하는 다항식으로 정하고, 도함수의 식, 한 칸 옮긴 값, 대칭, 거듭제곱의 합, 0 부터 1 까지의 적분을 차례로 증명한다. ZetaValues.lean 은 부분적분의 점화식으로 푸리에 계수를 구해 짝수에서의 제타 함수의 값을 얻는다. 이 항목의 (5)는 같은 길을 코사인만으로 적었고, 제타 함수의 값은 이미 정해진 이름 b_k 와 견준다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[polynomial-function|다항함수]], $t^k$, $\mathcal{P}_n$은 그 항목의 것이고, 차수와 최고차계수는 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 것이다. 다항함수 $p$에 대하여 $\int_0^1 p$는 $[0, 1]$로 제한한 함수의 [[riemann-integral|리만 적분]]이다. 계승은 $0! = 1$인 [[factorial-from-zero|0부터의 계승]]이다.

**베르누이 다항함수.** $0$부터 번호가 붙은 다항함수의 열 $(\operatorname{Ber}_n)_{n \ge 0}$ 가운데
$$
\begin{gathered}
\operatorname{Ber}_0 = t^0, \\
\operatorname{Ber}_n' = n\operatorname{Ber}_{n-1} \quad (n \ge 1), \\
\int_0^1 \operatorname{Ber}_n = 0 \quad (n \ge 1)
\end{gathered}
$$
을 만족하는 것이 정확히 하나 있다. $\operatorname{Ber}_n$을 $n$번째 **베르누이 다항함수**(Bernoulli polynomial)라 한다. 다음이 성립한다. $x$는 실수이다.

1. (차수와 처음 다섯) $\operatorname{Ber}_n$은 차수가 $n$이고 최고차계수가 $1$이다. 또
   $$
   \begin{gathered}
   \operatorname{Ber}_1(x) = x - \frac{1}{2}, \\
   \operatorname{Ber}_2(x) = x^2 - x + \frac{1}{6}, \\
   \operatorname{Ber}_3(x) = x^3 - \frac{3}{2}x^2 + \frac{1}{2}x, \\
   \operatorname{Ber}_4(x) = x^4 - 2x^3 + x^2 - \frac{1}{30}
   \end{gathered}
   $$
   이다.
2. (한 칸 옮기기) $n \ge 1$이면 $\operatorname{Ber}_n(x + 1) - \operatorname{Ber}_n(x) = nx^{n-1}$이다. 특히 $n \ge 2$이면 $\operatorname{Ber}_n(1) = \operatorname{Ber}_n(0)$이다.
3. (대칭) $\operatorname{Ber}_n(1 - x) = (-1)^n\operatorname{Ber}_n(x)$이다. 특히 $n$이 홀수이면 $\operatorname{Ber}_n(1/2) = 0$이고, $n$이 $3$ 이상인 홀수이면 $\operatorname{Ber}_n(0) = \operatorname{Ber}_n(1) = 0$이다.
4. (부호) $k \ge 1$이라 하자. $0 < x < 1$인 모든 $x$에서 $\operatorname{Ber}_{2k}(x) \ne \operatorname{Ber}_{2k}(0)$이다. 이 차 $\operatorname{Ber}_{2k}(x) - \operatorname{Ber}_{2k}(0)$의 부호는 $0 < x < 1$인 모든 $x$에서 같다.
5. (짝수에서의 제타 함수의 값) $k \ge 1$이라 하고, $\zeta(2k)$와 $b_k$를 [[zeta-at-even-integers|짝수에서의 제타 함수의 값]]의 것이라 하자. 그러면
   $$
   \begin{aligned}
   &\operatorname{Ber}_{2k}(0) \\
   &\quad = (-1)^{k+1}\,\frac{2\,(2k)!\,\zeta(2k)}{(2\pi)^{2k}} \\
   &\quad = \frac{(2k)!}{4^k}\,b_k
   \end{aligned}
   $$
   이다. 따라서 $\operatorname{Ber}_{2k}(0) \ne 0$이고
   $$
   \frac{|\operatorname{Ber}_{2k}(0)|}{(2k)!} \le \frac{4}{(2\pi)^{2k}}
   $$
   이며, (4)의 차는 $k$가 짝수이면 양수, 홀수이면 음수이다.
6. (거듭제곱의 합) $n$이 $0$ 이상인 정수이고 $N$이 자연수이면
   $$
   \begin{aligned}
   &\sum_{j=0}^{N-1} j^n \\
   &\quad = \frac{\operatorname{Ber}_{n+1}(N) - \operatorname{Ber}_{n+1}(0)}{n + 1}
   \end{aligned}
   $$
   이다. $n = 0$이면 $0^0 = 1$로 읽는다.
:::

:::english
There is exactly one sequence of polynomial functions $(\operatorname{Ber}_n)_{n \ge 0}$ with $\operatorname{Ber}_0 = 1$ and, for $n \ge 1$, $\operatorname{Ber}_n' = n\operatorname{Ber}_{n-1}$ and $\int_0^1 \operatorname{Ber}_n = 0$. These are the **Bernoulli polynomials**.

1. $\operatorname{Ber}_n$ has degree $n$ and leading coefficient $1$. The first ones are $\operatorname{Ber}_1(x) = x - \frac12$, $\operatorname{Ber}_2(x) = x^2 - x + \frac16$, $\operatorname{Ber}_3(x) = x^3 - \frac32 x^2 + \frac12 x$, $\operatorname{Ber}_4(x) = x^4 - 2x^3 + x^2 - \frac1{30}$.
2. For $n \ge 1$, $\operatorname{Ber}_n(x + 1) - \operatorname{Ber}_n(x) = nx^{n-1}$. In particular $\operatorname{Ber}_n(1) = \operatorname{Ber}_n(0)$ for $n \ge 2$.
3. $\operatorname{Ber}_n(1 - x) = (-1)^n\operatorname{Ber}_n(x)$. So $\operatorname{Ber}_n(1/2) = 0$ for odd $n$, and $\operatorname{Ber}_n(0) = \operatorname{Ber}_n(1) = 0$ for odd $n \ge 3$.
4. For $k \ge 1$ the difference $\operatorname{Ber}_{2k}(x) - \operatorname{Ber}_{2k}(0)$ is nonzero and has constant sign on $0 < x < 1$.
5. For $k \ge 1$, $\operatorname{Ber}_{2k}(0) = (-1)^{k+1}\frac{2(2k)!\zeta(2k)}{(2\pi)^{2k}} = \frac{(2k)!}{4^k}b_k$, where $b_k$ is the number defined in the linked entry. Hence $\operatorname{Ber}_{2k}(0) \ne 0$ and $|\operatorname{Ber}_{2k}(0)|/(2k)! \le 4/(2\pi)^{2k}$, and the difference in (4) is positive for even $k$ and negative for odd $k$.
6. For $n \ge 0$ and $N \ge 1$, $\sum_{j=0}^{N-1} j^n = \frac{\operatorname{Ber}_{n+1}(N) - \operatorname{Ber}_{n+1}(0)}{n+1}$ (with $0^0 = 1$).
:::

## 직관

$t^n$은 미분하면 $nt^{n-1}$이 됩니다. 베르누이 다항함수도 같은 규칙을 따르고, 적분할 때 남는 상수만 다르게 정합니다. $t^n$은 $0$에서의 값이 $0$이 되도록, $\operatorname{Ber}_n$은 $[0, 1]$에서의 평균이 $0$이 되도록 정한 것입니다.

평균이 $0$이라는 조건은 $n \ge 2$에서 양 끝의 값을 같게 만듭니다. $\operatorname{Ber}_n(1) - \operatorname{Ber}_n(0)$은 도함수 $n\operatorname{Ber}_{n-1}$의 적분이기 때문입니다. 그래서 어떤 함수의 적분을 $\operatorname{Ber}_n$을 써서 되풀이해 부분적분하면, 끝점의 항이 그 함수의 도함수의 두 끝에서의 차로 정리됩니다.

많은 책은 $\operatorname{Ber}_n(0)$을 베르누이 수라 부르고 기호를 따로 둡니다. 여기서는 그 기호를 두지 않고 $\operatorname{Ber}_n(0)$으로 적습니다.

## 증명

:::idea
유일성이 도구가 됩니다. 새 열이 같은 세 조건을 만족하는지 확인하면 그것이 같은 열임을 압니다. (4)는 롤의 정리로 도함수의 근을 세어 얻고, (5)는 $\operatorname{Ber}_{2k}$를 주기함수로 이어 붙여 $0$에서 푸리에 급수의 값을 읽습니다.
:::

:::hint
(3)에서 $x$에서의 값이 $(-1)^n\operatorname{Ber}_n(1 - x)$인 다항함수의 열이 정의의 세 조건을 만족하는지 보세요.
:::

:::hint
(4)를 바로 보이기 전에, 홀수 번째 함수 $\operatorname{Ber}_{2k+1}$이 $0 < x < 1/2$에서 근을 갖지 않는다는 것을 $k$에 대한 귀납으로 보이세요.
:::

:::hint
(5)에서는 $\int_0^1 \operatorname{Ber}_{2k}(x)\cos(2\pi nx)\,dx$를 두 번 부분적분해 $k$를 하나 줄이는 식을 얻으세요.
:::

:::proof
**존재와 유일성.** $p = a_0t^0 + \cdots + a_mt^m$이 다항함수이면 $x$에서의 값이 $\int_0^x p = \sum_{j=0}^{m} \frac{a_j}{j + 1}x^{j+1}$인 함수 $\hat p$도 다항함수이고 $\hat p' = p$이다([[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)). 다항함수 전체의 집합 위에서 $g(n, p) = n\bigl(\hat p - (\int_0^1 \hat p)\,t^0\bigr)$로 정하면, [[recursion-theorem|재귀 정리]]에 의해 $\operatorname{Ber}_0 = t^0$이고 모든 $n \ge 1$에서 $\operatorname{Ber}_n = g(n, \operatorname{Ber}_{n-1})$인 열이 있다. $g(n, p)' = np$이고 $\int_0^1 g(n, p) = 0$이므로 세 조건이 성립한다.

$(q_n)_{n \ge 0}$도 세 조건을 만족한다고 하자. $q_0 = \operatorname{Ber}_0$이다. $n \ge 1$이고 $q_{n-1} = \operatorname{Ber}_{n-1}$이면 $q_n' = \operatorname{Ber}_n'$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (2)에 의해 $q_n - \operatorname{Ber}_n$은 상수함수이고, $[0, 1]$에서의 적분이 $0$이므로 그 상수는 $0$이다. 귀납에 의해 모든 $n$에서 $q_n = \operatorname{Ber}_n$이다.

**1의 증명.** $n = 0$이면 분명하다. $n \ge 1$이고 $\operatorname{Ber}_{n-1}$이 차수 $n - 1$, 최고차계수 $1$이면, 위의 $\hat p$의 식에서 $n\hat p$는 차수가 $n$이고 최고차계수가 $n \cdot \frac{1}{n} = 1$이다. 상수항을 바꾸어도 $n \ge 1$이므로 둘은 그대로이다. 처음 다섯은 정의의 조건으로 확인한다. 적은 식들의 도함수는 차례로 $1$, $2x - 1 = 2\operatorname{Ber}_1(x)$, $3x^2 - 3x + \frac{1}{2} = 3\operatorname{Ber}_2(x)$, $4x^3 - 6x^2 + 2x = 4\operatorname{Ber}_3(x)$이다. $[0, 1]$에서의 적분은 $\frac{1}{2} - \frac{1}{2}$, $\frac{1}{3} - \frac{1}{2} + \frac{1}{6}$, $\frac{1}{4} - \frac{1}{2} + \frac{1}{4}$, $\frac{1}{5} - \frac{1}{2} + \frac{1}{3} - \frac{1}{30}$이고 모두 $0$이다. 유일성의 증명은 앞의 다섯 항에만 써도 같으므로 이 식들이 $\operatorname{Ber}_1, \dots, \operatorname{Ber}_4$이다.

**2의 증명.** $n \ge 2$이면 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리]]의 (2)에 의해 $\operatorname{Ber}_n(1) - \operatorname{Ber}_n(0) = \int_0^1 n\operatorname{Ber}_{n-1} = 0$이다. $D_n(x) = \operatorname{Ber}_n(x + 1) - \operatorname{Ber}_n(x)$로 두고 $D_n(x) = nx^{n-1}$을 $n$에 대한 귀납으로 보인다. $n = 1$이면 $D_1(x) = 1$이다. $n \ge 2$이고 $n - 1$에서 성립하면
$$
\begin{aligned}
D_n'(x) &= nD_{n-1}(x) \\
&= n(n - 1)x^{n-2}
\end{aligned}
$$
이고, 이것은 $nx^{n-1}$의 도함수이다. 두 함수는 $x = 0$에서 모두 $0$이므로 같다.

**3의 증명.** $x$에서의 값이 $q_n(x) = (-1)^n\operatorname{Ber}_n(1 - x)$인 함수는 다항함수이다. $q_0 = t^0$이고, $n \ge 1$이면 연쇄법칙에 의해
$$
\begin{aligned}
q_n'(x) &= (-1)^{n+1}\,n\operatorname{Ber}_{n-1}(1 - x) \\
&= n\,q_{n-1}(x)
\end{aligned}
$$
이다. [[change-of-variables|치환적분]]의 (3)에 의해 $\int_0^1 \operatorname{Ber}_n(1 - x)\,dx = \int_0^1 \operatorname{Ber}_n = 0$이다. 유일성에 의해 모든 $n$에서 $q_n = \operatorname{Ber}_n$이고, 양쪽에 $(-1)^n$을 곱하면 진술의 식이다. $n$이 홀수이면 $x = 1/2$에서 $\operatorname{Ber}_n(1/2) = -\operatorname{Ber}_n(1/2)$이므로 $0$이다. $n$이 $3$ 이상인 홀수이면 $x = 0$에서 $\operatorname{Ber}_n(1) = -\operatorname{Ber}_n(0)$이고 (2)에 의해 $\operatorname{Ber}_n(1) = \operatorname{Ber}_n(0)$이므로 둘 다 $0$이다.

**4의 증명.** 먼저 $0$ 이상인 모든 정수 $k$에서 다음을 귀납으로 보인다: $\operatorname{Ber}_{2k+1}$은 $0 < x < \frac{1}{2}$에서 근을 갖지 않는다. $k = 0$이면 $\operatorname{Ber}_1(x) = x - \frac{1}{2} < 0$이다. $k \ge 1$이고 $k - 1$에서 성립한다고 하자. $0 < c < \frac{1}{2}$이고 $\operatorname{Ber}_{2k+1}(c) = 0$인 $c$가 있다고 하자. $2k + 1 \ge 3$이므로 (3)에 의해 $\operatorname{Ber}_{2k+1}$은 $0$, $c$, $\frac{1}{2}$에서 모두 $0$이다. [[rolle-theorem|롤의 정리]]에 의해 도함수 $(2k + 1)\operatorname{Ber}_{2k}$가 $0$인 $u$, $v$가 $0 < u < c < v < \frac{1}{2}$에 있다. $\operatorname{Ber}_{2k}(u) = \operatorname{Ber}_{2k}(v) = 0$이므로 다시 롤의 정리에 의해 도함수 $2k\operatorname{Ber}_{2k-1}$이 $0$인 점이 $u$와 $v$ 사이에 있고, 이 점은 $0$과 $\frac{1}{2}$ 사이에 있다. 이것은 $k - 1$에서의 결론과 어긋난다.

(3)의 대칭에 의해 $\operatorname{Ber}_{2k+1}$은 $\frac{1}{2} < x < 1$에서도 근을 갖지 않는다. 따라서 $k \ge 0$이면 $0 < x < 1$에서 $\operatorname{Ber}_{2k+1}$의 근은 $\frac{1}{2}$뿐이다.

이제 $k \ge 1$이고 $0 < c < 1$이며 $\operatorname{Ber}_{2k}(c) = \operatorname{Ber}_{2k}(0)$이라고 하자. (2)에 의해 $\operatorname{Ber}_{2k}(1)$도 같은 값이다. 롤의 정리에 의해 도함수 $2k\operatorname{Ber}_{2k-1}$이 $0$인 점이 $0$과 $c$ 사이에 하나, $c$와 $1$ 사이에 하나 있다. 서로 다른 두 점이 모두 $0$과 $1$ 사이에 있으므로 $\operatorname{Ber}_{2k-1}$의 근이 $\frac{1}{2}$뿐이라는 것과 어긋난다. 따라서 그런 $c$가 없다. 차의 부호가 두 점에서 다르면 [[intermediate-value-theorem|사잇값 정리]]의 (1)에 의해 그 사이에 차가 $0$인 점이 있어야 하므로, 부호는 모두 같다.

**5의 증명.** $k \ge 0$과 자연수 $n$에 대하여
$$
J_k(n) = \int_0^1 \operatorname{Ber}_{2k}(x)\cos(2\pi nx)\,dx
$$
로 두고 $\theta = 2\pi n$이라 쓴다. $\sin 0 = \sin\theta = 0$이고 $\cos 0 = \cos\theta = 1$이다([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]). $J_0(n) = \int_0^1 \cos(\theta x)\,dx = \frac{\sin\theta - \sin 0}{\theta} = 0$이다. $k \ge 1$이면 [[integration-by-parts|부분적분]]의 (1)을 두 번 써서
$$
\begin{aligned}
J_k(n) &= -\frac{2k}{\theta}\int_0^1 \operatorname{Ber}_{2k-1}(x) \\
&\qquad\quad \cdot \sin(\theta x)\,dx \\
&= \frac{2k}{\theta^2}\bigl(\operatorname{Ber}_{2k-1}(1) \\
&\qquad\quad - \operatorname{Ber}_{2k-1}(0)\bigr) \\
&\quad - \frac{2k(2k - 1)}{\theta^2}J_{k-1}(n)
\end{aligned}
$$
를 얻는다. $k = 1$이면 괄호 안이 $1$이고 $J_0(n) = 0$이므로 $J_1(n) = \frac{2}{\theta^2}$이다. $k \ge 2$이면 (2)에 의해 괄호 안이 $0$이고 $J_k(n) = -\frac{2k(2k - 1)}{\theta^2}J_{k-1}(n)$이다. 귀납에 의해 모든 $k \ge 1$에서
$$
J_k(n) = (-1)^{k+1}\frac{(2k)!}{(2\pi n)^{2k}}
$$
이다.

$k \ge 1$이라 하고, $0 \le x \le 2\pi$에서 값이 $\operatorname{Ber}_{2k}\bigl(\frac{x}{2\pi}\bigr)$인 함수의 $2\pi$-[[periodic-function|주기적 연장]]을 $F : \mathbb{R} \to \mathbb{C}$라 하자. (2)에 의해 양 끝의 값이 같으므로 $F$는 연속이고(주기함수의 (5)), 적분가능한 $2\pi$-주기함수이다. $F$를 $[0, 2\pi]$로 제한한 것은 $\operatorname{Ber}_{2k}\bigl(\frac{x}{2\pi}\bigr)$, $[-2\pi, 0]$으로 제한한 것은 $\operatorname{Ber}_{2k}\bigl(\frac{x}{2\pi} + 1\bigr)$이고, 둘 다 연속미분가능하다. [[pointwise-convergence-for-piecewise-c1|조각마다 연속미분가능한 함수의 점별 수렴]]의 (3)을 점 $0$과 $\delta = 2\pi$로 쓰면 $F$의 푸리에 급수는 $0$에서 $F(0) = \operatorname{Ber}_{2k}(0)$으로 수렴한다. $F$는 실숫값이므로 [[fourier-coefficients|푸리에 계수]]의 (1)과 치환 $x = 2\pi s$에 의해
$$
\begin{aligned}
a_0(F) &= 2\int_0^1 \operatorname{Ber}_{2k} = 0, \\
a_n(F) &= 2J_k(n) \quad (n \ge 1)
\end{aligned}
$$
이다. [[fourier-partial-sums|푸리에 급수의 부분합]]의 (3)에 $x = 0$을 넣으면 사인이 든 항이 사라지고 $s_N(F; 0) = \sum_{n=1}^{N} 2J_k(n)$이므로
$$
\begin{aligned}
&s_N(F; 0) \\
&\quad = (-1)^{k+1}\,\frac{2\,(2k)!}{(2\pi)^{2k}}\sum_{n=1}^{N} \frac{1}{n^{2k}}
\end{aligned}
$$
이다. $N$번째 항이 $s_N(F; 0)$인 수열의 극한이 $\operatorname{Ber}_{2k}(0)$이고 짝수에서의 제타 함수의 값의 (1)에 의해 오른쪽의 합은 $\zeta(2k)$로 수렴하므로 첫째 등식이 나온다. $b_k = (-1)^{k+1}\frac{2\zeta(2k)}{\pi^{2k}}$이고 $(2\pi)^{2k} = 4^k\pi^{2k}$이므로 둘째 등식이 나온다.

$n^{2k} \ge n^2$이므로 $1 \le \zeta(2k) \le \zeta(2) = \frac{\pi^2}{6}$이고, $\pi < \frac{16}{5}$이므로([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)) $\zeta(2k) < \frac{256}{150} < 2$이다. 이것이 부등식을 준다. 끝으로 $\int_0^1 \bigl(\operatorname{Ber}_{2k} - \operatorname{Ber}_{2k}(0)\,t^0\bigr) = -\operatorname{Ber}_{2k}(0)$의 부호는 $(-1)^k$의 부호와 같다. (4)에 의해 차의 부호는 한 가지이고, 차가 $[0, 1]$에서 모두 $0$ 이상이면 적분도 $0$ 이상, 모두 $0$ 이하이면 적분도 $0$ 이하이므로 차의 부호는 $(-1)^k$의 부호이다.

**6의 증명.** (2)를 $n + 1$과 $x = j$에 쓰면 $\operatorname{Ber}_{n+1}(j + 1) - \operatorname{Ber}_{n+1}(j) = (n + 1)j^n$이다. $0 \le j \le N - 1$에서 더하면 [[telescoping-sum|망원 합]]의 (1)에 의해 왼쪽은 $\operatorname{Ber}_{n+1}(N) - \operatorname{Ber}_{n+1}(0)$이다.
:::

## 예시와 반례

:::example[세제곱의 합]
(6)에서 $n = 3$이면
$$
\begin{aligned}
\sum_{j=0}^{N-1} j^3 &= \frac{\operatorname{Ber}_4(N) - \operatorname{Ber}_4(0)}{4} \\
&= \frac{N^4 - 2N^3 + N^2}{4} \\
&= \Bigl(\frac{(N - 1)N}{2}\Bigr)^2
\end{aligned}
$$
입니다. $N = 4$이면 $0 + 1 + 8 + 27 = 36 = 6^2$입니다.
:::

:::example[짝수 번째 함수의 0에서의 값]
$\operatorname{Ber}_2(0) = \frac{1}{6}$, $\operatorname{Ber}_4(0) = -\frac{1}{30}$입니다. (5)와 $b_3 = \frac{2}{945}$, $b_4 = -\frac{1}{4725}$에서 $\operatorname{Ber}_6(0) = \frac{720}{64} \cdot \frac{2}{945} = \frac{1}{42}$, $\operatorname{Ber}_8(0) = -\frac{40320}{256 \cdot 4725} = -\frac{1}{30}$입니다. $b_5 = \frac{2}{93555}$에서 $\operatorname{Ber}_{10}(0) = \frac{5}{66}$입니다. 이 다섯 값의 절댓값은 처음 셋까지 줄어들다가 다시 커집니다. (5)의 부등식이 누르는 것은 $\operatorname{Ber}_{2k}(0)$ 자체가 아니라 $(2k)!$로 나눈 수입니다.
:::

:::counterexample[첫 번째 함수의 양 끝 값]
(2)의 뒤의 문장에서 $n \ge 2$를 뺄 수 없습니다. $\operatorname{Ber}_1(1) = \frac{1}{2}$이고 $\operatorname{Ber}_1(0) = -\frac{1}{2}$입니다. 같은 까닭으로 (3)의 마지막 문장에서도 $n = 1$은 빠집니다.
:::

:::counterexample[홀수 번째 함수에서의 부호]
(4)를 홀수 번째 함수로 바꾸면 성립하지 않습니다. $\operatorname{Ber}_3(x) = x\bigl(x - \frac{1}{2}\bigr)(x - 1)$이고 $\operatorname{Ber}_3(0) = 0$입니다. $\operatorname{Ber}_3$은 $0 < x < \frac{1}{2}$에서 양수, $\frac{1}{2} < x < 1$에서 음수입니다.
:::

## 확인 질문

:::check[적분이 0이라는 조건을 빼면 열은 하나로 정해지는가?]
정해지지 않습니다. $t^n$을 $n$번째 항으로 하는 열도 $t^0$에서 시작하고 $(t^n)' = nt^{n-1}$을 만족합니다. 이 열은 $\int_0^1 t^n = \frac{1}{n + 1}$이어서 셋째 조건만 어깁니다.
:::

:::check[다섯 번째 함수를 네 번째 함수에서 어떻게 얻는가?]
$5\operatorname{Ber}_4$를 적분하면 $x^5 - \frac{5}{2}x^4 + \frac{5}{3}x^3 - \frac{1}{6}x$에 상수를 더한 것입니다. (3)에 의해 $\operatorname{Ber}_5(0) = 0$이므로 상수는 $0$입니다. $x = 1$에서 $1 - \frac{5}{2} + \frac{5}{3} - \frac{1}{6} = 0$이 되어 맞습니다.
:::
