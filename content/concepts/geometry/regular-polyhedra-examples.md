---
title: 정다면체의 예 — 겹친 정사면체, 쌍대, 쌍삼각뿔
title_en: "Examples on Regular Polyhedra: Inscribed Solids, Duality, and a Bipyramid"
aliases: [쌍대 다면체, 정육면체 안의 정사면체, 정십이면체 안의 정육면체, 쌍삼각뿔, dual polyhedron, triangular bipyramid, compound of five cubes]
kind: proposition
field: geometry
msc: ["52B15", "52B10"]
level: undergrad
summary: "정육면체 안의 두 정사면체와 정십이면체 안의 다섯 정육면체를 찾고, 면의 중심을 이으면 유형이 뒤집힌 정다면체가 나온다는 쌍대를 증명한다. 합동인 정삼각형 여섯 개로 둘러싸였지만 정다면체가 아닌 쌍삼각뿔도 다룬다."
requires: [regular-polyhedron, faces-of-a-convex-polyhedron, five-regular-polyhedra, icosahedral-rotation-group, symmetries-of-regular-polygons, octahedral-rotation-group, orbit-stabilizer-theorem, uniqueness-of-regular-polyhedra, flags-of-a-regular-polyhedron, types-of-regular-polyhedra, extreme-point]
proof: full
sources:
  - ref: banica-invitation-to-finite-groups
    loc: "7 Low dimensions, 7b. Platonic solids, Theorem 7.10 의 증명 (3), (4), p.161; 7c. Klein subgroups, Theorem 7.15 의 증명 (3), (4), p.166, (7), p.167"
    checked: original
    note: "출처는 정팔면체가 정육면체의 쌍대이고 정이십면체와 정십이면체가 서로 쌍대여서 대칭군이 같다고 적는다. p.161 은 정팔면체의 꼭짓점이 정육면체의 면의 가운데에 오고 거꾸로도 그렇다는 것을 쌍대라 부르며, 정사면체는 자기 자신과 쌍대라고 적는다. 확인 질문 '쌍대를 했을 때 자기 자신과 닮은 정다면체는 무엇인가?'와 같은 내용이다. p.167 에는 정십이면체의 꼭짓점 가운데에서 꼭짓점을 고른 정육면체가 정확히 다섯이라는 (2)의 말이 증명 없이 있다. 네 진술의 증명은 여기서 적은 것이다."
  - ref: martelli-coxeter-polyhedra
    loc: "5.12 Dual polyhedra, p.43, Exercise 54, p.44, Figure 32 와 그 뒤, p.45; 5.6 Regular polyhedra and tessellations, p.29"
    checked: original
    note: "출처는 쌍대 다면체를 P 의 모든 점과의 내적이 1 이하인 점의 집합으로 정의한다. 여기의 정의는 면의 중심의 볼록 껍질이다. 면의 포함 관계가 뒤집힌다는 것과 쌍대를 두 번 하면 닮음까지 처음의 것이라는 것이 Exercise 54 이고, 대칭군이 같다는 것은 p.45 에, 기호가 거꾸로 된다는 것은 p.29 에 있다. (3)의 내용이다. Figure 32 의 설명에는 쌍각뿔의 무한한 계열이 나온다. (4)의 도형은 그 가운데 밑면이 정삼각형인 것과 같은 종류이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
정다면체, 유형, 닮음은 [[regular-polyhedron|정다면체]], 꼭짓점, 모서리, 면, 중심, $c_F$는 [[faces-of-a-convex-polyhedron|볼록다면체의 꼭짓점, 모서리, 면]]의 것이다. $X_T$, $X_C$, $X_O$, $X_I$, $X_D$는 [[five-regular-polyhedra|다섯 정다면체의 존재]]의 점집합, $\mathrm{Is}$는 [[icosahedral-rotation-group|정이십면체 회전군]], $\mathrm{Vp}_3$은 [[symmetries-of-regular-polygons|정삼각형의 꼭짓점]]의 집합이다. $A$가 $3 \times 3$ 행렬이면 $AX = \{Ax : x \in X\}$이다.

**쌍대.** $K$가 중심이 $0$인 정다면체일 때
$$
K^{\ast} = \operatorname{conv}\{c_F : F\text{는 } K\text{의 면}\}
$$
을 $K$의 **쌍대 다면체**(dual polyhedron)라 한다.

1. (**정육면체 안의 정사면체**) $X_C = X_T \cup -X_T$이고 $X_T \cap -X_T = \emptyset$이다. $X_C$의 네 점으로서 정사면체의 꼭짓점 전체인 것은 $X_T$와 $-X_T$뿐이다.
2. (**정십이면체 안의 정육면체**) $\{AX_C : A \in \mathrm{Is}\}$는 원소가 정확히 다섯이고, 모두 $X_D$에 포함되는 정육면체의 꼭짓점 집합이다. $X_D$의 점은 저마다 이 다섯 가운데 정확히 둘에 든다.
3. (**쌍대**) $K$가 중심이 $0$이고 유형이 $\{p, q\}$인 정다면체이면 $K^{\ast}$는 중심이 $0$이고 유형이 $\{q, p\}$인 정다면체이고, $\operatorname{Fig}(K^{\ast}) = \operatorname{Fig}(K)$이며, $K^{\ast\ast} = sK$인 실수 $s > 0$이 있다.
4. (**쌍삼각뿔**) $X_B = \{(y_1, y_2, 0) : y \in \mathrm{Vp}_3\} \cup \{\sqrt2e_3, -\sqrt2e_3\}$이면 $\operatorname{conv} X_B$는 꼭짓점이 $5$개, 모서리가 $9$개, 면이 $6$개인 볼록다면체이다. 여섯 면은 모두 한 변의 길이가 $\sqrt3$인 정삼각형이지만, 꼭짓점을 품는 면이 $\pm\sqrt2e_3$에서는 $3$개, 다른 세 꼭짓점에서는 $4$개이므로 정다면체가 아니다.
:::

:::english
Regular polyhedra, types and similarity are as in the item on regular polyhedra; vertices, edges, faces, the centre and $c_F$ are as in the item on vertices, edges and faces of a convex polyhedron. $X_T$, $X_C$, $X_O$, $X_I$, $X_D$ are the point sets of the item on the existence of the five regular polyhedra, $\mathrm{Is}$ is the icosahedral rotation group, and $\mathrm{Vp}_3$ is the set of vertices of an equilateral triangle. For a $3 \times 3$ matrix $A$ put $AX = \{Ax : x \in X\}$.

**Duality.** For a regular polyhedron $K$ with centre $0$, the set $K^{\ast} = \operatorname{conv}\{c_F : F \text{ a face of } K\}$ is called the **dual polyhedron** of $K$.

1. (**Tetrahedra in a cube**) $X_C = X_T \cup -X_T$ and $X_T \cap -X_T = \emptyset$. The only sets of four points of $X_C$ that form the set of all vertices of a regular tetrahedron are $X_T$ and $-X_T$.
2. (**Cubes in a dodecahedron**) The set $\{AX_C : A \in \mathrm{Is}\}$ has exactly five elements, and each of them is the vertex set of a cube contained in $X_D$. Every point of $X_D$ lies in exactly two of these five.
3. (**Duality**) If $K$ is a regular polyhedron with centre $0$ and type $\{p, q\}$, then $K^{\ast}$ is a regular polyhedron with centre $0$ and type $\{q, p\}$, $\operatorname{Fig}(K^{\ast}) = \operatorname{Fig}(K)$, and there is a real number $s > 0$ with $K^{\ast\ast} = sK$.
4. (**The triangular bipyramid**) If $X_B = \{(y_1, y_2, 0) : y \in \mathrm{Vp}_3\} \cup \{\sqrt2e_3, -\sqrt2e_3\}$, then $\operatorname{conv} X_B$ is a convex polyhedron with $5$ vertices, $9$ edges and $6$ faces. All six faces are equilateral triangles with side $\sqrt3$, but the number of faces containing a vertex is $3$ at $\pm\sqrt2e_3$ and $4$ at the other three vertices, so it is not a regular polyhedron.
:::

## 직관

정육면체의 꼭짓점을 바둑판처럼 두 색으로 번갈아 칠하면 같은 색끼리 정사면체를 이룹니다. 정십이면체의 오각형 면마다 대각선을 하나씩 알맞게 그으면 열두 대각선이 정육면체의 열두 모서리가 됩니다. 오각형의 대각선이 다섯이므로 이런 정육면체도 다섯입니다. $\mathrm{Is}$가 이 다섯 정육면체를 섞는 방식이 $A_5$입니다.

쌍대는 꼭짓점과 면의 역할을 바꾸는 일입니다. 면마다 가운데에 점을 찍고 이으면, 꼭짓점 하나에 모인 면 $q$개가 새 다면체에서는 $q$각형 면 하나가 됩니다. 정육면체에서는 정팔면체가, 정십이면체에서는 정이십면체가 나옵니다. 정사면체에서는 뒤집힌 정사면체가 나옵니다. 정다면체의 유형이 둘씩 짝을 이루고 하나만 남는 까닭입니다.

마지막 예는 정다면체의 조건에서 하나를 빼면 어떤 일이 생기는지 보여 줍니다. 정사면체 둘을 한 면씩 맞대어 붙이면 면이 모두 합동인 정삼각형이지만, 붙인 자리의 꼭짓점에는 면이 넷 모이고 양 끝에는 셋이 모입니다.

## 증명

:::idea
(1)은 거리, (2)는 궤도-안정자 정리, (3)은 면의 법선의 표이다. (4)는 면 여섯을 찾고, 모서리마다 면이 둘뿐이라는 사실로 다른 면이 없음을 보인다.
:::

:::hint[(3)]
$c_F$는 모두 노름이 같고 $F$의 바깥 단위법선의 방향에 있다. 표준형에서 바깥 단위법선 전체의 집합이 무엇이었는가?
:::

:::hint[(4)]
$F_0$이 찾은 여섯 가운데 하나가 아닌 면이라 하자. $F_0$의 모서리 하나를 품는 면은 몇 개인가?
:::

:::proof
볼록다면체의 꼭짓점, 모서리, 면의 진술을 "면의 ($k$)"로 가리킨다.

**1의 증명.** 앞의 말은 [[octahedral-rotation-group|정팔면체 회전군]]의 $X_C = \{\pm v_1, \dots, \pm v_4\}$와, $X_T$의 점은 성분의 곱이 $1$이고 $-X_T$의 점은 성분의 곱이 $-1$이라는 것에서 나온다. $X_C$의 서로 다른 두 점의 거리의 제곱은 다른 성분의 개수의 $4$배이므로 $4$, $8$, $12$ 가운데 하나이다. 정사면체의 꼭짓점 네 개는 서로의 거리가 모두 같다. 정사면체가 $\operatorname{conv} X_T$와 닮았기 때문이다. 그 거리의 제곱이 $4$나 $12$이면 네 점은 둘씩 다른 성분의 개수가 홀수이고, 성분의 곱의 부호가 둘씩 달라야 한다. 부호는 두 가지뿐이므로 세 점에서도 불가능하다. 따라서 $8$이고 네 점의 성분의 곱은 모두 같다. 성분의 곱이 $1$인 점은 $X_T$의 넷, $-1$인 점은 $-X_T$의 넷뿐이다.

**2의 증명.** $S = \{A \in \mathrm{Is} : AX_C = X_C\}$라 하자. $\mathrm{Ts} \subseteq \mathrm{Is}$이고 $\mathrm{Ts}$는 $X_T$를 지키므로 $-X_T$와 $X_C$도 지킨다. 따라서 $\mathrm{Ts} \subseteq S$이고 $12$는 $|S|$를 나눈다. $X_C$를 지키는 회전은 $\mathrm{Os}$의 원소이므로(정팔면체 회전군의 (2)) $S$는 $\mathrm{Is}$와 $\mathrm{Os}$의 부분군이고 $|S|$는 $60$과 $24$를 나눈다. 따라서 $|S| = 12$이고, [[orbit-stabilizer-theorem|궤도-안정자 정리]]의 (3)에 의해 $AX_C$ 꼴의 집합은 $60/12 = 5$개이다. $X_C \subseteq X_D$이고 $AX_D = X_D$이므로(다섯 정다면체의 존재의 (1)) 모두 $X_D$에 포함되며, $AX_C$는 정육면체 $A(\operatorname{conv} X_C)$의 꼭짓점 집합이다. $\mathrm{Is}$는 다섯 집합을 서로 옮기고 $X_D$에 추이적으로 작용하므로 $X_D$의 점을 품는 집합의 개수는 점마다 같다. 그 수를 $k$라 하고 점과 집합의 짝을 세면 $20k = 5 \cdot 8$이므로 $k = 2$이다.

**3의 증명.** [[uniqueness-of-regular-polyhedra|정다면체는 닮음을 빼고 정확히 다섯이다]]의 (1)에 의해 $K$의 꼭짓점 전체는 $rAX$, $r > 0$, $A \in \operatorname{O}(3)$이고 $X$는 $X_T$, $X_O$, $X_C$, $X_I$, $X_D$ 가운데 유형이 $\{p, q\}$인 것이다. $\operatorname{conv} X$의 면 $F$는 $K$의 면 $rA(F)$와 짝을 이루고, 바깥 단위법선은 $A$를 곱한 것으로 바뀐다(면의 (8)). [[flags-of-a-regular-polyhedron|정다면체의 깃발과 회전군]]의 (5)에 의해 $K$의 $c_F$의 노름은 모두 같은 양수 $\kappa$이고 $c_F$는 바깥 단위법선의 $\kappa$배이다. 다섯 정다면체의 존재의 (4)에 의해 바깥 단위법선 전체의 집합은 $tAX'$이고, $t > 0$이며 $X'$은 $X$가 $X_T$, $X_O$, $X_C$, $X_I$, $X_D$일 때 차례로 $-X_T$, $X_C$, $X_O$, $X_D$, $X_I$이다. 따라서 $K^{\ast} = \operatorname{conv}(\kappa tAX')$이다. $X' = -X_T$이면 $\kappa tAX' = \kappa t(-A)X_T$이다. 그러므로 다섯 경우 모두 $K^{\ast}$는 중심이 $0$인 정다면체이고 그 유형은 표에서 $\{q, p\}$이다.

$\operatorname{Fig}(K)$의 원소는 $K$의 면을 면으로 보내므로 $c_F$들을 서로 옮긴다(면의 (9)). 따라서 $\operatorname{Fig}(K) \subseteq \operatorname{Fig}(K^{\ast})$이다. $K$와 $K^{\ast}$의 모서리의 개수는 [[types-of-regular-polyhedra|정다면체의 유형은 다섯 가지뿐이다]]의 표에 의해 같으므로, 정다면체의 깃발과 회전군의 (1)에 의해 두 군의 원소의 개수가 같고 두 군은 같다.

같은 계산을 $K^{\ast}$에 한 번 더 하면 $K^{\ast\ast}$의 꼭짓점 전체는 $A$를 곱한 $X''$의 양의 배수이고, $X'' = X$이다. $X = X_T$일 때는 $K^{\ast}$의 꼭짓점이 $(-A)X_T$의 양의 배수이므로 $K^{\ast\ast}$의 꼭짓점은 $(-A)(-X_T) = AX_T$의 양의 배수이다. 따라서 $K^{\ast\ast} = sK$인 $s > 0$이 있다.

**4의 증명.** $\mathrm{Vp}_3 = \{z_1, z_2, z_3\}$이라 하고 $b_i = (z_i, 0) \in \mathbb{R}^3$, $a_{\pm} = \pm\sqrt2e_3$이라 하자. 여기서 $z_i$는 $\mathbb{R}^2$의 점이다. $z_1 + z_2 + z_3 = 0$이고 $\langle z_i, z_i \rangle = 1$, $i \ne j$이면 $\langle z_i, z_j \rangle = -\tfrac12$이다. $X_B$를 품는 평면은 $0 = \tfrac12(a_{+} + a_{-})$과 $a_{+}$, $b_1$, $b_2$를 품어야 하는데, 뒤의 셋은 일차독립이므로 그런 평면은 없다. 따라서 $K = \operatorname{conv} X_B$는 볼록다면체이다. $\langle b_i, \cdot \rangle$는 $X_B$에서 $b_i$에서만 $1$이고 다른 점에서 $0$ 이하이며, $\langle a_{\pm}, \cdot \rangle$는 $a_{\pm}$에서만 $2$이고 다른 점에서 $0$ 이하이므로, [[extreme-point|볼록집합의 극점]]의 (5)에 의해 $X_B$의 다섯 점이 모두 꼭짓점이다.

*여섯 면.* $\{i, j, k\} = \{1, 2, 3\}$이고 부호 $\varepsilon \in \{1, -1\}$을 하나 정하자. $n = (-z_i, \tfrac{\varepsilon}{2\sqrt2})$라 하면
$$
\begin{aligned}
\langle n, b_j \rangle = \langle n, b_k \rangle &= \tfrac12, \\
\langle n, \varepsilon\sqrt2e_3 \rangle &= \tfrac12, \\
\langle n, b_i \rangle &= -1, \\
\langle n, -\varepsilon\sqrt2e_3 \rangle &= -\tfrac12
\end{aligned}
$$
이다. 따라서 $\operatorname{Fc}_K(n)$의 꼭짓점은 $b_j$, $b_k$, $\varepsilon\sqrt2e_3$이고, 이것은 면이다. $\lVert b_j - b_k \rVert^2 = 1 + 1 + 1 = 3$이고 $\lVert b_j - \varepsilon\sqrt2e_3 \rVert^2 = 1 + 2 = 3$이므로 한 변이 $\sqrt3$인 정삼각형이다. $i$와 $\varepsilon$을 바꾸어 면 여섯을 얻는다.

*모서리.* 삼각형인 면에 포함되는 모서리는 셋이므로(면의 (7)) 세 변이 모두 모서리이다. 따라서 $\operatorname{conv}\{b_j, b_k\}$ 셋과 $\operatorname{conv}\{b_j, a_{\pm}\}$ 여섯은 모서리이다. 꼭짓점 둘을 잇는 나머지 선분은 $\operatorname{conv}\{a_{+}, a_{-}\}$ 하나이다. 그 위의 점 $0 = \tfrac13(b_1 + b_2 + b_3)$이 중심이므로 이것은 노출면에 포함되지 않고(면의 (9)) 모서리가 아니다. 모서리는 $9$개이다.

*다른 면은 없다.* 모서리 $\operatorname{conv}\{b_j, b_k\}$는 $\varepsilon = 1$과 $\varepsilon = -1$의 두 면에, 모서리 $\operatorname{conv}\{b_j, \varepsilon\sqrt2e_3\}$는 $j$가 아닌 두 $i$의 면에 포함된다. 모서리를 품는 면은 정확히 둘이므로(면의 (5)) 아홉 모서리를 품는 면은 모두 여섯 면 가운데 있다. 면은 모서리를 포함하므로 면은 여섯뿐이다.

$\varepsilon\sqrt2e_3$을 품는 면은 $i = 1, 2, 3$의 셋이고, $b_j$를 품는 면은 $i \ne j$와 $\varepsilon$을 고른 넷이다. 정다면체의 (4)에 의해 $K$는 정다면체가 아니다.
:::

## 예시와 반례

:::example[정육면체의 쌍대를 두 번]
$K = \operatorname{conv} X_C$의 면의 중심은 $\pm e_1$, $\pm e_2$, $\pm e_3$이므로 $K^{\ast} = \operatorname{conv} X_O$입니다. $K^{\ast}$의 한 면의 꼭짓점은 $e_1$, $e_2$, $e_3$이고 중심은 $\tfrac13(1, 1, 1)$이므로 $K^{\ast\ast} = \tfrac13K$입니다. 쌍대를 두 번 하면 모양은 돌아오지만 크기는 줄어듭니다.
:::

:::example[두 정사면체가 만드는 도형]
$\operatorname{conv} X_T$와 $\operatorname{conv}(-X_T)$의 교집합은 $\operatorname{conv} X_O$입니다. 앞의 것은 $-v_i$ 방향의 네 부등식 $\langle -v_i, x \rangle \le 1$로, 뒤의 것은 $\langle v_i, x \rangle \le 1$로 정해지고, 여덟 부등식을 합치면 $|x_1| + |x_2| + |x_3| \le 1$이 되기 때문입니다.
:::

:::counterexample[높이를 바꾼 쌍삼각뿔]
$\pm\sqrt2e_3$을 $\pm he_3$($h > 0$, $h \ne \sqrt2$)로 바꾸어도 면은 여섯이고 모두 합동이지만 정삼각형이 아닌 이등변삼각형입니다. 꼭짓점에 모이는 면의 개수는 그대로 $3$과 $4$입니다.
:::

:::counterexample[깃발의 추이성이 깨지는 자리]
쌍삼각뿔에서 $a_{+}$를 $b_1$로 옮기는 대칭변환은 없습니다. 꼭짓점마다 모이는 면의 수가 다르기 때문입니다. 세 꼭짓점 $b_1, b_2, b_3$끼리, 또 $a_{+}$와 $a_{-}$끼리는 옮길 수 있습니다. 여섯 면도 서로 옮길 수 있습니다. 면이 모두 합동이고 면끼리 옮길 수 있어도 정다면체가 아닐 수 있습니다.
:::

## 확인 질문

:::check[쌍대를 했을 때 자기 자신과 닮은 정다면체는 무엇인가?]
정사면체뿐입니다. (3)에 의해 $K^{\ast}$의 유형은 $\{q, p\}$이고, 닮은 정다면체는 유형이 같으므로 $p = q$여야 합니다. 다섯 유형 가운데 $p = q$인 것은 $\{3, 3\}$입니다.
:::

:::check[(2)에서 정십이면체 안의 다섯 정육면체는 꼭짓점을 모두 몇 번 쓰는가?]
$5 \cdot 8 = 40$번입니다. 꼭짓점은 스물이므로 저마다 두 번씩 쓰입니다.
:::
