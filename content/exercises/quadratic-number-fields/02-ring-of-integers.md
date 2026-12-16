---
written_by: Claude
status: reviewed
sources:
  - ref: stein-algebraic-number-theory
    loc: "20장 Exercises, 연습문제 4 (p.201) — 문제 'd = 29 에서 정수환의 원소 가리기'는 출처가 (1 + √5)/2 와 (2 + √5)/2 가 대수적 정수인지 묻는 것과 같은 종류이고, d 와 원소를 바꾸고 좌표와 노름의 식을 더했다"
  - ref: stein-algebraic-number-theory
    loc: "20장 Exercises, 연습문제 7 (p.202) — 문제 '3√7 이 생성하는 부분환'의 부분환은 출처 (c)의 Z[17i] 처럼 정수환 안의 지표가 유한한 부분환이다"
added: 2026-12-16
---

:::exercise[d = 29 에서 정수환의 원소 가리기]
$d = 29$라 하자. $29$는 $1$이 아닌 제곱 인수가 없는 정수이고 $29 = 4 \cdot 7 + 1$이다. 다음 네 수 각각이 $\mathcal{O}_{29}$에 드는지 가리고, 드는 것은 표준 정수 기저 $\mathcal{E}_{29}$에 대한 좌표벡터와 노름, 대각합을 구하라.
$$
\begin{aligned}
&\tfrac{3}{2} + \tfrac{1}{2}\sqrt{29}, \quad \tfrac{1}{3} + \tfrac{1}{3}\sqrt{29}, \\
&\tfrac{1}{2} + 2\sqrt{29}, \quad \tfrac{7}{2} + \tfrac{3}{2}\sqrt{29}
\end{aligned}
$$
:::

:::solution
$29 \equiv 1 \pmod 4$이므로 [[integral-basis-of-quadratic-field|이차 수체의 정수환의 꼴]]의 (1)의 (ii)로 가린다. $x + y\sqrt{29}$가 $\mathcal{O}_{29}$에 드는 것은 정확히 $2x$, $2y$가 정수이고 $2x - 2y$가 짝수일 때이다. $k = \frac{29 - 1}{4} = 7$이다.

- $\frac{3}{2} + \frac{1}{2}\sqrt{29}$: $2x = 3$, $2y = 1$이고 $3 - 1 = 2$가 짝수이므로 $\mathcal{O}_{29}$에 든다. 정수환의 꼴의 (2)의 (ii)에 의해 $m + n \cdot \frac{1 + \sqrt{29}}{2} = \bigl(m + \frac{n}{2}\bigr) + \frac{n}{2}\sqrt{29}$이므로 $n = 2y = 1$, $m = x - y = 1$이고 좌표벡터는 $(1, 1)$이다. [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (3)의 (ii)에 의해 노름은 $m^2 + mn - kn^2 = 1 + 1 - 7 = -5$, 대각합은 $2m + n = 3$이다. [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (1)로 계산해도 $\frac{9 - 29}{4} = -5$, $2 \cdot \frac{3}{2} = 3$이다.
- $\frac{1}{3} + \frac{1}{3}\sqrt{29}$: $2x = \frac{2}{3}$이 정수가 아니므로 정수환의 꼴의 (1)의 (iii)에 의해 $\mathcal{O}_{29}$에 들지 않는다.
- $\frac{1}{2} + 2\sqrt{29}$: $2x = 1$, $2y = 4$는 정수이지만 $1 - 4 = -3$이 짝수가 아니므로 들지 않는다. 노름이 $\frac{1}{4} - 29 \cdot 4 = -\frac{463}{4}$으로 정수가 아니라는 것으로도 알 수 있다([[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 (4)).
- $\frac{7}{2} + \frac{3}{2}\sqrt{29}$: $2x = 7$, $2y = 3$이고 $7 - 3 = 4$가 짝수이므로 든다. $n = 3$, $m = \frac{7}{2} - \frac{3}{2} = 2$이고 좌표벡터는 $(2, 3)$이다. 노름은 $4 + 6 - 7 \cdot 9 = -53$, 대각합은 $2 \cdot 2 + 3 = 7$이다. 직접 계산해도 $\frac{49 - 29 \cdot 9}{4} = \frac{-212}{4} = -53$이다.
:::

:::exercise[절댓값이 작은 판별식]
1. $|\Delta_d| \le 12$인 $1$이 아닌 제곱 인수가 없는 정수 $d$를 모두 찾고, 각각의 $\Delta_d$를 구하라.
2. $0$이 아니고 절댓값이 $12$ 이하이며 $4$로 나눈 나머지가 $0$이거나 $1$인 정수 가운데, 어떤 $d$의 $\Delta_d$도 아닌 것을 모두 찾아라. [[discriminant-of-quadratic-field|이차 수체의 판별식]]의 (1)의 역은 성립하는가?
:::

:::solution
**1.** [[discriminant-of-quadratic-field|이차 수체의 판별식]]의 정의로 두 경우를 나눈다.

- $d \equiv 1 \pmod 4$이면 $\Delta_d = d$이므로 $|d| \le 12$이다. 이 범위에서 $4$로 나눈 나머지가 $1$인 정수는 $-11, -7, -3, 1, 5, 9$이고, $1$은 빼며 $9 = 3^2$은 제곱 인수가 있다. $-11$, $-7$, $-3$, $5$는 $2^2 = 4$로도 $3^2 = 9$로도 나누어떨어지지 않으므로 [[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]의 정의에 의해 $1$이 아닌 제곱 인수가 없는 정수이다(절댓값이 $11$ 이하이므로 $4^2$ 이상의 제곱은 나눌 수 없다). 따라서 $d = -11, -7, -3, 5$이고 $\Delta_d = d$이다.
- $d \equiv 2$이거나 $d \equiv 3 \pmod 4$이면 $\Delta_d = 4d$이므로 $|d| \le 3$이다. $-3, -2, -1, 2, 3$ 가운데 $4$로 나눈 나머지가 $2$이거나 $3$인 것은 $-2 = 4 \cdot (-1) + 2$, $-1 = 4 \cdot (-1) + 3$, $2$, $3$이고, $-3 = 4 \cdot (-1) + 1$은 앞의 경우이다. 따라서 $d = -2, -1, 2, 3$이고 $\Delta_d = -8, -4, 8, 12$이다.

모두 여덟 개이고, 판별식은 $-11, -8, -7, -4, -3, 5, 8, 12$이다.

**2.** 범위 안에서 $4$로 나눈 나머지가 $0$이거나 $1$인 $0$이 아닌 정수는
$$
\begin{gathered}
-12, -11, -8, -7, -4, -3, \\
1, 4, 5, 8, 9, 12
\end{gathered}
$$
이다. 1에 의해 $|\Delta_d| \le 12$인 판별식은 1의 여덟 개뿐이므로, 판별식이 아닌 것은 $-12$, $1$, $4$, $9$이다. 예컨대 $\Delta_d = -12$라면 $d \equiv 1 \pmod 4$일 때 $d = -12$인데 $-12$는 $4$로 나눈 나머지가 $0$이고, $d \equiv 2, 3 \pmod 4$일 때 $d = -3$인데 $-3 \equiv 1 \pmod 4$이어서 어느 쪽도 맞지 않는다. 따라서 판별식의 (1)의 역, 곧 "$4$로 나눈 나머지가 $0$이거나 $1$인 $0$이 아닌 정수는 판별식이다"는 성립하지 않는다.
:::

:::exercise[정수환의 원소의 최소다항식의 판별식]
$d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $\alpha \in \mathcal{O}_d$의 좌표벡터가 $[\alpha]_{\mathcal{E}_d} = (m, n)$이라 하자.

1. $\operatorname{Tr}_d(\alpha)^2 - 4\operatorname{Nm}_d(\alpha) = \Delta_d\,n^2$임을 보여라.
2. $\alpha \notin \iota(\mathbb{Z})$이면 $\operatorname{Tr}_d(\alpha)^2 - 4\operatorname{Nm}_d(\alpha)$는 어떤 정수의 제곱도 아님을 보여라.
3. $d = -19$, $\alpha = 2 + 3 \cdot \frac{1 + \sqrt{-19}}{2}$에서 1을 확인하라.
:::

:::solution
**1.** [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (3)으로 두 경우를 나눈다.

- $d \equiv 2$이거나 $d \equiv 3 \pmod 4$이면 (3)의 (i)에 의해 $\operatorname{Tr}_d(\alpha) = 2m$, $\operatorname{Nm}_d(\alpha) = m^2 - dn^2$이므로 $4m^2 - 4m^2 + 4dn^2 = 4d\,n^2 = \Delta_d\,n^2$이다.
- $d \equiv 1 \pmod 4$이고 $k = \frac{d - 1}{4}$이면 (3)의 (ii)에 의해 $\operatorname{Tr}_d(\alpha) = 2m + n$, $\operatorname{Nm}_d(\alpha) = m^2 + mn - kn^2$이므로
$$
\begin{aligned}
&(2m + n)^2 - 4(m^2 + mn - kn^2) \\
&\quad = n^2 + 4kn^2 \\
&\quad = (1 + 4k)\,n^2 = d\,n^2
\end{aligned}
$$
이고, $\Delta_d = d$이다([[discriminant-of-quadratic-field|이차 수체의 판별식]]의 정의).

**2.** $n = 0$이면 $\alpha = \iota(m) \in \iota(\mathbb{Z})$이므로, $\alpha \notin \iota(\mathbb{Z})$이면 $n \ne 0$이다. $\Delta_d n^2 = t^2$인 정수 $t$가 있다고 하자.

$t = 0$이면 $\Delta_d n^2 = 0$인데 판별식의 (1)에 의해 $\Delta_d \ne 0$이고 $n \ne 0$이므로 어긋난다. 따라서 $t \ne 0$이고, $0$이 아닌 유리수 $q = n t^{-1}$에 대하여 $1 = \Delta_d\, q^2$이다. $d \equiv 1 \pmod 4$이면 $\Delta_d = d$이므로 $1 = d q^2$이고, $d \equiv 2, 3 \pmod 4$이면 $1 = d(2q)^2$이다. $1$과 $d$는 제곱 인수가 없는 정수이고 $q$와 $2q$는 $0$이 아니므로, [[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]의 (1)의 (iii)과 (5)에 의해 $1 = d$인데, $d \ne 1$이므로 어긋난다. 따라서 그런 $t$는 없다.

**3.** $-19 = 4 \cdot (-5) + 1$이므로 $k = -5$, $\Delta_{-19} = -19$이고 $(m, n) = (2, 3)$이다. 정수 기저의 (3)의 (ii)에 의해 $\operatorname{Tr}_{-19}(\alpha) = 7$, $\operatorname{Nm}_{-19}(\alpha) = 4 + 6 + 5 \cdot 9 = 55$이고, $7^2 - 4 \cdot 55 = 49 - 220 = -171 = -19 \cdot 9$이다.
:::

:::exercise[곱셈의 행렬은 곱을 곱으로 보낸다]
$d$가 $1$이 아닌 제곱 인수가 없는 정수이고, $\alpha \in \mathcal{O}_d$마다 $A_\alpha$는 [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (4)의 행렬이라 하자.

1. $\alpha, \beta \in \mathcal{O}_d$이면 $A_{\alpha\beta} = A_\alpha A_\beta$이고 $A_{\alpha + \beta} = A_\alpha + A_\beta$임을 보여라.
2. $d = -19$, $\theta = \frac{1 + \sqrt{-19}}{2}$라 하자. $A_\theta$와 $A_\theta A_\theta$를 구하고, 이것이 $A_{\theta^2}$와 같음을 $\theta^2$의 좌표벡터를 따로 구해 확인하라.
3. 2에서 $\theta^3$의 좌표벡터와 $A_{\theta^3}$을 구하고, $\det A_{\theta^3} = \operatorname{Nm}_{-19}(\theta)^3$을 확인하라.
:::

:::solution
**1.** 행렬의 곱과 열은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것이다. $\gamma \in \mathcal{O}_d$라 하자. [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (4)의 (i)를 세 번 쓰고 환 위의 행렬의 곱과 전치의 (3)(결합법칙)을 쓰면
$$
\begin{aligned}
A_{\alpha\beta}[\gamma]_{\mathcal{E}_d} &= [\alpha\beta\gamma]_{\mathcal{E}_d} \\
&= A_\alpha[\beta\gamma]_{\mathcal{E}_d} \\
&= A_\alpha\bigl(A_\beta[\gamma]_{\mathcal{E}_d}\bigr) \\
&= (A_\alpha A_\beta)[\gamma]_{\mathcal{E}_d}
\end{aligned}
$$
이다. 정수 기저의 (2)에 의해 모든 $(u, v) \in \mathbb{Z}^2$는 어떤 $\gamma$의 좌표벡터이므로(첫째 항의 $u$배와 둘째 항의 $v$배의 합), 모든 $x \in \mathbb{Z}^2$에서 $A_{\alpha\beta}x = (A_\alpha A_\beta)x$이다. 환 위의 행렬의 곱과 전치의 (2)에 의해 $A_{\alpha\beta} = A_\alpha A_\beta$이다.

합은 정의에서 바로 나온다. $[\alpha]_{\mathcal{E}_d} = (m, n)$, $[\beta]_{\mathcal{E}_d} = (m', n')$이면 정수 기저의 (2)에 의해 $[\alpha + \beta]_{\mathcal{E}_d} = (m + m', n + n')$이고, (4)의 두 행렬의 성분은 $m$, $n$의 일차식이므로 $A_{\alpha + \beta}$의 성분은 $A_\alpha$와 $A_\beta$의 성분의 합이다.

**2.** $-19 = 4 \cdot (-5) + 1$이므로 $k = -5$이고, $\theta$는 $\mathcal{E}_{-19}$의 둘째 항이어서 좌표벡터는 $(0, 1)$이다. (4)의 식에 의해
$$
\begin{gathered}
A_\theta = \begin{pmatrix} 0 & -5 \\ 1 & 1 \end{pmatrix}, \\
A_\theta A_\theta = \begin{pmatrix} -5 & -5 \\ 1 & -4 \end{pmatrix}
\end{gathered}
$$
이다. 한편 [[integral-basis-of-quadratic-field|이차 수체의 정수환의 꼴]]의 (3)에 의해 $\theta^2 = \theta + \iota(k) = -5 + \theta$이므로 $[\theta^2]_{\mathcal{E}_{-19}} = (-5, 1)$이고
$$
\begin{aligned}
A_{\theta^2} &= \begin{pmatrix} -5 & -5 \cdot 1 \\ 1 & -5 + 1 \end{pmatrix} \\
&= \begin{pmatrix} -5 & -5 \\ 1 & -4 \end{pmatrix}
\end{aligned}
$$
이다. 두 행렬은 같다.

**3.** 정수 기저의 (4)의 (i)에 의해 $[\theta^3]_{\mathcal{E}_{-19}} = A_\theta(-5, 1) = (0 - 5,\ -5 + 1) = (-5, -4)$이다. 곧 $\theta^3 = -5 - 4\theta$이다. (4)의 식에 의해
$$
\begin{aligned}
A_{\theta^3} &= \begin{pmatrix} -5 & (-5)(-4) \\ -4 & -5 - 4 \end{pmatrix} \\
&= \begin{pmatrix} -5 & 20 \\ -4 & -9 \end{pmatrix}
\end{aligned}
$$
이고, 1에 의해 이것은 $A_\theta A_{\theta^2}$와도 같다. $\det A_{\theta^3} = 45 + 80 = 125$이다. 정수환의 꼴의 (3)에 의해 $\operatorname{Nm}_{-19}(\theta) = -k = 5$이고 $5^3 = 125$이다. 이것은 정수 기저의 (4)의 (ii)와 [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (2)의 (iv)가 함께 말하는 것과 같다.
:::

:::exercise[3√7 이 생성하는 부분환]
$d = 7$이라 하고
$$
R = \{m + 3n\sqrt{7} : m, n \in \mathbb{Z}\}
$$
로 두자.

1. $R$은 $1$을 포함하는 $\mathcal{O}_7$의 부분환임을 보여라.
2. $\sqrt{7}$의 노름과 대각합은 정수이지만 $\sqrt{7} \notin R$임을 보여라. [[integrality-by-norm-and-trace|노름과 대각합에 의한 정수환의 판정]]의 (1)에서 $\mathcal{O}_7$을 $R$로 바꾼 명제는 성립하는가?
3. 덧셈군 $(\mathcal{O}_7, +)$에서 $R$의 잉여류는 $R$, $\sqrt{7} + R$, $\iota(2)\sqrt{7} + R$의 세 개이고 서로 다름을 보여라.
:::

:::solution
$7 = 4 + 3$이므로 $7 \equiv 3 \pmod 4$이고, [[integral-basis-of-quadratic-field|이차 수체의 정수환의 꼴]]의 (2)의 (i)에 의해 $\mathcal{O}_7 = \{m + n\sqrt{7} : m, n \in \mathbb{Z}\}$이며, 같은 (2)의 (iii)에 의해 그 각 원소의 정수 $m$, $n$은 하나뿐이다.

**1.** $R \subseteq \mathcal{O}_7$이고 $1 = 1 + 3 \cdot 0 \cdot \sqrt{7} \in R$이다. 정수 $m$, $n$, $m'$, $n'$에 대하여 [[quadratic-field|이차 수체]]의 (2)에 의해
$$
\begin{aligned}
&(m + 3n\sqrt{7}) - (m' + 3n'\sqrt{7}) \\
&\quad = (m - m') + 3(n - n')\sqrt{7}, \\
&(m + 3n\sqrt{7})(m' + 3n'\sqrt{7}) \\
&\quad = (mm' + 63nn') \\
&\qquad + 3(mn' + nm')\sqrt{7}
\end{aligned}
$$
이므로 $R$은 차와 곱에 닫혀 있다. 따라서 $R$은 $1$을 포함하는 $\mathcal{O}_7$의 부분환이다.

**2.** [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (1)에 의해 $\operatorname{Nm}_7(\sqrt{7}) = -7$, $\operatorname{Tr}_7(\sqrt{7}) = 0$이다. $\sqrt{7} \in R$이라면 $\sqrt{7} = m + 3n\sqrt{7}$인 정수 $m$, $n$이 있고, 좌표가 하나뿐이므로 $m = 0$, $3n = 1$인데 $3n = 1$인 정수 $n$은 없다. 따라서 $\sqrt{7} \notin R$이다. 그러므로 [[integrality-by-norm-and-trace|노름과 대각합에 의한 정수환의 판정]]의 (1)에서 $\mathcal{O}_7$을 $R$로 바꾼 명제, 곧 "노름과 대각합이 정수이면 $R$에 든다"는 성립하지 않는다. 노름과 대각합이 정수라는 것은 $\mathcal{O}_7$에 드는지를 가릴 뿐이다.

**3.** $R$은 부분환이므로 덧셈군 $(\mathcal{O}_7, +)$의 부분군이다. $\alpha = m + n\sqrt{7} \in \mathcal{O}_7$이라 하자. [[division-theorem|나눗셈 정리]]로 $n = 3q + e$($e \in \{0, 1, 2\}$)로 쓰면
$$
\alpha - \iota(e)\sqrt{7} = m + 3q\sqrt{7} \in R
$$
이므로 $\alpha$는 $\iota(e)\sqrt{7} + R$에 든다. 거꾸로 $e, e' \in \{0, 1, 2\}$이고 $\iota(e)\sqrt{7} + R = \iota(e')\sqrt{7} + R$이면 $\iota(e - e')\sqrt{7} \in R$이므로, 좌표가 하나뿐이라는 것에 의해 $e - e' = 3n$인 정수 $n$이 있다. $|e - e'| \le 2$이므로 $e = e'$이다. 따라서 잉여류는 정확히 세 개이다.
:::
