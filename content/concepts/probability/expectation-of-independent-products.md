---
title: 확률공간에서 독립과 곱의 기댓값
title_en: "Expectations of Products of Independent Random Variables on a Probability Space"
aliases: ["독립인 확률변수의 곱의 기댓값(측도론)", "상관없는 확률변수의 합의 분산", "쌍마다 독립인 확률변수의 합의 분산", "expectation of a product of independent random variables", "variance of a sum of uncorrelated random variables"]
kind: theorem
field: probability
msc: ["60A10", "60E05", "28A25"]
level: grad
summary: "독립인 두 σ-대수에 각각 가측인 확률변수의 곱의 기댓값이 기댓값의 곱이라는 것을, 0 이상인 경우와 적분가능한 경우에 곱측도 없이 단순함수로 증명한다. 여러 개의 곱으로 넓히고, 쌍마다 상관없는 확률변수의 합의 분산이 분산의 합이라는 것을 끌어낸다."
requires: [probability-space, independence-of-sigma-algebras, law-of-a-random-variable, measurable-function, extended-nonnegative-reals, simple-function-approximation, integral-of-nonnegative-simple-function, integral-of-nonnegative-measurable-function, monotone-convergence-theorem-for-integrals, integrable-function-for-a-measure, linearity-of-the-measure-integral, finite-sum-of-reals, finite-product-of-reals, geometric-series, expectation-of-product-of-independent]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "Theorem 5.13 (p.41–42), Remark 5.14, Corollary 5.15, Remark 5.16 (p.42); 5.4절 Proposition 5.25 (p.47–48), Theorem 5.26 (p.48)"
    checked: original
    note: "출처는 곱의 기댓값을 결합분포가 곱측도라는 것과 푸비니 정리로 얻는다(p.42). 이 항목은 곱측도를 쓰지 않고 단순함수로 어림해 단조 수렴으로 얻는다. 반례 '상관없지만 독립이 아닌 두 확률변수'는 출처 Remark 5.16(p.42)과 같은 물음에 대한 것이다. Proposition 5.25 의 (iii)은 독립인 둘의 합의 분산이 분산의 합이라는 것이고, 둘째 확인 질문의 평균의 분산은 Theorem 5.26 의 증명(p.48)에서 쓰는 어림과 같은 계산이다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "2.2절 (2.1) 뒤의 식 (p.22), Definition 2.2.13 과 그 뒤 (p.24)"
    checked: original
    note: "독립이면 곱의 기댓값이 기댓값의 곱이라는 것과, 독립이면 상관없지만 역은 성립하지 않는다는 것이 적혀 있다. 분산의 식 V[aX + bY] 는 p.24 에 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
확률공간, 확률변수, 기댓값, 분산, 공분산, 상관없다는 말은 [[probability-space|확률공간과 확률변수]]의 것이고, 부분 σ-대수와 확률변수의 독립, 쌍마다 독립은 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이다. $[0, \infty]$와 그 곱셈은 [[extended-nonnegative-reals|0 이상인 확장된 실수]]의 것이며 $0 \cdot \infty = 0$이다. 아래에서 $(\Omega, \mathcal{F}, P)$는 확률공간이고 $n$은 자연수이며, 확률변수는 모두 그 위의 것이다.

다음이 성립한다.

1. ($0$ 이상인 확률변수) $\mathcal{F}$의 부분 σ-대수 $\mathcal{G}$, $\mathcal{H}$가 독립이고, $0$ 이상인 확률변수 $X$, $Y$가 각각 $\mathcal{G}$-가측, $\mathcal{H}$-가측이면 $[0, \infty]$에서
   $$
   \mathbb{E}(XY) = \mathbb{E}(X)\,\mathbb{E}(Y)
   $$
   이다. 특히 $0$ 이상인 확률변수 $X$, $Y$가 독립이면 그렇다.
2. (적분가능한 확률변수) $\mathcal{G}$, $\mathcal{H}$가 (1)과 같고, 적분가능한 확률변수 $X$, $Y$가 각각 $\mathcal{G}$-가측, $\mathcal{H}$-가측이면 $XY$는 적분가능하고 $\mathbb{E}(XY) = \mathbb{E}(X)\,\mathbb{E}(Y)$이다.
3. (여러 개의 곱) $X_1, \dots, X_n$이 독립이고 모두 적분가능하면 $X_1 \cdots X_n$은 적분가능하고 $\mathbb{E}(X_1 \cdots X_n) = \mathbb{E}(X_1) \cdots \mathbb{E}(X_n)$이다.
4. (합의 분산)
   - (i) $X$, $Y$가 독립이고 분산이 있으면 상관없다.
   - (ii) $X_1, \dots, X_n$의 분산이 있고 번호가 다른 둘이 늘 상관없으면 $X_1 + \dots + X_n$의 분산이 있고
     $$
     \begin{aligned}
     &\operatorname{Var}(X_1 + \dots + X_n) \\
     &\quad = \sum_{i=1}^{n} \operatorname{Var}(X_i)
     \end{aligned}
     $$
     이다. 특히 분산이 있고 쌍마다 독립이면 그렇다.
5. (나누어 쓴 함수) $X_1, \dots, X_n$이 독립이고 $1 \le k < n$이며, $f : \mathbb{R}^k \to \mathbb{R}$와 $g : \mathbb{R}^{n-k} \to \mathbb{R}$가 [[law-of-a-random-variable|보렐 σ-대수]] $\mathscr{B}(\mathbb{R}^k)$, $\mathscr{B}(\mathbb{R}^{n-k})$에 대하여 가측이라 하자. $U = f(X_1, \dots, X_k)$, $V = g(X_{k+1}, \dots, X_n)$으로 두면 $U$와 $V$는 독립이다. 둘 다 적분가능하거나 둘 다 $0$ 이상이면 $\mathbb{E}(UV) = \mathbb{E}(U)\,\mathbb{E}(V)$이다.
:::

:::english
Let $(\Omega, \mathcal{F}, P)$ be a probability space and $n$ a natural number.

1. Let $\mathcal{G}$, $\mathcal{H}$ be independent sub-σ-algebras of $\mathcal{F}$, and let $X \ge 0$ be a $\mathcal{G}$-measurable and $Y \ge 0$ an $\mathcal{H}$-measurable random variable. Then $\mathbb{E}(XY) = \mathbb{E}(X)\mathbb{E}(Y)$ in $[0, \infty]$, with $0 \cdot \infty = 0$. In particular this holds for independent nonnegative random variables.
2. Let $\mathcal{G}$, $\mathcal{H}$ be as in (1), and let the integrable random variables $X$, $Y$ be $\mathcal{G}$-measurable and $\mathcal{H}$-measurable, respectively. Then $XY$ is integrable and $\mathbb{E}(XY) = \mathbb{E}(X)\mathbb{E}(Y)$.
3. If $X_1, \dots, X_n$ are independent and integrable, then $X_1 \cdots X_n$ is integrable and $\mathbb{E}(X_1 \cdots X_n) = \mathbb{E}(X_1) \cdots \mathbb{E}(X_n)$.
4. (i) Independent random variables with variances are uncorrelated. (ii) If $X_1, \dots, X_n$ have variances and any two with different indices are uncorrelated, then $X_1 + \dots + X_n$ has a variance and $\operatorname{Var}(X_1 + \dots + X_n) = \sum_{i=1}^{n} \operatorname{Var}(X_i)$. In particular this holds for pairwise independent random variables with variances.
5. Let $X_1, \dots, X_n$ be independent, $1 \le k < n$, and let $f : \mathbb{R}^k \to \mathbb{R}$ and $g : \mathbb{R}^{n-k} \to \mathbb{R}$ be Borel measurable. Then $U = f(X_1, \dots, X_k)$ and $V = g(X_{k+1}, \dots, X_n)$ are independent, and if both are integrable or both are nonnegative, $\mathbb{E}(UV) = \mathbb{E}(U)\mathbb{E}(V)$.
:::

## 직관

독립의 정의는 사건의 확률을 곱하라는 규칙입니다. 지시함수의 기댓값이 확률이므로, 이 규칙은 이미 지시함수 둘의 곱의 기댓값에 관한 식입니다. 이 정리는 그 식을 지시함수의 일차결합으로, 그리고 그 극한으로 넓힌 것입니다. 벽돌 하나에서 맞는 치수가 벽돌로 쌓은 벽에서도 맞는 것과 같습니다.

두 적분가능한 함수의 곱은 보통 적분가능하지 않습니다. 큰 값이 같은 자리에 겹치면 곱이 훨씬 커지기 때문입니다. 독립이면 한쪽이 클 때 다른 쪽도 크다는 치우침이 없어서 이런 일이 생기지 않습니다.

분산의 덧셈에는 독립 전체가 필요하지 않습니다. 합을 제곱하면 나오는 것이 둘씩의 곱뿐이므로 둘씩 상관없기만 하면 됩니다. 그래서 개수나 합의 흩어짐을 어림할 때에는 쌍마다 독립만 가정해도 되는 경우가 많습니다.

## 증명

:::idea
단순함수의 표준 근사열 $s_k^X$, $s_k^Y$는 각각 $\mathcal{G}$, $\mathcal{H}$에 가측이다. 두 단순함수의 곱은 $\chi_{A \cap B}$의 일차결합이므로 독립의 정의에서 식이 나오고, 단조 수렴으로 극한을 취한다. 분산은 합의 제곱을 풀어 공분산이 사라지는 것을 본다.
:::

:::hint
증가하는 두 열 $a_k$, $b_k$가 $[0, \infty]$에서 $a$, $b$로 가면 $a_kb_k$가 $ab$로 간다는 것을 먼저 보이라. $a = 0$이고 $b = \infty$인 경우를 따로 보라.
:::

:::proof
**(1)** 먼저 $[0, \infty)$의 단조증가열 $(a_k)$, $(b_k)$의 $[0, \infty]$에서의 극한을 $a$, $b$라 하면 $(a_kb_k)$가 단조증가이고 극한이 $ab$라는 것을 보인다. $k$와 $l$에 대하여 $m$이 둘 가운데 큰 것이면 $a_kb_l \le a_mb_m \le ab$이다. 따라서 $\lim a_mb_m$은 모든 $a_kb_l$의 상한 이상이고 $ab$ 이하이다. [[extended-nonnegative-reals|0 이상인 확장된 실수]]의 (6)의 (ii)를 $l$과 $k$에 차례로 쓰면 그 상한은 $ab$이다.

$X$, $Y$의 표준 근사열을 $u_k = s_k^X$, $v_k = s_k^Y$라 하자. [[simple-function-approximation|단순함수와 단순함수로 근사하기]]의 (6)을 가측공간 $(\Omega, \mathcal{G})$와 $(\Omega, \mathcal{H})$에 쓰면 $u_k$는 $\mathcal{G}$-단순함수, $v_k$는 $\mathcal{H}$-단순함수이고 점마다 증가하며 $X$, $Y$로 간다. 표준 표현으로 $u_k = \sum_{i=1}^{M} \alpha_i\chi_{A_i}$, $v_k = \sum_{j=1}^{N} \beta_j\chi_{B_j}$라 쓰면 $A_i \in \mathcal{G}$, $B_j \in \mathcal{H}$이고 $\alpha_i, \beta_j \ge 0$이다. $\chi_{A_i}\chi_{B_j} = \chi_{A_i \cap B_j}$이므로
$$
\begin{aligned}
&\mathbb{E}(u_kv_k) \\
&\quad = \sum_{i=1}^{M}\sum_{j=1}^{N} \alpha_i\beta_j\,P(A_i \cap B_j) \\
&\quad = \sum_{i=1}^{M}\sum_{j=1}^{N} \alpha_i\beta_j\,P(A_i)\,P(B_j) \\
&\quad = \mathbb{E}(u_k)\,\mathbb{E}(v_k)
\end{aligned}
$$
이다. $u_kv_k$는 점마다 증가하며 $XY$로 가므로 [[monotone-convergence-theorem-for-integrals|적분의 단조 수렴 정리]]의 (1)에 의해 왼쪽의 극한은 $\mathbb{E}(XY)$이다. 오른쪽의 극한은 그 정리와 처음에 보인 것에 의해 $\mathbb{E}(X)\,\mathbb{E}(Y)$이다. 독립인 $X$, $Y$에서는 $\mathcal{G} = \sigma(X)$, $\mathcal{H} = \sigma(Y)$로 둔다.

**(2)** $|X|$, $X^+$, $X^-$는 $\mathcal{G}$-가측이고 $|Y|$, $Y^+$, $Y^-$는 $\mathcal{H}$-가측이다. (1)에 의해 $\mathbb{E}(|XY|) = \mathbb{E}(|X|)\,\mathbb{E}(|Y|) < \infty$이므로 $XY$는 적분가능하다. $XY$를 네 곱 $X^{\pm}Y^{\pm}$으로 풀어 [[linearity-of-the-measure-integral|적분의 선형성과 단조성]]의 (1), (2)와 (1)을 쓰면
$$
\begin{aligned}
\mathbb{E}(XY) = {}&\bigl(\mathbb{E}(X^+) - \mathbb{E}(X^-)\bigr) \\
&\cdot \bigl(\mathbb{E}(Y^+) - \mathbb{E}(Y^-)\bigr)
\end{aligned}
$$
이다.

**(3)** $n$에 관한 귀납법이다. $n = 1$이면 자명하다. $n$개에서 성립하고 $X_1, \dots, X_{n+1}$이 독립이라 하자. 뒤를 $0$으로 채운 확률변수열은 [[independence-of-sigma-algebras|σ-대수의 독립]]의 (1)에 의해 독립이고, $X_1 \cdots X_n$은 $\sigma(X_1, \dots, X_n)$-가측이므로 그 항목의 (6)의 (iii)에 의해 $X_{n+1}$과 독립이다. 귀납 가정과 (2)에 의해 $n + 1$개에서 성립한다.

**(4)** (i) 분산이 있으면 적분가능하므로 (2)와 [[probability-space|확률공간과 확률변수]]의 (5)의 (ii)에서 나온다. (ii) 합의 분산이 있다는 것은 그 항목의 (5)의 (i)을 되풀이한 것이다. $Z_i = X_i - \mathbb{E}(X_i)$로 두면 $X_1 + \dots + X_n$에서 그 기댓값을 뺀 것은 $Z_1 + \dots + Z_n$이고
$$
\begin{aligned}
&\mathbb{E}\bigl((Z_1 + \dots + Z_n)^2\bigr) \\
&\quad = \sum_{i=1}^{n}\sum_{j=1}^{n} \mathbb{E}(Z_iZ_j)
\end{aligned}
$$
이다. $i \ne j$이면 $\mathbb{E}(Z_iZ_j) = \operatorname{Cov}(X_i, X_j) = 0$이므로 $i = j$인 항 $\operatorname{Var}(X_i)$만 남는다.

**(5)** 뒤를 $0$으로 채운 확률변수열과 $J_1 = \{1, \dots, k\}$, $J_2 = \{k + 1, \dots, n\}$에 [[independence-of-sigma-algebras|σ-대수의 독립]]의 (6)의 (ii)와 (iii)을 쓰면 $U$와 $V$는 독립이다. 나머지는 (1)과 (2)이다.
:::

## 예시와 반례

:::counterexample[상관없지만 독립이 아닌 두 확률변수]
$\{-2, -1, 1, 2\}$ 위의 균등 확률공간에서 $X(\omega) = \omega$, $Y(\omega) = \omega^2$이라 합시다. $\mathbb{E}(X) = 0$이고 $\mathbb{E}(XY)$는 $\omega^3$의 평균이므로 $0$입니다. 따라서 $\operatorname{Cov}(X, Y) = 0$입니다. 그러나 $P(X = 1, Y = 4) = 0$이고 $P(X = 1)\,P(Y = 4) = (1/4)(1/2)$이므로 독립이 아닙니다. (4)의 (ii)는 이 경우에도 쓸 수 있습니다. $\operatorname{Var}(X) = 5/2$, $\operatorname{Var}(Y) = 9/4$이고 $X + Y$의 네 값 $2, 0, 2, 6$의 분산은 $11 - (5/2)^2 = 19/4$로 그 합입니다.
:::

:::counterexample[독립이 아니면 적분가능한 두 함수의 곱이 적분가능하지 않을 수 있다는 예]
$\Omega = \mathbb{N}$, $P(\{n\}) = 2^{-n}$에서 $X(n) = (\sqrt{2})^n$이라 합시다. $\mathbb{E}(X) = \sum_{n=1}^{\infty} (1/\sqrt{2})^n$은 공비가 $1$보다 작은 등비급수의 합이어서 유한합니다. 그러나 $X \cdot X$의 값은 $2^n$이므로 $\mathbb{E}(X \cdot X) = \sum_{n=1}^{\infty} 1 = \infty$입니다. $X$는 자기 자신과 독립이 아닙니다.
:::

## 확인 질문

:::check[(1)에서 $\mathbb{E}(X) = 0$이고 $\mathbb{E}(Y) = \infty$이면 $\mathbb{E}(XY)$는 얼마인가?]
$0$입니다. 오른쪽은 약속에 따라 $0 \cdot \infty = 0$입니다. 직접 보아도, $X \ge 0$이고 $\mathbb{E}(X) = 0$이면 거의 확실히 $X = 0$이므로 거의 확실히 $XY = 0$입니다. 이때 $Y$의 값은 모두 실수라서 곱은 점마다 $0$입니다.
:::

:::check[$X_1, \dots, X_n$이 쌍마다 독립이고 모두 평균이 $\mu$, 분산이 $v$이면 그 평균 $\frac{1}{n}(X_1 + \dots + X_n)$의 분산은 얼마인가?]
$v/n$입니다. (4)의 (ii)에 의해 합의 분산은 $nv$이고, $1/n$을 곱하면 분산은 $1/n^2$배가 됩니다. 서로 독립까지는 필요하지 않습니다.
:::
