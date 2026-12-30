---
written_by: Claude
status: reviewed
added: 2026-12-30
---

:::exercise[원소가 p²개인 순환군의 제한과 여제한]
$p$가 소수이고 $G$가 원소가 $p^2$개인 순환군이며 $\sigma$가 그 생성원이라 하자. $H = \langle \sigma^p \rangle$이고, $A = \mathbb{Z}_p$는 자명한 $G$-가군이다.

1. $H^1(G, A)$에서 $H^1(H, A)$로의 $\operatorname{res}_H^G$는 영 준동형이고, $H^1(H, A)$에서 $H^1(G, A)$로의 $\operatorname{cor}_H^G$는 동형사상임을 보여라.
2. $H^2(G, A)$에서 $H^2(H, A)$로의 $\operatorname{res}_H^G$는 동형사상이고, $H^2(H, A)$에서 $H^2(G, A)$로의 $\operatorname{cor}_H^G$는 영 준동형임을 보여라.
:::

:::solution
$[G : H] = p$이고 $|H| = p$이다. [[low-degree-cocycles|낮은 차수의 코사이클]]의 (4)에 의해 $1$차 코호몰로지류는 준동형으로 읽는다.

1. $\psi : G \to A$가 준동형이면 $\psi(\sigma^p) = p \cdot \psi(\sigma) = [0]$이므로 $\psi$를 $H$로 제한한 것은 영 준동형이다. 곧 $\operatorname{res}_H^G = 0$이다.

   $G$는 아벨군이므로 $H \subseteq Z(G)$이고, [[transfer-homomorphism|이행 준동형]]의 (3)에 의해 $V_H^G(g) = g^p$이다. 같은 항목의 (4)에 의해 준동형 $\psi : H \to A$에 대하여 $\operatorname{cor}_H^G[\psi]$는 $\sigma$에서의 값이 $\psi(\sigma^p)$인 준동형의 류이다. $\sigma^p$은 $H$의 생성원이므로 $\operatorname{cor}_H^G[\psi] = 0$이면 $\psi$는 영 준동형이다. 따라서 $\operatorname{cor}_H^G$는 단사이다. [[cyclic-group-cohomology-examples|유한 순환군의 코호몰로지의 계산]]의 (3)에 의해 $H^1(H, A)$와 $H^1(G, A)$의 원소는 모두 $p$개이므로 $\operatorname{cor}_H^G$는 동형사상이다.

2. $\xi \in H^2(G, A)$라 하자. [[second-cohomology-classifies-extensions|2차 코호몰로지와 확대의 분류]]의 (2)에 의해 $\xi$는 어떤 확대 $(E, j, \pi)$의 류이다. $\pi(t) = \sigma$인 $t \in E$를 잡으면 [[extensions-of-a-finite-cyclic-group|유한 순환군의 확대]]의 (2)에 의해 $t^{p^2} = j(c)$인 $c \in A$가 있다. 작용이 자명하고 $p^2 \cdot a = [0]$이므로 $\operatorname{Nm}_G(A) = \{[0]\}$이고, 같은 항목의 (4)에 의해 $\xi$를 $c$로 보내는 함수는 동형사상 $H^2(G, A) \to A$이다.

   [[restriction-and-inflation|제한 사상과 팽창 사상]]의 (6)의 (i)에 의해 $\operatorname{res}_H^G(\xi)$는 확대 $\pi^{-1}(H)$의 류이다. $t^p \in \pi^{-1}(H)$는 $H$의 생성원 $\sigma^p$ 위에 있고 $(t^p)^p = j(c)$이다. $\operatorname{Nm}_H(A) = pA = \{[0]\}$이므로 $H$와 생성원 $\sigma^p$에 쓴 유한 순환군의 확대의 (4)에 의해 $\operatorname{res}_H^G(\xi)$에 대응하는 $A$의 원소도 $c$이다. 따라서 $\operatorname{res}_H^G$는 두 동형사상을 이은 것이고 동형사상이다.

   $\zeta \in H^2(H, A)$이면 $\zeta = \operatorname{res}_H^G(\xi)$인 $\xi$가 있고, [[corestriction|여제한 사상]]의 (2)에 의해 $\operatorname{cor}_H^G(\zeta) = p \cdot \xi$이다. $H^2(G, A) \cong \mathbb{Z}_p$이므로 이것은 $0$이다.
:::

:::exercise[A₄의 ℤ₃ 계수와 ℤ₂ 계수]
$V$는 [[alternating-group|교대군]]의 (6)의 부분군이고 $A_4$는 $\mathbb{Z}_3$과 $\mathbb{Z}_2$에 자명하게 작용한다.

1. $n \ge 1$인 모든 정수 $n$에서 $H^n(A_4, \mathbb{Z}_3)$의 원소가 $3$개임을 보여라.
2. $F$가 원소가 셋인 체일 때 [[small-projective-special-linear-groups|원소가 적은 체 위의 PSL₂와 SL₂]]를 써서 $H^2(A_4, \mathbb{Z}_2) \ne \{0\}$임을 보여라.
3. $\operatorname{inf}_{A_4/V}^{A_4} : H^2(A_4/V, \mathbb{Z}_2) \to H^2(A_4, \mathbb{Z}_2)$는 동형사상인가? 1에서 쓴 가정 가운데 여기서 깨지는 것은 무엇인가?
:::

:::solution
$V$는 $A_4$의 정규부분군이다. 켤레는 위수를 바꾸지 않고, 교대군의 (5)에 의해 $V$의 $e$가 아닌 세 원소가 $A_4$의 위수 $2$인 원소 전체이기 때문이다. $|V| = 4$이고 $A_4/V$는 원소가 $3$개이므로 순환군이다([[order-divides-group-order|원소의 위수와 군의 위수]]의 (3)).

1. $\mathbb{Z}_3$에서 $4$를 곱하는 함수는 항등함수이므로 전단사이다. $V$가 자명하게 작용하므로 $\mathbb{Z}_3^V = \mathbb{Z}_3$이고 $A_4/V$도 자명하게 작용한다. [[inflation-restriction-sequence|팽창–제한 완전열]]의 (3)의 (ii)에 의해 $H^n(A_4, \mathbb{Z}_3) \cong H^n(A_4/V, \mathbb{Z}_3)$이고, [[cyclic-group-cohomology-examples|유한 순환군의 코호몰로지의 계산]]의 (3)에 의해 오른쪽은 $\mathbb{Z}_3$과 동형이다.

2. $E = SL_2(F)$라 하자. 원소가 적은 체 위의 PSL₂와 SL₂의 (3)에 의해 $E/\{I_2, -I_2\} \cong A_4$이고, $-I_2$는 모든 행렬과 교환된다. $j([0]) = I_2$, $j([1]) = -I_2$로 두고 표준 준동형에 이 동형사상을 이으면 $A_4$의 $\mathbb{Z}_2$에 의한 중심 확대 $(E, j, \pi)$를 얻는다. $F$에서 $1 + 1 \ne 0$이므로 같은 항목의 (1)의 (ii)에 의해 $E$에 $j(\mathbb{Z}_2)$의 여부분군이 없다. [[split-extension|군의 짧은 완전열과 갈라짐]]의 (2)에 의해 이 확대는 갈라지지 않고, [[second-cohomology-classifies-extensions|2차 코호몰로지와 확대의 분류]]의 (3)에 의해 $[E] \ne 0$이다.

3. 아니다. $|A_4/V| = 3$과 $|\mathbb{Z}_2| = 2$는 서로소이므로 [[group-order-annihilates-cohomology|유한군의 위수는 코호몰로지를 없앤다]]의 (3)의 (i)에 의해 $H^2(A_4/V, \mathbb{Z}_2) = \{0\}$이다. 2에 의해 팽창 사상은 전사가 아니다. $\mathbb{Z}_2$에서 $|V| = 4$를 곱하는 함수는 영 준동형이므로 전단사가 아니다. 깨지는 것은 이 가정이다.
:::

:::exercise[꼭짓점이 홀수 개인 이면체군의 ℤ₂ 계수]
$n \ge 3$이 홀수이고 $D_n$, $r$, $s$가 [[dihedral-group|이면체군]]의 것이라 하자. $D_n$은 $\mathbb{Z}_2$에 자명하게 작용한다.

1. $q \ge 1$인 모든 정수 $q$에서 $H^q(D_n, \mathbb{Z}_2)$의 원소가 $2$개임을 보여라.
2. $\varepsilon : D_n \to \mathbb{Z}_2$를 $\varepsilon(r^k) = [0]$, $\varepsilon(r^ks) = [1]$로 정하자. $\varepsilon$은 준동형이고
   $$
   \begin{aligned}
   E = \{&(x, [c]) \in D_n \times \mathbb{Z}_4 : \\
   &\ \varepsilon(x) = [c]\}
   \end{aligned}
   $$
   는 $j([l]) = (e, [2l])$, $\pi(x, [c]) = x$로 $D_n$의 $\mathbb{Z}_2$에 의한 중심 확대임을 보여라. 여기서 $\varepsilon(x) = [c]$의 오른쪽은 법 $2$의 동치류이다.
3. $D_n$의 $\mathbb{Z}_2$에 의한 확대는 동치까지 보아 정확히 두 개이고, 직곱과 2의 $E$가 그 둘임을 보여라.
:::

:::solution
1. $N = \langle r \rangle$은 [[index-two-subgroup-is-normal|지표가 2인 부분군]]이므로 정규부분군이고 $|N| = n$은 홀수이다. $\mathbb{Z}_2$에서 $n$을 곱하는 함수는 항등함수이므로 [[inflation-restriction-sequence|팽창–제한 완전열]]의 (3)의 (ii)에 의해 $H^q(D_n, \mathbb{Z}_2) \cong H^q(D_n/N, \mathbb{Z}_2)$이다. $D_n/N$은 원소가 $2$개인 순환군이고 자명하게 작용하므로 [[cyclic-group-cohomology-examples|유한 순환군의 코호몰로지의 계산]]의 (3)에 의해 오른쪽의 원소는 $2$개이다.

2. 이면체군의 (3)의 곱의 식에서 회전끼리의 곱과 반사끼리의 곱은 회전이고 회전과 반사의 곱은 반사이므로 $\varepsilon$은 준동형이다. $4$로 나눈 나머지가 같으면 $2$로 나눈 나머지도 같으므로 $E$의 조건은 $[c]$만으로 정해지고, 두 준동형의 값이 같은 원소 전체인 $E$는 $D_n \times \mathbb{Z}_4$의 부분군이다. $x \in D_n$마다 $\varepsilon(x) = [c]$인 $c \in \{0, 1\}$이 있으므로 $\pi$는 전사이다. $\operatorname{Ker} \pi$는 $c$가 짝수인 $(e, [c])$ 전체이고 이것은 $j(\mathbb{Z}_2)$이다. $j$는 단사이고, $(e, [2l])$은 $D_n \times \mathbb{Z}_4$의 모든 원소와 교환된다.

3. $D_n$은 유한군이므로 모든 확대가 단면을 갖는다. $\mathbb{Z}_2$의 자기동형은 항등함수뿐이므로 $D_n$의 $\mathbb{Z}_2$에 의한 확대는 모두 자명한 가군 $\mathbb{Z}_2$에 의한 확대이다. 1과 [[second-cohomology-classifies-extensions|2차 코호몰로지와 확대의 분류]]의 (5)에 의해 확대는 동치까지 보아 두 개이고, 류가 $0$인 것은 갈라지는 확대, 곧 직곱이다.

   $E$가 갈라지지 않음을 보이면 된다. $\pi \circ t = i_{D_n}$인 준동형 $t : D_n \to E$가 있다고 하자. $s$ 위의 원소는 $(s, [1])$과 $(s, [3])$ 둘이고, 둘의 제곱은 모두 $(e, [2]) \ne (e, [0])$이다. 그런데 $t(s)^2 = t(s^2) = t(e)$는 항등원이므로 모순이다.
:::

:::exercise[두 군 D₄와 Q₈의 이행 준동형]
$D_4$의 $r$, $s$는 [[dihedral-group|이면체군]], $Q_8$의 $a$, $b$는 [[quaternion-group|사원수군]]의 것이다.

1. $V_{\langle r \rangle}^{D_4}$와 $V_{\langle a \rangle}^{Q_8}$을 구하라.
2. $A$가 자명한 $D_4$-가군이면 $\operatorname{cor}_{\langle r \rangle}^{D_4} : H^1(\langle r \rangle, A) \to H^1(D_4, A)$는 영 준동형임을 보여라.
3. 자명한 $Q_8$-가군 $A$ 가운데 $\operatorname{cor}_{\langle a \rangle}^{Q_8} : H^1(\langle a \rangle, A) \to H^1(Q_8, A)$가 영 준동형이 아닌 것을 하나 들어라.
:::

:::solution
두 부분군은 지표가 $2$이고 아벨군이다. [[transfer-homomorphism|이행 준동형]]의 (2)로 계산한다. 이행 준동형은 준동형이므로 생성하는 두 원소에서의 값만 보면 된다.

1. *$D_4$.* $H = \langle r \rangle$이라 하자. $H$는 정규부분군이므로 $r$은 두 잉여류 $H$, $sH$를 각각 고정한다. 대표를 $e$, $s$로 잡으면
   $$
   V_H^{D_4}(r) = r \cdot s^{-1}rs = r \cdot r^{-1} = e
   $$
   이다. $s$는 $H$와 $sH$를 맞바꾸므로 궤도는 원소가 $2$개인 것 하나이고 $V_H^{D_4}(s) = s^2 = e$이다. 따라서 $V_H^{D_4}$는 자명한 준동형이다.

   *$Q_8$.* $H = \langle a \rangle$이라 하자. 사원수군의 (1)에 의해 $bab^{-1} = a^{-1}$이고, 따라서 $b^{-1}ab = a^{-1}$이다. 같은 계산으로 $V_H^{Q_8}(a) = a \cdot b^{-1}ab = e$이고 $V_H^{Q_8}(b) = b^2 = a^2$이다. 그러므로 모든 정수 $k$에서
   $$
   V_H^{Q_8}(a^k) = e, \quad V_H^{Q_8}(a^kb) = a^2
   $$
   이다.

2. $1$차 코호몰로지류를 [[low-degree-cocycles|낮은 차수의 코사이클]]의 (4)로 준동형으로 읽으면, 이행 준동형의 (4)에 의해 $\operatorname{cor}_H^{D_4}[\psi] = [\psi \circ V_H^{D_4}]$이다. $V_H^{D_4}$의 값이 $e$뿐이므로 이것은 $0$이다.

3. $A = \mathbb{Z}_4$라 하고 $\psi : \langle a \rangle \to \mathbb{Z}_4$를 $\psi(a^k) = [k]$로 정한 준동형이라 하자. $\psi \circ V_H^{Q_8}$의 $b$에서의 값은 $\psi(a^2) = [2] \ne [0]$이다. 작용이 자명하면 준동형마다 류가 다르므로 $\operatorname{cor}_{\langle a \rangle}^{Q_8}[\psi] \ne 0$이다. ($A = \mathbb{Z}_2$로는 되지 않는다. 준동형 $\langle a \rangle \to \mathbb{Z}_2$는 $a^2$을 $[0]$으로 보낸다.)
:::

:::exercise[지표가 뒤집힐 때의 직합]
$G$가 군이고 $H$가 지표가 유한한 부분군이며 $m = [G : H]$, $A$가 $G$-가군, $n$이 정수라 하자. $H^n(G, A)$에서 $m$을 곱하는 함수가 전단사라고 하자.

1. $H^n(H, A)$의 모든 원소는 $\operatorname{Ran} \operatorname{res}_H^G$의 원소와 $\operatorname{Ker} \operatorname{cor}_H^G$의 원소의 합으로 정확히 한 가지로 적힘을 보여라. 여기서 $\operatorname{res}_H^G : H^n(G, A) \to H^n(H, A)$이고 $\operatorname{cor}_H^G : H^n(H, A) \to H^n(G, A)$이다.
2. $G = A_4$, $n = 1$이고 계수에 자명하게 작용한다고 하자. $H = V$, $A = \mathbb{Z}_2$일 때와 $H = \langle (1\ 2\ 3) \rangle$, $A = \mathbb{Z}_3$일 때 두 부분군의 원소의 개수를 각각 구하라.
3. 전단사라는 가정을 빼면 1이 틀릴 수 있음을 $G$가 원소가 $4$개인 순환군이고 $n = 1$인 경우로 보여라.
:::

:::solution
1. [[corestriction|여제한 사상]]의 (2)에 의해 $\operatorname{cor}_H^G(\operatorname{res}_H^G(\xi)) = m \cdot \xi$이다. $\zeta \in H^n(H, A)$라 하자. 가정에 의해 $m \cdot \xi = \operatorname{cor}_H^G(\zeta)$인 $\xi \in H^n(G, A)$가 있다. $\zeta' = \zeta - \operatorname{res}_H^G(\xi)$로 두면
   $$
   \begin{aligned}
   \operatorname{cor}_H^G(\zeta') &= \operatorname{cor}_H^G(\zeta) - m \cdot \xi \\
   &= 0
   \end{aligned}
   $$
   이므로 $\zeta = \operatorname{res}_H^G(\xi) + \zeta'$이 구하는 표현이다. 한 가지뿐임을 보이려면 두 부분군의 교집합이 $\{0\}$임을 보면 된다. $\operatorname{res}_H^G(\xi) \in \operatorname{Ker} \operatorname{cor}_H^G$이면 $m \cdot \xi = 0$이고, $m$을 곱하는 함수가 단사이므로 $\xi = 0$이다.

2. [[low-degree-cocycles|낮은 차수의 코사이클]]의 (4)에 의해 $1$차 코호몰로지류를 준동형으로 읽는다.

   *$H = V$, $A = \mathbb{Z}_2$.* $m = 3$이다. $\psi : A_4 \to \mathbb{Z}_2$가 준동형이면 위수가 $3$인 $g$에서 $\psi(g) = 3 \cdot \psi(g) = \psi(g^3) = [0]$이므로 $\operatorname{Ker} \psi$는 [[alternating-group|교대군]]의 (5)의 위수가 $3$인 여덟 원소와 $e$를 포함한다. $|\operatorname{Ker} \psi|$는 $12$의 약수이고 $9$ 이상이므로 $\psi$는 영 준동형이다. 따라서 $H^1(A_4, \mathbb{Z}_2) = \{0\}$이고 가정이 성립하며, $\operatorname{Ran} \operatorname{res}_H^G$의 원소는 하나이다. $V \cong \mathbb{Z}_2 \times \mathbb{Z}_2$에서 $\mathbb{Z}_2$로의 준동형은 두 생성원의 값으로 정해지고 그 값은 자유로우므로 $4$개이다. 1에 의해 $\operatorname{Ker} \operatorname{cor}_H^G$는 전체이고 원소가 $4$개이다.

   *$H = \langle (1\ 2\ 3) \rangle$, $A = \mathbb{Z}_3$.* $m = 4$이고, $\mathbb{Z}_3$ 값의 준동형은 $3$배하면 $0$이므로 $4$를 곱하는 함수는 항등함수이다. 1의 가정이 성립하고 그 증명에서 본 대로 $\operatorname{res}_H^G$는 단사이다. $A_4/V$는 원소가 $3$개인 순환군이므로 $A_4 \to A_4/V \cong \mathbb{Z}_3$은 영 준동형이 아니다. 한편 $H \to \mathbb{Z}_3$인 준동형은 $3$개뿐이다. $\operatorname{Ran} \operatorname{res}_H^G$는 원소가 $3$개인 군의 $\{0\}$이 아닌 부분군이므로 전체이고 원소가 $3$개이다. $\operatorname{Ker} \operatorname{cor}_H^G$의 원소는 하나이다.

3. $\sigma$가 $G$의 생성원이고 $H = \{e, \sigma^2\}$, $A = \mathbb{Z}_2$가 자명한 가군이라 하자. $m = 2$를 곱하는 함수는 원소가 $2$개인 $H^1(G, A)$에서 영 준동형이므로 전단사가 아니다. 준동형 $\psi : G \to \mathbb{Z}_2$는 $\psi(\sigma^2) = 2 \cdot \psi(\sigma) = [0]$이므로 $\operatorname{Ran} \operatorname{res}_H^G = \{0\}$이다. $\psi(\sigma^2) = [1]$인 준동형 $\psi : H \to \mathbb{Z}_2$에서는 [[transfer-homomorphism|이행 준동형]]의 (3)과 (4)에 의해 $\operatorname{cor}_H^G[\psi]$의 $\sigma$에서의 값이 $\psi(\sigma^2) = [1]$이므로 $\operatorname{Ker} \operatorname{cor}_H^G = \{0\}$이다. 두 부분군의 원소의 합은 $0$뿐인데 $H^1(H, A)$의 원소는 $2$개이다.
:::

:::exercise[원소가 105개인 군]
$G$가 원소가 $105 = 3 \cdot 5 \cdot 7$개인 군이라 하자.

1. $G$에 원소가 $35$개인 정규부분군 $K$가 있고 $K$는 순환군임을 보여라.
2. 원소가 $5$개인 $K$의 부분군을 $Q$라 하자. $Q$는 $G$의 정규부분군이고 $G$의 중심에 포함됨을 보여라.
3. $G \cong \mathbb{Z}_5 \times M$이고 $|M| = 21$인 군 $M$이 있음을 보여라.
:::

:::solution
1. $|G|$를 나누는 가장 작은 소수는 $3$이고, 실로우 $3$-부분군은 원소가 $3$개이므로 순환군이다([[order-divides-group-order|원소의 위수와 군의 위수]]의 (3)). [[burnside-normal-p-complement-theorem|번사이드의 정규 p-여부분군 정리]]의 (4)에 의해 원소가 $35$개인 정규부분군 $K$가 있다. $35 = 5 \cdot 7$이고 $5 \nmid 7 - 1$이므로 [[groups-of-order-pq|위수 pq인 군]]의 (4)에 의해 $K$는 순환군이다.

2. [[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (2)에 의해 $K$의 원소가 $5$개인 부분군은 $Q$ 하나이다. $g \in G$이면 $gQg^{-1}$은 $gKg^{-1} = K$의 원소가 $5$개인 부분군이므로 $gQg^{-1} = Q$이다. 곧 $Q$는 $G$의 정규부분군이다.

   $Q$의 생성원을 $x$, 원소가 $3$개인 $G$의 부분군의 생성원을 $y$라 하자. $yxy^{-1} = x^k$인 정수 $k$가 있다. 이 켤레를 세 번 하면 $x = y^3xy^{-3} = x^{k^3}$이므로 $k^3 \equiv 1 \pmod 5$이다. $k$를 $5$로 나눈 나머지가 $0, 1, 2, 3, 4$일 때 $k^3$의 나머지는 차례로 $0, 1, 3, 2, 4$이므로 $k \equiv 1 \pmod 5$이고 $yxy^{-1} = x$이다. $K$는 아벨군이므로 $x$는 $K$의 모든 원소와도 교환된다. $x$와 교환되는 원소 전체는 $K$와 $y$를 포함하는 $G$의 부분군이고 그 원소의 개수는 $35$와 $3$으로 나누어떨어지므로 $G$이다. 따라서 $Q \subseteq Z(G)$이다.

3. $Q$는 $G$의 실로우 $5$-부분군이고 $Q \subseteq Z(G)$이므로 $N_G(Q) = G$, $Q \subseteq Z(N_G(Q))$이다. 번사이드의 정규 $p$-여부분군 정리의 (3)에 의해 원소가 $21$개인 정규부분군 $M$이 있고, 같은 항목의 (1)에 의해 $Q$는 $M$의 여부분군이다. $Q$도 정규부분군이므로 [[internal-semidirect-product|여부분군과 내부 반직곱]]의 (5)에 의해 $G$는 $M$과 $Q$의 내부 직곱이다. 따라서 $G \cong Q \times M \cong \mathbb{Z}_5 \times M$이다.
:::

:::exercise[S₄에서 정규 p-여부분군 찾기]
$G = S_4$이고 $p$가 $|G| = 24$를 나누는 소수, 곧 $2$나 $3$이라 하자.

1. $G$에 정규 $2$-여부분군도 정규 $3$-여부분군도 없음을 보여라.
2. $P \in \operatorname{Syl}_p(G)$일 때 [[burnside-normal-p-complement-theorem|번사이드의 정규 p-여부분군 정리]]의 가정 $P \subseteq Z(N_G(P))$가 $p = 2$와 $p = 3$에서 각각 왜 깨지는지 설명하라.
3. $P = \langle (1\ 2\ 3) \rangle$일 때 $V_P^G : G \to P$를 구하라. 번사이드의 정리의 (3)의 식 $V_P^G(x) = x^m$은 $x \in P$에서 성립하는가?
:::

:::solution
$S_4$의 원소는 $e$, 호환 $6$개, 길이가 $3$인 순환치환 $8$개, 길이가 $4$인 순환치환 $6$개, 서로소인 두 호환의 곱 $3$개이고, 위수는 차례로 $1$, $2$, $3$, $4$, $2$이다.

1. 번사이드의 정리의 (1)에 의해 정규 $p$-여부분군 $K$가 있으면 $K = \{g : p \nmid \operatorname{ord}(g)\}$이다. $p = 2$이면 위수가 홀수인 원소는 $1 + 8 = 9$개인데 $|K|$는 $3$이어야 한다. $p = 3$이면 위수가 $3$으로 나누어떨어지지 않는 원소는 $1 + 6 + 6 + 3 = 16$개인데 $|K|$는 $8$이어야 한다. 둘 다 모순이다.

2. $P \subseteq Z(N_G(P))$이면 $P$의 원소끼리 교환되므로 $P$는 아벨군이다.

   *$p = 2$.* $|P| = 8$이다. [[second-sylow-theorem|실로우 제2 정리]]의 (1)에 의해 $P$의 켤레 하나가 위수가 $4$인 $c = (1\ 2\ 3\ 4)$를 포함한다. $P$가 아벨군이면 그 켤레도 아벨군이어서 $c$와 교환되는 원소가 $8$개 이상이다. 그런데 $g$가 $c$와 교환되면 $gcg^{-1} = c$이고, $g$는 $g(1)$만으로 정해진다($g(c^i(1)) = c^i(g(1))$). 그런 $g$는 많아야 $4$개이므로 모순이다. 따라서 $P$가 아벨군이 아니어서 가정이 깨진다.

   *$p = 3$.* $P$는 켤레까지 보아 $\langle (1\ 2\ 3) \rangle$이고 순환군이다. $t = (1\ 2)$는 $t(1\ 2\ 3)t^{-1} = (1\ 3\ 2) = (1\ 2\ 3)^{-1}$이므로 $t \in N_G(P)$이지만 $(1\ 2\ 3)$과 교환되지 않는다. 따라서 $P \not\subseteq Z(N_G(P))$이다.

3. $V_P^G$는 준동형이다. $t$가 호환이면 $V_P^G(t)^2 = V_P^G(t^2) = e$이고, $P$의 원소의 위수는 $1$이나 $3$이므로 $V_P^G(t) = e$이다. $(1\ 2\ 3) = (1\ 2)(2\ 3)$, $(1\ 2\ 3\ 4) = (1\ 2)(2\ 3)(3\ 4)$이고, 같은 모양의 치환에도 같은 식을 쓸 수 있으므로 $S_4$의 모든 원소는 호환의 곱이다. 따라서 $V_P^G$는 자명한 준동형이다.

   성립하지 않는다. $m = 8$이고 $x = (1\ 2\ 3)$이면 $x^8 = x^2 \ne e$이지만 $V_P^G(x) = e$이다. (3)의 식에는 $P \subseteq Z(N_G(P))$가 쓰였다.
:::
