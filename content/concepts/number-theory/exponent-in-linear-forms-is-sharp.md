---
title: 세제곱근 2 의 일차형식과 지수의 한계
title_en: A Lower Bound for Linear Forms in the Cube Root of 2
aliases: [일차형식의 아래 어림, 세제곱근 2 의 일차형식의 크기, 디리클레 정리의 지수는 더 키울 수 없다, lower bound for a linear form, sharpness of the exponent in Dirichlet's theorem]
kind: theorem
field: number-theory
msc: ["11J13", "11J25"]
level: undergrad
summary: "θ 가 2 의 세제곱근이고 정수 a, b, c 가 모두 0 은 아니며 절댓값이 M 이하이면 |a + bθ + cθ²| 은 1/(15M²) 이상이다. 그래서 두 수의 일차형식을 작게 하는 정리의 지수 2 를 더 큰 수로 바꿀 수 없다."
proof: full
requires: [set, finite-set, prime-number, euclids-lemma, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, archimedean-property, rational-numbers-field, extension-field, span-and-independence-over-a-field, power-of-a-real-number, nth-root, real-power, well-ordering-principle, small-values-of-linear-forms]
sources:
  - ref: chen-napkin
    loc: "The ring of integers 장, Norms and traces 절, Example [Norm of a + b∛2 + c∛4], alg-NT/norm-trace.tex:83–94"
    checked: original
    note: "a + b∛2 + c∛4 의 노름이 a³ + 2b³ + 4c³ − 6abc 라는 예이고, (1)의 왼쪽이 이 식이다. 이 항목은 수체와 노름을 쓰지 않고 세제곱의 합의 항등식으로 (1)을 얻으며, (2)–(4)의 진술과 증명은 이 사이트가 적었다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\theta = \sqrt[3]{2}$라 하자. 세제곱근은 [[nth-root|n제곱근]]의 것이고, $\theta > 0$이며 $\theta^3 = 2$이다. 절댓값은 [[absolute-value|절댓값]]의 것이고, 양수의 실수 거듭제곱 $H^{-\tau}$은 [[real-power|양수의 실수 거듭제곱]]의 것이다. $\mathbb{R}$를 $\mathbb{Q}$ 위의 벡터공간으로 보는 것은 [[extension-field|확대체]]의 (1)의 (i), 일차독립은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것이다. $a$, $b$, $c$는 정수이다.

1. (정수가 되는 곱) 다음 등식이 성립한다.
   $$
   \begin{aligned}
   &a^3 + 2b^3 + 4c^3 - 6abc \\
   &\quad = (a + b\theta + c\theta^2) \\
   &\qquad \cdot (a^2 + b^2\theta^2 + 2c^2\theta \\
   &\qquad\quad - ab\theta - 2bc - ac\theta^2)
   \end{aligned}
   $$
2. ($0$이 되지 않는다) $a$, $b$, $c$가 모두 $0$인 것이 아니면 $a^3 + 2b^3 + 4c^3 - 6abc \ne 0$이다.
3. (아래 어림) $a$, $b$, $c$가 모두 $0$인 것이 아니고 $M$이 $|a|$, $|b|$, $|c|$ 이상인 자연수이면
   $$
   |a + b\theta + c\theta^2| \ge \frac{1}{15M^2}
   $$
   이다. 특히 열 $1, \theta, \theta^2$은 $\mathbb{Q}$ 위에서 일차독립이다.
4. (지수를 키울 수 없다) $\tau$가 $2$보다 큰 실수이고 $C$가 양수라 하자. $b$, $c$ 가운데 적어도 하나가 $0$이 아니고, $|b|$와 $|c|$ 가운데 크거나 같은 쪽을 $H$라 할 때
   $$
   |a + b\theta + c\theta^2| \le C H^{-\tau}
   $$
   인 정수의 열 $(a, b, c)$는 유한 개뿐이다.
:::

:::english
Let $\theta = \sqrt[3]{2}$, so that $\theta > 0$ and $\theta^3 = 2$. Cube roots, absolute values and the real powers $H^{-\tau}$ of positive numbers are as in the corresponding entries. $\mathbb{R}$ is regarded as a vector space over $\mathbb{Q}$, and linear independence is meant in that vector space. Let $a$, $b$, $c$ be integers.

1. (A product that is an integer) The following identity holds.
   $$
   \begin{aligned}
   &a^3 + 2b^3 + 4c^3 - 6abc \\
   &\quad = (a + b\theta + c\theta^2) \\
   &\qquad \cdot (a^2 + b^2\theta^2 + 2c^2\theta \\
   &\qquad\quad - ab\theta - 2bc - ac\theta^2)
   \end{aligned}
   $$
2. (It does not vanish) If $a$, $b$, $c$ are not all $0$, then $a^3 + 2b^3 + 4c^3 - 6abc \ne 0$.
3. (Lower bound) If $a$, $b$, $c$ are not all $0$ and $M$ is a natural number that is at least $|a|$, $|b|$ and $|c|$, then
   $$
   |a + b\theta + c\theta^2| \ge \frac{1}{15M^2} .
   $$
   In particular the sequence $1, \theta, \theta^2$ is linearly independent over $\mathbb{Q}$.
4. (The exponent cannot be raised) Let $\tau$ be a real number greater than $2$ and $C$ a positive number. There are only finitely many sequences $(a, b, c)$ of integers such that at least one of $b$, $c$ is nonzero and, with $H$ the larger of $|b|$ and $|c|$ (either one if they are equal),
   $$
   |a + b\theta + c\theta^2| \le C H^{-\tau} .
   $$
:::

## 직관

[[small-values-of-linear-forms|일차형식의 작은 값]]은 $n = 2$일 때 $a + b\theta + c\theta^2$의 절댓값을 $\frac{1}{H^2}$ 이하로 만드는 계수가 무한히 많다고 말합니다. 더 좋은 어림이 있을까요? 적어도 $\theta = \sqrt[3]{2}$에서는 지수 $2$를 더 키울 수 없습니다.

아래 어림을 얻는 방법은 $0$이 아닌 정수의 절댓값이 $1$ 이상이라는 사실을 쓰는 것입니다. $b$나 $c$가 $0$이 아니면 $a + b\theta + c\theta^2$은 정수가 아니지만, 알맞은 수를 곱하면 정수가 됩니다. $a + b\sqrt{2}$에 $a - b\sqrt{2}$를 곱하면 정수 $a^2 - 2b^2$이 되는 것과 같은 일입니다. 곱한 수의 크기가 $15M^2$보다 작으므로 원래 수는 $\frac{1}{15M^2}$보다 작을 수 없습니다.

곱이 $0$이 아니라는 것은 따로 보여야 합니다. (2)는 $2$로 계속 나누는 논증으로 이것을 보입니다.

## 증명

:::idea
항등식 $x^3 + y^3 + z^3 - 3xyz = (x + y + z)(x^2 + y^2 + z^2 - xy - yz - zx)$에 $x = a$, $y = b\theta$, $z = c\theta^2$을 넣습니다.
:::

:::hint
(2)에서 $a^3 + 2b^3 + 4c^3 = 6abc$이면 $a$가 짝수입니다. $a = 2a'$을 넣고 $2$로 나누면 $b$에 대해 무엇을 알 수 있습니까?
:::

:::hint
(4)에서 $|a|$의 크기는 $H$로 눌립니다. (3)의 $M$을 $H$의 상수배로 잡고 두 부등식을 견주십시오.
:::

:::proof
**1의 증명.** 실수 $x$, $y$, $z$에 대하여 오른쪽을 펼치면
$$
\begin{aligned}
&(x + y + z) \\
&\quad \cdot (x^2 + y^2 + z^2 - xy - yz - zx) \\
&\quad = x^3 + y^3 + z^3 - 3xyz
\end{aligned}
$$
이다. $x = a$, $y = b\theta$, $z = c\theta^2$을 넣자. $\theta^3 = 2$이므로 $y^3 = 2b^3$, $z^3 = 4c^3$, $xyz = 2abc$이고, $z^2 = c^2\theta^4 = 2c^2\theta$, $yz = 2bc$이다. 따라서 (1)을 얻는다.

**2의 증명.** 모두 $0$인 것은 아니면서 $a^3 + 2b^3 + 4c^3 = 6abc$인 정수 $a$, $b$, $c$가 있다고 가정하자. [[well-ordering-principle|정렬 원리]]의 (2)에 의해 그 가운데 자연수 $|a| + |b| + |c|$가 가장 작은 것을 잡을 수 있다. $a^3 = 6abc - 2b^3 - 4c^3$은 $2$의 배수이고 $2$는 소수이므로 [[euclids-lemma|유클리드 보조정리]]의 (2)에 의해 $a = 2a'$인 정수 $a'$이 있다. 넣고 $2$로 나누면 $4a'^3 + b^3 + 2c^3 = 6a'bc$이므로 같은 까닭으로 $b = 2b'$인 정수 $b'$이 있다. 다시 넣고 $2$로 나누면 $2a'^3 + 4b'^3 + c^3 = 6a'b'c$이므로 $c = 2c'$인 정수 $c'$이 있다. 한 번 더 넣고 $2$로 나누면
$$
a'^3 + 2b'^3 + 4c'^3 = 6a'b'c'
$$
이다. $a'$, $b'$, $c'$은 모두 $0$인 것은 아니고 $|a'| + |b'| + |c'|$은 $|a| + |b| + |c|$의 절반이므로 더 작다. 이것은 가장 작게 잡은 것에 어긋난다.

**3의 증명.** $x = a$, $y = b\theta$, $z = c\theta^2$이라 하고 (1)의 오른쪽 둘째 인수를 $R$라 하자. $R = x^2 + y^2 + z^2 - xy - yz - zx$이므로
$$
\begin{aligned}
|R| &\le x^2 + y^2 + z^2 \\
&\qquad + |x||y| + |y||z| + |z||x| \\
&\le (|x| + |y| + |z|)^2 \\
&\le (1 + \theta + \theta^2)^2 M^2
\end{aligned}
$$
이다. $1.26^3 = 2.000376 > 2$이므로 [[nth-root|n제곱근]]의 (5)의 (ii)에 의해 $\theta < 1.26$이다. 그러면 $\theta^2 < 1.5876$이고 $1 + \theta + \theta^2 < 3.85$이며 $3.85^2 = 14.8225 < 15$이다. 따라서 $|R| < 15M^2$이다.

(2)에 의해 $a^3 + 2b^3 + 4c^3 - 6abc$는 $0$이 아닌 정수이므로 절댓값이 $1$ 이상이다. (1)에 의해
$$
1 \le |a + b\theta + c\theta^2|\,|R|
$$
이므로 $|R| > 0$이고 $|a + b\theta + c\theta^2| \ge \frac{1}{|R|} > \frac{1}{15M^2}$이다.

유리수 $r_0$, $r_1$, $r_2$에 대하여 $r_0 + r_1\theta + r_2\theta^2 = 0$이라 하자. [[rational-numbers-field|유리수체]]의 (3)에 의해 $dr_0$, $dr_1$, $dr_2$가 모두 정수인 자연수 $d$가 있다. $dr_0 + dr_1\theta + dr_2\theta^2 = 0$이므로 방금 보인 것에 의해 $dr_0 = dr_1 = dr_2 = 0$이고, $r_0 = r_1 = r_2 = 0$이다.

**4의 증명.** [[archimedean-property|아르키메데스 성질]]로 $C \le k$인 자연수 $k$를 잡자. $(a, b, c)$가 (4)의 조건을 만족한다고 하자. $H \ge 1$이고 $\tau > 0$이므로 $H^{-\tau} \le 1$이고 $|a + b\theta + c\theta^2| \le k$이다. $\theta + \theta^2 < 3$이므로
$$
\begin{aligned}
|a| &\le k + |b|\theta + |c|\theta^2 \\
&\le k + 3H \le (k + 3)H
\end{aligned}
$$
이다. $M = (k + 3)H$는 $|a|$, $|b|$, $|c|$ 이상인 자연수이므로 (3)에 의해
$$
\frac{1}{15(k + 3)^2H^2} \le C H^{-\tau} \le k H^{-\tau}
$$
이다. $B = 15k(k + 3)^2$이라 하면 [[real-power|양수의 실수 거듭제곱]]의 (4)에 의해 $H^{\tau - 2} \le B$이다. $\tau - 2 > 0$이므로 같은 항목의 (4)와 (6)의 (ii)에 의해 $H \le B^{1/(\tau - 2)}$이다. 곧 $H$는 $C$와 $\tau$로 정해지는 수 이하이고, $|b|$, $|c| \le H$와 $|a| \le (k + 3)H$에 의해 그런 정수의 열 $(a, b, c)$는 유한 개뿐이다.
:::

## 예시와 반례

:::example[작은 값이 나오는 계수]
$(a, b, c) = (-1, -3, 3)$이면 $a + b\theta + c\theta^2 = -0.0175\cdots$입니다. $M = 3$에서 (3)의 아래 어림은 $\frac{1}{135} = 0.0074\cdots$입니다. (1)의 정수는 $-1 - 54 + 108 - 54 = -1$입니다. $(19, -5, -8)$이면 값은 $0.0011\cdots$이고 정수는 $6859 - 250 - 2048 - 4560 = 1$입니다. 두 경우 모두 정수의 절댓값이 가장 작은 값 $1$입니다.
:::

:::example[두 정리를 함께 읽기]
[[small-values-of-linear-forms|일차형식의 작은 값]]의 (2)는 $|a + b\theta + c\theta^2| \le H^{-2}$인 계수가 무한히 많다고 하고, 이 항목의 (4)는 $H^{-2}$을 $1000 H^{-2.01}$로 바꾸면 유한 개만 남는다고 합니다. 여기서 정해진 것은 지수입니다. $H^{-2}$ 앞의 상수를 얼마까지 줄일 수 있는지는 이 항목이 답하지 않습니다.
:::

:::counterexample[$1, \sqrt{2}, 2$에는 아래 어림이 없다]
$\theta$, $\theta^2$ 자리에 $\sqrt{2}$와 $(\sqrt{2})^2 = 2$를 넣으면 $a + b\sqrt{2} + 2c$는 $(a, b, c) = (2, 0, -1)$에서 $0$입니다. $1$, $\sqrt{2}$, $2$가 $\mathbb{Q}$ 위에서 일차독립이 아니기 때문입니다. (3)이 성립하려면 적어도 일차독립이어야 합니다.
:::

## 확인 질문

:::check[(3)의 $15$는 가장 좋은 상수인가?]
그렇지 않습니다. 증명에서 $|x|^2 + |y|^2 + |z|^2 + |x||y| + |y||z| + |z||x|$를 $(|x| + |y| + |z|)^2$으로 넉넉하게 눌렀고, 여섯 항이 한꺼번에 가장 클 필요도 없습니다. 절댓값이 $60$ 이하인 계수를 모두 계산해 보면 $M^2|a + b\theta + c\theta^2|$의 가장 작은 값은 $M$을 $|a|$, $|b|$, $|c|$ 가운데 가장 큰 수로 잡을 때 $0.158\cdots$이고, $\frac{1}{15} = 0.066\cdots$보다 큽니다.
:::

:::check[이 항목은 모든 $\theta_1$, $\theta_2$에서 지수 $2$가 가장 좋다고 말하는가?]
아닙니다. $\theta_1 = \sqrt[3]{2}$, $\theta_2 = \sqrt[3]{4}$라는 예 하나에서 그렇다고 말합니다. 그것으로 충분한 결론은, 모든 $\theta_1$, $\theta_2$에 통하는 정리의 지수 $2$를 더 큰 수로 바꿀 수 없다는 것입니다.
:::
