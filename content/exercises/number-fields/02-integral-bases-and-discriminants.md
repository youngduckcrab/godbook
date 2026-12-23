---
written_by: Claude
status: reviewed
sources:
  - ref: chen-napkin
    loc: "Problems, alg-NT/discriminant.tex:74 — 문제 '차수와 판별식의 부호로 유형 좁히기'와 같은 발상(판별식의 부호로 실수가 아닌 매장의 쌍의 개수의 짝홀을 읽는다)"
  - ref: stein-algebraic-number-theory
    loc: "20장 Exercises, 연습문제 19 (c) (p.203) — 문제 'X³ + X + 1 의 근을 붙인 체의 정수 기저'와 같은 종류(차수가 3인 수체의 정수환을 구한다)"
added: 2026-12-23
---

:::exercise[X³ + X + 1 의 근을 붙인 체의 정수 기저]
$g = X^3 + X + 1$이고 복소수 $\gamma$가 $g^{\iota}$의 근이며 $K = \iota(\mathbb{Q})(\gamma)$라 하자. 정수를 복소수 자리에 쓴 것은 $\iota$로 옮긴 수이다.

1. $1, \gamma, \gamma^2$은 $K$의 정수 기저이고 $\Delta_K = -31$임을 보여라.
2. 정수 $b$, $c$에 대하여 $\delta = b\gamma + c\gamma^2$이라 하자. $b$, $c$가 모두 $0$은 아닐 때
   $$
   [\mathcal{O}_K : \iota(\mathbb{Z})[\delta]] = |b^3 + bc^2 + c^3|
   $$
   임을 보여라.
3. $\iota(\mathbb{Z})[\gamma^2] = \mathcal{O}_K$임을 보이고, $\operatorname{disc}_K(1, \gamma + \gamma^2, (\gamma + \gamma^2)^2)$을 구하여라.
:::

:::solution
**1.** $g$의 유리수 근은 [[gauss-lemma|가우스 보조정리]]의 (3)에 의해 $1$이나 $-1$인데 $g(1) = 3$, $g(-1) = -1$이므로 근이 없다. 차수가 $3$이므로 [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 $g$는 $\mathbb{Q}$ 위에서 기약이고, $K$는 차수가 $3$인 수체이며 $\gamma$는 $\mathcal{O}_K$에 속하는 원시원이다. [[discriminant-of-a-power-basis|거듭제곱 기저의 판별식]]의 (5)의 (iii)에 의해
$$
\operatorname{disc}_K(1, \gamma, \gamma^2) = -4 - 27 = -31
$$
이다. $31$은 소수이므로 제곱 인수가 없고, [[discriminant-and-index|판별식과 지표]]의 (3)에 의해 $1, \gamma, \gamma^2$은 정수 기저이며 $\Delta_K = -31$이다.

**2.** $\gamma^3 = -\gamma - 1$, $\gamma^4 = -\gamma^2 - \gamma$이므로
$$
\begin{aligned}
\delta^2 &= b^2\gamma^2 + 2bc\gamma^3 + c^2\gamma^4 \\
&= -2bc - (2bc + c^2)\gamma \\
&\quad + (b^2 - c^2)\gamma^2
\end{aligned}
$$
이다. $1, \delta, \delta^2$을 $1, \gamma, \gamma^2$으로 쓴 계수를 열로 하는 행렬의 행렬식은
$$
\begin{aligned}
&\det \begin{pmatrix} 1 & 0 & -2bc \\ 0 & b & -2bc - c^2 \\ 0 & c & b^2 - c^2 \end{pmatrix} \\
&\quad = b(b^2 - c^2) + c(2bc + c^2) \\
&\quad = b^3 + bc^2 + c^3
\end{aligned}
$$
이다. 이 값이 $0$이 아님을 보인다. $c = 0$이면 $b \ne 0$이고 값은 $b^3$이다. $c \ne 0$이면 값은 $c^3 g\bigl(\frac{b}{c}\bigr)$이고, $g$에는 유리수 근이 없으므로 $0$이 아니다. 따라서 판별식과 지표의 (1)에 의해 $1, \delta, \delta^2$은 $K$의 기저이고, $\mathcal{O}_K = \operatorname{span}_{\mathbb{Z}}(1, \gamma, \gamma^2)$에서 $\iota(\mathbb{Z})[\delta] = \operatorname{span}_{\mathbb{Z}}(1, \delta, \delta^2)$의 지표는 이 행렬식의 절댓값이다.

**3.** $\delta = \gamma^2$이면 $b = 0$, $c = 1$이고 지표는 $1$이므로 $\iota(\mathbb{Z})[\gamma^2] = \mathcal{O}_K$이다. $\delta = \gamma + \gamma^2$이면 $b = c = 1$이고 지표는 $3$이므로, 판별식과 지표의 (2)의 (i)에 의해 판별식은 $3^2 \cdot (-31) = -279$이다.
:::

:::exercise[X³ + 2X − 2 의 근을 붙인 체의 판별식]
복소수 $\gamma$가 $X^3 + 2X - 2$를 옮긴 다항식의 근이고 $K = \iota(\mathbb{Q})(\gamma)$라 하자.

1. $\operatorname{disc}_K(1, \gamma, \gamma^2) = -140$이다. 이것만으로 $[\mathcal{O}_K : \iota(\mathbb{Z})[\gamma]]$로 가능한 값을 좁혀라.
2. $1, \gamma, \gamma^2$이 정수 기저임을 보여라.
3. $\mathcal{O}_K$의 원소로 된 $K$의 기저 $a_1, a_2, a_3$의 판별식으로 $-560$과 $-280$이 나올 수 있는가?
:::

:::solution
**1.** 이 값은 $-4 \cdot 2^3 - 27 \cdot 2^2 = -140$이다([[discriminant-of-a-power-basis|거듭제곱 기저의 판별식]]의 (5)의 (iii)). 지표를 $m$이라 하면 [[discriminant-and-index|판별식과 지표]]의 (2)의 (i)에 의해 $-140 = m^2 \Delta_K$이다. $140 = 2^2 \cdot 5 \cdot 7$이므로 $m^2 \mid 140$인 자연수 $m$은 $1$과 $2$뿐이다.

**2.** $X^3 + 2X - 2$의 최고차계수가 아닌 계수는 모두 $2$의 배수이고 상수항은 $2^2$의 배수가 아니다. [[integral-basis-of-cubic-fields|삼차체의 정수 기저]]의 (1)에 의해 $2 \nmid m$이다. 따라서 $m = 1$이고, 판별식과 지표의 (2)의 (ii)에 의해 $1, \gamma, \gamma^2$은 정수 기저이다. $\Delta_K = -140$이다.

**3.** [[discriminant-of-a-number-field|수체의 판별식]]의 (3)에 의해 그런 기저의 판별식은 $\Delta_K = -140$에 정수의 제곱을 곱한 것이다. $-560 = 2^2 \cdot (-140)$이고, 실제로 $1, \gamma, \iota(2)\gamma^2$의 판별식이 이 값이다. $-280 = 2 \cdot (-140)$이고 $2$는 정수의 제곱이 아니므로 $-280$은 나올 수 없다.
:::

:::exercise[12의 세제곱근을 붙인 체의 정수 기저]
$\gamma = \iota(\sqrt[3]{12})$이고 $K = \iota(\mathbb{Q})(\gamma)$이며 $\delta = \iota\bigl(\frac{1}{2}\bigr)\gamma^2$이라 하자. 정수를 복소수 자리에 쓴 것은 $\iota$로 옮긴 수이다.

1. $\delta^3 = 18$, $\gamma\delta = 6$, $\delta^2 = 3\gamma$임을 확인하고, $1, \gamma, \gamma^2$은 $K$의 기저이지만 정수 기저가 아님을 보여라.
2. $A = \operatorname{span}_{\mathbb{Z}}(1, \gamma, \delta)$라 하자. $\operatorname{disc}_K(1, \gamma, \delta)$를 구하고, $[\mathcal{O}_K : A]$가 $2$로도 $3$으로도 나누어떨어지지 않음을 보여라.
3. $\mathcal{O}_K$와 $\Delta_K$를 구하여라.
:::

:::solution
**1.** $\gamma^3 = 12$이므로
$$
\begin{aligned}
\delta^3 &= \iota\Bigl(\frac{1}{8}\Bigr)\gamma^6 = \iota\Bigl(\frac{144}{8}\Bigr) = 18, \\
\gamma\delta &= \iota\Bigl(\frac{1}{2}\Bigr)\gamma^3 = 6, \\
\delta^2 &= \iota\Bigl(\frac{1}{4}\Bigr)\gamma^4 = 3\gamma
\end{aligned}
$$
이다. $X^3 - 12$의 최고차계수가 아닌 계수는 모두 $3$의 배수이고 $9 \nmid 12$이므로 [[integral-basis-of-cubic-fields|삼차체의 정수 기저]]의 (1)을 $p = 3$으로 쓸 수 있다. $K$는 차수가 $3$인 수체이고 $\gamma$는 원시원이므로 $1, \gamma, \gamma^2$은 $K$의 기저이다. $\delta$는 $X^3 - 18$을 옮긴 다항식의 근이므로 $\mathcal{O}_K$에 속하지만, $\gamma^2$의 계수가 $\frac{1}{2}$이므로 $1, \gamma, \gamma^2$의 정수 계수 일차결합이 아니다. 따라서 이 기저는 정수 기저가 아니다.

**2.** [[discriminant-of-a-power-basis|거듭제곱 기저의 판별식]]의 (5)의 (iii)에 의해 $\operatorname{disc}_K(1, \gamma, \gamma^2) = -27 \cdot 144 = -3888$이다. 셋째 항에 $\frac{1}{2}$을 곱하면 [[discriminant-of-a-basis|수체의 원소의 열의 판별식]]의 (2)의 (i)에 의해
$$
\operatorname{disc}_K(1, \gamma, \delta) = \frac{-3888}{4} = -972
$$
이다. $972 = 2^2 \cdot 3^5$이다.

$\iota(\mathbb{Z})[\gamma] \subseteq A \subseteq \mathcal{O}_K$이므로 $[\mathcal{O}_K : A]$는 $[\mathcal{O}_K : \iota(\mathbb{Z})[\gamma]]$를 나눈다. 삼차체의 정수 기저의 (1)을 $X^3 - 12$와 $p = 3$에 쓰면 뒤의 지표는 $3$의 배수가 아니므로 $3 \nmid [\mathcal{O}_K : A]$이다.

$\gamma = \iota\bigl(\frac{1}{3}\bigr)\delta^2$이므로 $\delta$도 원시원이고, $\delta^2 = 3\gamma$이므로 $\iota(\mathbb{Z})[\delta] = \operatorname{span}_{\mathbb{Z}}(1, \delta, 3\gamma) \subseteq A$이다. $X^3 - 18$의 최고차계수가 아닌 계수는 모두 $2$의 배수이고 $4 \nmid 18$이므로, 같은 (1)을 $p = 2$로 쓰면 $2 \nmid [\mathcal{O}_K : \iota(\mathbb{Z})[\delta]]$이다. $[\mathcal{O}_K : A]$는 이 지표를 나누므로 $2 \nmid [\mathcal{O}_K : A]$이다.

**3.** $m = [\mathcal{O}_K : A]$라 하자. [[discriminant-and-index|판별식과 지표]]의 (3)에 의해 $m$을 나누는 소수 $p$는 $p^2 \mid 972$를 만족하므로 $2$나 $3$이다. 2에 의해 그런 소수가 없으므로 $m = 1$이다. 따라서
$$
\begin{aligned}
\mathcal{O}_K = \{&\iota(x) + \iota(y\sqrt[3]{12}) \\
&+ \iota(z\sqrt[3]{18}) : x, y, z \in \mathbb{Z}\}
\end{aligned}
$$
이고 $\Delta_K = -972$이다.
:::

:::exercise[차수와 판별식의 부호로 유형 좁히기]
$K$가 차수가 $n$인 수체라 하자.

1. $n = 4$이고 $\Delta_K < 0$이면 매장의 유형은 $(2, 1)$임을 보여라.
2. $n = 5$이고 $\Delta_K > 0$일 때 가능한 유형을 모두 구하여라.
3. 복소수 $\gamma$가 $X^5 - 10X + 5$를 옮긴 다항식의 근이고 $K = \iota(\mathbb{Q})(\gamma)$일 때, $K$의 차수와 유형, $\Delta_K$의 부호를 구하여라. 판별식의 값은 셈하지 않아도 된다.
:::

:::solution
유형을 $(r, s)$라 하면 [[signature-of-a-number-field|매장의 유형과 판별식의 부호]]의 (1)의 (i)에 의해 $n = r + 2s$이고, (3)에 의해 $\Delta_K$는 $s$가 짝수이면 양수, 홀수이면 음수이다.

**1.** $s$는 홀수이고 $2s \le 4$이므로 $s = 1$이고 $r = 2$이다.

**2.** $s$는 짝수이고 $2s \le 5$이므로 $s = 0$이거나 $s = 2$이다. 따라서 가능한 유형은 $(5, 0)$과 $(1, 2)$이다.

**3.** $h = X^5 - 10X + 5$의 최고차계수가 아닌 계수는 모두 $5$의 배수이고 $25 \nmid 5$이다. [[eisenstein-criterion|아이젠슈타인 판정법]]의 (1)에 의해 $h$는 $\mathbb{Q}$ 위에서 기약이고 $K$의 차수는 $5$이다.
$$
\begin{aligned}
&h(-2) = -7, & &h(0) = 5, \\
&h(1) = -4, & &h(2) = 17
\end{aligned}
$$
이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 $h$는 서로 다른 실근을 적어도 셋 갖는다. 같은 항목의 (2)에 의해 $r$은 $h$의 실근의 개수이므로 $r \ge 3$이고, $5 = r + 2s$에서 $r$은 $3$이거나 $5$이다.

$r = 5$라 하자. 그러면 다섯 근 $\iota(a_1), \dots, \iota(a_5)$가 모두 실수를 옮긴 수이다. [[roots-and-coefficients|근과 계수의 관계]]의 (2)에 의해 $X^4$과 $X^3$의 계수 $0$에서 근의 합도, 근을 둘씩 곱한 것의 합도 $0$이다. 따라서 $a_1^2 + \cdots + a_5^2 = 0^2 - 2 \cdot 0 = 0$이고 모든 $a_k$가 $0$이다. 그런데 $h(0) = 5$이므로 모순이다.

그러므로 유형은 $(3, 1)$이고, $s = 1$이 홀수이므로 $\Delta_K < 0$이다.
:::

:::exercise[판별식이 음수인 삼차체의 세 매장의 상]
$K$가 차수가 $3$이고 $\Delta_K < 0$인 수체라 하자. $K$의 세 매장을 $\sigma_1, \sigma_2, \sigma_3$이라 한다.

1. $\sigma_1(K), \sigma_2(K), \sigma_3(K)$는 서로 다른 세 수체이고 판별식이 모두 $\Delta_K$임을 보여라.
2. 판별식이 $-31$인 차수 $3$인 수체가 적어도 셋 있음을 보여라.
3. $\Delta_K > 0$일 때는 1의 앞부분이 거짓일 수 있음을, $X^3 - 3X + 1$의 근 $\gamma$를 붙인 체에서 $\gamma^2 - \iota(2)$를 살펴 보여라.
:::

:::solution
**1.** [[embeddings-of-a-number-field|수체의 매장]]의 (6)의 (i)과 [[discriminant-of-a-number-field|수체의 판별식]]의 (5)에 의해 세 상은 차수가 $3$인 수체이고 판별식은 모두 $\Delta_K$이다.

$\Delta_K < 0$이므로 [[signature-of-a-number-field|매장의 유형과 판별식의 부호]]의 (1)의 (i)과 (3)에 의해 $s$는 홀수이고 $2s \le 3$이어서 유형은 $(1, 1)$이다. $\sigma_1$이 실매장이고 $\sigma_3 = \overline{\sigma_2}$라 해도 된다. $\sigma_1(K) \subseteq \iota(\mathbb{R})$이고 $\sigma_2(K)$와 $\sigma_3(K)$는 $\iota(\mathbb{R})$에 포함되지 않으므로 $\sigma_1(K)$는 나머지 둘과 다르다.

$\sigma_2(K) = \sigma_3(K)$라 하고 이 체를 $M$이라 하자. $\sigma_3(K)$는 $\sigma_2(K)$의 원소의 켤레 전체이므로 $z \in M$이면 $\overline{z} \in M$이다. $F = M \cap \iota(\mathbb{R})$는 $\mathbb{C}$의 부분체이다. $z$가 $M$의 원시원이면 $M \not\subseteq \iota(\mathbb{R})$이므로 $z \notin \iota(\mathbb{R})$이고, $M = F(z)$이다. $z$는
$$
\begin{aligned}
&(X - z)(X - \overline{z}) \\
&\quad = X^2 - (z + \overline{z})X + z\overline{z}
\end{aligned}
$$
의 근이고, 그 계수는 $M$에 속하는 실수인 복소수이므로 $F$에 속한다. $z \notin F$이므로 $[M : F] = 2$이다. [[number-field|수체]]의 (5)의 (i)에 의해 $2$가 $M$의 차수 $3$을 나누므로 모순이다. 따라서 $\sigma_2(K) \ne \sigma_3(K)$이다.

**2.** 첫 문제의 1에 의해 $X^3 + X + 1$의 근을 붙인 체 $K$의 판별식은 $-31 < 0$이다. 1에 의해 그 세 매장의 상은 판별식이 $-31$인 서로 다른 수체이다.

**3.** [[integral-basis-of-cubic-fields|삼차체의 정수 기저]]의 (5)에 의해 이 체는 $\Delta_K = 81$이다. 정수를 $\iota$로 옮긴 수로 읽어 $\beta = \gamma^2 - 2$로 두면
$$
\begin{aligned}
\beta^3 - 3\beta + 1 &= \gamma^6 - 6\gamma^4 + 9\gamma^2 - 1 \\
&= (\gamma^3 - 3\gamma)^2 - 1 \\
&= (-1)^2 - 1 = 0
\end{aligned}
$$
이므로 $\beta$도 $X^3 - 3X + 1$의 근이다. $1, \gamma, \gamma^2$은 $K$의 기저이므로 $\beta \ne \gamma$이다. 수체의 매장의 (2)에 의해 $\sigma(\gamma) = \beta$인 매장 $\sigma$가 있고 $\sigma \ne i_K$이다. $\beta \in K$이므로 $\sigma(K) \subseteq K$이고, 같은 항목의 (6)의 (iii)에 의해 $\sigma(K) = K = i_K(K)$이다. 서로 다른 두 매장의 상이 같다.
:::

:::exercise[실매장을 갖는 체에서 매장의 값의 크기]
$K$가 실매장을 적어도 하나 갖는 수체이고 $\alpha \in \mathcal{O}_K$가 $0$, $1$, $-1$이 아니라 하자.

1. $|\sigma(\alpha)| > 1$인 $\sigma \in \operatorname{Emb}(K)$가 있음을 보여라.
2. $\alpha$가 $\mathcal{O}_K$의 가역원이면 $|\sigma(\alpha)| < 1$인 $\sigma \in \operatorname{Emb}(K)$도 있음을 보여라.
3. 실매장이 있다는 가정과 $\alpha \in \mathcal{O}_K$라는 가정을 각각 빼면 1이 거짓이 되는 예를 들어라.
4. $\gamma$가 $X^3 + X + 1$의 근일 때, 실매장에서의 $\gamma$의 값의 절댓값은 $1$보다 작고 나머지 두 매장에서의 절댓값은 $1$보다 큼을 보여라.
:::

:::solution
**1.** 모든 $\sigma$에서 $|\sigma(\alpha)| \le 1$이라 하자. $\alpha \ne 0$이므로 [[algebraic-integers-with-bounded-conjugates|매장의 값이 유계인 대수적 정수]]의 (2)에 의해 $\alpha^m = 1$인 자연수 $m$이 있다. $\tau$가 실매장이고 $\tau(\alpha) = \iota(a)$라 하면 $a^m = 1$이므로 실수 $a$는 $1$이거나 $-1$이다. $\tau$는 단사이고 $1$과 $-1$을 고정하므로 $\alpha$는 $1$이거나 $-1$이다. 가정과 어긋난다.

**2.** $\alpha^{-1} \in \mathcal{O}_K$이고 $\alpha^{-1}$도 $0$, $1$, $-1$이 아니다. 1을 $\alpha^{-1}$에 쓰면 $|\sigma(\alpha^{-1})| > 1$인 $\sigma$가 있고, $\sigma(\alpha^{-1}) = \sigma(\alpha)^{-1}$이므로 $|\sigma(\alpha)| < 1$이다.

**3.** $K = \iota(\mathbb{Q})(i)$는 실매장이 없고, $i \in \mathcal{O}_K$는 $0$, $1$, $-1$이 아니지만 두 매장의 값 $i$, $-i$의 절댓값은 $1$이다. 또 $K = \iota(\mathbb{Q})$에서 $\alpha = \iota\bigl(\frac{1}{2}\bigr)$은 하나뿐인 매장에서 값의 절댓값이 $\frac{1}{2}$이다. 이 $\alpha$는 $\mathcal{O}_K$에 속하지 않는다.

**4.** $K$의 판별식은 $-31$이므로 유형은 $(1, 1)$이다. 실근을 $a$라 하자. $g = X^3 + X + 1$에서 $g(-1) = -1 < 0 < 1 = g(0)$이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 $-1$과 $0$ 사이에 실근이 있고, 실근은 하나이므로 그것이 $a$이다. 따라서 $|a| < 1$이다. 나머지 두 매장은 서로 켤레를 취한 것이므로 절댓값이 같다. 그것을 $r$이라 하면, $\operatorname{Nm}_K(\gamma) = -1$이므로 [[signature-of-a-number-field|매장의 유형과 판별식의 부호]]의 (4)에 의해 $|a|r^2 = 1$이고 $r > 1$이다.
:::
