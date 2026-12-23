---
title: 지수함수의 값의 합에 관한 힐베르트의 보조정리
title_en: Hilbert's Lemma on Sums of Exponentials
aliases: [힐베르트의 보조정리 (지수함수의 값의 합), 켤레를 모은 지수함수의 합, Hilbert lemma on exponential sums, sums of exponentials over the roots of a rational polynomial]
kind: lemma
field: number-theory
msc: ["11J81"]
level: undergrad
summary: 유리수 계수의 모닉 다항식의 근을 중복을 세어 모두 늘어놓았을 때 근이 모두 0 이 아니면, 0 이 아닌 정수에 근들의 지수함수의 값을 모두 더한 수는 0 이 아니다. 에르미트 합으로 만든 정수가 소수로 나누어떨어지지 않는다는 것과 계승보다 작다는 것을 같은 소수에서 맞세워 증명한다.
requires: [absolute-value, order-properties-of-reals, prime-number, divisibility, euclids-lemma, power-of-a-real-number, exponential-function, factorial-from-zero, subring, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, substitution-in-several-variables, elementary-symmetric-polynomials, roots-and-coefficients, complex-field, modulus-of-complex-number, complex-finite-sum, complex-exponential-function, splitting-fields-in-complex-numbers, algebraic-integer, algebraic-integers-form-a-ring, rational-algebraic-integers, algebraic-number, denominators-of-algebraic-numbers, hermite-sum, exponential-estimate-for-hermite-sums, divisibility-of-hermite-sums, primes-beating-exponentials]
proof: full
sources:
  - ref: milla-transcendence-of-pi
    loc: "2절 The Transcendence of π, Theorem 2.2 와 그 증명 (p.5–9)"
    checked: original
    note: "출처의 Theorem 2.2(Hilbert 1893)는 정수 계수 다항식의 근 s_1, …, s_n 과 1 이상인 정수 a 에 대하여 a + e^{s_1} + … + e^{s_n} 이 0 이 아니라는 것이고, 0 인 근은 증명의 Step 2 에서 a 에 더한다. 이 항목은 근이 모두 0 이 아니라고 두는 대신 k 를 0 이 아닌 정수로 두어 음수도 허락한다. 출처는 적분 ∫F_k(x)e^{−x}dx 와 코시의 적분 정리를 쓰고, 소수 대신 a·α_n·P(0) 의 배수인 k 를 골라 k + 1 로 나눈 나머지를 본다(Lemma 2.1, Step 7). 이 항목은 에르미트 합과 소수 p 를 쓴다."
  - ref: popescu-lindemann-weierstrass
    loc: "2절 π is a transcendental number, Theorem 2.1 의 증명, 식 (2.2)–(2.8) (p.10–11)"
    checked: original
    note: "출처는 이것을 따로 떼지 않고 π 의 초월성의 증명 안에서 보인다. f_p = c^{p−1}x^{p−1}H(x)^p/(p − 1)! 의 도함수의 합을 쓰고, 식 (2.8)의 오른쪽이 체의 매장에 변하지 않는 대수적 정수이므로 정수라는 것과 p 가 크면 0 이 아니라는 것, 왼쪽이 0 으로 간다는 것을 맞세운다."
  - ref: bernard-bertot-rideau-strub-transcendence
    loc: "2.2.3소절 Main lemma, Lemma 4 와 그 증명 (p.3–4); 2.4절 Case of π (p.4)"
    checked: original
    note: "출처의 Lemma 4 는 정수 계수 T = c∏(X − α_i) 와 정수 γ_i, 0 이 아닌 정수 k 에 대하여 k + Σγ_ie^{α_i} = 0 이면 큰 소수 p 에서 c^{np}Σγ_iG_p(α_i) 가 정수가 아니라는 꼴이다. γ_i = 1 인 경우에 그 합이 α_i 의 대칭식이어서 정수라는 것을 2.4절에서 더해 π 의 초월성을 얻는다."
  - ref: afp-transcendental-numbers
    loc: "transcendental_i_pi 의 증명 (Pi_Transcendental.thy:322–635)"
    checked: original
    note: "형식 증명은 소수 p 를 Q(0) 의 절댓값, 최고차계수 c, 0 인 합의 개수 A 보다 크게 잡고, 근에 걸친 도함수의 값의 합을 p 로 나눈 것이 정수라는 것을 대칭다항식의 값으로 보인다. F(0) 이 p 와 서로소라는 단계가 이 항목의 증명의 (가)와 (라)에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$P_1 \in \mathbb{Q}[X]$의 계수를 $\iota$로 옮긴 $P_1^{\iota} \in \mathbb{C}[X]$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (2)의 것이고, 함수 $\iota$는 [[complex-field|복소수체]], $\exp$는 [[complex-exponential-function|복소 지수함수]]의 것이다. $\mathbb{C}[X]$에서의 유한 곱과 빈 곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 것이다.

$r$이 $0$ 이상인 정수이고 $\beta_1, \dots, \beta_r$이 모두 $0$이 아닌 복소수의 열이며,
$$
P_1^{\iota} = (X - \beta_1)(X - \beta_2) \cdots (X - \beta_r)
$$
인 $P_1 \in \mathbb{Q}[X]$가 있다고 하자. 같은 수가 열에 여러 번 나와도 된다. 그러면 $0$이 아닌 모든 정수 $k$에서
$$
\iota(k) + \sum_{i=1}^{r} \exp(\beta_i) \ne 0
$$
이다. 곧 $\sum_{i=1}^{r} \exp(\beta_i)$는 $0$이 아닌 정수 $m$의 $\iota(m)$이 아니다. $r = 0$이면 합은 빈 합 $0$이다.
:::

:::english
For $P_1 \in \mathbb{Q}[X]$, the polynomial $P_1^{\iota} \in \mathbb{C}[X]$ obtained by applying $\iota$ to the coefficients is that of (2) of splitting fields in $\mathbb{C}$, the function $\iota$ is that of the field of complex numbers, and $\exp$ is the complex exponential function. Finite products in $\mathbb{C}[X]$ and the empty product are those of finite products in a commutative ring.

Let $r$ be a nonnegative integer and let $\beta_1, \dots, \beta_r$ be a sequence of nonzero complex numbers for which there is $P_1 \in \mathbb{Q}[X]$ with
$$
P_1^{\iota} = (X - \beta_1)(X - \beta_2) \cdots (X - \beta_r) .
$$
The same number may occur several times in the sequence. Then for every nonzero integer $k$
$$
\iota(k) + \sum_{i=1}^{r} \exp(\beta_i) \ne 0 .
$$
In other words, $\sum_{i=1}^{r} \exp(\beta_i)$ is not $\iota(m)$ for any nonzero integer $m$. If $r = 0$, the sum is the empty sum $0$.
:::

## 직관

합이 $0$이라고 가정하고 알맞은 수를 곱해 모순을 만듭니다. 곱할 수는 다항식 $f$의 $0$에서의 에르미트 합 $\mathsf{H}(f; 0)$입니다. $\exp(\beta_i)\,\mathsf{H}(f; 0)$은 $\mathsf{H}(f; \beta_i)$와 가까우므로, 곱한 뒤의 합은 $k\,\mathsf{H}(f; 0) + \sum \mathsf{H}(f; \beta_i)$와 가깝습니다. 그래서 이 수는 $0$에 가까워야 합니다.

$f$는 $0$을 $p - 1$번, $\beta_i$를 $p$번씩 근으로 갖도록 만듭니다. 그러면 이 수는 $(p - 1)!$로 나누어떨어지는 정수이고, 나눈 몫에서 $p$의 배수가 아닌 부분은 $\mathsf{H}(f; 0)$에서 나온 항 하나뿐입니다. 몫이 $0$이 아니므로 이 수의 절댓값은 $(p - 1)!$ 이상입니다. 그런데 어림은 $C K^p$ 꼴이고, 큰 $p$에서 $(p - 1)!$보다 작습니다.

근을 빠짐없이 모으는 것은 $\sum \mathsf{H}(f; \beta_i)$를 정수로 만들려는 것입니다. $\mathsf{H}(f; \beta_i)$ 하나하나는 대수적 정수의 $p!$배일 뿐 정수가 아닐 수 있지만, 유리수 계수 다항식의 근 전체에 걸친 합은 유리수입니다. 유리수인 대수적 정수는 정수입니다.

## 증명

:::idea
$f = (lX)^{p-1} (lX - l\beta_1)^p \cdots (lX - l\beta_r)^p$를 씁니다. $k\,\mathsf{H}(f; 0) + \sum \mathsf{H}(f; \beta_i)$가 $(p - 1)!$의 $0$이 아닌 정수배라는 것과, 합이 $0$이면 그 절댓값이 $C K^p$ 이하라는 것을 같은 소수 $p$에서 맞세웁니다.
:::

:::hint
$\mathsf{H}(f; \beta)$는 $\beta$에 상관없는 다항식 $h$의 값 $h(\beta)$이고, $f$의 계수가 유리수이면 $h$의 계수도 유리수이다.
:::

:::hint
$\beta_i$ 가운데 같은 것이 있으면 $(lX - l\beta_i)^p$ 하나를 떼고 남은 인수에 $\beta_i$가 또 근으로 들어 있다. 나누어떨어짐의 보조정리는 남은 인수가 $\beta_i$에서 $0$이어도 쓸 수 있다.
:::

:::proof
$r = 0$이면 왼쪽은 $\iota(k)$이고 $k \ne 0$이므로 $0$이 아니다. $r \ge 1$이라 하고, $k$가 $0$이 아닌 정수이며
$$
\iota(k) + \sum_{i=1}^{r} \exp(\beta_i) = 0
$$
이라고 가정하자. 대수적 정수 전체의 집합을 $A$로 쓰면 $A$는 $1$을 갖는 $\mathbb{C}$의 [[subring|부분환]]이다([[algebraic-integers-form-a-ring|대수적 정수의 합과 곱]]의 (2)). 복소수의 자리에 쓴 유리수와 정수 $q$는 $\iota(q)$를 뜻하고, 다항식 안의 정수 $l$은 상수 다항식 $\iota(l)$이다.

**소수를 고르기 전에 정하는 수.** $k$와 $r$, $\beta_1, \dots, \beta_r$은 주어져 있다.

- $l$: $P_1$은 차수가 $r$인 모닉 다항식이므로 $0$이 아니고, $\beta_i$는 $P_1^{\iota}$의 근이므로 [[algebraic-number|대수적 수]]이다(그 항목의 (1)). [[denominators-of-algebraic-numbers|대수적 수의 분모]]의 (2)의 (i)에 의해, 모든 $i$에서 $l\beta_i \in A$인 자연수 $l$이 있다. 하나를 정한다.
- $c$: $(-l\beta_1)(-l\beta_2) \cdots (-l\beta_r)$은 $A$의 원소이고, $\iota(l)^r P_1^{\iota}(0) = \iota(l^r P_1(0))$과 같으므로 유리수이다. [[rational-algebraic-integers|유리수인 대수적 정수]]의 (1)에 의해 이것은 $\iota(c)$이고 $c$는 정수이다. $l \ne 0$이고 모든 $\beta_i$가 $0$이 아니므로 $c \ne 0$이다.
- $M$, $C$, $K$: $M$은 $1, |\beta_1|, \dots, |\beta_r|$ 가운데 가장 큰 수이고 $C = \sum_{i=1}^{r} \exp(|\beta_i|)$, $K = (2lM)^{r+1}$이다. $M \ge 1$이고 $C$와 $K$는 $0$ 이상인 실수이다.

이 수들은 $p$에 상관없이 정해져 있다. [[primes-beating-exponentials|거듭제곱보다 큰 계승을 갖는 소수]]의 (3)에 의해
$$
|k|\,l\,|c| < p, \qquad C K^p < (p - 1)!
$$
인 소수 $p$가 있다. 이 $p$를 하나 정하고
$$
\begin{aligned}
f &= (lX)^{p-1} \\
&\qquad \cdot (lX - l\beta_1)^p \cdots (lX - l\beta_r)^p
\end{aligned}
$$
로 둔다. $f = \iota(l)^{p-1} X^{p-1} \bigl(\iota(l)^r P_1^{\iota}\bigr)^p$이므로 $f \in \iota(\mathbb{Q})[X]$이다.

**(가) $0$에서의 에르미트 합.** $g = (lX - l\beta_1)^p \cdots (lX - l\beta_r)^p$로 두면 $f = (lX - l \cdot 0)^{p-1} g$이다. [[divisibility-of-hermite-sums|에르미트 합의 나누어떨어짐]]의 (3)의 (ii)를 $\beta = 0$에 쓰면 $g(X + 0) \in A[X]$이고 $g(0) = \iota(c)^p$이다. 그 항목의 (2)에 의해
$$
\mathsf{H}(f; 0) = (p - 1)! \cdot \bigl(l^{p-1} c^p + p\,w_0\bigr)
$$
인 $w_0 \in A$가 있다. [[hermite-sum|에르미트 합]]의 (5)를 부분환 $\iota(\mathbb{Q})$에 쓰면 $\mathsf{H}(f; 0)$은 유리수이다. 그러므로 $w_0$도 유리수이고, 대수적 정수이므로 $w_0 = \iota(m_0)$인 정수 $m_0$이 있다.

**(나) $\beta_i$에서의 에르미트 합.** $1 \le i \le r$이라 하자. $f$에서 $(lX - l\beta_i)^p$ 하나를 뗀 나머지 인수의 곱을 $g_i$라 하면 $f = (lX - l\beta_i)^p g_i$이다. $g_i$는 $(lX - l \cdot 0)^{p-1}$과 $j \ne i$인 $(lX - l\beta_j)^p$의 곱이고, $l \cdot 0$과 $l\beta_j$, $l\beta_i$는 $A$에 속하므로 나누어떨어짐의 (3)의 (ii)에 의해 $g_i(X + \beta_i) \in A[X]$이다. 이때 $j \ne i$이고 $\beta_j = \beta_i$인 $j$가 있어도 된다. 나누어떨어짐의 (2)에 의해
$$
\mathsf{H}(f; \beta_i) = (p - 1)! \cdot (p\,w_i)
$$
인 $w_i \in A$가 있다.

**(다) 합 $w_1 + \cdots + w_r$은 정수이다.** 에르미트 합의 (1)과 (5)에 의해, 모든 복소수 $\beta$에서 $\mathsf{H}(f; \beta) = h(\beta)$인 $h \in \iota(\mathbb{Q})[X]$가 있다. $h = \sum_{j=0}^{m} \iota(a_j) X^j$이고 $a_j$가 유리수라 하자. $\mathbb{Q}[X_1, \dots, X_r]$의 원소
$$
G = \sum_{j=0}^{m} a_j \bigl(X_1^j + \cdots + X_r^j\bigr)
$$
는 부정원의 자리를 바꾸어도 변하지 않으므로 [[elementary-symmetric-polynomials|대칭다항식]]이다. $P_1$은 차수가 $r$인 모닉 다항식이므로 [[roots-and-coefficients|근과 계수의 관계]]의 (5)의 (i)에 의해
$$
\begin{aligned}
\sum_{i=1}^{r} \mathsf{H}(f; \beta_i) &= \sum_{i=1}^{r} h(\beta_i) \\
&= G^{\iota}(\beta_1, \dots, \beta_r)
\end{aligned}
$$
은 유리수이다. (나)에 의해 이 수는 $(p - 1)! \cdot p\,(w_1 + \cdots + w_r)$이므로 $w_1 + \cdots + w_r$도 유리수이고, $A$의 원소이므로 $\iota(m_1)$인 정수 $m_1$이 있다.

**(라) 아래쪽 어림.** (가)–(다)에 의해
$$
\begin{aligned}
&k\,\mathsf{H}(f; 0) + \sum_{i=1}^{r} \mathsf{H}(f; \beta_i) \\
&\quad = (p - 1)! \cdot \iota(N), \\
&N = k\,l^{p-1} c^p + p\,(k m_0 + m_1)
\end{aligned}
$$
이다. $N$은 정수이다. $|k|$, $l$, $|c|$는 자연수이고 그 곱이 $p$보다 작으므로 각각 $p$보다 작다. 따라서 소수 $p$는 $k$, $l$, $c$ 가운데 어느 것도 나누지 않고, [[euclids-lemma|유클리드 보조정리]]에 의해 $k\,l^{p-1} c^p$도 나누지 않는다. 그러므로 $p \nmid N$이고, 특히 $N \ne 0$이므로 $|N| \ge 1$이다. 곧 왼쪽의 절댓값은 $(p - 1)!$ 이상이다.

**(마) 위쪽 어림.** 가정에 의해 $\iota(k) = -\sum_{i=1}^{r} \exp(\beta_i)$이므로
$$
\begin{aligned}
&k\,\mathsf{H}(f; 0) + \sum_{i=1}^{r} \mathsf{H}(f; \beta_i) \\
&= -\sum_{i=1}^{r} \bigl(\exp(\beta_i)\,\mathsf{H}(f; 0) \\
&\qquad\qquad - \mathsf{H}(f; \beta_i)\bigr)
\end{aligned}
$$
이다. $f$는 $lX - l\gamma$ 꼴의 일차식의 거듭제곱의 곱이고, $\gamma$는 $0$과 $\beta_1, \dots, \beta_r$이며, 지수의 합은 $(p - 1) + rp \le (r + 1)p$이다. $|\gamma| \le M$이고 $|\beta_i| \le M$이므로 [[exponential-estimate-for-hermite-sums|에르미트 합과 지수함수의 어림]]의 (3)을 $s = r + 1$에 쓰면
$$
\begin{aligned}
&\bigl|\exp(\beta_i)\,\mathsf{H}(f; 0) - \mathsf{H}(f; \beta_i)\bigr| \\
&\quad \le \exp(|\beta_i|)\,K^p
\end{aligned}
$$
이다. [[complex-finite-sum|복소수의 유한 합]]의 (7)에 의해 왼쪽 수의 절댓값은 $C K^p$ 이하이고, $p$를 정한 조건에 의해 $(p - 1)!$보다 작다. 이것은 (라)와 어긋난다.
:::

## 예시와 반례

:::example[$P_1 = X^2 - 2$에서 만든 정수]
$\beta_1 = \sqrt{2}$, $\beta_2 = -\sqrt{2}$, $k = 1$로 둡니다($\sqrt{2}$는 $\iota(\sqrt{2})$를 뜻합니다). $l = 1$이고 $c = (-\sqrt{2})(\sqrt{2}) = -2$이므로 $|k|\,l\,|c| = 2$입니다. $p = 3$이면 $f = X^2 (X^2 - 2)^3$이고
$$
\begin{aligned}
\mathsf{H}(f; 0) &= 36272 \\
&= 2! \cdot \bigl((-2)^3 + 3 \cdot 6048\bigr), \\
\mathsf{H}(f; \sqrt{2}) &= 79008 + 49632\sqrt{2} \\
&= 2! \cdot 3\,(13168 + 8272\sqrt{2})
\end{aligned}
$$
입니다. $\mathsf{H}(f; -\sqrt{2})$는 $\sqrt{2}$의 부호를 바꾼 수이므로 $w_1 + w_2 = 26336$은 정수입니다. (라)의 $N$은 $-8 + 3 \cdot (6048 + 26336) = 97144$이고 $3$의 배수가 아닙니다. $p = 3$은 (라)까지는 쓸 수 있지만 $C K^p < (p - 1)!$을 만족하기에는 너무 작습니다.
:::

:::example[실수에서의 결론]
위의 $P_1$에 보조정리를 쓰면 $\exp(\sqrt{2}) + \exp(-\sqrt{2})$는 정수가 아닙니다. 이 수는 양수이므로 $0$이 아니고, $0$이 아닌 정수일 수도 없기 때문입니다. $P_1 = X - 1$이면 $e = \exp(1)$이 정수가 아니라는 것을 얻고, $P_1 = X - n$($n$은 $0$이 아닌 정수)이면 $\exp(n)$이 정수가 아니라는 것을 얻습니다.
:::

:::counterexample[근이 $0$이거나 $k$가 $0$이면 성립하지 않는 예]
$P_1 = X$이면 $r = 1$, $\beta_1 = 0$이고 $-1 + \exp(0) = 0$입니다. 근이 $0$이면 그 항은 정수 $1$이어서 $k$와 지워질 수 있습니다. $r = 0$, $k = 0$이면 합은 $0$입니다.
:::

:::counterexample[근을 빠짐없이 모으지 않은 열]
$\beta_1 = 2\pi i$, $r = 1$, $k = -1$이면 $-1 + \exp(2\pi i) = 0$입니다. $X - 2\pi i$의 계수에는 실수가 아닌 $-2\pi i$가 있으므로 $P_1^{\iota} = X - 2\pi i$인 $P_1 \in \mathbb{Q}[X]$는 없습니다. 보조정리의 가정은 $\beta_i$들이 유리수 계수 다항식 하나의 근 전체를 이룬다는 것입니다.
:::

## 확인 질문

:::check[증명에서 $\beta_i \ne 0$이라는 가정은 어디에 쓰이는가?]
정수 $c$가 $0$이 아니라는 데 쓰입니다. $\beta_i = 0$인 $i$가 있으면 $c = 0$이 되어 $k\,l^{p-1} c^p = 0$이고, $N$이 $p$의 배수가 되어 $N \ne 0$이라는 결론을 얻지 못합니다. $f$로 보면 $0$이 $p - 1$번보다 많이 겹친 근이 되어 $\mathsf{H}(f; 0)$이 $p!$로 나누어떨어집니다.
:::

:::check[$p$를 먼저 정하고 $l$이나 $M$을 나중에 정하면 무엇이 문제인가?]
$C K^p < (p - 1)!$과 $|k|\,l\,|c| < p$에 $l$, $c$, $M$, $K$가 들어 있습니다. 이 수들이 $p$를 정한 뒤에 바뀌면 두 부등식이 성립한다고 말할 수 없습니다. $f$는 $p$에 따라 달라지지만 $k$, $r$, $\beta_i$, $l$, $c$, $M$, $C$, $K$는 $p$보다 먼저 정해집니다.
:::
