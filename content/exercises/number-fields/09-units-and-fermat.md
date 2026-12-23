---
written_by: Claude
status: reviewed
added: 2026-12-23
---

:::exercise[네 수체의 기본 가역원계의 길이와 1의 거듭제곱근]
다음 수체 $K$마다 기본 가역원계의 길이 $\rho$와 $\mu(K)$를 구하여라. 정수를 복소수 자리에 쓴 것은 $\iota$로 옮긴 수이다.

1. $X^3 + 2X - 1$을 옮긴 다항식의 복소수 근 $\gamma$를 붙인 $K = \iota(\mathbb{Q})(\gamma)$. 이 체의 차수는 $3$이고 $\Delta_K = -59$이다.
2. $K = \iota(\mathbb{Q})(\omega_9)$
3. $K = \iota(\mathbb{Q})(\omega_{16})$
4. $K = \iota(\mathbb{Q})(\sqrt{-1}, \sqrt{5})$
:::

:::solution
[[dirichlet-unit-theorem|디리클레의 가역원 정리]]의 (3)에 의해 $\rho = r + s - 1$이다. $w = |\mu(K)|$라 하면 [[roots-of-unity-in-a-number-field|수체 안의 1의 거듭제곱근]]의 (1)에 의해 $\mu(K) = \mu_w$이다.

**1.** 판별식이 음수이고 차수가 $3$이므로 유형은 $(1, 1)$이고 $\rho = 1$이다. 차수가 홀수이므로 그 항목의 (5)에 의해 $\mu(K) = \{1, -1\}$이다.

**2.** 유형은 $(0, 3)$이므로 $\rho = 2$이다. $-1$과 $\omega_9$가 $K$에 속하므로 $\mu_{18} \subseteq K$이고 $18 \mid w$이다((2)). (4)에 의해 $\varphi(w) \mid 6$이다. $w = 2^a 3^b m$, $a \ge 1$, $b \ge 2$, $\gcd(m, 6) = 1$로 쓰면
$$
\varphi(w) = 2^{a-1} \cdot 2 \cdot 3^{b-1} \cdot \varphi(m) \ge 6
$$
이고 등호는 $a = 1$, $b = 2$, $\varphi(m) = 1$일 때만 성립한다. $m$은 홀수이므로 $m = 1$이고 $w = 18$이다. 곧 $\mu(K) = \mu_{18}$이다.

**3.** 유형은 $(0, 4)$이므로 $\rho = 3$이다. $16 \mid w$이고 $\varphi(w) \mid 8$이다. $w = 2^a m$, $a \ge 4$, $m$은 홀수로 쓰면 $\varphi(w) = 2^{a-1}\varphi(m) \ge 8$이고 등호는 $a = 4$, $m = 1$일 때만 성립한다. 따라서 $\mu(K) = \mu_{16}$이다.

**4.** $\iota(\mathbb{Q})(\sqrt{5})$의 원소는 모두 실수인 복소수이므로 $\sqrt{-1}$은 거기에 속하지 않는다. 따라서 $K$의 차수는 $4$이다. $\sqrt{-1}$의 매장의 값은 $\sqrt{-1}$이거나 $-\sqrt{-1}$이므로 실매장이 없고, 유형은 $(0, 2)$이며 $\rho = 1$이다.

$\omega_4 = \sqrt{-1} \in K$이므로 $4 \mid w$이고 $\varphi(w) \mid 4$이다. $w = 4k$라 하자. $p \ge 5$인 소수 $p$가 $w$를 나누면 $\varphi(4p) = 2(p - 1) \ge 8$이 $4$를 나누어야 하므로 모순이다. $16 \mid w$이면 $\varphi(16) = 8$, $9 \mid w$이면 $\varphi(9) = 6$, $24 \mid w$이면 $\varphi(24) = 8$이 $4$를 나누어야 하므로 모두 모순이다. 남는 것은 $4$, $8$, $12$이다. $w$가 $8$이거나 $12$이면 $\varphi(w) = 4$이므로 $K$는 $w$번째 원분체이고, $5 \nmid w$이므로 [[splitting-of-primes-in-cyclotomic-fields|원분체에서 소수의 분해]]의 (2)에 의해 $5$는 $K$에서 분기하지 않는다. 그런데 $5$는 $\iota(\mathbb{Q})(\sqrt{5})$에서 분기하므로 [[ramified-primes-and-discriminant|분기하는 소수와 판별식]]의 (5)의 (iii)에 의해 $K$에서도 분기한다. 모순이므로 $w = 4$이고 $\mu(K) = \mu_4$이다.
:::

:::exercise[차수가 6 인 수체에 드는 1의 거듭제곱근의 개수]
$K$가 차수가 $6$인 수체이고 $w = |\mu(K)|$라 하자.

1. $w$는 $2, 4, 6, 14, 18$ 가운데 하나임을 보여라.
2. 다섯 수가 모두 어떤 $K$에서 나타남을 보여라. $2$의 실수인 세제곱근과 여섯제곱근을 $\iota$로 옮긴 복소수를 써도 좋다.
:::

:::solution
**1.** [[roots-of-unity-in-a-number-field|수체 안의 1의 거듭제곱근]]의 (2)와 (4)에 의해 $w$는 짝수이고 $\varphi(w) \mid 6$이다. 소수 $p$가 $w$를 나누면 $\omega_p \in K$이므로 $p - 1 \mid 6$이고 $p$는 $2, 3, 7$ 가운데 하나이다. $w = 2^a 3^b 7^c$, $a \ge 1$이라 하자.

- $c \ge 1$이면 $\varphi(7^c) = 6 \cdot 7^{c-1}$이므로 $c = 1$이고 $\varphi(2^a 3^b) = 1$이다. $a = 1$, $b = 0$이고 $w = 14$이다.
- $c = 0$, $b \ge 1$이면 $\varphi(w) = 2^{a-1} \cdot 2 \cdot 3^{b-1}$이 $6$을 나누므로 $a = 1$이고 $b \le 2$이다. $w$는 $6$이거나 $18$이다.
- $b = c = 0$이면 $2^{a-1} \mid 6$이므로 $a \le 2$이고 $w$는 $2$이거나 $4$이다.

**2.** $\theta$를 $2$의 실수인 세제곱근을 옮긴 복소수라 하자. $X^3 - 2$와 $X^6 - 2$는 [[eisenstein-criterion|아이젠슈타인 판정법]]의 (3)에 의해 $\mathbb{Q}$ 위에서 기약이다.

- $w = 2$: $2$의 실수인 여섯제곱근을 옮긴 복소수를 붙인 체는 차수가 $6$이고 실수인 복소수만 원소로 갖는다. 위 항목의 (5)에 의해 $w = 2$이다.
- $w = 4$: $K = \iota(\mathbb{Q})(\theta, i)$는 차수가 $3$인 실수 부분체에 $i$를 붙인 것이므로 차수가 $6$이다. $4 \mid w$이고, 1의 다섯 수 가운데 $4$의 배수는 $4$뿐이다.
- $w = 14$: $7$번째 원분체는 차수가 $6$이고 $\omega_7$과 $-1$을 원소로 가지므로 $14 \mid w$이다. 1에 의해 $w = 14$이다.
- $w = 18$: $9$번째 원분체는 차수가 $6$이고 마찬가지로 $18 \mid w$이므로 $w = 18$이다.
- $w = 6$: $K = \iota(\mathbb{Q})(\theta, \omega_3)$은 $w = 4$일 때와 같은 까닭으로 차수가 $6$이다. $6 \mid w$이므로 $w$는 $6$이거나 $18$이다. $w = 18$이면 $K$는 $9$번째 원분체이고 그 갈루아 군은 아벨군이므로 모든 부분군이 정규부분군이다. 그러면 [[galois-number-field|갈루아 수체]]의 (4)에 의해 $K$의 모든 부분체가 갈루아 수체인데, (7)의 (ii)에 의해 $\iota(\mathbb{Q})(\theta)$는 갈루아 수체가 아니다. 모순이므로 $w = 6$이다.
:::

:::exercise[판별식이 −59 인 삼차체의 가역원을 읽기]
$\gamma$가 $g = X^3 + 2X - 1$의 실수인 근을 옮긴 복소수이고 $K = \iota(\mathbb{Q})(\gamma)$라 하자. $K$의 차수는 $3$, 유형은 $(1, 1)$이고 $\Delta_K = -59$이다. 정수를 복소수 자리에 쓴 것은 $\iota$로 옮긴 수이다.

1. $\eta = \gamma^2 + 2$가 $K$의 기본 가역원임을 보여라.
2. $1 - 2\gamma$와 $2\gamma^2 - \gamma$를 $\eta$의 거듭제곱과 부호로 써라.
3. $\gamma^2 + 1$은 $\mathcal{O}_K$의 가역원인가?
:::

:::solution
**1.** $\gamma^3 + 2\gamma = 1$이므로 $\gamma\eta = 1$이고 $\eta$는 가역원이다. $\gamma$에 해당하는 실수를 $c$라 하자. $g$는 순증가하고
$$
\begin{aligned}
g(0.45) &= 0.091125 + 0.9 - 1 < 0, \\
g(0.46) &= 0.097336 + 0.92 - 1 > 0
\end{aligned}
$$
이므로 $0.45 < c < 0.46$이다. $K$의 실매장은 $i_K$이고, $\eta$에 해당하는 실수 $x = c^{-1}$은 $1 < x < \frac{1}{0.45} < 2.23$이다. $|\Delta_K| = 59 > 28$이고
$$
x^3 < 2.23^3 < 12 < \Bigl(\frac{59 - 28}{4}\Bigr)^2
$$
이므로(오른쪽은 $60$보다 크다) [[fundamental-units-of-cubic-fields|실매장이 하나인 삼차체의 기본 가역원]]의 (3)에 의해 $\eta$는 기본 가역원이다.

**2.** $\gamma = \eta^{-1}$이다. $\gamma^3 = 1 - 2\gamma$이므로 $1 - 2\gamma = \eta^{-3}$이다. $\gamma^4 = \gamma(1 - 2\gamma) = \gamma - 2\gamma^2$이므로 $2\gamma^2 - \gamma = -\eta^{-4}$이다.

**3.** 전개하면
$$
\begin{aligned}
&(1 - \gamma)(\gamma^2 + 2) \\
&\quad = -\gamma^3 + \gamma^2 - 2\gamma + 2 \\
&\quad = \gamma^2 + 1
\end{aligned}
$$
이다. $\gamma^2 + 1$은 가역원 $\eta$와 $1 - \gamma$의 곱이다. [[class-number-by-minkowski-bound|민코프스키 한계로 류군 구하기]]의 (1)의 (i)에 의해 $\operatorname{Nm}_K(\gamma - 1) = -g(1) = -2$이므로 $1 - \gamma$는 가역원이 아니고, $\gamma^2 + 1$도 가역원이 아니다.
:::

:::exercise[1 + ω + ⋯ + ωᵏ⁻¹ 과 실수인 가역원]
$p$는 홀수인 소수이고 $\omega = \omega_p$, $K = \iota(\mathbb{Q})(\omega)$이다. $U$는 $\mathcal{O}_K$의 실수인 가역원 전체의 집합이다.

1. $1 \le k \le p - 1$이고 $u = 1 + \omega + \cdots + \omega^{k-1}$이라 하자. $u$가 가역원임을 보이고, $2j \equiv k - 1 \pmod p$인 정수 $j$에 대하여 $\omega^{-j}u$가 실수인 가역원임을 보여라.
2. $p = 11$, $k = 4$와 $p = 7$, $k = 2$에서 $0 \le j \le p - 1$인 $j$를 구하고 $\omega^{-j}u$를 $\omega$의 거듭제곱의 합으로 써라.
3. $U$가 $\mathcal{O}_K^{\times}$의 부분군이고 $[\mathcal{O}_K^{\times} : U] = p$임을 보여라.
:::

:::solution
**1.** $u = (1 - \omega^k)(1 - \omega)^{-1}$이고 $p \nmid k$이므로 [[ring-of-integers-of-cyclotomic-field|소수의 거듭제곱의 원분체의 정수환]]의 (5)의 (i)에 의해 $u$는 가역원이다. $\overline{\omega} = \omega^{-1}$이므로
$$
\begin{aligned}
\overline{u} &= 1 + \omega^{-1} + \cdots + \omega^{-(k-1)} \\
&= \omega^{-(k-1)}u
\end{aligned}
$$
이다. $x = \omega^{-j}u$라 하면
$$
\overline{x} = \omega^{j}\,\omega^{-(k-1)}u = \omega^{2j-(k-1)}x = x
$$
이다. 따라서 $x$는 실수인 가역원이다.

**2.** $p = 11$, $k = 4$이면 $2j \equiv 3 \pmod{11}$에서 $j = 7$이고 $\omega^{-7} = \omega^4$이므로
$$
\omega^{-7}u = \omega^4 + \omega^5 + \omega^6 + \omega^7
$$
이다. $p = 7$, $k = 2$이면 $2j \equiv 1 \pmod 7$에서 $j = 4$이고 $\omega^{-4} = \omega^3$이므로 $\omega^{-4}u = \omega^3 + \omega^4$이다. 두 합은 모두 $\omega^a$과 $\omega^{-a}$이 짝을 이룬다.

**3.** [[units-of-prime-cyclotomic-fields|p 번째 원분체의 가역원]]의 (3)의 (i)과 (ii)에 의해, 모든 $v \in \mathcal{O}_K^{\times}$는 $v = \omega^k x$($k$는 정수, $x \in U$)의 꼴이고 $[k] \in \mathbb{Z}_p$는 $v$로 정해진다. $v$에 $[k]$를 대응시키는 함수를 $\psi$라 하자. $v = \omega^k x$, $v' = \omega^{k'}x'$이면 $vv' = \omega^{k+k'}xx'$이고 $xx'$은 실수인 가역원이므로 $\psi(vv') = [k + k']$이다. 곧 $\psi : \mathcal{O}_K^{\times} \to \mathbb{Z}_p$는 군 준동형이다. $\psi(\omega^k) = [k]$이므로 전사이고, 핵은 정확히 $U$이다. 따라서 $U$는 부분군이고 [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 지표는 $|\mathbb{Z}_p| = p$이다.
:::

:::exercise[판별식이 −283 인 삼차체에서 가역원으로 류수 정하기]
$\gamma$가 $g = X^3 + 4X - 1$의 실수인 근을 옮긴 복소수이고 $K = \iota(\mathbb{Q})(\gamma)$라 하자. 정수를 복소수 자리에 쓴 것은 $\iota$로 옮긴 수이다.

1. $\mathcal{O}_K = \iota(\mathbb{Z})[\gamma]$이고 $\Delta_K = -283$이며 유형이 $(1, 1)$임을 보여라. 또 $\gamma^{-1}$이 $K$의 기본 가역원임을 보여라.
2. $\mathsf{B}_K < 5$임을 보이고, 노름이 $2$인 하나뿐인 소 아이디얼 $P_2$에 대하여 $P_2^2 = (\gamma - 1)\mathcal{O}_K$이고 $\operatorname{Cl}_K = \{[\mathcal{O}_K], [P_2]\}$임을 보여라.
3. $P_2$가 주 아이디얼이면 $1 - \gamma$와 $\gamma(1 - \gamma)$ 가운데 하나는 $\mathcal{O}_K$의 원소의 제곱임을 보여라.
4. $17$ 위의 소 아이디얼을 써서 3의 두 수가 모두 제곱이 아님을 보이고 $|\operatorname{Cl}_K| = 2$임을 보여라.
:::

:::solution
**1.** $g(1) = 4$, $g(-1) = -6$이므로 $g$는 유리수 근이 없고 기약이며, 판별식은 $-4 \cdot 4^3 - 27 = -283$이다. $17^2 = 289 > 283$이고 $283$은 $2, 3, 5, 7, 11, 13$으로 나누어떨어지지 않으므로 소수이다. [[discriminant-and-index|판별식과 지표]]의 (3)에 의해 $\mathcal{O}_K = \iota(\mathbb{Z})[\gamma]$이고 $\Delta_K = -283$이며, 음수이므로 유형은 $(1, 1)$이다.

$\gamma(\gamma^2 + 4) = 1$이므로 $\gamma$는 가역원이다. $\gamma$에 해당하는 실수를 $c$라 하면 $g(0.2) < 0 < g(0.25)$이므로 $0.2 < c < 0.25$이고 $4 < c^{-1} < 5$이다.
$$
(c^{-1})^3 < 125 < \Bigl(\frac{283 - 28}{4}\Bigr)^2
$$
이므로 [[fundamental-units-of-cubic-fields|실매장이 하나인 삼차체의 기본 가역원]]의 (3)에 의해 $\gamma^{-1}$은 기본 가역원이다.

**2.** $\pi > 3$이고 $16.85^2 > 283$이므로 $\mathsf{B}_K < \frac{8}{27} \cdot 16.85 < 5$이다. [[dedekind-factorization-theorem|최소다항식으로 소수를 분해하기 (데데킨트)]]로 $2$와 $3$을 분해한다.

- 법 $2$에서 $g = (X + 1)(X^2 + X + 1)$이므로 $2\mathcal{O}_K = P_2 Q$이고 노름은 $2$와 $4$이다.
- 법 $3$에서 $g(0) = -1$, $g(1) = 4$, $g(-1) = -6$이므로 근은 $[-1]$ 하나이다. $3$은 $\Delta_K$를 나누지 않아 분기하지 않으므로 노름이 $3$인 소 아이디얼 $P_3$ 하나와 노름이 $9$인 것 하나가 있다.

노름이 $5$보다 작은 소 아이디얼은 $P_2$, $Q$, $P_3$이다. $(\gamma + 1)\mathcal{O}_K$의 노름은 $|g(-1)| = 6$이므로 $P_2 P_3$이다. $(\gamma - 1)\mathcal{O}_K$의 노름은 $|g(1)| = 4$이므로 $P_2^2$이거나 $Q$이다. 법 $2$에서 $X^2 + X + 1$은 $X - 1$을 나누지 않으므로 데데킨트 항목의 (2)에 의해 $\gamma - 1 \notin Q$이다. 따라서 $(\gamma - 1)\mathcal{O}_K = P_2^2$이다. 이 세 등식에서 $[P_2]^2$은 항등원이고 $[Q] = [P_3] = [P_2]^{-1} = [P_2]$이다. [[minkowski-bound|민코프스키 한계]]의 (2)의 (i)에 의해 $\operatorname{Cl}_K = \{[\mathcal{O}_K], [P_2]\}$이다.

**3.** $P_2 = \alpha\mathcal{O}_K$라 하자. $\alpha^2\mathcal{O}_K = (1 - \gamma)\mathcal{O}_K$이므로 $1 - \gamma = v\alpha^2$인 가역원 $v$가 있다. $\mu(K) = \{1, -1\}$이고 $\gamma^{-1}$이 기본 가역원이므로 $v$는 어떤 정수 $k$에 대하여 $\gamma^k$이거나 $-\gamma^k$이다. $K$의 원소는 모두 실수인 복소수이고 $1 - \gamma$, $\alpha^2$, $\gamma$에 해당하는 실수는 양수이므로 $v = \gamma^k$이다. $k = 2l$이면 $1 - \gamma = (\gamma^l\alpha)^2$이다. $k = 2l - 1$이면 $\gamma(1 - \gamma) = (\gamma^l\alpha)^2$이다. $\gamma^l\alpha \in \mathcal{O}_K$이다.

**4.** $g(-2) = -17$이므로 [[class-number-by-minkowski-bound|민코프스키 한계로 류군 구하기]]의 (1)의 (ii)에 의해 $P = (\gamma + 2)\mathcal{O}_K$는 노름이 $17$인 소 아이디얼이다. $\gamma - (-2) \in P$이고 $\mathcal{O}_K = \iota(\mathbb{Z})[\gamma]$이므로, $\beta \in \mathcal{O}_K$마다 $\beta - m \in P$인 정수 $m$이 있다. 또 정수가 $P$에 속하는 것은 정확히 $17$의 배수일 때이다.

$1 - \gamma - 3 \in P$이고 $\gamma(1 - \gamma) - (-6) \in P$이다. 따라서 $1 - \gamma = \beta^2$이면 $m^2 \equiv 3$, $\gamma(1 - \gamma) = \beta^2$이면 $m^2 \equiv -6 \equiv 11 \pmod{17}$인 정수 $m$이 있다. 그런데 제곱수는 법 $17$로
$$
0, 1, 4, 9, 16, 8, 2, 15, 13
$$
가운데 하나이고 여기에 $3$과 $11$은 없다. 3에 의해 $P_2$는 주 아이디얼이 아니므로 $[P_2] \ne [\mathcal{O}_K]$이고 $|\operatorname{Cl}_K| = 2$이다. 노름이 $2$인 원소를 찾다가 못 찾은 것이 아니라, 가역원을 모두 알기 때문에 없다고 말할 수 있다.
:::

:::exercise[12 번째 원분체의 가역원 1 − ω]
$\omega = \omega_{12}$이고 $K = \iota(\mathbb{Q})(\omega)$라 하자.

1. $\omega^2(1 - \omega^2) = 1$임을 보이고, $u = 1 - \omega$가 $\mathcal{O}_K$의 가역원임을 보여라.
2. $\mu(K) = \mu_{12}$임을 보여라.
3. $u = \zeta x$이고 $\overline{x} = x$인 $\zeta \in \mu(K)$와 $x \in K$는 없음을 보여라. [[units-of-prime-cyclotomic-fields|p 번째 원분체의 가역원]]의 (3)의 (i)과 견주어라.
4. $u^2$은 $\zeta x$($\zeta \in \mu(K)$, $\overline{x} = x$)의 꼴로 쓸 수 있음을 보여라.
:::

:::solution
**1.** $\omega^2 = \omega_6$은 위수가 $6$이므로 $\omega^6 = -1$이고 $\omega^2 \ne -1$이다.
$$
0 = \omega^6 + 1 = (\omega^2 + 1)(\omega^4 - \omega^2 + 1)
$$
에서 $\omega^4 - \omega^2 + 1 = 0$이다. 곧 $\omega^2(1 - \omega^2) = 1$이다. 따라서
$$
(1 - \omega) \cdot \omega^2(1 + \omega) = 1
$$
이고 둘째 인수가 $\mathcal{O}_K$에 속하므로 $u$는 가역원이다.

**2.** $w = |\mu(K)|$라 하면 [[roots-of-unity-in-a-number-field|수체 안의 1의 거듭제곱근]]의 (2)와 (4)에 의해 $12 \mid w$이고 $\varphi(w) \mid 4$이다. $w = 2^a 3^b m$, $a \ge 2$, $b \ge 1$, $\gcd(m, 6) = 1$로 쓰면 $\varphi(w) = 2^{a-1} \cdot 2 \cdot 3^{b-1} \cdot \varphi(m) \ge 4$이고 등호는 $a = 2$, $b = 1$, $m = 1$일 때만 성립한다. 따라서 $w = 12$이다.

**3.** $\overline{u} = 1 - \omega^{-1} = -\omega^{-1}(1 - \omega)$이므로
$$
u\,\overline{u}^{\,-1} = -\omega = \omega^7
$$
이다. $u = \zeta x$, $\zeta = \omega^k$, $\overline{x} = x$이면 $\overline{\zeta} = \zeta^{-1}$이므로 $u\,\overline{u}^{\,-1} = \zeta^2 = \omega^{2k}$이다. $\omega$의 위수가 $12$이므로 $2k \equiv 7 \pmod{12}$이어야 하는데, 왼쪽은 짝수이고 $7$은 홀수이므로 불가능하다. $n$이 홀수인 소수 $p$이면 $2$가 법 $p$로 역원을 가져 이런 $k$를 언제나 찾을 수 있다. $p$번째 원분체에서 되던 일이 $12$번째 원분체에서는 되지 않는다.

**4.** 3에서 $u^2 = \omega^{14}\,\overline{u^2} = \omega^2\,\overline{u^2}$이다. $x = \omega^{-1}u^2$이라 하면
$$
\overline{x} = \omega\,\overline{u^2} = \omega \cdot \omega^{-2}u^2 = x
$$
이고 $u^2 = \omega x$이다.
:::

:::exercise[합동식으로 보는 페르마 방정식의 첫째 경우]
$p$는 홀수인 소수이다.

1. $p \nmid a$인 정수 $a$의 다섯제곱은 법 $25$로 $1, 7, 18, 24$ 가운데 하나와 합동임을 보여라. 이것만으로 지수 $5$의 페르마 방정식의 첫째 경우의 해가 없음을 보여라. 여기서 $p = 5$이다.
2. $1^7 + 2^7 \equiv 3^7 \pmod{343}$임을 확인하여라. 1과 같은 방법으로 지수 $7$의 첫째 경우를 법 $49$나 법 $343$에서 없앨 수 있는가?
3. 지수 $7$의 첫째 경우의 해가 없다는 것은 무엇으로 말할 수 있는가? 2의 세 수가 지수 $7$의 방정식의 해가 아니라는 것과 어떻게 함께 성립하는가?
:::

:::solution
**1.** $a = 5k + r$이면 $a^5 - r^5$은 $25$의 배수이다. 실제로 이항 전개에서
$$
(5k + r)^5 = r^5 + 5 \cdot 5k\,r^4 + \cdots
$$
이고 $r^5$ 말고는 모두 $25$의 배수이다. 그러므로 $r = 1, 2, 3, 4$만 보면 되고 $1$, $32 \equiv 7$, $243 \equiv 18$, $1024 \equiv 24$이다. 이 네 수에서 둘을 골라(같은 것도 허락한다) 더하면 법 $25$로
$$
\begin{gathered}
2,\ 8,\ 19,\ 0,\ 14, \\
0,\ 6,\ 11,\ 17,\ 23
\end{gathered}
$$
이고 여기에는 $1, 7, 18, 24$가 없다. $x$, $y$, $z$가 모두 $5$로 나누어떨어지지 않으면 $x^5 + y^5 \not\equiv z^5 \pmod{25}$이므로 첫째 경우의 해는 없다.

**2.** $3^7 = 2187$, $1 + 2^7 = 129$이고 $2187 - 129 = 2058 = 6 \cdot 343$이다. 따라서 $1, 2, 3$은 $7$로 나누어떨어지지 않으면서 법 $343$으로, 따라서 법 $49$로도 합동식을 만족한다. 두 법에서는 합동식이 풀리므로 1의 방법으로 없앨 수 없다.

**3.** [[kummer-first-case|정칙 소수에 대한 페르마 방정식의 첫째 경우]]의 (6)이 말해 준다. 그 증명은 합동식의 해를 세는 것이 아니라, $7$이 정칙 소수라는 것을 써서 $x + \omega_7 y$를 가역원과 일곱제곱의 곱으로 쓰고 계수를 견준다. 이 단계는 정수의 등식 $x^7 + y^7 = z^7$에서 시작하므로, 합동식만 만족하는 $1, 2, 3$에는 쓸 수 없다. $1 + 2^7 = 129$와 $3^7 = 2187$은 다른 수이다.
:::
