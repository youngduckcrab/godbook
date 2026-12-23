---
title: 에르미트 합과 지수함수의 어림
title_en: Exponential Estimate for Hermite Sums
aliases: [계수의 절댓값으로 만든 합, 에르미트 합의 어림, exponential estimate for Hermite sums, sum of absolute values of coefficients]
kind: lemma
field: number-theory
msc: ["11J81", "11C08"]
level: undergrad
summary: 다항식 f 의 계수의 절댓값과 r 의 거듭제곱으로 만든 합 cs_f(r) 를 두고, 이 합이 다항식의 합과 곱에 대하여 어떻게 어림되는지 보인다. exp(β) 와 f 의 0 에서의 에르미트 합의 곱은 β 에서의 에르미트 합과 (exp|β| − 1)·cs_f(|β|) 이내로 가깝고, 일차식 lX − lγ 들의 곱에서는 이 차가 2lM 의 거듭제곱으로 어림된다.
requires: [hermite-sum, polynomial-ring, evaluation-homomorphism, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomials-and-polynomial-functions, binomial-coefficient, factorial-from-zero, absolute-value, order-properties-of-reals, power-of-a-real-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, power-of-a-complex-number, complex-finite-sum, series-indexed-from-zero, sum-of-a-series, exponential-function, exponential-power-series, real-power, complex-series, absolute-convergence-of-complex-series, complex-exponential-function, mathematical-induction]
proof: full
sources:
  - ref: bernard-bertot-rideau-strub-transcendence
    loc: "2.2.1소절 Preliminary results on integrals, Lemma 2 와 증명 (p.3), 2.2.3소절 Main lemma, 식 (6) (p.3)"
    checked: original
    note: "출처의 Lemma 2 는 I_P(α) = ∫_0^1 αe^{−αx}P(αx)dx 에 대하여 I_P(α) = P_d(0) − e^{−α}P_d(α) 이다(P_d 는 도함수를 모두 더한 다항식). 양쪽에 e^α 를 곱하면 오른쪽이 이 항목의 (2)의 왼쪽 절댓값 안의 수이고, 출처는 그 크기를 적분과 구간 위의 상한으로 어림한다(식 (6)). 이 항목은 적분을 쓰지 않고 단항식마다 지수함수의 급수의 꼬리를 어림하며, |P(αx)| 의 상한 대신 계수의 절댓값으로 만든 합 cs_f 를 쓴다. 기호 cs_f 는 이 사이트가 붙였다."
  - ref: mathlib4-transcendental-numbers
    loc: "P, P_eq_integral_exp_mul_eval, P_le_aux, P_le, exp_polynomial_approx_aux 와 그 앞의 주석 (NumberTheory_Transcendental_Lindemann_AnalyticalPart.lean:51–146)"
    checked: original
    note: "형식 증명의 P f s 는 exp s 곱하기 도함수의 합의 0 에서의 값에서 s 에서의 값을 뺀 것으로, 이 항목의 (2)의 절댓값 안의 수와 같다. 형식 증명은 적분으로 어림하고, 주석은 'Jacobson finds a slightly different bound using the power series of eˣ' 라고 적는다. exp_polynomial_approx_aux 는 X^{q−1}p^q 꼴의 다항식에서 차가 c^q 이하인 c 가 있다는 것이고, 이 항목의 (3)은 일차식의 곱에서 그런 수를 (2lM)^s 로 밝힌다."
  - ref: afp-transcendental-numbers
    loc: "lindemann_weierstrass_integral, lindemann_weierstrass_integral_bound (E_Transcendental.thy:83–151, 161–197)"
    checked: original
    note: "형식 증명은 0 에서 u 까지의 선분 위에서 |f| ≤ C 이면 차가 |u|·exp(|u|)·C 이하라는 것을 선적분으로 보인다. 이 항목의 (2)는 C 대신 cs_f(|β|) 를, |u|exp(|u|) 대신 exp(|β|) − 1 을 쓴 꼴이다."
  - ref: popescu-lindemann-weierstrass
    loc: "2절 π is a transcendental number, 식 (2.5)–(2.7) (p.10–11); 3절 Lindemann-Weierstrass Theorem, 식 (3.12) (p.13)"
    checked: original
    note: "출처는 f_p(x)e^{−x} 를 0 에서 β_i 까지 적분하고 부분적분을 되풀이하여 I_p(i) = −e^{−β_i}F_p(β_i) + F_p(0) 을 얻는다(F_p 는 f_p 와 그 도함수를 모두 더한 다항식). e^{β_i} 를 곱하면 (2)의 절댓값 안의 수와 같은 꼴이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
에르미트 합 $\mathsf{H}(f; \beta)$는 [[hermite-sum|에르미트 합]], 다항식환과 계수 $\operatorname{coef}_k$, 읽는 약속은 [[polynomial-ring|다항식환]], 복소수의 절댓값은 [[modulus-of-complex-number|복소수의 절댓값]], 실수의 절댓값은 [[absolute-value|절댓값]]의 것이다. $\exp(\beta)$는 [[complex-exponential-function|복소 지수함수]], 실수 $x$의 $\exp(x)$는 [[exponential-function|지수함수]]의 것이다. 다항식 안의 정수 $l$은 상수 다항식 $\iota(l)$이고($\iota$는 [[complex-field|복소수체]]의 것), $l\gamma$는 $\iota(l)\gamma$이다.

**계수의 절댓값으로 만든 합.** $f \in \mathbb{C}[X]$와 $0$ 이상인 실수 $r$에 대하여, $k > N$인 모든 $k$에서 $\operatorname{coef}_k(f) = 0$인 $0$ 이상인 정수 $N$을 잡아
$$
\operatorname{cs}_f(r) = \sum_{k=0}^{N} |\operatorname{coef}_k(f)|\, r^k
$$
로 쓴다($r^0 = 1$). $N$을 키우면 $0$인 항만 더 붙으므로 이 실수는 $N$에 상관없다.

다음이 성립한다. 아래에서 $f, g \in \mathbb{C}[X]$이고 $r$은 $0$ 이상인 실수, $\beta$는 복소수이다.

1. ($\operatorname{cs}$의 성질)
   - (i) $0 \le \operatorname{cs}_f(r)$이고, $r \le s$이면 $\operatorname{cs}_f(r) \le \operatorname{cs}_f(s)$이다. 모든 복소수 $z$에서 $|f(z)| \le \operatorname{cs}_f(|z|)$이다.
   - (ii) $\operatorname{cs}_{f+g}(r) \le \operatorname{cs}_f(r) + \operatorname{cs}_g(r)$이고, $c \in \mathbb{C}$이면 $\operatorname{cs}_{cf}(r) = |c|\operatorname{cs}_f(r)$이다.
   - (iii) $\operatorname{cs}_{fg}(r) \le \operatorname{cs}_f(r)\operatorname{cs}_g(r)$이다. 따라서 $0$ 이상인 정수 $n$과 $f_1, \dots, f_n \in \mathbb{C}[X]$에 대하여 $\operatorname{cs}_{f_1 \cdots f_n}(r) \le \operatorname{cs}_{f_1}(r) \cdots \operatorname{cs}_{f_n}(r)$이고, $0$ 이상인 정수 $e$에 대하여 $\operatorname{cs}_{f^e}(r) \le \operatorname{cs}_f(r)^e$이다($n = 0$과 $e = 0$에서는 양쪽이 $1$이다).
   - (iv) $a, b \in \mathbb{C}$이면 $\operatorname{cs}_{aX + b}(r) = |a| r + |b|$이다. 특히 정수 $l$과 복소수 $\gamma$에 대하여 $\operatorname{cs}_{lX - l\gamma}(r) = |l|(r + |\gamma|)$이다.
2. (지수함수의 어림)
   $$
   \begin{aligned}
   &\bigl|\exp(\beta)\,\mathsf{H}(f; 0) - \mathsf{H}(f; \beta)\bigr| \\
   &\quad \le \bigl(\exp(|\beta|) - 1\bigr)\operatorname{cs}_f(|\beta|) \\
   &\quad \le \exp(|\beta|)\operatorname{cs}_f(|\beta|)
   \end{aligned}
   $$
   이다.
3. (일차식의 곱) $l$이 정수, $M$이 $0$ 이상인 실수, $n$이 $0$ 이상인 정수라 하자. 복소수의 열 $\gamma_1, \dots, \gamma_n$과 $0$ 이상인 정수의 열 $e_1, \dots, e_n$에 대하여 $f = (lX - l\gamma_1)^{e_1} \cdots (lX - l\gamma_n)^{e_n}$, $e = e_1 + \cdots + e_n$으로 두자. $|\beta| \le M$이고 모든 $k$에서 $|\gamma_k| \le M$이면
   $$
   \begin{aligned}
   &\operatorname{cs}_f(|\beta|) \le (2|l|M)^e, \\
   &\bigl|\exp(\beta)\,\mathsf{H}(f; 0) - \mathsf{H}(f; \beta)\bigr| \\
   &\quad \le \exp(|\beta|)\,(2|l|M)^e
   \end{aligned}
   $$
   이다. 여기에 더하여 $l \ge 1$, $M \ge 1$이고 $s$, $p$가 $e \le sp$인 $0$ 이상인 정수이면 $(2lM)^e \le \bigl((2lM)^s\bigr)^p$이다.
:::

:::english
The Hermite sum $\mathsf{H}(f; \beta)$ is that of Hermite sums, the polynomial ring, the coefficients $\operatorname{coef}_k$ and the reading convention are those of the polynomial ring, the absolute value of complex numbers is the modulus, and that of real numbers is the usual absolute value. $\exp(\beta)$ is the complex exponential function, and $\exp(x)$ for a real number $x$ is the exponential function. An integer $l$ inside a polynomial is the constant polynomial $\iota(l)$ ($\iota$ is that of the field of complex numbers), and $l\gamma$ is $\iota(l)\gamma$.

**The sum formed with the absolute values of the coefficients.** For $f \in \mathbb{C}[X]$ and a nonnegative real number $r$, take a nonnegative integer $N$ with $\operatorname{coef}_k(f) = 0$ for all $k > N$ and write
$$
\operatorname{cs}_f(r) = \sum_{k=0}^{N} |\operatorname{coef}_k(f)|\, r^k
$$
(where $r^0 = 1$). Enlarging $N$ only adds terms equal to $0$, so this real number does not depend on $N$.

The following hold. Below, $f, g \in \mathbb{C}[X]$, $r$ is a nonnegative real number and $\beta$ is a complex number.

1. (Properties of $\operatorname{cs}$)
   - (i) $0 \le \operatorname{cs}_f(r)$, and $\operatorname{cs}_f(r) \le \operatorname{cs}_f(s)$ if $r \le s$. For every complex number $z$ we have $|f(z)| \le \operatorname{cs}_f(|z|)$.
   - (ii) $\operatorname{cs}_{f+g}(r) \le \operatorname{cs}_f(r) + \operatorname{cs}_g(r)$, and $\operatorname{cs}_{cf}(r) = |c|\operatorname{cs}_f(r)$ for $c \in \mathbb{C}$.
   - (iii) $\operatorname{cs}_{fg}(r) \le \operatorname{cs}_f(r)\operatorname{cs}_g(r)$. Hence $\operatorname{cs}_{f_1 \cdots f_n}(r) \le \operatorname{cs}_{f_1}(r) \cdots \operatorname{cs}_{f_n}(r)$ for a nonnegative integer $n$ and $f_1, \dots, f_n \in \mathbb{C}[X]$, and $\operatorname{cs}_{f^e}(r) \le \operatorname{cs}_f(r)^e$ for a nonnegative integer $e$ (for $n = 0$ and for $e = 0$ both sides are $1$).
   - (iv) If $a, b \in \mathbb{C}$, then $\operatorname{cs}_{aX + b}(r) = |a| r + |b|$. In particular $\operatorname{cs}_{lX - l\gamma}(r) = |l|(r + |\gamma|)$ for an integer $l$ and a complex number $\gamma$.
2. (Estimate for the exponential function) We have
   $$
   \begin{aligned}
   &\bigl|\exp(\beta)\,\mathsf{H}(f; 0) - \mathsf{H}(f; \beta)\bigr| \\
   &\quad \le \bigl(\exp(|\beta|) - 1\bigr)\operatorname{cs}_f(|\beta|) \\
   &\quad \le \exp(|\beta|)\operatorname{cs}_f(|\beta|) .
   \end{aligned}
   $$
3. (Products of linear polynomials) Let $l$ be an integer, $M$ a nonnegative real number and $n$ a nonnegative integer. For a sequence of complex numbers $\gamma_1, \dots, \gamma_n$ and a sequence of nonnegative integers $e_1, \dots, e_n$ put $f = (lX - l\gamma_1)^{e_1} \cdots (lX - l\gamma_n)^{e_n}$ and $e = e_1 + \cdots + e_n$. If $|\beta| \le M$ and $|\gamma_k| \le M$ for all $k$, then
   $$
   \begin{aligned}
   &\operatorname{cs}_f(|\beta|) \le (2|l|M)^e, \\
   &\bigl|\exp(\beta)\,\mathsf{H}(f; 0) - \mathsf{H}(f; \beta)\bigr| \\
   &\quad \le \exp(|\beta|)\,(2|l|M)^e .
   \end{aligned}
   $$
   If moreover $l \ge 1$, $M \ge 1$ and $s$, $p$ are nonnegative integers with $e \le sp$, then $(2lM)^e \le \bigl((2lM)^s\bigr)^p$.
:::

## 직관

$f = X^k$이면 $\mathsf{H}(X^k; \beta) = k! \sum_{i=0}^{k} \beta^i / i!$이므로, $\exp(\beta)\,k!$과의 차는 지수함수의 급수의 꼬리에 $k!$을 곱한 것입니다. 꼬리의 첫 항만 보아도 $k!\,\beta^{k+1}/(k + 1)! = \beta^{k+1}/(k + 1)$이어서 계승이 지워집니다. $\exp(\beta)\,k!$에는 계승이 붙어 있지만, 차의 절댓값은 $|\beta|^k$에 $k$와 상관없는 수 $\exp(|\beta|) - 1$을 곱한 것을 넘지 않습니다. (2)는 이 관계를 계수마다 적용해 더한 것이고, 그래서 오른쪽에 $f$의 계수의 절댓값이 나타납니다.

출처들은 같은 차를 적분으로 씁니다. $\exp(\beta)\,\mathsf{H}(f; 0) - \mathsf{H}(f; \beta)$는 $\beta \int_0^1 \exp(\beta - \beta x) f(\beta x)\,dx$와 같고, 부분적분을 되풀이하면 도함수의 합이 나옵니다. 여기서는 적분 대신 유한 합과 지수함수의 급수만 씁니다.

(3)은 이 어림을 실제로 쓰는 꼴입니다. 일차식 여러 개의 곱에서는 전개한 계수를 몰라도, 인수마다 $\operatorname{cs}$가 $2|l|M$ 이하이므로 인수의 개수만큼 거듭제곱하면 됩니다. 인수의 개수가 $sp$ 이하이면 어림은 $K = (2lM)^s$의 $p$제곱입니다. $l$, $M$, $s$를 $p$보다 먼저 정해 두면 $K$는 $p$와 상관없는 수입니다.

## 증명

:::idea
(1)의 (iii)은 $f$, $g$의 계수를 절댓값으로 바꾼 실수 계수 다항식 $F$, $G$를 두고 $\operatorname{cs}_f(r) = F(r)$로 읽는다. (2)는 단항식 $X^k$에서 차가 지수함수의 급수의 꼬리의 $k!$배라는 것을 쓰고, $k!\,j! \le (k + j)!$로 꼬리를 어림한 뒤 계수를 곱해 더한다.
:::

:::hint
$k \ge 0$, $j \ge 0$이면 $(k + j)! = k!\,j!\,C(k + j, k)$이고 $C(k + j, k) \ge 1$이다.
:::

:::hint
단항식에서 $\exp(\beta)\,k! - \mathsf{H}(X^k; \beta) = \sum_{i=k+1}^{\infty} \frac{k!}{i!}\beta^i$이다. $i = k + j$로 바꾼다.
:::

:::proof
$\mathbb{R}$와 $\mathbb{C}$에서는 [[finite-sums-in-a-ring|환의 유한 합]], 유한 곱, 거듭제곱, 정수배를 실수와 복소수를 다룬 강의의 것으로 읽어도 값이 같다([[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (5)). "복소 합"은 [[complex-finite-sum|복소수의 유한 합]], "거듭제곱"은 [[power-of-a-real-number|실수의 거듭제곱]], "순서"는 [[order-properties-of-reals|실수의 순서의 성질]]이다. $c_k = \operatorname{coef}_k(f)$, $d_k = \operatorname{coef}_k(g)$로 쓴다.

**1의 증명.** (i) 각 항 $|c_k| r^k$는 $0$ 이상이고(거듭제곱의 (6)의 (i)), $r \le s$이면 $r^k \le s^k$이다(거듭제곱의 (6)의 (ii)). 유한 합의 비교([[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 (6))로 두 부등식이 나온다. 또 $f(z) = \sum_{k=0}^{N} c_k z^k$이므로 복소 합의 (7), (8)과 $|c_k z^k| = |c_k|\,|z|^k$([[modulus-of-complex-number|복소수의 절댓값]]의 (3), [[power-of-a-complex-number|복소수의 거듭제곱]]의 (4))에 의해 $|f(z)| \le \operatorname{cs}_f(|z|)$이다.

(ii) [[complex-triangle-inequality|복소수의 삼각부등식]]에 의해 $|c_k + d_k| r^k \le |c_k| r^k + |d_k| r^k$이고, 두 다항식 모두에 맞는 $N$으로 더한다. $|c\,c_k| = |c|\,|c_k|$에서 둘째 등식이 나온다.

(iii) $F, G \in \mathbb{R}[X]$를 계수가 $\operatorname{coef}_k(F) = |c_k|$, $\operatorname{coef}_k(G) = |d_k|$인 다항식이라 하자. 그러면 $\operatorname{cs}_f(r) = F(r)$, $\operatorname{cs}_g(r) = G(r)$이다. 다항식의 곱의 정의와 복소 합의 (7), (8)에 의해 $0$ 이상인 모든 정수 $n$에서
$$
\begin{aligned}
|\operatorname{coef}_n(fg)| &= \Bigl|\sum_{k=0}^{n} c_k d_{n-k}\Bigr| \\
&\le \sum_{k=0}^{n} |c_k|\,|d_{n-k}| \\
&= \operatorname{coef}_n(FG)
\end{aligned}
$$
이다. $r^n$을 곱해 더하면 $\operatorname{cs}_{fg}(r) \le (FG)(r)$이고, [[evaluation-homomorphism|대입 준동형]]의 (2)에 의해 $(FG)(r) = F(r)G(r)$이다. 여러 개의 곱은 $n$에 대한 [[mathematical-induction|귀납법]]이다. $n = 0$이면 $\operatorname{cs}_1(r) = 1$이고, $n$에서 $n + 1$로는 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (2)와 앞의 부등식, $\operatorname{cs}_{f_{n+1}}(r) \ge 0$을 쓴다(순서의 (4)의 (iii)). 거듭제곱은 모든 $f_i$가 $f$인 경우이다.

(iv) $aX + b$의 계수는 $\operatorname{coef}_0 = b$, $\operatorname{coef}_1 = a$이고 나머지는 $0$이다. $a = \iota(l)$, $b = -\iota(l)\gamma$이면 $|a| r + |b| = |l| r + |l|\,|\gamma|$이다([[modulus-of-complex-number|복소수의 절댓값]]의 (2), (3), (5)).

**2의 증명.** 먼저 $f = X^k$라 하고 $D_k = \exp(\beta)\,k! - \mathsf{H}(X^k; \beta)$로 두자. [[hermite-sum|에르미트 합]]의 (3)과 [[complex-exponential-function|복소 지수함수]]의 정의, [[complex-series|복소 급수]]의 (4), (5)에 의해
$$
\begin{aligned}
D_k &= k!\sum_{i=0}^{\infty} \frac{\beta^i}{i!} - k!\sum_{i=0}^{k} \frac{\beta^i}{i!} \\
&= \sum_{i=k+1}^{\infty} \frac{k!}{i!}\,\beta^i \\
&= \sum_{j=1}^{\infty} \frac{k!}{(k + j)!}\,\beta^{k+j}
\end{aligned}
$$
이다. 마지막 등식은 $i \ge k + 1$에서 정해진 항의 급수를 $1$부터 다시 번호 붙인 것이다. 계승은 [[factorial-from-zero|0부터의 계승]]의 것이다. $j \ge 1$이면 $(k + j)! = k!\,j!\,C(k + j, k)$이고([[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (7)의 (ii)) $C(k + j, k) \ge 1$이므로([[binomial-coefficient|이항계수]]의 (2)) $k!/(k + j)! \le 1/j!$이다. 따라서 $j$번째 항의 절댓값은 $|\beta|^k \cdot |\beta|^j / j!$ 이하이다. [[exponential-power-series|지수함수의 멱급수]]의 (1)과 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 (8), [[sum-of-a-series|급수의 합]]의 (3)에 의해 $\sum_{j=1}^{\infty} |\beta|^k |\beta|^j / j! = |\beta|^k (\exp(|\beta|) - 1)$이므로, [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (3)(비교 판정법)에 의해
$$
|D_k| \le |\beta|^k \bigl(\exp(|\beta|) - 1\bigr)
$$
이다. 일반의 $f = \sum_{k=0}^{N} c_k X^k$에서는 에르미트 합의 (2)와 (3)에 의해 $\exp(\beta)\,\mathsf{H}(f; 0) - \mathsf{H}(f; \beta) = \sum_{k=0}^{N} c_k D_k$이고, 복소 합의 (7), (8)에 의해 그 절댓값은 $\sum_{k=0}^{N} |c_k|\,|\beta|^k (\exp(|\beta|) - 1) = (\exp(|\beta|) - 1)\operatorname{cs}_f(|\beta|)$ 이하이다. $\operatorname{cs}_f(|\beta|) \ge 0$이므로 둘째 부등식도 성립한다.

**3의 증명.** (1)의 (iv)에 의해 $\operatorname{cs}_{lX - l\gamma_k}(|\beta|) = |l|(|\beta| + |\gamma_k|) \le 2|l|M$이다. (1)의 (iii)과 순서의 (11)의 (i)에 의해 $\operatorname{cs}_f(|\beta|) \le (2|l|M)^{e_1} \cdots (2|l|M)^{e_n} = (2|l|M)^e$이다($n = 0$이면 양쪽이 $1$이다). 둘째 부등식은 (2)이다. $l \ge 1$이고 $M \ge 1$이면 $2lM \ge 2 > 1$이므로, $e \le sp$일 때 $(2lM)^{sp} = (2lM)^e (2lM)^{sp-e} \ge (2lM)^e$이고(거듭제곱의 (2), (6)의 (iv)), $(2lM)^{sp} = \bigl((2lM)^s\bigr)^p$이다.
:::

## 예시와 반례

:::example[$X^2(X - 1)^3$이 주는 $e$의 어림]
수 $e = \exp(1)$은 [[real-power|실수 지수의 거듭제곱]]의 것입니다. $f = X^2 (X - 1)^3 = X^5 - 3X^4 + 3X^3 - X^2$로 둡니다. $\mathsf{H}(f; 0) = 120 - 72 + 18 - 2 = 64$입니다. $f(X + 1) = (X + 1)^2 X^3 = X^5 + 2X^4 + X^3$이므로 $\mathsf{H}(f; 1) = 120 + 48 + 6 = 174$입니다. $\operatorname{cs}_f(1) = 1 + 3 + 3 + 1 = 8$이므로 (2)를 $\beta = 1$에 쓰면 $|64e - 174| \le 8(e - 1)$이고, $64$로 나누면 $\bigl|e - \tfrac{87}{32}\bigr| \le \tfrac{e - 1}{8}$입니다. $\tfrac{87}{32} = 2.71875$이고 실제 차는 약 $0.0005$이므로 이 $f$에서 어림은 넉넉합니다.
:::

:::counterexample[$\operatorname{cs}_f(|\beta|)$를 $|f(\beta)|$로 바꾸면 깨지는 예]
$f = X - 1$, $\beta = 1$로 둡니다. $\mathsf{H}(f; 0) = 1 - 1 = 0$이고 $f(X + 1) = X$이므로 $\mathsf{H}(f; 1) = 1$입니다. (2)의 왼쪽은 $|0 - 1| = 1$이지만 $\exp(1)\,|f(1)| = 0$입니다. $\operatorname{cs}_f(1) = 2$로는 $1 \le 2(e - 1)$이 되어 (2)가 맞습니다. $\beta$에서의 값만으로는 계수의 크기를 알 수 없습니다.
:::

## 확인 질문

:::check[$\beta = 0$이면 (2)는 무엇을 말하는가?]
맨 왼쪽과 가운데가 모두 $0$입니다. $\exp(0) = 1$이므로 왼쪽은 $|\mathsf{H}(f; 0) - \mathsf{H}(f; 0)| = 0$이고, 가운데의 $\exp(0) - 1$도 $0$입니다. 맨 오른쪽은 $\operatorname{cs}_f(0) = |\operatorname{coef}_0(f)|$이므로 $0$이 아닐 수 있습니다.
:::

:::check[$f = (3X)^2(3X - 1)^4$와 $\beta = \iota(1/3)$에 (3)을 쓰면 $\operatorname{cs}_f(1/3)$의 어림은?]
$l = 3$, $\gamma_1 = 0$, $\gamma_2 = \iota(1/3)$, $e_1 = 2$, $e_2 = 4$입니다. $M = 1/3$으로 잡으면 $2lM = 2$이고 $\operatorname{cs}_f(1/3) \le 2^6 = 64$입니다. $M = 1$로 잡으면 $6^6 = 46656$이 되어 더 거칠지만, 이때는 $M \ge 1$이므로 (3)의 마지막 문장도 쓸 수 있습니다. 실제 값은 (1)의 (iv)의 식을 인수마다 써서 $1^2 \cdot 2^4 = 16$ 이하입니다.
:::
