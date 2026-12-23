---
title: 라마누잔의 미분 항등식
title_en: Ramanujan's Differential Identities
aliases: [라마누잔 항등식, 모듈러 형식의 도함수, 세르 도함수, Serre derivative, "𝐃𝐄₂ = (𝐄₂² − 𝐄₄)/12", Ramanujan identities]
kind: theorem
field: number-theory
msc: ["11F11"]
level: undergrad
proof: full
summary: "모듈러 형식의 도함수는 모듈러 형식이 아니지만, 어긋나는 항이 𝐄₂ 의 변환식의 남는 항과 꼭 지워져 𝐃f − (k/12)𝐄₂f 는 무게 k + 2 인 모듈러 형식이 된다. 이것으로 𝐄₂, 𝐄₄, 𝐄₆ 의 도함수를 세 함수 자신의 식으로 나타내고, 계수를 견주어 σ₁ 이 든 합의 항등식 셋을 얻는다."
requires: [definition-of-pi, complex-field, power-of-a-complex-number, complex-finite-sum, complex-derivative, complex-derivative-rules, upper-half-plane, divisor-power-sums, q-expansion, operations-on-q-expansions, modular-form, products-of-modular-forms, q-expansion-of-eisenstein-series, eisenstein-series-examples, weight-two-eisenstein-series, transformation-of-weight-two-eisenstein-series, modular-discriminant, modular-forms-of-small-weight, discriminant-from-e4-and-e6]
sources:
  - ref: cohen-introduction-modular-forms
    loc: "3.10절 Derivatives of Modular Forms, 첫머리와 Exercise 3.38, Exercise 3.39 의 1, p.29; 3.6절 The Ramanujan Delta Function, Exercise 3.20, p.20, Exercise 3.25, p.22"
    checked: original
    note: "(1)의 근거이다. 출처는 이 함수를 the Serre derivative 라 부르고, 무게 k + 2 의 모듈러 형식이라는 것을 연습문제로 둔다. 예 '$2\\mathbf{E}_4\\,\\mathbf{D}\\mathbf{E}_6 - 3\\mathbf{E}_6\\,\\mathbf{D}\\mathbf{E}_4$'는 Exercise 3.20 의 1 의 함수의 절반이다. 출처의 문제는 무게와 상수항으로 상수를 정하게 하고, 여기서는 (3)에서 바로 셈한다. Exercise 3.39 의 1 은 아무 두 모듈러 형식으로 같은 꼴의 함수를 만든다. 3.10절의 첫머리에는 모듈러 형식을 미분한 식이 있다. Exercise 3.25 의 D(∆) = E₂∆ 는 첫째 확인 질문이 (3)에서 다시 얻는 등식이다."
  - ref: rose-introduction-modular-forms
    loc: "1.3절 Quasi-modular forms, Proposition 7 과 그 증명, p.11–12"
    checked: original
    note: "(3)의 세 등식의 근거이다. 출처는 준모듈러 형식의 공간의 차원을 써서 계수를 견주고, 이 항목은 준모듈러 형식을 정의하지 않고 𝐌₄, 𝐌₆, 𝐌₈ 이 1차원이라는 것으로 증명한다. 모듈러 형식을 미분한 식도 p.12 에 있다."
  - ref: eastwood-moore-four-squares
    loc: "10절 The Ramanujan ODE, Theorem 7, 식 (21)–(23), p.17"
    checked: original
    note: "(3)의 첫째 등식이 식 (23)이다. 출처의 L, M 이 𝐄₂, 𝐄₄ 이다. 멱급수의 등식으로 적은 식 (22)에 대하여 출처는 라마누잔이 람베르트 급수 사이의 한 항등식을 증명하면서 따름으로 얻었다고 적는다."
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/ModularForms/Derivative.lean:126 (serreDerivative), 180–210 (normalizedDerivOfComplex_slash), 225–239 (serreDerivative_slash_equivariant, serreDerivative_slash_invariant), 293–303 (isBoundedAtImInfty_serreDerivative, serreDerivativeMF)"
    checked: original
    note: "(1)의 증명의 길이 같다. 도함수의 변환에서 나오는 항과 𝐄₂ 의 변환식의 남는 항을 지운다. 출처는 아무 원소에서 한꺼번에 셈하고 이 항목은 S 에서만 셈한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbf{M}_k$는 [[modular-form|모듈러 형식과 첨점 형식]], 함수 $\mathbf{E}_2 : \mathfrak{H} \to \mathbb{C}$는 [[weight-two-eisenstein-series|무게 2 의 아이젠슈타인 급수]], 정규화한 아이젠슈타인 급수 $\mathbf{E}_4$, $\mathbf{E}_6$은 [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 것이다. 정칙함수 $h : \mathfrak{H} \to \mathbb{C}$에 대하여 $\mathbf{D}h$는 $z$에서의 값이 $\frac{1}{2\pi i}h'(z)$인 함수로, [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 것이다. 상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], $f(\infty)$는 [[q-expansion|주기함수의 q-전개]], $\sigma_r(n)$은 [[divisor-power-sums|약수의 거듭제곱의 합]], 합 $\sum_{m=1}^{n-1}$은 [[complex-finite-sum|복소수의 유한 합]]의 것이다. $n = 1$이면 이 합은 빈 합 $0$이다.

1. (모듈러 형식의 미분) $k$가 정수이고 $f \in \mathbf{M}_k$이면
   $$
   \mathbf{D}f - \frac{k}{12}\,\mathbf{E}_2\,f \in \mathbf{M}_{k+2}
   $$
   이고, 이 함수의 상수항은 $-\frac{k}{12}f(\infty)$이다.
2. ($\mathbf{E}_2$의 미분) $\mathbf{D}\mathbf{E}_2 - \frac{1}{12}\,\mathbf{E}_2^2 \in \mathbf{M}_4$이고, 이 함수의 상수항은 $-\frac{1}{12}$이다.
3. (**라마누잔의 항등식**)
   $$
   \begin{aligned}
   \mathbf{D}\mathbf{E}_2 &= \frac{1}{12}\bigl(\mathbf{E}_2^2 - \mathbf{E}_4\bigr), \\
   \mathbf{D}\mathbf{E}_4 &= \frac{1}{3}\bigl(\mathbf{E}_2\mathbf{E}_4 - \mathbf{E}_6\bigr), \\
   \mathbf{D}\mathbf{E}_6 &= \frac{1}{2}\bigl(\mathbf{E}_2\mathbf{E}_6 - \mathbf{E}_4^2\bigr)
   \end{aligned}
   $$
   이다.
4. ($\sigma_1$이 든 합) 모든 자연수 $n$에서 다음이 성립한다.
   - (i)
     $$
     \begin{aligned}
     &12 \sum_{m=1}^{n-1} \sigma_1(m)\,\sigma_1(n - m) \\
     &\quad = 5\sigma_3(n) \\
     &\qquad - (6n - 1)\,\sigma_1(n)
     \end{aligned}
     $$
   - (ii)
     $$
     \begin{aligned}
     &240 \sum_{m=1}^{n-1} \sigma_1(m)\,\sigma_3(n - m) \\
     &\quad = 21\sigma_5(n) \\
     &\qquad - (30n - 10)\,\sigma_3(n) \\
     &\qquad - \sigma_1(n)
     \end{aligned}
     $$
   - (iii)
     $$
     \begin{aligned}
     &504 \sum_{m=1}^{n-1} \sigma_1(m)\,\sigma_5(n - m) \\
     &\quad = 20\sigma_7(n) \\
     &\qquad - (42n - 21)\,\sigma_5(n) \\
     &\qquad + \sigma_1(n)
     \end{aligned}
     $$
:::

:::english
$\mathbf{M}_k$ is that of the entry on modular forms and cusp forms, the function $\mathbf{E}_2 : \mathfrak{H} \to \mathbb{C}$ that of the entry on the Eisenstein series of weight two, and the normalized Eisenstein series $\mathbf{E}_4$, $\mathbf{E}_6$ those of the entry on the $q$-expansion of Eisenstein series. For a holomorphic function $h : \mathfrak{H} \to \mathbb{C}$, $\mathbf{D}h$ is the function whose value at $z$ is $\frac{1}{2\pi i}h'(z)$, as in the entry on operations on $q$-expansions. The upper half-plane $\mathfrak{H}$, $f(\infty)$, $\sigma_r(n)$ and the sum $\sum_{m=1}^{n-1}$ are those of the entries on the upper half-plane, on the $q$-expansion of a periodic function, on divisor power sums, and on finite sums of complex numbers. For $n = 1$ this sum is the empty sum $0$.

1. (Differentiating a modular form) If $k$ is an integer and $f \in \mathbf{M}_k$, then
   $$
   \mathbf{D}f - \frac{k}{12}\,\mathbf{E}_2\,f \in \mathbf{M}_{k+2},
   $$
   and the constant term of this function is $-\frac{k}{12}f(\infty)$.
2. (Differentiating $\mathbf{E}_2$) $\mathbf{D}\mathbf{E}_2 - \frac{1}{12}\,\mathbf{E}_2^2 \in \mathbf{M}_4$, and the constant term of this function is $-\frac{1}{12}$.
3. (**Ramanujan's identities**)
   $$
   \begin{aligned}
   \mathbf{D}\mathbf{E}_2 &= \frac{1}{12}\bigl(\mathbf{E}_2^2 - \mathbf{E}_4\bigr), \\
   \mathbf{D}\mathbf{E}_4 &= \frac{1}{3}\bigl(\mathbf{E}_2\mathbf{E}_4 - \mathbf{E}_6\bigr), \\
   \mathbf{D}\mathbf{E}_6 &= \frac{1}{2}\bigl(\mathbf{E}_2\mathbf{E}_6 - \mathbf{E}_4^2\bigr).
   \end{aligned}
   $$
4. (Sums involving $\sigma_1$) The following hold for every natural number $n$.
   - (i)
     $$
     \begin{aligned}
     &12 \sum_{m=1}^{n-1} \sigma_1(m)\,\sigma_1(n - m) \\
     &\quad = 5\sigma_3(n) \\
     &\qquad - (6n - 1)\,\sigma_1(n)
     \end{aligned}
     $$
   - (ii)
     $$
     \begin{aligned}
     &240 \sum_{m=1}^{n-1} \sigma_1(m)\,\sigma_3(n - m) \\
     &\quad = 21\sigma_5(n) \\
     &\qquad - (30n - 10)\,\sigma_3(n) \\
     &\qquad - \sigma_1(n)
     \end{aligned}
     $$
   - (iii)
     $$
     \begin{aligned}
     &504 \sum_{m=1}^{n-1} \sigma_1(m)\,\sigma_5(n - m) \\
     &\quad = 20\sigma_7(n) \\
     &\qquad - (42n - 21)\,\sigma_5(n) \\
     &\qquad + \sigma_1(n)
     \end{aligned}
     $$
:::

## 직관

$f(-1/z) = z^k f(z)$를 미분하면 오른쪽에서 $z^k$도 미분되어 $k z^{k-1}f(z)$가 나옵니다. 이 항 때문에 $f'$은 모듈러 형식의 등식을 만족하지 못합니다. $k = 0$이면 이 항이 없습니다.

그런데 $\mathbf{E}_2$에도 비슷한 흠이 있습니다. $\mathbf{E}_2(-1/z)$에는 $z$의 일차식이 하나 더 남습니다. 두 흠이 같은 모양이므로 알맞은 배수로 빼면 서로 지워집니다. 모듈러 형식이 아닌 두 함수의 차가 모듈러 형식이 되고, 그 알맞은 배수가 $k/12$입니다.

나머지는 이 단원에서 되풀이한 논법입니다. $\mathbf{M}_4$, $\mathbf{M}_6$, $\mathbf{M}_8$은 $1$차원이므로 상수항만 보면 어떤 함수인지 압니다. 그 결과 $\mathbf{E}_2$, $\mathbf{E}_4$, $\mathbf{E}_6$은 미분해도 세 함수의 식을 벗어나지 않습니다. 몇 번을 미분해도 마찬가지입니다.

## 증명

$\kappa = \frac{1}{2\pi i}$로 쓴다. 이 기호는 이 증명에서만 쓴다. [[transformation-of-weight-two-eisenstein-series|E₂ 의 변환식]]의 (1)은
$$
\mathbf{E}_2(-1/z) = z^2\,\mathbf{E}_2(z) + 12\kappa z
$$
이다.

:::idea
$-1/z$에서의 등식을 미분해 남는 항을 정확히 적고, $\mathbf{E}_2$의 남는 항과 견준다. 주기성과 $\infty$에서 유계라는 것은 $q$-전개를 갖는다는 것에서 바로 나온다.
:::

:::hint
$z$에서의 값이 $f(-1/z)$인 함수의 도함수는 $z^{-2}f'(-1/z)$이다. $f(-1/z) = z^k f(z)$의 양변을 미분하면?
:::

:::hint
(2)에서는 $\mathbf{E}_2(-1/z)^2$을 펼쳐 $z^3$과 $z^2$이 곱해진 항을 $\mathbf{D}\mathbf{E}_2$에서 나오는 항과 견준다.
:::

:::proof
$z$에서의 값이 $-1/z$인 함수 $\mathfrak{H} \to \mathfrak{H}$의 $z$에서의 미분계수는 $z^{-2}$이다([[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (ii)).

**1의 증명.** $f$의 등식 $f(-1/z) = z^k f(z)$의 양변을 미분하면 연쇄법칙과 곱의 법칙에 의해(복소 미분의 법칙의 (5), (2), (4). $k = 0$이면 둘째 항은 $0$이다)
$$
\begin{aligned}
&z^{-2} f'(-1/z) \\
&\quad = z^k f'(z) + k z^{k-1} f(z)
\end{aligned}
$$
이다. $\kappa z^2$을 곱하면
$$
\begin{aligned}
&(\mathbf{D}f)(-1/z) \\
&\quad = z^{k+2}\,(\mathbf{D}f)(z) + k\kappa\,z^{k+1} f(z)
\end{aligned}
$$
이다. 또 $\mathbf{E}_2$의 변환식에 $f(-1/z) = z^k f(z)$를 곱하면
$$
\begin{aligned}
&\mathbf{E}_2(-1/z)\,f(-1/z) \\
&\quad = z^{k+2}\,\mathbf{E}_2(z)\,f(z) \\
&\qquad + 12\kappa\,z^{k+1} f(z)
\end{aligned}
$$
이다. 뒤의 식에 $\frac{k}{12}$를 곱해 앞의 식에서 빼면 $\kappa$가 든 항이 지워진다. 따라서 $F = \mathbf{D}f - \frac{k}{12}\mathbf{E}_2 f$는 $F(-1/z) = z^{k+2}F(z)$를 만족한다.

$f$와 $\mathbf{E}_2$는 $q$-전개를 가지므로([[weight-two-eisenstein-series|무게 2 의 아이젠슈타인 급수]]의 (1)) $\mathbf{D}f$와 $\mathbf{E}_2 f$도, 따라서 $F$도 $q$-전개를 갖는다([[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (2)의 (ii)와 (1)의 (ii)). 곧 $F$는 정칙이고 $F(z + 1) = F(z)$이며 $\infty$에서 유계이다. 그러므로 $F \in \mathbf{M}_{k+2}$이다. $\mathbf{D}f$의 상수항은 $0$이고 $\mathbf{E}_2(\infty) = 1$이므로 $F(\infty) = -\frac{k}{12}f(\infty)$이다.

**2의 증명.** $\mathbf{E}_2$의 변환식의 양변을 미분하면
$$
\begin{aligned}
&z^{-2}\,\mathbf{E}_2'(-1/z) \\
&\quad = z^2\,\mathbf{E}_2'(z) + 2z\,\mathbf{E}_2(z) + 12\kappa
\end{aligned}
$$
이다. $\kappa z^2$을 곱하면
$$
\begin{aligned}
&(\mathbf{D}\mathbf{E}_2)(-1/z) \\
&\quad = z^4\,(\mathbf{D}\mathbf{E}_2)(z) \\
&\qquad + 2\kappa z^3\,\mathbf{E}_2(z) + 12\kappa^2 z^2
\end{aligned}
$$
이다. 한편 변환식을 제곱해 $12$로 나누면
$$
\begin{aligned}
&\frac{1}{12}\,\mathbf{E}_2(-1/z)^2 \\
&\quad = \frac{1}{12}\,z^4\,\mathbf{E}_2(z)^2 \\
&\qquad + 2\kappa z^3\,\mathbf{E}_2(z) + 12\kappa^2 z^2
\end{aligned}
$$
이다. 두 식을 빼면 $\mathbf{D}\mathbf{E}_2 - \frac{1}{12}\mathbf{E}_2^2$은 $-1/z$에서 무게 $4$의 등식을 만족한다. (1)에서처럼 $q$-전개를 갖고, 상수항은 $0 - \frac{1}{12}$이다.

**3의 증명.** $\mathbf{M}_4$, $\mathbf{M}_6$의 원소는 상수항에 각각 $\mathbf{E}_4$, $\mathbf{E}_6$을 곱한 것이고, $\mathbf{M}_8$의 원소는 상수항에 $\mathbf{E}_8 = \mathbf{E}_4^2$을 곱한 것이다([[modular-forms-of-small-weight|작은 무게의 모듈러 형식]]의 (3)과 (6)). (2)의 함수는 $-\frac{1}{12}\mathbf{E}_4$이다. (1)에 $k = 4$, $f = \mathbf{E}_4$를 넣은 함수는 상수항이 $-\frac{1}{3}$인 $\mathbf{M}_6$의 원소이므로 $-\frac{1}{3}\mathbf{E}_6$이고, $k = 6$, $f = \mathbf{E}_6$을 넣은 함수는 상수항이 $-\frac{1}{2}$인 $\mathbf{M}_8$의 원소이므로 $-\frac{1}{2}\mathbf{E}_4^2$이다. 세 식을 옮겨 적으면 (3)이다.

**4의 증명.** (3)의 세 식을 $12\,\mathbf{D}\mathbf{E}_2 = \mathbf{E}_2^2 - \mathbf{E}_4$, $3\,\mathbf{D}\mathbf{E}_4 = \mathbf{E}_2\mathbf{E}_4 - \mathbf{E}_6$, $2\,\mathbf{D}\mathbf{E}_6 = \mathbf{E}_2\mathbf{E}_6 - \mathbf{E}_8$로 쓰고 $q^n$의 계수를 견준다. $\mathbf{E}_2$, $\mathbf{E}_4$, $\mathbf{E}_6$, $\mathbf{E}_8$의 $n$번째 계수는 $-24\sigma_1(n)$, $240\sigma_3(n)$, $-504\sigma_5(n)$, $480\sigma_7(n)$이고(무게 2 의 아이젠슈타인 급수의 (1)과 [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 (5)) $\mathbf{D}$는 $n$번째 계수에 $n$을 곱한다. 곱의 계수에서 상수항 $1$과 곱해지는 두 항을 떼어 적는다. 세 등식에서 (4)의 왼쪽에 나오는 합 $\sum_{m=1}^{n-1}$을 차례로 $C_1$, $C_3$, $C_5$라 하면
$$
\begin{aligned}
&-288\,n\,\sigma_1(n) = -48\,\sigma_1(n) \\
&\quad + 576\,C_1 - 240\,\sigma_3(n), \\
&720\,n\,\sigma_3(n) = -24\,\sigma_1(n) \\
&\quad + 240\,\sigma_3(n) - 5760\,C_3 \\
&\quad + 504\,\sigma_5(n), \\
&-1008\,n\,\sigma_5(n) = -24\,\sigma_1(n) \\
&\quad - 504\,\sigma_5(n) + 12096\,C_5 \\
&\quad - 480\,\sigma_7(n)
\end{aligned}
$$
이다. 첫째 식은 $48$로, 둘째와 셋째 식은 $24$로 나누어 $C_1$, $C_3$, $C_5$에 대해 정리하면 (i), (ii), (iii)이다.
:::

## 예시와 반례

:::example[$2\mathbf{E}_4\,\mathbf{D}\mathbf{E}_6 - 3\mathbf{E}_6\,\mathbf{D}\mathbf{E}_4$]
(3)을 넣으면 $\mathbf{E}_2$가 든 항이 지워집니다.
$$
\begin{aligned}
&2\mathbf{E}_4\,\mathbf{D}\mathbf{E}_6 - 3\mathbf{E}_6\,\mathbf{D}\mathbf{E}_4 \\
&\quad = \mathbf{E}_4\bigl(\mathbf{E}_2\mathbf{E}_6 - \mathbf{E}_4^2\bigr) \\
&\qquad - \mathbf{E}_6\bigl(\mathbf{E}_2\mathbf{E}_4 - \mathbf{E}_6\bigr) \\
&\quad = \mathbf{E}_6^2 - \mathbf{E}_4^3 \\
&\quad = -1728\,\mathbf{\Delta}
\end{aligned}
$$
마지막 등호는 [[discriminant-from-e4-and-e6|1728Δ = E₄³ − E₆²]]의 (1)입니다. 무게가 $4$와 $6$인 두 형식과 그 도함수로 무게 $12$인 첨점 형식을 만들었습니다.
:::

:::example[$n = 2$와 $n = 3$에서의 (4)의 (i)]
$n = 2$이면 왼쪽은 $12\,\sigma_1(1)^2 = 12$이고 오른쪽은 $5 \cdot 9 - 11 \cdot 3 = 12$입니다. $n = 3$이면 왼쪽은 $12\,(1 \cdot 3 + 3 \cdot 1) = 72$이고 오른쪽은 $5 \cdot 28 - 17 \cdot 4 = 72$입니다.
:::

:::counterexample[빼지 않은 도함수 $\mathbf{D}\mathbf{E}_4$]
$\mathbf{D}\mathbf{E}_4 = 240q + 4320q^2 + \cdots$는 무게 $6$인 모듈러 형식이 아닙니다. 상수항이 $0$이므로 그렇다면 $\mathbf{S}_6$의 원소인데, $\mathbf{S}_6$에는 영함수뿐입니다([[modular-forms-of-small-weight|작은 무게의 모듈러 형식]]의 (2)). (1)의 항 $-\frac{k}{12}\mathbf{E}_2 f$를 더해야 모듈러 형식이 됩니다.
:::

## 확인 질문

:::check[(3)과 $1728\,\mathbf{\Delta} = \mathbf{E}_4^3 - \mathbf{E}_6^2$만으로 $\mathbf{D}\mathbf{\Delta} = \mathbf{E}_2\mathbf{\Delta}$를 다시 얻을 수 있는가?]
그렇습니다. $\mathbf{D}$의 곱의 법칙에 의해
$$
\begin{aligned}
1728\,\mathbf{D}\mathbf{\Delta} &= 3\mathbf{E}_4^2\,\mathbf{D}\mathbf{E}_4 - 2\mathbf{E}_6\,\mathbf{D}\mathbf{E}_6 \\
&= \mathbf{E}_4^2\bigl(\mathbf{E}_2\mathbf{E}_4 - \mathbf{E}_6\bigr) \\
&\quad - \mathbf{E}_6\bigl(\mathbf{E}_2\mathbf{E}_6 - \mathbf{E}_4^2\bigr) \\
&= \mathbf{E}_2\bigl(\mathbf{E}_4^3 - \mathbf{E}_6^2\bigr)
\end{aligned}
$$
입니다. [[modular-discriminant|모듈러 판별식]]의 (3)과 같은 등식입니다.
:::

:::check[$(\mathbf{D}\mathbf{E}_4)(i)$를 $\mathbf{E}_4(i)$로 나타내면?]
$\frac{1}{\pi}\mathbf{E}_4(i)$입니다. $\mathbf{E}_6(i) = 0$이고([[eisenstein-series-examples|아이젠슈타인 급수의 예]]의 (4)) $\mathbf{E}_2(i) = \frac{3}{\pi}$이므로([[transformation-of-weight-two-eisenstein-series|E₂ 의 변환식]]의 (4)) (3)의 둘째 식에 $z = i$를 넣으면 됩니다.
:::

:::check[(1)에서 $k = 0$이면 무엇을 말하는가?]
$\mathbf{M}_0$의 원소는 상수함수뿐이므로 $\mathbf{D}f$는 영함수이고, 영함수가 $\mathbf{M}_2$의 원소라는 말입니다.
:::
