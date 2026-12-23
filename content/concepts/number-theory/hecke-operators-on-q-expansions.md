---
title: 헤케 작용소와 q-전개
title_en: Hecke Operators on q-Expansions
aliases: [헤케 작용소의 계수의 식, 헤케 작용소가 계수에 하는 일, action of Hecke operators on q-expansions]
kind: theorem
field: number-theory
msc: ["11F25", "11F30"]
level: undergrad
proof: full
summary: "𝐓_p f 의 n번째 계수는 f 의 pn번째 계수에, n 이 p 의 배수이면 p^{k−1} 을 곱한 n/p번째 계수를 더한 것이다. (z + b)/p 에서의 값을 b 에 대해 평균하면 1 의 p제곱근의 합 때문에 p 의 배수 번째 계수만 남는다."
requires: [modular-form, hecke-operator, upper-half-plane, q-expansion, complex-finite-sum, operations-on-q-expansions, complex-derivative-rules, addition-law-of-complex-exponential, complex-series, roots-of-unity, ramanujan-tau-function, eisenstein-series-examples, first-coefficients-determine-modular-form, cusp-forms-are-multiples-of-discriminant, prime-number]
sources:
  - ref: stein-modular-forms
    loc: "2.4절 Hecke Operators, Proposition 2.31, p.24–25, Example 2.34, p.25; 2.5절 Computing Hecke Operators, Algorithm 2.37 의 증명, p.26, Example 2.38, p.26–27; 3.6절, Lemma 3.22, p.54"
    checked: original
    note: "(2)는 Proposition 2.31 의 'if n = p is prime' 부분이다. 출처는 증명을 다른 책으로 미루고, 1 의 거듭제곱근의 합이 d 나 0 이라는 것을 쓴다고만 적는다. (1)의 증명도 이 합을 쓴다. Example 2.34 는 𝐄₄ 의 상수배에 T₂ 를, Example 2.38 은 𝐌₁₂ 의 다른 기저에 T₂ 를 적용한다. '$p = 2$와 $\\mathbf{E}_4^3$'은 같은 공간에서 하는 같은 종류의 셈이다. Algorithm 2.37 의 증명은 T_n(f) 의 d 번째 계수에 f 의 dn 번째까지의 계수만 든다고 적으며, 확인 질문 '$\\mathbf{T}_p f$의 $q$, $q^2$, $q^3$의 계수를 알려면 $f$의 계수를 몇 번째까지 알아야 하는가?'의 답과 같은 내용이다. Lemma 3.22 는 T_n(f) 의 q 의 계수가 f 의 n 번째 계수라는 진술이고, n = p 이면 (3)의 둘째 식이다."
  - ref: cohen-introduction-modular-forms
    loc: "4절 Hecke Operators: Ramanujan's discoveries, p.32"
    checked: original
    note: "출처는 거꾸로 (2)의 식에서 시작해 헤케 작용소의 정의의 식을 얻는다. (1)의 합 G(τ) = ΣF((τ + j)/p) 가 p·Σa(pm)q^m 이라는 셈이 이 항목의 (1)이다. p 가 m 을 나누는지에 따라 나눈 b(m) 의 식이 (2)이고, 상수항에 σ_{k−1}(n) 이 곱해진다는 말의 n = p 인 경우가 (3)의 첫 식이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbf{M}_k$는 [[modular-form|모듈러 형식과 첨점 형식]], 헤케 작용소 $\mathbf{T}_p$는 [[hecke-operator|헤케 작용소]], 상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], "$q$-전개를 갖는다"와 $q$-전개, 그 계수는 [[q-expansion|주기함수의 q-전개]], $0$부터의 합은 [[complex-finite-sum|복소수의 유한 합]]의 것이다. $q$-전개를 갖는 함수 $h$의 $n$번째 계수를 $a_n(h)$로 쓴다.

$p$를 소수라 하자. $n$은 $0$ 이상인 정수이다.

1. ($b$에 대한 평균) $f : \mathfrak{H} \to \mathbb{C}$가 $q$-전개를 갖는 함수이면, $z$에서의 값이
   $$
   \frac{1}{p} \sum_{b=0}^{p-1} f\Bigl(\frac{z + b}{p}\Bigr)
   $$
   인 함수 $\mathfrak{H} \to \mathbb{C}$도 $q$-전개를 갖고, 그 $n$번째 계수는 $a_{pn}(f)$이다.
2. (**계수의 식**) $k$가 정수이고 $f \in \mathbf{M}_k$이면
   $$
   \begin{aligned}
   &a_n(\mathbf{T}_p f) \\
   &\quad = a_{pn}(f) + p^{k-1} a_{n/p}(f)
   \end{aligned}
   $$
   이다. $p$가 $n$을 나누지 않으면 둘째 항은 $0$으로 읽는다.
3. (특별한 계수) (2)의 $f$에서 $a_0(\mathbf{T}_p f) = (1 + p^{k-1})\,a_0(f)$이고 $a_1(\mathbf{T}_p f) = a_p(f)$이다. $p \nmid n$이면 $a_n(\mathbf{T}_p f) = a_{pn}(f)$이다.
4. (정수인 계수) $k \ge 1$이고 $f \in \mathbf{M}_k$이며 모든 $n$에서 $a_n(f)$가 정수이면, 모든 $n$에서 $a_n(\mathbf{T}_p f)$는 정수이다.
:::

:::english
$\mathbf{M}_k$ is that of the entry on modular forms and cusp forms, the Hecke operator $\mathbf{T}_p$ is that of the entry on Hecke operators, the upper half-plane $\mathfrak{H}$ that of the entry on the upper half-plane, the phrase "has a $q$-expansion", the $q$-expansion and its coefficients are those of the entry on the $q$-expansion of a periodic function, and sums starting at $0$ are those of the entry on finite sums of complex numbers. For a function $h$ having a $q$-expansion, $a_n(h)$ denotes its $n$th coefficient.

Let $p$ be a prime number. Here $n$ is an integer with $n \ge 0$.

1. (Averaging over $b$) If $f : \mathfrak{H} \to \mathbb{C}$ is a function having a $q$-expansion, then the function $\mathfrak{H} \to \mathbb{C}$ whose value at $z$ is
   $$
   \frac{1}{p} \sum_{b=0}^{p-1} f\Bigl(\frac{z + b}{p}\Bigr)
   $$
   also has a $q$-expansion, and its $n$th coefficient is $a_{pn}(f)$.
2. (**Formula for the coefficients**) If $k$ is an integer and $f \in \mathbf{M}_k$, then
   $$
   \begin{aligned}
   &a_n(\mathbf{T}_p f) \\
   &\quad = a_{pn}(f) + p^{k-1} a_{n/p}(f).
   \end{aligned}
   $$
   If $p$ does not divide $n$, the second term is read as $0$.
3. (Particular coefficients) For $f$ as in (2), $a_0(\mathbf{T}_p f) = (1 + p^{k-1})\,a_0(f)$ and $a_1(\mathbf{T}_p f) = a_p(f)$. If $p \nmid n$, then $a_n(\mathbf{T}_p f) = a_{pn}(f)$.
4. (Integral coefficients) If $k \ge 1$, $f \in \mathbf{M}_k$, and $a_n(f)$ is an integer for every $n$, then $a_n(\mathbf{T}_p f)$ is an integer for every $n$.
:::

## 직관

$\mathbf{T}_p$의 정의는 함수의 값을 여러 점에서 모은 것이라 복잡해 보이지만, 계수로 옮기면 간단해집니다. $f(pz)$는 $q$를 $q^p$으로 바꾼 것이므로 계수를 $p$칸씩 벌려 놓습니다. $f((z + b)/p)$에는 $q$의 $p$제곱근의 거듭제곱이 나타나는데, $b$를 바꾸면 그 앞에 $1$의 $p$제곱근이 붙습니다. $p$개를 평균하면 $1$의 $p$제곱근들이 서로 지워져서 $q$의 정수 거듭제곱인 항만 남습니다. 남는 것은 $p$의 배수 번째 계수이고, 이번에는 계수가 $p$칸씩 당겨집니다.

그래서 $\mathbf{T}_p$는 계수를 당긴 것과 벌린 것을 더하는 작용소입니다. 특히 $q$의 계수를 보면 $f$의 $p$번째 계수가 나옵니다. 뒤에서 고윳값을 계수로 읽게 되는 까닭이 이 한 줄에 있습니다.

## 증명

:::idea
평균한 함수를 $h$라 하고 $h(z)$ 대신 $h(pz)$를 셈한다. 그러면 $f(z + b/p)$만 나오므로 $q$의 급수에 $1$의 $p$제곱근의 거듭제곱을 곱한 것을 더하면 된다.
:::

:::hint
$\omega = \exp(2\pi i/p)$이면 $\exp(2\pi i(z + b/p)) = \omega^b q$이다. $m$번째 항에서 $b$에 대한 합은 $\sum_{b=0}^{p-1} \omega^{bm}$이다.
:::

:::hint
(2)의 첫 항은 [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (3)이다.
:::

:::proof
$z \in \mathfrak{H}$에 대하여 $q = \exp(2\pi i z)$로 쓴다.

**1의 증명.** 진술의 함수를 $h$라 하자. $h$는 정칙함수이다([[complex-derivative-rules|복소 미분의 법칙]]의 (1), (5)). $f((z + p)/p) = f(z/p + 1) = f(z/p)$이므로 $b$에 대한 합에서 첨자를 하나 밀어도 합이 같고, $h(z + 1) = h(z)$이다. 실수 $Y$, $M$이 있어 $\operatorname{Im} w \ge Y$이면 $|f(w)| \le M$이므로, $\operatorname{Im} z \ge pY$이면 $|h(z)| \le M$이다. 따라서 $h$는 $q$-전개를 갖는다. 그 계수를 $e_n = a_n(h)$라 하자.

$z$에서의 값이 $h(pz)$인 함수를 두 가지로 전개한다. 먼저 q-전개의 계산과 ∞ 에서의 차수의 (3)에 의해 이 함수의 $pn$번째 계수는 $e_n$이다. 다음으로 $\omega = \exp(2\pi i/p)$로 두면 $\exp(2\pi i(z + b/p)) = \omega^b q$이므로([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1), (3)),
$$
\begin{aligned}
h(pz) &= \frac{1}{p} \sum_{b=0}^{p-1} f\Bigl(z + \frac{b}{p}\Bigr) \\
&= \frac{1}{p} \sum_{b=0}^{p-1} \sum_{m=0}^{\infty} a_m(f)\,\omega^{bm} q^m \\
&= \sum_{m=0}^{\infty} s_m\,a_m(f)\,q^m
\end{aligned}
$$
이다. 여기서 $s_m = \dfrac1p \sum_{b=0}^{p-1} (\omega^m)^b$이고, 마지막 등호는 수렴하는 급수 $p$개의 합을 항별로 더한 것이다([[complex-series|복소 급수]]의 (5)를 되풀이해 쓴다). $p \mid m$이면 $\omega^m = \exp(2\pi i m/p) = 1$이므로 $s_m = 1$이다. $p \nmid m$이면 $\omega^m \ne 1$이고([[roots-of-unity|1 의 n제곱근]]의 (1), (2)) $(\omega^m)^p = 1$이므로, 유한 등비합의 식(복소수의 유한 합의 (9))에 의해 $s_m = 0$이다.

$q$-전개의 계수는 하나로 정해지므로(주기함수의 q-전개의 (4)) 두 전개의 $pn$번째 계수를 견주어 $e_n = s_{pn}\,a_{pn}(f) = a_{pn}(f)$이다.

**2의 증명.** 헤케 작용소의 정의에 의해 $\mathbf{T}_p f$는 $z$에서의 값이 $p^{k-1}f(pz)$인 함수와 (1)의 함수의 합이다. 앞의 함수의 $n$번째 계수는 $p \mid n$이면 $p^{k-1}a_{n/p}(f)$이고 아니면 $0$이다(q-전개의 계산과 ∞ 에서의 차수의 (1)의 (ii)와 (3)). 합의 계수는 계수의 합이다(같은 항목의 (1)의 (ii)).

**3의 증명.** (2)에 $n = 0$, $n = 1$과 $p \nmid n$인 $n$을 넣는다. 소수 $p$는 $0$을 나누고 $1$을 나누지 않는다.

**4의 증명.** $k \ge 1$이면 $p^{k-1}$은 자연수이므로 (2)의 오른쪽은 정수이다.
:::

## 예시와 반례

:::example[$p = 3$과 $\mathbf{\Delta}$]
$\mathbf{\Delta} \in \mathbf{S}_{12}$의 계수는 $a_n = \boldsymbol{\tau}(n)$입니다. [[ramanujan-tau-function|라마누잔 τ 함수]]의 (3)의 값으로 $\mathbf{T}_3\mathbf{\Delta}$의 처음 세 계수를 셈하면
$$
\begin{aligned}
a_1 &= \boldsymbol{\tau}(3) = 252, \\
a_2 &= \boldsymbol{\tau}(6) = -6048, \\
a_3 &= \boldsymbol{\tau}(9) + 3^{11}\boldsymbol{\tau}(1) \\
&= -113643 + 177147 = 63504
\end{aligned}
$$
입니다. 셋은 $\boldsymbol{\tau}(1) = 1$, $\boldsymbol{\tau}(2) = -24$, $\boldsymbol{\tau}(3) = 252$의 꼭 $252$배입니다.
:::

:::example[$p = 2$와 $\mathbf{E}_4^3$]
$\mathbf{E}_4^3 = 1 + 720q + 179280q^2 + \cdots \in \mathbf{M}_{12}$이므로([[eisenstein-series-examples|아이젠슈타인 급수의 예]]의 (2)) $\mathbf{T}_2\mathbf{E}_4^3$의 상수항은 $1 + 2^{11} = 2049$이고 $q$의 계수는 $179280$입니다. 무게 $12$에서는 두 계수가 형식을 정합니다([[first-coefficients-determine-modular-form|처음 몇 계수가 모듈러 형식을 정한다]]의 (2)). $179280 - 2049 \cdot 720 = -1296000$이므로
$$
\mathbf{T}_2\mathbf{E}_4^3 = 2049\,\mathbf{E}_4^3 - 1296000\,\mathbf{\Delta}
$$
입니다.
:::

:::counterexample[$\mathbf{\Delta}$에서 당긴 계수만 모은 함수]
(1)의 함수만으로는 모듈러 형식이 되지 않을 수 있습니다. $f = \mathbf{\Delta}$, $p = 2$이면 (1)의 함수 $h$는 $n$번째 계수가 $\boldsymbol{\tau}(2n)$이므로 $-24q - 1472q^2 + \cdots$로 시작합니다. $h$가 무게 $12$인 모듈러 형식이라면 첨점 형식이고 $h = -24\,\mathbf{\Delta}$여야 하는데([[cusp-forms-are-multiples-of-discriminant|첨점 형식은 Δ 의 배수]]의 (4)), $-24\,\mathbf{\Delta}$의 $q^2$의 계수는 $576$입니다. 모자란 $2048 = 2^{11}$을 (2)의 둘째 항이 채웁니다.
:::

## 확인 질문

:::check[$\mathbf{T}_p f$의 $q$, $q^2$, $q^3$의 계수를 알려면 $f$의 계수를 몇 번째까지 알아야 하는가?]
$3p$번째까지이면 됩니다. $n \le 3$에서 (2)에 나오는 번호는 $pn$과 $n/p$이고, 가장 큰 것이 $3p$입니다. 계수를 많이 알아야 하므로 큰 소수에서는 셈이 빠르게 커집니다.
:::

:::check[$f$의 계수만 알고 무게를 모르면 $\mathbf{T}_p f$의 계수를 셈할 수 있는가?]
$p \nmid n$인 $n$번째 계수는 $a_{pn}(f)$이므로 셈할 수 있습니다. $p \mid n$이면 $p^{k-1}a_{n/p}(f)$가 더해지므로, $a_{n/p}(f)$가 $0$이 아니면 무게가 필요합니다. $f$가 영함수가 아닌 모듈러 형식이면 무게는 $f$로 정해지지만, 계수의 표에 무게가 적혀 있지는 않습니다.
:::
