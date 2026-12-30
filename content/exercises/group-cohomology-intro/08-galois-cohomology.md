---
written_by: Claude
status: reviewed
added: 2026-12-30
---

:::exercise[x² − 2y² = 1의 유리수 해]
$L = \mathbb{Q}(\sqrt{2})$는 [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 체이고, $\sigma(x + y\sqrt{2}) = x - y\sqrt{2}$($x, y \in \mathbb{Q}$)이며 $G = \{i_L, \sigma\}$라 하자.

1. $(L, G, \mathbb{Q})$가 [[independence-of-field-automorphisms|체의 자기동형의 독립성과 고정체 위의 차수]]의 설정임을 확인하고, $\operatorname{Nm}_G(x + y\sqrt{2})$를 구하라.
2. $\operatorname{Nm}_G(3 + 2\sqrt{2}) = 1$이다. $3 + 2\sqrt{2} = \sigma(z)z^{-1}$인 $z \in L^{\times}$을 모두 구하라.
3. 유리수 $x$, $y$가 $x^2 - 2y^2 = 1$을 만족하는 것은 정확히 둘 다 $0$은 아닌 유리수 $s$, $t$가 있어
   $$
   \begin{aligned}
   x &= \frac{s^2 + 2t^2}{s^2 - 2t^2}, \\
   y &= \frac{2st}{s^2 - 2t^2}
   \end{aligned}
   $$
   일 때임을 보여라. 곧 $(s, t) \ne (0, 0)$이면 된다. $(3, 2)$를 주는 $s$, $t$를 하나 적어라.
:::

:::solution
1. 실수 속의 ℚ(√d)의 (2)의 (i)에 의해 $\sigma$는 $\sigma \circ \sigma = i_L$인 $L$의 자기동형이므로 $G$는 $\operatorname{Aut}(L)$의 유한 부분군이고, 같은 항목의 (2)의 (ii)에 의해 $L^G = \mathbb{Q}$이다. $\operatorname{Nm}_G(x + y\sqrt{2}) = (x + y\sqrt{2})(x - y\sqrt{2}) = x^2 - 2y^2$이다.

2. $z_0 = 2 - \sqrt{2}$로 두면 $z_0\sigma(z_0) = 4 - 2 = 2$이므로
   $$
   \begin{aligned}
   &\sigma(z_0)z_0^{-1} = \frac{(2 + \sqrt{2})^2}{2} \\
   &\quad = \frac{6 + 4\sqrt{2}}{2} = 3 + 2\sqrt{2}
   \end{aligned}
   $$
   이다. $G$는 $\sigma$로 생성되는 순환군이므로 [[hilbert-theorem-90|힐베르트의 정리 90]]의 (2)에 의해 구하는 $z$는 정확히 $c(2 - \sqrt{2})$($c \in \mathbb{Q}^{\times}$)이다.

3. $s$, $t$가 둘 다 $0$은 아닌 유리수이면 $z = s - t\sqrt{2} \ne 0$이고 $z\sigma(z) = s^2 - 2t^2 \ne 0$이다. 그리고
   $$
   \begin{aligned}
   &\sigma(z)z^{-1} = \frac{(s + t\sqrt{2})^2}{s^2 - 2t^2} \\
   &\quad = \frac{s^2 + 2t^2}{s^2 - 2t^2} \\
   &\qquad + \frac{2st}{s^2 - 2t^2}\sqrt{2}
   \end{aligned}
   $$
   이다. $L^{\times}$의 원소는 모두 이런 $s - t\sqrt{2}$ 꼴이다. 1에 의해 $x^2 - 2y^2 = 1$은 $\operatorname{Nm}_G(x + y\sqrt{2}) = 1$과 같고, 힐베르트의 정리 90의 (2)에 의해 이것은 $x + y\sqrt{2} = \sigma(z)z^{-1}$인 $z \in L^{\times}$이 있다는 것과 같다. $1$과 $\sqrt{2}$의 계수를 견주면 식을 얻는다.

   2의 $z_0 = 2 - \sqrt{2}$에서 $s = 2$, $t = 1$이고, 실제로 $\frac{4 + 2}{4 - 2} = 3$, $\frac{4}{2} = 2$이다.
:::

:::exercise[1 + √2의 거듭제곱으로 줄인 계수]
앞 문제의 $L = \mathbb{Q}(\sqrt{2})$, $\sigma$, $G$를 쓰고 $\varepsilon = 1 + \sqrt{2}$라 하자.
$$
\begin{aligned}
A = &\{\varepsilon^k : k \in \mathbb{Z}\} \\
&\cup \{-\varepsilon^k : k \in \mathbb{Z}\}
\end{aligned}
$$
로 두고 곱 표기로 쓴다.

1. $A$가 $L^{\times}$의 $G$-부분가군임을 보이고, $A$에서 노름이 $1$인 원소를 모두 구하라.
2. $H^1(G, A)$의 원소가 $2$개임을 보여라.
3. $-1$을 $\sigma(z)z^{-1}$로 적는 $z \in L^{\times}$을 하나 찾아라. 그런 $z$를 $A$에서 찾을 수 있는가?
4. $h(A)$를 구하라.
:::

:::solution
1. $\varepsilon\sigma(\varepsilon) = 1 - 2 = -1$이므로 $\sigma(\varepsilon) = -\varepsilon^{-1}$이다. $A$는 $-1$과 $\varepsilon$이 생성하는 $L^{\times}$의 부분군이고 $\sigma(\pm\varepsilon^k) = \pm(-1)^k\varepsilon^{-k} \in A$이므로 $G$-부분가군이다. $\operatorname{Nm}_G(\pm\varepsilon^k) = (\varepsilon\sigma(\varepsilon))^k = (-1)^k$이므로 노름이 $1$인 원소는 $k$가 짝수인 $\varepsilon^k$과 $-\varepsilon^k$ 전체이다.

2. $x = \pm\varepsilon^k$이면
   $$
   \begin{aligned}
   \sigma(x)x^{-1} &= (-1)^k\varepsilon^{-k}\varepsilon^{-k} \\
   &= (-\varepsilon^{-2})^k
   \end{aligned}
   $$
   이다. 따라서 $I_GA = \{(-\varepsilon^2)^l : l \in \mathbb{Z}\}$이다. $\varepsilon > 1$이므로 $\varepsilon^k = \pm 1$인 것은 $k = 0$이고 부호가 $+$일 때뿐이고, 1의 원소는 부호와 정수 $l$에 대하여 $\pm\varepsilon^{2l}$로 한 가지로 적힌다. $\pm\varepsilon^{2l}$에 $(-\varepsilon^2)^{-l}$을 곱하면 $1$이나 $-1$이므로 $\operatorname{Ker} \operatorname{Nm}_G/I_GA$의 원소는 $1$과 $-1$의 잉여류뿐이다. $(-\varepsilon^2)^l = -1$이면 $\varepsilon^{2l} = 1$에서 $l = 0$이고 $1 = -1$이 되어 모순이므로 두 잉여류는 다르다. [[first-cohomology-of-a-cyclic-group|순환군의 1차 코호몰로지]]의 (1)에 의해 $H^1(G, A)$의 원소는 $2$개이다.

3. $\sigma(\sqrt{2})(\sqrt{2})^{-1} = -1$이므로 $z = \sqrt{2}$이다. 2에서 $-1 \notin I_GA$이므로 $A$에서는 찾을 수 없다. [[hilbert-theorem-90|힐베르트의 정리 90]]은 $z$를 $L^{\times}$ 전체에서 찾게 한다.

4. $\pm\varepsilon^k$이 $\sigma$로 고정되면 $\varepsilon^{2k} = (-1)^k$이므로 $k = 0$이고 $A^G = \{1, -1\}$이다. $\operatorname{Nm}_G(A)$에는 $\operatorname{Nm}_G(1) = 1$과 $\operatorname{Nm}_G(\varepsilon) = -1$이 있으므로 $\operatorname{Nm}_G(A) = A^G$이고 $\hat{H}^0(G, A)$의 원소는 하나이다. 따라서 [[herbrand-quotient|에르브랑 몫]]은 $h(A) = \frac{1}{2}$이다.
:::

:::exercise[밑체에 1의 거듭제곱근이 없을 때의 쿠머 사상]
$(L, G, k)$가 [[independence-of-field-automorphisms|체의 자기동형의 독립성과 고정체 위의 차수]]의 설정이고 $n$이 자연수라 하자. $\mu_n(L) = \{x \in L^{\times} : x^n = 1\}$이고 $(L^{\times})^n = \{x^n : x \in L^{\times}\}$이다. $k$에 위수가 $n$인 $1$의 거듭제곱근이 있다고 가정하지 않는다.

1. 다음 군의 동형이 있음을 보여라.
   $$
   \begin{aligned}
   &\bigl(k^{\times} \cap (L^{\times})^n\bigr)/(k^{\times})^n \\
   &\quad \cong H^1(G, \mu_n(L))
   \end{aligned}
   $$
2. $k = \mathbb{Q}$이고 $L = \{x + yi : x, y \in \mathbb{Q}\}$, $G$가 항등함수와 켤레복소수로 이루어진 군이라 하자. $n = 4$일 때 왼쪽 군의 원소를 모두 구하라.
3. 2의 $G$에서 준동형 $\psi : G \to \mu_4(L)$은 모두 몇 개인가? 그런 $\psi$는 모두 $1$-코사이클인가? 그 류로 $H^1(G, \mu_4(L))$의 원소가 모두 나오는가?
:::

:::solution
1. $x$를 $x^n$으로 보내는 함수 $v : L^{\times} \to (L^{\times})^n$은 전사인 $G$-준동형이고 그 핵은 $\mu_n(L)$이다. $\mu_n(L)$과 $(L^{\times})^n$은 $L^{\times}$의 $G$-부분가군이다. 포함 함수를 $w : \mu_n(L) \to L^{\times}$이라 하고 [[low-degree-exact-sequence|불변원과 1차 코호몰로지의 완전열]]의 (3)을 쓰면
   $$
   \begin{aligned}
   &\bigl((L^{\times})^n\bigr)^G/v\bigl((L^{\times})^G\bigr) \\
   &\quad \cong \operatorname{Ker} w_*
   \end{aligned}
   $$
   이다. $(L^{\times})^G = k^{\times}$이므로 $((L^{\times})^n)^G = k^{\times} \cap (L^{\times})^n$이고 $v(k^{\times}) = (k^{\times})^n$이다. [[hilbert-theorem-90|힐베르트의 정리 90]]의 (1)에 의해 $w_* : H^1(G, \mu_n(L)) \to H^1(G, L^{\times})$의 값은 항등원뿐이므로 $\operatorname{Ker} w_* = H^1(G, \mu_n(L))$이다.

2. $L$에서 $x^4 = 1$이면 $x$는 $1, i, -1, -i$ 가운데 하나이고 넷 모두 $L$에 있다. 켤레복소수 $\sigma$는 $\mu_4(L)$에서 $\sigma(x) = x^{-1}$이므로, [[first-cohomology-examples|1차 코호몰로지의 계산]]의 (1)을 곱 표기로 읽으면 $H^1(G, \mu_4(L)) \cong \mu_4(L)/\{x^2 : x \in \mu_4(L)\}$이고 원소는 $2$개이다. 1에 의해 왼쪽 군의 원소도 $2$개이다.

   $(1 + i)^2 = 2i$에서 $(1 + i)^4 = -4$이므로 $-4 \in \mathbb{Q}^{\times} \cap (L^{\times})^4$이다. 유리수의 네제곱은 음수가 아니므로 $-4 \notin (\mathbb{Q}^{\times})^4$이다. 따라서 두 원소는 $1$의 류와 $-4$의 류이다.

3. 준동형 $\psi$는 $\psi(\sigma)^2 = 1$인 값 $\psi(\sigma) \in \{1, -1\}$로 정해지므로 $2$개이다. $\sigma$가 $1$과 $-1$을 고정하므로 $\psi(\sigma)\,\sigma(\psi(\sigma)) = \psi(\sigma)^2 = 1$이고 둘 다 $1$-코사이클이다.

   그러나 류는 하나만 나온다. $\psi(\sigma) = -1$이면 $\sigma(i)i^{-1} = (-i)(-i) = -1$이므로 $\psi$는 $1$-코경계이고 그 류는 항등원이다. 항등원이 아닌 류는 $f(\sigma) = i$인 $1$-코사이클의 류이다. $f(\sigma)\,\sigma(f(\sigma)) = i \cdot (-i) = 1$이므로 $f$는 $1$-코사이클이고, $i$는 $\mu_4(L)$의 원소의 제곱이 아니므로 그 류는 항등원이 아니다. $f(\sigma)^2 = -1 \ne 1$이므로 이 $f$는 준동형이 아니다. $G$가 $\mu_4(L)$에 자명하게 작용하지 않아서 생기는 일이다.
:::

:::exercise[같은 확대를 주는 두 상수]
$p$가 소수이고 $(L, G, k)$가 [[independence-of-field-automorphisms|체의 자기동형의 독립성과 고정체 위의 차수]]의 설정이며 $\operatorname{char} L = p$, $|G| = p$라 하자. $\sigma \in G$는 $i_L$이 아니고, $\alpha \in L$은 $\sigma(\alpha) = \alpha + 1$을 만족하며 $a = \alpha^p - \alpha \in k$라 하자. $a' \in k$일 때, $L$이 $k$ 위에서 $X^p - X - a'$의 분해체인 것은 정확히
$$
a' = c \cdot a + b^p - b
$$
이고 $1 \le c \le p - 1$인 정수 $c$와 $b \in k$가 있을 때임을 보여라.
:::

:::solution
$\operatorname{char} L = p$이므로 정수 $c$에 대하여 [[frobenius-map|프로베니우스 사상]]의 (1)에 의해 $(c \cdot 1)^p = c \cdot 1$이고, $x, y \in L$에서 $(x + y)^p = x^p + y^p$이다. 따라서 $\beta \in L$이 $X^p - X - a'$의 근이면 $0 \le i \le p - 1$인 $i$마다 $\beta + i \cdot 1$도 근이고, 서로 다른 이 $p$개가 근 전체이다.

*충분하다.* $a' = c \cdot a + b^p - b$라 하고 $\beta = c \cdot \alpha + b$로 두자.
$$
\begin{aligned}
\beta^p - \beta &= c \cdot \alpha^p + b^p - c \cdot \alpha - b \\
&= c \cdot a + b^p - b = a'
\end{aligned}
$$
이므로 $\beta$는 $X^p - X - a'$의 근이고, 근 $\beta + i \cdot 1$은 모두 $L$에 있으므로 이 다항식은 $L$에서 분해된다. $\sigma(\beta) = \beta + c \cdot 1$이고 $p \nmid c$이므로 $\sigma(\beta) \ne \beta$이다. $\sigma^j(\beta) = \beta + jc \cdot 1$이고 $1 \le j \le p - 1$이면 $p \nmid jc$이므로 $i_L$이 아닌 $G$의 모든 원소가 $\beta$를 움직인다. 독립성 항목의 (2)의 (iii)에 의해 $L = k(\beta)$이다. 따라서 $k$와 근을 모두 포함하는 $L$의 부분체는 $L$뿐이고, $L$은 분해체이다.

*필요하다.* $L$이 $X^p - X - a'$의 분해체라 하고 근 $\beta \in L$을 하나 잡자. $\beta \in k$이면 근 $\beta + i \cdot 1$이 모두 $k$에 있어 분해체가 $k$가 되는데, 독립성 항목의 (2)의 (i)에 의해 $[L : k] = p > 1$이므로 모순이다. 따라서 $\beta \notin k$이다. $|G|$가 소수이므로 $\sigma$는 $G$를 생성하고, $\beta$는 $\sigma$로 고정되지 않는다. $\sigma(\beta)$도 $X^p - X - a'$의 근이므로 $\sigma(\beta) = \beta + c \cdot 1$인 $1 \le c \le p - 1$이 있다. $b = \beta - c \cdot \alpha$로 두면
$$
\begin{aligned}
\sigma(b) &= \beta + c \cdot 1 - c \cdot (\alpha + 1) \\
&= b
\end{aligned}
$$
이므로 $b \in k$이다. $\beta = c \cdot \alpha + b$이므로 앞의 계산에 의해 $a' = \beta^p - \beta = c \cdot a + b^p - b$이다.
:::

:::exercise[6, 10, 15의 류가 정하는 쿠머 확대]
$k = \mathbb{Q}$, $n = 2$, $\zeta = -1$이라 하고, $\Delta$를 $6$, $10$, $15$의 류가 생성하는 $\mathbb{Q}^{\times}/(\mathbb{Q}^{\times})^2$의 부분군이라 하자. $L$은 $\mathbb{R}$의 부분체인 $\Delta$의 분해체이고 $G = \operatorname{Aut}(L/\mathbb{Q})$이다.

1. $\Delta$의 원소를 모두 적고 $[L : \mathbb{Q}]$를 구하라. $L = \mathbb{Q}(\sqrt{6}, \sqrt{10})$임을 보여라.
2. $G$의 원소를 $\sqrt{6}$, $\sqrt{10}$, $\sqrt{15}$에서의 값으로 모두 적어라.
3. $\sqrt{2}$, $\sqrt{30}$, $\sqrt{60}$ 가운데 $L$에 속하는 것을 모두 찾아라.
:::

:::solution
0이 아닌 두 정수의 류가 같은 것은 정확히 그 곱이 유리수의 제곱일 때이고, 정수가 유리수의 제곱이면 정수의 제곱이다([[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)).

1. $6 \cdot 10 = 60 = 2^2 \cdot 15$이므로 $6$과 $10$의 류의 곱은 $15$의 류이다. 류의 제곱은 항등원이므로 $\{1, 6, 10, 15\}$의 류는 곱에 관해 닫혀 있고 이것이 $\Delta$이다. $6$, $10$, $15$는 제곱수가 아니므로 $1$의 류와 다르고, $60$, $90$, $150$이 제곱수가 아니므로 셋의 류는 서로 다르다. 따라서 $|\Delta| = 4$이고 [[kummer-correspondence|쿠머 대응]]의 (2)의 (iii)에 의해 $[L : \mathbb{Q}] = 4$이다.

   $L$은 $1$, $6$, $10$, $15$의 제곱근을 $\mathbb{Q}$에 붙인 체이다. $(\sqrt{6}\sqrt{10})^2 = 60 = (2\sqrt{15})^2$이고 두 수는 양수이므로 $\sqrt{6}\sqrt{10} = 2\sqrt{15}$이다. 따라서 $\sqrt{15} \in \mathbb{Q}(\sqrt{6}, \sqrt{10})$이고 $L = \mathbb{Q}(\sqrt{6}, \sqrt{10})$이다.

2. $|G| = 4$이다. $\tau \in G$는 $\sqrt{6}$, $\sqrt{10}$을 각각 자신이나 그 부호를 바꾼 것으로 보내고, 1에 의해 두 값으로 정해진다. 가능한 부호의 쌍이 넷이고 $G$의 원소도 넷이므로 네 쌍이 모두 나온다. $\tau(\sqrt{15}) = \frac{1}{2}\tau(\sqrt{6})\tau(\sqrt{10})$이므로 부호는 다음과 같다.

   | | $\sqrt{6}$ | $\sqrt{10}$ | $\sqrt{15}$ |
   |---|---|---|---|
   | $\tau_1 = i_L$ | $+$ | $+$ | $+$ |
   | $\tau_2$ | $-$ | $+$ | $-$ |
   | $\tau_3$ | $+$ | $-$ | $-$ |
   | $\tau_4$ | $-$ | $-$ | $+$ |

3. $a$가 $0$이 아닌 유리수이고 $\sqrt{a} \in L$이면 $a \in \mathbb{Q}^{\times} \cap (L^{\times})^2$이므로 $a$의 류는 $D(L)$에 속한다. 거꾸로 $a > 0$의 류가 $D(L)$에 속하면 $a = \alpha^2$인 $\alpha \in L$이 있고 $\sqrt{a}$는 $\alpha$나 $-\alpha$이므로 $\sqrt{a} \in L$이다. 쿠머 대응의 (2)의 (iii)에 의해 $D(L) = \Delta$이다.

   - $2$: $2$, $2 \cdot 6 = 12$, $2 \cdot 10 = 20$, $2 \cdot 15 = 30$이 모두 제곱수가 아니므로 $\sqrt{2} \notin L$이다.
   - $30$: $30$, $180$, $300$, $450$이 모두 제곱수가 아니므로 $\sqrt{30} \notin L$이다.
   - $60$: $60 \cdot 15 = 900 = 30^2$이므로 $60$의 류는 $15$의 류이고 $\sqrt{60} = 2\sqrt{15} \in L$이다.
:::

:::exercise[ℚ(√2)로 만든 순환 대수]
$L = \mathbb{Q}(\sqrt{2})$, $\sigma(x + y\sqrt{2}) = x - y\sqrt{2}$, $G = \{i_L, \sigma\}$, $k = \mathbb{Q}$라 하자. $(L, \sigma, a)$는 [[cyclic-algebras|순환 대수]]의 것이고 $\operatorname{Nm}_G(z + x\sqrt{2}) = z^2 - 2x^2$이다.

1. $q$가 $3$이나 $5$이고, 정수 $a$가 $q$로 나누어떨어지지만 $q^2$으로는 나누어떨어지지 않는다고 하자. $a \notin \operatorname{Nm}_G(L^{\times})$임을 보여라.
2. $(L, \sigma, -1)$과 $(L, \sigma, 3)$이 각각 행렬환 $M_{2 \times 2}(\mathbb{Q})$와 동형인지, 나눗셈환인지 정하라.
3. $(L, \sigma, 3)$, $(L, \sigma, 6)$, $(L, \sigma, 15)$ 가운데 서로 동형인 것을 찾아라.
:::

:::solution
1. $a = z^2 - 2x^2$인 유리수 $x$, $z$가 있다고 하자. 분모를 없애면 $Z^2 - 2X^2 = aW^2$이고 $W \ge 1$인 정수 $X$, $Z$, $W$가 있다. 이런 $W$ 가운데 가장 작은 것을 잡는다. 법 $q$로 $Z^2 \equiv 2X^2$이다. $q \nmid X$이면 $XX' \equiv 1 \pmod q$인 $X'$에 대하여 $(ZX')^2 \equiv 2 \pmod q$이다. 그런데 제곱의 나머지는 법 $3$에서 $0, 1$, 법 $5$에서 $0, 1, 4$이므로 $2$는 나오지 않는다. 따라서 $q \mid X$이고 $q \mid Z$이다. 그러면 $q^2 \mid aW^2$이고 $q^2 \nmid a$이므로 $q \mid W$이다. $X$, $Z$, $W$를 $q$로 나눈 세 정수도 같은 식을 만족하므로 $W$가 가장 작다는 것에 어긋난다.

2. $\operatorname{Nm}_G(1 + \sqrt{2}) = 1 - 2 = -1$이므로 순환 대수의 (3)에 의해 $(L, \sigma, -1) \cong M_{2 \times 2}(\mathbb{Q})$이다. $3 \mid 3$이고 $9 \nmid 3$이므로 1에 의해 $3$은 노름이 아니다. $n = 2$는 소수이므로 같은 항목의 (3)에 의해 $(L, \sigma, 3)$은 나눗셈환이다.

3. 순환 대수의 (2)에 의해 $(L, \sigma, a) \cong (L, \sigma, b)$인 것은 정확히 $ab^{-1} \in \operatorname{Nm}_G(L^{\times})$일 때이다. $b^2 = \operatorname{Nm}_G(b)$이므로 이것은 $ab \in \operatorname{Nm}_G(L^{\times})$과 같다.

   - $3 \cdot 6 = 18 = 6^2 - 2 \cdot 3^2$은 노름이므로 $(L, \sigma, 3) \cong (L, \sigma, 6)$이다.
   - $3 \cdot 15 = 45$와 $6 \cdot 15 = 90$은 $5$로 나누어떨어지지만 $25$로는 나누어떨어지지 않으므로 1에 의해 노름이 아니다. $(L, \sigma, 15)$는 나머지 둘과 동형이 아니다.
:::

:::exercise[순환 대수의 텐서곱]
$(L, G, k)$가 [[independence-of-field-automorphisms|체의 자기동형의 독립성과 고정체 위의 차수]]의 설정이고 $G$가 $\sigma$로 생성되는 순환군이며 $n = |G|$라 하자.

1. $a, b \in k^{\times}$이면 $k$-대수로서
   $$
   \begin{aligned}
   &(L, \sigma, a) \otimes_k (L, \sigma, b) \\
   &\quad \cong M_{n \times n}\bigl((L, \sigma, ab)\bigr)
   \end{aligned}
   $$
   임을 보여라.
2. $n = 2$이면 $(L, \sigma, a) \otimes_k (L, \sigma, a) \cong M_{4 \times 4}(k)$임을 보여라.
3. 앞 문제의 $L = \mathbb{Q}(\sqrt{2})$에서, 두 나눗셈환 $(L, \sigma, 3)$과 $(L, \sigma, b)$의 텐서곱이 $M_{4 \times 4}(\mathbb{Q})$와 동형인지 $b = 6$과 $b = 5$에서 각각 정하라.
:::

:::solution
1. [[cyclic-algebras|순환 대수]]의 정의에 의해 $(L, \sigma, a) = (L, G, \gamma_a)$이다. $\gamma_a(\sigma^i, \sigma^j)$는 $i + j < n$이면 $1$, $i + j \ge n$이면 $a$이므로 값마다 곱하면 $\gamma_a\gamma_b = \gamma_{ab}$이다. [[relative-brauer-group-as-second-cohomology|2차 코호몰로지와 브라우어 군]]의 (1)을 $f = \gamma_a$, $f' = \gamma_b$에 쓰면 된다.

2. $a \in k^{\times}$은 $G$로 고정되므로 $\operatorname{Nm}_G(a) = a^2$이다. 순환 대수의 (3)에 의해 $(L, \sigma, a^2) \cong M_{2 \times 2}(k)$이고, 1에 의해 텐서곱은 $M_{2 \times 2}(M_{2 \times 2}(k))$와 동형이다. $4 \times 4$ 행렬을 $2 \times 2$ 조각 넷으로 나누어 보면 이것은 $M_{4 \times 4}(k)$와 동형이다.

3. 앞 문제의 1에 의해 $3$, $5$, $6$은 노름이 아니므로 세 순환 대수는 모두 나눗셈환이다.

   *$b = 6$.* $18 = \operatorname{Nm}_G(6 + 3\sqrt{2})$이므로 $(L, \sigma, 18) \cong M_{2 \times 2}(\mathbb{Q})$이고, 2와 같이 텐서곱은 $M_{4 \times 4}(\mathbb{Q})$와 동형이다.

   *$b = 5$.* 텐서곱은 $M_{2 \times 2}((L, \sigma, 15))$와 동형이다. 이것이 $M_{4 \times 4}(\mathbb{Q})$와 동형이면 $(L, \sigma, 15)$의 브라우어 류가 [[brauer-group|브라우어 군]]의 항등원이고, 순환 대수의 (2)에 의해 $15 \in \operatorname{Nm}_G(L^{\times})$이다. 앞 문제의 1에 의해 $15$는 노름이 아니므로 동형이 아니다.
:::
