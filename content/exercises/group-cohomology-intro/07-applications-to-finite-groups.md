---
written_by: Claude
status: reviewed
added: 2026-12-30
---

:::exercise[ℤ₄ × ℤ₂의 ℤ₂에 의한 중심 확대]
$Q = \mathbb{Z}_4 \times \mathbb{Z}_2$, $A = \mathbb{Z}_2$라 하고 $A$를 자명한 $Q$-가군으로 본다. $u$, $v$와, 중심 확대 $(E, j, \pi)$의 원상 $x$, $y$가 주는 $x^4 = j(a)$, $y^2 = j(b)$, $xyx^{-1}y^{-1} = j(c)$는 [[second-cohomology-of-a-product-of-two-cyclic-groups|두 순환군의 직곱의 2차 코호몰로지]]의 것이다.

1. $Q$의 $A$에 의한 중심 확대는 동치까지 보아 몇 개인가? 그 가운데 $E$가 아벨군인 것은 몇 개인가?
2. $E$가 아벨군인 확대마다 $E$가 순환군들의 어떤 직곱과 동형인지 정하라. 동치가 아닌데 가운데 군이 동형인 두 확대가 있는가?
3. $Q$의 $A$에 의한 중심 확대 가운데 $Q$의 [[schur-cover|슈어 덮개]]인 것은 정확히 $c = [1]$인 것임을 보여라.
:::

:::solution
$m = 4$, $n = 2$이고 $\gcd(4, 2) = 2$이다. $4A = 2A = \{[0]\}$이고 $T_2(A) = A$이다.

1. 두 순환군의 직곱의 2차 코호몰로지의 (4)에 의해 $H^2(Q, A) \cong A \times A \times A$이므로 동치까지 보아 $8$개이고, 확대는 $(a, b, c)$로 정해진다. 같은 항목의 (5)에 의해 $E$가 아벨군인 것은 정확히 $c = [0]$일 때이므로 $4$개이다.

2. $|E| = 16$이고 $E$는 $x$, $y$, $j([1])$로 생성된다. $\pi(x^i) = iu$와 $\pi(y) = v$에서 $y$는 $\langle x \rangle$에 속하지 않는다. $c = [0]$이라 하자.

   - $(a, b) = ([0], [0])$이면 $x^4 = y^2 = e$이다. $([i], [k], [l])$을 $x^iy^kj([l])$로 보내는 전사인 준동형 $\mathbb{Z}_4 \times \mathbb{Z}_2 \times \mathbb{Z}_2 \to E$가 있고, 두 군의 원소가 모두 $16$개이므로 동형사상이다.
   - $(a, b) = ([1], [0])$이면 $x^4 = j([1]) \ne e$이고 $x^8 = e$이므로 $x$의 위수는 $8$이다. $y^2 = e$이므로 $([i], [k])$를 $x^iy^k$로 보내는 준동형 $\mathbb{Z}_8 \times \mathbb{Z}_2 \to E$가 있고, $x$와 $y$와 $j([1]) = x^4$이 상에 있으므로 전사이다. 원소의 개수가 같으므로 $E \cong \mathbb{Z}_8 \times \mathbb{Z}_2$이다.
   - $(a, b) = ([0], [1])$이면 $x^4 = e$이고 $y^2 = j([1])$, $y^4 = e$이다. $([i], [k])$를 $x^iy^k$로 보내는 준동형 $\mathbb{Z}_4 \times \mathbb{Z}_4 \to E$가 앞과 같은 까닭으로 동형사상이다.
   - $(a, b) = ([1], [1])$이면 $y' = x^2y$는 $y'^2 = x^4y^2 = j([1] + [1]) = e$이다. $x$의 위수는 $8$이고 $E$는 $x$와 $y'$으로 생성되므로 둘째 경우와 같이 $E \cong \mathbb{Z}_8 \times \mathbb{Z}_2$이다.

   있다. $(a, b, c)$가 $([1], [0], [0])$인 확대와 $([1], [1], [0])$인 확대는 동치가 아니지만 가운데 군은 모두 $\mathbb{Z}_8 \times \mathbb{Z}_2$와 동형이다.

3. [[schur-multiplier-with-two-generators|ℤ_m × ℤ_n 의 슈어 곱셈자]]의 (1)에 의해 $|H^2(Q, \mathbb{C}^{\times})| = 2 = |A|$이다. 슈어 덮개의 (3)에 의해 $(E, j, \pi)$가 슈어 덮개인 것은 정확히 $j(A) \subseteq \langle \operatorname{Comm}(E) \rangle$일 때이다. $c = [1]$이면 $j([1]) = xyx^{-1}y^{-1}$이므로 성립한다. $c = [0]$이면 $E$가 아벨군이어서 $\langle \operatorname{Comm}(E) \rangle = \{e\}$이고 $j([1]) \ne e$이므로 성립하지 않는다.
:::

:::exercise[세 값이 [1], [2], [1]인 확대에서 세제곱이 항등원인 원소]
$p = 3$이고 $(E, j, \pi)$가 $\mathbb{Z}_3 \times \mathbb{Z}_3$의 $\mathbb{Z}_3$에 의한 중심 확대로서 세 값이 $([1], [2], [1])$이라 하자. 세 값은 [[extensions-of-order-p-cubed|ℤ_p × ℤ_p 의 ℤ_p 에 의한 중심 확대]]의 것이고, $x$, $y$는 $\pi(x) = u$, $\pi(y) = v$인 $E$의 원소이다.

1. $z^3 = e$인 $z \in E$의 개수를 구하라.
2. $j(\mathbb{Z}_3)$에 속하지 않고 위수가 $3$인 원소를 $x$, $y$로 하나 적어라.
3. $E$는 어떤 군과 동형인가? 1의 개수만으로 $E$가 $\operatorname{UT}_3(\mathbb{Z}_3)$과 동형이 아님을 알 수 있는가?
:::

:::solution
1. $\pi(z) = iu + kv$이면 그 항목의 (2)에 의해 $z^3 = j(i \cdot [1] + k \cdot [2]) = j([i + 2k])$이다. $i + 2k \equiv i - k \pmod 3$이므로 $z^3 = e$인 것은 정확히 $i \equiv k \pmod 3$일 때이다. 이런 $\pi(z)$는 $0$, $u + v$, $2u + 2v$의 셋이고 하나마다 원상이 $3$개이므로 모두 $9$개이다.

2. $\pi(xy) = u + v$이므로 $(xy)^3 = e$이고, $\pi(xy) \ne 0$이므로 $xy \notin j(\mathbb{Z}_3)$이다. $xy$의 위수는 $3$이다.

3. $c = [1] \ne [0]$이고 $(a, b) \ne ([0], [0])$이므로 그 항목의 (4)의 표에 의해 $E \cong \mathbb{Z}_9 \rtimes_{4} \mathbb{Z}_3$이다.

   알 수 있다. 표에 의해 $\operatorname{UT}_3(\mathbb{Z}_3)$은 세 값이 $([0], [0], [1])$인 확대의 가운데 군과 동형이고, 그 군에서는 (2)에 의해 $27$개의 원소의 세제곱이 모두 항등원이다. 동형사상은 세제곱이 항등원인 원소의 개수를 지키는데 $9 \ne 27$이다.
:::

:::exercise[이면체군의 중심에 있는 원소 둘인 부분군의 여부분군]
$m \ge 2$가 정수이고 $E = D_{2m}$이 원소가 $4m$개인 [[dihedral-group|이면체군]]이라 하자. $A = \{e, r^m\}$으로 둔다.

1. $A$는 $E$의 정규부분군임을 보여라.
2. $m$이 홀수일 때 $E$의 실로우 $2$-부분군 하나와 그 안의 $A$의 여부분군을 적고, [[gaschutz-splitting-theorem|가쉬츠의 정리]]로 $E$에 $A$의 여부분군이 있음을 보여라. 그런 여부분군을 하나 직접 적어라.
3. $m$이 짝수이면 $E$에 $A$의 여부분군이 없음을 보여라.
:::

:::solution
1. $r^m$은 회전과 교환되고, 이면체군의 (5)에 의해 $sr^ms^{-1} = r^{-m} = r^m$이다. $E$는 $r$과 $s$로 생성되므로 $r^m$은 중심에 속하고 $A$는 정규부분군이다.

2. $m$이 홀수이면 $4m$을 나누는 $2$의 거듭제곱 가운데 가장 큰 것은 $4$이다. $P = \{e, r^m, s, r^ms\}$는 $r^m$과 $s$가 교환되고 둘의 제곱이 $e$이므로 원소가 $4$개인 부분군이고, 실로우 $2$-부분군이다. $R = \{e, s\}$는 $A \cap R = \{e\}$, $AR = P$이므로 $P$에서 $A$의 여부분군이다. $A$는 아벨군이고 원소가 $2$개이므로 가쉬츠의 정리의 (2)에 의해 $E$에 $A$의 여부분군이 있다.

   $K = \{r^{2k} : 0 \le k \le m - 1\} \cup \{r^{2k}s : 0 \le k \le m - 1\}$을 보자. 이면체군의 (3)의 곱의 식에서 회전의 지수가 짝수인 원소끼리의 곱은 지수가 짝수이고(법 $2m$으로 짝수인지는 바뀌지 않는다), 역도 그러하므로 $K$는 원소가 $2m$개인 부분군이다. $m$이 홀수이므로 $r^m \notin K$이고 $A \cap K = \{e\}$이다. $|A| \cdot |K| = 4m = |E|$이므로 [[internal-semidirect-product|여부분군과 내부 반직곱]]의 (4)의 (i)에 의해 $K$는 $A$의 여부분군이다.

3. $K$가 여부분군이라 하자. $|K| = 2m$이므로 $K$의 지표는 $2$이고 [[index-two-subgroup-is-normal|지표가 2인 부분군]]이므로 정규부분군이다. $E/K$는 원소가 $2$개이므로 모든 $g \in E$에서 $g^2 \in K$이다. $m = 2l$이면 $r^m = (r^l)^2 \in K$이므로 $A \cap K = A \ne \{e\}$가 되어 모순이다.

   실로우 $2$-부분군으로 옮겨도 같은 결론이다. 가쉬츠의 정리의 (2)에 의해 $E$의 실로우 $2$-부분군에도 $A$의 여부분군이 없다.
:::

:::exercise[두 변수를 맞바꾸어도 같은 코사이클]
$Q = \mathbb{Z}_m \times \mathbb{Z}_n$을 덧셈 표기로 쓰고 $u = ([1], [0])$, $v = ([0], [1])$이라 하자. $f \in Z^2(Q, \mathbb{C}^{\times})$이고 $\zeta = f(u, v)f(v, u)^{-1}$이다.

1. 모든 정수 $i$, $k$, $i'$, $k'$에 대하여 $x = iu + kv$, $y = i'u + k'v$이면
   $$
   f(x, y)f(y, x)^{-1} = \zeta^{ik' - ki'}
   $$
   임을 보여라.
2. 다음 세 조건이 동치임을 보여라.
   - (가) $f(u, v) = f(v, u)$이다.
   - (나) 모든 $x, y \in Q$에서 $f(x, y) = f(y, x)$이다.
   - (다) $[f] = 1$이다.
3. $(V, \rho)$가 $Q$의 사영 표현이고 $\rho(u) \circ \rho(v) = \rho(v) \circ \rho(u)$이면, 스칼라를 고쳐 $\rho$를 $Q$의 표현으로 만들 수 있음을 보여라.
:::

:::solution
1. [[schur-multiplier-with-two-generators|ℤ_m × ℤ_n 의 슈어 곱셈자]]의 (1)에 의해 $\zeta \in \mu_{\gcd(m, n)}$이고 $[f] = [f_\zeta]$이므로, $f = f_\zeta \cdot d^1h$인 함수 $h : Q \to \mathbb{C}^{\times}$가 있다. $Q$가 아벨군이므로
   $$
   \begin{aligned}
   &(d^1h)(x, y) \\
   &\quad = h(x)h(y)h(x + y)^{-1} \\
   &\quad = (d^1h)(y, x)
   \end{aligned}
   $$
   이다. 따라서
   $$
   \begin{aligned}
   &f(x, y)f(y, x)^{-1} \\
   &\quad = f_\zeta(x, y)f_\zeta(y, x)^{-1} \\
   &\quad = \zeta^{-ki'}\,\zeta^{k'i} = \zeta^{ik' - ki'}
   \end{aligned}
   $$
   이다.

2. (나)에서 (가)가 나오는 것은 분명하다. (가)이면 $\zeta = 1$이므로 1에 의해 (나)이다. 또 같은 항목의 (1)에 의해 $[f]$를 $\zeta$로 보내는 함수가 단사인 준동형이므로 $[f] = 1$인 것은 정확히 $\zeta = 1$, 곧 (가)일 때이다.

3. 같은 항목의 (2)에 의해 $\rho(u) \circ \rho(v) = \zeta\,\rho(v) \circ \rho(u)$이고 $\zeta = f_\rho(u, v)f_\rho(v, u)^{-1}$이다. $V \ne \{0_V\}$이고 $\rho(v) \circ \rho(u)$는 가역이므로 가정에서 $\zeta = 1$이다. 2에 의해 $[f_\rho] = 1$이고, [[projective-representation|사영 표현]]의 (3)에 의해 모든 $x$에서의 값이 $h(x)\rho(x)$인 함수가 표현이 되는 $h$가 있다.
:::

:::exercise[차원이 서로소인 두 사영 표현]
$G$가 유한군이고 $(V, \rho)$, $(V', \rho')$이 $G$의 사영 표현이며 $d = \dim_{\mathbb{C}} V$, $d' = \dim_{\mathbb{C}} V'$이라 하자.

1. $[f_\rho] = [f_{\rho'}]$이고 $\gcd(d, d', |G|) = 1$이면 두 사영 표현을 모두 스칼라를 고쳐 표현으로 만들 수 있음을 보여라. 여기서 $\gcd(d, d', |G|)$는 세 수의 양의 공약수 가운데 가장 큰 것이다.
2. $G = \mathbb{Z}_6 \times \mathbb{Z}_6$에서 $2$차원과 $3$차원의 사영 표현으로, 둘 다 스칼라를 고쳐 표현으로 만들 수 없는 것을 하나씩 찾아라. 1에 어긋나지 않는 까닭은 무엇인가?
3. 2의 군에서 코사이클의 류의 위수가 $6$인 사영 표현의 차원 가운데 가장 작은 것을 구하라.
:::

:::solution
1. 공통인 류를 $\xi$라 하고 그 위수를 $t$라 하자. [[projective-representation|사영 표현]]의 (4)에 의해 $t$는 $d$와 $d'$을 나누고, [[schur-multiplier|슈어 곱셈자]]의 (1)에 의해 $t$는 $|G|$를 나눈다. 따라서 $t = 1$이고 $\xi = 1$이다. 사영 표현의 (3)을 두 사영 표현에 쓰면 된다.

2. [[schur-multiplier-with-two-generators|ℤ_m × ℤ_n 의 슈어 곱셈자]]의 (3)을 $m = n = 6$에 쓴다. $-1 \in \mu_6$의 위수는 $2$이고 $\omega_3 \in \mu_6$의 위수는 $3$이므로, 교환 상수가 $-1$인 $2$차원 사영 표현과 교환 상수가 $\omega_3$인 $3$차원 사영 표현이 있다. 교환 상수가 $1$이 아니므로 그 항목의 (1)에 의해 류가 $1$이 아니고, 사영 표현의 (3)에 의해 둘 다 스칼라를 고쳐 표현으로 만들 수 없다.

   두 교환 상수가 다르므로 두 류가 다르다. 1의 가정 $[f_\rho] = [f_{\rho'}]$이 성립하지 않는다.

3. 류의 위수는 교환 상수의 위수와 같다. 그 항목의 (4)에 의해 교환 상수의 위수가 $6$이면 차원은 $6$의 배수이고, (3)이 $6$차원인 것을 준다. 가장 작은 차원은 $6$이다.
:::

:::exercise[실로우 부분군이 모두 순환군인 군의 사영 표현]
$G$가 유한군이고, $|G|$를 나누는 모든 소수 $q$에서 $G$의 실로우 $q$-부분군이 순환군이라 하자.

1. $H^2(G, \mathbb{C}^{\times}) = \{1\}$임을 보여라.
2. $G$의 슈어 덮개 $(E, j, \pi)$에서는 언제나 $E \cong G$임을 보여라.
3. $n \ge 3$이 홀수이면 $D_n$이 이 조건을 만족함을 보여라.
4. $D_8$의 부분군 $\{e, r^4\}$를 써서 $H^2(D_4, \mathbb{C}^{\times}) \ne \{1\}$임을 보여라. $D_4$에서 깨지는 가정은 무엇인가?
:::

:::solution
1. $|G| = 1$이면 [[schur-multiplier|슈어 곱셈자]]의 (1)에 의해 분명하다. $|G| \ge 2$라 하자. $|G|$를 나누는 소수 $q$마다 실로우 $q$-부분군 $P_q$를 하나씩 잡으면 슈어 곱셈자의 (4)에 의해 $H^2(P_q, \mathbb{C}^{\times}) = \{1\}$이다. [[restriction-to-sylow-subgroups|실로우 부분군으로의 제한]]의 (2)의 (ii)를 $A = \mathbb{C}^{\times}$, $n = 2$에 쓰면 $H^2(G, \mathbb{C}^{\times}) = \{1\}$이다. 이 항목의 계수는 유한집합이 아니어도 된다.

2. [[schur-cover|슈어 덮개]]의 (3)에 의해 $E$가 슈어 덮개이면 핵 $A$의 원소의 개수는 $|H^2(G, \mathbb{C}^{\times})| = 1$이다. $\operatorname{Ker} \pi = j(A) = \{e\}$이므로 $\pi : E \to G$는 전단사인 준동형, 곧 동형사상이다.

3. $|D_n| = 2n$이고 $n$은 홀수이다. 실로우 $2$-부분군은 원소가 $2$개이므로 순환군이다. $q$가 $n$을 나누는 소수이고 $n = q^l n'$, $q \nmid n'$이면 $q$는 홀수이므로 실로우 $q$-부분군의 원소는 $q^l$개이다. $\langle r^{n'} \rangle$은 원소가 $q^l$개인 순환군이므로 그 하나이고, 다른 실로우 $q$-부분군은 [[second-sylow-theorem|실로우 제2 정리]]의 (2)에 의해 이것과 켤레이므로 역시 순환군이다.

4. $D_8$의 $r^k$을 $D_4$의 $r^k$으로, $r^ks$를 $r^ks$로 보내는 함수를 $\pi$라 하자. $8 \mid k - l$이면 $4 \mid k - l$이므로 잘 정해지고, [[dihedral-group|이면체군]]의 (3)의 곱의 식이 두 군에서 같으므로 $\pi$는 전사인 준동형이다. 그 핵은 $\{e, r^4\}$이고 $r^4$은 $D_8$의 $r$, $s$와 교환되므로, $j([0]) = e$, $j([1]) = r^4$으로 $(D_8, j, \pi)$는 $D_4$의 $\mathbb{Z}_2$에 의한 중심 확대이다.

   $rsr^{-1}s^{-1} = r \cdot r = r^2$이므로 $r^4 = (r^2)^2 \in \langle \operatorname{Comm}(D_8) \rangle$이다. 곧 $j(\mathbb{Z}_2) \subseteq \langle \operatorname{Comm}(D_8) \rangle$이고, 슈어 덮개의 (2)에 의해 $\operatorname{Tra}_{D_8} : \widehat{\mathbb{Z}_2} \to H^2(D_4, \mathbb{C}^{\times})$는 단사이다. $\widehat{\mathbb{Z}_2}$에는 $[1]$에서의 값이 $1$인 것과 $-1$인 것의 두 원소가 있으므로 $H^2(D_4, \mathbb{C}^{\times})$의 원소는 둘 이상이다.

   $|D_4| = 8$이므로 $D_4$의 실로우 $2$-부분군은 $D_4$ 자신이고, $D_4$는 아벨군이 아니므로 순환군이 아니다. 깨지는 것은 이 가정이다.
:::

:::exercise[A₄의 슈어 곱셈자와 SL₂(F)]
$F$가 원소가 셋인 [[field|체]]이고 $E = SL_2(F)$라 하자. $V$는 [[alternating-group|교대군]]의 (6)의 $A_4$의 부분군이다.

1. $j([0]) = I_2$, $j([1]) = -I_2$로 $E$가 $A_4$의 $\mathbb{Z}_2$에 의한 중심 확대가 되는 $\pi : E \to A_4$가 있음을 보이고, $|H^2(A_4, \mathbb{C}^{\times})| \ge 2$임을 보여라.
2. $|H^2(A_4, \mathbb{C}^{\times})| \le 2$임을 보여라.
3. $E$가 $A_4$의 슈어 덮개임을 보여라.
4. $A_4$의 차원이 홀수인 사영 표현은 모두 스칼라를 고쳐 표현으로 만들 수 있음을 보여라.
:::

:::solution
1. [[small-projective-special-linear-groups|원소가 적은 체 위의 PSL₂와 SL₂]]의 (3)에 의해 $E/\{I_2, -I_2\} \cong A_4$이다. 표준 준동형에 이 동형사상을 이은 것을 $\pi$라 하면 $\pi$는 전사이고 $\operatorname{Ker} \pi = \{I_2, -I_2\} = j(\mathbb{Z}_2)$이다. $-I_2$는 모든 행렬과 교환되므로 $(E, j, \pi)$는 중심 확대이다. [[special-linear-group-of-degree-two|체 위의 SL₂]]의 (8)에 의해 $-I_2 \in \langle \operatorname{Comm}(E) \rangle$이므로 $j(\mathbb{Z}_2) \subseteq \langle \operatorname{Comm}(E) \rangle$이고, [[schur-cover|슈어 덮개]]의 (2)에 의해 $\operatorname{Tra}_E : \widehat{\mathbb{Z}_2} \to H^2(A_4, \mathbb{C}^{\times})$는 단사이다. $\widehat{\mathbb{Z}_2}$의 원소는 $[1]$에서의 값이 $1$인 것과 $-1$인 것의 둘이다.

2. $|A_4| = 12$이다. $V$는 원소가 $4$개이므로 실로우 $2$-부분군이다. $P = \langle (1\ 2\ 3) \rangle$은 실로우 $3$-부분군이고 순환군이므로 [[schur-multiplier|슈어 곱셈자]]의 (4)에 의해 $H^2(P, \mathbb{C}^{\times}) = \{1\}$이다. $\xi \in H^2(A_4, \mathbb{C}^{\times})$가 $\operatorname{res}_V^{A_4}(\xi) = 1$을 만족하면 $\operatorname{res}_P^{A_4}(\xi) = 1$이기도 하므로 [[restriction-to-sylow-subgroups|실로우 부분군으로의 제한]]의 (2)의 (i)에 의해 $\xi = 1$이다. 곧 준동형 $\operatorname{res}_V^{A_4} : H^2(A_4, \mathbb{C}^{\times}) \to H^2(V, \mathbb{C}^{\times})$는 단사이다.

   $V$의 $e$가 아닌 원소의 위수는 모두 $2$이고 $|V| = 4$이므로 [[elementary-abelian-group|기본 아벨군]]의 (3)에 의해 $V \cong \mathbb{Z}_2 \times \mathbb{Z}_2$이다. 슈어 곱셈자의 (5)와 [[schur-multiplier-with-two-generators|ℤ_m × ℤ_n 의 슈어 곱셈자]]의 (1)에 의해 $|H^2(V, \mathbb{C}^{\times})| = 2$이다. 따라서 $|H^2(A_4, \mathbb{C}^{\times})| \le 2$이다.

3. 1과 2에 의해 $|H^2(A_4, \mathbb{C}^{\times})| = 2 = |\mathbb{Z}_2|$이고 $j(\mathbb{Z}_2) \subseteq \langle \operatorname{Comm}(E) \rangle$이다. 슈어 덮개의 (3)에 의해 $E$는 $A_4$의 슈어 덮개이다.

4. $(V', \rho)$가 $A_4$의 사영 표현이고 $d = \dim_{\mathbb{C}} V'$이 홀수라 하자. [[projective-representation|사영 표현]]의 (4)에 의해 $[f_\rho]$의 위수는 $d$를 나누고, 원소가 $2$개인 군의 원소이므로 $2$도 나눈다. 따라서 $[f_\rho] = 1$이고 사영 표현의 (3)을 쓰면 된다.
:::
