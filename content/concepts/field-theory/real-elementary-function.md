---
title: 구간 위의 초등함수
title_en: Elementary Functions on an Interval
aliases: [실변수 초등함수, 실초등함수, 초등적인 구성열, elementary function of a real variable, real elementary function]
kind: definition
field: field-theory
msc: ["26A09", "12H05"]
level: undergrad
summary: 구간 위의 실함수가 초등함수라는 것을, 상수함수와 항등함수에서 시작해 사칙연산, 지수, 로그, 사인, 코사인, 아크코사인, 거듭제곱근, 실수 거듭제곱을 유한 번 써서 얻는다는 뜻으로 정한다. 초등함수는 연속이고 합성과 제한에 닫혀 있으며 탄젠트, 아크사인, 아크탄젠트, 쌍곡함수를 포함한다.
requires: [integrals-of-real-rational-functions, real-valued-function, interval, open-set-in-metric-space, continuous-function, continuity-of-sum-and-product, composition-of-continuous-functions, derivative, natural-logarithm, exponential-function, real-power, nth-root, square-root-exists, absolute-value, cosine-and-sine, derivatives-of-cosine-and-sine, trigonometric-addition-formulas, definition-of-pi, inverse-cosine, hyperbolic-cosine-and-sine, function-composition]
proof: full
sources:
  - ref: khovanskii-comments-on-ritt
    loc: "2.2.5절 Generalized elementary functions, Definition 2.6, p.7"
    checked: original
    note: "출처는 기본 함수의 목록과 연산의 목록으로 복소변수의 여러 값 함수를 정하고, 연산에 미분과 대수방정식의 풀이를 넣는다. 여기서는 구간에서 정의된 실함수로 바꾸고, 연산은 사칙연산과 합성만 두며, 대수방정식의 풀이 가운데 거듭제곱근만 넣는다."
  - ref: lebl-basic-analysis-2
    loc: "11.4절 11.4.4소절 Exercises, Exercise 11.4.11 (p.168)"
    checked: original
    note: "출처의 연습문제는 열린구간 (−π/2, π/2) 에서 사인이 순증가임을 보여 역함수 arcsin 이 있다고 한다. (3)의 아크사인은 닫힌구간 [−1, 1] 에서 아크코사인으로 정한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 계산과 인용 번호를 다시 대조하고, 앞 단원에 있는 아크탄젠트의 정의가 겹치지 않게 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
실함수와 그 합, 곱, 몫, 상수함수와 항등함수는 [[real-valued-function|실함수와 그 연산]]의 것이고, 구간은 [[interval|구간]]의 것이다. $\exp$, $\ln$, $a^y$는 [[exponential-function|지수함수]], [[natural-logarithm|자연로그]], [[real-power|양수의 실수 거듭제곱]]의 것이고, $\cos$과 $\sin$은 [[cosine-and-sine|코사인과 사인]], $\arccos : [-1, 1] \to [0, \pi]$는 [[inverse-cosine|아크코사인]]의 것이다. $\sqrt[n]{a}$($0 \le a$)는 [[nth-root|n제곱근]]의 것이다. 이 항목에서는 $n$이 홀수인 자연수이고 $a < 0$일 때에도
$$
\sqrt[n]{a} = -\sqrt[n]{-a}
$$
로 정한다. 어느 경우에나 $\bigl(\sqrt[n]{a}\bigr)^n = a$이다.

$I$는 $\mathbb{R}$의 열린집합인 구간이다. 열린구간 $(a, b)$, $\{x \in \mathbb{R} : a < x\}$, $\{x \in \mathbb{R} : x < a\}$, $\mathbb{R}$이 그렇다.

**초등적인 구성열.** $m$이 자연수이고 $g_1, \dots, g_m : I \to \mathbb{R}$가 실함수의 열이라 하자. 모든 $k = 1, \dots, m$에서 $g_k$가 다음 가운데 하나일 때, 이 열을 $I$ 위의 **초등적인 구성열**이라 한다. $i$와 $j$는 $k$보다 작은 자연수이다.

- (가) 상수함수이거나, $x$에서의 값이 $x$인 함수이다.
- (나) $g_i + g_j$이거나 $g_i\,g_j$이거나, $g_j$가 $I$에서 값 $0$을 갖지 않을 때의 $g_i / g_j$이다.
- (다) $\exp \circ g_j$, $\sin \circ g_j$, $\cos \circ g_j$ 가운데 하나이다.
- (라) $g_j$의 값이 모두 양수일 때의 $\ln \circ g_j$이거나, 실수 $a$에 대하여 $x$에서의 값이 $g_j(x)^a$인 함수이다.
- (마) $g_j$의 값이 모두 $[-1, 1]$에 속할 때의 $\arccos \circ g_j$이다.
- (바) 자연수 $n$에 대하여 $x$에서의 값이 $\sqrt[n]{g_j(x)}$인 함수이다. $n$이 짝수이면 $g_j$의 값이 모두 $0$ 이상이라고 한다.

**구간 위의 초등함수.** 실함수 $g : I \to \mathbb{R}$가 **$I$ 위의 초등함수**(elementary function on $I$)인 것은 정확히, 마지막 항이 $g$인 $I$ 위의 초등적인 구성열이 있을 때이다. 계수가 초등함수인 다항식의 근을 붙이는 연산은 이 목록에 거듭제곱근만 있다.

다음이 성립한다.

1. (**연속**) $I$ 위의 초등함수는 연속함수이다.
2. (**닫혀 있는 연산**) $g$와 $h$가 $I$ 위의 초등함수라 하자.
   - (i) $g + h$, $g - h$, $gh$, $|g|$는 $I$ 위의 초등함수이고, $h$가 값 $0$을 갖지 않으면 $g/h$도 그렇다. $g$의 값이 모두 양수이면 $x$에서의 값이 $g(x)^{h(x)}$인 함수도 그렇다.
   - (ii) (제한) $I_1 \subseteq I$가 열린집합인 구간이면 $g|_{I_1}$은 $I_1$ 위의 초등함수이다.
   - (iii) (합성) $J$가 열린집합인 구간이고 $f$가 $J$ 위의 초등함수이며 $g$의 값이 모두 $J$에 속하면 $f \circ g$는 $I$ 위의 초등함수이다.
3. (**아크사인**) $-1 \le y \le 1$이면 $\sin \theta = y$이고 $-\pi/2 \le \theta \le \pi/2$인 실수 $\theta$가 정확히 하나 있고 그것은 $\pi/2 - \arccos y$이다. 이것을 $\arcsin y$로 쓰고 **아크사인**(arcsine)이라 한다.
4. (**목록에 없는 함수들**) $g$가 $I$ 위의 초등함수라 하자. $\cos \circ g$가 값 $0$을 갖지 않을 때의 $\dfrac{\sin \circ g}{\cos \circ g}$, $g$의 값이 모두 $[-1, 1]$에 속할 때의 $\arcsin \circ g$, 그리고 $\arctan \circ g$, $\cosh \circ g$, $\sinh \circ g$는 $I$ 위의 초등함수이다. $\arctan$는 [[integrals-of-real-rational-functions|아크탄젠트와 실계수 유리함수의 원시함수]]의 것이고, $\cosh$와 $\sinh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 것이다.
:::

:::english
Real-valued functions, their sums, products and quotients, constant functions and identity functions, and intervals have their usual meaning on this site. $\exp$, $\ln$, $a^y$, $\cos$, $\sin$ and $\arccos : [-1, 1] \to [0, \pi]$ are the real functions, and $\sqrt[n]{a}$ ($0 \le a$) is the $n$th root. In this item, when $n$ is an odd natural number and $a < 0$, we also put
$$
\sqrt[n]{a} = -\sqrt[n]{-a}.
$$
In every case $\bigl(\sqrt[n]{a}\bigr)^n = a$.

$I$ is an interval which is an open subset of $\mathbb{R}$. Open intervals $(a, b)$, $\{x \in \mathbb{R} : a < x\}$, $\{x \in \mathbb{R} : x < a\}$ and $\mathbb{R}$ are such intervals.

**Elementary construction sequences.** Let $m$ be a natural number and $g_1, \dots, g_m : I \to \mathbb{R}$ a sequence of real-valued functions. It is called an **elementary construction sequence** on $I$ if for every $k = 1, \dots, m$ the function $g_k$ is one of the following, where $i$ and $j$ are natural numbers less than $k$.

- (a) A constant function, or the function whose value at $x$ is $x$.
- (b) $g_i + g_j$, or $g_i\,g_j$, or $g_i / g_j$ when $g_j$ does not take the value $0$ on $I$.
- (c) One of $\exp \circ g_j$, $\sin \circ g_j$, $\cos \circ g_j$.
- (d) When all values of $g_j$ are positive, $\ln \circ g_j$, or, for a real number $a$, the function whose value at $x$ is $g_j(x)^a$.
- (e) $\arccos \circ g_j$ when all values of $g_j$ are in $[-1, 1]$.
- (f) For a natural number $n$, the function whose value at $x$ is $\sqrt[n]{g_j(x)}$. If $n$ is even, all values of $g_j$ are required to be at least $0$.

**Elementary functions on an interval.** A real-valued function $g : I \to \mathbb{R}$ is an **elementary function on $I$** exactly when there is an elementary construction sequence on $I$ whose last term is $g$. Of the operations adjoining roots of polynomials with elementary coefficients, only $n$th roots are in this list.

The following hold.

1. (**Continuity**) Elementary functions on $I$ are continuous.
2. (**Closure**) Let $g$ and $h$ be elementary functions on $I$.
   - (i) $g + h$, $g - h$, $gh$ and $|g|$ are elementary functions on $I$, and so is $g/h$ if $h$ does not take the value $0$. If all values of $g$ are positive, the function whose value at $x$ is $g(x)^{h(x)}$ is also elementary.
   - (ii) (Restriction) If $I_1 \subseteq I$ is an interval which is an open set, then $g|_{I_1}$ is an elementary function on $I_1$.
   - (iii) (Composition) If $J$ is an interval which is an open set, $f$ is an elementary function on $J$ and all values of $g$ are in $J$, then $f \circ g$ is an elementary function on $I$.
3. (**Arcsine**) If $-1 \le y \le 1$, there is exactly one real number $\theta$ with $\sin \theta = y$ and $-\pi/2 \le \theta \le \pi/2$, namely $\pi/2 - \arccos y$. It is written $\arcsin y$ and called the **arcsine** of $y$.
4. (**Functions not in the list**) Let $g$ be an elementary function on $I$. The following are elementary functions on $I$: $\dfrac{\sin \circ g}{\cos \circ g}$ when $\cos \circ g$ does not take the value $0$; $\arcsin \circ g$ when all values of $g$ are in $[-1, 1]$; and $\arctan \circ g$, $\cosh \circ g$, $\sinh \circ g$. Here $\arctan$ is the arctangent of the item on the arctangent and antiderivatives of real rational functions, and $\cosh$ and $\sinh$ are the hyperbolic cosine and sine.
:::

## 직관

미적분에서 "식으로 적힌 함수"라고 부르는 것을 그대로 옮긴 정의입니다. 식을 계산기로 한 단계씩 계산한다고 생각하면 됩니다. 단계마다 상수나 $x$를 쓰거나, 앞에서 얻은 결과에 단추 하나를 누릅니다. 구성열은 이 중간 결과를 차례로 적은 목록입니다. 예를 들어 $\sqrt{1 + x^2}$의 목록은 $x$, $x \cdot x$, $1$, $1 + x^2$, $\sqrt{1 + x^2}$입니다.

단추의 목록을 짧게 두면 증명할 때 살필 경우가 줄어듭니다. 탄젠트, 아크사인, 아크탄젠트, 쌍곡함수는 (3)과 (4)처럼 다른 단추로 만들 수 있으므로 넣지 않았습니다. 반대로 거듭제곱근은 실수 거듭제곱과 따로 두었습니다. 실수 거듭제곱은 밑이 양수일 때만 정의되는데, $\sqrt{x^2}$이나 $\sqrt[3]{x}$처럼 $0$이나 음수에서도 값을 갖는 근이 필요하기 때문입니다.

도함수에 대해서는 아무것도 말하지 않았습니다. $|x| = \sqrt{x^2}$이 초등함수이므로, 초등함수라고 해서 모든 점에서 미분가능한 것은 아닙니다.

이 뜻의 초등함수는 구간 위의 실함수에 대한 말입니다. 복소평면의 영역 위의 초등함수는 미분체의 확대로 정한 다른 말이고, 어느 쪽인지는 정의역으로 구별합니다.

## 증명

:::idea
구성열은 이어 붙일 수 있다. 두 열을 이어 붙이면 여전히 구성열이고, 앞의 항을 모두 어떤 함수와 합성하거나 작은 구간으로 제한해도 단계마다의 조건이 그대로 남는다.
:::

:::hint
(1)에서 거듭제곱근의 연속만 따로 확인하면 됩니다. $0$에서는 $\sqrt[n]{a} < \varepsilon$인 것이 $a < \varepsilon^n$인 것과 같습니다.
:::

:::hint
(3)에서는 $\theta$ 대신 $\pi/2 - \theta$를 보세요. 이 수가 $[0, \pi]$에 있고 그 코사인이 $\sin\theta$입니다.
:::

:::proof
**1의 증명.** 구성열 $g_1, \dots, g_m$에 대하여 $k$에 대한 귀납법으로 $g_k$가 연속임을 보인다. (가)와 (나)는 [[continuous-function|연속함수]]의 (4)와 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)이다. 나머지는 [[composition-of-continuous-functions|연속함수의 합성]]의 (2), (3)에 의해 바깥 함수가 그 정의역에서 연속이면 된다. $\exp$는 지수함수의 (2), $\ln$은 자연로그의 (2), $\sin$과 $\cos$은 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1), $\arccos$은 아크코사인의 (5)에 의해 연속이다. 밑이 양수인 실수 거듭제곱은 $\exp(a \ln y)$이므로 연속이다.

$q(y) = \sqrt[n]{y}$라 하자. $y > 0$인 점에서는, $y$ 가까이에서 $q(y) = y^{1/n}$이므로(n제곱근의 (3)의 (iii)) 연속이다. $0$에서는, $\varepsilon > 0$일 때 $0 \le y < \varepsilon^n$이면 n제곱근의 (5)의 (ii)에 의해 $0 \le q(y) < \varepsilon$이다. $n$이 홀수이면 음수까지 정의되고 $q(-y) = -q(y)$이므로, $|y| < \varepsilon^n$이면 $|q(y)| < \varepsilon$이고 음수인 점에서는 양수인 점의 연속에서 나온다. 따라서 $q$는 연속함수이다.

**2의 증명.** $g_1, \dots, g_m = g$와 $h_1, \dots, h_l = h$가 구성열이면 두 열을 이어 붙인 $g_1, \dots, g_m, h_1, \dots, h_l$도 구성열이다. 각 항의 조건은 자기보다 앞에 있는 항만 쓰고, 이어 붙여도 그 항들은 여전히 앞에 있기 때문이다.

(i) 이어 붙인 열 뒤에 $g + h$, $gh$, $g/h$를 (나)로 붙인다. $g - h$는 상수함수 $-1$, $(-1)h$, $g + (-1)h$를 차례로 붙이면 된다. $|g|$는 $g \cdot g$와 $\sqrt[2]{g \cdot g}$를 붙이면 된다. $0 \le b$이고 $b^2 = y^2$인 수 $b$는 $|y|$이기 때문이다. $g$의 값이 모두 양수이면 $g(x)^{h(x)} = \exp(h(x) \ln g(x))$이므로 $\ln \circ g$, $h \cdot (\ln \circ g)$, $\exp \circ (h \cdot (\ln \circ g))$를 붙이면 된다.

(ii) $g_1, \dots, g_m$을 모두 $I_1$로 제한한 열을 본다. (가)–(바)의 조건은 모든 점에서의 값에 관한 조건이므로 $I_1$에서도 성립한다.

(iii) $f_1, \dots, f_l = f$가 $J$ 위의 구성열이라 하자. $g_1, \dots, g_m$ 뒤에 $f_1 \circ g, \dots, f_l \circ g$를 붙인 열을 본다. $f_k$가 상수함수이면 $f_k \circ g$도 상수함수이다. $f_k$가 항등함수이면 $f_k \circ g = g$이고, 이것은 앞의 항 $g_m$에 상수함수 $0$을 더한 것이다. 이때는 상수함수 $0$과 $g_m + 0$을 차례로 붙인다. 나머지 경우에 $f_k$가 $f_i$, $f_j$에서 (나)–(바)로 만들어졌으면 $f_k \circ g$는 $f_i \circ g$, $f_j \circ g$에서 같은 방법으로 만들어지고, $g$의 값이 모두 $J$에 속하므로 값에 관한 조건도 성립한다. 마지막 항은 $f \circ g$이다.

**3의 증명.** [[definition-of-pi|원주율]]의 (1)과 (3)의 (ii)에 의해 $\cos(\pi/2) = 0$, $\sin(\pi/2) = 1$이므로 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)에 의해 모든 실수 $\theta$에서
$$
\begin{aligned}
\cos(\pi/2 - \theta) &= \sin\theta, \\
\sin(\pi/2 - \theta) &= \cos\theta
\end{aligned}
$$
이다. $-\pi/2 \le \theta \le \pi/2$인 것은 $0 \le \pi/2 - \theta \le \pi$인 것과 같다. 따라서 $\sin\theta = y$이고 $-\pi/2 \le \theta \le \pi/2$인 것은 정확히 $\pi/2 - \theta$가 $[0, \pi]$의 원소이고 그 코사인이 $y$일 때, 곧 $\pi/2 - \theta = \arccos y$일 때이다.

**4의 증명.** 탄젠트의 꼴은 (다)와 (나)이고, $\arcsin \circ g$는 (3)에 의해 상수함수 $\pi/2$에서 $\arccos \circ g$를 뺀 것이므로 (2)의 (i)에 의해 초등함수이다. $1 + g^2$의 값은 양수이므로 $\sqrt{1 + g^2}$은 초등함수이고 값 $0$을 갖지 않는다. $g/\sqrt{1 + g^2}$의 값은 $[-1, 1]$에 속하고 실수 $y$에서 $\arctan y = \dfrac{\pi}{2} - \arccos\dfrac{y}{\sqrt{1 + y^2}}$이므로(아크탄젠트와 실계수 유리함수의 원시함수의 (1)의 (iv)) $\arctan \circ g$도 초등함수이다. $\cosh y$와 $\sinh y$는 $\dfrac{\exp(y) + \exp(-y)}{2}$와 $\dfrac{\exp(y) - \exp(-y)}{2}$이므로 $\cosh \circ g$와 $\sinh \circ g$도 초등함수이다.
:::

## 예시와 반례

:::example[구성열을 적어 보기]
$\ln(x + \sqrt{x^2 + 1})$은 $\mathbb{R}$ 위의 초등함수입니다. 구성열은
$$
\begin{gathered}
x, \quad x \cdot x, \quad 1, \quad x^2 + 1, \\
\sqrt{x^2 + 1}, \quad x + \sqrt{x^2 + 1}, \\
\ln\bigl(x + \sqrt{x^2 + 1}\bigr)
\end{gathered}
$$
입니다. $|x| < \sqrt{x^2 + 1}$이므로 여섯째 함수의 값은 모두 양수이고 마지막 단계의 조건이 성립합니다.
:::

:::example[밑과 지수가 함께 움직이는 함수]
$x^x$은 $\{x \in \mathbb{R} : 0 < x\}$ 위의 초등함수입니다. (라)의 거듭제곱은 지수가 상수일 때만 쓸 수 있지만, (2)의 (i)처럼 $\exp(x \ln x)$로 바꾸면 됩니다.
:::

:::counterexample[초등함수이지만 미분가능하지 않은 점이 있는 함수]
$|x| = \sqrt{x^2}$은 $\mathbb{R}$ 위의 초등함수입니다. $0$에서의 차분몫 $|x|/x$는 $x > 0$에서 $1$, $x < 0$에서 $-1$이므로 $0$에서 미분가능하지 않습니다. $\sqrt[3]{x}$도 $\mathbb{R}$ 위의 초등함수이고 $0$에서 미분가능하지 않습니다. $0$에서의 차분몫이 $\dfrac{1}{(\sqrt[3]{x})^2}$이고, 이것은 $0$ 가까이에서 유계가 아니기 때문입니다.
:::

:::counterexample[점마다 식이 있어도 초등함수가 아닌 함수]
$x < 0$이면 $0$, $x \ge 0$이면 $1$인 함수 $\mathbb{R} \to \mathbb{R}$는 $0$에서 연속이 아니므로 (1)에 의해 $\mathbb{R}$ 위의 초등함수가 아닙니다. 두 반직선 $\{x : x < 0\}$과 $\{x : 0 < x\}$로 제한하면 각각 상수함수, 따라서 초등함수입니다. 초등함수라는 말은 구간 전체에서 하나의 구성열을 요구합니다.
:::

## 확인 질문

:::check[구간 위의 두 초등함수의 큰 값을 고른 함수도 초등함수인가?]
그렇습니다. $\max\{a, b\} = \dfrac{a + b + |a - b|}{2}$이고 (2)의 (i)에 의해 절댓값까지 초등함수입니다. 두 그래프가 만나는 점에서 꺾여 미분가능하지 않을 수는 있습니다.
:::

:::check[세제곱근을 지수가 1/3 인 실수 거듭제곱으로 바꾸어 (바)를 없앨 수 있는가?]
이 정의에서는 안 됩니다. 실수 거듭제곱 $y^{1/3}$은 $y > 0$일 때만 정해지므로 $\mathbb{R}$ 위의 함수 $\sqrt[3]{x}$를 (라)로 바로 만들 수 없습니다. $\{x : 0 < x\}$ 위에서는 두 함수가 같습니다.
:::
