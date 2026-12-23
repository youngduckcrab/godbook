---
title: Δ 의 곱 공식
title_en: Product Formula for the Discriminant
aliases: [판별식의 곱 공식, 야코비의 곱 공식, 𝚫 의 곱 표시, product expansion of the discriminant]
kind: theorem
field: number-theory
msc: ["11F20", "40A20"]
level: undergrad
proof: full
summary: "𝚫(z) 는 q 에 (1 − q)(1 − q²)⋯(1 − qᴺ) 의 24제곱을 곱한 수의 N → ∞ 일 때의 극한이다. 1 근처의 로그를 써서 곱을 합으로 바꾸고, 자연수의 쌍을 두 수의 곱으로 나누어 더해 정의의 급수와 견준다. 곱을 N 번째에서 끊었을 때의 오차도 어림한다."
requires: [mathematical-induction, real-number-arithmetic, order-properties-of-reals, exponential-function, complex-field, modulus-of-complex-number, power-of-a-complex-number, convergence-of-complex-sequences, limit-laws-for-complex-sequences, continuity-of-complex-operations, complex-finite-sum, complex-series, absolute-convergence-of-complex-series, complex-exponential-function, addition-law-of-complex-exponential, finite-products-in-a-commutative-ring, derivative-of-complex-exponential, complex-derivative, logarithm-near-one, sum-over-a-finite-set, absolutely-summable-complex-function, divisor-pairs, divisor-functions, divisor-power-sums, upper-half-plane, q-expansion, modular-discriminant]
sources:
  - ref: cohen-introduction-modular-forms
    loc: "3.6절, Theorem 3.21, p.20; 증명, p.20–22"
    checked: original
    note: "(2)의 진술의 근거이다. 출처는 곱 R(τ) 에서 출발해 D(R)/R 이 E₂ 라는 것을 보이고, R 이 무게 12 의 첨점 형식이라는 것과 그 공간이 1차원이라는 것으로 Δ = R 을 얻는다. 이 항목의 Δ 는 처음부터 급수의 지수함수로 정했으므로, 로그를 더하는 셈만으로 같은 곱을 얻는다. D(R)/R 을 셈할 때 1/(1 − qⁿ) 을 기하급수로 펼쳐 Σ nqⁿ/(1 − qⁿ) 을 Σσ₁(n)qⁿ 으로 고치는 것은 (1)의 등식을 미분한 꼴에 해당한다."
  - ref: eastwood-moore-four-squares
    loc: "10절 The Ramanujan ODE, Lemma 3 뒤의 글, p.18"
    checked: original
    note: "출처는 Σσ(n)qⁿ = Σ nqⁿ/(1 − qⁿ) 을 q (d/dq) log ∏ 1/(1 − qᵏ) 로 고쳐 적어 급수의 지수함수와 곱을 잇는다. (1)의 등식과 같은 내용을 미분한 꼴로 말한 것이다. 그 무한곱의 −24제곱에 q 를 곱한 것이 이 항목의 곱이다."
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/ModularForms/Discriminant.lean:112 (discriminant_eq_q_prod)"
    checked: original
    note: "출처에서는 정의에서 곧바로 나오는 등식이다. 정의가 에타 함수의 24제곱이고 에타 함수가 무한곱으로 정의되어 있기 때문이다."
  - ref: stein-modular-forms
    loc: "2.1.1절 The Cusp Form ∆, Proposition 2.4, p.15"
    checked: original
    note: "(2)와 같은 진술이다. 증명은 다른 책을 가리킨다."
  - ref: rose-introduction-modular-forms
    loc: "1.2절 Basic definitions, Definition 3 뒤의 글, p.6; 1.6절 Exercises, 연습문제 5, p.21"
    checked: original
    note: "곱 공식을 증명 없이 적고 에타 함수의 24제곱과 같다고 말한다. 연습문제 5 의 힌트는 이 곱을 써서 E₂ 가 Δ 의 로그 도함수임을 보이라는 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 함수 $\mathbf{\Delta} : \mathfrak{H} \to \mathbb{C}$는 [[modular-discriminant|모듈러 판별식]], 약수의 합 $\sigma_1(n)$은 [[divisor-functions|약수의 개수와 합]], 함수 $\operatorname{lg} : B(1, 1) \to \mathbb{C}$는 [[logarithm-near-one|1 근처의 복소 로그]]의 것이다. 유한 곱은 환 $\mathbb{C}$에서의 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]], 복소수열의 극한은 [[convergence-of-complex-sequences]], 급수의 합과 절대수렴은 [[complex-series]]와 [[absolute-convergence-of-complex-series]]의 것이다.

$z \in \mathfrak{H}$라 하고 $q = \exp(2\pi i z)$로 쓴다. $0 < |q| < 1$이다. 자연수 $N$에 대하여
$$
\begin{aligned}
&P_N(z) \\
&\ = q\,\bigl((1 - q)(1 - q^2) \cdots (1 - q^N)\bigr)^{24}
\end{aligned}
$$
로 둔다. 다음이 성립한다.

1. (로그의 합) 모든 자연수 $n$에서 $1 - q^n \in B(1, 1)$이고, $n$번째 항이 $\operatorname{lg}(1 - q^n)$인 급수는 절대수렴하며
   $$
   \sum_{n=1}^{\infty} \operatorname{lg}(1 - q^n) = -\sum_{n=1}^{\infty} \frac{\sigma_1(n)}{n}\,q^n
   $$
   이다.
2. (**곱 공식**)
   $$
   \mathbf{\Delta}(z) = \lim_{N \to \infty} P_N(z)
   $$
   이다.
3. (끊은 곱의 오차) 모든 자연수 $N$에서
   $$
   \begin{aligned}
   &|\mathbf{\Delta}(z) - P_N(z)| \\
   &\ \le |P_N(z)| \\
   &\quad\ \cdot \Bigl(\exp\Bigl(\frac{24\,|q|^{N+1}}{(1 - |q|)^2}\Bigr) - 1\Bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
The upper half-plane $\mathfrak{H}$ is that of the entry on it, the function $\mathbf{\Delta} : \mathfrak{H} \to \mathbb{C}$ that of the entry on the modular discriminant, the sum of divisors $\sigma_1(n)$ that of the entry on the number and the sum of divisors, and the function $\operatorname{lg} : B(1, 1) \to \mathbb{C}$ that of the entry on the complex logarithm near $1$. Finite products are those of the entry on finite products in a commutative ring, taken in $\mathbb{C}$; limits of complex sequences are those of the entry on their convergence, and sums of series and absolute convergence those of the entries on complex series and their absolute convergence.

Let $z \in \mathfrak{H}$ and write $q = \exp(2\pi i z)$. Then $0 < |q| < 1$. For a natural number $N$ put
$$
\begin{aligned}
&P_N(z) \\
&\ = q\,\bigl((1 - q)(1 - q^2) \cdots (1 - q^N)\bigr)^{24}.
\end{aligned}
$$
The following hold.

1. (Sum of logarithms) For every natural number $n$ we have $1 - q^n \in B(1, 1)$, the series with $n$th term $\operatorname{lg}(1 - q^n)$ converges absolutely, and
   $$
   \sum_{n=1}^{\infty} \operatorname{lg}(1 - q^n) = -\sum_{n=1}^{\infty} \frac{\sigma_1(n)}{n}\,q^n.
   $$
2. (**Product formula**)
   $$
   \mathbf{\Delta}(z) = \lim_{N \to \infty} P_N(z).
   $$
3. (Error of the truncated product) For every natural number $N$,
   $$
   \begin{aligned}
   &|\mathbf{\Delta}(z) - P_N(z)| \\
   &\ \le |P_N(z)| \\
   &\quad\ \cdot \Bigl(\exp\Bigl(\frac{24\,|q|^{N+1}}{(1 - |q|)^2}\Bigr) - 1\Bigr).
   \end{aligned}
   $$
:::

## 직관

$|w| < 1$이면 $-\operatorname{lg}(1 - w) = w + \frac{w^2}{2} + \frac{w^3}{3} + \cdots$입니다. $w = q^n$을 넣고 모든 $n$에 대해 더하면 $\frac{q^{nm}}{m}$을 자연수의 쌍 $(n, m)$ 전체에서 더한 것이 됩니다. $nm = k$인 쌍을 모으면 $\frac1m = \frac{n}{k}$이고 $n$은 $k$의 약수를 한 번씩 지나므로 $q^k$의 계수는 $\frac{\sigma_1(k)}{k}$입니다. [[modular-discriminant|모듈러 판별식]]의 정의에 있던 급수가 이렇게 로그의 합으로 읽힙니다. 지수함수를 씌우면 합이 곱으로 바뀝니다.

곱의 꼴로 보면 $\mathbf{\Delta}$는 $q$에 $1$과 조금씩 다른 수를 계속 곱한 것입니다. $|q|$가 작으면 몇 번만 곱해도 충분하고, (3)이 그 오차를 말해 줍니다.

곱해지는 수가 하나도 $0$이 아니라는 것만으로는 극한이 $0$이 아니라고 말할 수 없습니다. $\mathbf{\Delta}(z) \ne 0$은 곱에서가 아니라 지수함수로 정한 정의에서 얻은 것입니다.

## 증명

:::idea
$(n, m)$에서의 값이 $q^{nm}/m$인 함수를 $\mathbb{N} \times \mathbb{N}$ 위에서 두 가지로 더한다. $nm$의 값으로 묶으면 $\sigma_1(k)q^k/k$, $n$마다 더하면 $-\operatorname{lg}(1 - q^n)$이다.
:::

:::hint
$\exp(\operatorname{lg}(1 - q^n)) = 1 - q^n$이고 $\exp$는 합을 곱으로 바꿉니다.
:::

:::hint
(3)에서는 $|\operatorname{lg}(1 - w)| \le |w|/(1 - |w|)$를 $w = q^n$, $n \ge N + 1$에 쓰고 등비급수로 더하세요.
:::

:::proof
$0 < |q| < 1$이다([[q-expansion|주기함수의 q-전개]]의 (1)). $|w| < 1$인 복소수 $w$에 대하여 $1 - w \in B(1, 1)$이고, [[logarithm-near-one|1 근처의 복소 로그]]의 정의에서 $(-1)^{m+1}(-w)^m = -w^m$이므로
$$
\operatorname{lg}(1 - w) = -\sum_{m=1}^{\infty} \frac{w^m}{m}
$$
이다. $|w^m/m| \le |w|^m$이므로 등비급수의 합([[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (6)의 (i))과 비교하면 이 급수는 절대수렴하고
$$
|\operatorname{lg}(1 - w)| \le \sum_{m=1}^{\infty} |w|^m = \frac{|w|}{1 - |w|}
$$
이다. 이것을 로그의 어림이라 부르자.

**1의 증명.** $n \ge 1$이면 $|q^n| \le |q| < 1$이므로 $1 - q^n \in B(1, 1)$이다. $h(n, m) = q^{nm}/m$으로 함수 $h : \mathbb{N} \times \mathbb{N} \to \mathbb{C}$를 정한다. 자연수 $k$에 대하여 $nm = k$인 쌍 전체는 $\operatorname{Div}_2(k)$이고, 그 위에서 $1/m = n/k$이므로 [[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]]의 (3)의 (i)과 [[divisor-functions|약수의 개수와 합]]의 (1)에 의해
$$
\sum_{(n, m) \in \operatorname{Div}_2(k)} \frac{1}{m} = \sum_{n \mid k} \frac{n}{k} = \frac{\sigma_1(k)}{k}
$$
이다. 따라서 $\operatorname{Div}_2(k)$ 위에서 $|h|$의 합은 $\frac{\sigma_1(k)}{k}|q|^k \le \sigma_1(k)|q|^k$이고, 이 값의 급수는 [[divisor-power-sums|약수의 거듭제곱의 합]]의 (1)과 (5)에 의해 수렴한다. [[absolutely-summable-complex-function|복소수값 함수의 합]]의 (5)의 (ii)에 의해 $h$는 절대합가능하고, 같은 항목의 (7)의 (i)과 함께
$$
\sum_{(n, m) \in \mathbb{N} \times \mathbb{N}} h(n, m) = \sum_{k=1}^{\infty} \frac{\sigma_1(k)}{k}\,q^k
$$
이다. 같은 항목의 (6)의 (i)과 (7)의 (i)에 의해 이 합은 $n$마다의 합 $\sum_{m=1}^{\infty} \frac{(q^n)^m}{m} = -\operatorname{lg}(1 - q^n)$을 $n$에 대해 더한 급수의 합과 같고, 그 급수는 절대수렴한다. 부호를 바꾸면 (1)이다.

**2의 증명.** $L_N = \sum_{n=1}^{N} \operatorname{lg}(1 - q^n)$이라 하자. [[logarithm-near-one|1 근처의 복소 로그]]의 (3)과 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1)에 의해, $N$에 대한 귀납법으로
$$
\begin{aligned}
&\exp(L_N) \\
&\quad = (1 - q)(1 - q^2) \cdots (1 - q^N)
\end{aligned}
$$
이다. 같은 항목의 (3)에 의해 $P_N(z) = q\exp(24L_N)$이다. $L = \lim_{N \to \infty} L_N$이라 하면 (1)에 의해 $24L = -24\sum_{n=1}^{\infty} \frac{\sigma_1(n)}{n}q^n$이므로 $q\exp(24L) = \mathbf{\Delta}(z)$이다. $\exp$는 정칙이므로 연속이고, [[continuity-of-complex-operations|복소수 연산의 연속]]의 (6)의 (ii)에 의해 $P_N(z)$는 $\mathbf{\Delta}(z)$로 수렴한다.

**3의 증명.** $\mathbf{\Delta}(z) = P_N(z)\exp(24(L - L_N))$이다. $n \ge N + 1$이면 $|q|^n \le |q|$이므로 로그의 어림에 의해 $|\operatorname{lg}(1 - q^n)| \le |q|^n/(1 - |q|)$이다. 따라서
$$
\begin{aligned}
|L - L_N| &\le \sum_{n=N+1}^{\infty} \frac{|q|^n}{1 - |q|} \\
&= \frac{|q|^{N+1}}{(1 - |q|)^2}
\end{aligned}
$$
이다. [[complex-exponential-function|복소 지수함수]]의 (5)에 의해 $|\exp(w) - 1| \le \exp(|w|) - 1$이고 실수의 지수함수는 증가하므로, $w = 24(L - L_N)$으로 두면 (3)의 부등식이 나온다.
:::

## 예시와 반례

:::example[$z = i$에서 끊은 곱]
$q = \exp(-2\pi)$일 때 $P_1(i) = q(1 - q)^{24}$은 약 $0.00178551957$, $P_2(i)$는 약 $0.00178537013$이고, $\mathbf{\Delta}(i)$는 약 $0.00178536985$입니다. $N = 1$일 때 (3)의 괄호 안의 수는 약 $8.401 \cdot 10^{-5}$이고, 실제 차를 $P_1(i)$로 나눈 값은 약 $8.385 \cdot 10^{-5}$입니다.
:::

:::example[$P_2$와 $P_3$의 낮은 차수의 항]
$P_2(z) = q(1 - q)^{24}(1 - q^2)^{24}$을 $q$의 다항식으로 펼치면 $(1 - q)^{24} = 1 - 24q + 276q^2 - \cdots$이고 $(1 - q^2)^{24} = 1 - 24q^2 + \cdots$이므로
$$
P_2(z) = q - 24q^2 + 252q^3 - \cdots
$$
입니다. $252 = 276 - 24$입니다. $P_3$은 여기에 $(1 - q^3)^{24} = 1 - 24q^3 + \cdots$을 곱한 것이어서 $q$, $q^2$, $q^3$의 계수가 $P_2$와 같습니다.
:::

:::counterexample[인수가 모두 $0$이 아닌데 극한이 $0$인 곱]
$\bigl(1 - \frac12\bigr)\bigl(1 - \frac13\bigr) \cdots \bigl(1 - \frac{1}{N+1}\bigr) = \frac{1}{N+1}$이므로 $N \to \infty$일 때 이 곱은 $0$으로 갑니다. 인수는 모두 $0$이 아닙니다. $P_N(z)$에서는 $\operatorname{lg}(1 - q^n)$의 급수가 수렴하므로 이런 일이 없습니다.
:::

## 확인 질문

:::check[양의 실수 $t$에서 $\mathbf{\Delta}(it)$와 $\exp(-2\pi t)$ 가운데 어느 것이 더 큰가?]
$\exp(-2\pi t)$가 더 큽니다. $q = \exp(-2\pi t)$는 $0 < q < 1$인 실수이므로 인수 $1 - q^n$은 모두 $0$과 $1$ 사이에 있고, $N$이 커지면 $P_N(it)$는 줄어듭니다. 따라서 $\mathbf{\Delta}(it) \le P_1(it) = q(1 - q)^{24} < q$입니다.
:::

:::check[(1)의 증명에서 $q^6$의 계수에 기여하는 쌍 $(n, m)$은 무엇인가?]
$(1, 6)$, $(2, 3)$, $(3, 2)$, $(6, 1)$입니다. $\frac16 + \frac13 + \frac12 + 1 = 2 = \frac{\sigma_1(6)}{6}$입니다.
:::
