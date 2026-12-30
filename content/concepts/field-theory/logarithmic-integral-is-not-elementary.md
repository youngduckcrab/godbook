---
title: 로그 적분은 초등함수가 아니다
title_en: The Logarithmic Integral Is Not Elementary
aliases: [1 / log x 의 원시함수, 로그 적분의 비초등성, logarithmic integral is not elementary, integral of 1 over log x]
kind: theorem
field: field-theory
msc: ["12H05", "33B20", "11N05"]
level: undergrad
summary: 유리함수를 로그로 나눈 함수가 초등적으로 적분되는 것은 그 유리함수가 상수를 z 로 나눈 것일 때뿐이다. 따라서 1 을 로그의 거듭제곱으로 나눈 함수는 초등함수인 원시함수를 갖지 않고, 소수의 개수를 어림하는 로그 적분은 어느 열린구간에서도 초등함수가 아니다.
requires: [integrals-of-rational-function-times-exponential, exponential-of-a-rational-function-is-transcendental, logarithmic-and-exponential-elements, logarithmic-derivatives-in-a-transcendental-extension, liouville-theorem-on-elementary-integrals, elementary-antiderivatives-on-regions, order-at-an-irreducible-polynomial, field-of-meromorphic-functions, elementary-function-on-a-region, real-elementary-function, principal-logarithm, natural-logarithm, logarithmic-integral, complex-field, zero-derivative-on-a-region, interval, derivative, antiderivative-and-integral-of-power, mathematical-induction]
proof: full
sources:
  - ref: barket-england-gerhard-elementary-integrable
    loc: "2.1절 Deep Learning For Symbolic Mathematics, Definition 1 뒤의 문단, p. 4"
    checked: original
    note: "출처는 1/log x 를 초등적으로 적분되지 않는 식의 예로 들고 그 적분을 보통 li(x) 로 적는다고 한다. 증명은 하지 않는다. 이 항목은 로그를 변수로 보았을 때의 극에서 유수에 해당하는 계수를 비교해 증명한다."
  - ref: kumbhakar-srinivasan-liouville-theorem
    loc: "1절, p. 1–2"
    checked: original
    note: "출처는 초등적이지 않은 원소를 붙이는 확대의 예로 오차함수, 폴리로그 적분과 함께 로그 적분을 든다. 초등적이 아니라는 증명은 하지 않는다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산으로 미분 확인)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\operatorname{Mer}(G)$와 $\mathbb{C}(z)$는 [[field-of-meromorphic-functions|유리형 함수의 체]], 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 것이다. "$G$의 어떤 영역에서 초등적인 원시함수를 갖는다"는 [[integrals-of-rational-function-times-exponential|유리함수와 지수의 곱의 적분]]의 말이다. $\ln$은 [[natural-logarithm|자연로그]], 구간 위의 초등함수는 [[real-elementary-function|구간 위의 초등함수]], 원시함수는 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]], $\operatorname{Li} : [2, \infty) \to \mathbb{R}$는 [[logarithmic-integral|로그 적분]]의 것이다.

(1)과 (2)에서 $G$는 비어 있지 않은 영역이고 $\ell \in \operatorname{Mer}(G)$는 $\ell' = \dfrac{1}{z}$을 만족한다. 이때 $\ell \ne 0$이다. $I$는 $\mathbb{R}$의 열린집합인 구간이다. 다음이 성립한다.

1. (**판정**) $f \in \mathbb{C}(z)$라 하자. $\dfrac{f}{\ell}$가 $G$의 어떤 영역에서 초등적인 원시함수를 갖는 것은 정확히 $f = \dfrac{c}{z}$인 $c \in \mathbb{C}$가 있을 때이다.
2. ($z$의 거듭제곱) $k$가 정수이고 $m \ge 1$이 정수라 하자. $\dfrac{z^k}{\ell^m}$이 $G$의 어떤 영역에서 초등적인 원시함수를 갖는 것은 정확히 $k = -1$일 때이다.
3. (**실함수**) $I$의 원소가 모두 양수이고 $1 \notin I$라 하자. $k \ne -1$이 정수이고 $m \ge 1$이 정수이면, $\dfrac{x^k}{(\ln x)^m}$으로 정한 함수 $I \to \mathbb{R}$의 원시함수는 어느 것도 $I$ 위의 초등함수가 아니다. 특히 $\dfrac{1}{\ln x}$이 그렇다.
4. (**로그 적분**) $I$의 원소가 모두 $2$보다 크면, $\operatorname{Li}$를 $I$로 제한한 함수는 $I$ 위의 초등함수가 아니다.
:::

:::english
In (1) and (2), $G$ is a nonempty region and $\ell \in \operatorname{Mer}(G)$ satisfies $\ell' = \dfrac{1}{z}$. Then $\ell \ne 0$. Let $I$ be an interval that is an open subset of $\mathbb{R}$. The following hold.

1. (**Criterion**) Let $f \in \mathbb{C}(z)$. Then $\dfrac{f}{\ell}$ has an elementary antiderivative on some region in $G$ exactly when there is $c \in \mathbb{C}$ with $f = \dfrac{c}{z}$.
2. (Powers of $z$) Let $k$ be an integer and $m \ge 1$ an integer. Then $\dfrac{z^k}{\ell^m}$ has an elementary antiderivative on some region in $G$ exactly when $k = -1$.
3. (**Real functions**) Suppose all elements of $I$ are positive and $1 \notin I$. If $k \ne -1$ is an integer and $m \ge 1$ is an integer, then no antiderivative of the function $I \to \mathbb{R}$ given by $\dfrac{x^k}{(\ln x)^m}$ is an elementary function on $I$. In particular this holds for $\dfrac{1}{\ln x}$.
4. (**The logarithmic integral**) If all elements of $I$ are greater than $2$, then the restriction of $\operatorname{Li}$ to $I$ is not an elementary function on $I$.
:::

## 직관

$\dfrac{f}{\ell}$는 $z$의 함수이지만, 로그 $\ell$을 새 변수로 보면 $\ell = 0$에서 단순극을 갖는 유리함수입니다. 단순극은 미분으로는 만들 수 없고 로그 미분으로만 나옵니다. $\ell$의 로그 미분은 $\dfrac{1}{z\ell}$이므로, $\dfrac{f}{\ell}$는 이것의 상수배여야 합니다. 변수 $z$에 관한 유리함수의 적분에서 로그의 계수가 유수였던 것과 같은 일이 한 층 위에서 일어납니다. 다만 여기서는 유수에 해당하는 $zf$가 상수여야 한다는 새로운 조건이 붙습니다.

저울에 비유하면, $\dfrac{1}{z\ell}$이라는 추 하나로 $\dfrac{f}{\ell}$의 무게를 재는데 추를 상수 개만큼만 올릴 수 있는 셈입니다. $\dfrac{1}{\ell}$은 $z$개가 필요하므로 잴 수 없습니다.

(4)의 $\operatorname{Li}$는 소수 정리에 나오는 함수입니다. $x$ 이하인 소수의 개수와 $\operatorname{Li}(x)$의 비는 $1$로 갑니다. 그 어림 함수를 초등함수의 식으로 바꾸어 적을 수는 없습니다. $\dfrac{x}{\ln x}$는 같은 비를 갖는 초등함수이지만 $\operatorname{Li}$의 원래 값과는 다릅니다.

## 증명

:::idea
로그를 변수 $t$로 하는 유리함수의 체에서 $t = 0$의 극을 본다. 그 극에서 로그 미분의 계수는 하나로 정해지고 상수여야 한다. 거듭제곱은 미분 하나로 줄인다.
:::

:::hint
$\dfrac{f}{\ell}$에서 $\dfrac{\ell'}{\ell}$의 몇 배를 빼면 $\ell = 0$의 극이 사라집니까?
:::

:::hint
(2)에서 $m \ge 2$이면 $z^{k+1}\ell^{1-m}$을 미분하십시오.
:::

:::proof
$\ell' \ne 0$이므로 $\ell \ne 0$이다. [[exponential-of-a-rational-function-is-transcendental|유리함수의 지수와 로그의 초월성]]의 (3)을 $u = z$로 쓰면, $\ell$은 $\mathbb{C}(z)$ 위의 [[logarithmic-and-exponential-elements|로그형 원소]]이고, $K = \mathbb{C}(z)(\ell)$에 새 상수가 없으며, $K$는 $\mathbb{C}(z) \subseteq K \subseteq \operatorname{Elem}(G)$인 미분 부분체이다($\operatorname{Elem}(G)$는 [[elementary-function-on-a-region|영역 위의 초등함수]]의 것이다). 유리함수와 지수의 곱의 적분의 (1)에 의해, $K$의 원소가 $G$의 어떤 영역에서 초등적인 원시함수를 갖는 것은 $K$에서 초등적으로 적분되는 것과 같다. $K$에서 초등적으로 적분되는 원소 전체는 $K$의 원소의 미분을 모두 담는 $\mathbb{C}$-부분공간이다([[liouville-theorem-on-elementary-integrals|초등적분에 관한 리우빌 정리]]의 (1)의 (i)).

**1.** $f = \frac{c}{z}$이면 $\frac{f}{\ell} = c\frac{\ell'}{\ell}$이므로 $K$에서 초등적으로 적분된다.

거꾸로 $h = \frac{f}{\ell} = \sum_{i=1}^{r} c_i\frac{u_i'}{u_i} + v'$이고 $c_i \in \mathbb{C}$, $u_i, v \in K$라 하자. $f = 0$이면 $c = 0$으로 둔다. $f \ne 0$이라 하자. $p = \ell$은 $\mathbb{C}(z)[\ell]$의 차수가 $1$인 모닉 다항식이므로 기약이고, $p$에서의 차수([[order-at-an-irreducible-polynomial|기약 다항식에서의 차수와 로그 미분]])는 $\operatorname{ord}_p(h) = -1$이다. [[logarithmic-derivatives-in-a-transcendental-extension|초월 원소를 붙인 체의 로그 미분]]의 (1)의 (ii)에 의해, $h - e\frac{p'}{p}$이 $p$에서 극이 없는 $e \in \mathbb{C}(z)$는 하나뿐이고 $e = \sum_{i=1}^{r} \operatorname{ord}_p(u_i) \cdot c_i \in \mathbb{C}$이다. 그런데 $\frac{p'}{p} = \frac{1}{z\ell}$이므로
$$
h - (zf)\frac{p'}{p} = \frac{f}{\ell} - \frac{f}{\ell} = 0
$$
이고 $zf \in \mathbb{C}(z)$이다. $0$은 극이 없으므로 $zf = e \in \mathbb{C}$이다. $c = e$로 두면 $f = \frac{c}{z}$이다.

**2.** $k = -1$이면, $m = 1$일 때는 (1)이고 $m \ge 2$일 때는
$$
\begin{aligned}
\Bigl(\frac{-1}{(m-1)\ell^{m-1}}\Bigr)' &= \frac{\ell'}{\ell^m} \\
&= \frac{z^{-1}}{\ell^m}
\end{aligned}
$$
이므로 초등적으로 적분된다.

$k \ne -1$이라 하고 $m$에 대한 [[mathematical-induction|귀납법]]으로 $\frac{z^k}{\ell^m}$이 $K$에서 초등적으로 적분되지 않음을 보인다. $m = 1$이면 $z \cdot z^k = z^{k+1}$은 $k + 1 \ne 0$이므로 상수가 아니고, (1)에 의해 그렇다. $m \ge 2$이고 $m - 1$에서 성립한다고 하자.
$$
\begin{aligned}
\Bigl(\frac{z^{k+1}}{\ell^{m-1}}\Bigr)' &= (k + 1)\frac{z^k}{\ell^{m-1}} \\
&\quad - (m - 1)\frac{z^k}{\ell^m}
\end{aligned}
$$
이다. $\frac{z^k}{\ell^m}$이 초등적으로 적분되면, 왼쪽이 미분이고 $k + 1 \ne 0$이므로 $\frac{z^k}{\ell^{m-1}}$도 그렇다. 귀납 가정에 어긋난다.

**3.** [[principal-logarithm|주 로그]]의 영역 $\Omega$를 $G$로, $\operatorname{Log}$를 $\ell$로 둔다. 주 로그의 (2)에 의해 $\operatorname{Log}' = \frac{1}{z}$이다. $h = \frac{z^k}{\operatorname{Log}^m} \in K$라 하자. $x \in I$이면 $0 < x$이므로 주 로그의 (1)의 (i)에 의해 $\iota(x) \in \Omega$이고, (6)에 의해 $\operatorname{Log}\iota(x) = \iota(\ln x)$이다($\iota$는 [[complex-field|복소수체]]의 단사이다). $x \ne 1$이므로 자연로그의 (3)에 의해 $\ln x \ne 0$이다. 유리형 함수의 체의 (1)의 (ii)에 의해 $h$는 $\iota(x)$에서 정칙이고 그 값은 $\iota\bigl(\frac{x^k}{(\ln x)^m}\bigr)$이다. 문제의 함수가 $I$ 위의 초등함수인 원시함수를 가지면 [[elementary-antiderivatives-on-regions|초등적인 원시함수의 꼴]]의 (4)를 $J = I$로 써서 $h$가 $K$에서 초등적으로 적분된다. $k \ne -1$이므로 (2)에 어긋난다.

**4.** 로그 적분의 (1)과 [[derivative|미분계수와 도함수]]의 (2)에 의해 $\operatorname{Li}|_I$는 $\frac{1}{\ln x}$로 정한 함수 $I \to \mathbb{R}$의 원시함수이다. $I$는 양수로 된 열린집합인 [[interval|구간]]이고 $1 \notin I$이므로 $k = 0$, $m = 1$인 (3)에 의해 $I$ 위의 초등함수가 아니다.
:::

## 예시와 반례

:::example[분모에 x 를 곱하면 적분된다]
$1 < x$에서 $\dfrac{1}{x\ln x}$의 원시함수는 $\ln(\ln x)$입니다. $f = \dfrac{1}{z}$이므로 (1)의 $c = 1$인 경우입니다. $\dfrac{1}{x(\ln x)^2}$의 원시함수는 $-\dfrac{1}{\ln x}$입니다.
:::

:::example[두 함수를 빼면 적분되는 경우]
$1 < x$에서 $\dfrac{1}{\ln x}$과 $\dfrac{1}{(\ln x)^2}$은 (3)에 의해 각각 초등함수인 원시함수를 갖지 않습니다. 그러나 둘의 차 $\dfrac{1}{\ln x} - \dfrac{1}{(\ln x)^2}$의 원시함수는 $\dfrac{x}{\ln x}$입니다. $2 < x$에서 $\operatorname{Li}(x) - \dfrac{x}{\ln x}$가 $\dfrac{1}{(\ln x)^2}$의 원시함수라는 것도 이 등식입니다.
:::

:::counterexample[로그로 나누지 않고 곱할 때]
$0 < x$에서 $\ln x$의 원시함수는 $x\ln x - x$이고, $x^k\ln x$($k \ne -1$인 정수)의 원시함수는 $\dfrac{x^{k+1}\ln x}{k + 1} - \dfrac{x^{k+1}}{(k + 1)^2}$입니다. (3)은 로그가 분모에 있을 때의 것입니다.
:::

## 확인 질문

:::check[ℓ 에 상수를 더해 1/(log z + 5) 로 바꾸면 결론이 달라지는가?]
달라지지 않습니다. $\ell_1 = \ell + 5$도 $\ell_1' = \dfrac{1}{z}$을 만족하므로 (1)과 (2)를 그대로 쓸 수 있습니다. 가정은 $\ell$의 값이 아니라 미분에 대한 것입니다.
:::

:::check[1/ln x 의 적분에 x = exp(y) 를 넣으면 어떤 적분이 되는가?]
$\exp(y) \cdot \dfrac{1}{y}$의 적분이 됩니다. $F$가 $1 < x$인 어떤 열린구간에서 $\dfrac{1}{\ln x}$의 초등함수인 원시함수이면 $F(\exp(y))$는 $0 < y$인 어떤 열린구간에서 $\dfrac{\exp(y)}{y}$의 초등함수인 원시함수입니다. 그래서 (3)의 $\dfrac{1}{\ln x}$에 대한 결론은 $\dfrac{\exp(y)}{y}$에 대한 결론에서도 나옵니다.
:::
