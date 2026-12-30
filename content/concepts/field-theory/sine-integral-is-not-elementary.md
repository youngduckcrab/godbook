---
title: 사인 적분은 초등함수가 아니다
title_en: The Sine Integral Is Not Elementary
aliases: [사인 적분, sin x / x 의 원시함수, exp x / x 의 원시함수, 지수 적분은 초등함수가 아니다, sine integral, exponential integral is not elementary]
kind: theorem
field: field-theory
msc: ["12H05", "33B20", "26A09"]
level: undergrad
summary: 지수함수나 코사인이나 사인을 x 의 자연수 거듭제곱으로 나눈 함수는 0 을 피하는 어느 열린구간에서도 초등함수인 원시함수를 갖지 않는다. sin x / x 를 0 에서 이어 적분한 사인 적분은 0 을 담는 구간에서도 초등함수가 아니다.
requires: [integrals-of-rational-function-times-exponential, sums-of-exponentials-with-elementary-integrals, exponential-of-a-rational-function-is-transcendental, liouville-theorem-on-elementary-integrals, order-at-an-irreducible-polynomial, algebraically-closed-field, field-of-meromorphic-functions, elementary-function-on-a-region, real-elementary-function, complex-exponential-function, exponential-function, cosine-and-sine, derivatives-of-cosine-and-sine, continuous-function, continuity-of-sum-and-product, derivative, fundamental-theorem-of-calculus-second-form, oriented-integral, antiderivative-and-integral-of-power, zero-derivative-on-a-region, interval, mathematical-induction, complex-field]
proof: full
sources:
  - ref: barket-england-gerhard-elementary-integrable
    loc: "3.2절 The Polynomial Part, Exponential extension, 식 (2), p. 10"
    checked: original
    note: "출처의 계수 비교를 지수의 일차항과 음의 일차항에 쓴다. 그렇게 얻은 방정식에 유리함수인 해가 없다는 것은 극의 위수로 여기서 증명한다."
  - ref: barket-england-gerhard-elementary-integrable
    loc: "1절, Fig. 1, p. 3"
    checked: original
    note: "출처는 x sin(x) 의 적분을 컴퓨터 대수 프로그램의 출력을 견주는 예로 쓴다. 반례 'x 로 나누지 않고 곱할 때'의 첫째 함수와 같다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산으로 미분 확인)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]], $\exp$는 [[complex-exponential-function|복소 지수함수]]와 [[exponential-function|실수의 지수함수]], 유리함수의 체 $\mathbb{C}(z) \subseteq \operatorname{Mer}(G)$는 [[field-of-meromorphic-functions|유리형 함수의 체]], $\cos$과 $\sin$은 [[cosine-and-sine|코사인과 사인]]의 것이다. "$G$의 어느 영역에서도 초등적인 원시함수를 갖지 않는다"는 [[integrals-of-rational-function-times-exponential|유리함수와 지수의 곱의 적분]]의 말이다. 구간 위의 초등함수는 [[real-elementary-function|구간 위의 초등함수]], 원시함수는 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]], 적분은 [[oriented-integral|방향 있는 적분]]의 것이다.

$m \ge 1$은 정수이고 $I$는 $\mathbb{R}$의 열린집합인 구간이다. 다음이 성립한다.

1. (**복소함수**) $c \in \mathbb{C}$, $c \ne 0$이고 $G$가 비어 있지 않은 영역이면, $\operatorname{Mer}(G)$의 원소 $\dfrac{\exp(cz)}{z^m}$은 $G$의 어느 영역에서도 초등적인 원시함수를 갖지 않는다.
2. (**실함수**) $c$가 $0$이 아닌 실수이고 $0 \notin I$라 하자. 다음 세 함수 $I \to \mathbb{R}$의 원시함수는 어느 것도 $I$ 위의 초등함수가 아니다.
   $$
   \frac{\exp(cx)}{x^m}, \quad \frac{\cos(cx)}{x^m}, \quad \frac{\sin(cx)}{x^m}
   $$
3. (**사인 적분**) $x \ne 0$이면 $s(x) = \dfrac{\sin x}{x}$, $s(0) = 1$로 정한 $s : \mathbb{R} \to \mathbb{R}$는 연속함수이다. 실수 $x$에서
   $$
   \operatorname{Si}(x) = \int_0^x s(t)\,dt
   $$
   로 정한 $\operatorname{Si} : \mathbb{R} \to \mathbb{R}$를 **사인 적분**(sine integral)이라 한다. $\operatorname{Si}$는 $s$의 원시함수이고, $\operatorname{Si}$를 $I$로 제한한 함수는 $I$ 위의 초등함수가 아니다. 여기서는 $0 \in I$여도 된다.
:::

:::english
Let $m \ge 1$ be an integer and $I$ an interval that is an open subset of $\mathbb{R}$. The following hold.

1. (**Complex functions**) Let $c \in \mathbb{C}$, $c \ne 0$, and let $G$ be a nonempty region. The element $\dfrac{\exp(cz)}{z^m}$ of $\operatorname{Mer}(G)$ has no elementary antiderivative on any region in $G$.
2. (**Real functions**) Let $c$ be a nonzero real number and suppose $0 \notin I$. No antiderivative of any of the following three functions $I \to \mathbb{R}$ is an elementary function on $I$.
   $$
   \frac{\exp(cx)}{x^m}, \quad \frac{\cos(cx)}{x^m}, \quad \frac{\sin(cx)}{x^m}
   $$
3. (**The sine integral**) The function $s : \mathbb{R} \to \mathbb{R}$ defined by $s(x) = \dfrac{\sin x}{x}$ for $x \ne 0$ and $s(0) = 1$ is continuous. The function $\operatorname{Si} : \mathbb{R} \to \mathbb{R}$ defined for real $x$ by
   $$
   \operatorname{Si}(x) = \int_0^x s(t)\,dt
   $$
   is called the **sine integral**. $\operatorname{Si}$ is an antiderivative of $s$, and the restriction of $\operatorname{Si}$ to $I$ is not an elementary function on $I$. Here $0 \in I$ is allowed.
:::

## 직관

$\dfrac{\exp(z)}{z}$의 원시함수가 초등적이라면 $\dfrac{1}{z} = a' + a$인 유리함수 $a$가 있어야 합니다. $a$에 극이 있으면 $a'$의 극은 그보다 한 단계 깊어서 위수가 $2$ 이상이고, $a$가 그것을 지울 수 없습니다. $a$에 극이 없으면 오른쪽에도 극이 없습니다. 어느 쪽이든 위수가 정확히 $1$인 극 $\dfrac{1}{z}$은 나오지 않습니다. 계단의 높이가 $2$ 이상이거나 아예 없는데 높이 $1$인 자리에 서려는 것과 같습니다.

$m$이 크면 부분적분으로 분모의 차수를 하나씩 낮출 수 있지만 $m = 1$에서 막힙니다. 코사인과 사인은 두 지수의 합이고, 앞 항목에 의해 지수 하나만 보아도 됩니다.

(3)의 $s$는 $0$에서도 값이 자연스럽게 이어지는 함수이지만 그것이 적분을 쉽게 하지는 않습니다. $0$을 담는 구간에서 $\operatorname{Si}$가 초등함수라면 $0$을 피하는 더 작은 구간에서도 그래야 하기 때문입니다.

## 증명

:::idea
$m = 1$에서는 판정식의 해가 될 유리함수의 극의 위수를 세어 모순을 얻는다. 큰 $m$은 미분 하나로 $m - 1$로 줄인다. 실함수는 앞의 두 항목으로 옮긴다.
:::

:::hint
$\dfrac{1}{z} = a' + ca$에서 $a$가 $0$이 아닌 점에 극을 가질 수 있습니까? $0$에서는 어떻습니까?
:::

:::hint
$z^{-(m-1)}\exp(cz)$를 미분해 보십시오.
:::

:::proof
"판정 (n)"은 유리함수와 지수의 곱의 적분의 번호이다.

**1.** $t = \exp(cz) \in \operatorname{Mer}(G)$, $K = \mathbb{C}(z)(t)$로 두자. [[exponential-of-a-rational-function-is-transcendental|유리함수의 지수와 로그의 초월성]]의 (2)에 의해 $t' = ct$이고 $K$는 $\mathbb{C}(z) \subseteq K \subseteq \operatorname{Elem}(G)$인 미분 부분체이다($\operatorname{Elem}(G)$는 [[elementary-function-on-a-region|영역 위의 초등함수]]의 것이다). $m$에 대한 [[mathematical-induction|귀납법]]으로 보인다.

$m = 1$이라 하고 초등적인 원시함수를 갖는 영역이 있다고 하자. 판정 (2)에 의해 $\frac{1}{z} = a' + ca$인 $a \in \mathbb{C}(z)$가 있다. $a$가 $\alpha \in \mathbb{C}$에서 극이 있으면 판정 (4)의 (i)에 의해 $\operatorname{ord}_\alpha\bigl(\frac{1}{z}\bigr) \le -2$이다. 그런데 $\operatorname{ord}_0\bigl(\frac{1}{z}\bigr) = -1$이고 $\alpha \ne 0$이면 $\operatorname{ord}_\alpha\bigl(\frac{1}{z}\bigr) = 0$이므로 모순이다. 따라서 $a$는 모든 $\alpha$에서 극이 없다. [[algebraically-closed-field|대수적으로 닫힌 체]]의 (3)의 (i)과 (1)에 의해 $\mathbb{C}[z]$의 모닉 기약인 원소는 $z - \alpha$ 꼴뿐이므로 [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수와 로그 미분]]의 (2)의 (i)에 의해 $a \in \mathbb{C}[z]$이다. 그러면 $\frac{1}{z} = a' + ca \in \mathbb{C}[z]$가 되어 모순이다.

$m \ge 2$이고 $m - 1$에서 성립한다고 하자.
$$
\begin{aligned}
(z^{-(m-1)}t)' &= -(m - 1)z^{-m}t \\
&\quad + cz^{-(m-1)}t
\end{aligned}
$$
이다. $K$에서 초등적으로 적분되는 원소 전체는 $K$의 원소의 미분을 모두 담는 $\mathbb{C}$-부분공간이다([[liouville-theorem-on-elementary-integrals|초등적분에 관한 리우빌 정리]]의 (1)의 (i)). $m - 1 \ne 0$이고 $c \ne 0$이므로, $z^{-m}t$가 $K$에서 초등적으로 적분되면 $z^{-(m-1)}t$도 그렇다. 판정 (1)에 의해 이것은 귀납 가정에 어긋난다.

**2.** $p = z^{-m} \in \mathbb{C}(z) \subseteq \operatorname{Mer}(\mathbb{C})$은 $0$이 아닌 모든 점에서 정칙이고 $x \in I$에서 $p(\iota(x)) = \iota(x^{-m})$이다($\iota$는 [[complex-field|복소수체]]의 단사이다).

$\frac{\exp(cx)}{x^m}$이 $I$ 위의 초등함수인 원시함수를 가지면 판정 (6)에 의해 $p = a' + ca$인 $a \in \mathbb{C}(z)$가 있고, 판정 (2)에 의해 $\frac{\exp(cz)}{z^m}$은 $\mathbb{C}$의 어떤 영역에서 초등적인 원시함수를 갖는다. (1)에 어긋난다.

$\frac{\cos(cx)}{x^m}$이나 $\frac{\sin(cx)}{x^m}$이 그런 원시함수를 가지면 [[sums-of-exponentials-with-elementary-integrals|지수의 합의 초등적분]]의 (3)을 $p$와 $q = cz$에 써서 $p = a' + ica$인 $a \in \mathbb{C}(z)$를 얻는다. 판정 (2)에 의해 $\frac{\exp(icz)}{z^m}$은 $\mathbb{C}$의 어떤 영역에서 초등적인 원시함수를 갖는다. $ic \ne 0$이므로 (1)에 어긋난다.

**3.** [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $\sin$은 미분가능하고 $\sin'(0) = \cos 0 = 1$이다. $\sin 0 = 0$이므로 $x \ne 0$에서 $s(x)$는 $\sin$의 $0$에서의 [[derivative|차분몫]]이고, 따라서 $s$는 $0$에서 $1 = s(0)$으로 수렴한다. [[continuous-function|연속함수]]의 (3)에 의해 $s$는 $0$에서 연속이다. $c \ne 0$이면 $|x - c| < |c|$인 $x$에서 $s(x) = \frac{\sin x}{x}$이므로 [[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (2)와 연속함수의 (6)에 의해 $s$는 $c$에서 연속이다.

[[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $\operatorname{Si}$는 미분가능하고 $\operatorname{Si}' = s$이다. $\operatorname{Si}|_I$가 초등함수라 하자. $I$는 열린집합인 [[interval|구간]]이므로 $0 \notin I_1$인 열린구간 $I_1 \subseteq I$가 있다. 구간 위의 초등함수의 (2)의 (ii)에 의해 $\operatorname{Si}|_{I_1}$은 $I_1$ 위의 초등함수이고, 미분계수와 도함수의 (2)에 의해 $\frac{\sin x}{x}$로 정한 함수 $I_1 \to \mathbb{R}$의 원시함수이다. (2)에 어긋난다.
:::

## 예시와 반례

:::example[두 함수를 더하면 적분되는 경우]
$0 < x$에서 $\dfrac{\cos x}{x}$와 $\dfrac{\sin x}{x^2}$은 (2)에 의해 각각 초등함수인 원시함수를 갖지 않습니다. 그러나 둘의 차 $\dfrac{\cos x}{x} - \dfrac{\sin x}{x^2}$의 원시함수는 $\dfrac{\sin x}{x}$입니다.
:::

:::example[분모의 차수를 낮추기]
$\operatorname{Si}$를 쓰면 $0 < x$에서 $\dfrac{\cos x}{x^2}$의 원시함수를 $-\dfrac{\cos x}{x} - \operatorname{Si}(x)$로 적을 수 있습니다. 미분하면 $\dfrac{\sin x}{x} + \dfrac{\cos x}{x^2} - \dfrac{\sin x}{x}$이기 때문입니다. 초등함수가 아닌 함수 하나에 이름을 붙이면 적을 수 있는 적분이 늘어납니다.
:::

:::counterexample[x 로 나누지 않고 곱할 때]
$x\sin x$의 원시함수는 $\sin x - x\cos x$이고 $x\exp(x)$의 원시함수는 $(x - 1)\exp(x)$입니다. $z^m$을 곱한 경우에는 방정식 $z^m = a' + ca$에 차수가 $m$인 다항식 해가 있습니다. (1)에서 분모에 $z$가 있다는 것이 필요합니다.
:::

## 확인 질문

:::check[exp(exp(x)) 의 원시함수는 초등함수인가?]
어느 열린집합인 구간 $I$에서도 아닙니다. 초등함수 $F : I \to \mathbb{R}$가 $F'(x) = \exp(\exp(x))$라 하고, $y = \exp(x)$의 값 전체인 구간 $J$에서 $F(\ln y)$를 봅시다. 합성이므로 $J$ 위의 초등함수이고, 도함수는 $\exp(y) \cdot \dfrac{1}{y}$입니다. $J$는 양수로 된 열린집합인 구간이므로 (2)에 어긋납니다.
:::

:::check[c = 0 이면 (1)은 성립하는가?]
성립하지 않습니다. $\dfrac{1}{z^m}$은 유리함수이므로 초등적으로 적분됩니다. $m = 1$이면 로그가, $m \ge 2$이면 유리함수가 원시함수입니다. 증명에서는 $c \ne 0$이 $\exp(cz)$가 초월적이라는 것과 $m$을 줄이는 단계에서 쓰입니다.
:::
