---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-16
---

:::exercise[아홉 번째 원분체의 갈루아 군]
$\omega = \omega_9$, $E = \iota(\mathbb{Q})(\omega)$, $G = \operatorname{Aut}(E/\iota(\mathbb{Q}))$라 하자.

1. $G$의 원소를 $\sigma_a$의 꼴로 모두 적어라.
2. $k = 1, \dots, 6$에서 $\sigma_2^k$를 $\sigma_a$($1 \le a \le 9$)의 꼴로 적고, $G$가 $\sigma_2$로 생성되는 순환군임을 보여라.
3. $\sigma_a(\omega^3) = \omega^3$인 $\sigma_a \in G$를 모두 구하라.
:::

:::solution
1. $1 \le a \le 9$인 정수 가운데 $\gcd(a, 9) = 1$인 것, 곧 $3$으로 나누어떨어지지 않는 것은 $1, 2, 4, 5, 7, 8$이다. [[galois-group-of-cyclotomic-field|원분체의 갈루아 군]]의 (2)의 (iii)에 의해
   $$
   G = \{\sigma_1, \sigma_2, \sigma_4, \sigma_5, \sigma_7, \sigma_8\}
   $$
   이고 이 여섯 원소는 서로 다르다.

2. 원분체의 갈루아 군의 (2)의 (ii)의 $\sigma_a \sigma_b = \sigma_{ab}$를 되풀이하면 $\sigma_2^k = \sigma_{2^k}$이고, 같은 (ii)에 의해 $[2^k] = [a]$이면 $\sigma_{2^k} = \sigma_a$이다. $2^k$를 $9$로 나눈 나머지는 $k = 1, \dots, 6$에서 차례로
   $$
   2,\ 4,\ 8,\ 7,\ 5,\ 1
   $$
   이다($16 = 9 + 7$, $32 = 27 + 5$, $64 = 63 + 1$). 따라서
   $$
   \begin{aligned}
   \sigma_2 &= \sigma_2, & \sigma_2^2 &= \sigma_4, \\
   \sigma_2^3 &= \sigma_8, & \sigma_2^4 &= \sigma_7, \\
   \sigma_2^5 &= \sigma_5, & \sigma_2^6 &= \sigma_1
   \end{aligned}
   $$
   이다. 여기 나온 여섯 원소는 1의 여섯 원소 전부이므로 $G$의 모든 원소는 $\sigma_2$의 거듭제곱이고, $G$는 $\sigma_2$로 생성되는 순환군이다. 또 $\sigma_1 = i_E$이고 $k = 1, \dots, 5$에서 $\sigma_2^k \ne i_E$이므로 $\sigma_2$의 위수는 $6$이다.

3. [[roots-of-unity|1 의 n제곱근]]의 (2)에 의해 $\mu_9$는 $\omega$가 생성하는 군이므로 $\omega^3 \in \mu_9$이다. 원분체의 갈루아 군의 (2)의 (i)과 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (i)에 의해 $\sigma_a(\omega^3) = (\omega^3)^a = \omega^{3a}$이다. 1 의 n제곱근의 (2)에 의해 $\operatorname{ord}(\omega) = 9$이므로, [[order-of-an-element|원소의 위수]]의 (3)에 의해 $\omega^{3a} = \omega^3$인 것은 정확히 $9 \mid 3a - 3$, 곧 $3 \mid a - 1$일 때이다. 1의 여섯 $a$ 가운데 $3 \mid a - 1$인 것은 $1, 4, 7$이다. 따라서 구하는 원소는 $\sigma_1$, $\sigma_4$, $\sigma_7$이다.

   [[cyclotomic-field|원분체]]의 (4)의 (i)을 $9 = 3 \cdot 3$에 쓰면 $\omega^3 = \omega_3$이다. 곧 이 세 원소는 $\omega_3$을 움직이지 않는 $G$의 원소 전부이다.
:::

:::exercise[ζ + ζ⁻¹ 을 고정하는 원소]
$n$이 자연수이고 $\omega = \omega_n$, $E = \iota(\mathbb{Q})(\omega)$, $G = \operatorname{Aut}(E/\iota(\mathbb{Q}))$라 하자. $\zeta$가 원시 $n$제곱근이라 하자.

1. $\gcd(a, n) = 1$인 정수 $a$에 대하여, $\sigma_a(\zeta + \zeta^{-1}) = \zeta + \zeta^{-1}$인 것은 정확히 $n \mid a - 1$이거나 $n \mid a + 1$일 때임을 보여라.
2. 모든 원시 $n$제곱근 $\zeta$에서 $\iota(\mathbb{Q})(\zeta + \zeta^{-1}) = \iota(\mathbb{Q})(\omega + \omega^{-1})$임을 보여라.
:::

:::solution
[[cyclotomic-polynomial|원분다항식]]의 (1)에 의해 $\zeta \ne 0$이고 군 $\mathbb{C}^{\times}$에서 $\operatorname{ord}(\zeta) = n$이다. 따라서 [[order-of-an-element|원소의 위수]]의 (3)에 의해 정수 $k$, $l$에 대하여 $\zeta^k = \zeta^l$인 것은 정확히 $n \mid k - l$일 때이다.

1. 원분체의 갈루아 군의 (2)의 (i)에 의해 $\mu_n$의 원소 $z$에서 $\sigma_a(z) = z^a$이다. $\zeta$와 $\zeta^{-1}$은 군 $\mu_n$([[roots-of-unity|1 의 n제곱근]]의 (2))의 원소이므로 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (ii)에 의해 $\sigma_a(\zeta) = \zeta^a$, $\sigma_a(\zeta^{-1}) = \zeta^{-a}$이다. $\sigma_a$는 환 준동형이므로 $\sigma_a(\zeta + \zeta^{-1}) = \zeta^a + \zeta^{-a}$이다.

   $x = \zeta$, $y = \zeta^a$로 두면 둘 다 $0$이 아니고, 펼쳐 보면
   $$
   \begin{aligned}
   &(x - y)(1 - x^{-1}y^{-1}) \\
   &\quad = x - y - y^{-1} + x^{-1}
   \end{aligned}
   $$
   이다. 곧 $(\zeta + \zeta^{-1}) - (\zeta^a + \zeta^{-a}) = (x - y)(1 - (xy)^{-1})$이다. $\mathbb{C}$는 체이므로 이 곱이 $0$인 것은 정확히 $x = y$이거나 $xy = 1$일 때이다. $x = y$는 $\zeta = \zeta^a$, 곧 $n \mid a - 1$이고, $xy = 1$은 $\zeta^{a+1} = 1 = \zeta^0$, 곧 $n \mid a + 1$이다. 따라서 $\sigma_a(\zeta + \zeta^{-1}) = \zeta + \zeta^{-1}$인 것은 정확히 $n \mid a - 1$이거나 $n \mid a + 1$일 때이다.

2. [[cyclotomic-field|원분체]]의 (1)의 (i)에 의해 $\zeta \in \mu_n \subseteq E$이므로 $\zeta + \zeta^{-1} \in E$이다. 원분체의 (2)에 의해 $E$는 $\iota(\mathbb{Q})$의 유한 확대이므로 [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (3)에 의해 $\zeta + \zeta^{-1} \in E$는 $\iota(\mathbb{Q})$ 위에서 대수적이고, $K_\zeta = \iota(\mathbb{Q})(\zeta + \zeta^{-1})$는 중간체이다.

   $\sigma \in G$에 대하여 $\sigma \in \operatorname{Aut}(E/K_\zeta)$인 것은 정확히 $\sigma(\zeta + \zeta^{-1}) = \zeta + \zeta^{-1}$일 때이다. 앞쪽에서 뒤쪽은 $\zeta + \zeta^{-1} \in K_\zeta$이므로 바로 나온다. 거꾸로 $\sigma$가 $\zeta + \zeta^{-1}$을 고정하면, [[fixed-field|고정체]]의 (1)에 의해 $\sigma$의 고정체 $E^{\{\sigma\}}$는 $E$의 부분체이고, $\sigma \in G$이므로 $\iota(\mathbb{Q})$를 포함하며 $\zeta + \zeta^{-1}$을 포함한다. [[simple-algebraic-extension|단순 대수적 확대]]의 (1)에 의해 $K_\zeta \subseteq E^{\{\sigma\}}$이고, 곧 $\sigma \in \operatorname{Aut}(E/K_\zeta)$이다.

   원분체의 갈루아 군의 (2)의 (iii)에 의해 $G$의 원소는 모두 $\gcd(a, n) = 1$인 $\sigma_a$의 꼴이고 $\theta_n(\sigma_a) = [a]$이다. 따라서 1에 의해
   $$
   \begin{aligned}
   &\theta_n(\operatorname{Aut}(E/K_\zeta)) \\
   &\quad = \{[a] \in U(n) : n \mid a - 1 \\
   &\qquad\quad \text{이거나 } n \mid a + 1\}
   \end{aligned}
   $$
   이다. 오른쪽은 $\zeta$에 따라 달라지지 않으므로 $\theta_n(\operatorname{Aut}(E/K_\zeta)) = \theta_n(\operatorname{Aut}(E/K_\omega))$이다. 원분체의 갈루아 군의 (4)의 (i)에 의해 중간체에 이 부분군을 대응시키는 함수는 단사이므로 $K_\zeta = K_\omega$이다.
:::

:::exercise[아홉 번째 원분체의 중간체]
$\omega = \omega_9$, $E = \iota(\mathbb{Q})(\omega)$라 하자. 문제 1의 결과를 써서, 중간체(곧 $\iota(\mathbb{Q}) \subseteq K$인 $E$의 부분체 $K$)가 정확히 넷임을 보이고, 넷을 모두 적고 각각의 $\iota(\mathbb{Q})$ 위의 차수를 구하라.
:::

:::solution
$G = \operatorname{Aut}(E/\iota(\mathbb{Q}))$로 두자. [[galois-group-of-cyclotomic-field|원분체의 갈루아 군]]의 (1)에 의해 $\theta_9 : G \to U(9)$는 동형사상이고, 문제 1의 2에 의해 $G$는 위수 $6$인 $\sigma_2$로 생성되는 순환군이므로 $U(9)$는 위수 $6$인 $\theta_9(\sigma_2) = [2]$로 생성되는 순환군이다.

[[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (5)에 의해 $U(9)$의 부분군은 $d \in \operatorname{Div}(6) = \{1, 2, 3, 6\}$마다 하나씩, 정확히 넷이고, 같은 항목의 (4)에 의해 원소가 $d$개인 부분군은 $H_d = \{x \in U(9) : x^d = [1]\}$이다. 직접 계산하면
$$
\begin{aligned}
H_1 &= \{[1]\}, \\
H_2 &= \{[1], [8]\}, \\
H_3 &= \{[1], [4], [7]\}, \\
H_6 &= U(9)
\end{aligned}
$$
이다($8^2 = 64 = 63 + 1$, $4^3 = 64$, $7^3 = 343 = 342 + 1$이고, $2^2, 4^2, 5^2, 7^2$을 $9$로 나눈 나머지는 $4, 7, 7, 4$, $2^3, 5^3, 8^3$을 $9$로 나눈 나머지는 모두 $8$이다).

원분체의 갈루아 군의 (4)의 (i)에 의해 중간체는 $U(9)$의 부분군과 일대일로 대응하므로 정확히 넷이고, (4)의 (iii)에 의해 부분군 $S$에 대응하는 중간체 $K$는 $[K : \iota(\mathbb{Q})] = 6 / |S|$를 만족한다. 넷을 차례로 구한다.

- $S = H_6 = U(9)$: $[K : \iota(\mathbb{Q})] = 1$이므로 [[tower-law|탑 법칙]]의 (3)의 (ii)에 의해 $K = \iota(\mathbb{Q})$이다.
- $S = H_1$: $[K : \iota(\mathbb{Q})] = 6 = [E : \iota(\mathbb{Q})]$이므로 같은 이유로 $K = E$이다.
- $S = H_3$: $K$는 $\sigma_1$, $\sigma_4$, $\sigma_7$이 모두 고정하는 $E$의 원소 전체이고 $[K : \iota(\mathbb{Q})] = 2$이다. 문제 1의 3에 의해 $\omega_3 = \omega^3 \in K$이므로 [[simple-algebraic-extension|단순 대수적 확대]]의 (1)에 의해 $\iota(\mathbb{Q})(\omega_3) \subseteq K$이다. [[cyclotomic-field|원분체]]의 (2)에 의해 $[\iota(\mathbb{Q})(\omega_3) : \iota(\mathbb{Q})] = \varphi(3) = 2$이므로, 탑 법칙의 (3)의 (ii)를 $K$와 그 부분체 $\iota(\mathbb{Q})(\omega_3)$에 쓰면 $K = \iota(\mathbb{Q})(\omega_3)$이다.
- $S = H_2$: $K$는 $\sigma_1 = i_E$와 $\sigma_8$이 고정하는 $E$의 원소 전체이고 $[K : \iota(\mathbb{Q})] = 3$이다. 원분체의 갈루아 군의 (5)에 의해 $\sigma_8$은 $E$로 제한한 켤레이고, (5)의 (ii)에 의해 $K = \{z \in E : \overline{z} = z\} = \iota(\mathbb{Q})(\omega + \omega^{-1})$이다.

따라서 중간체는
$$
\begin{aligned}
&\iota(\mathbb{Q}), \quad \iota(\mathbb{Q})(\omega_3), \\
&\iota(\mathbb{Q})(\omega + \omega^{-1}), \quad E
\end{aligned}
$$
의 넷이고, $\iota(\mathbb{Q})$ 위의 차수는 차례로 $1, 2, 3, 6$이다. 차수가 서로 다르므로 이 넷은 서로 다르다.
:::

:::exercise[법 13 의 여섯 항 합 두 개]
$\omega = \omega_{13}$, $E = \iota(\mathbb{Q})(\omega)$이고 $K_2$는 [[subfields-of-cyclotomic-field-of-prime-order|소수 p 의 원분체의 중간체]]의 (2)를 $p = 13$, $e = 2$에 쓴 중간체라 하자.
$$
\begin{aligned}
\eta &= \omega + \omega^3 + \omega^4 \\
&\quad + \omega^9 + \omega^{10} + \omega^{12}, \\
\eta' &= \omega^2 + \omega^5 + \omega^6 \\
&\quad + \omega^7 + \omega^8 + \omega^{11}
\end{aligned}
$$
로 둔다.

1. $\eta + \eta' = -1$이고 $\eta\eta' = -3$임을 보여라.
2. $\eta \in K_2$이고 $\sigma_2(\eta) = \eta'$임을 보여라.
3. $(2\eta + 1)^2 = 13$이고 $K_2 = \iota(\mathbb{Q})(\eta) = \iota(\mathbb{Q})(\iota(\sqrt{13}))$임을 보여라.
:::

:::solution
[[roots-of-unity|1 의 n제곱근]]의 (2)에 의해 $\operatorname{ord}(\omega) = 13$이므로, [[order-of-an-element|원소의 위수]]의 (3)에 의해 정수 $k$를 $13$으로 나눈 나머지가 $r$이면 $\omega^k = \omega^r$이다.

1. $\eta + \eta'$은 $\omega^1, \dots, \omega^{12}$를 한 번씩 더한 것이다. 1 의 n제곱근의 (6)에 의해 $1 + \omega + \dots + \omega^{12} = 0$이므로 $\eta + \eta' = -1$이다.

   $Q = \{1, 3, 4, 9, 10, 12\}$, $N = \{2, 5, 6, 7, 8, 11\}$로 두면 $\eta\eta'$을 펼친 것은 $a \in Q$, $b \in N$인 $36$개의 항 $\omega^{a+b}$의 합이다. $a$마다 $b = 2, 5, 6, 7, 8, 11$의 차례로 $a + b$를 $13$으로 나눈 나머지를 적으면 다음과 같다.

   - $a = 1$: $3, 6, 7, 8, 9, 12$
   - $a = 3$: $5, 8, 9, 10, 11, 1$
   - $a = 4$: $6, 9, 10, 11, 12, 2$
   - $a = 9$: $11, 1, 2, 3, 4, 7$
   - $a = 10$: $12, 2, 3, 4, 5, 8$
   - $a = 12$: $1, 4, 5, 6, 7, 10$

   여기에 $0$은 없고, $1$부터 $12$까지의 각 수는 정확히 세 번 나온다. 따라서
   $$
   \begin{aligned}
   \eta\eta' &= 3(\omega + \omega^2 + \dots + \omega^{12}) \\
   &= 3 \cdot (-1) = -3
   \end{aligned}
   $$
   이다.

2. $[2]^k$를 차례로 계산하면 $2^k$를 $13$으로 나눈 나머지는 $k = 1, \dots, 12$에서 $2, 4, 8, 3, 6, 12, 11, 9, 5, 10, 7, 1$이다. 이 가운데 $k$가 짝수인 자리의 것이 $4, 3, 12, 9, 10, 1$, 곧 $Q$의 원소이고, $a^6 \equiv 1 \pmod{13}$인 $1 \le a \le 12$는 정확히 이 여섯이다($2^k$의 $6$제곱은 $2^{6k}$이고, $2$의 위수가 $12$이므로 원소의 위수의 (2)에 의해 $2^{6k} \equiv 1$인 것은 $12 \mid 6k$, 곧 $k$가 짝수일 때이다).

   소수 p 의 원분체의 중간체의 (2)를 $d = 6$에 쓰면 그 (ii)에 의해 $K_2$는 $a \in Q$인 모든 $\sigma_a$가 고정하는 $E$의 원소 전체이다. $Q$의 원소 $a$는 모두 $[a] = [4]^j$인 정수 $j$를 가지므로(위의 짝수 자리), [[galois-group-of-cyclotomic-field|원분체의 갈루아 군]]의 (2)의 (ii)에 의해 $\sigma_a = \sigma_4^j$이다. 따라서 $\sigma_4(\eta) = \eta$이면 $\eta \in K_2$이다. 원분체의 갈루아 군의 (2)의 (i)에 의해
   $$
   \begin{aligned}
   \sigma_4(\eta) &= \omega^4 + \omega^{12} + \omega^{16} \\
   &\quad + \omega^{36} + \omega^{40} + \omega^{48}
   \end{aligned}
   $$
   이고, 지수를 $13$으로 나눈 나머지는 $4, 12, 3, 10, 1, 9$이므로 $\sigma_4(\eta) = \eta$이다. 같은 방법으로 $\sigma_2(\eta)$의 지수 $2, 6, 8, 18, 20, 24$를 $13$으로 나눈 나머지는 $2, 6, 8, 5, 7, 11$, 곧 $N$의 원소이므로 $\sigma_2(\eta) = \eta'$이다.

3. 1에서 $\eta' = -1 - \eta$이므로 $\eta(-1 - \eta) = -3$, 곧 $\eta^2 + \eta - 3 = 0$이다. 따라서 $(2\eta + 1)^2 = 4(\eta^2 + \eta) + 1 = 12 + 1 = 13$이다. $s = \iota(\sqrt{13})$로 두면 [[square-root-exists|제곱근의 존재]]의 (1)과 [[complex-field|복소수체]]의 (2)에 의해 $s^2 = \iota(13) = 13$이므로 $(2\eta + 1 - s)(2\eta + 1 + s) = 0$이고, $\mathbb{C}$는 체이므로 $2\eta + 1 = s$이거나 $2\eta + 1 = -s$이다.

   $\eta \in \iota(\mathbb{Q})$라 하면 $s = \pm(2\eta + 1) \in \iota(\mathbb{Q})$이므로 $s = \iota(q)$인 유리수 $q$가 있고, $\iota$가 단사이므로 $\sqrt{13} = q \in \mathbb{Q}$이다. $13$은 소수이므로 [[field-extension-examples|체의 확대의 예]]의 (1)에 의해 이것은 거짓이다. 따라서 $\eta \notin \iota(\mathbb{Q})$이고, 같은 이유로 $s \notin \iota(\mathbb{Q})$이다.

   $\eta$는 $X^2 + X - 3$의 근이므로 $\iota(\mathbb{Q})$ 위에서 대수적이고, 2에 의해 $\eta \in K_2$이다. 소수 p 의 원분체의 중간체의 (2)에 의해 $[K_2 : \iota(\mathbb{Q})] = 2$는 소수이므로, [[tower-law|탑 법칙]]의 (6)에 의해 $K_2 = \iota(\mathbb{Q})(\eta)$이다. 또 $s = \pm(2\eta + 1) \in K_2$이고 $s$는 $X^2 - 13$의 근이므로, 같은 이유로 $K_2 = \iota(\mathbb{Q})(s)$이다.
:::

:::exercise[열다섯 번째 원분체의 차수 2 인 중간체]
$\omega = \omega_{15}$, $E = \iota(\mathbb{Q})(\omega)$라 하자.

1. $U(15)$의 모든 원소 $x$에서 $x^4 = [1]$임을 보이고, $U(15)$는 순환군이 아님을 보여라.
2. 원소가 $4$개인 $U(15)$의 부분군은 정확히 셋임을 보여라.
3. $[K : \iota(\mathbb{Q})] = 2$인 중간체 $K$는 정확히 셋이고, $\iota(\mathbb{Q})(\omega_3)$과 $\iota(\mathbb{Q})(\iota(\sqrt{5}))$는 그 가운데 서로 다른 둘임을 보여라.
4. $p$가 소수이면 $p$번째 원분체에서 $\iota(\mathbb{Q})$ 위의 차수가 정해진 중간체는 많아야 하나이다. 3은 "소수"라는 가정을 "자연수"로 바꾸면 이것이 성립하지 않음을 보여 준다. 그 까닭을 갈루아 군의 꼴로 한 문장으로 말하라.
:::

:::solution
1. $1 \le a \le 15$이고 $\gcd(a, 15) = 1$인 정수는 $1, 2, 4, 7, 8, 11, 13, 14$이므로 $U(15) = \{[1], [2], [4], [7], [8], [11], [13], [14]\}$이다. 이 여덟 수의 제곱 $1, 4, 16, 49, 64, 121, 169, 196$을 $15$로 나눈 나머지는 차례로
   $$
   1,\ 4,\ 1,\ 4,\ 4,\ 1,\ 4,\ 1
   $$
   이다. 따라서 모든 $x \in U(15)$에서 $x^2 \in \{[1], [4]\}$이고, $[4]^2 = [16] = [1]$이므로 $x^4 = (x^2)^2 = [1]$이다. [[order-of-an-element|원소의 위수]]의 (2)에 의해 $U(15)$의 모든 원소의 위수는 $4$를 나누므로 $8$이 아니다. [[group-of-units-modulo-n|법 n의 단원군]]의 (5)에 의해 $|U(15)| = 8$이므로, 위수가 $8$인 원소가 없는 $U(15)$는 순환군이 아니다.

2. 1에서 $x^2 = [1]$인 $x$는 $[1], [4], [11], [14]$이고, 나머지 넷 $[2], [7], [8], [13]$은 $x^2 = [4] \ne [1]$, $x^4 = [1]$이므로 위수가 $4$이다. 위수가 $4$인 원소가 생성하는 부분군은
   $$
   \begin{aligned}
   \langle [2] \rangle &= \{[1], [2], [4], [8]\}, \\
   \langle [7] \rangle &= \{[1], [7], [4], [13]\}
   \end{aligned}
   $$
   이고($2^3 = 8$, $7^3 = 343 = 330 + 13$), $[8] \in \langle [2] \rangle$, $[13] \in \langle [7] \rangle$이다.

   $H$가 원소가 $4$개인 부분군이라 하자. $H$가 위수 $4$인 원소 $g$를 가지면 $\langle g \rangle \subseteq H$이고 둘 다 원소가 $4$개이므로 $H = \langle g \rangle$이다. $g$는 $[2], [8]$ 가운데 하나이면 $\langle [2] \rangle$의 원소이므로 $\langle g \rangle \subseteq \langle [2] \rangle$이고 같은 이유로 $H = \langle [2] \rangle$이며, $g$가 $[7], [13]$ 가운데 하나이면 $H = \langle [7] \rangle$이다. $H$가 위수 $4$인 원소를 갖지 않으면 $H$의 원소는 모두 $\{[1], [4], [11], [14]\}$에 들고 원소가 $4$개이므로 $H = \{[1], [4], [11], [14]\}$이다. 이 집합은 곱셈에 대해 닫혀 있고($[4][11] = [44] = [14]$, $[4][14] = [56] = [11]$, $[11][14] = [154] = [4]$, 각 원소의 제곱은 $[1]$) 각 원소가 자기 자신의 역원이므로 부분군이다. $\langle [2] \rangle$, $\langle [7] \rangle$, $\{[1], [4], [11], [14]\}$는 서로 다르므로 원소가 $4$개인 부분군은 정확히 셋이다.

3. [[galois-group-of-cyclotomic-field|원분체의 갈루아 군]]의 (4)의 (i)과 (iii)에 의해 중간체 $K$와 $U(15)$의 부분군 $\theta_{15}(\operatorname{Aut}(E/K))$는 일대일로 대응하고 $[K : \iota(\mathbb{Q})] \cdot |\theta_{15}(\operatorname{Aut}(E/K))| = \varphi(15) = 8$이다. 따라서 $[K : \iota(\mathbb{Q})] = 2$인 $K$는 원소가 $4$개인 부분군과 일대일로 대응하고, 2에 의해 정확히 셋이다.

   [[cyclotomic-field|원분체]]의 (4)의 (i)에 의해 $\iota(\mathbb{Q})(\omega_3) \subseteq E$이고 $\iota(\mathbb{Q})(\omega_5) \subseteq E$이다. 원분체의 (2)에 의해 $[\iota(\mathbb{Q})(\omega_3) : \iota(\mathbb{Q})] = \varphi(3) = 2$이다. [[cyclotomic-field-examples|원분체의 예]]의 (1)의 (iii)에 의해 $\iota(\mathbb{Q})(\iota(\sqrt{5}))$는 $\iota(\mathbb{Q})(\omega_5)$의 중간체 $K_2$이므로 $E$의 부분체이고 $\iota(\mathbb{Q})$ 위의 차수가 $2$이다. 따라서 둘 다 $[K : \iota(\mathbb{Q})] = 2$인 중간체이다.

   [[simple-algebraic-extension|단순 대수적 확대]]의 (3)의 (ii)에 의해 $\iota(\mathbb{Q})(\iota(\sqrt{5}))$의 원소는 유리수 $x$, $y$로 $\iota(x) + \iota(y)\,\iota(\sqrt{5}) = \iota(x + y\sqrt{5})$의 꼴이므로 허수부가 $0$이다. 한편 원분체의 (3)의 (iii)에 의해 $\omega_3$은 실수인 복소수가 아니다. 따라서 $\omega_3 \notin \iota(\mathbb{Q})(\iota(\sqrt{5}))$이고 두 중간체는 서로 다르다.

4. 소수 $p$이면 갈루아 군 $\operatorname{Aut}(E/\iota(\mathbb{Q})) \cong U(p)$는 순환군이어서([[subfields-of-cyclotomic-field-of-prime-order|소수 p 의 원분체의 중간체]]의 (1)) 원소의 개수마다 부분군이 하나뿐이지만, $n = 15$이면 $U(15)$가 순환군이 아니어서 원소가 $4$개인 부분군이 셋 있기 때문이다.
:::

:::exercise[차수가 같은 두 원분체]
$\varphi(5) = \varphi(8) = \varphi(10) = 4$이다.

1. $\iota(\mathbb{Q})(\omega_{10}) = \iota(\mathbb{Q})(\omega_5)$임을 보여라.
2. $\iota(\mathbb{Q})(\omega_5) \ne \iota(\mathbb{Q})(\omega_8)$임을 보여라. 곧 원분체의 $\iota(\mathbb{Q})$ 위의 차수가 같아도 두 원분체가 같다고는 할 수 없다.
:::

:::solution
1. $5 = 2 \cdot 2 + 1$이므로 [[cyclotomic-field|원분체]]의 (4)의 (ii)를 $n = 5$, $m = 2$에 쓰면 $\iota(\mathbb{Q})(\omega_{10}) = \iota(\mathbb{Q})(\omega_5)$이다.

2. $E = \iota(\mathbb{Q})(\omega_5)$, $G = \operatorname{Aut}(E/\iota(\mathbb{Q}))$로 두고, [[galois-group-of-cyclotomic-field|원분체의 갈루아 군]]의 (2)를 $n = 5$에 쓴 $\sigma_2$를 $\tau$로 쓰자. 같은 (2)의 (ii)에 의해 $\tau\tau = \sigma_4$이고, $\mathbb{Z}_5$에서 $[4] \ne [1]$이므로 $\tau\tau = \sigma_4 \ne \sigma_1 = i_E$이다.

   $E = \iota(\mathbb{Q})(\omega_8)$이라 하자. 그러면 $G$는 $8$번째 원분체의 $\iota(\mathbb{Q})$ 위의 자기동형군이기도 하므로, 원분체의 갈루아 군의 (1)을 $n = 8$에 쓰면 $\theta_8 : G \to U(8)$은 동형사상이다. $U(8) = \{[1], [3], [5], [7]\}$이고 $1^2, 3^2, 5^2, 7^2 = 1, 9, 25, 49$를 $8$로 나눈 나머지는 모두 $1$이므로, 모든 $x \in U(8)$에서 $x^2 = [1]$이다. 따라서 모든 $g \in G$에서 $\theta_8(gg) = \theta_8(g)^2 = [1] = \theta_8(i_E)$이고, $\theta_8$이 단사이므로 $gg = i_E$이다. $g = \tau$로 두면 $\tau\tau = i_E$가 되어 위와 어긋난다. 따라서 $\iota(\mathbb{Q})(\omega_5) \ne \iota(\mathbb{Q})(\omega_8)$이다.

   1과 함께 보면, 차수가 $4$인 원분체 $\iota(\mathbb{Q})(\omega_5)$, $\iota(\mathbb{Q})(\omega_{10})$은 같지만 $\iota(\mathbb{Q})(\omega_8)$은 그것과 다르다.
:::
