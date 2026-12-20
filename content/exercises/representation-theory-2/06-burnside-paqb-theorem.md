---
written_by: Claude
status: reviewed
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "16장 Burnside's pq Theorem, Lemma 16.2 (p.73)와 Proposition 16.3 의 증명 끝 (p.75) — 문제 '충실한 기약 표현에서 값이 0 이 아닌 원소'와 같은 발상. 출처는 ρ(g) 가 ρ(G) 의 중심에 든다고 결론하고, Proposition 16.3 의 증명은 ker ρ = 1 인 경우를 따로 다룬다"
  - ref: singh-representation-theory-of-finite-groups
    loc: "16장 Burnside's pq Theorem 첫머리 (p.73) — 문제 '원소가 100 개 이하인 비아벨 단순군의 원소의 개수'와 관련된 말. 출처는 서로 다른 세 소수로 나누어지는 위수의 군은 가해군이 아닐 수 있다며 A₅ 를 든다('think of A5')"
added: 2026-12-20
---

:::exercise[1 과 ω₈ 의 평균의 상의 곱]
$\omega = \omega_8$이고 $E = \iota(\mathbb{Q})(\omega)$, $G = \operatorname{Aut}(E/\iota(\mathbb{Q}))$는 [[galois-conjugates-of-algebraic-integers|원분체의 자기동형과 대수적 정수]]에서 $m = 8$로 둔 것이다. $\alpha = \iota(2)^{-1}(1 + \omega)$로 둔다.

1. $\omega^4 = -1$이고 $\omega^2 + \omega^{-2} = 0$임을 보여라.
2. $t = \omega + \omega^{-1}$로 두면 $t^2 = 2$이고 $\omega^3 + \omega^{-3} = -t$임을 보여라.
3. 원분체의 자기동형과 대수적 정수의 (3)의 곱 $P = \prod_{\sigma \in G} \sigma(\alpha)$가 $\iota(1/8)$임을 보이고, 이것으로 $\alpha$가 대수적 정수가 아님을 보여라.
4. 3의 결론을 [[averages-of-roots-of-unity-that-are-algebraic-integers|대수적 정수인 1 의 거듭제곱근의 평균]]의 (3)과 맞춰 보라.
:::

:::solution
1. [[roots-of-unity|1 의 거듭제곱근]]의 (2)에 의해 $\operatorname{ord}(\omega) = 8$이므로 $\omega^8 = 1$이고 $\omega^4 \ne 1$이다. $(\omega^4)^2 = 1$이므로 $(\omega^4 - 1)(\omega^4 + 1) = 0$이고 체에서 $\omega^4 = -1$이다. 따라서 $\omega^{-2} = \omega^{-2}\omega^8 = \omega^6 = \omega^4\omega^2 = -\omega^2$이고 $\omega^2 + \omega^{-2} = 0$이다.

2. $t^2 = \omega^2 + 2 + \omega^{-2} = 2$이다. 1에서 $\omega^3 = \omega^4\omega^{-1} = -\omega^{-1}$이고 $\omega^{-3} = \omega^{-4}\omega = -\omega$이므로 $\omega^3 + \omega^{-3} = -t$이다.

3. [[galois-group-of-cyclotomic-field|원분체의 갈루아 군]]의 (2)의 (iii)에 의해 $G = \{\sigma_1, \sigma_3, \sigma_5, \sigma_7\}$이고 넷은 서로 다르며, (2)의 (i)에 의해 $\sigma_a(\omega) = \omega^a$이다. $\sigma_a$는 $\iota(\mathbb{Q})$의 원소를 고정하는 환 준동형이므로 $\sigma_a(\alpha) = \iota(2)^{-1}(1 + \omega^a)$이다. $\omega^7 = \omega^{-1}$, $\omega^5 = \omega^{-3}$이므로
   $$
   \begin{aligned}
   &(1 + \omega)(1 + \omega^7) = 2 + t, \\
   &(1 + \omega^3)(1 + \omega^5) \\
   &\quad = 2 + \omega^3 + \omega^{-3} \\
   &\quad = 2 - t
   \end{aligned}
   $$
   이고, 2에 의해 네 수의 곱은 $(2 + t)(2 - t) = 4 - t^2 = 2$이다. 따라서 $P = \iota(2)^{-4} \cdot 2 = \iota(1/8)$이다.

   $\alpha$가 대수적 정수라면 원분체의 자기동형과 대수적 정수의 (3)의 (ii)에 의해 $P = \iota(c)$인 정수 $c$가 있어야 하는데, $\iota$는 단사이고 $1/8$은 정수가 아니다. 따라서 $\alpha$는 대수적 정수가 아니다.

4. $\alpha$는 $\mu_8$의 두 원소 $\varepsilon_1 = 1$, $\varepsilon_2 = \omega$의 평균이다. $s = 1 + \omega \ne 0$이고($\omega \ne -1$, $\omega^4 = -1 \ne 1 = (-1)^4$) $\varepsilon_1 \ne \varepsilon_2$이므로 (3)에 의해 $\alpha$는 대수적 정수가 아니다. 3은 그 증명의 마지막 단계(상의 곱이 정수가 되어야 한다)를 이 수에서 직접 본 것이다. 거꾸로 $\mu_8$의 네 원소 $1, \omega^2, \omega^4, \omega^6$의 평균은 $\frac{1}{4}(1 + \omega^2 - 1 - \omega^2) = 0$이고 대수적 정수이다.
:::

:::exercise[충실한 기약 표현에서 값이 0 이 아닌 원소]
$G$는 유한군이고 $(V, \rho)$는 $\operatorname{Ker}\rho = \{e\}$인 $G$의 기약 표현이며 $n = \dim_{\mathbb{C}} V$이다.

1. $g \in G$이고 $\gcd(|\operatorname{cl}(g)|, n) = 1$이며 $\chi_V(g) \ne 0$이면 $g \in Z(G)$임을 보여라.
2. $G = S_4$이고 $\chi_V$가 [[character-table-of-s4|S₄ 의 지표표]]의 $\chi$라 하자. $\operatorname{Ker}\rho = \{i\}$이고 $Z(S_4) = \{i\}$임을 보이고, 1을 써서 $C$에서 $\chi$의 값이 $0$임을 지표표를 보지 않고 얻어라. $T$의 원소에는 같은 논법을 쓸 수 없음을 설명하라.
:::

:::solution
1. [[character-on-a-class-coprime-to-dimension|차원과 서로소인 켤레류에서의 지표]]의 (1)에 의해 $\chi_V(g) = 0$이거나 $\rho(g) = \varepsilon\, i_V$인 $\varepsilon \in \mu_m$이 있다($m = \operatorname{ord}(g)$). $\chi_V(g) \ne 0$이므로 뒤의 경우이고, 그 (2)의 (ii)에 의해 모든 $x \in G$에서 $gxg^{-1}x^{-1} \in \operatorname{Ker}\rho = \{e\}$이다. 곧 $gx = xg$이므로 $g \in Z(G)$이다([[subgroup-examples|부분군의 예와 교집합]]의 (5)).

2. S₄ 의 지표표의 (3)에 의해 $\chi \in \operatorname{Irr}(S_4)$이므로 $\chi_V = \chi$인 표현은 기약이다([[irreducible-characters|기약 지표 전체]]의 (2)). $\rho(g) = i_V = \rho(i)$이면 [[character-of-a-representation|표현의 지표]]의 (1)에 의해 $\chi(g) = \chi(i) = 3$인데, 지표표에서 $\chi$가 $3$인 켤레류는 $\{i\}$뿐이므로 $\operatorname{Ker}\rho = \{i\}$이다. 지표표의 (1)에 의해 $i$가 아닌 원소의 켤레류는 원소가 $6, 3, 8, 6$개이므로 [[class-equation|류 방정식]]의 (4)의 (ii)에 의해 $Z(S_4) = \{i\}$이다.

   $g \in C$이면 $|\operatorname{cl}(g)| = 8$이고 $\gcd(8, 3) = 1$이다. $\chi(g) \ne 0$이라면 1에 의해 $g \in Z(S_4) = \{i\}$인데 $g \ne i$이므로 모순이다. 따라서 $\chi(g) = 0$이다. $g \in T$이면 $|\operatorname{cl}(g)| = 6$이고 $\gcd(6, 3) = 3 \ne 1$이므로 1의 가정이 성립하지 않는다. 실제로 지표표에서 $\chi(g) = 1 \ne 0$인데 $g \notin Z(S_4)$이다.
:::

:::exercise[S₄ 에서 크기가 소수의 거듭제곱인 켤레류]
$S_4$, $i$, $T$, $D$, $C$, $F$, $\chi$, $\xi$는 [[character-table-of-s4|S₄ 의 지표표]]의 것이고 $V = \{i\} \cup D$이다. $(U, \rho)$는 지표가 $\xi$인 $S_4$의 표현이다.

1. $g \in D$에 [[character-on-a-class-coprime-to-dimension|차원과 서로소인 켤레류에서의 지표]]를 써서 $D \subseteq \operatorname{Ker}\rho$임을 보이고, $\operatorname{Ker}\rho = V$임을 보여라.
2. $g = (1\ 2)(3\ 4)$에 대하여 [[conjugacy-class-of-prime-power-size|원소의 개수가 소수의 거듭제곱인 켤레류]]의 (2)를 만족하는 기약 지표를 모두 찾고, 각각에 대해 (3)의 (ii)의 정규부분군 $\operatorname{Ker}$을 구하라.
3. $g = (1\ 2\ 3)$에 대하여 같은 일을 하라.
:::

:::solution
1. $\xi \in \operatorname{Irr}(S_4)$이므로 $(U, \rho)$는 기약이고([[irreducible-characters|기약 지표 전체]]의 (2)) $\dim_{\mathbb{C}} U = 2$이다(지표표의 (3)). $g \in D$이면 $|\operatorname{cl}(g)| = |D| = 3$이고 $\gcd(3, 2) = 1$이며 $\xi(g) = 2 \ne 0$이므로, (1)에 의해 $\rho(g) = \varepsilon\, i_U$인 $\varepsilon$이 있고 (2)의 (i)에 의해 $\xi(g) = 2\varepsilon$, 곧 $\varepsilon = 1$이다. 따라서 $\rho(g) = i_U$이고 $D \subseteq \operatorname{Ker}\rho$, 곧 $V \subseteq \operatorname{Ker}\rho$이다. 거꾸로 $\rho(g) = i_U$이면 [[character-of-a-representation|표현의 지표]]의 (1)에 의해 $\xi(g) = 2$이고, 지표표에서 $\xi$가 $2$인 켤레류는 $\{i\}$와 $D$뿐이다. 따라서 $\operatorname{Ker}\rho = V$이다.

2. $|\operatorname{cl}(g)| = |D| = 3 = 3^1$이다. 조건은 $\varphi \ne u_{S_4}$, $3 \nmid d_\varphi$, $\varphi(g) \ne 0$이다. 지표표의 (3)에서 $d$가 $3$의 배수가 아닌 것은 $u_{S_4}$, $\operatorname{sgn}$, $\xi$이고, $u_{S_4}$를 빼면 $\operatorname{sgn}(g) = 1$, $\xi(g) = 2$로 둘 다 $0$이 아니다. 따라서 $\operatorname{sgn}$과 $\xi$이다. $\operatorname{sgn}$을 지표로 갖는 $1$차원 표현의 핵은 짝치환 전체, 곧 $A_4$이고([[alternating-group|교대군]]의 (1)), $\xi$에서는 1에 의해 $V$이다. 둘 다 $\{i\}$도 $S_4$도 아니다.

3. $|\operatorname{cl}(g)| = |C| = 8 = 2^3$이다. $d$가 홀수인 기약 지표는 $u_{S_4}$, $\operatorname{sgn}$, $\chi$, $\operatorname{sgn}\chi$이고 $C$에서의 값은 차례로 $1, 1, 0, 0$이다. $u_{S_4}$를 빼면 조건을 만족하는 것은 $\operatorname{sgn}$ 하나이고, 그 핵은 $A_4$이다.

   두 경우 모두 [[conjugacy-class-of-prime-power-size|원소의 개수가 소수의 거듭제곱인 켤레류]]의 (4)대로 $S_4$는 단순군이 아니다.
:::

:::exercise[원소가 100 개 이하인 비아벨 단순군의 원소의 개수]
$G$가 아벨군이 아닌 유한 단순군이고 $|G| \le 100$이라 하자.

1. $|G|$가 $30, 42, 60, 66, 70, 78, 84, 90$ 가운데 하나임을 보여라.
2. 이 가운데 실제로 그런 군이 있는 수가 있음을 보여라.
:::

:::solution
1. [[burnside-paqb-theorem|번사이드의 p^a q^b 정리]]의 (4)에 의해 $|G|$를 나누는 서로 다른 소수 $p < q < r$이 있다. 서로 다른 소수는 서로소이고, [[euclids-lemma|유클리드 보조정리]]에 의해 $r \nmid pq$이므로 $pq$와 $r$도 서로소이다. [[coprime-divisors-product-divides|서로소인 두 약수의 곱은 약수이다]]를 두 번 쓰면 $pqr \mid |G|$이고, 특히 $pqr \le |G| \le 100$이다.

   $p \ge 3$이면 $q \ge 5$, $r \ge 7$이므로 $pqr \ge 105$가 되어 안 된다. 따라서 $p = 2$이고 $qr \le 50$이다. $3 \le q < r$인 소수의 쌍 가운데 $qr \le 50$인 것은 $(3, 5)$, $(3, 7)$, $(3, 11)$, $(3, 13)$, $(5, 7)$뿐이다($q = 3$이면 $r \le 16$, $q = 5$이면 $r \le 10$, $q \ge 7$이면 $qr \ge 7 \cdot 11 > 50$). 그러면 $|G|$는 $30$, $42$, $66$, $78$, $70$의 $100$ 이하인 배수이므로 $30, 60, 90, 42, 84, 66, 78, 70$ 가운데 하나이다.

2. $A_5$는 [[simplicity-of-alternating-group|교대군의 단순성]]의 (1)에 의해 단순군이고, [[conjugacy-classes-of-s5-and-a5|S₅ 와 A₅ 의 켤레류]]의 (2)에 의해 원소가 $60$개이다. 같은 항목의 (3)에 의해 $A_5$의 켤레류 $\mathcal{D}_2$는 원소가 $15$개이므로 [[class-equation|류 방정식]]의 (4)의 (ii)에 의해 $A_5$의 중심은 $A_5$가 아니고, 따라서 $A_5$는 아벨군이 아니다. 곧 $60$에는 그런 군이 있다. 1의 나머지 수에 대해서는 이 문제가 아무것도 말하지 않는다.
:::

:::exercise[크기가 소수의 거듭제곱인 켤레류가 없는 단순하지 않은 군]
[[conjugacy-class-of-prime-power-size|원소의 개수가 소수의 거듭제곱인 켤레류]]의 (4)는 "원소가 $p^k$($k \ge 1$)개인 켤레류가 있으면 단순군이 아니다"라고 말한다.

1. $S_5$의 켤레류 가운데 원소가 소수의 거듭제곱 $p^k$($k \ge 1$)개인 것은 없지만 $S_5$는 단순군이 아님을 보여라. 곧 (4)의 역은 성립하지 않는다.
2. $A_5$와 $A_4$의 켤레류의 크기를 이 정리에 비추어 보라.
:::

:::solution
1. [[conjugacy-classes-of-s5-and-a5|S₅ 와 A₅ 의 켤레류]]의 (1)에 의해 $S_5$의 켤레류의 크기는 $1, 10, 15, 20, 30, 20, 24$이다. $1$은 $k \ge 1$인 $p^k$가 아니고, $10 = 2 \cdot 5$, $15 = 3 \cdot 5$, $20 = 2^2 \cdot 5$, $30 = 2 \cdot 3 \cdot 5$, $24 = 2^3 \cdot 3$은 모두 서로 다른 두 소수로 나누어지므로 소수의 거듭제곱이 아니다([[fundamental-theorem-of-arithmetic|산술의 기본 정리]]). 한편 [[alternating-group|교대군]]의 (1), (2)에 의해 $A_5$는 $S_5$의 정규부분군이고 $|A_5| = 60$이므로 $A_5 \ne \{i\}$, $A_5 \ne S_5$이다. [[simple-group|단순군]]의 (1)에 의해 $S_5$는 단순군이 아니다.

2. S₅ 와 A₅ 의 켤레류의 (3)에 의해 $A_5$의 켤레류의 크기는 $1, 15, 20, 12, 12$이고, $1$이 아닌 것은 모두 소수의 거듭제곱이 아니다. [[simplicity-of-alternating-group|교대군의 단순성]]의 (1)에 의해 $A_5$는 단순군이므로 이것은 정리의 대우(단순군이면 원소가 $p^k$($k \ge 1$)개인 켤레류가 없다)와 맞는다. [[character-table-of-a4|A₄ 의 지표표]]의 (1)에 의해 $A_4$의 켤레류의 크기는 $1, 3, 4, 4$이고 $3 = 3^1$, $4 = 2^2$이므로 정리에 의해 $A_4$는 단순군이 아니다. 실제로 교대군의 단순성의 (2)에서 $X = \{1, 2, 3, 4\}$, $h$를 항등함수로 두면 원소가 넷인 부분군 $\{i\} \cup D$가 $\{i\}$도 $A_4$도 아닌 정규부분군이다.
:::

:::exercise[절댓값이 1 이지만 1 의 거듭제곱근이 아닌 두 수의 평균]
[[averages-of-roots-of-unity-that-are-algebraic-integers|대수적 정수인 1 의 거듭제곱근의 평균]]의 (1)에서 $\varepsilon_k$가 1 의 거듭제곱근이라는 가정을 "절댓값이 $1$인 복소수"로 바꾸면 결론이 거짓임을 보이려 한다. $a = \sqrt{2} - 1$, $b = \sqrt{1 - a^2}$로 두고 $z_1 = \iota(a) + \iota(b)i$, $z_2 = \iota(a) - \iota(b)i$로 둔다.

1. $0 < a < 1$이고 $b > 0$이며 $|z_1| = |z_2| = 1$, $z_1 \ne z_2$임을 보여라.
2. $\alpha = \iota(2)^{-1}(z_1 + z_2)$가 $0$이 아닌 대수적 정수임을 보여라.
3. 그 항목의 증명에서 1 의 거듭제곱근이라는 가정이 쓰이는 곳을 찾고, 이 예에서 무엇이 달라지는지 설명하라.
:::

:::solution
1. $1 < 2 < 4$이므로 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{1 \cdot 1} < \sqrt{2} < \sqrt{2 \cdot 2}$, 곧 $1 < \sqrt{2} < 2$이고 $0 < a < 1$이다. 따라서 $0 < a^2 < 1$이고 $1 - a^2 > 0$이므로 그 (1)에 의해 $b = \sqrt{1 - a^2} > 0$이다. [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해 $|z_1|^2 = a^2 + b^2 = 1 = |z_2|^2$이다. 허수부가 $b$와 $-b$이고 $b \ne -b$이므로 $z_1 \ne z_2$이다.

2. $z_1 + z_2 = \iota(2a)$이므로 $\alpha = \iota(a) \ne 0$이다. $(a + 1)^2 = 2$이므로 $a^2 + 2a - 1 = 0$이고, $f = X^2 + 2X - 1 \in \mathbb{Z}[X]$는 모닉이며 $f^{\iota}(\iota(a)) = \iota(a^2 + 2a - 1) = 0$이다. [[algebraic-integer|대수적 정수]]의 정의에 의해 $\alpha$는 대수적 정수이다. 그런데 $z_1 + z_2 \ne 0$이고 $z_1 \ne z_2$이므로, 1 의 거듭제곱근에 대한 (1)의 결론과 같은 꼴의 문장은 이 두 수에서 거짓이다.

3. 그 항목의 (1)의 ⇒ 증명은 원분체의 모든 자기동형 $\sigma$에서 $\sigma(\varepsilon_k) \in \mu_m$이므로 $|\sigma(\alpha)| \le 1$이라는 단계를 쓰고, 그래서 상의 곱 $P$의 절댓값이 $1$보다 작은 정수, 곧 $0$이 된다. 이 예에서 $\iota(a)$를 근으로 갖는 모닉 다항식 $X^2 + 2X - 1$의 다른 근은 $-1 - \sqrt{2}$이고 그 절댓값은 $1 + \sqrt{2} > 1$이다. 두 근의 곱은 상수항 $-1$로 절댓값이 $1$이어서 $1$보다 작지 않으므로, 같은 꼴의 모순이 생기지 않는다.
:::
