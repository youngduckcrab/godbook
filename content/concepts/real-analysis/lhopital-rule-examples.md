---
title: 로피탈의 법칙의 예
title_en: Examples of L'Hôpital's Rule
aliases: [로피탈 정리의 예, examples of L'Hospital's rule]
kind: proposition
field: real-analysis
msc: ["26A24"]
level: undergrad
summary: "로피탈의 법칙으로 (exp(x) − 1 − x)/x² 와 (ln(1 + x) − x)/x² 의 0 에서의 극한 1/2, −1/2, ln(1 + at)/t 의 0 에서의 극한 a 와 그로부터 (1 + a/x)^x 의 ∞ 에서의 극한 exp(a), ln(exp(x) + x)/x 의 ∞ 에서의 극한 1 을 구한다."
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, real-valued-function, cluster-point, limit-of-a-function, limit-laws-for-functions, continuous-function, continuity-of-sum-and-product, derivative, differentiable-implies-continuous, derivative-rules, derivative-of-power, chain-rule, natural-logarithm, exponential-function, real-power, limit-of-compound-interest, limit-at-infinity, limit-laws-at-infinity, lhopital-rule, function-diverges-to-infinity, limit-of-composition, limits-of-exponential-logarithm-and-powers, lhopital-rule-infinite-form, sequence-diverges-to-infinity, tail-of-a-sequence]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "2.4절 L'Hospital's Rule, Example 2.4.3 (trench_real_analysis.tex:7033–7053), Example 2.4.7 (tex:7153–7178), Example 2.4.8 (tex:7193–7209), 소절 The Indeterminate Forms 0⁰, 1^∞, ∞⁰ 의 식 (2.4.14) 와 Example 2.4.10–2.4.12 (tex:7233–7314), 연습문제 Exercise 2.4.6 (tex:7337), Exercise 2.4.20 (tex:7374), Exercise 2.4.38 (tex:7429–7432)"
    checked: original
    note: "(1)은 Exercise 2.4.38(exp(x) 에서 r ≤ n 까지의 x^r/r! 을 뺀 것을 x^n 으로 나눈 몫의 0 에서의 극한)과 같은 발상이고, 확인 질문 '(1)과 같은 방법으로 $\\bigl(\\exp(x) - 1 - x\\bigr)/x$는 $0$에서 어디로 수렴하는가?'의 몫은 그 연습문제의 n = 1 과 같다. 정리를 두 번 쓰는 것은 Example 2.4.3(e^x/x² 에 두 번 쓴다)과 같다. 함수에서 그 일차 근사를 빼고 x² 로 나누는 (2)의 꼴은 Example 2.4.8((sin x − x)/x²)과 같은 발상이고, ln(1 + x) 는 Exercise 2.4.6(log(1 + x)/x 의 0 에서의 극한)의 대상이고, (3)의 (i)에서 a = 1 인 극한은 그 연습문제의 극한과 같다. (3)에서 a = 1 일 때의 x ln(1 + 1/x) → 1 은 Example 2.4.7 과 같고, (1 + a/x)^x 를 exp(x ln(1 + a/x)) 로 바꾸어 지수의 극한을 구하는 방법은 식 (2.4.14)와 Example 2.4.10–2.4.12 의 방법이며, Exercise 2.4.20((1 + x)^{1/x} 의 0 에서의 극한)과 같은 발상이다."
  - ref: lebl-basic-analysis
    loc: "5.4.3절 Exercises, Exercise 5.4.5 (p.212)"
    checked: original
    note: "(3)의 (1 + a/x)^x → exp(a) 는 출처 Exercise 5.4.5 가 요구하는 e^x = lim (1 + x/n)^n 의 함수판이다. 수열판은 이 사이트의 limit-of-compound-interest 의 (2)이다. 확인 질문 '$n$번째 항이 $(1 - 1/n)^n$인 수열은 (3)의 (ii)로 보면 어디로 수렴하는가?'의 극한은 그 연습문제에서 x = −1 인 경우이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 코시의 평균값 정리의 두 점 꼴을 진술에 올려 로피탈의 법칙이 그것만 쓰게 했고, 아벨의 두 정리는 부분합으로 바꾸어 더하기와 메르텐스 정리로 증명했다"
added: 2026-11-29
---

:::statement
$\exp$는 [[exponential-function]], $\mathbb{R}_{>0}$과 $\ln$은 [[natural-logarithm]], 양수의 실수 거듭제곱 $b^y$는 [[real-power]]의 것이다. 극한의 자리, 자리에서 수렴한다는 것과 발산한다는 것은 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 것이다. 아래 몫은 분모가 $0$이 아닌 점들의 집합 위의 함수이고, 기호 $\lim$은 수렴하는 함수에만 쓴다. $a$는 실수이다.

1. ($\exp$의 둘째 근사) $x$에서의 값이 $\bigl(\exp(x) - 1 - x\bigr)/x^2$인 $\mathbb{R} - \{0\}$ 위의 함수는 $0$에서 $2^{-1}$로 수렴한다.
2. ($\ln(1 + x)$의 둘째 근사) $I = \{x \in \mathbb{R} : -1 < x\}$에서 $x$에서의 값이 $\bigl(\ln(1 + x) - x\bigr)/x^2$인 $I - \{0\}$ 위의 함수는 $0$에서 $-2^{-1}$로 수렴한다.
3. (복리의 함수판)
   - (i) $J_a = \{t \in \mathbb{R} : 0 < 1 + at\}$는 $0$을 원소로 갖는 구간이고, $t$에서의 값이 $\ln(1 + at)/t$인 $J_a - \{0\}$ 위의 함수는 $0$에서 $a$로 수렴한다.
   - (ii) $X_a = \{x \in \mathbb{R} : \max\{0, -a\} < x\}$의 원소 $x$에서 $0 < 1 + a/x$이고, $x$에서의 값이 $(1 + a/x)^x$인 $X_a$ 위의 함수는 $\infty$에서 $\exp(a)$로 수렴한다. 곧 $\lim_{x \to \infty} (1 + a/x)^x = \exp(a)$이다.
4. (지수에 일차식을 더한 것의 로그) $x$에서의 값이 $\ln\bigl(\exp(x) + x\bigr)/x$인 $\mathbb{R}_{>0}$ 위의 함수는 $\infty$에서 $1$로 수렴한다.
:::

:::english
$\exp$ is as in the entry on the exponential function, $\mathbb{R}_{>0}$ and $\ln$ as in the entry on the natural logarithm, and real powers $b^y$ of positive numbers as in the entry on real powers. Places of a limit, convergence and divergence at a place are as in the entry on functions diverging to infinity. The quotients below are functions on the set of points where the denominator is not $0$, and the symbol $\lim$ is used only for convergent functions. $a$ is a real number.

1. (Second-order approximation of $\exp$) The function on $\mathbb{R} - \{0\}$ whose value at $x$ is $\bigl(\exp(x) - 1 - x\bigr)/x^2$ converges to $2^{-1}$ at $0$.
2. (Second-order approximation of $\ln(1 + x)$) With $I = \{x \in \mathbb{R} : -1 < x\}$, the function on $I - \{0\}$ whose value at $x$ is $\bigl(\ln(1 + x) - x\bigr)/x^2$ converges to $-2^{-1}$ at $0$.
3. (Function version of compound interest)
   - (i) $J_a = \{t \in \mathbb{R} : 0 < 1 + at\}$ is an interval containing $0$, and the function on $J_a - \{0\}$ whose value at $t$ is $\ln(1 + at)/t$ converges to $a$ at $0$.
   - (ii) For $x$ in $X_a = \{x \in \mathbb{R} : \max\{0, -a\} < x\}$ we have $0 < 1 + a/x$, and the function on $X_a$ whose value at $x$ is $(1 + a/x)^x$ converges to $\exp(a)$ at $\infty$. That is, $\lim_{x \to \infty} (1 + a/x)^x = \exp(a)$.
4. (Logarithm of the exponential plus a linear term) The function on $\mathbb{R}_{>0}$ whose value at $x$ is $\ln\bigl(\exp(x) + x\bigr)/x$ converges to $1$ at $\infty$.
:::

## 직관

로피탈의 법칙을 쓸 때 할 일은 셋입니다. 분자와 분모가 함께 $0$으로 가는지(또는 분모가 발산하는지) 확인하고, 분모의 도함수가 $0$이 되지 않는 구간을 고르고, 도함수의 비의 극한을 구합니다. 도함수의 비가 다시 $0/0$이면 법칙을 한 번 더 쓰고, 그때 첫 번째 적용이 "분모가 $0$이 아니다"를 결론으로 주므로 두 번째 적용의 가정이 저절로 채워집니다((1)).

(1)과 (2)는 $\exp(x)$와 $\ln(1 + x)$에서 $0$ 근처의 일차 근사 $1 + x$와 $x$를 뺀 나머지가 $x^2$의 얼마쯤인지를 말합니다. 나머지는 각각 $x^2/2$, $-x^2/2$에 가깝습니다. (3)은 "$1 + a/x$를 $x$번 곱한다"를 지수로 바꾸어 $x \ln(1 + a/x)$의 극한으로 만든 것이고, 리만 적분 강의의 수열판 [[limit-of-compound-interest|복리의 극한]]의 연속 변수판입니다. (4)는 분모가 $\infty$로 발산하는 꼴의 예이고, 분자의 $\exp(x) + x$에서 $x$가 $\exp(x)$에 비해 작아 로그를 취하면 $x$와 거의 같다는 것입니다.

## 증명

:::idea
(1)은 [[lhopital-rule|로피탈의 법칙 (0/0 꼴)]]의 (5)를 두 번, (2)와 (3)의 (i)은 한 번 쓴다. (3)의 (ii)는 $t = x^{-1}$로 바꾸어 (i)에 [[limit-of-composition|극한의 합성]]을 쓰고 $\exp$의 연속을 쓴다. (4)는 [[lhopital-rule-infinite-form|로피탈의 법칙 (∞/∞ 꼴)]]의 (1)이다.
:::

:::hint
(1)에서 $f'(x)/g'(x) = \bigl(\exp(x) - 1\bigr)/(2x)$도 $0$에서 $0/0$의 꼴입니다.
:::

:::proof
(K…)는 [[real-number-arithmetic]]의 진술이고, "자리의 (12)"처럼 쓴 것은 [[function-diverges-to-infinity]]의 번호이다. 미분가능한 함수와 도함수는 [[derivative]]의 것이고, $x$의 일차식과 상수의 미분은 그 항목의 (1), $x^2$의 미분은 [[derivative-of-power]]의 (1), (2), 합·차·상수배는 [[derivative-rules|미분의 연산]]의 (1)–(3)이다. 구간 위에서 연속인 함수가 그 구간의 점 $c$에서 $f(c)$로 수렴한다는 것은 [[cluster-point]]의 (6)과 [[continuous-function]]의 (3)이고, 미분가능한 함수가 연속이라는 것은 [[differentiable-implies-continuous|미분가능하면 연속]]의 (2)이다.

**1의 증명.** $f(x) = \exp(x) - 1 - x$, $g(x) = x^2$으로 정한 $\mathbb{R}$ 위의 함수는 [[exponential-function]]의 (3)과 위의 규칙에 의해 미분가능한 함수이고 $f'(x) = \exp(x) - 1$, $g'(x) = 2x$이다. $F = f'$, $G = g'$도 미분가능한 함수이고 $F'(x) = \exp(x)$, $G'(x) = 2$이다. $\exp(0) = 1$이므로(같은 항목의 (1)) $f(0) = g(0) = F(0) = G(0) = 0$이다.

- **첫째.** [[lhopital-rule|0/0 꼴의 로피탈의 법칙]]의 (5)를 $I = \mathbb{R}$, $c = 0$, $F$, $G$에 쓴다. $G' = 2 \ne 0$이고, $F$, $G$는 연속이며 $0$에서 값이 $0$이므로 $0$에서 $0$으로 수렴한다. $x \ne 0$에서 $F'(x)/G'(x) = 2^{-1}\exp(x)$이고 $\exp$는 연속이므로(같은 항목의 (2)) 이 함수는 $0$에서 $2^{-1}\exp(0) = 2^{-1}$로 수렴한다([[limit-laws-for-functions]]의 (6), [[limit-of-a-function]]의 (6)). (5)에 의해 $x \ne 0$이면 $g'(x) = G(x) \ne 0$이고, $F/G$는 $0$에서 $2^{-1}$로 수렴한다.
- **둘째.** 이제 $f$, $g$는 $\mathbb{R} - \{0\}$에서 미분가능하고 그 점들에서 $g' \ne 0$이며, $0$에서 $0$으로 수렴한다. 도함수의 비 $\psi_{\mathbb{R} - \{0\}}$은 $F/G$의 $\mathbb{R} - \{0\}$으로의 제한이므로 [[limit-of-a-function]]의 (7)에 의해 $0$에서 $2^{-1}$로 수렴하고, (5)에 의해 $f/g$는 $0$에서 $2^{-1}$로 수렴한다. $g$가 $0$이 아닌 점은 $x \ne 0$인 점이므로 이것이 (1)의 함수이다.

**2의 증명.** $I$는 [[interval]]의 (2)에 의해 구간이고 $0 \in I$이다. $h(x) = 1 + x$로 정한 $h : I \to \mathbb{R}_{>0}$은 미분가능하고 $h'(x) = 1$이므로, [[chain-rule]]의 (2), (3)과 [[natural-logarithm]]의 (2)에 의해 $\ell(x) = \ln(1 + x)$로 정한 $\ell : I \to \mathbb{R}$는 미분가능하고 $\ell'(x) = (1 + x)^{-1}$이다. $f = \ell - i_I$, $g(x) = x^2$으로 두면 $f'(x) = (1 + x)^{-1} - 1 = -x(1 + x)^{-1}$이고 $g'(x) = 2x$이다. $x \in I - \{0\}$이면 $g'(x) \ne 0$이고
$$
\frac{f'(x)}{g'(x)} = \frac{-x(1 + x)^{-1}}{2x} = -\frac{1}{2(1 + x)}
$$
이다. $x$에서의 값이 $2(1 + x)$인 $I$ 위의 함수는 연속이고 $0$에서 값이 $2$이므로, [[limit-laws-for-functions]]의 (8)과 (6), [[limit-of-a-function]]의 (6)에 의해 $\psi_{I - \{0\}}$은 $0$에서 $-2^{-1}$로 수렴한다. $f(0) = \ln 1 - 0 = 0$([[natural-logarithm]]의 (1)), $g(0) = 0$이고 $f$, $g$는 연속이므로 $0$에서 $0$으로 수렴한다. [[lhopital-rule|0/0 꼴의 로피탈의 법칙]]의 (5)에 의해 $f/g$는 $0$에서 $-2^{-1}$로 수렴한다.

**3의 증명.** (i) **$J_a$는 구간.** $0 < a$이면 $J_a = \{t : -a^{-1} < t\}$, $a < 0$이면 $J_a = \{t : t < -a^{-1}\}$, $a = 0$이면 $J_a = \mathbb{R}$이고(순서 성질에서 양수를 곱해도 부등호가 유지되고 음수를 곱하면 뒤집힌다), [[interval]]의 (2)에 의해 구간이다. $1 + a \cdot 0 = 1 > 0$이므로 $0 \in J_a$이다.

$h(t) = 1 + at$로 정한 $h : J_a \to \mathbb{R}_{>0}$은 미분가능하고 $h'(t) = a$이므로, 연쇄 법칙에 의해 $f(t) = \ln(1 + at)$로 정한 $f : J_a \to \mathbb{R}$는 미분가능하고 $f'(t) = a(1 + at)^{-1}$이다. $g = i_{J_a}$이면 $g' = 1 \ne 0$이다. $f(0) = \ln 1 = 0$, $g(0) = 0$이고 둘 다 연속이므로 $0$에서 $0$으로 수렴한다. $\psi_{J_a - \{0\}}(t) = a(1 + at)^{-1}$이고, $1 + at$는 $J_a$ 위의 연속함수이며 $0$에서 값이 $1$이므로 [[limit-laws-for-functions]]의 (8), (6)과 [[limit-of-a-function]]의 (6)에 의해 이 함수는 $0$에서 $a \cdot 1^{-1} = a$로 수렴한다. [[lhopital-rule|0/0 꼴의 로피탈의 법칙]]의 (5)에 의해 $f/g$, 곧 $t$에서의 값이 $\ln(1 + at)/t$인 $J_a - \{0\}$ 위의 함수 $q$는 $0$에서 $a$로 수렴한다.

(ii) $x \in X_a$이면 $0 < x$이고 $-a < x$이므로 $0 < x + a$이고, $x^{-1}$을 곱하면 $0 < 1 + a/x$이다. 또 $0 < x^{-1}$이므로 $x^{-1} \in J_a - \{0\}$이다. 그래서 $u(x) = x^{-1}$로 정한 $u : X_a \to J_a - \{0\}$이 있고, $q(u(x)) = \ln(1 + a/x)\cdot x$이다. [[limit-at-infinity]]의 (6)의 (iii)에 의해 $X_a$는 위로 유계가 아니고, [[limit-laws-at-infinity]]의 (4)에 의해 $u$는 $\infty$에서 $0$으로 수렴하며, 모든 $x$에서 $u(x) \ne 0$이다. 곧 $u$는 [[limit-of-composition|극한의 합성]]의 뜻으로 $\infty$에서 $0$으로 간다. 같은 항목의 (2)의 (ii)에 의해 $x \ln(1 + a/x)$는 $\infty$에서 $a$로 수렴한다.

[[real-power]]의 정의에 의해 $(1 + a/x)^x = \exp\bigl(x \ln(1 + a/x)\bigr)$이다. $\exp$는 $a$에서 연속이므로 [[limit-of-composition]]의 (1)에 의해 이 함수는 $\infty$에서 $\exp(a)$로 수렴한다.

**4의 증명.** $x \in \mathbb{R}_{>0}$이면 $0 < \exp(x)$이므로 $0 < \exp(x) + x$이다. $h(x) = \exp(x) + x$로 정한 $h : \mathbb{R}_{>0} \to \mathbb{R}_{>0}$은 미분가능하고 $h'(x) = \exp(x) + 1$이므로, 연쇄 법칙에 의해 $f(x) = \ln\bigl(\exp(x) + x\bigr)$는 미분가능하고 $f'(x) = \bigl(\exp(x) + 1\bigr)\bigl(\exp(x) + x\bigr)^{-1}$이다. $g = i_{\mathbb{R}_{>0}}$으로 두면 $g' = 1 \ne 0$이고, 자리의 (11)의 (i)에 의해 $g$는 $\infty$에서 $\infty$로 발산한다. [[exponential-function]]의 (5)의 $\exp(x)\exp(-x) = 1$로 분자와 분모에 $\exp(-x)$를 곱하면
$$
\psi_{\mathbb{R}_{>0}}(x) = \frac{1 + \exp(-x)}{1 + x\exp(-x)}
$$
이다. [[limits-of-exponential-logarithm-and-powers|지수·로그의 극한]]의 (6)을 $a = 1$, $p = 1$에 쓰면([[real-power]]의 (1)에 의해 $x^1 = x$) $\exp(-x)$와 $x\exp(-x)$는 $\infty$에서 $0$으로 수렴하므로, 자리의 (12)의 (i), (ii), (iv)에 의해 $\psi_{\mathbb{R}_{>0}}$은 $\infty$에서 $(1 + 0)/(1 + 0) = 1$로 수렴한다. [[lhopital-rule-infinite-form|∞/∞ 꼴의 로피탈의 법칙]]의 (1)을 경우 (다), $I = \mathbb{R}_{>0}$, $a = 0$에 쓰면 $f/g$는 $\infty$에서 $1$로 수렴한다. $\blacksquare$
:::

## 확인 질문

:::check[(1)과 같은 방법으로 $\bigl(\exp(x) - 1 - x\bigr)/x$는 $0$에서 어디로 수렴하는가?]
$f(x) = \exp(x) - 1 - x$, $g(x) = x$이면 $f(0) = g(0) = 0$이고 $g' = 1 \ne 0$, $f'(x)/g'(x) = \exp(x) - 1$은 $\exp$의 연속에 의해 $0$에서 $1 - 1 = 0$으로 수렴합니다. [[lhopital-rule|0/0 꼴의 로피탈의 법칙]]의 (5)에 의해 몫은 $0$에서 $0$으로 수렴합니다. 한 번만 쓰면 됩니다.
:::

:::check[$n$번째 항이 $(1 - 1/n)^n$인 수열은 (3)의 (ii)로 보면 어디로 수렴하는가?]
$\exp(-1)$입니다. $X_{-1} = \{x \in \mathbb{R} : 1 < x\}$이므로 $n$번째 항이 $x_n = n + 1$인 수열은 모든 항이 $X_{-1}$에 들고, $n \le n + 1$이므로 [[sequence-diverges-to-infinity]]의 (4)와 (8)에 의해 $\infty$로 발산합니다. (3)의 (ii)의 함수는 $\infty$에서 $\exp(-1)$로 수렴하므로 자리의 (7)에 의해 $n$번째 항이 $\bigl(1 - 1/(n + 1)\bigr)^{n+1}$인 수열은 $\exp(-1)$로 수렴합니다([[real-power]]의 (1)로 실수 거듭제곱과 정수 거듭제곱이 같습니다). 이 수열은 $n$번째 항이 $(1 - 1/n)^n$인 수열의 $1$-꼬리이므로 [[tail-of-a-sequence]]의 (1)에 의해 그 수열도 $\exp(-1)$로 수렴합니다. 이것은 [[limit-of-compound-interest|복리의 극한]]의 (2)에서 $x = -1$로 둔 것과 같은 극한입니다.
:::
