---
title: 상이 조밀한 정칙사상의 상
title_en: The Image of a Dominant Map Contains an Open Set
aliases: [상은 열린집합을 품는다, 분모를 허락한 뇌터 정규화, 정칙사상의 상의 모양, image of a dominant regular map, relative Noether normalization, Chevalley's theorem for images]
kind: theorem
field: algebraic-geometry
msc: ["14A10", "13B22"]
level: undergrad
summary: 기약인 아핀 다양체 사이의 상이 조밀한 정칙사상은, 아래쪽을 알맞은 주열린집합으로 줄이면 곱 위로의 유한하고 전사인 사상과 사영의 합성이 된다. 그래서 상은 공집합이 아닌 열린집합을 품는다. 기약이라고 가정하지 않은 정칙사상의 상도 그 폐포의 조밀한 열린집합을 품는다.
requires: [algebraically-closed-field, integral-domain, field-of-fractions, dense-subset, irreducible-topological-space, irreducible-components-of-a-space, coordinate-ring-of-an-algebraic-set, dominant-maps-and-closed-embeddings, product-of-algebraic-sets, finitely-generated-algebra, ring-of-fractions, integral-element-over-a-ring, noether-normalization, dimension-and-algebraic-independence, regular-functions-on-quasi-projective-varieties, regular-map, agreement-of-regular-maps, segre-embedding-and-products, dimension-of-a-variety, dimension-of-products-and-finite-maps]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "절 Noether normalization, Lemma 07NA, algebra.tex:28143–28179; 절 More on images, Lemma 00FH, algebra.tex:5776–5821"
    checked: original
    note: "07NA 는 정역 R 위의 단사인 유한생성 대수 S 가, R 의 0 이 아닌 원소를 하나 가역으로 만들면 다항식환 R[y_1, …, y_d] 의 유한 확대가 된다는 것이다. 증명은 분수체 위에서 뇌터 정규화를 하고 분모를 없앤다. (1)은 이 결과를 다양체의 말로 적은 것이고 같은 방법으로 증명한다. 00FH 는 스펙트럼 사이의 사상에서 구성가능집합의 상이, 상에 속하는 점의 폐포의 조밀한 열린집합을 포함한다는 것이며, 셰발레 정리를 써서 증명한다. (2)와 (3)은 다양체에서 이에 해당하는 말이고 (1)에서 얻는다."
  - ref: alecci-graffeo-stokes-classical-algebraic-geometry
    loc: "1.2절, Example 1.28 (p.10)"
    checked: original
    note: "출처는 한 점의 부풀리기를 좌표조각에서 (U, V) 를 (V, UV) 로 보내는 사상으로 적는다. '평면을 접는 사상에서 b 고르기'의 사상은 여기서 변수의 순서만 바꾼 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]라 하자. 준사영 다양체와 $\mathcal{O}(X)$는 [[regular-functions-on-quasi-projective-varieties|준사영 다양체의 정칙함수]], 정칙사상과 아핀은 [[regular-map|정칙사상]], 주열린집합 $D_Y(b) = \{q \in Y : b(q) \ne 0\}$은 [[agreement-of-regular-maps|조밀한 집합에서 같은 정칙사상과 아핀 열린집합]], 곱은 [[segre-embedding-and-products|세그레 매장과 곱]]의 것이다. $\dim$은 [[dimension-of-a-variety|다양체의 차원]], 유한한 정칙사상은 [[dimension-of-products-and-finite-maps|유한 다항사상과 곱의 차원]]의 것이다. 기약은 [[irreducible-topological-space|기약인 위상공간]]의 것이다.

(1)과 (2)에서 $X$와 $Y$는 기약인 준사영 다양체이고 $\varphi : X \to Y$는 상이 $Y$에서 [[dense-subset|조밀한]] 정칙사상이며 $r = \dim X - \dim Y$이다. 이때 $r \ge 0$이다.

1. (곱 위에 유한하게 놓기) $X$와 $Y$가 아핀이라 하자. $b \in \mathcal{O}(Y)$, $b \ne 0$과 유한하고 전사인 정칙사상
   $$
   \psi : \varphi^{-1}(D_Y(b)) \to D_Y(b) \times k^r
   $$
   이 있어, 모든 $x \in \varphi^{-1}(D_Y(b))$에서 $\psi(x)$의 첫째 성분은 $\varphi(x)$이다. 여기서 $D_Y(b)$와 $\varphi^{-1}(D_Y(b))$는 공집합이 아닌 아핀 다양체이다.
2. (상은 열린집합을 품는다) $U \subseteq \varphi(X)$이고 공집합이 아닌 $Y$의 열린집합 $U$가 있다.
3. (아무 정칙사상) $X$와 $Y$가 기약이라고 가정하지 않은 준사영 다양체이고 $X \ne \emptyset$이며 $\varphi : X \to Y$가 정칙사상이라 하자. $\varphi(X)$의 $Y$에서의 폐포를 $C$라 하면, $G \subseteq \varphi(X)$이고 $C$에서 조밀한 $C$의 열린집합 $G$가 있다. 특히 $\varphi$의 상이 $Y$에서 조밀하면 $\varphi(X)$는 $Y$의 조밀한 열린집합을 품는다.
:::

:::english
Let $k$ be an algebraically closed field. Quasi-projective varieties and $\mathcal{O}(X)$ are those of regular functions on quasi-projective varieties, regular maps and affine varieties those of regular maps, the principal open set $D_Y(b) = \{q \in Y : b(q) \ne 0\}$ that of the entry on regular maps agreeing on a dense subset, and products those of the Segre embedding and products. $\dim$ is that of the dimension of a variety, and finite regular maps are those of dimension under finite maps, images and products. Irreducibility is that of irreducible topological spaces.

In (1) and (2), $X$ and $Y$ are irreducible quasi-projective varieties, $\varphi : X \to Y$ is a regular map whose image is dense in $Y$, and $r = \dim X - \dim Y$. Then $r \ge 0$.

1. (Finite over a product) Let $X$ and $Y$ be affine. There are $b \in \mathcal{O}(Y)$, $b \ne 0$, and a finite surjective regular map
   $$
   \psi : \varphi^{-1}(D_Y(b)) \to D_Y(b) \times k^r
   $$
   such that, for all $x \in \varphi^{-1}(D_Y(b))$, the first component of $\psi(x)$ is $\varphi(x)$. Here $D_Y(b)$ and $\varphi^{-1}(D_Y(b))$ are nonempty affine varieties.
2. (The image contains an open set) There is a nonempty open subset $U$ of $Y$ with $U \subseteq \varphi(X)$.
3. (Arbitrary regular maps) Let $X$ and $Y$ be quasi-projective varieties, not assumed irreducible, with $X \ne \emptyset$, and let $\varphi : X \to Y$ be a regular map. If $C$ is the closure of $\varphi(X)$ in $Y$, then there is an open subset $G$ of $C$ that is dense in $C$ and satisfies $G \subseteq \varphi(X)$. In particular, if the image of $\varphi$ is dense in $Y$, then $\varphi(X)$ contains a dense open subset of $Y$.
:::

## 직관

$(a, b)$를 $(a, ab)$로 보내는 사상을 떠올려 봅시다. 상은 평면에서 $a = 0$인 직선을 빼고 원점만 도로 넣은 이상한 모양이었습니다. 열린집합도 닫힌집합도 아닙니다. 상의 모양은 이렇게 지저분할 수 있지만 한도가 있습니다. 빠지는 점은 모두 어떤 얇은 닫힌집합 안에 있고, 그 바깥에서는 상이 전부를 채웁니다. 상이 조밀하기만 하면 그렇다는 것이 (2)입니다. 조밀하다는 약한 정보에서 "열린집합 하나를 통째로"라는 강한 결론이 나옵니다.

(1)은 그 까닭을 구조로 보여 줍니다. $Y$에서 다항식 하나의 영점을 치우고 나면, $X$는 곱 $D_Y(b) \times k^r$ 위에 유한 겹으로 놓이고 $\varphi$는 곱에서 첫째 성분으로 내려오는 사상일 뿐입니다. 곱에서 내려오는 사상은 물론 전사입니다. 앞의 예라면 $a \ne 0$인 곳에서 $r = 0$이고 겹은 한 겹입니다.

증명은 [[noether-normalization|뇌터 정규화]]를 $Y$의 점마다 하지 않고 한꺼번에 합니다. $Y$ 위의 함수를 모두 상수처럼 여기면, 곧 $Y$의 함수들의 분수를 계수로 허락하면, $X$의 좌표환은 체 위의 유한생성 대수가 되고 정규화할 수 있습니다. 그때 쓴 분수는 유한 개이므로 공통 분모 하나로 모두 적을 수 있습니다. 그 분모가 $b$입니다. 분모가 $0$이 되는 곳에서는 아무 말도 하지 못하고, 실제로 나쁜 일이 일어날 수 있는 곳도 거기입니다.

## 증명

:::idea
$B = \varphi^*(\mathcal{O}(Y)) \subseteq A = \mathcal{O}(X)$로 두고 $B$의 분수체 $K$ 위에서 $A$를 정규화한다. 정규화의 원소와 정수적 관계식의 계수에 나오는 분모를 $B$의 원소 하나로 모으면 $A_b$가 $B_b[z_1, \dots, z_s]$의 유한 확대가 된다. 이것을 사상의 말로 옮긴 것이 (1)이다. (2)는 아핀 열린집합으로 줄여 (1)을 쓰고, (3)은 성분마다 (2)를 쓴다.
:::

:::hint
(1) $K$ 위에서 뇌터 정규화를 하면 정규화의 원소 $z_j$는 분모를 가질 수 있습니다. $B$의 $0$이 아닌 원소를 곱해도 정규화라는 성질은 왜 그대로인가요?
:::

:::hint
(1) $D_Y(b) \times k^s$의 정칙함수는 $D_Y(b)$의 정칙함수를 계수로 하는 $s$변수 다항식입니다. $\psi^*$가 이 함수를 무엇으로 보내는지 적고, 단사인지와 상이 무엇인지 보세요.
:::

:::hint
(3) 폐포 $C$의 성분마다 $X$의 어떤 성분의 상이 조밀하게 들어갑니다. 성분이 겹치는 자리는 피하세요.
:::

:::proof
$r \ge 0$인 것은 [[dimension-of-products-and-finite-maps|유한 다항사상과 곱의 차원]]의 (3)이다.

**1의 증명.** *설정.* $A = \mathcal{O}(X)$와 $\mathcal{O}(Y)$는 유한생성 가환 $k$-[[finitely-generated-algebra|대수]]이면서 [[integral-domain|정역]]이다([[coordinate-ring-of-an-algebraic-set|좌표환]]의 (1), (2)의 (ii)를 동형인 대수적 집합에 쓴다). $\varphi^* : \mathcal{O}(Y) \to A$는 단사이다. $\varphi^*(g) = 0$이면 $g$의 영점 전체는 $\varphi(X)$를 포함하는 닫힌집합이므로 $Y$이고 $g = 0$이기 때문이다. $B = \varphi^*(\mathcal{O}(Y))$라 하고, $A$를 그 [[field-of-fractions|분수체]] $E$의 부분환으로 보자.
$$
K = \{cd^{-1} : c, d \in B,\ d \ne 0\}
$$
은 $E$의 부분체이다. $a_1, \dots, a_n$이 $k$ 위에서 $A$를 생성한다고 하자.

*분모를 허락한 정규화.* $A_K = K[a_1, \dots, a_n] \subseteq E$는 유한생성 가환 $K$-대수이므로 [[noether-normalization|뇌터 정규화]] $z_1, \dots, z_s$($s \ge 0$)가 있다(그 항목의 (1)). 이 정리는 아무 체에서 성립하므로 $K$에 쓸 수 있다. $A_K$의 원소는 $K$의 원소를 계수로 갖는 $a_1, \dots, a_n$의 다항식의 값이므로, 유한 개의 계수의 공통 분모를 곱하면 $A$의 원소가 된다. 그러므로 $B$의 $0$이 아닌 원소 $c$가 있어 $cz_1, \dots, cz_s \in A$이다. $c$는 $K$의 $0$이 아닌 원소이므로 $K[cz_1, \dots, cz_s] = K[z_1, \dots, z_s]$이다. $cz_1, \dots, cz_s$는 $K$ 위에서 [[dimension-and-algebraic-independence|대수적으로 독립]]이다. $f(cz_1, \dots, cz_s) = 0$이면 $f(cZ_1, \dots, cZ_s)$가 영다항식이고, $Z_j$에 $c^{-1}Z_j$를 대입하면 $f = 0$이기 때문이다. 따라서 $z_j$를 $cz_j$로 바꾸어, $z_1, \dots, z_s \in A$라 해도 된다.

*공통 분모.* $1 \le i \le n$이면 $a_i$는 $K[z_1, \dots, z_s]$ 위에서 정수적이므로, $D_i \ge 1$과 $f_{i,0}, \dots, f_{i,D_i-1} \in K[Z_1, \dots, Z_s]$가 있어
$$
a_i^{D_i} + \sum_{e=0}^{D_i-1} f_{i,e}(z_1, \dots, z_s)\, a_i^e = 0
$$
이다. 여기에 나오는 $K$의 원소는 유한 개이므로, $B$의 $0$이 아닌 원소 $b'$이 있어 모든 $f_{i,e}$의 계수를 $b'$을 분모로 하여 $db'^{-1}$($d \in B$) 꼴로 쓸 수 있다. $b' = \varphi^*(b)$인 $b \in \mathcal{O}(Y)$를 잡으면 $b \ne 0$이다.
$$
\begin{aligned}
A' &= \{ab'^{-m} : a \in A,\ m \ge 0\}, \\
B' &= \{db'^{-m} : d \in B,\ m \ge 0\}
\end{aligned}
$$
이라 하자. 둘은 $E$의 부분환이고 $B' \subseteq K$, $B' \subseteq A'$이다. $A$의 원소는 $k$를 계수로 갖는 $a_1, \dots, a_n$의 다항식의 값이고 $b'^{-m} \in B'$이므로 $A' = B'[z_1, \dots, z_s][a_1, \dots, a_n]$이다. $a_i$는 모두 $B'[z_1, \dots, z_s]$ 위에서 정수적이므로 $A'$은 $B'[z_1, \dots, z_s]$의 정수적 확대이다([[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 (3)의 (ii)). $(\ast)$

*사상으로 옮기기.* $Y_b = D_Y(b)$, $X_b = \varphi^{-1}(D_Y(b))$라 하자. $X_b = D_X(b')$이다. $b \ne 0$이고 $b' \ne 0$이므로 둘은 공집합이 아니고, 아핀이다([[regular-map|정칙사상]]의 (5)의 (ii)). $X_b$ 위에서 $ab'^{-m}$을 값이 $a(x)b'(x)^{-m}$인 함수로 읽으면 $A'$은 $\mathcal{O}(X_b)$가 된다. $A_{b'}$에서 $\mathcal{O}(X_b)$로의 동형사상이 있고([[regular-functions-on-quasi-projective-varieties|준사영 다양체의 정칙함수]]의 (5)), $A$가 정역이므로 $a/b'^m$을 $ab'^{-m}$으로 보내는 [[ring-of-fractions|분수환]] $A_{b'} \to A'$도 동형사상이기 때문이다. 마찬가지로 $\mathcal{O}(Y_b)$의 원소는 모두 $gb^{-m}$($g \in \mathcal{O}(Y)$, $m \ge 0$) 꼴이고, $\varphi$를 $X_b$에서 $Y_b$로의 사상으로 본 것의 당김은 이것을 $\varphi^*(g)b'^{-m}$으로 보낸다. 그러므로 이 당김은 $\mathcal{O}(Y_b)$에서 $B'$으로의 전단사이다. $(\ast\ast)$
$$
\begin{aligned}
&\psi : X_b \to Y_b \times k^s, \\
&\psi(x) = (\varphi(x), z_1(x), \dots, z_s(x))
\end{aligned}
$$
라 하자. $\psi$는 정칙사상이다([[segre-embedding-and-products|세그레 매장과 곱]]의 (3)의 (i), 정칙사상의 (2)). $Y_b \times k^s$는 공집합이 아닌 아핀 다양체이다(세그레 매장과 곱의 (4)).

*유한하고 상이 조밀하다.* $k^s$의 좌표함수를 $t_1, \dots, t_s$라 하자. $\mathcal{O}(Y_b \times k^s)$의 원소는 $g_1, \dots, g_l \in \mathcal{O}(Y_b)$와 $h_1, \dots, h_l \in k[k^s]$로 만든 $\sum_i g_ih_i$이고($Y_b$를 동형인 대수적 집합으로 옮겨 [[product-of-algebraic-sets|대수적 집합의 곱]]의 (2)를 쓴다), $h_i$를 단항식의 합으로 풀면 유한 개의 지수 $\alpha$에 대한 $\sum_\alpha g_\alpha t^\alpha$($g_\alpha \in \mathcal{O}(Y_b)$)로 적힌다. $\psi^*$는 이것을 $\sum_\alpha \varphi^*(g_\alpha) z^\alpha$로 보낸다. 따라서 $(\ast\ast)$에 의해 $\psi^*$의 상은 $B'[z_1, \dots, z_s]$이고, $(\ast)$에 의해 $\psi$는 유한하다. $\sum_\alpha \varphi^*(g_\alpha)z^\alpha = 0$이면, 계수가 $K$의 원소이고 $z_1, \dots, z_s$가 $K$ 위에서 대수적으로 독립이므로 모든 $\varphi^*(g_\alpha) = 0$이고, $(\ast\ast)$에 의해 모든 $g_\alpha = 0$이다. 곧 $\psi^*$는 단사이다. 두 아핀 다양체를 동형인 대수적 집합으로 옮기면 $\psi$의 상은 조밀하다([[dominant-maps-and-closed-embeddings|상이 조밀한 다항사상과 닫힌 매장]]의 (2)). 유한하고 상이 조밀하므로 $\psi$는 전사이다(유한 다항사상과 곱의 차원의 (1)의 (ii)).

*$s = r$이다.* 유한 다항사상과 곱의 차원의 (1)의 (iii), (4)와 [[dimension-of-a-variety|다양체의 차원]]의 (1), (2)에 의해
$$
\begin{aligned}
\dim X &= \dim X_b \\
&= \dim (Y_b \times k^s) \\
&= \dim Y_b + s \\
&= \dim Y + s
\end{aligned}
$$
이다.

**2의 증명.** $V$가 $Y$의 공집합이 아닌 아핀 열린집합이라 하자([[agreement-of-regular-maps|조밀한 집합에서 같은 정칙사상과 아핀 열린집합]]의 (2)의 (i)). $\varphi(X)$가 조밀하므로 $\varphi^{-1}(V)$는 $X$의 공집합이 아닌 열린집합이고, 여기에 포함되는 $X$의 공집합이 아닌 아핀 열린집합 $X'$이 있다. $X'$과 $V$는 기약이고 $X'$은 $X$에서 조밀하므로([[irreducible-topological-space|기약인 위상공간]]의 (4)) $\varphi(X')$은 $\varphi(X)$에서, 따라서 $Y$에서 조밀하고 $V$에서도 조밀하다. $\varphi$를 $X'$에서 $V$로의 사상으로 본 것에 (1)을 써서 $b \in \mathcal{O}(V)$와 $\psi$를 얻는다. $q \in D_V(b)$이면 $\psi$가 전사이므로 $\psi(x) = (q, 0)$인 $x \in X'$이 있고 $\varphi(x) = q$이다. 그러므로 $U = D_V(b)$는 $\varphi(X)$에 포함되고, 공집합이 아니며 $V$에서, 따라서 $Y$에서 열려 있다.

**3의 증명.** $X_1, \dots, X_l$이 $X$의 [[irreducible-components-of-a-space|기약 성분]]이고 $C_i$가 $\varphi(X_i)$의 $Y$에서의 폐포라 하자. $C_i$는 기약인 닫힌집합이고(기약인 위상공간의 (5), (3)) $C = C_1 \cup \cdots \cup C_l$이다. $C_1, \dots, C_l$ 가운데 다른 것에 포함되면서 같지 않은 것을 버리고 같은 것은 하나로 세어 남는 서로 다른 집합을 $D_1, \dots, D_t$라 하자. 그 합집합은 $C$이고 어느 것도 다른 것에 포함되지 않으므로, 이것들은 $C$의 기약 성분 전체이다([[irreducible-components-of-a-space|위상공간의 기약 성분]]의 (3)).

$1 \le j \le t$라 하고 $C_i = D_j$인 $i$를 하나 잡자. $\varphi$를 $X_i$에서 $D_j$로의 사상으로 보면 상이 조밀하므로, (2)에 의해 $V_j \subseteq \varphi(X_i)$이고 공집합이 아닌 $D_j$의 열린집합 $V_j$가 있다. $D_j$에 들고 다른 성분에 들지 않는 점 전체 $D_j^{\circ}$는 $C$의 공집합이 아닌 열린집합이다(위상공간의 기약 성분의 (4)). $G_j = V_j \cap D_j^{\circ}$은 $D_j^{\circ}$에서 열려 있으므로 $C$에서 열려 있고, $D_j$가 기약이므로 공집합이 아니다(기약인 위상공간의 (1)). $G = G_1 \cup \cdots \cup G_t$는 $\varphi(X)$에 포함되는 $C$의 열린집합이고 $C$의 모든 성분과 만나므로 $C$에서 조밀하다(위상공간의 기약 성분의 (5)).
:::

## 예시와 반례

:::example[평면을 접는 사상에서 b 고르기]
$\varphi : k^2 \to k^2$이 $(x, y)$를 $(x, xy)$로 보낸다고 합시다. $\mathcal{O}(k^2) = k[X, Y]$이고 $B = k[X, XY]$입니다. $K = k(X, Y)$이므로 $s = 0$이고, $Y$는 $K$의 원소로서 모닉 방정식 $T - \frac{XY}{X} = 0$을 만족합니다. 분모는 $X$이므로 아래 평면의 첫째 좌표함수를 $b$로 삼으면 됩니다. $\psi$는 $x \ne 0$인 점 전체에서 첫째 좌표가 $0$이 아닌 점 전체로 가는 동형사상입니다.
:::

:::example[원의 다발]
$\varphi : k^2 \to k^1$이 $(x, y)$를 $x^2 + y^2$으로 보낸다고 합시다. $r = 1$입니다. $u = x^2 + y^2$이면 $y$는 $T^2 + (x^2 - u) = 0$의 근이므로 $z_1 = x$, $b = 1$로 충분하고 $\psi(x, y) = (x^2 + y^2, x)$는 $k^2$에서 $k^1 \times k^1$로의 유한하고 전사인 사상입니다. 상은 $k^1$ 전체입니다.
:::

:::counterexample[상이 조밀하지 않은 사상]
$t$를 $(t, 0)$으로 보내는 $k^1 \to k^2$의 상은 직선이고, $k^2$의 공집합이 아닌 열린집합을 품지 않습니다. 직선은 $k^2$에서 조밀하지 않으므로 (2)를 쓸 수 없습니다. (3)은 이때에도 성립합니다. 상의 폐포는 직선 자신이고 상은 그 전체입니다.
:::

:::counterexample[실수에서 제곱하는 사상]
$\mathbb{R}$에서 $t$를 $t^2$으로 보내는 함수의 상은 $0$ 이상인 실수 전체입니다. 무한집합이므로 자리스키 위상에서 조밀하지만, 공집합이 아닌 자리스키 열린집합은 유한 개의 점을 뺀 집합이므로 상에 포함되지 않습니다. $k$가 대수적으로 닫혀 있다는 조건을 뺄 수 없습니다.
:::

## 확인 질문

:::check[(1)에서 b = 1 로 잡을 수 있으면 φ 는 전사인가?]
그렇습니다. $D_Y(1) = Y$이므로 $\psi : X \to Y \times k^r$이 전사이고, $q \in Y$이면 $\psi(x) = (q, 0)$인 $x$가 있어 $\varphi(x) = q$입니다. 거꾸로 $\varphi$가 전사가 아니면 어떤 $b$를 골라도 상에 들지 않는 점에서는 $b$가 $0$입니다.
:::

:::check[k¹ 로 가는 정칙사상 X → k¹ 의 상은 어떤 집합인가? 여기서 X 는 기약이다]
한 점이거나, $k^1$에서 유한 개의 점을 뺀 집합입니다(하나도 빼지 않을 수도 있습니다). 상의 폐포는 $k^1$의 기약인 닫힌집합이므로 한 점이거나 $k^1$입니다. 뒤의 경우 (2)에 의해 상은 $k^1$의 공집합이 아닌 열린집합을 품고, 그 여집합은 유한집합입니다.
:::
