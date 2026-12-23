---
written_by: Claude
status: reviewed
added: 2026-12-23
---

:::exercise[판별식이 −59 인 삼차체의 류수]
복소수 $\gamma$가 $g = X^3 + 2X - 1$을 옮긴 다항식의 근이고 $K = \iota(\mathbb{Q})(\gamma)$라 하자. 정수를 복소수 자리에 쓴 것은 $\iota$로 옮긴 수이다.

1. $K$의 차수, $\Delta_K$, 매장의 유형을 구하고 $\mathsf{B}_K < 3$임을 보여라.
2. $|\operatorname{Cl}_K| = 1$임을 보여라.
3. $2$ 위의 소 아이디얼을 모두 구하고 그 생성원을 하나씩 적어라.
:::

:::solution
**1.** $g(1) = 2$, $g(-1) = -4$이므로 [[gauss-lemma|가우스 보조정리]]의 (3)에 의해 $g$는 유리수 근이 없고, 차수가 $3$이므로 [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 기약이다. 따라서 $K$의 차수는 $3$이다. [[discriminant-of-a-power-basis|거듭제곱 기저의 판별식]]의 (5)의 (iii)에 의해
$$
\begin{aligned}
&\operatorname{disc}_K(1, \gamma, \gamma^2) \\
&\quad = -4 \cdot 2^3 - 27 = -59
\end{aligned}
$$
이다. $59$는 소수이므로 [[discriminant-and-index|판별식과 지표]]의 (3)에 의해 $\mathcal{O}_K = \iota(\mathbb{Z})[\gamma]$이고 $\Delta_K = -59$이다. 판별식이 음수이므로 [[signature-of-a-number-field|매장의 유형과 판별식의 부호]]의 (1)과 (3)에 의해 $s$는 홀수이고 $3 = r + 2s$이다. 유형은 $(1, 1)$이다. $\pi > 3$이고 $\sqrt{59} < 7.7$이므로
$$
\begin{aligned}
\mathsf{B}_K &= \frac{4}{\pi} \cdot \frac{3!}{3^3}\sqrt{59} \\
&< \frac{8}{27} \cdot 7.7 < 3
\end{aligned}
$$
이다.

**2.** 노름이 $\mathsf{B}_K$ 이하인 소 아이디얼의 노름은 $2$이다. $g(0) = -1$이고 $g(1) = 2$이므로 $g$의 법 $2$ 근은 $[1]$ 하나이고, [[dedekind-factorization-theorem|최소다항식으로 소수를 분해하기 (데데킨트)]]의 (4)의 (iv)에 의해 노름이 $2$인 소 아이디얼은 하나뿐이다. [[class-number-by-minkowski-bound|민코프스키 한계로 류군 구하기]]의 (1)의 (ii)에 의해 $(\gamma - 1)\mathcal{O}_K$가 노름이 $2$인 소 아이디얼이므로 그것이 이 하나이다. 주 아이디얼이므로 [[minkowski-bound|민코프스키 한계]]의 (3)에 의해 $|\operatorname{Cl}_K| = 1$이다.

**3.** 법 $2$에서 $g$는 $X^3 + 1 = (X + 1)(X^2 + X + 1)$이고 둘째 인수는 근이 없어 기약이다. 따라서 데데킨트 항목의 (3)에 의해 $2\mathcal{O}_K = PQ$이고 $P = (\gamma - 1)\mathcal{O}_K$의 노름은 $2$, $Q$의 노름은 $4$이다. $g = (X - 1)(X^2 + X + 3) + 2$이므로
$$
(\gamma - 1)(\gamma^2 + \gamma + 3) = -2
$$
이다. $PQ = 2\mathcal{O}_K = P \cdot (\gamma^2 + \gamma + 3)\mathcal{O}_K$에서 [[cancellation-of-ideals|수체의 정수환에서 아이디얼의 소거와 나눔]]의 (5)에 의해 $Q = (\gamma^2 + \gamma + 3)\mathcal{O}_K$이다.
:::

:::exercise[5 의 세제곱근을 붙인 체의 류수]
복소수 $\gamma$가 $g = X^3 - 5$를 옮긴 다항식의 근이고 $K = \iota(\mathbb{Q})(\gamma)$라 하자. 정수를 복소수 자리에 쓴 것은 $\iota$로 옮긴 수이다.

1. $\mathcal{O}_K = \iota(\mathbb{Z})[\gamma]$이고 $\Delta_K = -675$임을 보여라. (도움말: $g(X + 2)$도 보아라.)
2. $\mathsf{B}_K < 8$임을 보이고, 노름이 $8$보다 작은 $\{0\}$이 아닌 소 아이디얼을 모두 구하여라.
3. $(\gamma - 2)(\gamma^2 + 2\gamma + 3)$을 셈하고, 이것을 써서 $|\operatorname{Cl}_K| = 1$임을 보여라.
:::

:::solution
**1.** $g$는 소수 $5$에서 [[integral-basis-of-cubic-fields|삼차체의 정수 기저]]의 (1)의 조건을 만족하므로 $K$의 차수는 $3$이고 $5$는 $m = [\mathcal{O}_K : \iota(\mathbb{Z})[\gamma]]$를 나누지 않는다. 또
$$
g(X + 2) = X^3 + 6X^2 + 12X + 3
$$
은 $\gamma - 2$를 근으로 갖고 소수 $3$에서 같은 조건을 만족한다. $\iota(\mathbb{Z})[\gamma - 2] = \iota(\mathbb{Z})[\gamma]$이므로 $3 \nmid m$이다. [[discriminant-of-a-power-basis|거듭제곱 기저의 판별식]]의 (5)의 (iii)에 의해 $1, \gamma, \gamma^2$의 판별식은 $-27 \cdot 25 = -675$이고, [[discriminant-and-index|판별식과 지표]]의 (2)의 (i)에 의해 이것은 $m^2\Delta_K$이다. $m$의 소인수는 $3$과 $5$ 말고는 없으므로 $m = 1$이다.

**2.** $\Delta_K < 0$이므로 유형은 $(1, 1)$이고, $\pi > 3$과 $675 < 26^2$에서
$$
\mathsf{B}_K = \frac{4}{\pi} \cdot \frac{6}{27}\sqrt{675} < \frac{8 \cdot 26}{27} < 8
$$
이다. 노름이 $8$보다 작은 소 아이디얼 아래의 소수는 $2, 3, 5, 7$ 가운데 하나이다. [[dedekind-factorization-theorem|최소다항식으로 소수를 분해하기 (데데킨트)]]의 (2)와 (3)을 쓴다.

- 법 $2$에서 $X^3 - 5 = (X + 1)(X^2 + X + 1)$이므로 노름이 $2$인 $P_2$와 노름이 $4$인 $Q$가 있고 $P_2 Q = 2\mathcal{O}_K$이다.
- 법 $3$에서 $X^3 - 5 = (X - 2)^3$이므로 노름이 $3$인 $P_3$ 하나가 있다.
- 법 $5$에서 $X^3$이므로 노름이 $5$인 $P_5$ 하나가 있다.
- 법 $7$에서 세제곱은 $0, 1, 6$뿐이므로 $X^3 - 5$는 근이 없어 기약이고, $7$ 위의 소 아이디얼의 노름은 $343$이다.

따라서 구하는 것은 $P_2$, $P_3$, $Q$, $P_5$ 넷이다.

**3.** 전개하면
$$
\begin{aligned}
&(\gamma - 2)(\gamma^2 + 2\gamma + 3) \\
&\quad = \gamma^3 - \gamma - 6 = -(\gamma + 1)
\end{aligned}
$$
이다. [[class-number-by-minkowski-bound|민코프스키 한계로 류군 구하기]]의 (1)을 쓴다. $g(2) = 3$이므로 $P_3 = (\gamma - 2)\mathcal{O}_K$이고 $g(0) = -5$이므로 $P_5 = \gamma\mathcal{O}_K$이다. $|g(-1)| = 6$이므로 $(\gamma + 1)\mathcal{O}_K$의 노름은 $6$이고, 노름이 $2$와 $3$인 소 아이디얼은 하나씩뿐이므로 $(\gamma + 1)\mathcal{O}_K = P_2 P_3$이다. 위의 등식에서
$$
P_2 P_3 = P_3 \cdot (\gamma^2 + 2\gamma + 3)\mathcal{O}_K
$$
이므로 [[cancellation-of-ideals|수체의 정수환에서 아이디얼의 소거와 나눔]]의 (5)에 의해 $P_2 = (\gamma^2 + 2\gamma + 3)\mathcal{O}_K$이다. $P_2 Q$와 $P_2$가 주 아이디얼이므로 [[class-group-of-a-number-field|수체의 아이디얼 류군]]의 (1)과 (2)에 의해 $[Q] = [P_2]^{-1} = [\mathcal{O}_K]$이고 $Q$도 주 아이디얼이다. 넷이 모두 주 아이디얼이므로 [[minkowski-bound|민코프스키 한계]]의 (3)에 의해 $|\operatorname{Cl}_K| = 1$이다.
:::

:::exercise[ℚ(√−21) 의 류군]
$K = \iota(\mathbb{Q})(\sqrt{-21})$이라 하자. 정수를 복소수 자리에 쓴 것은 $\iota$로 옮긴 수이다.

1. $\mathsf{B}_K < 7$임을 보이고, 노름이 $7$보다 작은 $\{0\}$이 아닌 소 아이디얼을 모두 구하여라.
2. $3 + \sqrt{-21}$의 노름을 써서, 노름이 $5$인 소 아이디얼의 류를 노름이 $2$, $3$인 소 아이디얼의 류로 나타내어라.
3. $|\operatorname{Cl}_K| = 4$이고 모든 원소의 제곱이 항등원임을 보여라.
:::

:::solution
**1.** $-21 \equiv 3 \pmod 4$이므로 $\Delta_K = -84$이다. [[minkowski-bound|민코프스키 한계]]의 (5)와 $\pi > 3$, $\sqrt{84} < 9.2$에서 $\mathsf{B}_K = \frac{2}{\pi}\sqrt{84} < \frac{18.4}{3} < 7$이다. 아래의 소수는 $2, 3, 5$ 가운데 하나이다. [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]를 쓴다. (6)과 (7)에 의해 $2$와 $3$은 분기하므로 $2\mathcal{O}_K = P_2^2$, $3\mathcal{O}_K = P_3^2$이다. $\operatorname{Nm}_K(\eta_r) = r^2 + 21$이고 $2^2 + 21 = 25$이므로 $2$는 법 $5$ 근이며 $2 \not\equiv -2 \pmod 5$이다. (4)의 (i)에 의해 $5$는 갈라지고 $5\mathcal{O}_K = P_5 P_5'$이다. 구하는 소 아이디얼은 $P_2$, $P_3$, $P_5$, $P_5'$이고 노름은 $2, 3, 5, 5$이다.

**2.** $\operatorname{Nm}_K(3 + \sqrt{-21}) = 9 + 21 = 30$이다. [[norm-of-a-product-of-ideals|수체의 아이디얼의 노름의 곱셈성]]의 (3)에 의해 이 원소가 생성한 아이디얼은 노름이 $2$, $3$, $5$인 소 아이디얼 하나씩의 곱이다. 노름이 $5$인 둘 가운데 여기에 나오는 것을 $P_5$라 하면 $[P_2][P_3][P_5]$는 항등원이다. $P_2^2$과 $P_3^2$이 주 아이디얼이므로 $[P_2]$와 $[P_3]$은 자기 자신의 역원이다. 따라서
$$
[P_5] = [P_2][P_3]
$$
이고, $[P_5'] = [P_5]^{-1} = [P_2][P_3]$이다.

**3.** 민코프스키 한계 항목의 (2)의 (i)에 의해 $\operatorname{Cl}_K$의 원소는 위의 네 류의 곱이므로, 2에 의해
$$
[\mathcal{O}_K],\ [P_2],\ [P_3],\ [P_2][P_3]
$$
가운데 하나이고 그 제곱은 항등원이다. 네 류가 서로 다름을 보이면 된다. $\mathcal{O}_K$의 원소의 노름은 $x^2 + 21y^2$($x, y \in \mathbb{Z}$)이다. 이 값이 $6$ 이하이면 $y = 0$이므로 $0, 1, 4$ 가운데 하나이다. 따라서 노름이 $2$, $3$, $6$인 아이디얼 $P_2$, $P_3$, $P_2 P_3$은 [[norm-of-an-ideal|정수환의 아이디얼과 노름]]의 (2)의 (ii)에 의해 주 아이디얼이 아니다. 곧 뒤의 세 류는 항등원이 아니다. $[P_2] = [P_3]$이면 $[P_2][P_3] = [P_2]^2$이 항등원이 되어 모순이다. $[P_2][P_3]$이 $[P_2]$나 $[P_3]$과 같으면 $[P_3]$이나 $[P_2]$가 항등원이 되어 모순이다. 따라서 $|\operatorname{Cl}_K| = 4$이다.
:::

:::exercise[판별식이 서로소인 두 수체의 교집합]
$K$와 $L$이 수체라 하자.

1. $\gcd(\Delta_K, \Delta_L) = 1$이면 $K \cap L = \iota(\mathbb{Q})$임을 보여라.
2. $16$번째 원분체와 $25$번째 원분체의 교집합을 구하여라.
3. $K \cap L = \iota(\mathbb{Q})$이지만 $\Delta_K$와 $\Delta_L$이 서로소가 아닌 두 이차 수체를 찾아라.
:::

:::solution
**1.** $M = K \cap L$은 $\mathbb{C}$의 부분체이고 $K$에 포함되므로 [[number-field|수체]]의 (5)의 (i)에 의해 수체이다. $M \ne \iota(\mathbb{Q})$라 하자. $M$의 차수는 $2$ 이상이므로 [[discriminant-lower-bound|판별식의 아래 어림]]의 (3)에 의해 $\Delta_M$을 나누는 소수 $p$가 있다. [[ramified-primes-and-discriminant|분기하는 소수와 판별식]]의 (4)에 의해 $p$는 $M$에서 분기하고, (5)의 (iii)에 의해 $K$와 $L$에서도 분기한다. 다시 (4)에 의해 $p$는 $\Delta_K$와 $\Delta_L$을 모두 나누므로 가정과 어긋난다.

**2.** [[ring-of-integers-of-cyclotomic-field|소수의 거듭제곱의 원분체의 정수환]]의 (3)의 (iii)에 의해 두 판별식의 절댓값은 차례로 $2$의 거듭제곱과 $5$의 거듭제곱이다. 1에 의해 교집합은 $\iota(\mathbb{Q})$이다.

**3.** $K = \iota(\mathbb{Q})(\sqrt{2})$, $L = \iota(\mathbb{Q})(\sqrt{3})$이면 판별식은 $8$과 $12$로 서로소가 아니다. 두 체는 차수가 소수 $2$이므로 $K \cap L$은 $\iota(\mathbb{Q})$이거나 $K = L$이다. 이차 수체의 $d$는 하나로 정해지므로(수체 항목의 (6)의 (ii)) $K \ne L$이고 $K \cap L = \iota(\mathbb{Q})$이다. 1의 역은 성립하지 않는다.
:::

:::exercise[판별식의 절댓값이 11 이하인 수체]
$|\Delta_K| \le 11$인 수체 $K$를 모두 구하고, 그 판별식을 적어라.
:::

:::solution
$K$의 차수를 $n$이라 하자. [[discriminant-lower-bound|판별식의 아래 어림]]의 (5)에 의해 $3^n < 44$이므로 $n \le 3$이다.

*$n = 3$인 경우.* 같은 항목의 (1)에서 $\bigl(\frac{3^3}{3!}\bigr)^2 = \frac{81}{4}$이다. 유형이 $(3, 0)$이면 $|\Delta_K| \ge \frac{81}{4} > 20$이다. 유형이 $(1, 1)$이면 $\pi > 3$이므로
$$
\begin{aligned}
|\Delta_K| &\ge \Bigl(\frac{\pi}{4}\Bigr)^2 \cdot \frac{81}{4} \\
&> \frac{9}{16} \cdot \frac{81}{4} = \frac{729}{64} > 11
\end{aligned}
$$
이다. 따라서 차수가 $3$인 것은 없다.

*$n = 1$인 경우.* $K = \iota(\mathbb{Q})$이고 $\Delta_K = 1$이다.

*$n = 2$인 경우.* $K = \iota(\mathbb{Q})(\sqrt{d})$이고 [[discriminant-of-quadratic-field|이차 수체의 판별식]]은 $d \equiv 1 \pmod 4$이면 $d$, 그렇지 않으면 $4d$이다. 앞의 경우 $|d| \le 11$인 $1$이 아닌 제곱 인수가 없는 $d \equiv 1 \pmod 4$는 $-11, -7, -3, 5$이다($9$는 제곱수이다). 뒤의 경우 $|d| \le 2$이므로 $d$는 $-2, -1, 2$이고 판별식은 $-8, -4, 8$이다.

모두 여덟 개이다.

| $K$ | $\Delta_K$ |
|---|---|
| $\iota(\mathbb{Q})$ | $1$ |
| $\iota(\mathbb{Q})(\sqrt{-3})$ | $-3$ |
| $\iota(\mathbb{Q})(\sqrt{-1})$ | $-4$ |
| $\iota(\mathbb{Q})(\sqrt{5})$ | $5$ |
| $\iota(\mathbb{Q})(\sqrt{-7})$ | $-7$ |
| $\iota(\mathbb{Q})(\sqrt{2})$ | $8$ |
| $\iota(\mathbb{Q})(\sqrt{-2})$ | $-8$ |
| $\iota(\mathbb{Q})(\sqrt{-11})$ | $-11$ |
:::

:::exercise[16 번째 원분체의 류수]
$\omega = \omega_{16}$이고 $K = \iota(\mathbb{Q})(\omega)$라 하자. $\Delta_K = 2^{24}$이다. 정수를 복소수 자리에 쓴 것은 $\iota$로 옮긴 수이다.

1. $\mathsf{B}_K < 32$임을 보여라.
2. 노름이 $32$보다 작은 $\{0\}$이 아닌 소 아이디얼은 $2$ 위의 하나와 $17$ 위의 여덟뿐임을 보여라.
3. $\operatorname{Nm}_K(1 + \omega + \omega^3) = 17$임을 보이고 $|\operatorname{Cl}_K| = 1$임을 보여라.
:::

:::solution
**1.** 차수는 $8$이고 유형은 $(0, 4)$이다. $\sqrt{2^{24}} = 2^{12}$, $8^8 = 2^{24}$, $8! = 40320$이고 $\pi > 3$이므로
$$
\begin{aligned}
\mathsf{B}_K &= \Bigl(\frac{4}{\pi}\Bigr)^4 \cdot \frac{8!}{8^8} \cdot 2^{12} \\
&< \frac{256}{81} \cdot \frac{40320}{4096} \\
&= \frac{280}{9} < 32
\end{aligned}
$$
이다.

**2.** [[ring-of-integers-of-cyclotomic-field|소수의 거듭제곱의 원분체의 정수환]]의 (1)에 의해 $2$ 위의 소 아이디얼은 노름이 $2$인 $(1 - \omega)\mathcal{O}_K$ 하나이다. $q$가 홀수인 소수이면 [[splitting-of-primes-in-cyclotomic-fields|원분체에서 소수의 분해]]의 (3)에 의해 $q$ 위의 소 아이디얼의 노름은 $q^f$이고 $f = \operatorname{ord}_{16}(q)$이다. 이것이 $32$보다 작다고 하자. $f \ge 2$이면 $q \le 5$이다. 그런데 $3^2 = 9$, $5^2 \equiv 9 \pmod{16}$이고 $9^2 = 81 \equiv 1 \pmod{16}$이므로 $q = 3$과 $q = 5$에서는 $f = 4$이고 노름은 $81$과 $625$이다. 따라서 $f = 1$이고 $q \equiv 1 \pmod{16}$이다. $32$보다 작은 그런 소수는 $17$뿐이고, 그 위의 소 아이디얼은 $\varphi(16) = 8$개이다.

**3.** $K$의 원소의 노름은 갈루아 군의 원소로 보낸 값의 곱이다. $\alpha = 1 + \omega + \omega^3$, $\zeta = \omega^2$이라 하자. $\zeta^2 = \omega^4 = i$이다. $\omega$를 $\omega^9 = -\omega$로 보내는 자기동형으로 짝을 지어 곱하면
$$
\begin{aligned}
\beta &= (1 + \omega + \omega^3)(1 - \omega - \omega^3) \\
&= 1 - \omega^2(1 + \omega^2)^2 \\
&= 1 - \zeta - 2\zeta^2 - \zeta^3
\end{aligned}
$$
이다. 다시 $\zeta$를 $-\zeta$로 보내는 자기동형으로 짝을 지으면
$$
\begin{aligned}
&(1 - 2\zeta^2)^2 - (\zeta + \zeta^3)^2 \\
&\quad = (1 - 2i)^2 - i(1 + i)^2 \\
&\quad = (-3 - 4i) + 2 = -1 - 4i
\end{aligned}
$$
이다. 갈루아 군의 원소 $8$개를 이렇게 넷씩 묶으면 $i$를 $i$로 보내는 넷의 곱이 $-1 - 4i$이고, $i$를 $-i$로 보내는 넷의 곱은 $-1 + 4i$이다. 따라서 $\operatorname{Nm}_K(\alpha) = 1 + 16 = 17$이다.

[[norm-of-an-ideal|정수환의 아이디얼과 노름]]의 (2)의 (ii)와 (6)의 (ii)에 의해 $\alpha\mathcal{O}_K$는 $17$ 위의 소 아이디얼이다. $17$ 위의 다른 소 아이디얼은 [[galois-group-permutes-primes|갈루아 군은 한 소수 위의 소 아이디얼을 서로 옮긴다]]의 (3)에 의해 갈루아 군의 어떤 $\sigma$에 대하여 $\sigma(\alpha\mathcal{O}_K) = \sigma(\alpha)\mathcal{O}_K$이므로 역시 주 아이디얼이다. 노름이 $\mathsf{B}_K$ 이하인 소 아이디얼이 모두 주 아이디얼이므로 [[minkowski-bound|민코프스키 한계]]의 (3)에 의해 $|\operatorname{Cl}_K| = 1$이다.
:::

:::exercise[완전히 갈라지지만 노름이 19 인 원소는 없는 체]
$\gamma$가 $g = X^3 - 7$을 옮긴 다항식의 근이고 $K = \iota(\mathbb{Q})(\gamma)$라 하자. [[class-number-by-minkowski-bound|민코프스키 한계로 류군 구하기]]의 (3)과 그 기호 $P_2$, $P_3$을 쓴다. 정수를 복소수 자리에 쓴 것은 $\iota$로 옮긴 수이다.

1. $19$가 $K$에서 완전히 갈라짐을 보여라.
2. $p$가 소수이고 법 $7$로 $0, 1, 6$ 가운데 어느 것과도 합동이 아니면, 노름이 $p$인 $\mathcal{O}_K$의 아이디얼은 주 아이디얼이 아님을 보여라. $19$ 위의 세 소 아이디얼은 주 아이디얼인가?
3. $g(4) = 57$, $g(9) = 722$를 써서 $19$ 위의 세 소 아이디얼의 류가 모두 $[P_2]$임을 보여라.
:::

:::solution
**1.** $g(4) = 57 = 3 \cdot 19$, $g(6) = 209 = 11 \cdot 19$, $g(9) = 722 = 2 \cdot 19^2$이므로 $4$, $6$, $9$는 $g$의 법 $19$ 근이고 서로 합동이 아니다. $\mathcal{O}_K = \iota(\mathbb{Z})[\gamma]$이므로 [[dedekind-factorization-theorem|최소다항식으로 소수를 분해하기 (데데킨트)]]의 (4)의 (ii)에 의해 $19$는 완전히 갈라진다. $r = 4, 6, 9$에 해당하는 소 아이디얼을 $P_{(r)} = 19\mathcal{O}_K + (\gamma - r)\mathcal{O}_K$라 하자. 같은 항목의 (2)에 의해 정수 $k$에 대하여 $\gamma - k \in P_{(r)}$인 것은 정확히 $k \equiv r \pmod{19}$일 때이다.

**2.** 노름이 $p$인 주 아이디얼이 있으면 [[norm-of-an-ideal|정수환의 아이디얼과 노름]]의 (2)의 (ii)에 의해 노름이 $p$이거나 $-p$인 원소가 있다. 류군 항목의 (3)의 (ii)의 식에서 원소의 노름은 법 $7$로 $a^3$과 합동이고, 세제곱은 법 $7$로 $0, 1, 6$뿐이다. 이 세 류는 부호를 바꾸어도 그대로이므로 $p$도 $0, 1, 6$ 가운데 하나와 합동이어야 한다. $19 \equiv 5 \pmod 7$이므로 $19$ 위의 세 소 아이디얼은 모두 주 아이디얼이 아니다.

**3.** $(\gamma - 4)\mathcal{O}_K$의 노름은 $57 = 3 \cdot 19$이다. 노름이 $3$인 소 아이디얼은 $P_3$뿐이고, $19$ 위의 소 아이디얼 가운데 $\gamma - 4$를 원소로 갖는 것은 $P_{(4)}$뿐이므로 $(\gamma - 4)\mathcal{O}_K = P_3 P_{(4)}$이다. 류군 항목의 (3)의 (v)에 의해 $[P_3] = [P_2]^2$이고 $[P_2]^3$은 항등원이므로 $[P_{(4)}] = [P_2]^{-2} = [P_2]$이다.

$(\gamma - 9)\mathcal{O}_K$의 노름은 $2 \cdot 19^2$이다. 노름이 $2$인 소 아이디얼은 $P_2$뿐이고 $19$ 위의 소 아이디얼 가운데 나오는 것은 $P_{(9)}$뿐이므로 $(\gamma - 9)\mathcal{O}_K = P_2 P_{(9)}^2$이다. 따라서 $[P_{(9)}]^2 = [P_2]^{-1} = [P_2]^2$이다. 양변을 제곱하면 원소가 $3$개인 군에서 $[P_{(9)}]^4 = [P_{(9)}]$이고 $[P_2]^4 = [P_2]$이므로 $[P_{(9)}] = [P_2]$이다.

끝으로 $P_{(4)} P_{(6)} P_{(9)} = 19\mathcal{O}_K$이므로 $[P_{(6)}] = [P_2]^{-2} = [P_2]$이다. 세 소 아이디얼은 어느 것도 주 아이디얼이 아니지만 셋의 곱은 주 아이디얼이다.
:::
