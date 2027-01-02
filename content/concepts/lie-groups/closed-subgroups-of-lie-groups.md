---
title: 리 군의 닫힌 부분군과 몫
title_en: "Closed Subgroups and Quotients of Lie Groups"
aliases: ["카르탕의 닫힌 부분군 정리", "리 군의 닫힌 부분군 정리", "동차공간", "리 군의 연속 준동형은 매끄럽다", "Cartan's closed subgroup theorem", "homogeneous space", "quotient of a Lie group"]
kind: theorem
field: lie-groups
msc: ["22E15", "22F30", "57S20"]
level: grad
summary: "리 군의 닫힌 부분군이 부분다양체이고 리 군임을 증명한다. 여기서 연속 준동형이 매끄럽다는 것, 닫힌 행렬군이 앞 강의의 리 대수를 접공간으로 갖는 리 군이라는 것을 얻고, 닫힌 부분군으로 나눈 몫에 다양체의 구조를 준다."
requires: [exponential-map-of-a-lie-group, lie-group, manifold-from-charts, submanifold-of-an-abstract-manifold, constant-rank-theorem, differential-and-curves, smooth-map-between-abstract-manifolds, abstract-smooth-manifold, sequence-in-a-space, compact-space, heine-borel-in-rn, floor-function, operations-on-countable-sets, rationals-are-countable, quotient-topology, left-coset, quotient-group, normal-subgroup, subgroup-examples, group-action, orbit-of-an-action, stabilizer-and-fixed-points, homomorphism-kernel-and-image, lie-algebra, ideals-and-centralizers-in-a-lie-algebra, closed-matrix-group, lie-algebra-of-a-matrix-group, continuous-homomorphism-of-matrix-groups, derivative-of-a-continuous-homomorphism, adjoint-representation, extension-to-a-basis, quotient-by-a-free-action, rational-and-irrational-numbers]
proof: full
sources:
  - ref: alexandrino-bettiol-lie-groups
    loc: "Theorem 1.45–Corollary 1.55, p. 20–23; Proposition 3.10, p. 47; Corollary 3.25, Proposition 3.28, Exercise 3.30, p. 51–52"
    checked: original
    note: "닫힌 부분군 정리는 Theorem 1.45, 연속 준동형이 매끄럽다는 것은 Corollary 1.52 (p. 22), 중심은 Corollary 1.55 (p. 23), 몫은 Corollary 3.25 이다. 리 대수의 후보를 exp(tv)로 정하고 여공간의 지수를 곱한 사상을 쓰는 것은 출처의 증명을 따른다. 그것이 부분공간이라는 것을 출처는 캠벨 공식에서, 이 항목은 합의 지수에서 얻는다. 출처가 수열을 골라 얻는 단계(Claim 1.49)는 단위구면의 열린 덮개로 바꾸었다. 출처는 몫을 고유하고 자유로운 작용의 정리에서 얻고, 이 항목은 차트를 직접 만든다. 안정자의 접공간은 Proposition 3.10 (p. 47)에 증명 없이 있고, 몫에서 궤도로 가는 사상은 Proposition 3.28 (p. 51–52)에서 단사 잠김으로 다룬다. 예시 '구면'은 Exercise 3.30 의 (i) (p. 52)에서 SO(n + 1)과 SO(n)으로 적은 것과 같은 대상이다."
  - ref: seri-analysis-on-manifolds
    loc: "Lie groups · The exponential map, 3b-liegroups.tex:121–135, 667–686"
    checked: original
    note: "닫힌 부분군 정리는 121–132행에 진술이 있고 증명은 생략한다. 추이적 작용과 몫의 대응은 684–686행의 설명에 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
리 군, $\mathfrak{g}$, 리 군 준동형은 [[lie-group|리 군과 그 리 대수]]의 것이고, $\exp$와 $\operatorname{Ad}$는 [[exponential-map-of-a-lie-group|리 군의 지수사상]]의 것이다. $G$는 $n$차원 리 군이고 $H$는 $G$의 부분군이며
$$
\begin{aligned}
\mathfrak{h} = \{&v \in \mathfrak{g} : \\
&\text{모든 실수 } t \text{에서} \\
&\exp(tv) \in H\}
\end{aligned}
$$
로 둔다. $H$가 연결일 것은 가정하지 않는다.

**매끄러운 작용.** $G$가 다양체 $M$에 [[group-action|작용]]하고 $(g, p)$를 $g \cdot p$로 보내는 $G \times M \to M$이 매끄러울 때 이 작용이 **매끄럽다**고 한다.

다음이 성립한다.

1. (**닫힌 부분군 정리**) $H$가 $G$의 닫힌집합인 것은 정확히 $H$가 $G$의 부분다양체일 때이다. 이때 $\mathfrak{h}$는 $\mathfrak{g}$의 부분 리 대수이고, $H$는 부분다양체의 구조로 리 군이며 $T_eH = \mathfrak{h}$이다.
2. (연속 준동형) $K$가 리 군이고 $\varphi : G \to K$가 연속인 군 준동형이면 $\varphi$는 매끄럽다. 따라서 군이면서 위상공간인 것 하나를 리 군으로 만드는 매끄러운 구조는 많아야 하나이다.
3. (안정자와 중심)
   - (i) $G$가 다양체 $M$에 매끄럽게 작용하고 $p \in M$이며 $\sigma_p(g) = g \cdot p$라 하자. [[stabilizer-and-fixed-points|안정자]] $G_p$는 닫힌 부분군이고 그 리 대수는 $\ker d_e\sigma_p$이다.
   - (ii) $G$의 [[subgroup-examples|중심]] $Z(G)$는 닫힌 부분군이다. $G$가 연결이면 $Z(G)$는 $\operatorname{Ad}(g)$가 항등사상인 $g$ 전체이고, 그 리 대수는 $\mathfrak{g}$의 [[ideals-and-centralizers-in-a-lie-algebra|중심]] $Z(\mathfrak{g})$이다.
4. (닫힌 행렬군) $F$와 $F'$이 저마다 $\mathbb{R}$이거나 $\mathbb{C}$이고 $S$가 $F$ 위의 $N \times N$ [[closed-matrix-group|닫힌 행렬군]]이면, $S$는 $GL_N(F)$의 부분다양체인 리 군이고 그 리 대수는 [[lie-algebra-of-a-matrix-group|행렬군의 리 대수]] $\operatorname{Lie}(S)$이며 $\operatorname{Ad}(A)X = AXA^{-1}$이다. $S'$이 $F'$ 위의 닫힌 행렬군이고 $\varphi : S \to S'$이 [[continuous-homomorphism-of-matrix-groups|연속 준동형]]이면 $\varphi$는 매끄럽고 $d_{I}\varphi$는 [[derivative-of-a-continuous-homomorphism|연속 준동형이 주는 리 대수 준동형]] $\operatorname{Lie}(\varphi)$이다.
5. (몫) $H$가 닫혀 있고 $k$차원이라 하자. $G/H$는 왼쪽 [[left-coset|잉여류]] 전체의 집합이고 $q(g) = gH$이다.
   - (i) $q : G \to G/H$가 잠수인 다양체의 구조가 $G/H$에 꼭 하나 있다. 그 차원은 $n - k$이고 위상은 [[quotient-topology|몫위상]]이며, $(g, aH)$를 $gaH$로 보내는 $G$의 작용은 매끄럽다.
   - (ii) $H$가 정규부분군이면 [[quotient-group|몫군]] $G/H$는 리 군이고 $q$는 리 군 준동형이며, $d_eq$는 $\mathfrak{g}$에서 $G/H$의 리 대수로 가는 전사인 리 대수 준동형이고 그 핵은 $\mathfrak{h}$이다.
   - (iii) $G$가 다양체 $M$에 매끄럽게 작용하고 $M$이 [[orbit-of-an-action|궤도]] 하나이며 $p \in M$이면, $gG_p$를 $g \cdot p$로 보내는 $G/G_p \to M$은 미분동형이다.
:::

:::english
Let $G$ be a Lie group, $H$ a subgroup (not assumed connected), and $\mathfrak{h} = \{v \in \mathfrak{g} : \exp(tv) \in H \text{ for all } t\}$.

1. (**Closed subgroup theorem**) $H$ is closed in $G$ exactly when it is a submanifold of $G$. It is then a Lie group with $T_eH = \mathfrak{h}$.
2. (Continuous homomorphisms) A continuous homomorphism between Lie groups is smooth. Hence a topological group carries at most one Lie group structure.
3. (Stabilizers and centres) Stabilizers of smooth actions are closed, with Lie algebra $\ker d_e\sigma_p$, where $\sigma_p(g) = g \cdot p$. The centre is closed; if $G$ is connected it is the kernel of $\operatorname{Ad}$ and its Lie algebra is the centre of $\mathfrak{g}$.
4. (Closed matrix groups) A closed matrix group $S$ is a Lie group whose Lie algebra is $\operatorname{Lie}(S)$, and a continuous homomorphism $\varphi$ of such groups is smooth with derivative $\operatorname{Lie}(\varphi)$.
5. (Quotients) If $H$ is closed of dimension $k$, then $G/H$ has exactly one smooth structure for which $q : G \to G/H$ is a submersion; its dimension is $n - k$, its topology is the quotient topology, and $G$ acts smoothly. If $H$ is normal, $G/H$ is a Lie group and $d_eq$ is surjective with kernel $\mathfrak{h}$. If $G$ acts smoothly on $M$ with a single orbit, then $G/G_p \to M$ is a diffeomorphism.
:::

## 직관

닫힌집합이라는 것은 위상의 조건일 뿐인데 부분군이라는 조건과 합치면 매끄러움이 나옵니다. 부분군은 한 원소를 가지면 그 거듭제곱을 모두 갖습니다. $H$가 항등원 가까이에 점을 잔뜩 갖는데 그 점들이 어떤 방향 $u$로 몰려 있으면, 아주 작은 걸음을 거듭해 $\exp(tu)$에 얼마든지 가까이 갈 수 있고, 닫혀 있으므로 $\exp(tu)$ 자체가 $H$에 듭니다. 그래서 $\mathfrak{h}$에 없는 방향으로는 $H$의 점이 항등원 가까이에 없고, 항등원 둘레에서 $H$는 $\exp(\mathfrak{h})$의 조각과 같습니다.

몫 $G/H$는 $H$를 점 하나로 줄인 공간입니다. $H$에 가로지르는 방향의 작은 조각 $\exp(Y)$가 이웃한 잉여류를 꼭 한 번씩 만나므로 $Y$가 몫의 좌표가 됩니다. 리 군이 매끄럽게 작용하고 궤도가 하나인 다양체는 모두 이런 몫입니다.

## 증명

:::idea
$\mathfrak{g} = \mathfrak{k} \oplus \mathfrak{h}$로 나누고 $\exp(Y)\exp(X)$를 좌표로 쓴다. $\mathfrak{k}$의 단위벡터 $u$에서 $\exp(ru) \in H$이면 $r$이 너무 작을 수 없다는 것을 단위구면의 콤팩트성으로 보인다.
:::

:::hint
$u \in \mathfrak{k}$가 $0$이 아니면 $\exp(tu) \notin H$인 $t > 0$이 있다. $r$이 작으면 $r$의 배수 가운데 $t$에 가까운 것이 있다. $\exp(ru) \in H$라면 무엇이 잘못되는가?
:::

:::hint
(2): $\varphi$의 그래프는 $G \times K$의 닫힌 부분군이다.
:::

:::proof
**(1).** $H$가 부분다양체이면 리 군과 그 리 대수의 (7)에 의해 닫혀 있다. 거꾸로 $H$가 닫혀 있다고 하자.

*부분공간.* $v \in \mathfrak{h}$이고 $c$가 실수이면 $cv \in \mathfrak{h}$이다. $v, w \in \mathfrak{h}$이면 리 군의 지수사상의 (6)에 의해 $\exp(t(v + w))$는 $H$의 원소 $(\exp(\frac{t}{j}v)\exp(\frac{t}{j}w))^j$의 극한이고 $H$는 닫혀 있으므로 $v + w \in \mathfrak{h}$이다.

*가로지르는 방향.* $\mathfrak{h}$의 기저를 $\mathfrak{g}$의 [[extension-to-a-basis|기저로 늘려]] $\mathfrak{g} = \mathfrak{k} \oplus \mathfrak{h}$인 부분공간 $\mathfrak{k}$를 잡고, 그 기저의 좌표로 $\mathfrak{k}$와 $\mathfrak{h}$에 유클리드 노름을 준다. 다음을 보인다.

(★) $\delta > 0$이 있어, $u \in \mathfrak{k}$, $\lVert u \rVert = 1$, $0 < r < \delta$이면 $\exp(ru) \notin H$이다.

$\mathfrak{k} = \{0\}$이면 따질 것이 없다. $u \in \mathfrak{k}$가 단위벡터이면 $u \notin \mathfrak{h}$이므로 $\exp(tu) \notin H$인 $t$가 있고, $H$는 역원에 닫혀 있으므로 $t > 0$으로 잡을 수 있다. $H$의 여집합은 열려 있고 $(s, u')$을 $\exp(su')$으로 보내는 것은 연속이므로, $\eta > 0$과 단위구면에서 $u$의 열린 근방 $A$가 있어 $|s - t| < \eta$이고 $u' \in A$이면 $\exp(su') \notin H$이다. $0 < r < \eta$라 하고 $s = \lfloor t/r \rfloor r$로 두면 $0 \le t - s < r < \eta$이므로
$$
\exp(ru')^{\lfloor t/r \rfloor} = \exp(su') \notin H
$$
이고, 따라서 $\exp(ru') \notin H$이다. 그래서 어떤 $\delta > 0$에 대하여 "$u' \in A$이고 $0 < r < \delta$이면 $\exp(ru') \notin H$"인 열린집합 $A$들이 단위구면을 덮는다. 단위구면은 콤팩트하므로([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]) 유한 개의 $A$로 덮이고([[compact-space|열린 덮개와 콤팩트 공간]]), 그 $\delta$들의 최솟값이 (★)의 $\delta$이다.

*조각.* $\psi : \mathfrak{k} \times \mathfrak{h} \to G$, $\psi(Y, X) = \exp(Y)\exp(X)$의 $(0, 0)$에서의 미분은 $(Y, X)$를 $Y + X$로 보내는 동형사상이다. 역함수 정리에 의해 $0$을 중심으로 하는 열린 공 $B_{\mathfrak{k}} \subseteq \mathfrak{k}$, $B_{\mathfrak{h}} \subseteq \mathfrak{h}$가 있어 $\psi$는 $B_{\mathfrak{k}} \times B_{\mathfrak{h}}$에서 $e$의 열린 근방 $V$ 위로 가는 미분동형이다. $B_{\mathfrak{k}}$의 반지름을 (★)의 $\delta$ 이하로 잡는다. $\psi(Y, X) \in H$이면 $\exp(X) \in H$이므로 $\exp(Y) \in H$이고, (★)에 의해 $Y = 0$이다. 따라서
$$
H \cap V = \psi(\{0\} \times B_{\mathfrak{h}}) = \exp(B_{\mathfrak{h}})
$$
이고 $H \cap V$는 $G$의 $\dim \mathfrak{h}$차원 부분다양체이다. 리 군과 그 리 대수의 (7)에 의해 $H$는 부분다양체이고 리 군이며 $T_eH$는 부분 리 대수이다. $\psi$의 미분에서 $T_eH = \mathfrak{h}$이다.

**(2).** $\Gamma = \{(g, \varphi(g)) : g \in G\}$는 $G \times K$의 부분군이다. $K$가 하우스도르프이고 $\varphi$가 연속이므로 $\Gamma$는 닫혀 있고, (1)에 의해 리 군이다. 첫째 성분으로 가는 $\pi_1 : \Gamma \to G$는 전단사인 리 군 준동형이므로 리 군과 그 리 대수의 (4)의 (i)에 의해 동형사상이다. $\varphi$는 $\pi_1^{-1}$과 둘째 성분의 합성이므로 매끄럽다. 둘째 문장은 항등사상에 이것을 두 방향으로 쓴 것이다.

**(3).** (i) $g \cdot p = p$인 $g$ 전체는 $\sigma_p^{-1}(\{p\})$이므로 닫혀 있다. $\sigma_p(gh) = g \cdot \sigma_p(h)$를 $h = e$에서 미분하면 $\sigma_p$의 계수가 모든 점에서 같음을 알 수 있고, [[submanifold-of-an-abstract-manifold|부분다양체와 잠긴 부분다양체]]의 (4)에 의해 $T_eG_p = \ker d_e\sigma_p$이다.

(ii) $Z(G)$는 $h \in G$마다 정한 닫힌집합 $\{g : gh = hg\}$의 교집합이다. $G$가 연결이라 하자. $\operatorname{Ad}(g) = d_ec_g$가 항등사상인 것은 리 군의 지수사상의 (3)의 (ii)에 의해 $c_g$가 항등사상인 것, 곧 $g \in Z(G)$인 것과 같다. 그래서 (1)에 의해 $v$가 $Z(G)$의 리 대수에 드는 것은 모든 $t$에서 $\operatorname{Ad}(\exp(tv))$가 항등사상인 것이다. 이때 $t = 0$에서 미분하면 $\operatorname{ad}(v) = 0$이고, 거꾸로 $\operatorname{ad}(v) = 0$이면 $\operatorname{Ad}(\exp(tv))$는 $\operatorname{ad}(tv) = 0$의 지수이므로 항등사상이다.

**(4).** $S$는 $GL_N(F)$의 닫힌 부분군이고 $GL_N(F)$의 지수사상은 행렬 지수이므로, (1)의 $\mathfrak{h}$는 $\operatorname{Lie}(S)$의 정의이다. $C$를 $ACA^{-1}$로 보내는 것은 선형사상의 제한이므로 $\operatorname{Ad}(A)X = AXA^{-1}$이고, 이것은 행렬군의 [[adjoint-representation|딸림 표현]]과 같다. $\varphi$는 (2)에 의해 매끄럽고, $X \in \operatorname{Lie}(S)$이면 $\varphi(\exp(X)) = \exp(d_I\varphi(X))$이므로 연속 준동형이 주는 리 대수 준동형의 (4)에 의해 $d_I\varphi = \operatorname{Lie}(\varphi)$이다.

**(5).** (i) *가로지르는 조각.* (1)의 증명의 $\mathfrak{k}$, $\psi$, $B_{\mathfrak{k}}$, $B_{\mathfrak{h}}$, $V$를 쓰고 $\beta : \mathfrak{k} \times H \to G$를 $\beta(Y, h) = \exp(Y)h$로 둔다. $\beta$의 $(0, e)$에서의 미분은 $(Y, X)$를 $Y + X$로 보내는 동형사상이다. 그래서 $0$을 중심으로 하는 열린 공 $U \subseteq B_{\mathfrak{k}}$가 있어 $Y \in U$이면 $d_{(Y,e)}\beta$는 동형사상이고, $\beta(Y, h'h) = R_h(\beta(Y, h'))$이므로 모든 $h \in H$에서 $d_{(Y,h)}\beta$도 동형사상이다. $U$를 더 줄여 $Y, Y' \in U$이면 $\exp(-Y')\exp(Y) \in V$가 되게 한다. $\beta(Y, h) = \beta(Y', h')$이면 $\exp(-Y')\exp(Y) = h'h^{-1} \in H \cap V$이므로 이것은 $\exp(X)$, $X \in B_{\mathfrak{h}}$이고, $\psi(Y, 0) = \psi(Y', X)$에서 $Y = Y'$이다. 따라서 $h = h'$이다. 곧 $\beta$는 $U \times H$에서 $G$의 열린집합 $W = \exp(U)H$ 위로 가는 미분동형이다.

*차트.* $g \in G$마다 $U_g = q(gW) = \{g\exp(Y)H : Y \in U\}$로 두고, $x_g(g\exp(Y)H) = Y$로 $x_g : U_g \to \mathfrak{k}$를 정한다. 방금 본 단사성에 의해 잘 정해지고 단사이며 상은 $U$이다. $\mathfrak{k}$를 $\mathbb{R}^{n-k}$와 같은 것으로 보고 [[manifold-from-charts|차트로 다양체 만들기]]의 세 조건을 확인한다.

- (나) $W = WH$이므로 $q^{-1}(U_{g'}) = g'W$이고, $x_g(U_g \cap U_{g'}) = \{Y \in U : g\exp(Y) \in g'W\}$는 열린집합이다.
- (다) 그런 $Y$에서 $x_{g'}(x_g^{-1}(Y))$는 $\beta^{-1}(g'^{-1}g\exp(Y))$의 첫 성분이므로 $Y$의 매끄러운 함수이다.
- (가) $G$의 가산 아틀라스의 차트에서 좌표가 모두 유리수인 점 전체의 집합을 $C$라 하자. $C$는 가산이고, 공집합이 아닌 모든 열린집합과 만난다. $s \in G$이면 $sW^{-1} = \{sw^{-1} : w \in W\}$는 공집합이 아닌 열린집합이므로 $c = sw^{-1} \in C$인 $w \in W$가 있고 $s = cw \in cW$이다. 그래서 $c \in C$인 $U_c$들이 $G/H$를 덮는다.

*하우스도르프.* $gW$의 점 $g\beta(Y, h)$에서 $x_g \circ q$의 값은 $Y$이므로, $q$는 (1)의 위상에 대하여 연속인 열린 사상이다. $aH \ne bH$이면 $a^{-1}b \notin H$이고 $H$는 닫혀 있으므로, $a$, $b$의 열린 근방 $O$, $O'$이 있어 $g \in O$, $g' \in O'$이면 $g^{-1}g' \notin H$이다. 그러면 $q(O)$와 $q(O')$은 서로소인 열린집합이다. 따라서 $G/H$는 다양체이다. 같은 좌표에서 $q$는 $(Y, h)$를 $Y$로 보내므로 잠수이다. $q$는 연속인 열린 전사이므로 위상은 몫위상이다.

*유일성과 작용.* $q$가 잠수인 두 구조 사이의 항등사상은 [[constant-rank-theorem|계수 정리]]의 (4)의 (iii)에 의해 두 방향으로 매끄럽다. $G \times G \to G \times G/H$, $(g, a) \to (g, aH)$는 전사인 잠수이고 $(g, a)$를 $gaH$로 보내는 것은 매끄러우므로, 같은 정리에 의해 작용은 매끄럽다.

(ii) $q \times q : G \times G \to G/H \times G/H$와 $q$가 전사인 잠수이고 $q(ab)$, $q(a^{-1})$은 매끄러우므로 몫군의 곱과 역원은 매끄럽다. $q$는 잠수인 리 군 준동형이고 핵이 $H$이므로 리 군과 그 리 대수의 (4)에 의해 $d_eq$는 전사인 리 대수 준동형이고 $\ker d_eq = T_eH = \mathfrak{h}$이다.

(iii) 이 사상을 $\Theta$라 하자. $g \cdot p = g' \cdot p$인 것은 $g^{-1}g' \in G_p$인 것과 같으므로 $\Theta$는 잘 정해진 전단사이고, $\Theta \circ q = \sigma_p$이므로 매끄럽다. $\Theta(g \cdot x) = g \cdot \Theta(x)$이고 $G$는 $G/G_p$에 미분동형으로 작용하고 그 궤도도 하나이므로 $\Theta$의 계수는 모든 점에서 같다. 리 군과 그 리 대수의 (3)에 의해 $\Theta$는 미분동형이다.
:::

## 예시와 반례

:::example[구면]
$n \ge 2$일 때 직교군 $O(n)$은 단위구면 $\mathbb{S}^{n-1}$에 매끄럽게 작용하고, 단위벡터는 정규직교기저로 늘릴 수 있으므로 궤도는 하나입니다. $e_n$의 안정자는 마지막 좌표를 그대로 두는 직교행렬 전체이고 $O(n-1)$과 같은 것으로 볼 수 있습니다. (5)의 (iii)에 의해 $O(n)/O(n-1)$은 $\mathbb{S}^{n-1}$과 미분동형입니다. 차원은 $\frac{n(n-1)}{2} - \frac{(n-1)(n-2)}{2} = n - 1$로 맞습니다.
:::

:::example[이산 부분군과 열린 부분군]
$H$가 닫힌 이산 부분군이면 $k = 0$이고 $G/H$의 차원은 $G$와 같습니다. $\mathbb{R}^m/\mathbb{Z}^m$은 [[quotient-by-a-free-action|원환면]]입니다. $H$가 열린 부분군이면 $k = n$이고 $G/H$는 $0$차원 다양체, 곧 가산인 이산공간입니다. $O(n)/SO(n)$은 두 점입니다.
:::

:::counterexample[조밀한 직선]
원환면 $\mathbb{R}^2/\mathbb{Z}^2$에서 기울기가 [[rational-and-irrational-numbers|무리수]]인 직선의 상 $H$는 부분군이지만 닫혀 있지 않습니다. $\mathfrak{h}$는 $1$차원이지만 $H$는 부분다양체가 아닙니다. 몫위상을 준 $G/H$에서는 공집합이 아닌 열린집합이 전체뿐이므로 $G/H$는 다양체가 될 수 없습니다.
:::

:::counterexample[유리수의 부분군]
$\mathbb{R}$의 부분군 $\mathbb{Q}$에서는 $\mathfrak{h} = \{0\}$입니다. (★)은 성립하지 않습니다. $0$ 가까이에 유리수가 얼마든지 있기 때문입니다. 증명에서 $H$가 닫혀 있다는 것은 $\exp(tu)$의 둘레 전체가 $H$를 벗어난다는 데에 쓰였습니다.
:::

## 확인 질문

:::check[$G$의 부분군 $H$가 닫혀 있고 $\mathfrak{h} = \{0\}$이면 $H$는 어떤 부분군인가?]
$0$차원 부분다양체이므로 이산 부분군입니다. 유한군일 필요는 없습니다. $\mathbb{R}$의 $\mathbb{Z}$가 그렇습니다.
:::

:::check[(2)의 둘째 문장은 한 군에 리 군의 구조가 많아야 하나라는 말인가?]
아닙니다. 위상을 먼저 정했을 때의 말입니다. 위상이 다른 두 리 군의 구조에서는 항등사상이 연속이 아니므로 (2)를 쓸 수 없습니다.
:::
