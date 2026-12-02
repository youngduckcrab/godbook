---
written_by: Claude
status: reviewed
sources:
  - ref: judson-abstract-algebra
    loc: "13.4절 Exercises, 연습문제 16 (p.166) — 문제 '이면체군의 유도열'과 같은 대상(이면체군이 가해군이라는 것. 힌트 p.327 은 지표가 2인 순환 부분군을 쓰라고 한다). 이 문제는 교환자를 모두 계산해 유도열을 구한다"
  - ref: judson-abstract-algebra
    loc: "5.4절 Exercises, 연습문제 6 (p.71) — 문제 'A₄의 정규부분군'과 같은 대상(A₄의 부분군을 모두 찾기). 이 문제는 정규부분군만 찾는다"
  - ref: judson-abstract-algebra
    loc: "13.4절 Exercises, 연습문제 14 (p.166) — 문제 '부분군의 유도열'의 2와 같은 결론(가해군의 부분군은 가해군). 이 문제는 유도열의 포함으로 보인다"
added: 2026-12-02
---

:::exercise[이면체군의 유도열]
$n \ge 3$이고 $D_n$, $r$, $s$, 항등원 $e$는 [[dihedral-group|이면체군]]의 것이라 하자.

1. $D_n$의 교환자 $xyx^{-1}y^{-1}$($x, y \in D_n$)은 모두 어떤 정수 $j$에 대한 $r^{2j}$임을 보이고, $rsr^{-1}s^{-1} = r^2$임을 보여라.
2. $D_n^{(1)} = \langle r^2 \rangle$이고, $2$ 이상인 모든 정수 $k$에서 $D_n^{(k)} = \{e\}$임을 보여라.
3. $n$이 홀수이면 $D_n^{(1)} = \langle r \rangle$이고 원소가 $n$개임을, $n = 2q$인 정수 $q$가 있으면 $D_n^{(1)}$은 원소가 $q$개임을 보여라. $D_3$과 $D_4$의 유도열을 적어라.
:::

:::solution
1. [[finite-product-in-a-group|군의 유한 곱]]의 (2)에 의해 $xyx^{-1}y^{-1} = (xyx^{-1})\,y^{-1}$이다. 이면체군의 (2)에 의해 $x$와 $y$는 각각 어떤 정수에 대한 $r^k$ 꼴이거나 $r^k s$ 꼴이다. 아래에서 $k$, $l$은 정수이고, 켤레는 [[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 (1), 역원은 이면체군의 (4), 곱은 이면체군의 (3)으로 계산한다.

   - *$y = r^l$.* $x = r^k$이면 $xyx^{-1} = r^l$이고, $x = r^k s$이면 $xyx^{-1} = r^{-l}$이다. $y^{-1} = r^{-l}$이므로 교환자는 $r^l r^{-l} = r^0$이거나 $r^{-l} r^{-l} = r^{-2l}$이다.
   - *$y = r^l s$.* $x = r^k$이면 $xyx^{-1} = r^{l+2k} s$이고, $x = r^k s$이면 $xyx^{-1} = r^{2k-l} s$이다. $y^{-1} = r^l s$이고 $(r^m s)(r^l s) = r^{m-l}$이므로 교환자는 $r^{2k}$이거나 $r^{2k-2l}$이다.

   네 경우 모두 교환자는 $r^{2j}$ 꼴이다($j = 0, -l, k, k - l$). 특히 $x = r$, $y = s = r^0 s$이면($r^0 = e$) 둘째 경우의 첫 줄에서 $k = 1$, $l = 0$이므로 $rsr^{-1}s^{-1} = r^{2}$이다.

2. [[laws-of-exponents|지수법칙]]의 (2)에 의해 $r^{2j} = (r^2)^j \in \langle r^2 \rangle$이므로, 1에 의해 $\operatorname{Comm}(D_n) \subseteq \langle r^2 \rangle$이다([[commutator-subgroup|교환자 부분군]]의 기호). [[cyclic-subgroup|순환 부분군]]의 (1)에 의해 $\langle r^2 \rangle$은 부분군이므로 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (2)에 의해 $\langle \operatorname{Comm}(D_n) \rangle \subseteq \langle r^2 \rangle$이다. 거꾸로 1에 의해 $r^2 \in \operatorname{Comm}(D_n) \subseteq \langle \operatorname{Comm}(D_n) \rangle$이고(부분집합으로 생성한 부분군의 (1)), 순환 부분군의 (2)에 의해 $\langle r^2 \rangle \subseteq \langle \operatorname{Comm}(D_n) \rangle$이다. [[derived-series|유도열]]의 정의에 의해 $D_n^{(1)} = \langle \operatorname{Comm}(D_n) \rangle = \langle r^2 \rangle$이다.

   유도열의 (2)에 의해 $D_n^{(2)}$는 군 $D_n^{(1)} = \langle r^2 \rangle$의 교환자 부분군과 같은 집합이다. 순환 부분군의 (3)에 의해 군 $\langle r^2 \rangle$은 아벨군이므로 교환자 부분군의 (4)에 의해 $D_n^{(2)} = \{e\}$이다. $k \ge 2$이면 유도열의 (3)에 의해 $D_n^{(k)} \subseteq D_n^{(2)} = \{e\}$이고, 유도열의 (1)에 의해 $D_n^{(k)}$는 부분군이므로 $e$를 품는다. 따라서 $D_n^{(k)} = \{e\}$이다.

3. 이면체군의 (5)를 $k = 2$에 쓴다. $d = \gcd(2, n)$이고 $n = d \cdot n'$이면 $\operatorname{ord}(r^2) = n'$이고, [[order-of-cyclic-subgroup|순환 부분군의 원소의 개수]]의 (1)에 의해 $|\langle r^2 \rangle| = n'$이다.

   - *$n$이 홀수.* $2$의 양의 약수는 $1$, $2$이고 $2 \nmid n$이므로 $d = 1$, $n' = n$이다. $r^2 \in \langle r \rangle$이므로 순환 부분군의 (2)에 의해 $\langle r^2 \rangle \subseteq \langle r \rangle$이고, 이면체군의 (4)에 의해 $|\langle r \rangle| = n$이다. 두 집합의 원소가 $n$개로 같으므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $D_n^{(1)} = \langle r^2 \rangle = \langle r \rangle$이다.
   - *$n = 2q$.* $2 \mid n$이므로 [[order-of-a-power|거듭제곱의 위수]]의 (1)에 의해 $d = 2$이고 $n' = q$이다. 따라서 $D_n^{(1)}$은 원소가 $q$개이다.

   따라서 $D_3$의 유도열은 $D_3^{(0)} = D_3$, $D_3^{(1)} = \langle r \rangle = \{e, r, r^2\}$, $k \ge 2$에서 $D_3^{(k)} = \{e\}$이고, $D_4$의 유도열은 $D_4^{(0)} = D_4$, $D_4^{(1)} = \langle r^2 \rangle = \{e, r^2\}$, $k \ge 2$에서 $D_4^{(k)} = \{e\}$이다. 유도열의 (5)에 의해 $D_n$은 가해군이다.
:::

:::exercise[A₄의 정규부분군]
$X = \{1, 2, 3, 4\}$이고 $i$는 그 항등치환이며, $C$, $D$, $V = \{i\} \cup D$는 [[alternating-group|교대군]]의 (5), (6)의 것이라 하자.

1. $\rho = (1\ 2\ 3)$에 대하여 $D$의 세 원소 $d$마다 $\rho d \rho^{-1}$을 구하라.
2. $A_4$의 정규부분군은 정확히 $\{i\}$, $V$, $A_4$의 셋임을 보여라.
:::

:::solution
1. $d = (a\ b)(c\ c')$이면 [[group-action-examples|군의 작용의 예]]의 (4)의 (iii)에 의해 각 $x$를 $\rho x \rho^{-1}$로 보내는 $c_\rho$는 동형사상이므로 $\rho d \rho^{-1} = \bigl(\rho(a\ b)\rho^{-1}\bigr)\bigl(\rho(c\ c')\rho^{-1}\bigr)$이고, [[conjugate-of-a-cycle|순환치환의 켤레]]의 (1)에 의해 이것은 $(\rho(a)\ \rho(b))(\rho(c)\ \rho(c'))$이다. $\rho$는 $1 \to 2$, $2 \to 3$, $3 \to 1$로 보내고 $4$를 고정한다. 서로소인 두 호환은 교환되고([[disjoint-cycles-commute|서로소인 순환치환은 교환된다]]의 (1)) $(a\ b) = (b\ a)$이므로([[cycle-permutation|순환치환]]의 (5))
   $$
   \begin{aligned}
   \rho\,(1\ 2)(3\ 4)\,\rho^{-1} &= (2\ 3)(1\ 4) = (1\ 4)(2\ 3), \\
   \rho\,(1\ 4)(2\ 3)\,\rho^{-1} &= (2\ 4)(3\ 1) = (1\ 3)(2\ 4), \\
   \rho\,(1\ 3)(2\ 4)\,\rho^{-1} &= (2\ 1)(3\ 4) = (1\ 2)(3\ 4)
   \end{aligned}
   $$
   이다. 곧 $\rho$에 의한 켤레는 $D$의 세 원소를 차례로 돌린다.

2. *셋은 정규부분군이다.* $\{i\}$와 $A_4$는 [[normal-subgroup|정규부분군]]의 (2)에 의해 $A_4$의 정규부분군이다. [[solvable-group-examples|가해군의 예]]의 (3)에 의해 $V$는 $S_4$의 정규부분군이고, $A_4$는 $S_4$의 부분군이므로 정규부분군의 (6)에 의해 $A_4 \cap V = V$는 군 $A_4$의 정규부분군이다. 교대군의 (5), (6)에 의해 세 부분군의 원소는 $1$, $4$, $12$개이므로 서로 다르다.

   *다른 것은 없다.* $N$이 $A_4$의 정규부분군이라 하자. 교대군의 (5)에 의해 $A_4 = \{i\} \cup C \cup D$이다.

   - $N$이 $C$의 원소를 가지면, 교대군의 (8)에 의해 그것은 $S_4$의 길이 $3$인 순환치환이므로 [[three-cycles-are-conjugate-in-alternating-group|교대군에서 길이 3인 순환치환의 켤레]]의 (3)에 의해 $N = A_4$이다.
   - $N$이 $C$의 원소를 갖지 않으면 $N \subseteq \{i\} \cup D = V$이다. $N = \{i\}$가 아니라면 $N$은 $i$가 아닌 원소, 곧 $D$의 원소 $d$를 갖는다. $\rho = (1\ 2\ 3)$은 짝치환이므로([[parity-of-a-permutation|치환의 홀짝]]의 (3)) $\rho \in A_4$이고, $N$이 정규부분군이므로 $\rho d \rho^{-1} \in N$이고 $\rho(\rho d \rho^{-1})\rho^{-1} \in N$이다. 1에 의해 $d$, $\rho d \rho^{-1}$, $\rho(\rho d \rho^{-1})\rho^{-1}$은 $D$의 세 원소 전부이므로 $D \subseteq N$이고, $i \in N$이므로 $V \subseteq N$이다. 따라서 $N = V$이다.

   어느 경우든 $N$은 $\{i\}$, $V$, $A_4$ 가운데 하나이다.
:::

:::exercise[부분군의 유도열]
$G$가 군이고 $e$가 그 항등원이며, $H$와 $K$가 $G$의 부분군이고 $H \subseteq K$라 하자. $H^{(k)}$와 $K^{(k)}$는 군 $H$와 군 $K$의 [[derived-series|유도열]]이다.

1. $0$ 이상인 모든 정수 $k$에서 $H^{(k)} \subseteq K^{(k)}$임을 보여라.
2. $K^{(m)} = \{e\}$인 $0$ 이상의 정수 $m$이 있으면 $H^{(m)} = \{e\}$이고 $H$는 가해군임을 보여라.
3. $S_4$의 모든 부분군 $L$에서 $L^{(3)} = \{i\}$임을 보이고, $A_4$의 유도열을 구하라. 여기서 $i$는 $\{1, 2, 3, 4\}$의 항등치환이다.
:::

:::solution
1. $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $k = 0$이면 $H^{(0)} = H \subseteq K = K^{(0)}$이다. $H^{(k)} \subseteq K^{(k)}$라 하자. 유도열의 (1)에 의해 $H^{(k)}$는 군 $H$의 부분군이고 $K^{(k)}$는 군 $K$의 부분군이므로, [[subgroup|부분군]]의 (6)에 의해 둘 다 $G$의 부분군이다. 유도열의 (2)를 군 $H$에 쓰면 $H^{(k+1)}$은 군 $H^{(k)}$의 교환자 부분군과 같은 집합이고, [[commutator-subgroup|교환자 부분군]]의 (6)을 $G$의 부분군 $H^{(k)}$에 쓰면 이것은 $G$에서 만든 $\langle \operatorname{Comm}(H^{(k)}) \rangle$와 같은 집합이다. $K^{(k+1)}$도 같다. 따라서 교환자 부분군의 (6)의 포함에 의해
   $$
   \begin{aligned}
   H^{(k+1)} &= \langle \operatorname{Comm}(H^{(k)}) \rangle \\
   &\subseteq \langle \operatorname{Comm}(K^{(k)}) \rangle = K^{(k+1)}
   \end{aligned}
   $$
   이다.

2. 1에 의해 $H^{(m)} \subseteq K^{(m)} = \{e\}$이다. 유도열의 (1)에 의해 $H^{(m)}$은 $H$의 부분군이므로 부분군의 (1)에 의해 $e \in H^{(m)}$이다. 따라서 $H^{(m)} = \{e\}$이고, 유도열의 (5)에 의해 $H$는 가해군이다.

3. 유도열의 (7)에 의해 $S_4^{(3)} = \{i\}$이므로, 2를 $K = S_4$, $m = 3$에 쓰면 $S_4$의 모든 부분군 $L$에서 $L^{(3)} = \{i\}$이다.

   *$A_4$의 유도열.* $A_4^{(0)} = A_4$이고, [[commutator-subgroups-of-permutation-groups|대칭군과 교대군의 교환자 부분군]]의 (3)에 의해 $A_4^{(1)} = \langle \operatorname{Comm}(A_4) \rangle = V$이다. [[alternating-group|교대군]]의 (6)에 의해 $D$의 서로 다른 두 원소의 곱은 곱하는 순서와 상관없이 나머지 한 원소이고, 교대군의 (5)에 의해 $D$의 원소는 위수가 $2$이므로 자기 자신과의 곱은 $i$이며, $i$는 모든 원소와 교환된다. 따라서 군 $V$는 아벨군이다. 유도열의 (2)에 의해 $A_4^{(2)}$는 군 $V$의 교환자 부분군이고, 교환자 부분군의 (4)에 의해 $A_4^{(2)} = \{i\}$이다. 2와 같은 논법으로 $k \ge 2$이면 $A_4^{(k)} = \{i\}$이다(유도열의 (3)). 곧 $A_4$의 유도열은 $A_4$, $V$, $\{i\}$, $\{i\}$, $\dots$이다.
:::

:::exercise[교대군에서 나가는 준동형]
1. $X$가 유한집합이고 $|X| \ge 5$이며, $G$가 유한군이고 $|G| < |A_X|$이며, $\varphi : A_X \to G$가 준동형이라 하자. $\varphi$는 [[group-homomorphism|군 준동형]]의 (4)의 자명한 준동형임을 보여라.
2. $A_5$에는 원소가 $30$개, $20$개, $15$개인 부분군이 없음을 보여라.
3. $X = \{1, 2, 3, 4\}$이면 1의 결론이 성립하지 않을 수 있음을, $A_4$의 [[canonical-homomorphism|표준 준동형]] $A_4 \to A_4/V$로 보여라. 여기서 $V$는 [[alternating-group|교대군]]의 (6)의 것이다.
:::

:::solution
1. [[normal-subgroup|정규부분군]]의 (4)에 의해 $\operatorname{Ker} \varphi$는 $A_X$의 정규부분군이고, [[simplicity-of-alternating-group|교대군의 단순성]]의 (1)에 의해 $A_X$는 단순군이므로 $\operatorname{Ker} \varphi = \{i_X\}$이거나 $\operatorname{Ker} \varphi = A_X$이다. $\operatorname{Ker} \varphi = \{i_X\}$라 하자. [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (3)에 의해 $\varphi$는 단사이고, [[group-isomorphism|군의 동형]]의 (4)와 (3)의 (iii)에 의해 $|\varphi(A_X)| = |A_X|$이다. $\varphi(A_X) \subseteq G$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $|A_X| \le |G|$가 되어 가정에 어긋난다. 따라서 $\operatorname{Ker} \varphi = A_X$, 곧 모든 $\sigma \in A_X$에서 $\varphi(\sigma)$는 $G$의 항등원이다.

2. 교대군의 (2)와 [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (6)에 의해 $2 \cdot |A_5| = 120$이므로 $|A_5| = 60$이다. $H$가 $A_5$의 부분군이고 원소가 $30$개, $20$개, $15$개 가운데 하나라 하자. [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $60 = [A_5 : H] \cdot |H|$이고, $60 = 2 \cdot 30 = 3 \cdot 20 = 4 \cdot 15$와 지표의 유일성에 의해 $k = [A_5 : H]$는 $2$, $3$, $4$ 가운데 하나이다.

   [[group-action-examples|군의 작용의 예]]의 (5)에 의해 $A_5$는 $A_5/H$에 $g \cdot (aH) = (ga)H$로 작용하고, [[group-action|군의 작용]]의 (2)에 의해 이 작용이 정하는 $\theta : A_5 \to S_{A_5/H}$는 준동형이다. $A_5/H$는 원소가 $k$개이므로 대칭군의 원소의 개수의 (3)에 의해 $|S_{A_5/H}| = k!$이고, $k!$은 $2$, $6$, $24$ 가운데 하나이므로 $60$보다 작다. 1을 $X = \{1, \dots, 5\}$에 쓰면 $\theta$는 자명한 준동형이다.

   그런데 $k \ge 2$이므로 라그랑주 정리의 (2)에 의해 $H \ne A_5$이고, $g \in A_5 - H$가 있다. $\theta(g)$는 $H = eH$를 $(ge)H = gH$로 보내고, [[left-coset|잉여류]]의 (5)에 의해 $g \notin H$이므로 $gH \ne H$이다. 곧 $\theta(g)$는 항등치환이 아니어서 $\theta$가 자명한 준동형이라는 것에 어긋난다. 따라서 그런 $H$는 없다.

3. [[solvable-group-examples|가해군의 예]]의 (3)에 의해 $V$는 $S_4$의 정규부분군이고, 정규부분군의 (6)에 의해 $A_4 \cap V = V$는 $A_4$의 정규부분군이다. 교대군의 (5), (6)에 의해 $|A_4| = 12$, $|V| = 4$이고, [[quotient-group|몫군]]의 (5)에 의해 $12 = |A_4/V| \cdot 4$이므로 $|A_4/V| = 3 < 12$이다. 표준 준동형의 (1)에 의해 $\pi(\sigma) = \sigma V$는 준동형이다. $(1\ 2\ 3)$은 교대군의 (5)의 $C$의 원소이고 거기에 적은 열두 치환은 서로 다르므로 $(1\ 2\ 3) \notin V$이고, 잉여류의 (5)에 의해 $\pi((1\ 2\ 3)) = (1\ 2\ 3)V \ne V$이다. 몫군의 (2)에 의해 $V$가 $A_4/V$의 항등원이므로 $\pi$는 자명한 준동형이 아니다. 따라서 1의 "$|X| \ge 5$"는 $|X| = 4$로 낮출 수 없다.
:::

:::exercise[대칭군에서 나가는 준동형]
1. $X$가 유한집합이고 $|X| \ge 5$이며, $G$가 군이고 $\varphi : S_X \to G$가 단사가 아닌 준동형이라 하자. $A_X \subseteq \operatorname{Ker} \varphi$이고, $\sigma, \tau \in S_X$가 둘 다 짝치환이거나 둘 다 홀치환이면 $\varphi(\sigma) = \varphi(\tau)$이며, 상 $\varphi(S_X)$는 원소가 $2$개 이하임을 보여라.
2. $S_5$에서 $S_4$로 가는 모든 준동형의 상은 원소가 $2$개 이하임을 보이고, 상의 원소가 정확히 $2$개인 준동형을 하나 들어라.
3. $X = \{1, 2, 3, 4\}$이면 1의 결론이 성립하지 않을 수 있음을, $S_4$의 [[canonical-homomorphism|표준 준동형]] $S_4 \to S_4/V$로 보여라. 여기서 $V$는 [[alternating-group|교대군]]의 (6)의 것이다.
:::

:::solution
1. [[normal-subgroup|정규부분군]]의 (4)에 의해 $\operatorname{Ker} \varphi$는 $S_X$의 정규부분군이고, [[normal-subgroups-of-symmetric-group|대칭군의 정규부분군]]의 (1)에 의해 $\{i_X\}$, $A_X$, $S_X$ 가운데 하나이다. $\varphi$가 단사가 아니므로 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (3)에 의해 $\operatorname{Ker} \varphi \ne \{i_X\}$이고, 남은 두 경우 모두 $A_X \subseteq \operatorname{Ker} \varphi$이다.

   $\sigma$와 $\tau$가 둘 다 짝치환이거나 둘 다 홀치환이면 [[parity-of-a-permutation|치환의 홀짝]]의 (4)에 의해 $\sigma^{-1}$은 $\sigma$와 홀짝이 같고 $\sigma^{-1}\tau$는 짝치환이므로 $\sigma^{-1}\tau \in A_X \subseteq \operatorname{Ker} \varphi$이다. 준동형의 핵과 상의 (2)에 의해 $\varphi(\sigma) = \varphi(\tau)$이다.

   $X$에는 서로 다른 두 원소 $a$, $b$가 있고 $\tau_0 = (a\ b)$는 치환의 홀짝의 (3)에 의해 홀치환이며 $i_X$는 짝치환이다. 치환의 홀짝의 (2)에 의해 모든 $\sigma \in S_X$는 짝치환이거나 홀치환이므로, 위에 의해 $\varphi(\sigma)$는 $\varphi(i_X)$이거나 $\varphi(\tau_0)$이다. 따라서 $\varphi(S_X) \subseteq \{\varphi(i_X), \varphi(\tau_0)\}$이고 원소가 $2$개 이하이다.

2. $\varphi : S_5 \to S_4$가 준동형이라 하자. $\varphi$가 단사이면 [[group-isomorphism|군의 동형]]의 (4)와 (3)의 (iii)에 의해 $|\varphi(S_5)| = |S_5| = 120$인데, $\varphi(S_5) \subseteq S_4$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $120 \le |S_4| = 24$가 되어 어긋난다([[order-of-symmetric-group|대칭군의 원소의 개수]]의 (6)). 따라서 $\varphi$는 단사가 아니고, 1에 의해 상은 원소가 $2$개 이하이다.

   *원소가 정확히 2개인 예.* $\psi : S_5 \to S_4$를, $\sigma$가 짝치환이면 $\psi(\sigma) = i$, 홀치환이면 $\psi(\sigma) = (1\ 2)$로 정한다($i$는 $\{1, 2, 3, 4\}$의 항등치환). 치환의 홀짝의 (2)에 의해 $\psi$는 함수이다. 치환의 홀짝의 (4)로 경우를 나누면, $\sigma$, $\tau$가 둘 다 짝치환이면 $\psi(\sigma\tau) = i = i \cdot i$, 하나만 홀치환이면 $\psi(\sigma\tau) = (1\ 2) = i(1\ 2) = (1\ 2)i$, 둘 다 홀치환이면 [[cycle-permutation|순환치환]]의 (5)에 의해 $\psi(\sigma\tau) = i = (1\ 2)(1\ 2)$이다. 따라서 $\psi$는 준동형이고, $\psi(S_5) = \{i, (1\ 2)\}$는 원소가 $2$개이다.

3. [[solvable-group-examples|가해군의 예]]의 (3)에 의해 $V$는 $S_4$의 정규부분군이고, 교대군의 (6)에 의해 $|V| = 4$이다. [[quotient-group|몫군]]의 (5)에 의해 $24 = |S_4/V| \cdot 4$이므로 $|S_4/V| = 6$이다. 표준 준동형의 (1)에 의해 $\pi : S_4 \to S_4/V$는 전사인 준동형이므로 상은 원소가 $6$개이고, 표준 준동형의 (2)에 의해 $\operatorname{Ker} \pi = V \ne \{i\}$이므로 준동형의 핵과 상의 (3)에 의해 $\pi$는 단사가 아니다. 곧 $|X| = 4$이면 단사가 아닌 준동형의 상이 원소를 $2$개보다 많이 가질 수 있다. 이것은 $S_4$에 대칭군의 정규부분군의 (3)의 정규부분군 $V$가 있기 때문이다.
:::
