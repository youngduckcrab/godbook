---
title: 초등함수의 예
title_en: Examples of Elementary Functions
aliases: [절댓값 함수의 확장, 아크탄젠트의 복소 꼴, 제곱근의 정의역, 밑과 지수가 변수인 함수, examples of elementary functions, complex arctangent]
kind: proposition
field: field-theory
msc: ["12H05", "30B40", "26A09"]
level: undergrad
summary: 절댓값 함수는 초등함수이지만 0 가까이에서 정칙함수로 이어지지 않고, 아크탄젠트는 로그로 적히며, 제곱근은 0 을 뺀 평면 전체에서는 없고 자른 평면에서는 초등함수이다. 밑과 지수가 모두 변수인 거듭제곱도 초등함수이다.
requires: [integrals-of-real-rational-functions, elementary-function-on-a-region, real-elementary-function, field-of-meromorphic-functions, meromorphic-function, principal-logarithm, holomorphic-logarithm-and-roots, complex-derivative, complex-derivative-rules, complex-exponential-function, addition-law-of-complex-exponential, cosine-and-sine, identity-theorem, star-shaped-open-set, union-of-connected-sets, zero-derivative-on-a-region, complex-field, complex-plane-as-metric-space, natural-logarithm, exponential-function, real-power]
proof: full
sources:
  - ref: jaoui-kirby-integration-in-finite-terms
    loc: "5.1절 The problem of integration in finite terms, p.36"
    checked: original
    note: "출처는 로그의 가지를 어떻게 고르는지에 따라 답이 달라지는 적분을 하나 든다. 이 항목은 가지의 문제를 제곱근, 로그, 절댓값에서 정의역을 정해 다룬다."
  - ref: khovanskii-comments-on-ritt
    loc: "2.2.5절 Generalized elementary functions, Lemma 2.3, p.7"
    checked: original
    note: "출처는 역삼각함수와 거듭제곱을 포함한 기본 초등함수를 지수와 로그로 적을 수 있다는 것을 진술하고 증명을 다른 문헌에 맡긴다. (2)와 (3)은 아크탄젠트와 거듭제곱근에서 그 식과 식이 성립하는 영역을 함께 적는다."
  - ref: lebl-guide-complex-analysis
    loc: "2.2절 Exercise 2.2.20, p.37"
    checked: original
    note: "(3)에서 n = 2 인 경우의 겹침이다. 출처의 연습문제는 0 을 원소로 갖지 않는 원판에 정칙인 제곱근이 있고 0 을 뺀 평면에는 연속인 제곱근이 없음을 보이라고 한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 계산과 인용 번호를 다시 대조하고, 앞 단원에 있는 아크탄젠트의 정의가 겹치지 않게 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
구간 위의 초등함수는 [[real-elementary-function|구간 위의 초등함수]], $\arctan$는 [[integrals-of-real-rational-functions|아크탄젠트와 실계수 유리함수의 원시함수]], 영역 위의 초등함수와 $\operatorname{Elem}(G)$는 [[elementary-function-on-a-region|영역 위의 초등함수]]의 것이다. $\operatorname{Mer}(G)$와 좌표함수 $z$는 [[field-of-meromorphic-functions|유리형 함수의 체]], $\iota : \mathbb{R} \to \mathbb{C}$는 [[complex-field|복소수체]]의 것이다. $\operatorname{Log}$와 그 정의역 $\Omega = \mathbb{C} - \{\iota(t) : t \le 0\}$은 [[principal-logarithm|주 로그]]의 것이고, $\Omega$는 영역이다.

1. (**절댓값**) $x$에서의 값이 $|x|$인 함수는 $\mathbb{R}$ 위의 초등함수이다. $r > 0$이면, $B(0, r)$에서 정칙이고 모든 $x \in (-r, r)$에서 $h(\iota(x)) = \iota(|x|)$인 $h$는 없다. $c \ne 0$이고 $0 < r \le |c|$이면 $B(\iota(c), r)$에서 그런 정칙함수는, $c > 0$일 때 $z$, $c < 0$일 때 $-z$이다.
2. (**아크탄젠트**) $S = \{z \in \mathbb{C} : |\operatorname{Im} z| < 1\}$은 영역이다. $z \in S$이면 $\dfrac{1 + iz}{1 - iz} \in \Omega$이고, $z$에서의 값이
   $$
   A(z) = \frac{1}{2i}\operatorname{Log}\frac{1 + iz}{1 - iz}
   $$
   인 함수 $A : S \to \mathbb{C}$는 정칙이며 $S$ 위의 초등함수이다. $A' = \dfrac{1}{1 + z^2}$이고, 모든 실수 $x$에서 $A(\iota(x)) = \iota(\arctan x)$이다.
3. (**제곱근**) $\mathbb{C} - \{0\}$은 영역이다. $n \ge 2$인 정수 $n$에 대하여, $f^n = z$인 $f \in \operatorname{Mer}(\mathbb{C} - \{0\})$은 없다. $\Omega$에서는 $z$에서의 값이 $\exp\bigl(\tfrac{1}{n}\operatorname{Log} z\bigr)$인 함수가 $f^n = z$를 만족하는 $\Omega$ 위의 초등함수이다.
4. (**밑과 지수가 모두 변수인 거듭제곱**) $x$에서의 값이 $x^x = \exp(x\ln x)$인 함수는 $\{x \in \mathbb{R} : 0 < x\}$ 위의 초등함수이다. $z$에서의 값이 $E(z) = \exp(z\operatorname{Log} z)$인 함수는 $\Omega$ 위의 초등함수이고, $0 < x$이면 $E(\iota(x)) = \iota(x^x)$이며
   $$
   E' = (1 + \operatorname{Log})\,E
   $$
   이다. $\mathbb{C}(z)(\operatorname{Log}, E)$는 $\mathbb{C}(z)$의 초등 확대인 $\operatorname{Mer}(\Omega)$의 미분 부분체이다.
:::

:::english
Elementary functions on an interval are those of the item on elementary functions on an interval, $\arctan$ is that of the item on the arctangent and antiderivatives of real rational functions, and elementary functions on a region and $\operatorname{Elem}(G)$ are those of the item on elementary functions on a region. $\operatorname{Mer}(G)$ and the coordinate function $z$ are those of the field of meromorphic functions, and $\iota : \mathbb{R} \to \mathbb{C}$ sends a real number to the corresponding complex number. $\operatorname{Log}$ and its domain $\Omega = \mathbb{C} - \{\iota(t) : t \le 0\}$ are those of the principal logarithm, and $\Omega$ is a region.

1. (**The absolute value**) The function whose value at $x$ is $|x|$ is an elementary function on $\mathbb{R}$. If $r > 0$, there is no $h$ holomorphic on $B(0, r)$ with $h(\iota(x)) = \iota(|x|)$ for every $x \in (-r, r)$. If $c \ne 0$ and $0 < r \le |c|$, then the holomorphic function with this property on $B(\iota(c), r)$ is $z$ when $c > 0$ and $-z$ when $c < 0$.
2. (**The arctangent**) $S = \{z \in \mathbb{C} : |\operatorname{Im} z| < 1\}$ is a region. If $z \in S$ then $\dfrac{1 + iz}{1 - iz} \in \Omega$, and the function $A : S \to \mathbb{C}$ whose value at $z$ is
   $$
   A(z) = \frac{1}{2i}\operatorname{Log}\frac{1 + iz}{1 - iz}
   $$
   is holomorphic and is an elementary function on $S$. We have $A' = \dfrac{1}{1 + z^2}$, and $A(\iota(x)) = \iota(\arctan x)$ for every real number $x$.
3. (**Roots**) $\mathbb{C} - \{0\}$ is a region. For an integer $n \ge 2$ there is no $f \in \operatorname{Mer}(\mathbb{C} - \{0\})$ with $f^n = z$. On $\Omega$, the function whose value at $z$ is $\exp\bigl(\tfrac{1}{n}\operatorname{Log} z\bigr)$ is an elementary function on $\Omega$ satisfying $f^n = z$.
4. (**Powers whose base and exponent both vary**) The function whose value at $x$ is $x^x = \exp(x\ln x)$ is an elementary function on $\{x \in \mathbb{R} : 0 < x\}$. The function whose value at $z$ is $E(z) = \exp(z\operatorname{Log} z)$ is an elementary function on $\Omega$, $E(\iota(x)) = \iota(x^x)$ for $0 < x$, and
   $$
   E' = (1 + \operatorname{Log})\,E.
   $$
   $\mathbb{C}(z)(\operatorname{Log}, E)$ is a differential subfield of $\operatorname{Mer}(\Omega)$ which is an elementary extension of $\mathbb{C}(z)$.
:::

## 직관

네 예는 모두 정의역이 하는 일을 보여 줍니다. $|x|$는 한 식 $\sqrt{x^2}$으로 적히지만 $0$의 왼쪽과 오른쪽에서 서로 다른 정칙함수 $-z$와 $z$의 값입니다. 실수만 볼 때는 두 조각을 이어 붙여도 연속함수가 되지만, 정칙함수는 조금만 알아도 전체가 정해지므로 두 조각을 한 정칙함수로 이을 수 없습니다.

아크탄젠트는 로그와 멀어 보이지만 복소수로 보면 로그입니다. $1 + ix$의 편각이 $\arctan x$이고, $1 - ix$의 편각은 그 부호를 바꾼 것입니다. 둘을 나누면 편각이 $2\arctan x$이고 절댓값이 $1$인 수가 되므로, 로그를 취하면 $2i\arctan x$만 남습니다. $1/(1 + x^2)$을 적분하면 로그가 아니라 아크탄젠트가 나온다는 것은 실수만 볼 때의 구별입니다.

제곱근은 $0$을 한 바퀴 돌면 부호가 바뀝니다. 그래서 $0$을 도는 길이 있는 영역에서는 한 값으로 정할 수 없습니다. $\Omega$에서는 음의 실수를 잘라 냈으므로 한 바퀴를 돌 수 없습니다.

## 증명

"초등 (n)"은 [[elementary-function-on-a-region|영역 위의 초등함수]]의 번호이고 "주 로그 (n)"은 [[principal-logarithm|주 로그]]의 번호이다.

:::idea
초등함수라는 것은 지수와 로그의 정의역만 확인하면 나온다. 정칙함수로 이어지지 않는다는 것은 일치 정리로, 아크탄젠트의 값은 주 로그를 정하는 조건 $-\pi < \operatorname{Im} w < \pi$로 확인한다.
:::

:::hint
(2)에서 $z = x + iy$라 하고 $\dfrac{1 + iz}{1 - iz}$에 양수 $|1 - iz|^2$을 곱하면 실수부가 $1 - |z|^2$, 허수부가 $2x$입니다.
:::

:::hint
(3)에서 $f$가 극을 가지면 $f^n$은 어떻게 됩니까?
:::

:::proof
**1의 증명.** 실수 $x$에서 $|x| = \sqrt{x \cdot x}$이므로 $x$, $x \cdot x$, $\sqrt[2]{x \cdot x}$가 구성열이다. $B(0, r)$에서 정칙인 $h$가 있다고 하자. $0 < x < r$에서 $h(\iota(x)) = \iota(x)$이고 $0$은 이런 $\iota(x)$ 전체의 집합의 집적점이므로, [[identity-theorem|일치 정리]]의 (2)에 의해 $B(0, r)$의 모든 $z$에서 $h(z) = z$이다. $h(\iota(-r/2)) = \iota(-r/2)$인데 이것은 $\iota(|-r/2|) = \iota(r/2)$와 다르므로 모순이다.

$c > 0$이고 $r \le c$이면 $(c - r, c + r)$의 원소는 모두 양수이므로 $z$가 조건을 만족하고, 일치 정리의 (2)에 의해 그런 정칙함수는 하나뿐이다. $c < 0$이면 $(c - r, c + r)$의 원소가 모두 음수이므로 $-z$가 그렇다.

**2의 증명.** $S$의 점 $z$와 $0$을 잇는 선분의 점은 $\tau z$($0 \le \tau \le 1$)이고 $|\operatorname{Im}(\tau z)| \le |\operatorname{Im} z| < 1$이다. 또 $z \in S$이면 $B(z, 1 - |\operatorname{Im} z|) \subseteq S$이다. 따라서 $S$는 $0$에 대해 별 모양인 열린집합이고 [[star-shaped-open-set|별 모양 열린집합]]의 (2)에 의해 영역이다.

$z = x + iy \in S$라 하자. $1 - iz = (1 + y) - ix$의 실수부는 양수이므로 $1 - iz \ne 0$이다. $1 - iz$의 켤레는 $(1 + y) + ix$이고 $1 + iz = (1 - y) + ix$이므로
$$
\begin{aligned}
&|1 - iz|^2 \cdot \frac{1 + iz}{1 - iz} \\
&\quad = \bigl((1 - y) + ix\bigr)\bigl((1 + y) + ix\bigr) \\
&\quad = (1 - x^2 - y^2) + 2xi
\end{aligned}
$$
이다. $x \ne 0$이면 허수부가 $0$이 아니고, $x = 0$이면 실수부가 $1 - y^2 > 0$이다. 양수로 나누어도 이 성질은 그대로이므로 주 로그 (1)의 (i)에 의해 $q(z) = \dfrac{1 + iz}{1 - iz} \in \Omega$이다. $q$는 $S$에서 정칙인 유리함수이고 값 $0$을 갖지 않는다. $\operatorname{Log} \circ q$는 $q$의 정칙 로그이므로 초등 (2)의 (ii)에 의해 $S$ 위의 초등함수이고, 상수배 $A$도 그렇다. 로그 미분을 계산하면
$$
\begin{aligned}
A' &= \frac{1}{2i} \cdot \frac{q'}{q} \\
&= \frac{1}{2i}\Bigl(\frac{i}{1 + iz} + \frac{i}{1 - iz}\Bigr) \\
&= \frac{1}{1 + z^2}
\end{aligned}
$$
이다.

$x$가 실수이고 $\theta = \arctan x$라 하자. 아크탄젠트의 정의에 의해 $-\pi/2 < \theta < \pi/2$이고 $\cos\theta > 0$이며 $\sin\theta = x\cos\theta$이다. [[cosine-and-sine|코사인과 사인]]의 (1)과 (3)에 의해
$$
\begin{aligned}
\exp(2i\theta) &= \frac{\exp(i\theta)}{\exp(-i\theta)} \\
&= \frac{\cos\theta + i\sin\theta}{\cos\theta - i\sin\theta} \\
&= \frac{1 + ix}{1 - ix}
\end{aligned}
$$
이고 $-\pi < 2\theta < \pi$이다. 주 로그 (4)에 의해 $\operatorname{Log} q(\iota(x)) = 2i\theta$이고 $A(\iota(x)) = \iota(\theta)$이다. 실수에서 $\arctan'(x) = \dfrac{1}{1 + x^2}$인 것과 $A' = \dfrac{1}{1 + z^2}$은 이렇게 맞는다.

**3의 증명.** $\Omega$와 $-\Omega = \{-z : z \in \Omega\}$는 각각 $1$과 $-1$에 대해 별 모양인 열린집합이므로(주 로그 (1)의 (iii)) 영역이다. $i$는 둘 모두의 원소이고 합집합은 $\mathbb{C} - \{0\}$이므로, [[union-of-connected-sets|연결집합의 합집합과 폐포]]의 (2)에 의해 $\mathbb{C} - \{0\}$은 영역이다.

$f \in \operatorname{Mer}(\mathbb{C} - \{0\})$이 $f^n = z$를 만족한다고 하자. $a$가 $f$의 극이면 $a$는 $1/f$의 영점이다([[meromorphic-function|유리형 함수]]의 (5)의 (ii)). 그러면 $1/f^n = (1/f)^n$의 $a$에서의 값은 $0$인데, 이 함수는 $1/z$이고 $a$에서의 값이 $1/a \ne 0$이므로 모순이다. 따라서 $f$는 $\mathbb{C} - \{0\}$에서 정칙이고 연속이며 모든 점에서 $f(z)^n = z$이다. [[holomorphic-logarithm-and-roots|정칙 로그와 정칙 거듭제곱근]]의 (7)의 (ii)에 의해 그런 함수는 없다.

$\operatorname{Log}$는 $\Omega$ 위의 좌표함수의 정칙 로그이므로 초등 (2)의 (ii)에 의해 $\Omega$ 위의 초등함수이다. $\tfrac{1}{n}\operatorname{Log}$도 그렇고, 초등 (2)의 (i)에 의해 $f = \exp \circ \bigl(\tfrac{1}{n}\operatorname{Log}\bigr)$도 그렇다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (3)과 주 로그 (3)에 의해 $f(z)^n = \exp(\operatorname{Log} z) = z$이다.

**4의 증명.** $x$, $\ln x$, $x\ln x$, $\exp(x\ln x)$가 $\{x \in \mathbb{R} : 0 < x\}$ 위의 구성열이고, [[real-power|양수의 실수 거듭제곱]]의 정의에 의해 마지막 값은 $x^x$이다. $z\operatorname{Log}$는 $\Omega$에서 정칙인 초등함수이므로 초등 (2)의 (i)에 의해 $E$는 초등함수이다. $0 < x$이면 주 로그 (6)과 [[complex-exponential-function|복소 지수함수]]의 (2)에 의해 $E(\iota(x)) = \exp(\iota(x\ln x)) = \iota(x^x)$이다. $(z\operatorname{Log})' = \operatorname{Log} + z \cdot \dfrac{1}{z} = 1 + \operatorname{Log}$이므로 연쇄법칙에 의해 $E' = (1 + \operatorname{Log})E$이다.

$t_1 = \operatorname{Log}$은 $t_1' = \dfrac{z'}{z}$을 만족하고, $E$는 값 $0$을 갖지 않으며 $u = z\operatorname{Log} \in \mathbb{C}(z)(t_1)$로 $\dfrac{E'}{E} = u'$을 만족한다. 따라서 $\mathbb{C}(z) \subseteq \mathbb{C}(z)(\operatorname{Log}) \subseteq \mathbb{C}(z)(\operatorname{Log}, E)$는 초등 확대의 탑이고, 초등 (5)의 (i)에 의해 마지막 체는 $\operatorname{Mer}(\Omega)$의 미분 부분체이다.
:::

## 예시와 반례

:::example[원시함수가 로그인가 아크탄젠트인가]
실수에서 $\dfrac{1}{1 - x^2}$의 원시함수는 $(-1, 1)$에서 $\dfrac{1}{2}\ln\dfrac{1 + x}{1 - x}$이고, $\dfrac{1}{1 + x^2}$의 원시함수는 $\arctan x$입니다. (2)의 꼴 $\dfrac{1}{2i}\operatorname{Log}\dfrac{1 + iz}{1 - iz}$은 첫째 식에 $x$ 대신 $iz$를 넣고 $i$로 나눈 것입니다. 상수로 $\mathbb{C}$를 쓰면 두 경우가 한 꼴이 됩니다.
:::

:::counterexample[같은 식이 영역에 따라 다른 함수가 되는 경우]
$\exp\bigl(\tfrac{1}{2}\operatorname{Log}(z^2)\bigr)$은 $z^2 \in \Omega$인 곳에서만 뜻이 있습니다. $\operatorname{Re} z > 0$이면 $z^2 \in \Omega$이고 이 값은 $z$입니다. $\operatorname{Re} z < 0$이면 $z^2 \in \Omega$이고 이 값은 $-z$입니다. 제곱하면 $z^2$이 되는 수는 $z$와 $-z$뿐이고, $\operatorname{Log}$의 허수부의 반이 $-\pi/2$와 $\pi/2$ 사이에 있어 값의 실수부가 양수이기 때문입니다. 두 반평면은 떨어져 있어서 둘을 합친 것은 영역이 아닙니다.
:::

## 확인 질문

:::check[아크탄젠트의 복소 꼴은 왜 허수부의 절댓값이 1 보다 작은 띠에서만 말했는가?]
$z = i$이면 $1 + iz = 0$이고 $z = -i$이면 $1 - iz = 0$이므로 두 점은 넣을 수 없습니다. 또 $y$가 실수이고 $|y| > 1$이면 $z = iy$에서 $\dfrac{1 + iz}{1 - iz} = \dfrac{1 - y}{1 + y}$가 음수이므로 $\Omega$에 속하지 않습니다. 띠에서는 두 가지가 모두 일어나지 않습니다.
:::

:::check[절댓값 함수의 도함수는 0 을 뺀 두 구간에서 초등함수인가?]
그렇습니다. $\{x : 0 < x\}$에서는 $1$, $\{x : x < 0\}$에서는 $-1$로 상수함수입니다. $\mathbb{R}$ 전체에서는 $0$에서의 미분계수가 없으므로 도함수를 말할 수 없습니다.
:::
