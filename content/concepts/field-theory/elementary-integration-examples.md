---
title: 초등적분의 예
title_en: Examples of Elementary Integration
aliases: [로그가 든 적분의 판정, 다이로그, 적분되는 함수와 적분되지 않는 함수, dilogarithm is not elementary, examples of integration in finite terms]
kind: proposition
field: field-theory
msc: ["12H05", "33B30", "26A09"]
level: undergrad
summary: 유리함수와 로그의 곱이 초등적으로 적분되는 것은 0 이 아닌 모든 점에서 유리함수의 유수가 0 일 때이다. 이 판정으로 다이로그가 나오는 적분이 초등적이지 않음을 보이고, 비슷하게 생긴 적분들이 초등적인지 아닌지를 나란히 계산한다.
requires: [integrals-of-rational-function-times-exponential, sine-integral-is-not-elementary, logarithmic-integral-is-not-elementary, exponential-of-a-rational-function-is-transcendental, logarithmic-and-exponential-elements, logarithmic-derivatives-in-a-transcendental-extension, liouville-theorem-on-elementary-integrals, elementary-antiderivatives-on-regions, hermite-reduction, rational-functions-with-elementary-form, partial-fractions-over-a-field, algebraically-closed-field, field-of-meromorphic-functions, elementary-function-on-a-region, real-elementary-function, principal-logarithm, natural-logarithm, complex-exponential-function, exponential-function, complex-field, zero-derivative-on-a-region, interval, derivative-rules, chain-rule, antiderivative-and-integral-of-power, integral-of-x-to-the-x, gaussian-has-no-elementary-antiderivative]
proof: full
sources:
  - ref: barket-england-gerhard-elementary-integrable
    loc: "3.2절 The Polynomial Part, Logarithmic extension, 식 (1), p. 9"
    checked: original
    note: "출처는 로그의 다항식을 적분하면 로그에 관한 차수가 하나까지 올라갈 수 있고 그 맨 위의 계수를 바탕이 되는 체에서 찾는다고 적는다. (1)은 로그의 일차식에서 계수를 비교해 맨 위의 계수가 상수임을 얻고, 결과를 유수의 조건으로 바꾼 것이다."
  - ref: kumbhakar-srinivasan-liouville-theorem
    loc: "1절, p. 1–2"
    checked: original
    note: "출처는 오차함수, 로그 적분, 폴리로그 적분을 초등적이지 않은 원소를 붙이는 확대의 예로 든다. (2)는 그 가운데 다이로그에 해당하는 적분이 초등적이지 않다는 것을 증명한다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산으로 미분 확인)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\operatorname{Mer}(G)$와 $\mathbb{C}(z)$는 [[field-of-meromorphic-functions|유리형 함수의 체]], 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]], 유수 $\operatorname{res}_\alpha$는 [[rational-functions-with-elementary-form|유리함수의 유수와 로그 미분의 합]], $\exp$는 [[complex-exponential-function|복소 지수함수]]와 [[exponential-function|실수의 지수함수]], $\ln$은 [[natural-logarithm|자연로그]]의 것이다. "$G$의 어떤 영역에서 초등적인 원시함수를 갖는다"는 [[integrals-of-rational-function-times-exponential|유리함수와 지수의 곱의 적분]]의 말이다. 구간 위의 초등함수는 [[real-elementary-function|구간 위의 초등함수]], 원시함수는 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 것이다.

$G$는 비어 있지 않은 영역이고 $I$는 $\mathbb{R}$의 열린집합인 구간이다. 다음이 성립한다.

1. (**유리함수와 로그의 곱**) $\ell \in \operatorname{Mer}(G)$가 $\ell' = \dfrac{1}{z}$을 만족하고 $R \in \mathbb{C}(z)$라 하자. 다음 셋은 동치이다.
   - (가) $R\ell$은 $G$의 어떤 영역에서 초등적인 원시함수를 갖는다.
   - (나) $R = \dfrac{c}{z} + a'$인 $c \in \mathbb{C}$와 $a \in \mathbb{C}(z)$가 있다.
   - (다) $0$이 아닌 모든 $\alpha \in \mathbb{C}$에서 $\operatorname{res}_\alpha(R) = 0$이다.

   (나)가 성립하면 $R\ell = \Bigl(\dfrac{c}{2}\ell^2 + a\ell\Bigr)' - \dfrac{a}{z}$이다.
2. (**다이로그가 나오는 적분**)
   - (i) $I$의 원소가 모두 양수이고 $1 \notin I$이면, $\dfrac{\ln x}{x - 1}$로 정한 함수 $I \to \mathbb{R}$의 원시함수는 어느 것도 $I$ 위의 초등함수가 아니다.
   - (ii) $I$의 원소가 모두 $1$보다 작고 $0 \notin I$이면, $\dfrac{\ln(1 - x)}{x}$로 정한 함수 $I \to \mathbb{R}$의 원시함수는 어느 것도 $I$ 위의 초등함수가 아니다.
3. (지수와 분모) $\lambda, \mu \in \mathbb{C}$라 하자. $\dfrac{\lambda z + \mu}{z^2}\exp(z) \in \operatorname{Mer}(G)$가 $G$의 어떤 영역에서 초등적인 원시함수를 갖는 것은 정확히 $\lambda + \mu = 0$일 때이다.
4. (원시함수가 있는 실함수) $I$의 원소가 모두 $1$보다 크다고 하자. 다음 표의 왼쪽 식으로 정한 함수 $I \to \mathbb{R}$의 원시함수는 오른쪽 식으로 정한 함수이고, 이것은 $I$ 위의 초등함수이다.

   | 함수 | 원시함수 |
   |---|---|
   | $\dfrac{\ln x}{x}$ | $\dfrac{(\ln x)^2}{2}$ |
   | $\dfrac{\ln x}{x^2}$ | $-\dfrac{\ln x + 1}{x}$ |
   | $\dfrac{\ln x}{(x - 1)^2}$ | $\ln(x - 1) - \dfrac{x\ln x}{x - 1}$ |
   | $\dfrac{(x - 1)\exp(x)}{x^2}$ | $\dfrac{\exp(x)}{x}$ |
:::

:::english
Let $G$ be a nonempty region and $I$ an interval that is an open subset of $\mathbb{R}$. The following hold.

1. (**A rational function times a logarithm**) Let $\ell \in \operatorname{Mer}(G)$ satisfy $\ell' = \dfrac{1}{z}$ and let $R \in \mathbb{C}(z)$. The following three are equivalent.
   - (가) $R\ell$ has an elementary antiderivative on some region in $G$.
   - (나) There are $c \in \mathbb{C}$ and $a \in \mathbb{C}(z)$ with $R = \dfrac{c}{z} + a'$.
   - (다) $\operatorname{res}_\alpha(R) = 0$ for every nonzero $\alpha \in \mathbb{C}$.

   If (나) holds, then $R\ell = \Bigl(\dfrac{c}{2}\ell^2 + a\ell\Bigr)' - \dfrac{a}{z}$.
2. (**Integrals leading to the dilogarithm**)
   - (i) If all elements of $I$ are positive and $1 \notin I$, then no antiderivative of the function $I \to \mathbb{R}$ given by $\dfrac{\ln x}{x - 1}$ is an elementary function on $I$.
   - (ii) If all elements of $I$ are less than $1$ and $0 \notin I$, then no antiderivative of the function $I \to \mathbb{R}$ given by $\dfrac{\ln(1 - x)}{x}$ is an elementary function on $I$.
3. (An exponential with a denominator) Let $\lambda, \mu \in \mathbb{C}$. The element $\dfrac{\lambda z + \mu}{z^2}\exp(z)$ of $\operatorname{Mer}(G)$ has an elementary antiderivative on some region in $G$ exactly when $\lambda + \mu = 0$.
4. (Real functions with an antiderivative) Suppose all elements of $I$ are greater than $1$. An antiderivative of the function $I \to \mathbb{R}$ given by the left expression in the following table is the function given by the right expression, and it is an elementary function on $I$.

   | Function | Antiderivative |
   |---|---|
   | $\dfrac{\ln x}{x}$ | $\dfrac{(\ln x)^2}{2}$ |
   | $\dfrac{\ln x}{x^2}$ | $-\dfrac{\ln x + 1}{x}$ |
   | $\dfrac{\ln x}{(x - 1)^2}$ | $\ln(x - 1) - \dfrac{x\ln x}{x - 1}$ |
   | $\dfrac{(x - 1)\exp(x)}{x^2}$ | $\dfrac{\exp(x)}{x}$ |
:::

## 직관

$\dfrac{\ln x}{(x-1)^2}$은 적분되고 $\dfrac{\ln x}{x - 1}$는 적분되지 않습니다. 분모의 지수 하나가 답을 가릅니다. (1)은 그 까닭을 유수로 설명합니다. $R\ln x$를 부분적분하려면 $R$을 먼저 적분해야 하는데, $R$의 원시함수에 $\ln(x - 1)$이 들어 있으면 $\dfrac{\ln(x-1)}{x}$를 적분하는 문제가 남습니다. 이것은 처음 문제와 같은 종류입니다. $R$의 원시함수가 유리함수이면 남는 것은 유리함수의 적분뿐입니다.

$0$에서의 유수만 예외인 것은 $\dfrac{1}{z}$이 로그 자신의 미분이기 때문입니다. $\dfrac{\ln x}{x}$는 $\ln x$와 그 미분의 곱이므로 $\dfrac{(\ln x)^2}{2}$로 적분됩니다. 열쇠 하나가 자기 자물쇠만 여는 것처럼, 로그 $\ln x$는 $x = 0$의 유수만 처리합니다.

$0 < x < 1$에서 $-\dfrac{\ln(1 - x)}{x}$의 원시함수로 나타나는 함수를 다이로그(dilogarithm)라 부릅니다. (2)의 (ii)는 다이로그가 새 이름이 필요한 함수라는 뜻입니다.

## 증명

:::idea
로그를 붙인 체에서 원시함수 후보가 로그에 관한 이차 이하의 다항식임을 보이고 계수를 비교한다. 유수의 조건은 에르미트 환원으로 얻는다. 나머지는 이 판정과 앞 항목의 결과로 줄인다.
:::

:::hint
$v \in \mathbb{C}(z)[\ell]$이고 $v'$의 차수가 $1$ 이하이면 $v$의 차수는 얼마 이하입니까?
:::

:::hint
(3)에서 $\dfrac{\exp(z)}{z}$를 미분하여 $\dfrac{\exp(z)}{z^2}$을 $\dfrac{\exp(z)}{z}$로 바꾸십시오.
:::

:::proof
**1.** [[exponential-of-a-rational-function-is-transcendental|유리함수의 지수와 로그의 초월성]]의 (3)을 $u = z$로 쓰면, $\ell$은 $\mathbb{C}(z)$ 위의 로그형 원소이고 $K = \mathbb{C}(z)(\ell)$에 새 상수가 없으며, $K$는 $\mathbb{C}(z) \subseteq K \subseteq \operatorname{Elem}(G)$인 미분 부분체이다($\operatorname{Elem}(G)$는 [[elementary-function-on-a-region|영역 위의 초등함수]]의 것이다). 유리함수와 지수의 곱의 적분의 (1)에 의해 (가)는 $R\ell$이 $K$에서 초등적으로 적분된다는 것과 같다.

(가) ⇒ (나). $R\ell \in \mathbb{C}(z)[\ell]$이므로 [[logarithmic-derivatives-in-a-transcendental-extension|초월 원소를 붙인 체의 로그 미분]]의 (4)의 (i)에 의해, $d_j \in \mathbb{C}$와 $0$이 아닌 $a_j \in \mathbb{C}(z)$와 $v \in \mathbb{C}(z)[\ell]$이 있어 $R\ell = \sum_{j=1}^{s} d_j\frac{a_j'}{a_j} + v'$이다. 따라서 $v'$은 $0$이거나 $\ell$에 관한 차수가 $1$ 이하이다. $v$의 차수가 $n \ge 3$이면 [[logarithmic-and-exponential-elements|로그형 원소와 지수형 원소]]의 (1)의 (ii)에 의해 $\deg v' \ge n - 1 \ge 2$이므로 모순이다. 그러므로 $v = v_2\ell^2 + v_1\ell + v_0$인 $v_0, v_1, v_2 \in \mathbb{C}(z)$가 있다($0$이어도 된다). 같은 항목의 (1)의 (i)에 의해
$$
\begin{aligned}
v' &= v_2'\ell^2 + \Bigl(v_1' + \frac{2v_2}{z}\Bigr)\ell \\
&\quad + v_0' + \frac{v_1}{z}
\end{aligned}
$$
이다. $\ell^2$의 계수에서 $v_2' = 0$이므로 $v_2 \in \mathbb{C}$이고, $\ell$의 계수에서 $R = v_1' + \frac{2v_2}{z}$이다. $c = 2v_2$, $a = v_1$로 둔다.

(나) ⇒ (가). $\ell' = \frac{1}{z}$이므로
$$
\begin{aligned}
\Bigl(\frac{c}{2}\ell^2 + a\ell\Bigr)' &= \frac{c}{z}\ell + a'\ell + \frac{a}{z} \\
&= R\ell + \frac{a}{z}
\end{aligned}
$$
이다. 이것이 마지막 등식이다. $\frac{a}{z} \in \mathbb{C}(z)$는 [[elementary-antiderivatives-on-regions|초등적인 원시함수의 꼴]]의 (3)에 의해 $\mathbb{C}(z)$에서 초등적으로 적분되고, [[liouville-theorem-on-elementary-integrals|초등적분에 관한 리우빌 정리]]의 (1)에 의해 $K$에서도 그러하며 $R\ell$도 그렇다.

(나) ⇒ (다). $\alpha \ne 0$이면 $\frac{c}{z}$는 $\alpha$에서 극이 없으므로 유수가 $0$이고, 유리함수의 유수와 로그 미분의 합의 (1)의 (ii)에 의해 $\operatorname{res}_\alpha(a') = 0$이다. 같은 (1)의 (i)에 의해 $\operatorname{res}_\alpha(R) = 0$이다.

(다) ⇒ (나). [[hermite-reduction|에르미트 환원]]의 (1)에 의해 $R = a' + \frac{A}{D}$이고, $D$는 모닉이고 제곱 인수가 없으며 $A$와 $D$는 서로소이고 $A = 0$이거나 $\deg A < \deg D$이다([[partial-fractions-over-a-field|체 위의 부분분수 분해]]의 말이다). $A = 0$이면 $c = 0$으로 둔다. $A \ne 0$이면 $\deg D \ge 1$이고, [[algebraically-closed-field|대수적으로 닫힌 체]]의 (3)의 (i)과 (1)에 의해 유리함수의 유수와 로그 미분의 합의 (2)를 $k = E = \mathbb{C}$로 쓸 수 있다. 서로 다른 $\alpha_1, \dots, \alpha_n \in \mathbb{C}$에 대하여 $\frac{A}{D} = \sum_{i=1}^{n} \frac{\gamma_i}{z - \alpha_i}$이고 $\gamma_i = \operatorname{res}_{\alpha_i}\bigl(\frac{A}{D}\bigr) \ne 0$이다. 같은 항목의 (1)에 의해 $\operatorname{res}_{\alpha_i}(R) = \gamma_i$이므로 (다)에 의해 모든 $\alpha_i = 0$이다. $\alpha_i$는 서로 다르고 $n \ge 1$이므로 $n = 1$, $\alpha_1 = 0$이고 $R = a' + \frac{\gamma_1}{z}$이다.

**2.** (i) [[principal-logarithm|주 로그]]의 $\Omega$를 $G$로, $\operatorname{Log}$를 $\ell$로 두고 $R = \frac{1}{z - 1}$이라 하자. $x \in I$이면 주 로그의 (1)의 (i)과 (6)에 의해 $\iota(x) \in \Omega$이고 $\operatorname{Log}\iota(x) = \iota(\ln x)$이다($\iota$는 [[complex-field|복소수체]]의 단사이다). $x \ne 1$이므로 $h = R\operatorname{Log}$는 $\iota(x)$에서 정칙이고 값은 $\iota\bigl(\frac{\ln x}{x - 1}\bigr)$이다. 초등함수인 원시함수가 있으면 초등적인 원시함수의 꼴의 (4)를 $J = I$로 써서 $h$가 $\mathbb{C}(z)(\operatorname{Log})$에서 초등적으로 적분된다. (1)에 의해 $\operatorname{res}_1(R) = 0$이어야 하는데 $\operatorname{res}_1\bigl(\frac{1}{z - 1}\bigr) = 1$이므로 모순이다.

(ii) $F$가 $I$ 위의 초등함수이고 $\frac{\ln(1 - x)}{x}$로 정한 함수의 원시함수라 하자. $I_1 = \{1 - x : x \in I\}$은 열린집합인 [[interval|구간]]이고 그 원소는 모두 양수이며 $1 \notin I_1$이다. $y \in I_1$에서 $F_1(y) = F(1 - y)$로 정하면, 구간 위의 초등함수의 (2)의 (iii)에 의해 $F_1$은 $I_1$ 위의 초등함수이고 [[chain-rule|연쇄법칙]]에 의해
$$
F_1'(y) = -\frac{\ln y}{1 - y} = \frac{\ln y}{y - 1}
$$
이다. (i)에 어긋난다.

**3.** $t = \exp(z)$, $K = \mathbb{C}(z)(t)$로 두자. 유리함수의 지수와 로그의 초월성의 (2)와 유리함수와 지수의 곱의 적분의 (1)에 의해 $K$에서 초등적으로 적분되는지 보면 된다. $(z^{-1}t)' = -z^{-2}t + z^{-1}t$이므로
$$
\begin{aligned}
\frac{\lambda z + \mu}{z^2}t &= \lambda z^{-1}t + \mu z^{-2}t \\
&= (\lambda + \mu)z^{-1}t \\
&\quad - \bigl(\mu z^{-1}t\bigr)'
\end{aligned}
$$
이다. 초등적분에 관한 리우빌 정리의 (1)의 (i)에 의해, 왼쪽이 초등적으로 적분되는 것은 정확히 $(\lambda + \mu)z^{-1}t$가 그럴 때이다. $\lambda + \mu = 0$이면 이것은 $0 = 0'$이다. $\lambda + \mu \ne 0$이면 $z^{-1}t$가 그래야 하는데, [[sine-integral-is-not-elementary|사인 적분은 초등함수가 아니다]]의 (1)에 의해 그렇지 않다.

**4.** 오른쪽의 네 함수는 $1 < x$에서 $x$, $\ln x$, $\ln(x - 1)$, $\exp(x)$와 상수함수로 만든 합과 곱과 몫이고 분모가 $0$이 아니므로 $I$ 위의 초등함수이다. [[derivative-rules|미분의 계산 법칙]]과 연쇄법칙으로 차례로 미분하면 다음과 같다.

첫째는 $\ln x \cdot \frac{1}{x}$이다. 둘째는 $-\frac{\frac{1}{x} \cdot x - (\ln x + 1)}{x^2} = \frac{\ln x}{x^2}$이다. 셋째는
$$
\begin{aligned}
&\frac{1}{x - 1} \\
&\ - \frac{(\ln x + 1)(x - 1) - x\ln x}{(x - 1)^2} \\
&= \frac{(x - 1) - (x - 1) + \ln x}{(x - 1)^2} \\
&= \frac{\ln x}{(x - 1)^2}
\end{aligned}
$$
이다. 넷째는 $\frac{\exp(x)x - \exp(x)}{x^2} = \frac{(x - 1)\exp(x)}{x^2}$이다.
:::

## 예시와 반례

:::example[비슷하게 생긴 함수 나란히 보기]
원소가 모두 $1$보다 큰 열린구간에서 봅니다. 왼쪽 함수는 초등함수인 원시함수를 갖고 오른쪽 함수는 갖지 않습니다.

| 갖는 것 | 갖지 않는 것 | 오른쪽의 근거 |
|---|---|---|
| $x\exp(-x^2)$ | $\exp(-x^2)$ | [[gaussian-has-no-elementary-antiderivative\|가우스 함수]]의 (3) |
| $x\exp(x)$ | $\dfrac{\exp(x)}{x}$ | [[sine-integral-is-not-elementary\|사인 적분]]의 (2) |
| $\dfrac{1}{x\ln x}$ | $\dfrac{1}{\ln x}$ | [[logarithmic-integral-is-not-elementary\|로그 적분]]의 (3) |
| $x^x(1 + \ln x)$ | $x^x$ | [[integral-of-x-to-the-x\|x 의 x 제곱]]의 (4) |
| $\dfrac{\ln x}{(x - 1)^2}$ | $\dfrac{\ln x}{x - 1}$ | 이 항목의 (2)의 (i) |

왼쪽의 원시함수는 차례로 $-\dfrac{1}{2}\exp(-x^2)$, $(x - 1)\exp(x)$, $\ln(\ln x)$, $x^x$, $\ln(x - 1) - \dfrac{x\ln x}{x - 1}$입니다.
:::

:::example[유수로 판정하기]
$R = \dfrac{1}{z^2 - 1}$이면 $\operatorname{res}_1(R) = \dfrac{1}{2}$이므로 $\dfrac{\ln x}{x^2 - 1}$은 $1$을 원소로 갖지 않는 양수의 열린구간에서 초등함수인 원시함수를 갖지 않습니다. 증명은 (2)의 (i)에서 $R$만 바꾸면 됩니다. $R = \dfrac{z^2 + 1}{z^3} = \dfrac{1}{z} + \dfrac{1}{z^3}$이면 $c = 1$, $a = -\dfrac{1}{2z^2}$이므로 $\dfrac{(x^2 + 1)\ln x}{x^3}$는 적분되고, 원시함수는 $\dfrac{(\ln x)^2}{2} - \dfrac{\ln x}{2x^2} - \dfrac{1}{4x^2}$입니다.
:::

:::counterexample[유수가 0 이 아닌 두 함수의 차]
$\dfrac{\ln x}{x - 1}$와 $\dfrac{x\ln x}{x - 1}$는 $1 < x$에서 각각 초등함수인 원시함수를 갖지 않습니다. $\dfrac{z}{z - 1} = 1 + \dfrac{1}{z - 1}$이므로 둘 다 $1$에서의 유수가 $1$입니다. 그러나 둘의 차는 $\ln x$이고 원시함수는 $x\ln x - x$입니다. 유수가 지워졌기 때문입니다.
:::

## 확인 질문

:::check[다항식 R 에 대하여 R(x) ln x 는 언제나 초등함수인 원시함수를 갖는가?]
$0 < x$에서 그렇습니다. 다항식은 극이 없으므로 (1)의 (다)가 성립합니다. $a' = R$인 다항식 $a$를 $a(0) = 0$이 되게 잡으면 $\dfrac{a}{z}$도 다항식이고, 원시함수는 $a(x)\ln x$에서 $\dfrac{a(x)}{x}$의 원시함수인 다항식을 뺀 것입니다.
:::

:::check[(ln x)/(x² + 1) 은 초등함수인 원시함수를 갖는가?]
갖지 않습니다. $R = \dfrac{1}{z^2 + 1}$의 $i$에서의 유수는 $\dfrac{1}{2i}$로 $0$이 아닙니다. 실수에서는 분모가 $0$이 되지 않지만 판정에 쓰이는 $\alpha$는 복소수입니다. $R$ 자신의 원시함수가 유리함수가 아니라 $\arctan$라는 것이 실수에서 보이는 흔적입니다.
:::
