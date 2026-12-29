---
title: 정다면체의 대칭과 콕세터 군
title_en: Symmetries of Regular Polyhedra as Coxeter Groups
aliases: [정다면체의 콕세터 군, H3와 정이십면체, 정이십면체의 반사군, 정다면체의 거울, Coxeter groups of regular polyhedra, icosahedral reflection group, full symmetry groups of regular polyhedra]
kind: theorem
field: group-theory
msc: ["20F55", "51M20", "52B15"]
level: undergrad
summary: "정다면체의 대칭변환군은 중심을 원점으로 옮기면 유한 반사군이다. 콕세터 그래프는 꼭짓점 셋이 한 줄로 이어진 것이고 두 변의 표는 정다면체의 유형의 두 수이다. 그래서 정사면체는 A₃형, 정육면체와 정팔면체는 B₃형, 정십이면체와 정이십면체는 H₃형이다."
requires: [positive-definite-coxeter-graph, coxeter-graph, finite-reflection-group, reflection-root-system, coxeter-presentation-of-a-finite-reflection-group, simple-system-of-a-reflection-root-system, simple-reflections-generate-a-reflection-group, classical-root-systems, root-system-h3, orders-of-finite-coxeter-groups, regular-polyhedron, faces-of-a-convex-polyhedron, five-regular-polyhedra, uniqueness-of-regular-polyhedra, symmetry-group-of-a-figure, symmetry-groups-of-regular-polyhedra, finite-isometry-group-fixes-a-point, tetrahedral-rotation-group, euclidean-group, rotation-group, symmetric-group, alternating-group, external-direct-product, integers-modulo-n, longest-element-of-a-coxeter-group]
proof: full
sources:
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "1.1절 p.1–2, Figure 1.1; 2.1절 p.13; 2.3절 Example 2.3.3, p.21"
    checked: original
    note: "출처는 A_n, B_n, H₃, H₄, F₄, I₂(m)형이 정다포체의 대칭군이고 갈라지지 않은 그래프가 정다포체에 대응한다고 증명 없이 적는다. (2)는 3차원의 경우이다. Example 2.3.3 은 A₃형의 군이 정사면체의 대칭군이라는 것을 꼭짓점의 순열로 설명한다. 증명은 좌표로 적은 근계의 군이 꼭짓점의 집합을 보존한다는 것과 원소의 개수를 견주는 방법으로 여기서 적었다."
  - ref: mathlib4-coxeter-groups
    loc: "머리 설명의 Main definitions, Mathlib/GroupTheory/Coxeter/Matrix.lean:33"
    checked: original
    note: "A_n, B_n, H₃형의 콕세터 행렬을 차례로 정단체, 정육면체와 그 쌍대(일반 차원), 정십이면체와 정이십면체의 대칭군의 것이라고 설명한다."
  - ref: martelli-coxeter-polyhedra
    loc: "5.6 Regular polyhedra and tessellations, Theorem 39, Corollary 40, p.27–28; 5.6.2 Regular tessellations, p.30"
    checked: original
    note: "출처는 표가 차례로 k₁, …, k_n 인 한 줄짜리 그래프와 정다포체 {k₁, …, k_n}의 대응을 Wythoff construction 으로 증명하고, 그래프의 분류에서 정다포체의 목록을 얻는다. (2)는 n = 2 인 경우에 해당한다. {3, 6}은 평면의 정규 타일링으로 나오며, 확인 질문 '유형이 $\\{3, 6\\}$인 정다면체가 있다면 (2)에 의해 어떤 모순이 생기는가?'의 유형이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 단원을 끝까지 읽고, 푸앵카레 다항식의 등식과 앞 주 소행렬식, 위수의 곱을 다시 계산했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
정다면체와 유형 $\{p, q\}$는 [[regular-polyhedron|정다면체]], 중심은 [[faces-of-a-convex-polyhedron|볼록다면체의 꼭짓점, 모서리, 면]], $\operatorname{Fig}$는 [[symmetry-group-of-a-figure|도형의 대칭변환군]], $\operatorname{lin}$은 [[euclidean-group|유클리드 군]], $\operatorname{O}(3)$은 [[rotation-group|직교군]]의 것이다. 점집합 $X_T$, $X_O$, $X_C$, $X_I$, $X_D$는 [[five-regular-polyhedra|다섯 정다면체의 존재]]의 것이다. 반사 근계는 [[reflection-root-system|반사 근계]], $W(\Phi)$는 [[finite-reflection-group|유한 반사군]], 형은 [[positive-definite-coxeter-graph|양의 정부호 콕세터 그래프]], $\Phi(\mathrm{B}_3)$과 $\Phi(\mathrm{D}_3)$은 [[classical-root-systems|고전형 근계]], $\Psi \subseteq \mathbb{R}^3$은 [[root-system-h3|H₃형 반사 근계]]의 (4)의 것이다. 단순계의 콕세터 그래프는 그 [[coxeter-presentation-of-a-finite-reflection-group|콕세터 행렬]]의 콕세터 그래프이다. $S_4$, $S_5$는 [[symmetric-group|대칭군]], $A_5$는 [[alternating-group|교대군]], $\mathbb{Z}_2$는 [[integers-modulo-n|법 n의 정수]]의 덧셈군, $\times$는 [[external-direct-product|직곱]]이다. $\mathbb{R}^3$의 직교사상과 직교행렬을 같은 것으로 본다.

다음이 성립한다.

1. (**표준 자리**) 표의 줄마다 $\{A \in \operatorname{O}(3) : AX = X\} = W(\Phi)$이고, $\Phi$의 단순계의 콕세터 그래프는 표의 형이다.

   | $X$ | $\Phi$ | 형 |
   |---|---|---|
   | $X_T$ | $\Phi(\mathrm{D}_3)$ | $\mathrm{A}_3$ |
   | $X_O$, $X_C$ | $\Phi(\mathrm{B}_3)$ | $\mathrm{B}_3$ |
   | $X_I$, $X_D$ | $\Psi$ | $\mathrm{H}_3$ |

2. (**모든 정다면체**) $K$가 유형이 $\{p, q\}$인 정다면체라 하자. $W = \{\operatorname{lin}(g) : g \in \operatorname{Fig}(K)\}$는 $\mathbb{R}^3$ 위의 유한 반사군이고 $\operatorname{Fig}(K) \cong W$이다. $W = W(\Phi)$인 반사 근계 $\Phi \subseteq \mathbb{R}^3$의 단순계는 원소가 셋이고, 그 콕세터 그래프는 꼭짓점 셋이 한 줄로 이어지고 두 변의 표가 $p$와 $q$인 그래프와 동형이다.
3. (**군의 모양**) $\mathrm{A}_3$형, $\mathrm{B}_3$형, $\mathrm{H}_3$형 콕세터 계의 군은 차례로 $S_4$, $S_4 \times \mathbb{Z}_2$, $A_5 \times \mathbb{Z}_2$와 동형이다. $\mathrm{H}_3$형 콕세터 계의 군은 $S_5$와 동형이 아니다.
:::

:::english
Regular polyhedra and their types $\{p, q\}$, centres, $\operatorname{Fig}$, $\operatorname{lin}$, $\operatorname{O}(3)$, the point sets $X_T, X_O, X_C, X_I, X_D$, reflection root systems, $W(\Phi)$, types, $\Phi(\mathrm{B}_3)$, $\Phi(\mathrm{D}_3)$, and $\Psi \subseteq \mathbb{R}^3$ from (4) of the entry on type $\mathrm{H}_3$ are as in their entries. The Coxeter graph of a simple system is that of its Coxeter matrix. Orthogonal maps of $\mathbb{R}^3$ and orthogonal matrices are identified.

The following hold.

(1) (**Standard position**) $\{A \in \operatorname{O}(3) : AX = X\} = W(\Phi)$, and the Coxeter graph of a simple system of $\Phi$ has the stated type, in each of the following cases: $X = X_T$, $\Phi = \Phi(\mathrm{D}_3)$, type $\mathrm{A}_3$; $X = X_O$ or $X_C$, $\Phi = \Phi(\mathrm{B}_3)$, type $\mathrm{B}_3$; $X = X_I$ or $X_D$, $\Phi = \Psi$, type $\mathrm{H}_3$.

(2) (**All regular polyhedra**) Let $K$ be a regular polyhedron of type $\{p, q\}$. Then $W = \{\operatorname{lin}(g) : g \in \operatorname{Fig}(K)\}$ is a finite reflection group on $\mathbb{R}^3$ and $\operatorname{Fig}(K) \cong W$. A simple system of a reflection root system $\Phi \subseteq \mathbb{R}^3$ with $W = W(\Phi)$ has three elements, and its Coxeter graph is isomorphic to the path on three vertices whose two edges are labelled $p$ and $q$.

(3) (**The groups**) The groups of Coxeter systems of types $\mathrm{A}_3$, $\mathrm{B}_3$ and $\mathrm{H}_3$ are isomorphic to $S_4$, $S_4 \times \mathbb{Z}_2$ and $A_5 \times \mathbb{Z}_2$ respectively. The group of a Coxeter system of type $\mathrm{H}_3$ is not isomorphic to $S_5$.
:::

## 직관

정다면체를 거울로 자르면 겉면이 똑같은 삼각형 조각으로 나뉩니다. 조각 하나의 꼭짓점은 면의 중심, 모서리의 중점, 다면체의 꼭짓점이고, 조각의 세 변은 거울 세 장이 지나간 자국입니다. 이 세 거울이 만화경의 거울이며, 나머지 거울은 모두 이 셋을 되풀이해 비춘 것입니다.

거울 사이의 각은 조각의 꼭짓점에서 읽을 수 있습니다. 면이 정$p$각형이면 면의 중심에 거울 $p$장이 모이므로 이웃한 두 거울의 각은 $\pi/p$입니다. 꼭짓점에 면이 $q$개 모이면 그곳의 각은 $\pi/q$입니다. 모서리의 중점에서는 두 거울이 수직으로 만납니다. 콕세터 그래프로 적으면 표 $p$와 표 $q$가 한 줄로 이어집니다. 정다면체의 유형 $\{p, q\}$가 그대로 콕세터 그래프인 셈입니다.

면과 꼭짓점을 바꾸는 쌍대는 이 그래프를 뒤집어 읽는 일입니다. 그래서 정육면체와 정팔면체가 같은 군을, 정십이면체와 정이십면체가 같은 군을 갖습니다. 아래의 증명은 이 그림을 직접 따라가지 않고, 좌표로 적은 근계의 군이 꼭짓점들을 자기들끼리 옮긴다는 것과 두 군의 원소의 개수가 같다는 것으로 끝냅니다.

## 증명

:::idea
근계의 군이 점집합을 보존하면 한쪽 포함 관계를 얻습니다. 두 군이 유한하고 원소의 개수가 같으면 같은 군입니다. 개수는 이미 $24$, $48$, $120$으로 양쪽에서 구해 두었습니다. 일반의 정다면체는 표준 자리의 것을 옮기고 늘리고 돌린 것이고, 이때 군은 켤레로 바뀔 뿐입니다.
:::

:::hint
$X_T$의 네 점은 좌표가 모두 $1$이나 $-1$이고 세 좌표의 곱이 $1$인 점 전체입니다. 부호를 짝수 개 바꾸면 이 곱은 어떻게 되나요?
:::

:::proof
**(1)** $X$가 다섯 점집합 가운데 하나이면 다섯 정다면체의 존재의 (2)에 의해 $X$는 중심이 $0$인 정다면체의 꼭짓점 전체이므로 $X$의 평균은 $0$이고, 도형의 대칭변환군의 (4)에 의해 $\operatorname{Fig}(X)$의 원소는 모두 $(A, 0)$ 꼴이다. 따라서 $G_X = \{A \in \operatorname{O}(3) : AX = X\}$의 원소의 개수는 $|\operatorname{Fig}(X)|$이고, 다섯 정다면체의 존재의 (2)의 표에 의해 $X_T$에서 $24$, $X_O$와 $X_C$에서 $48$, $X_I$와 $X_D$에서 $120$이다. 유한집합 $G_X$의 부분집합 가운데 원소의 개수가 $|G_X|$인 것은 $G_X$뿐이므로, $W(\Phi) \subseteq G_X$이고 $|W(\Phi)| = |G_X|$임을 보이면 된다. $W(\Phi)$의 원소는 직교사상이므로 $\operatorname{O}(3)$에 속한다.

*$X_O$와 $X_C$.* 고전형 근계의 (4)의 (ii)에 의해 $W(\Phi(\mathrm{B}_3))$은 부호 치환 전체이고 원소는 $2^3 \cdot 3! = 48$개이다. 부호 치환은 좌표의 자리를 바꾸고 몇 개의 부호를 바꾼다. 그러므로 $X_O = \{\pm e_1, \pm e_2, \pm e_3\}$을 자기 자신으로 보낸다. $X_C = X_T \cup -X_T$는 좌표가 모두 $1$이나 $-1$인 여덟 점 전체이므로 이것도 자기 자신으로 보낸다. 고전형 근계의 (3)의 (i)에 의해 $\Phi(\mathrm{B}_3)$은 $\mathrm{B}_3$형 근계이고, 밑은 단순계이므로([[simple-system-of-a-reflection-root-system|단순계와 양근]]의 (4)) 그 콕세터 그래프는 [[coxeter-graph|콕세터 그래프]]의 (4)에 의해 $\mathrm{B}_3$형이다.

*$X_T$.* [[tetrahedral-rotation-group|정사면체 회전군]]의 네 점은 좌표가 모두 $1$이나 $-1$이고 세 좌표의 곱이 $1$인 점 전체이다. $W(\Phi(\mathrm{D}_3))$은 부호의 개수가 짝수인 부호 치환 전체이고(고전형 근계의 (4)의 (iii)) 원소는 $2^2 \cdot 3! = 24$개이다. 자리를 바꾸는 것과 부호를 짝수 개 바꾸는 것은 세 좌표의 곱을 바꾸지 않으므로 $X_T$는 자기 자신으로 간다. 고전형 근계의 (3)의 (ii)에 의해 $\Phi(\mathrm{D}_3)$은 $\mathrm{A}_3$형 근계이고, 위와 같이 콕세터 그래프는 $\mathrm{A}_3$형이다.

*$X_I$와 $X_D$.* H₃형 반사 근계의 (4)에 의해 모든 $w \in W(\Psi)$에서 $w(X_I) = X_I$이다. $\Psi$는 $(0, x_2, x_3, x_4)$를 $(x_2, x_3, x_4)$로 보내는 전단사인 직교사상 $T$로 $\Phi(\mathrm{H}_3)$을 옮긴 것이므로, $\alpha_1, \alpha_2, \alpha_3$을 그 항목의 단순근이라 하면 $T\alpha_1, T\alpha_2, T\alpha_3$은 $\Psi$의 단순계를 이룬다(단순계와 양근의 (5)). $s_{T\alpha_i} = T \circ s_{\alpha_i} \circ T^{-1}$이므로(반사 근계의 (4)의 (iii)) 단순 반사의 곱의 위수는 H₃형 반사 근계의 (3)에서와 같이 $5$, $3$, $2$이고, 콕세터 그래프는 $\mathrm{H}_3$이다. 유한 반사군의 콕세터 표시의 (1)에 의해 $W(\Psi)$는 $\mathrm{H}_3$형 콕세터 계의 군이고 [[orders-of-finite-coxeter-groups|유한 콕세터 군의 위수]]의 (1)에 의해 원소는 $120$개이다. 따라서 $G_{X_I} = W(\Psi)$이다. 다섯 정다면체의 존재의 (3)에 의해 $\operatorname{Fig}(X_D) = \operatorname{Fig}(X_I)$이므로 $G_{X_D} = W(\Psi)$이다.

**(2)** $o$를 $K$의 중심이라 하자. $K_0 = \{x - o : x \in K\}$는 유형이 $\{p, q\}$이고 중심이 $0$인 정다면체이다(정다면체의 (3)과 (4), 볼록다면체의 꼭짓점, 모서리, 면의 (8)과 (9)). [[uniqueness-of-regular-polyhedra|정다면체는 닮음을 빼고 정확히 다섯이다]]의 (1)에 의해, 유형이 $\{p, q\}$인 (1)의 점집합 $X$와 $A \in \operatorname{O}(3)$, $r > 0$이 있어 $K_0 = \{rAx : x \in \operatorname{conv} X\}$이다. 도형의 대칭변환군의 (2)에 의해 도형을 강체 운동으로 옮기면 대칭변환군은 켤레가 되고, 같은 항목의 (7)에 의해 $r$배로 늘리면 원소 $(B, b)$가 $(B, rb)$로 바뀔 뿐이다. $\operatorname{lin}$은 준동형이고 평행이동의 $\operatorname{lin}$은 $I$이므로(유클리드 군의 (2)), $\operatorname{Fig}(\operatorname{conv} X) = \operatorname{Fig}(X)$(다섯 정다면체의 존재의 (3))와 (1)에서
$$
\begin{aligned}
W &= \{AwA^{-1} : w \in W(\Phi_0)\} \\
&= W(A\Phi_0)
\end{aligned}
$$
이다. 여기서 $\Phi_0$은 (1)의 표에서 $X$의 줄의 $\Phi$이고 $A\Phi_0 = \{A\alpha : \alpha \in \Phi_0\}$이다. $A\Phi_0$은 반사 근계이고(반사 근계의 (4)의 (iii)), 마지막 등식은 유한 반사군의 (2)에서 나온다. 따라서 $W$는 유한 반사군이다(유한 반사군의 (3)). $\operatorname{Fig}(K)$는 유한군이고 모든 원소가 $o$를 고정하므로(볼록다면체의 꼭짓점, 모서리, 면의 (8)과 (9)) [[finite-isometry-group-fixes-a-point|유한한 강체 운동의 군은 한 점을 고정한다]]의 (4)에 의해 $\operatorname{Fig}(K) \cong W$이다.

$\Phi \subseteq \mathbb{R}^3$이 $W(\Phi) = W$인 반사 근계라 하자. 길이를 $1$로 고친 벡터와 집합을 $\hat{\alpha}$, $\hat{\Phi}$로 쓴다. $W = W(\Phi) = W(A\Phi_0)$이므로 유한 반사군의 콕세터 표시의 (4)에 의해 $\hat{\Phi}$와 $A\hat{\Phi}_0$은 둘 다 $s_x \in W$인 단위벡터 $x$ 전체의 집합이고, 따라서 같다. $\Delta$, $\Delta_0$을 각각 $\Phi$와 $\Phi_0$의 단순계라 하면 $\hat{\Delta}$와 $A\hat{\Delta}_0$은 이 집합의 두 단순계이다(단순계와 양근의 (5)와 (7)). [[simple-reflections-generate-a-reflection-group|단순 반사가 생성하는 반사군]]의 (5)에 의해 $w(A\hat{\Delta}_0) = \hat{\Delta}$인 $w \in W$가 있다. (1)의 세 형은 꼭짓점이 셋이므로 $\Delta$의 원소는 셋이다. $wA$로 켤레를 취하면 $\Delta_0$의 단순 반사는 $\Delta$의 단순 반사로 가고 곱의 위수는 그대로이므로 두 단순계의 콕세터 그래프는 동형이다(콕세터 그래프의 (2)). (1)에 의해 이것은 유형 $\{3, 3\}$에서 $\mathrm{A}_3$형, $\{3, 4\}$와 $\{4, 3\}$에서 $\mathrm{B}_3$형, $\{3, 5\}$와 $\{5, 3\}$에서 $\mathrm{H}_3$형이다. $\mathrm{A}_3$, $\mathrm{B}_3$, $\mathrm{H}_3$은 꼭짓점 셋이 한 줄로 이어지고 두 변의 표가 차례로 $3$과 $3$, $3$과 $4$, $5$와 $3$인 그래프이다.

**(3)** 형이 같은 콕세터 계의 군은 동형이므로(콕세터 그래프의 (2)) (2)와 유한 반사군의 콕세터 표시의 (1)에 의해 세 형의 군은 유형이 $\{3, 3\}$, $\{4, 3\}$, $\{5, 3\}$인 정다면체의 $\operatorname{Fig}(K)$와 동형이다. 이 군은 [[symmetry-groups-of-regular-polyhedra|정다면체의 대칭변환군]]의 (1)에 의해 차례로 $S_4$, $S_4 \times \mathbb{Z}_2$, $A_5 \times \mathbb{Z}_2$와 동형이다. 마지막 주장은 같은 항목의 (4)이다.
:::

## 예시와 반례

:::example[거울의 수]
콕세터 계의 반사의 개수는 가장 긴 원소의 길이와 같습니다([[longest-element-of-a-coxeter-group|콕세터 군의 가장 긴 원소]]의 (2)). $\mathrm{A}_3$, $\mathrm{B}_3$, $\mathrm{H}_3$형에서 $6$, $9$, $15$이고, 이것은 정다면체의 거울의 수입니다. 정육면체의 아홉 거울은 마주 보는 두 면의 한가운데를 지나는 셋과 마주 보는 모서리 두 개를 품는 여섯이고, 근으로는 $\pm e_i$와 $\pm e_i \pm e_j$입니다.
:::

:::example[정육면체의 세 거울]
$\Phi(\mathrm{B}_3)$의 단순근 $e_1 - e_2$, $e_2 - e_3$, $e_3$에 수직인 거울은 $x_1 = x_2$, $x_2 = x_3$, $x_3 = 0$입니다. 꼭짓점이 $X_C$인 정육면체의 겉면에서 $x_1 \ge x_2 \ge x_3 \ge 0$인 점을 모으면 꼭짓점 $(1, 1, 1)$, 모서리의 중점 $(1, 1, 0)$, 면의 중심 $(1, 0, 0)$을 잇는 삼각형입니다. 면의 중심에서는 거울 $x_2 = x_3$과 $x_3 = 0$이 만나고 각은 $\pi/4$입니다. 꼭짓점에서는 $x_1 = x_2$와 $x_2 = x_3$이 만나고 각은 $\pi/3$입니다.
:::

:::counterexample[원소가 120개인 다른 콕세터 군]
$S_5$도 콕세터 군입니다. $\mathrm{A}_4$형의 군이고 원소가 $120$개입니다. 하지만 정다면체의 대칭변환군은 아닙니다. 원소가 $120$개인 것은 정십이면체와 정이십면체의 군이고, 이것은 $A_5 \times \mathbb{Z}_2$와 동형이어서 (3)에 의해 $S_5$와 동형이 아닙니다. $A_5 \times \mathbb{Z}_2$에는 모든 원소와 교환하는 점대칭이 있지만 $S_5$에는 그런 원소가 항등원밖에 없습니다.
:::

:::counterexample[회전만 모으면]
정다면체의 회전 대칭만 모은 군은 유한 반사군이 아닙니다. 회전의 행렬식은 $1$이고 반사의 행렬식은 $-1$이므로 이 군에는 반사가 하나도 없습니다. 유한 반사군은 반사로 생성되므로, 반사가 없으면 원소가 하나뿐이어야 합니다.
:::

## 확인 질문

:::check[정사면체의 대칭변환군에는 점대칭이 없다. 근계로 어떻게 알 수 있는가?]
(1)에 의해 이 군은 부호의 개수가 짝수인 부호 치환 전체입니다. 점대칭은 세 좌표의 부호를 모두 바꾸므로 부호의 개수가 $3$이고, 홀수이므로 속하지 않습니다.
:::

:::check[유형이 $\{3, 6\}$인 정다면체가 있다면 (2)에 의해 어떤 모순이 생기는가?]
표가 $3$과 $6$인 꼭짓점 셋의 줄이 유한 반사군의 콕세터 그래프가 됩니다. 이 그래프는 유한 콕세터 군의 목록에 없으므로 그럴 수 없습니다. $\{3, 6\}$은 다면체가 아니라 평면을 정삼각형으로 채운 무늬의 기호입니다.
:::
