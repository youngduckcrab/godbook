---
written_by: Claude
status: reviewed
sources:
  - ref: judson-abstract-algebra
    loc: "15.4절 Exercises, 연습문제 16 (p.187) — 문제 '원소가 135개인 군'과 같은 발상(실로우 부분군이 모두 정규임을 보여 군을 분류한다). 출처는 원소가 175개인 군을 묻고 답은 모두 아벨군이며, 이 문제에는 아벨군이 아닌 군이 있다"
added: 2026-12-29
---

:::exercise[ℤ₁₆과 ℤ₂의 세 반직곱의 멱영 단계]
$r \in \{7, 9, 15\}$이면 $r^2 \equiv 1 \pmod{16}$이다. [[semidirect-product-examples|반직곱의 예]]의 (1)의 군 $G_r = \mathbb{Z}_{16} \rtimes_r \mathbb{Z}_2$를 생각하자. 정수 $d$에 대하여 $A_d = \{([dk], [0]) : k \in \mathbb{Z}\} \subseteq G_r$로 쓴다.

1. $x, y$가 정수이고 $i, j \in \{0, 1\}$일 때 $([x], [i])$와 $([y], [j])$의 교환자가 $([(1 - r^j)x - (1 - r^i)y], [0])$임을 보여라.
2. $r = 7, 9, 15$에서 하강 중심열을 구하고 $G_r$의 멱영 단계를 정하라.
3. $r = 7, 9$에서 상승 중심열을 구하라.
4. $G_9$가 $G_7$과도 $G_{15}$와도 동형이 아님을 보여라.
:::

:::solution
$7^2 = 49 = 3 \cdot 16 + 1$, $9^2 = 81 = 5 \cdot 16 + 1$, $15^2 = 225 = 14 \cdot 16 + 1$이다. 정수 $u$, $v$에서 $([u], [0])([v], [0]) = ([u + v], [0])$이므로 $A_d$는 $G_r$의 부분군이다. $g = \gcd(d, 16)$이면 $d$의 배수와 $16$의 배수의 합 전체가 $g$의 배수 전체이므로 $A_d = A_g$이다.

1. $a = ([x], [i])$, $b = ([y], [j])$라 하자. 반직곱의 예의 (1)의 곱의 식에 의해
   $$
   \begin{aligned}
   ab &= ([x + r^i y], [i + j]), \\
   ba &= ([y + r^j x], [i + j])
   \end{aligned}
   $$
   이다. 정수 $u$, $v$에서 $([u - v], [0])([v], [i + j]) = ([u], [i + j])$이므로 $([u], [i + j])([v], [i + j])^{-1} = ([u - v], [0])$이다. [[commutator|교환자]]의 (1)에 의해 $a$와 $b$의 교환자는 $(ab)(ba)^{-1}$이고, 이것은
   $$
   \begin{aligned}
   &([x + r^i y - y - r^j x], [0]) \\
   &\ = ([(1 - r^j)x \\
   &\qquad - (1 - r^i)y], [0])
   \end{aligned}
   $$
   이다.

2. *한 단계.* $d$가 정수일 때 $\langle \operatorname{Comm}(A_d, G_r) \rangle = A_{(1 - r)d}$임을 보이자. $A_d$의 원소 $([dk], [0])$과 $([y], [j])$의 교환자는 1에 의해 $([(1 - r^j)dk], [0])$이다. $j = 0$이면 항등원이고 $j = 1$이면 $([(1 - r)dk], [0])$이다. 따라서 $\operatorname{Comm}(A_d, G_r) = A_{(1 - r)d}$이고, 이것은 부분군이므로 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (4)에 의해 생성한 부분군도 자신이다.

   *첫 항.* 1에서 $1 - r^i$와 $1 - r^j$는 $0$이거나 $1 - r$이므로 모든 교환자는 $A_{1 - r}$에 든다. 거꾸로 $([k], [0])$과 $([0], [1])$의 교환자는 $([(1 - r)k], [0])$이므로 $A_{1 - r}$의 모든 원소가 교환자이다. 따라서 $\operatorname{Lc}_1(G_r) = A_{1 - r}$이고, [[lower-central-series|하강 중심열]]의 정의와 위의 한 단계에 의해 $\operatorname{Lc}_2(G_r) = A_{(1 - r)^2}$, $\operatorname{Lc}_3(G_r) = A_{(1 - r)^3}$, $\operatorname{Lc}_4(G_r) = A_{(1 - r)^4}$이다.

   *세 경우.* $1 - r$은 차례로 $-6$, $-8$, $-14$이다.

   - $r = 7$과 $r = 15$: $6 = 2 \cdot 3$, $14 = 2 \cdot 7$이므로 $(1 - r)^k$와 $16$의 최대공약수는 $k = 1, 2, 3, 4$에서 차례로 $2, 4, 8, 16$이다. 따라서 하강 중심열은 $G_r$, $A_2$, $A_4$, $A_8$이고 $\operatorname{Lc}_4(G_r) = A_{16}$은 자명하다.
   - $r = 9$: $\operatorname{Lc}_1(G_9) = A_8$이고, $64$는 $16$의 배수이므로 $\operatorname{Lc}_2(G_9) = A_{16}$은 자명하다.

   $A_2$, $A_4$, $A_8$은 원소가 차례로 $8$, $4$, $2$개이다. [[nilpotent-group|멱영군]]의 (2)에 의해 멱영 단계는 $\operatorname{Lc}_c$가 자명한 가장 작은 $c$이므로, $G_7$, $G_9$, $G_{15}$의 멱영 단계는 차례로 $4$, $2$, $4$이다.

3. $s$가 $16$의 약수이고, $([x], [i])$와 $G_r$의 모든 원소의 교환자가 $A_s$에 들 조건을 찾자. $i = 1$이면 1에 의해 $([1], [0])$과의 교환자는 $([r - 1], [0])$이므로 $s \mid r - 1$이어야 한다. $i = 0$이면 $([y], [0])$과의 교환자는 항등원이고 $([y], [1])$과의 교환자는 $([(1 - r)x], [0])$이므로, 조건은 정확히 $s \mid (r - 1)x$이다.

   *$r = 7$.* $r - 1 = 6$은 $16$, $8$, $4$의 배수가 아니므로 $s = 16, 8, 4$에서는 $i = 0$이어야 한다. $6x$가 $s$의 배수인 것은 $s = 16, 8, 4$에서 차례로 $x$가 $8$, $4$, $2$의 배수일 때이다. [[upper-central-series|상승 중심열]]의 정의에 의해 $\operatorname{Zu}_1(G_7) = A_8$, $\operatorname{Zu}_2(G_7) = A_4$, $\operatorname{Zu}_3(G_7) = A_2$이다. 2에 의해 멱영 단계가 $4$이므로 $\operatorname{Zu}_4(G_7) = G_7$이다.

   *$r = 9$.* $r - 1 = 8$은 $16$의 배수가 아니므로 $\operatorname{Zu}_1(G_9)$의 원소는 $i = 0$이고, $8x$가 $16$의 배수인 것은 $x$가 짝수일 때이다. 따라서 $\operatorname{Zu}_1(G_9) = A_2$이고, 멱영 단계가 $2$이므로 $\operatorname{Zu}_2(G_9) = G_9$이다. $G_9$에서는 하강 중심열의 가운데 항 $A_8$과 상승 중심열의 가운데 항 $A_2$가 다르다.

4. 멱영군의 (6)에 의해 동형인 멱영군은 멱영 단계가 같다. $G_9$의 단계는 $2$이고 $G_7$과 $G_{15}$의 단계는 $4$이므로 $G_9$는 나머지 둘과 동형이 아니다.
:::

:::exercise[원소가 135개인 군]
$135 = 27 \cdot 5$이다. $G$가 원소가 $135$개인 군이라 하자.

1. $G$가 멱영군임을 보여라.
2. $G \cong P \times \mathbb{Z}_5$이고 $|P| = 27$인 군 $P$가 있음을 보이고, $G$의 멱영 단계가 $2$ 이하임을 보여라.
3. 원소가 $135$개인 군은 동형인 것을 하나로 볼 때 정확히 다섯 가지이고, 그 가운데 아벨군이 아닌 것은 두 가지임을 보여라.
:::

:::solution
1. [[third-sylow-theorem|실로우 제3 정리]]의 (1), (2)에 의해 $n_3$은 $5$를 나누고 $3$으로 나눈 나머지가 $1$이다. $5$는 $3$으로 나눈 나머지가 $2$이므로 $n_3 = 1$이다. $n_5$는 $27$을 나누고 $5$로 나눈 나머지가 $1$이다. $1, 3, 9, 27$을 $5$로 나눈 나머지는 차례로 $1, 3, 4, 2$이므로 $n_5 = 1$이다. 실로우 제3 정리의 (3)에 의해 실로우 $3$-부분군과 실로우 $5$-부분군은 정규부분군이다. $p$가 $3$도 $5$도 아닌 소수이면 [[sylow-subgroup|실로우 p-부분군]]의 (3)에 의해 실로우 $p$-부분군은 자명한 부분군뿐이고 이것도 정규부분군이다. 따라서 [[finite-nilpotent-groups|유한 멱영군의 판정]]의 (1)의 (iv)가 성립하고 $G$는 멱영군이다.

2. $P$와 $Q$를 $G$의 실로우 $3$-부분군과 실로우 $5$-부분군이라 하자. $|P| = 27$, $|Q| = 5$이고 1에 의해 둘 다 정규부분군이다. $\gcd(27, 5) = 1$이고 $27 \cdot 5 = |G|$이므로 [[internal-direct-product|내부 직곱]]의 (5)에 의해 $G$는 $P$와 $Q$의 내부 직곱이고, (2)에 의해 $G \cong P \times Q$이다. [[order-divides-group-order|원소의 위수와 군의 위수]]의 (3)에 의해 $Q$는 원소가 $5$개인 순환군이므로 $Q \cong \mathbb{Z}_5$이고, [[external-direct-product|두 군의 직곱]]의 (6)에 의해 $G \cong P \times \mathbb{Z}_5$이다.

   $27 = 3^3$이므로 [[subgroups-and-quotients-of-nilpotent-groups|멱영군의 부분군, 몫군, 직곱]]의 (5)에 의해 $P$의 멱영 단계는 $2$ 이하이다. $\mathbb{Z}_5$는 아벨군이므로 [[nilpotent-group|멱영군]]의 (3)에 의해 단계가 $1$ 이하이다. 멱영군의 부분군, 몫군, 직곱의 (2)의 (ii)에 의해 $P \times \mathbb{Z}_5$의 멱영 단계는 둘 가운데 작지 않은 쪽이므로 $2$ 이하이고, 멱영군의 (6)에 의해 $G$도 그렇다.

3. [[groups-of-order-p-cubed|위수 p³인 군]]의 (6)에 의해 원소가 $27$개인 군은
   $$
   \begin{gathered}
   \mathbb{Z}_{27}, \quad \mathbb{Z}_3 \times \mathbb{Z}_9, \\
   \mathbb{Z}_3 \times \mathbb{Z}_3 \times \mathbb{Z}_3, \\
   \operatorname{UT}_3(\mathbb{Z}_3), \quad \mathbb{Z}_9 \rtimes_4 \mathbb{Z}_3
   \end{gathered}
   $$
   가운데 정확히 하나와 동형이다. 2와 두 군의 직곱의 (6)에 의해 $G$는 이 다섯 군 $P_1, \dots, P_5$ 가운데 하나와 $\mathbb{Z}_5$의 직곱과 동형이다. 거꾸로 두 군의 직곱의 (3)에 의해 $P_k \times \mathbb{Z}_5$는 모두 원소가 $135$개이다.

   *서로 다르다.* $\varphi : P_k \times \mathbb{Z}_5 \to P_l \times \mathbb{Z}_5$가 동형사상이라 하자. $P_k \times \{[0]\}$은 원소가 $27$개이므로 실로우 $3$-부분군이고, 1에 의해 하나뿐이다. [[group-isomorphism|군의 동형]]의 (3)의 (iv)에 의해 그 상은 원소가 $27$개인 부분군이므로 $P_l \times \{[0]\}$이고, 두 부분군은 동형이다. 두 군의 직곱의 (4)의 (iii)에 의해 $P_k \cong P_l$이므로 $k = l$이다. 따라서 정확히 다섯 가지이다.

   *아벨군.* 두 군의 직곱의 (7)에 의해 $P_k \times \mathbb{Z}_5$가 아벨군인 것은 정확히 $P_k$가 아벨군일 때이다. 목록의 앞 세 군은 아벨군이고 뒤의 두 군은 아벨군이 아니므로, 아벨군이 아닌 것은 두 가지이다. 이 두 군의 멱영 단계는 1보다 크고 $2$ 이하이므로 $2$이다.
:::

:::exercise[멱영 단계가 2 이하인 군의 교환자 계산]
$G$가 [[nilpotent-group|멱영 단계]]가 $2$ 이하인 멱영군이고 $e$가 그 항등원이라 하자. $G$는 무한군이어도 된다.

1. 모든 $x, y, z \in G$에서
   $$
   \begin{aligned}
   &(xy)z(xy)^{-1}z^{-1} \\
   &\quad = (xzx^{-1}z^{-1})(yzy^{-1}z^{-1})
   \end{aligned}
   $$
   임을 보여라.
2. 모든 $x, z \in G$와 모든 자연수 $m$에서 $x^m z x^{-m} z^{-1} = (xzx^{-1}z^{-1})^m$임을 보여라.
3. $m$이 자연수라 하자. 모든 $x \in G$에서 $x^m \in Z(G)$인 것은 정확히 모든 $c \in \langle \operatorname{Comm}(G) \rangle$에서 $c^m = e$일 때임을 보여라.
:::

:::solution
[[nilpotent-group|멱영군]]의 (3)에 의해 $\langle \operatorname{Comm}(G) \rangle \subseteq Z(G)$이다. 곧 모든 교환자는 $G$의 모든 원소와 교환된다.

1. $c = yzy^{-1}z^{-1}$이라 하면 $yzy^{-1} = cz$이다. $c$는 $Z(G)$에 속하므로
   $$
   \begin{aligned}
   &(xy)z(xy)^{-1}z^{-1} \\
   &\quad = x(yzy^{-1})x^{-1}z^{-1} \\
   &\quad = x(cz)x^{-1}z^{-1} \\
   &\quad = c\,(xzx^{-1}z^{-1}) \\
   &\quad = (xzx^{-1}z^{-1})\,c
   \end{aligned}
   $$
   이다.

2. $m$에 대한 귀납법을 쓴다. $m = 1$이면 두 변이 같다. $m$에서 성립한다고 하자. [[power-in-a-group|군의 거듭제곱]]의 (1)에 의해 $x^{m+1} = x^m x$이므로 1에서 $x$ 대신 $x^m$, $y$ 대신 $x$로 두면
   $$
   \begin{aligned}
   &x^{m+1} z x^{-(m+1)} z^{-1} \\
   &\quad = (x^m z x^{-m} z^{-1})(xzx^{-1}z^{-1}) \\
   &\quad = (xzx^{-1}z^{-1})^{m}(xzx^{-1}z^{-1}) \\
   &\quad = (xzx^{-1}z^{-1})^{m+1}
   \end{aligned}
   $$
   이다.

3. [[commutator|교환자]]의 (2)에 의해 $x^m \in Z(G)$인 것은 정확히 모든 $z \in G$에서 $x^m$과 $z$의 교환자가 $e$일 때이고, 2에 의해 그것은 모든 $z \in G$에서 $(xzx^{-1}z^{-1})^m = e$일 때이다. 따라서 모든 $x$에서 $x^m \in Z(G)$인 것은 정확히 모든 교환자의 $m$제곱이 $e$일 때이다.

   남은 것은 모든 교환자의 $m$제곱이 $e$이면 $\langle \operatorname{Comm}(G) \rangle$의 모든 원소의 $m$제곱이 $e$라는 것이다(거꾸로는 교환자가 이 부분군의 원소이므로 분명하다). $\langle \operatorname{Comm}(G) \rangle$는 $Z(G)$에 들어 있으므로 아벨군이고, 아벨군에서는 [[characteristic-subgroup|특성부분군]]의 (4)의 (iv)에 의해 $m$제곱이 $e$인 원소 전체가 부분군이다. 이 부분군이 $\operatorname{Comm}(G)$를 품으므로 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (2)에 의해 $\langle \operatorname{Comm}(G) \rangle$ 전체이다.
:::

:::exercise[실로우 부분군과 정규부분군의 곱의 정규화 부분군]
$G$가 유한군이고 $K$가 $G$의 정규부분군이며 $p$가 소수, $P \in \operatorname{Syl}_p(G)$라 하자.

1. $PK$가 $G$의 부분군이고 $P \in \operatorname{Syl}_p(PK)$임을 보여라.
2. $N_G(PK) = N_G(P)K$임을 보여라.
3. $n_p(G/K) = [G : N_G(PK)]$이고, 이 수가 $n_p(G)$를 나눔을 보여라.
:::

:::solution
1. [[product-of-subsets-of-a-group|부분집합의 곱]]의 (6)에 의해 $PK = KP$는 $G$의 부분군이고 $P$를 품는다. [[sylow-subgroup|실로우 p-부분군]]의 (7)에 의해 $P$는 군 $PK$의 실로우 $p$-부분군이다.

2. *$\supseteq$.* $g \in N_G(P)$이면 $K$가 정규부분군이므로 $gPKg^{-1} = (gPg^{-1})(gKg^{-1}) = PK$이다. 따라서 $N_G(P) \subseteq N_G(PK)$이다. [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 (3)에 의해 $K \subseteq PK \subseteq N_G(PK)$이다. $N_G(PK)$는 부분군이므로 $N_G(P)K \subseteq N_G(PK)$이다.

   *$\subseteq$.* $L = N_G(PK)$라 하자. $PK$는 군 $L$의 정규부분군이고 1에 의해 $P \in \operatorname{Syl}_p(PK)$이므로, [[frattini-argument|프라티니 논법]]의 (1)을 군 $L$과 그 정규부분군 $PK$에 쓰면 $L = (PK)N_L(P)$이다. $N_L(P)$는 $P$를 품는 부분군이므로 $PN_L(P) = N_L(P)$이고, $PK = KP$이므로
   $$
   \begin{aligned}
   L &= K\,P\,N_L(P) \\
   &= K\,N_L(P) \subseteq K\,N_G(P)
   \end{aligned}
   $$
   이다. 부분집합의 곱의 (6)에 의해 $K\,N_G(P) = N_G(P)K$이므로 $L \subseteq N_G(P)K$이다.

3. $\pi : G \to G/K$가 [[canonical-homomorphism|표준 준동형]]이라 하자. $\pi(P) = \pi(PK) = PK/K$이고, [[p-group|p-군]]의 (7)에 의해 이것은 $G/K$의 $p$-부분군이다. [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (1)에 의해 $|PK| = |PK/K| \cdot |K|$이므로 [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $PK/K$의 $G/K$에서의 지표는 $[G : PK]$이다. 라그랑주 정리의 (3)에 의해 $[G : P] = [G : PK][PK : P]$이고 $p \nmid [G : P]$이므로 $p \nmid [G : PK]$이다. 따라서 실로우 $p$-부분군의 (2)에 의해 $PK/K \in \operatorname{Syl}_p(G/K)$이다.

   $g \in G$에 대하여 $\pi(g)\pi(PK)\pi(g)^{-1} = \pi(gPKg^{-1})$이고 $gPKg^{-1}$도 $K$를 품는 부분군이다. 몫군의 부분군의 (3)에 의해 $\pi(gPKg^{-1}) = \pi(PK)$인 것은 정확히 $gPKg^{-1} = PK$일 때이다. 곧 $PK/K$의 정규화 부분군은 $N_G(PK)/K$이다. [[second-sylow-theorem|실로우 제2 정리]]의 (3)과 라그랑주 정리의 (1), 몫군의 부분군의 (1)에 의해 $n_p(G/K) = [G : N_G(PK)]$이다.

   2에 의해 $N_G(P) \subseteq N_G(PK)$이므로 라그랑주 정리의 (3)에 의해
   $$
   \begin{aligned}
   n_p(G) = {}&[G : N_G(P)] \\
   = {}&[G : N_G(PK)] \\
   &\cdot [N_G(PK) : N_G(P)]
   \end{aligned}
   $$
   이고, $n_p(G/K)$는 $n_p(G)$를 나눈다.
:::

:::exercise[아벨 정규부분군 가운데 더 키울 수 없는 것]
$G$가 [[group|군]]이고 $e$가 그 항등원이라 하자. $G$의 정규부분군 $A$가 아벨군이고, $A \subseteq B$이고 $B \ne A$인 $G$의 정규부분군 $B$ 가운데 아벨군인 것이 없다고 하자.

1. $G$가 멱영군이면 $C_G(A) = A$임을 보여라. $G$는 무한군이어도 된다.
2. $G$가 유한 멱영군이면 이런 $A$가 있고, 그런 $A$마다 $|G|$가 $|A| \cdot |\operatorname{Aut}(A)|$를 나눔을 보여라.
3. $G = A_5$에서는 1의 결론이 성립하지 않음을 보여라.
:::

:::solution
1. $C = C_G(A)$라 하자. $A$가 아벨군이므로 [[centralizer-of-a-subgroup|부분군의 중심화 부분군]]의 (1)의 (ii)에 의해 $A \subseteq C$이고, (3)에 의해 $C$는 $G$의 정규부분군이다. $C \ne A$라 하고 어긋남을 찾자.

   $\pi : G \to G/A$가 [[canonical-homomorphism|표준 준동형]]이라 하자. $\pi(C) = C/A$는 [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (5)에 의해 $G/A$의 정규부분군이고, $C \ne A$이므로 자명하지 않다. [[subgroups-and-quotients-of-nilpotent-groups|멱영군의 부분군, 몫군, 직곱]]의 (1)에 의해 $G/A$는 멱영군이다. 따라서 [[normalizers-in-nilpotent-groups|멱영군의 정규화 부분군과 극대 부분군]]의 (3)에 의해 $C/A$와 $Z(G/A)$에 함께 속하고 항등원이 아닌 원소가 있다. 그것을 $xA$로 쓰면 $x \in C$, $x \notin A$이다($A \subseteq C$이므로 $xA \in C/A$이면 $x \in C$이다).

   $B = \{g \in G : gA \in \langle xA \rangle\}$라 하자. 몫군의 부분군의 (2)에 의해 $B$는 $A$를 품는 $G$의 부분군이고 $\pi(B) = \langle xA \rangle$이다. $\langle xA \rangle$의 원소는 모두 $Z(G/A)$에 속하므로 $\langle xA \rangle$는 $G/A$의 정규부분군이고, 몫군의 부분군의 (5)에 의해 $B$는 $G$의 정규부분군이다. $x \in B$이고 $x \notin A$이므로 $B \ne A$이다.

   $B$의 원소는 $gA = (xA)^k = x^kA$인 정수 $k$가 있으므로 $g = x^k a$($a \in A$) 꼴이다. $x \in C_G(A)$이므로 $x^k$는 $A$의 모든 원소와 교환되고, $A$는 아벨군이므로
   $$
   \begin{aligned}
   (x^k a)(x^l b) &= x^{k+l}ab \\
   &= (x^l b)(x^k a)
   \end{aligned}
   $$
   이다($a, b \in A$이고 $k$, $l$은 정수). 따라서 $B$는 아벨군이고 가정에 어긋난다. 그러므로 $C = A$이다.

2. *있다는 것.* $\{e\}$는 아벨군인 정규부분군이다. $G$가 유한군이므로 아벨군인 정규부분군의 원소의 개수는 $|G|$ 이하이고, 그 가운데 원소의 개수가 가장 큰 것 $A$를 잡으면, $A \subseteq B$이고 $B \ne A$인 아벨 정규부분군 $B$는 원소가 더 많아져서 없다.

   *나누어떨어짐.* 1에 의해 $C_G(A) = A$이므로 부분군의 중심화 부분군의 (3)에 의해 $G/A$는 $\operatorname{Aut}(A)$의 부분군과 동형이다. $A$가 유한군이므로 [[automorphism-group-of-a-group|군의 자기동형군]]의 (7)에 의해 $\operatorname{Aut}(A)$는 유한군이고($A = \{e\}$이면 원소가 하나이다), [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $|G/A|$는 $|\operatorname{Aut}(A)|$를 나눈다. [[quotient-group|몫군]]의 (5)에 의해 $|G| = |G/A| \cdot |A|$이므로 $|G|$는 $|A| \cdot |\operatorname{Aut}(A)|$를 나눈다.

3. [[simplicity-of-alternating-group|교대군의 단순성]]의 (1)에 의해 $A_5$의 정규부분군은 자명한 부분군과 $A_5$뿐이고, $A_5$는 아벨군이 아니다([[simple-group|단순군]]의 (3)에 의해 아벨군인 단순군은 원소가 소수 개인데 $|A_5| = 60$이다). 따라서 아벨군인 정규부분군은 $\{i\}$뿐이고 이것이 조건을 만족하는 $A$이다. 그런데 $C_{A_5}(\{i\}) = A_5 \ne \{i\}$이다. 멱영군이라는 가정은 $G/A$의 정규부분군이 중심과 만난다는 곳에서 쓰였다.
:::

:::exercise[멱영군의 직곱에서 유한 개라는 가정]
$2$ 이상인 정수 $k$마다 $D_{2^k}$를 [[dihedral-group|이면체군]]이라 하고 그 항등원을 $e_k$로 쓰자. $2$ 이상인 모든 정수 $k$에서 $f(k) \in D_{2^k}$인 함수 $f$ 전체의 집합을 $G$라 하고, $(fg)(k) = f(k)g(k)$로 곱을 정한다. ($D_{2^k}$의 원소는 $\mathbb{Z}_{2^k}$에서 $\mathbb{Z}_{2^k}$로의 함수이고 $\mathbb{Z}_{2^k}$의 원소는 $\mathbb{Z}$의 부분집합이므로, 이 함수들의 값은 모두 정해진 한 집합에 든다.)

1. $G$가 군이고, 각 $k$에서 $f$를 $f(k)$로 보내는 함수 $\pi_k : G \to D_{2^k}$가 전사인 준동형임을 보여라.
2. 모든 $D_{2^k}$가 멱영군이지만 $G$는 멱영군이 아님을 보여라.
3. $G$가 가해군임을 보여라.
:::

:::solution
1. 곱의 값 $f(k)g(k)$는 $D_{2^k}$의 원소이므로 $fg \in G$이다. 결합법칙은 각 $k$에서 $D_{2^k}$의 결합법칙이고, 모든 $k$에서 값이 $e_k$인 함수가 항등원, 각 $k$에서 값이 $f(k)^{-1}$인 함수가 $f$의 역원이다. 따라서 $G$는 군이다. 곱의 정의에 의해 $\pi_k(fg) = f(k)g(k) = \pi_k(f)\pi_k(g)$이므로 $\pi_k$는 준동형이다. $x \in D_{2^k}$이면 $k$에서 값이 $x$이고 $l \ne k$에서 값이 $e_l$인 함수 $f$는 $G$의 원소이고 $\pi_k(f) = x$이다. 따라서 $\pi_k$는 전사이다.

2. $k \ge 2$이면 $2^k \ge 4$이고, [[nilpotent-group-examples|멱영군의 예]]의 (1)에 의해 $D_{2^k}$는 멱영 단계가 $k$인 멱영군이다. $G$가 멱영 단계가 $c$인 멱영군이라 하자. $k = c + 2$로 두면 $k \ge 2$이고, 1과 [[subgroups-and-quotients-of-nilpotent-groups|멱영군의 부분군, 몫군, 직곱]]의 (1)에 의해 $\pi_k(G) = D_{2^k}$의 멱영 단계는 $c$ 이하이다. 이것은 단계가 $k = c + 2$라는 것에 어긋난다. 따라서 $G$는 멱영군이 아니다.

   멱영군의 부분군, 몫군, 직곱의 (3)이 말하는 유한 개의 직곱에서는 단계 가운데 가장 큰 것이 있다. 여기서는 단계 $2, 3, 4, \dots$ 가운데 가장 큰 것이 없다.

3. $D_{2^k}$의 회전 $r$을 $r_k$로 쓰고, 모든 $k$에서 $f(k) \in \langle r_k \rangle$인 $f \in G$ 전체의 집합을 $A$라 하자. $\langle r_k \rangle$는 부분군이므로 $A$는 $G$의 부분군이고, $\langle r_k \rangle$는 아벨군이므로 $A$도 아벨군이다. 멱영군의 예의 (1)에 의해 $\operatorname{Lc}_1(D_{2^k}) = \langle r_k^2 \rangle \subseteq \langle r_k \rangle$이고, [[lower-central-series|하강 중심열]]의 (3)에 의해 $D_{2^k}$의 모든 교환자는 $\langle r_k \rangle$에 든다. $f, g \in G$의 교환자의 $k$에서의 값은 $f(k)$와 $g(k)$의 교환자이므로, $G$의 모든 교환자는 $A$에 든다. 특히 $f \in A$, $g \in G$이면 $gfg^{-1} = (gfg^{-1}f^{-1})f \in A$이므로 $A$는 정규부분군이다.

   $H_0$을 자명한 부분군, $H_1 = A$, $H_2 = G$로 두면 이것은 $G$의 부분정규열이고, $H_1$은 아벨군이며 $G$의 모든 교환자가 $H_1$에 든다. [[solvable-group|가해군]]의 (1)에 의해 이 열은 가해열이고 $G$는 가해군이다.
:::
