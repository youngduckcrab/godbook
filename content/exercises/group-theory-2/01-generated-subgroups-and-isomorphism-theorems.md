---
written_by: Claude
status: reviewed
sources:
  - ref: judson-abstract-algebra
    loc: "5.4절 Exercises, 연습문제 36 (p.73) — 문제 'S₄의 교환자 부분군'의 2의 한 단계와 같은 발상(교환자 α⁻¹β⁻¹αβ 가 짝치환이다. 이 문제는 부호 준동형으로 교환자 부분군이 A₄ 에 든다는 것을 보이고, 거꾸로 A₄ 전체가 된다는 것을 길이 3인 순환치환과 라그랑주 정리로 보인다)"
added: 2026-12-02
---

:::exercise[A₄ 안의 두 부분군의 곱]
$S_4$에서 $H = \langle (1\ 2\ 3) \rangle$이라 하고, $V = \{i\} \cup D$를 [[alternating-group|교대군]]의 (6)의 부분군이라 하자($i$는 항등치환).

1. $|H| = 3$이고 $H \cap V = \{i\}$임을 보여라.
2. $|HV| = 12$이고 $HV = A_4$임을 보여라.
3. $HV = VH$이고 $\langle H \cup V \rangle = A_4$임을 보여라.
:::

:::solution
1. *$|H| = 3$.* $a = (1\ 2\ 3)$은 교대군의 (5)의 $C$의 원소이므로 $\operatorname{ord}(a) = 3$이다. [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (1)에 의해 $H = \{i, a, a^2\}$이고 $|H| = 3$이다.

   *교집합.* $i \in H \cap V$이다([[subgroup|부분군]]의 (1)). $H$의 나머지 두 원소 $a$, $a^2$의 위수는 $3$이다. $a$는 위에서 보았고, $a^2$은 [[order-of-a-power|거듭제곱의 위수]]의 (3)에서 $\gcd(2, 3) = 1$, $3 = 1 \cdot 3$이므로 위수가 $3$이다. 한편 교대군의 (5)에 의해 $D$의 원소의 위수는 모두 $2$이다. 원소의 위수는 하나로 정해지므로 $a, a^2 \notin D$이고, $a, a^2 \ne i$이므로 $a, a^2 \notin V$이다. 따라서 $H \cap V = \{i\}$이다.

2. *원소의 개수.* 교대군의 (6)에 의해 $|V| = 4$이다. [[product-formula-for-subgroups|두 부분군의 곱의 원소의 개수]]의 (2)에 의해
   $$\begin{aligned} |HV| \cdot |H \cap V| &= |H| \cdot |V| \\ &= 3 \cdot 4 = 12 \end{aligned}$$
   이고, 1에 의해 $|H \cap V| = 1$이므로 $|HV| = 12$이다.

   *$A_4$와 같다.* 교대군의 (1)에 의해 $A_4$는 $S_4$의 부분군이고 $a \in A_4$이므로, [[cyclic-subgroup|순환 부분군]]의 (2)에 의해 $H \subseteq A_4$이다. 교대군의 (6)에 의해 $V \subseteq A_4$이다. 따라서 $h \in H$, $v \in V$이면 $hv$는 $A_4$의 두 원소의 곱이고 $A_4$는 곱에 닫혀 있으므로 $hv \in A_4$, 곧 $HV \subseteq A_4$이다. 교대군의 (5)에 의해 $|A_4| = 12 = |HV|$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $HV = A_4$이다.

3. 2에 의해 $HV = A_4$는 $S_4$의 부분군이다. $H$와 $V$는 $S_4$의 부분군이므로(순환 부분군의 (1), 교대군의 (6)과 부분군의 (6)) [[product-of-subsets-of-a-group|부분집합의 곱]]의 (4)에 의해 $HV = VH$이고 $HV = \langle H \cup V \rangle$이다. 따라서 $\langle H \cup V \rangle = A_4$이다.

   이 풀이는 $H$나 $V$가 정규부분군인지 쓰지 않았다. $HV$가 부분군이라는 것을 원소의 개수로 먼저 알았고, 그 뒤 부분집합의 곱의 (4)로 $HV = VH$를 얻었다.
:::

:::exercise[생성 집합과 중심]
$G$가 군이고 $S$가 $G$의 생성 집합이라 하자. $a \in G$에 대하여, $a \in Z(G)$인 것은 정확히 모든 $s \in S$에서 $as = sa$일 때임을 보여라.
:::

:::solution
$Z(G)$는 [[subgroup-examples|부분군의 예와 교집합]]의 (5)의 중심이다.

*$a \in Z(G)$이면.* 중심의 정의에 의해 $a$는 $G$의 모든 원소와 교환되므로, 특히 $S \subseteq G$의 모든 원소와 교환된다.

*모든 $s \in S$에서 $as = sa$이면.* [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 (1)에 의해 $C_G(a) = \{g \in G : ga = ag\}$는 $G$의 부분군이다. $s \in S$이면 $sa = as$이므로 $s \in C_G(a)$이고, 곧 $S \subseteq C_G(a)$이다. [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (2)에 의해 $\langle S \rangle \subseteq C_G(a)$이고, $S$가 생성 집합이므로 $\langle S \rangle = G$이다. 따라서 모든 $g \in G$에서 $ga = ag$이고, 중심의 정의에 의해 $a \in Z(G)$이다.
:::

:::exercise[교환자 부분군을 품는 부분군]
$G$가 군이고 $H$가 $G$의 부분군이며 $\langle \operatorname{Comm}(G) \rangle \subseteq H$라 하자. $H$가 $G$의 정규부분군이고 몫군 $G/H$가 아벨군임을 보여라.
:::

:::solution
*정규부분군.* $g \in G$, $h \in H$라 하자. [[commutator-subgroup|교환자 부분군]]의 정의에서 $a = g$, $b = h$로 두면 $ghg^{-1}h^{-1} \in \operatorname{Comm}(G)$이다. [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (1)에 의해 $\operatorname{Comm}(G) \subseteq \langle \operatorname{Comm}(G) \rangle$이므로 가정에 의해 $ghg^{-1}h^{-1} \in H$이다. 결합법칙으로
$$ghg^{-1} = (ghg^{-1}h^{-1})h$$
이고, 오른쪽은 $H$의 두 원소의 곱이므로 $H$에 든다. $g$와 $h$는 아무것이었으므로 [[normal-subgroup|정규부분군]]의 정의에 의해 $H$는 $G$의 정규부분군이다.

*몫군.* $H$가 정규부분군이고 $\langle \operatorname{Comm}(G) \rangle \subseteq H$이므로 교환자 부분군의 (3)에 의해 $G/H$는 아벨군이다.
:::

:::exercise[몫군의 원소의 개수와 서로소인 부분군]
$G$가 유한군이고 $N$이 $G$의 정규부분군이며 $H$가 $G$의 부분군이라 하자.

1. $\gcd(|H|, |G/N|) = 1$이면 $H \subseteq N$임을 보여라.
2. $|G| = 12$이고 $|N| = 4$이면, $N$은 위수가 $1$, $2$, $4$인 $G$의 원소 전체의 집합임을 보여라. 따라서 원소가 $12$개인 군에는 원소가 $4$개인 정규부분군이 많아야 하나 있다.
:::

:::solution
1. [[second-isomorphism-theorem|제2 동형 정리]]의 (1)에 의해 $HN$은 $G$의 부분군이고 $H \cup N \subseteq HN$이며, $H \cap N$은 군 $H$의 정규부분군이다. $k = |HN/N|$이라 하자.

   *$k$는 $|G/N|$을 나눈다.* $\pi : G \to G/N$을 [[canonical-homomorphism|표준 준동형]]이라 하자. $N \subseteq HN$이므로 [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (1)에 의해 몫군 $HN/N$은 집합으로 $\pi(HN)$과 같고, $\pi(HN)$은 $G/N$의 부분군이다. [[quotient-group|몫군]]의 (5)에 의해 $G/N$은 유한군이므로 [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $k$는 $|G/N|$을 나눈다.

   *$k$는 $|H|$를 나눈다.* [[subgroup|부분군]]의 (8)에 의해 $H$는 유한군이므로 제2 동형 정리의 (4)에 의해 $k = |H/(H \cap N)|$이다. 몫군의 (5)를 군 $H$와 그 정규부분군 $H \cap N$에 쓰면 $|H| = k \cdot |H \cap N|$이므로 $k$는 $|H|$를 나눈다.

   *$k = 1$.* $HN/N$은 $N = eN$을 원소로 가지므로 $k \ge 1$이다. 곧 $k$는 $|H|$와 $|G/N|$의 양의 공약수이고, [[greatest-common-divisor|최대공약수]]의 정의의 조건 2에 의해 $k \le \gcd(|H|, |G/N|) = 1$이다. 따라서 $k = 1$이고 $\pi(HN) = \{N\}$이다.

   *결론.* $h \in H$이면 $h \in HN$이므로 $hN = \pi(h) \in \pi(HN) = \{N\}$, 곧 $hN = N$이다. [[left-coset|잉여류]]의 (5)에 의해 $h \in N$이다. 따라서 $H \subseteq N$이다.

2. 몫군의 (5)에 의해 $12 = |G/N| \cdot 4$이므로 $|G/N| = 3$이다.

   *위수가 $1$, $2$, $4$인 원소는 $N$에 있다.* $x \in G$의 위수가 $1$, $2$, $4$ 가운데 하나이면 [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (1)에 의해 $|\langle x \rangle| = \operatorname{ord}(x)$이고, $\gcd(1, 3)$, $\gcd(2, 3)$, $\gcd(4, 3)$은 모두 $1$이다($3$의 양의 약수는 $1$, $3$이고 $3$은 $1$, $2$, $4$를 나누지 않는다). 1을 $H = \langle x \rangle$에 쓰면 $\langle x \rangle \subseteq N$이고, [[cyclic-subgroup|순환 부분군]]의 (1)에 의해 $x \in N$이다.

   *$N$의 원소의 위수는 $1$, $2$, $4$ 가운데 하나이다.* $x \in N$이면 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (1)을 군 $N$에 써서 $x$의 위수는 $|N| = 4$를 나누고([[order-of-an-element|원소의 위수]]의 (9)에 의해 군 $N$에서의 위수와 $G$에서의 위수는 같다), $4$의 양의 약수는 $1$, $2$, $4$이다.

   두 포함에 의해 $N = \{x \in G : \operatorname{ord}(x) \in \{1, 2, 4\}\}$이다. 오른쪽은 $G$만으로 정해지므로, 원소가 $4$개인 정규부분군 $N$, $N'$이 있으면 둘 다 이 집합과 같아 $N = N'$이다.
:::

:::exercise[S₄의 교환자 부분군]
1. $\{1, 2, 3, 4\}$의 서로 다른 세 원소 $a$, $b$, $c$에 대하여 $S_4$에서 $(a\ b)(a\ c)(a\ b)^{-1}(a\ c)^{-1} = (a\ b\ c)$임을 보여라.
2. $\langle \operatorname{Comm}(S_4) \rangle = A_4$임을 보여라.
:::

:::solution
1. [[cycle-permutation|순환치환]]의 (5)에 의해 $(a\ b)^{-1} = (a\ b)$이고 $(a\ c)^{-1} = (a\ c)$이므로 왼쪽은 $(a\ b)(a\ c)(a\ b)(a\ c)$이다. [[symmetric-group|대칭군]]의 (1)에 의해 오른쪽 것부터 차례로 적용하면
   - $a$는 $(a\ c)$로 $c$, $(a\ b)$로 $c$, $(a\ c)$로 $a$, $(a\ b)$로 $b$가 된다.
   - $b$는 $b$, $a$, $c$, $c$가 된다.
   - $c$는 $a$, $b$, $b$, $a$가 된다.
   - $a$, $b$, $c$가 아닌 원소는 네 호환이 모두 고정한다.

   곧 이 치환은 $a$를 $b$로, $b$를 $c$로, $c$를 $a$로 보내고 나머지를 고정하므로, 순환치환의 정의에 의해 $(a\ b\ c)$와 같은 함수이다.

2. $K = \langle \operatorname{Comm}(S_4) \rangle$라 하자.

   *$K \subseteq A_4$.* [[sign-of-a-permutation|치환의 부호]]의 (1)에 의해 $\operatorname{sgn} : S_4 \to \{1, -1\}$은 준동형이다. [[subgroup-examples|부분군의 예와 교집합]]의 (3)에 의해 $\{1, -1\}$은 아벨군 $(\mathbb{R} - \{0\}, \cdot)$([[number-groups|수로 이루어진 군]]의 (3))의 부분군이므로 [[subgroup|부분군]]의 (7)에 의해 아벨군이다. [[commutator-subgroup|교환자 부분군]]의 (5)에 의해 $K \subseteq \operatorname{Ker} \operatorname{sgn}$이고, [[alternating-group|교대군]]의 (1)에 의해 $\operatorname{Ker} \operatorname{sgn} = A_4$이다.

   *$K$의 원소는 적어도 $9$개이다.* 교대군의 (5)의 $C$의 원소는 모두 서로 다른 세 원소 $a$, $b$, $c$에 대한 $(a\ b\ c)$ 꼴이다. 1에 의해 이것은 $x = (a\ b)$, $y = (a\ c)$의 교환자 $xyx^{-1}y^{-1}$이므로 $\operatorname{Comm}(S_4)$에 들고, [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (1)에 의해 $K$에 든다. 또 $i \in K$이다. 따라서 $\{i\} \cup C \subseteq K$이고, 교대군의 (5)에 의해 $\{i\} \cup C$는 서로 다른 $9$개의 원소로 이루어진다.

   *$K = A_4$.* 위에서 $K \subseteq A_4$이고, $K$와 $A_4$는 $S_4$의 부분군이므로 부분군의 (6)에 의해 $K$는 군 $A_4$의 부분군이다. [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $|K|$는 $|A_4| = 12$를 나누고, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $9 \le |K| \le 12$이다. $9$, $10$, $11$은 $12$를 나누지 않으므로 $|K| = 12$이고, 유한집합의 부분집합의 (2)에 의해 $K = A_4$이다.
:::

:::exercise[켤레로 닫히지 않은 생성 집합]
[[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (9)는 "모든 $g \in G$에서 $gSg^{-1} \subseteq S$이면 $\langle S \rangle$는 정규부분군"이라고 말한다.

1. 군 $G$의 부분집합 $S$에 대하여, $\langle S \rangle$가 $G$의 정규부분군인 것은 정확히 모든 $g \in G$에서 $gSg^{-1} \subseteq \langle S \rangle$일 때임을 보여라.
2. $S_3$에서 $S = \{(1\ 2\ 3)\}$이면 $\langle S \rangle$는 $S_3$의 정규부분군이지만 $(1\ 2)S(1\ 2)^{-1} \not\subseteq S$임을 보여라. 곧 (9)의 가정은 결론에 필요한 조건이 아니다.
:::

:::solution
1. *정규부분군이면.* $g \in G$, $s \in S$이면 부분집합으로 생성한 부분군의 (1)에 의해 $s \in \langle S \rangle$이고, $\langle S \rangle$가 정규부분군이므로 [[normal-subgroup|정규부분군]]의 정의에 의해 $gsg^{-1} \in \langle S \rangle$이다. 따라서 $gSg^{-1} \subseteq \langle S \rangle$이다.

   *모든 $g$에서 $gSg^{-1} \subseteq \langle S \rangle$이면.* $g \in G$라 하자. 부분집합으로 생성한 부분군의 (9)에 의해 $g\langle S \rangle g^{-1} = \langle gSg^{-1} \rangle$이다. $\langle S \rangle$는 (1)에 의해 부분군이고 $gSg^{-1}$을 포함하므로, (2)에 의해 $\langle gSg^{-1} \rangle \subseteq \langle S \rangle$이다. 따라서 모든 $g$에서 $g\langle S \rangle g^{-1} \subseteq \langle S \rangle$이고, 정규부분군의 정의에 의해 $\langle S \rangle$는 정규부분군이다.

2. *$\langle S \rangle$는 정규부분군이다.* $a = (1\ 2\ 3)$이라 하자. 부분집합으로 생성한 부분군의 (3)에 의해 $\langle S \rangle = \langle a \rangle$이고, [[cycle-permutation|순환치환]]의 (4)에 의해 $\operatorname{ord}(a) = 3$이므로 [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (1)에 의해 $|\langle a \rangle| = 3$이다. [[alternating-group|교대군]]의 (4)에 의해 $a \in A_3$이고 $|A_3| = 3$이며, 교대군의 (1)에 의해 $A_3$은 부분군이므로 [[cyclic-subgroup|순환 부분군]]의 (2)에 의해 $\langle a \rangle \subseteq A_3$이다. [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $\langle S \rangle = A_3$이고, 교대군의 (1)에 의해 이것은 $S_3$의 정규부분군이다.

   *$S$는 켤레로 닫혀 있지 않다.* 순환치환의 (5)에 의해 $(1\ 2)^{-1} = (1\ 2)$이다. $(1\ 2)a(1\ 2)$를 오른쪽 것부터 적용하면 $1$은 $2$, $3$, $3$이 되고, $2$는 $1$, $2$, $1$이 되며, $3$은 $3$, $1$, $2$가 된다. 곧 $(1\ 2)a(1\ 2)^{-1} = (1\ 3\ 2)$이고, 이것은 $1$을 $3$으로 보내므로 $1$을 $2$로 보내는 $a$와 다르다. 따라서 $(1\ 2)S(1\ 2)^{-1} = \{(1\ 3\ 2)\} \not\subseteq S$이다.

   1과 맞게 $(1\ 3\ 2)$는 $\langle S \rangle = A_3$에는 든다(교대군의 (4)).
:::
