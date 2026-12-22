---
title: 뉴먼의 핵
title_en: Newman's Kernel
aliases: [Newman kernel, 뉴먼의 함수]
kind: lemma
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "양의 실수 R 에 대하여 k_R(z) = 1/z + z/R² 로 두면, 원 |z| = R 위에서 k_R(z) 는 2 Re z / R² 이고 특히 ±iR 에서 0 이다. 그래서 원 위에서 크기가 B exp(−T Re z)/|Re z| 이하인 수에 exp(Tz)k_R(z) 를 곱하면, Re z 가 0 에 가까워도 T 와 상관없이 크기가 2B/R² 이하로 눌린다."
requires: [complex-number, complex-field, complex-conjugate, modulus-of-complex-number, power-of-a-complex-number, complex-exponential-function, addition-law-of-complex-exponential, exponential-function, laws-of-exponential-function, complex-derivative, complex-derivative-rules, truncated-laplace-transform]
proof: full
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "10절 Newman's Tauberian Theorem, Step 5 와 (10.7), (10.8) (p.18), Step 6a (pp.18–19)"
    checked: original
    note: "(2)는 출처의 (10.7), (3)은 (10.8)이다. 출처의 (10.7)은 절댓값의 등식 |1/z + z/R²| = 2|Re z|/R² 이고, 이 항목은 절댓값을 취하기 전의 등식 k_R(z) = 2 Re z/R² 를 적는다. (4)는 출처의 Step 5 와 Step 6a 가 (10.4), (10.5)와 함께 두 번 하는 어림을 하나로 묶은 것이다. 출처는 1/z + z/R² 에 이름과 기호를 붙이지 않는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
복소수, $\operatorname{Re}$, $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 거듭제곱은 [[power-of-a-complex-number]], 복소 지수함수는 [[complex-exponential-function]], 실수의 지수함수는 [[exponential-function]], 정칙함수는 [[complex-derivative|복소 미분]]의 것이다. $R$을 양의 실수라 하고, $0$이 아닌 복소수 $z$에서의 값이
$$
k_R(z) = \frac{1}{z} + \frac{z}{R^2}
$$
인 함수를 $k_R : \mathbb{C} - \{0\} \to \mathbb{C}$라 하자. 이 함수를 이 항목과 이 항목을 인용하는 항목에서 **뉴먼의 핵**이라 부른다. 다음이 성립한다. 아래에서 $T$는 실수이다.

1. (**정칙성과 $z$를 곱한 것**) $k_R$은 정칙함수이고, $z \ne 0$이면
   $$
   z\,k_R(z) = 1 + \frac{z^2}{R^2}
   $$
   이다.
2. (**원 위의 값**) $|z| = R$이면
   $$
   k_R(z) = \frac{2\operatorname{Re} z}{R^2}
   $$
   이다. 따라서 $|k_R(z)| = 2|\operatorname{Re} z|/R^2$이고, 특히 $k_R(iR) = k_R(-iR) = 0$이다.
3. (**지수함수의 크기**) 모든 복소수 $z$에서 $|\exp(Tz)| = \exp(T \operatorname{Re} z)$이다.
4. (**원 위의 상쇄**) $B$가 $0$ 이상인 실수이고 $z$, $w$가 복소수이며 $|z| = R$이라 하자. $\operatorname{Re} z = 0$이거나
   $$
   |w| \le \frac{B\exp(-T \operatorname{Re} z)}{|\operatorname{Re} z|}
   $$
   이면
   $$
   \bigl|w \exp(Tz)\,k_R(z)\bigr| \le \frac{2B}{R^2}
   $$
   이다.
:::

:::english
Complex numbers, $\operatorname{Re}$ and $i$ are those of the entry on complex numbers; the operations of the field $\mathbb{C}$ and the convention for writing real numbers in place of complex numbers are those of the entry on the field of complex numbers; absolute values, powers, the complex exponential function, the real exponential function and holomorphic functions are those of their entries. Let $R$ be a positive real number, and let $k_R : \mathbb{C} - \{0\} \to \mathbb{C}$ be the function whose value at a nonzero complex number $z$ is
$$
k_R(z) = \frac{1}{z} + \frac{z}{R^2}.
$$
In this entry and in the entries that cite it, this function is called **Newman's kernel**. The following hold. Below, $T$ is a real number.

1. (**Holomorphy and the product with $z$**) $k_R$ is a holomorphic function, and if $z \ne 0$ then
   $$
   z\,k_R(z) = 1 + \frac{z^2}{R^2}.
   $$
2. (**Values on the circle**) If $|z| = R$, then
   $$
   k_R(z) = \frac{2\operatorname{Re} z}{R^2}.
   $$
   Hence $|k_R(z)| = 2|\operatorname{Re} z|/R^2$, and in particular $k_R(iR) = k_R(-iR) = 0$.
3. (**The size of the exponential**) For every complex number $z$, $|\exp(Tz)| = \exp(T \operatorname{Re} z)$.
4. (**Cancellation on the circle**) Let $B$ be a real number with $0 \le B$, and let $z$, $w$ be complex numbers with $|z| = R$. If $\operatorname{Re} z = 0$ or
   $$
   |w| \le \frac{B\exp(-T \operatorname{Re} z)}{|\operatorname{Re} z|},
   $$
   then
   $$
   \bigl|w \exp(Tz)\,k_R(z)\bigr| \le \frac{2B}{R^2}.
   $$
:::

## 직관

[[truncated-laplace-transform|잘린 라플라스 변환]]의 어림 $B\exp(-Tx)/|x|$($x = \operatorname{Re} z$)에는 다루기 어려운 것이 둘 있습니다. $T$와 함께 변하는 $\exp(-Tx)$와, $x$가 $0$에 가까울 때 커지는 $1/|x|$입니다. 원 $|z| = R$ 위에는 $x$가 $0$인 점 $\pm iR$이 있으므로 $1/z$만 곱해서는 둘째 것을 막을 수 없습니다.

$\exp(Tz)$를 곱하면 (3)에 의해 $\exp(-Tx)$가 지워집니다. $1/z$ 대신 $k_R(z)$를 곱하면 (2)에 의해 원 위에서 $|x|$가 하나 나와 $1/|x|$가 지워집니다. 원 위에서는 $z \overline{z} = R^2$이므로 $1/z = \overline{z}/R^2$이고, 여기에 $z/R^2$을 더하면 허수부가 지워지고 실수부만 두 배로 남는 것입니다.

두 가지를 곱해도 $0$에서의 정보는 바뀌지 않습니다. $z \exp(Tz) k_R(z) = \exp(Tz)(1 + z^2/R^2)$의 $0$에서의 값이 $1$이기 때문입니다. 그래서 코시 적분 공식의 $1/z$ 자리에 $\exp(Tz)k_R(z)$를 넣을 수 있습니다.

## 증명

:::idea
$|z| = R$이면 $1/z = \overline{z}/R^2$이고 $z + \overline{z} = 2\operatorname{Re} z$이다.
:::

:::hint
(4)는 $\operatorname{Re} z = 0$인 경우와 아닌 경우를 나눈다. 앞의 경우에는 $w$의 크기와 상관없이 왼쪽이 $0$이다.
:::

:::proof
**1의 증명.** [[complex-derivative-rules|복소 미분의 법칙]]의 (4)에 의해 $z^{-1}$의 함수 $\mathbb{C} - \{0\} \to \mathbb{C}$와 $z$의 함수는 정칙함수이고, 같은 항목의 (1)에 의해 그 합과 상수배로 된 $k_R$도 정칙함수이다. $z \ne 0$이면 $z\,k_R(z) = zz^{-1} + z^2/R^2 = 1 + z^2/R^2$이다.

**2의 증명.** $|z| = R > 0$이면 $z \ne 0$이고, [[modulus-of-complex-number]]의 (4)에 의해 $1/z = \overline{z}/|z|^2 = \overline{z}/R^2$이다. [[complex-conjugate]]의 (3)에 의해
$$
\begin{aligned}
k_R(z) &= \frac{\overline{z} + z}{R^2} \\
&= \frac{2\operatorname{Re} z}{R^2}
\end{aligned}
$$
이다. modulus-of-complex-number 의 (5)에 의해 절댓값은 $2|\operatorname{Re} z|/R^2$이다. $|\pm iR| = R$이고 $\operatorname{Re}(\pm iR) = 0$이므로 $k_R(\pm iR) = 0$이다.

**3의 증명.** [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)에 의해 $|\exp(Tz)| = \exp(\operatorname{Re}(Tz))$이고, $T$가 실수이므로 [[complex-field]]의 (2)의 (ii)에 의해 $\operatorname{Re}(Tz) = T\operatorname{Re} z$이다.

**4의 증명.** $\operatorname{Re} z = 0$이면 (2)에 의해 $k_R(z) = 0$이므로 왼쪽은 $0$이고, $0 \le B$이므로 부등식이 성립한다. $x = \operatorname{Re} z \ne 0$이면 modulus-of-complex-number 의 (3)과 이 항목의 (2), (3)에 의해
$$
\begin{aligned}
&\bigl|w\exp(Tz)\,k_R(z)\bigr| \\
&\quad = |w|\,\exp(Tx)\,\frac{2|x|}{R^2} \\
&\quad \le \frac{B\exp(-Tx)}{|x|}\,\exp(Tx)\,\frac{2|x|}{R^2}
\end{aligned}
$$
이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (2)에 의해 $\exp(-Tx)\exp(Tx) = 1$이므로 마지막 줄은 $2B/R^2$이다. $\blacksquare$
:::

## 예시와 반례

:::example[반지름 2 인 원 위의 한 점]
$R = 2$이고 $z = 1 + \sqrt{3}\,i$라 합시다. $|z|^2 = 1 + 3 = 4$이므로 $|z| = 2$입니다. $1/z = (1 - \sqrt{3}\,i)/4$이고 $z/R^2 = (1 + \sqrt{3}\,i)/4$이므로 $k_2(z) = 1/2$이고, (2)의 $2 \operatorname{Re} z / R^2 = 2/4$와 같습니다.
:::

:::counterexample[원 위에 있지 않은 점에서 (2)의 식이 틀리는 예]
$R = 2$이고 $z = 1$이면 $k_2(1) = 1 + 1/4 = 5/4$이지만 $2\operatorname{Re} z/R^2 = 1/2$입니다. (2)는 $|z| = R$인 점에서만 쓸 수 있습니다.
:::

:::counterexample[핵 대신 1/z 을 쓰면 상쇄되지 않는 예]
$R = 1$, $T = 0$, $B = 1$로 두고, $0 < s < 1$인 실수 $s$에 대하여 $z = s + \sqrt{1 - s^2}\,i$, $w = 1/s$이라 합시다. $|z| = 1$이고 $|w| = B/|\operatorname{Re} z|$이므로 (4)의 가정을 만족합니다. $|w/z| = 1/s$은 $s$를 작게 잡으면 어떤 실수보다도 크지만, $|w\,k_1(z)| = 2$입니다.
:::

## 확인 질문

:::check[$k_R(z) = 0$인 $z$는 무엇인가?]
$z \ne 0$이므로 (1)에 의해 $k_R(z) = 0$인 것은 정확히 $z^2 = -R^2$, 곧 $(z/R)^2 = -1$일 때입니다. [[complex-field]]의 (5)에 의해 $z = iR$이거나 $z = -iR$입니다. $k_R$의 근은 원이 허수축과 만나는 두 점뿐입니다.
:::

:::check[(4)의 상계 $2B/R^2$에 $T$가 없는 까닭은 무엇인가?]
$w$의 어림에 든 $\exp(-T\operatorname{Re} z)$와 $|\exp(Tz)| = \exp(T\operatorname{Re} z)$의 곱이 $1$이기 때문입니다. $\operatorname{Re} z$의 부호는 상관없습니다. 그래서 원의 오른쪽 절반과 왼쪽 절반에 같은 어림을 쓸 수 있습니다.
:::
