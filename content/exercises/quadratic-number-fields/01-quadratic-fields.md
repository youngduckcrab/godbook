---
written_by: Claude
status: reviewed
sources:
  - ref: chen-napkin
    loc: "Algebraic integers 장, Motivation from high school algebra 절, alg-NT/numfield.tex:75–79 — 문제 '근이 2 + √7 인 삼차식'은 출처가 x³ − 3x² − 2x + 2 와 2 + √2 의 최소다항식 x² − 4x + 2 로 보이는 것(삼차식이 최소다항식으로 나누어떨어지고 켤레도 근이다)과 같은 발상이고, 수와 다항식을 바꾸고 유리수 근이 있다는 일반형을 더했다"
added: 2026-12-16
---

:::exercise[d = −6 에서 노름, 대각합, 몫]
$d = -6$이라 하자. $-6$은 $1$이 아닌 제곱 인수가 없는 정수이다. $\iota(\mathbb{Q})(\sqrt{-6})$의 두 원소 $\alpha = 1 + 2\sqrt{-6}$, $\beta = 3 - \sqrt{-6}$에 대하여

1. $\operatorname{Nm}_{-6}(\alpha)$, $\operatorname{Tr}_{-6}(\alpha)$, $\operatorname{Nm}_{-6}(\beta)$, $\operatorname{Tr}_{-6}(\beta)$를 구하라.
2. $\alpha\beta$를 $x + y\sqrt{-6}$($x, y \in \mathbb{Q}$) 꼴로 쓰고, 그 노름이 $\operatorname{Nm}_{-6}(\alpha)\operatorname{Nm}_{-6}(\beta)$와 같음을 확인하라.
3. 몫 $\alpha\beta^{-1}$을 $x + y\sqrt{-6}$ 꼴로 쓰고, 그 노름과 대각합, 그리고 $\iota(\mathbb{Q})$ 위의 최소다항식을 구하라.
:::

:::solution
**1.** [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (1)에 의해 $x + y\sqrt{d}$의 노름은 $x^2 - dy^2$, 대각합은 $2x$이다. 따라서
$$
\begin{aligned}
\operatorname{Nm}_{-6}(\alpha) &= 1 - (-6) \cdot 4 = 25, \\
\operatorname{Tr}_{-6}(\alpha) &= 2, \\
\operatorname{Nm}_{-6}(\beta) &= 9 - (-6) \cdot 1 = 15, \\
\operatorname{Tr}_{-6}(\beta) &= 6
\end{aligned}
$$
이다.

**2.** [[quadratic-field|이차 수체]]의 (2)의 곱셈 식에 $x = 1$, $y = 2$, $u = 3$, $v = -1$을 넣으면 $xu + dyv = 3 + (-6) \cdot 2 \cdot (-1) = 15$이고 $xv + yu = -1 + 6 = 5$이므로
$$
\alpha\beta = 15 + 5\sqrt{-6}
$$
이다. 그 노름은 $225 - (-6) \cdot 25 = 375$이고, $25 \cdot 15 = 375$이다. 이것은 노름과 대각합의 (2)의 (i)이 말하는 것과 같다.

**3.** $\beta \ne 0$이므로 노름과 대각합의 (2)의 (iii)에 의해
$$
\beta^{-1} = \tfrac{1}{15}\,\sigma_{-6}(\beta) = \tfrac{1}{15}(3 + \sqrt{-6})
$$
이다. 여기서 $\sigma_{-6}(\beta) = 3 + \sqrt{-6}$은 [[conjugation-on-quadratic-field|이차 수체의 켤레]]의 정의이다. 곱셈 식으로 $\alpha(3 + \sqrt{-6}) = (3 + (-6) \cdot 2 \cdot 1) + (1 + 2 \cdot 3)\sqrt{-6} = -9 + 7\sqrt{-6}$이므로
$$
\alpha\beta^{-1} = -\tfrac{3}{5} + \tfrac{7}{15}\sqrt{-6}
$$
이다. 노름과 대각합의 (2)의 (i), (iii)에 의해
$$
\begin{aligned}
&\operatorname{Nm}_{-6}(\alpha\beta^{-1}) \\
&\quad = \operatorname{Nm}_{-6}(\alpha)\operatorname{Nm}_{-6}(\beta)^{-1} \\
&\quad = \tfrac{25}{15} = \tfrac{5}{3}
\end{aligned}
$$
이고, (1)로 직접 계산해도 $\frac{9}{25} + 6 \cdot \frac{49}{225} = \frac{81 + 294}{225} = \frac{5}{3}$이다. 대각합은 (1)에 의해 $2 \cdot \bigl(-\frac{3}{5}\bigr) = -\frac{6}{5}$이다. $\sqrt{-6}$의 계수 $\frac{7}{15}$이 $0$이 아니므로 [[minimal-polynomial-in-quadratic-field|이차 수체 원소의 최소다항식]]의 (2)의 (i)에 의해 $\alpha\beta^{-1}$의 최소다항식은
$$
X^2 + \tfrac{6}{5}X + \tfrac{5}{3}
$$
이다(계수는 유리수를 $\iota$로 옮긴 것이다).
:::

:::exercise[노름이 1 인 원소는 몫으로 쓰인다]
$d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $\alpha \in \iota(\mathbb{Q})(\sqrt{d})$라 하자.

1. $\beta \in \iota(\mathbb{Q})(\sqrt{d})$, $\beta \ne 0$이면 $\operatorname{Nm}_d\bigl(\beta\,\sigma_d(\beta)^{-1}\bigr) = 1$임을 보여라.
2. 거꾸로 $\operatorname{Nm}_d(\alpha) = 1$이면 $\alpha = \beta\,\sigma_d(\beta)^{-1}$인 $\beta \ne 0$이 있음을 보여라. ($\alpha \ne -1$이면 $\beta = 1 + \alpha$를, $\alpha = -1$이면 $\beta = \sqrt{d}$를 시험해 보라.)
3. $d = -2$, $\alpha = \frac{1}{3} + \frac{2}{3}\sqrt{-2}$일 때 $\operatorname{Nm}_{-2}(\alpha) = 1$을 확인하고, 2의 방법으로 $\beta$를 구한 뒤 $\beta\,\sigma_{-2}(\beta)^{-1} = \alpha$를 직접 확인하라.
:::

:::solution
**1.** [[conjugation-on-quadratic-field|이차 수체의 켤레]]의 (1)의 (ii)에 의해 $\sigma_d(\beta) \ne 0$이다. [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (2)의 (i)에 의해 $\operatorname{Nm}_d(\sigma_d(\beta)) = \operatorname{Nm}_d(\beta)$이고, (2)의 (ii)에 의해 이 값은 $0$이 아니다. (2)의 (i), (iii)에 의해
$$
\begin{aligned}
&\operatorname{Nm}_d\bigl(\beta\,\sigma_d(\beta)^{-1}\bigr) \\
&\quad = \operatorname{Nm}_d(\beta)\operatorname{Nm}_d(\sigma_d(\beta))^{-1} \\
&\quad = 1
\end{aligned}
$$
이다.

**2.** 노름의 정의에 의해 $\alpha\,\sigma_d(\alpha) = \iota(\operatorname{Nm}_d(\alpha)) = \iota(1) = 1$이다.

$\alpha \ne -1$이라 하고 $\beta = 1 + \alpha$로 두자. 그러면 $\beta \ne 0$이고, 켤레의 (1)의 (i), (iii)에 의해 $\sigma_d(\beta) = 1 + \sigma_d(\alpha)$이다. 따라서
$$
\begin{aligned}
\alpha\,\sigma_d(\beta) &= \alpha + \alpha\,\sigma_d(\alpha) \\
&= \alpha + 1 = \beta
\end{aligned}
$$
이다. 켤레의 (1)의 (ii)에 의해 $\sigma_d(\beta) \ne 0$이므로 양변에 $\sigma_d(\beta)^{-1}$을 곱하면 $\alpha = \beta\,\sigma_d(\beta)^{-1}$이다.

$\alpha = -1$이면 $\beta = \sqrt{d}$로 둔다. [[quadratic-field|이차 수체]]의 (1)의 (ii)에 의해 $\sqrt{d} \ne 0$이고, 켤레의 (1)의 (iii)에 의해 $\sigma_d(\sqrt{d}) = -\sqrt{d}$이므로 $\beta\,\sigma_d(\beta)^{-1} = \sqrt{d}\,(-\sqrt{d})^{-1} = -1 = \alpha$이다.

**3.** 노름과 대각합의 (1)에 의해 $\operatorname{Nm}_{-2}(\alpha) = \frac{1}{9} - (-2) \cdot \frac{4}{9} = \frac{1}{9} + \frac{8}{9} = 1$이다. $\alpha \ne -1$이므로
$$
\beta = 1 + \alpha = \tfrac{4}{3} + \tfrac{2}{3}\sqrt{-2}
$$
이고, $\sigma_{-2}(\beta) = \frac{4}{3} - \frac{2}{3}\sqrt{-2}$이다. 이차 수체의 (2)의 곱셈 식으로
$$
\begin{aligned}
\alpha\,\sigma_{-2}(\beta) &= \Bigl(\tfrac{4}{9} + (-2) \cdot \tfrac{2}{3} \cdot \bigl(-\tfrac{2}{3}\bigr)\Bigr) \\
&\quad + \Bigl(-\tfrac{2}{9} + \tfrac{8}{9}\Bigr)\sqrt{-2} \\
&= \tfrac{4}{3} + \tfrac{2}{3}\sqrt{-2} = \beta
\end{aligned}
$$
이므로 $\beta\,\sigma_{-2}(\beta)^{-1} = \alpha$이다. $\beta$에 $\iota(3)$을 곱한 $4 + 2\sqrt{-2}$로 바꾸어도 몫은 같다.
:::

:::exercise[근이 2 + √7 인 삼차식]
$d = 7$이라 하자. $7$은 $1$이 아닌 제곱 인수가 없는 정수이다. $\alpha = 2 + \sqrt{7}$이고 $g = X^3 - 5X^2 + X + 3 \in \mathbb{Q}[X]$이다.

1. $\alpha$의 최소다항식을 구하고, $\mathbb{Q}[X]$에서 $g$가 그 최소다항식에 대응하는 유리수 계수 다항식으로 나누어떨어짐을 보여라. 이것으로 $g^{\iota}(\alpha) = 0$과 $g^{\iota}(2 - \sqrt{7}) = 0$을 보여라.
2. 일반적으로, $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $\gamma \in \iota(\mathbb{Q})(\sqrt{d})$가 $\iota(\mathbb{Q})$에 속하지 않으며, 차수가 $3$인 $f \in \mathbb{Q}[X]$가 $f^{\iota}(\gamma) = 0$을 만족하면 $f$는 유리수 근을 가짐을 보여라.
:::

:::solution
**1.** [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (1)에 의해 $\operatorname{Tr}_7(\alpha) = 4$, $\operatorname{Nm}_7(\alpha) = 4 - 7 = -3$이다. $\sqrt{7}$의 계수가 $1 \ne 0$이므로 [[minimal-polynomial-in-quadratic-field|이차 수체 원소의 최소다항식]]의 (2)의 (i)에 의해 $\alpha$의 최소다항식은 $h^{\iota}$이고, 여기서
$$
h = X^2 - 4X - 3 \in \mathbb{Q}[X]
$$
이다. $\mathbb{Q}[X]$에서 전개하면
$$
\begin{aligned}
h\,(X - 1) &= X^3 - X^2 - 4X^2 \\
&\quad + 4X - 3X + 3 \\
&= X^3 - 5X^2 + X + 3 = g
\end{aligned}
$$
이므로 $h \mid g$이다. 최소다항식의 (3)에 의해 $g^{\iota}(\alpha) = 0$이고, 같은 (3)의 첫 문장에 의해 $g^{\iota}(\sigma_7(\alpha)) = 0$이다. $\sigma_7(\alpha) = 2 - \sqrt{7}$이다([[conjugation-on-quadratic-field|이차 수체의 켤레]]의 정의). $g$의 셋째 근은 $X - 1$의 근 $1$이다.

**2.** $\gamma = x + y\sqrt{d}$($x, y \in \mathbb{Q}$)로 쓰면 [[quadratic-field|이차 수체]]의 (2)에 의해 $\gamma \notin \iota(\mathbb{Q})$이므로 $y \ne 0$이다. 최소다항식의 설정의 $h = X^2 - \operatorname{Tr}_d(\gamma)X + \operatorname{Nm}_d(\gamma)$에 대하여, 최소다항식의 (3)에 의해 $\mathbb{Q}[X]$에서 $h \mid f$이다. 곧 $f = hq$인 $q \in \mathbb{Q}[X]$가 있다. $f \ne 0$이므로 $q \ne 0$이다.

[[rational-numbers-field|유리수체]]의 (1)에 의해 $\mathbb{Q}$는 $\mathbb{R}$의 부분체이므로 $1$을 포함하는 부분환이고, [[integral-domain|영인자와 정역]]의 (2), (4)에 의해 정역이다. 따라서 [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $3 = \deg f = \deg h + \deg q = 2 + \deg q$이므로 $\deg q = 1$이다. 같은 항목의 (1)에 의해 $q = sX + t$이고 $s \ne 0$인 유리수 $s$, $t$가 있다. $r = -ts^{-1}$로 두면 $r$은 유리수이고 $q(r) = sr + t = 0$이다. [[evaluation-homomorphism|대입 준동형]]의 (2)에 의해
$$
f(r) = h(r)\,q(r) = h(r) \cdot 0 = 0
$$
이므로 $r$은 $f$의 유리수 근이다.

1의 $g$에서는 $q = X - 1$이고 $r = 1$이다.
:::

:::exercise[노름이 같은 두 원소]
$d = 2$라 하자. $2$는 $1$이 아닌 제곱 인수가 없는 정수이다.

1. $\alpha = 3 + \sqrt{2}$와 $\beta = 13 + 9\sqrt{2}$의 노름이 같지만, $\beta$는 $\alpha$와도 $\sigma_2(\alpha)$와도 같지 않음을 보여라.
2. 일반적으로, $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $\alpha, \beta \in \iota(\mathbb{Q})(\sqrt{d})$가 $\operatorname{Nm}_d(\alpha) = \operatorname{Nm}_d(\beta)$이며 $\operatorname{Tr}_d(\alpha) = \operatorname{Tr}_d(\beta)$이면 $\beta = \alpha$이거나 $\beta = \sigma_d(\alpha)$임을 보여라. 1에서 이 결론이 성립하지 않는 것은 어느 가정이 빠졌기 때문인가?
:::

:::solution
**1.** [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (1)에 의해
$$
\begin{aligned}
\operatorname{Nm}_2(\alpha) &= 9 - 2 = 7, \\
\operatorname{Nm}_2(\beta) &= 169 - 2 \cdot 81 = 7
\end{aligned}
$$
이다. [[conjugation-on-quadratic-field|이차 수체의 켤레]]의 정의에 의해 $\sigma_2(\alpha) = 3 - \sqrt{2}$이다. [[quadratic-field|이차 수체]]의 (2)에 의해 원소를 $x + y\sqrt{2}$로 쓰는 유리수 $x$, $y$는 하나뿐인데, $\beta$의 $x = 13$은 $\alpha$와 $\sigma_2(\alpha)$의 $x = 3$과 다르므로 $\beta \ne \alpha$이고 $\beta \ne \sigma_2(\alpha)$이다.

**2.** 노름과 대각합의 (4)에서 $z = \beta$로 두면
$$
\begin{aligned}
&(\beta - \alpha)(\beta - \sigma_d(\alpha)) \\
&\quad = \beta^2 - \operatorname{Tr}_d(\alpha)\,\beta + \operatorname{Nm}_d(\alpha)
\end{aligned}
$$
이다(오른쪽의 유리수는 $\iota$로 옮긴 것이다). 가정에 의해 오른쪽은 $\beta^2 - \operatorname{Tr}_d(\beta)\,\beta + \operatorname{Nm}_d(\beta)$와 같고, 같은 (4)의 마지막 문장을 $\beta$에 쓰면 이것은 $0$이다. $\mathbb{C}$는 체이므로 두 인수 가운데 하나가 $0$이다. 곧 $\beta = \alpha$이거나 $\beta = \sigma_d(\alpha)$이다.

1에서는 $\operatorname{Tr}_2(\alpha) = 6$이고 $\operatorname{Tr}_2(\beta) = 26$이어서 대각합이 같다는 가정이 빠졌다. 노름만으로는 원소가 켤레를 빼고 정해지지 않는다.
:::

:::exercise[d = 3 에서 노름은 −1 이 되지 않는다]
1. $d = 2$이면 $\operatorname{Nm}_2(1 + \sqrt{2}) = -1$임을 확인하라.
2. $d = 3$이면 $\operatorname{Nm}_3(\alpha) = -1$인 $\alpha \in \iota(\mathbb{Q})(\sqrt{3})$가 없음을 보여라. (분모를 없앤 뒤, 분모가 가장 작은 경우를 생각하라.)
:::

:::solution
**1.** [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (1)에 의해 $\operatorname{Nm}_2(1 + \sqrt{2}) = 1 - 2 = -1$이다.

**2.** $\operatorname{Nm}_3(\alpha) = -1$인 $\alpha = x + y\sqrt{3}$($x, y \in \mathbb{Q}$)이 있다고 하자. 노름과 대각합의 (1)에 의해 $x^2 - 3y^2 = -1$이다. [[rational-numbers-field|유리수체]]의 (3)에 의해 $nx$, $ny$가 정수인 자연수 $n$이 있고, $r = nx$, $s = ny$로 두면 양변에 $n^2$을 곱해
$$
r^2 - 3s^2 = -n^2
$$
이다. 따라서 "이 식을 만족하는 정수 $r$, $s$가 있는 자연수 $n$" 전체의 집합은 공집합이 아니고, [[well-ordering-principle|정렬 원리]]의 (2)에 의해 그 최소 원소 $n_0$이 있다. $r^2 - 3s^2 = -n_0^2$인 정수 $r$, $s$를 고정하면 $r^2 + n_0^2 = 3s^2$이다.

정수 $t$를 [[division-theorem|나눗셈 정리]]로 $t = 3q + e$($q$는 정수, $e \in \{0, 1, 2\}$)로 쓰면 $t^2 = 3(3q^2 + 2qe) + e^2$이고 $e^2 \in \{0, 1, 4\}$이다. $r$, $n_0$에서 이렇게 얻은 나머지를 $e_1$, $e_2$라 하면 $r^2 + n_0^2$은 $3$의 배수에 $e_1^2 + e_2^2$을 더한 것이고, $r^2 + n_0^2 = 3s^2$이므로 $e_1^2 + e_2^2$도 $3$의 배수이다. $e_1^2 + e_2^2$은 $0, 1, 2, 4, 5, 8$ 가운데 하나이고 이 가운데 $3$의 배수는 $0$뿐이므로 $e_1 = e_2 = 0$이다. 곧 $r = 3r'$, $n_0 = 3n'$인 정수 $r'$, $n'$이 있고, $n_0 > 0$이므로 $n'$은 자연수이다.

이것을 넣으면 $9r'^2 + 9n'^2 = 3s^2$, 곧 $s^2 = 3(r'^2 + n'^2)$이다. $3$은 소수이므로 [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $3 \mid s$이고, $s = 3s'$으로 쓰면 $9r'^2 - 27s'^2 = -9n'^2$, 곧
$$
r'^2 - 3s'^2 = -n'^2
$$
이다. 그런데 $n' < 3n' = n_0$이므로 $n_0$이 최소 원소라는 것과 어긋난다. 따라서 그런 $\alpha$는 없다.

1과 함께 보면, 노름이 $-1$인 원소가 있는지는 $d$에 따라 달라진다.
:::
