---
title: 평면 격자의 다섯 유형
title_en: The Five Types of Plane Lattices
aliases: [평면의 브라베 격자, 이차원 브라베 격자, 격자의 다섯 유형, two-dimensional Bravais lattices, five plane lattices]
kind: theorem
field: geometry
msc: ["20H15", "11H06", "52C05"]
level: undergrad
summary: "평면의 격자는 자기 자신으로 옮기는 직교행렬이 몇 개이고 반사가 격자와 어떻게 만나는지에 따라 정확히 다섯 유형으로 나뉜다. 빗꼴, 직사각, 마름모, 정사각, 육각이다. 격자와 그 전체 점군을 함께 옮기는 선형사상이 있는 것을 같다고 보면 정확히 다섯 종류이다."
requires: [standard-inner-product, norm-in-inner-product-space, basis, linear-map-determined-by-basis, invertible-matrix, determinant, rotation-group, orthogonal-matrix, equivalence-relation, lattice-in-rn, plane-isometries-in-matrix-form, finite-rotation-groups-of-the-plane, finite-subgroups-of-o2, translation-lattice-and-point-group, crystallographic-restriction, square-and-hexagonal-lattices, lattices-with-a-reflection]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.2 Symmetry, The Wallpaper Groups, p.151–152, Figure 12.21, p.153; 12.4 Exercises 7, p.155"
    checked: original
    note: "출처는 대칭변환군이 같은 두 격자를 같은 것으로 본다고 적고, 칸의 모양으로 평행사변형, 직사각형, 정사각형, 마름모, 육각형 다섯을 들며 그림을 보인다. 다섯뿐이라는 것의 증명은 그 자리에 적지 않는다. 반례 '칸의 모양으로 유형을 정할 수 없다'는 한 격자에 기저가 여럿이라는 p.151 의 예, 두 벡터 쌍이 같은 격자의 기저임을 보이라는 연습문제 7 과 같은 발상이다. 여기서는 전체 점군과 반사에 대한 꼴로 유형을 정의하고 증명한다."
  - ref: ishii-nolla-ueda-dimer-models
    loc: "4 Finite subgroups of GL(2, Z), Proposition 4.1, p.11–12"
    checked: original
    note: "출처는 GL(2, ℤ)의 유한 부분군의 켤레류를 모두 적는다. (5)의 다섯 종류는 그 가운데 어떤 격자의 전체 점군이 되는 다섯에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-29
---

:::statement
$\mathbb{R}^2$에 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]]을 준다. 격자와 $\mathbb{Z}$-기저는 [[lattice-in-rn|ℝⁿ 의 격자]], $L$의 전체 점군 $\operatorname{O}_L$은 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]], $\operatorname{Rt}(\theta)$는 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]], $\mathrm{Cp}_2$와 $\mathrm{Dp}_m$은 [[finite-rotation-groups-of-the-plane|평면의 유한 회전군]]과 [[finite-subgroups-of-o2|O(2)와 E(2)의 유한 부분군]]의 것이다. 정사각 격자와 육각 격자는 [[square-and-hexagonal-lattices|정사각 격자와 육각 격자]], 반사행렬에 대한 직사각 꼴과 마름모 꼴은 [[lattices-with-a-reflection|반사가 보존하는 격자의 두 꼴]]의 것이다. $L$은 $\mathbb{R}^2$의 격자이다.

1. (**전체 점군**) $\operatorname{O}_L$은 $\mathrm{Cp}_2$이거나, 어떤 실수 $\alpha$에서 $\operatorname{Rt}(\alpha)\mathrm{Dp}_m\operatorname{Rt}(\alpha)^{-1}$이고 $m$은 $2$, $4$, $6$ 가운데 하나이다. 이 네 경우에 $\operatorname{O}_L$의 원소는 차례로 $2$, $4$, $8$, $12$개이므로 정확히 하나이다.
2. (**다섯 유형**) $|\operatorname{O}_L| = 4$이면 $\operatorname{O}_L = \{I, -I, M, -M\}$인 반사행렬 $M$이 있고, $L$의 $M$에 대한 꼴과 $-M$에 대한 꼴은 같다. $L$은 다음 가운데 정확히 하나이다.

   | 유형 | 뜻 |
   |---|---|
   | **빗꼴**(oblique) | $\lvert\operatorname{O}_L\rvert = 2$ |
   | **직사각 유형**(rectangular) | $\lvert\operatorname{O}_L\rvert = 4$이고 반사에 대하여 직사각 꼴 |
   | **마름모 유형**(rhombic) | $\lvert\operatorname{O}_L\rvert = 4$이고 반사에 대하여 마름모 꼴 |
   | **정사각 유형**(square) | $\lvert\operatorname{O}_L\rvert = 8$ |
   | **육각 유형**(hexagonal) | $\lvert\operatorname{O}_L\rvert = 12$ |

   정사각 유형인 것은 정확히 정사각 격자일 때이고, 육각 유형인 것은 정확히 육각 격자일 때이다.
3. (**정사각 격자와 육각 격자의 반사**) $M \in \operatorname{O}_L$이 반사행렬이고 $a$, $b$가 $M$이 고정하는 격자점과 부호를 바꾸는 격자점을 각각 생성하는 벡터라 하자.
   - (i) $L$이 정사각 격자이면 $\lVert a \rVert = \lVert b \rVert$이다. $\operatorname{O}_L$의 반사행렬 넷 가운데 둘에 대하여 직사각 꼴이고 나머지 둘에 대하여 마름모 꼴이다.
   - (ii) $L$이 육각 격자이면 $\lVert a \rVert^2 = 3\lVert b \rVert^2$이거나 $\lVert b \rVert^2 = 3\lVert a \rVert^2$이고, 반사행렬 여섯 모두에 대하여 마름모 꼴이다.
4. (**수직인 두 벡터로 만들기**) $a$, $b \in \mathbb{R}^2$이 $0$이 아니고 $\langle a, b \rangle = 0$이라 하자.
   - (i) $a, b$가 정하는 격자는 $\lVert a \rVert = \lVert b \rVert$이면 정사각 유형이고 아니면 직사각 유형이다.
   - (ii) $\tfrac{1}{2}(a + b), \tfrac{1}{2}(a - b)$가 정하는 격자는 $\lVert a \rVert = \lVert b \rVert$이면 정사각 유형, $\lVert a \rVert^2 = 3\lVert b \rVert^2$이거나 $\lVert b \rVert^2 = 3\lVert a \rVert^2$이면 육각 유형이고, 그 밖에는 마름모 유형이다.
5. (**정확히 다섯 종류**) 격자 $L$과 $L'$에 대하여, $SL = L'$이고 $S\operatorname{O}_LS^{-1} = \operatorname{O}_{L'}$인 [[invertible-matrix|가역]] $2 \times 2$ 행렬 $S$가 있을 때 $L \approx L'$으로 쓰자. $\approx$는 평면의 격자 사이의 [[equivalence-relation|동치관계]]이고, $L \approx L'$인 것은 정확히 $L$과 $L'$의 유형이 같을 때이다. 다섯 유형은 모두 나타나므로 동치류는 정확히 다섯이다. $c \ne 0$이 실수이고 $Q \in \operatorname{O}(2)$이면 $L$과 $cQL$의 유형은 같다.
:::

:::english
Give $\mathbb{R}^2$ the standard inner product and its norm. Lattices and $\mathbb{Z}$-bases are as in "Lattices in $\mathbb{R}^n$", the full point group $\operatorname{O}_L$ of $L$ as in "Translation Lattice and Point Group", $\operatorname{Rt}(\theta)$ as in "Plane Rigid Motions in Matrix Form", and $\mathrm{Cp}_2$ and $\mathrm{Dp}_m$ as in "Finite Rotation Groups of the Plane" and "Finite Subgroups of O(2) and E(2)". Square and hexagonal lattices are as in "Square and Hexagonal Lattices", and the rectangular and rhombic types with respect to a reflection matrix as in "The Two Types of Lattices Preserved by a Reflection". Let $L$ be a lattice in $\mathbb{R}^2$.

1. (**The full point group**) $\operatorname{O}_L$ is $\mathrm{Cp}_2$, or it is $\operatorname{Rt}(\alpha)\mathrm{Dp}_m\operatorname{Rt}(\alpha)^{-1}$ for some real number $\alpha$, where $m$ is one of $2$, $4$, $6$. In these four cases $\operatorname{O}_L$ has $2$, $4$, $8$, $12$ elements respectively, so exactly one of them holds.
2. (**Five types**) If $|\operatorname{O}_L| = 4$, there is a reflection matrix $M$ with $\operatorname{O}_L = \{I, -I, M, -M\}$, and the types of $L$ with respect to $M$ and with respect to $-M$ are the same. $L$ is exactly one of the following.

   | type | meaning |
   |---|---|
   | **oblique** | $\lvert\operatorname{O}_L\rvert = 2$ |
   | **rectangular** | $\lvert\operatorname{O}_L\rvert = 4$, rectangular type with respect to the reflections |
   | **rhombic** | $\lvert\operatorname{O}_L\rvert = 4$, rhombic type with respect to the reflections |
   | **square** | $\lvert\operatorname{O}_L\rvert = 8$ |
   | **hexagonal** | $\lvert\operatorname{O}_L\rvert = 12$ |

   $L$ is of square type exactly when it is a square lattice, and of hexagonal type exactly when it is a hexagonal lattice.
3. (**Reflections of square and hexagonal lattices**) Let $M \in \operatorname{O}_L$ be a reflection matrix, and let $a$ and $b$ be vectors generating, respectively, the lattice points fixed by $M$ and the lattice points whose sign is changed by $M$.
   - (i) If $L$ is a square lattice, then $\lVert a \rVert = \lVert b \rVert$. $L$ is of rectangular type with respect to two of the four reflection matrices in $\operatorname{O}_L$ and of rhombic type with respect to the other two.
   - (ii) If $L$ is a hexagonal lattice, then $\lVert a \rVert^2 = 3\lVert b \rVert^2$ or $\lVert b \rVert^2 = 3\lVert a \rVert^2$, and $L$ is of rhombic type with respect to all six reflection matrices.
4. (**Construction from two perpendicular vectors**) Let $a$, $b \in \mathbb{R}^2$ be nonzero with $\langle a, b \rangle = 0$.
   - (i) The lattice determined by $a, b$ is of square type if $\lVert a \rVert = \lVert b \rVert$ and of rectangular type otherwise.
   - (ii) The lattice determined by $\tfrac{1}{2}(a + b), \tfrac{1}{2}(a - b)$ is of square type if $\lVert a \rVert = \lVert b \rVert$, of hexagonal type if $\lVert a \rVert^2 = 3\lVert b \rVert^2$ or $\lVert b \rVert^2 = 3\lVert a \rVert^2$, and of rhombic type otherwise.
5. (**Exactly five kinds**) For lattices $L$ and $L'$ write $L \approx L'$ if there is an invertible $2 \times 2$ matrix $S$ with $SL = L'$ and $S\operatorname{O}_LS^{-1} = \operatorname{O}_{L'}$. Then $\approx$ is an equivalence relation on the lattices of the plane, and $L \approx L'$ exactly when $L$ and $L'$ have the same type. All five types occur, so there are exactly five equivalence classes. If $c \ne 0$ is a real number and $Q \in \operatorname{O}(2)$, then $L$ and $cQL$ have the same type.
:::

## 직관

평면의 격자는 두 벡터로 정해지고, 두 벡터를 조금씩 바꾸면 격자도 연속으로 변합니다. 그러니 "격자의 종류"가 유한하다는 말은 모양을 하나하나 구별하자는 뜻이 아닙니다. 대칭이 갑자기 늘어나는 순간을 경계로 삼자는 뜻입니다.

아무렇게나 고른 두 벡터의 격자는 180도 돌리는 것 말고는 대칭이 없습니다. 이것이 빗꼴입니다. 두 벡터를 수직으로 맞추면 거울이 둘 생깁니다. 길이를 같게 맞추어도 거울이 둘 생깁니다. 앞의 것이 직사각, 뒤의 것이 마름모입니다. 두 조건을 함께 맞추면 정사각이 되고, 길이를 같게 하고 사이의 각을 60도나 120도로 맞추면 육각이 됩니다. 더 갈 수 있는 곳이 없다는 것은 위수가 $1$, $2$, $3$, $4$, $6$뿐이라는 제한에서 나옵니다.

직사각과 마름모는 대칭의 개수가 같습니다. 전체 점군은 둘 다 원소가 넷이고 서로 켤레이기까지 합니다. 그런데도 둘을 나누는 까닭은, 점군이 격자를 움직이는 방식이 다르기 때문입니다. 직사각에서는 거울 방향과 수직 방향의 점들만으로 격자가 만들어지고, 마름모에서는 그렇지 않습니다.

이름과 달리 정사각 격자에는 직사각 꼴의 거울과 마름모 꼴의 거울이 함께 있습니다. 바둑판을 가로줄에 대고 접으면 앞의 것이고, 대각선에 대고 접으면 뒤의 것입니다.

:::figure{name="five-plane-lattice-types" alt="격자 여섯 개의 그림. 다섯은 빗꼴, 직사각 유형, 마름모 유형, 정사각 유형, 육각 유형의 본보기이고 반사축은 차례로 0, 2, 2, 4, 6개이다. 주황 테두리의 여섯째 칸은 b의 길이가 1.2, 사이의 각이 75도인 격자이고 빗꼴이다."}
주황 칸에서 길이가 $1$인 $a$는 그대로 두고 $b$의 길이와 사이의 각을 바꾸면, $a, b$가 정하는 격자의 유형과 반사축(점선)이 어떻게 달라지는지 볼 수 있습니다. 각이 $90^\circ$이거나 두 길이가 같을 때를 먼저 살펴보십시오. 나머지 다섯 칸은 유형마다 하나씩 고른 본보기입니다.
:::

## 증명

:::idea
$-I$가 언제나 있으므로 회전은 짝수 개이고, 결정학적 제한에서 $2$, $4$, $6$개이다. $4$개이면 정사각 격자, $6$개이면 육각 격자이고, $2$개일 때는 반사가 있는지, 있다면 어느 꼴인지만 남는다.
:::

:::hint[(4)]
만든 격자에는 이미 반사 $M$이 있다. 정사각 격자나 육각 격자였다면 (3)에 의해 $\lVert a \rVert$와 $\lVert b \rVert$는 어떤 비여야 하는가?
:::

:::hint[(5)]
같은 유형의 두 격자에서 같은 역할을 하는 $\mathbb{Z}$-기저를 골라 하나를 다른 하나로 보내라.
:::

:::proof
**1의 증명.** $m = |\operatorname{O}_L \cap \operatorname{SO}(2)|$라 하자. $\operatorname{O}_L$은 $L$을 보존하는 군이므로 $m$은 $1$, $2$, $3$, $4$, $6$ 가운데 하나이고 $\operatorname{O}_L \cap \operatorname{SO}(2) = \mathrm{Cp}_m$이다([[crystallographic-restriction|결정학적 제한]]의 (5)). $-I \in \operatorname{O}_L$이고([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (4)의 (i)) $-I$의 위수는 $2$이므로 $m$은 짝수이다.

$m = 4$이면 $\operatorname{Rt}(\pi/2) \in \operatorname{O}_L$이므로 $L$은 정사각 격자이고, $m = 6$이면 $\operatorname{Rt}(\pi/3) \in \operatorname{O}_L$이므로 $L$은 육각 격자이다. 이때 $\operatorname{O}_L$은 각각 $\operatorname{Rt}(\alpha)\mathrm{Dp}_4\operatorname{Rt}(\alpha)^{-1}$, $\operatorname{Rt}(\alpha)\mathrm{Dp}_6\operatorname{Rt}(\alpha)^{-1}$의 꼴이다([[square-and-hexagonal-lattices|정사각 격자와 육각 격자]]의 (2)–(4)). $m = 2$이면 [[crystallographic-restriction|결정학적 제한]]의 (5)에 의해 $\operatorname{O}_L$은 $\mathrm{Cp}_2$이거나 $\operatorname{Rt}(\alpha)\mathrm{Dp}_2\operatorname{Rt}(\alpha)^{-1}$의 꼴이다.

**2의 증명.** $|\operatorname{O}_L| = 4$이면 (1)에 의해 $\operatorname{O}_L = \operatorname{Rt}(\alpha)\{I, -I, \operatorname{Rf}(0), -\operatorname{Rf}(0)\}\operatorname{Rt}(\alpha)^{-1}$이므로 $M = \operatorname{Rf}(2\alpha)$로 두면 된다. 두 꼴이 같다는 것은 [[lattices-with-a-reflection|반사가 보존하는 격자의 두 꼴]]의 (4)이고, 직사각 꼴과 마름모 꼴 가운데 정확히 하나라는 것은 그 항목의 (2)이다. (1)과 합치면 표의 다섯 가운데 정확히 하나이다. 정사각 격자이면 $|\operatorname{O}_L| = 8$이고 육각 격자이면 $12$이다. 거꾸로는 1의 증명에서 $m = 4$, $m = 6$인 경우이다.

**3의 증명.** 먼저 두 가지를 적어 둔다. 첫째, $M$을 $-M$으로 바꾸면 $a$와 $b$가 서로 바뀌고 꼴은 그대로이다. 둘째, $Q \in \operatorname{O}_L$이고 $M$을 $QMQ^{-1}$로 바꾸면, $QL = L$이므로 $a$, $b$는 $Qa$, $Qb$로 바뀌고 꼴은 그대로이다([[lattices-with-a-reflection|반사가 보존하는 격자의 두 꼴]]의 (6)). 두 경우 모두 (i), (ii)의 길이 조건은 바뀌지 않는다. $v$가 $L$의 가장 짧은 벡터이고 $v$를 고정하는 반사행렬을 $N$이라 하자. $N \in \operatorname{O}_L$이다([[square-and-hexagonal-lattices|정사각 격자와 육각 격자]]의 (6)).

(i) $R = \operatorname{Rt}(\pi/2)$라 하자. [[square-and-hexagonal-lattices|정사각 격자와 육각 격자]]의 (3)에 의해 $\operatorname{O}_L$의 반사행렬은 $N$, $RN$, $R^2N = -N$, $R^3N = -RN$이다. $N$은 $kv + lRv$를 $kv - lRv$로 보내므로 $a = v$, $b = Rv$이고 직사각 꼴이다. $RN$은 $kv + lRv$를 $lv + kRv$로 보내므로 $a = v + Rv$, $b = v - Rv$이고 $\tfrac{1}{2}(a + b) = v \in L$이어서 마름모 꼴이다. 두 경우 모두 $\lVert a \rVert = \lVert b \rVert$이다. $-N$과 $-RN$에는 첫째 관찰을 쓴다.

(ii) $\rho = \operatorname{Rt}(\pi/3)$, $R = \rho^2$이라 하자. [[square-and-hexagonal-lattices|정사각 격자와 육각 격자]]의 (6)의 표에서 $N$은 $kv + lRv$를 $(k - l)v - lRv$로 보낸다. 이것이 $kv + lRv$와 같은 것은 정확히 $l = 0$일 때이므로 $a = v$이다. $-kv - lRv$와 같은 것은 정확히 $l = 2k$일 때이므로 $b = v + 2Rv$이다. $\lVert b \rVert^2 = (1 - 2 + 4)\lVert v \rVert^2 = 3\lVert a \rVert^2$이고 $\tfrac{1}{2}(a + b) = v + Rv \in L$이므로 마름모 꼴이다. $\operatorname{O}_L$의 반사행렬은 $\rho^jN$, $0 \le j \le 5$이다. 정수 $i$에서 $\rho^iN\rho^{-i} = \rho^{2i}N$이고 $\rho^3 = -I$이므로 $j$가 짝수이면 $\rho^jN$은 $N$의 켤레이고, $j$가 홀수이면 $\rho^jN = -\rho^{j+3}N$에서 $j + 3$이 짝수이다. 두 관찰에 의해 여섯 모두에서 결론이 성립한다.

**4의 증명.** 만든 격자 $L$을 보존하고 $a$를 고정하며 $b$의 부호를 바꾸는 반사행렬 $M$이 있고, (3)의 벡터는 바로 이 $a$, $b$이다. (i)의 격자는 $M$에 대하여 직사각 꼴이고 (ii)의 격자는 마름모 꼴이다([[lattices-with-a-reflection|반사가 보존하는 격자의 두 꼴]]의 (5)). $\operatorname{O}_L$에 반사행렬이 있으므로 빗꼴은 아니다. 따라서 $L$이 정사각 격자도 육각 격자도 아니면 $|\operatorname{O}_L| = 4$이고 유형은 $M$에 대한 꼴이 정한다.

(i) $\lVert a \rVert = \lVert b \rVert$이면 $b = \pm\operatorname{Rt}(\pi/2)a$이므로 $L$은 정사각 격자이다. $\lVert a \rVert \ne \lVert b \rVert$이면 (3)의 (i)에 의해 정사각 격자가 아니다. 육각 격자이면 (3)의 (ii)에 의해 $M$에 대하여 마름모 꼴이어야 하므로 육각 격자도 아니다.

(ii) $u = \tfrac{1}{2}(a + b)$, $v = \tfrac{1}{2}(a - b)$라 하면
$$
\begin{aligned}
\lVert u \rVert^2 = \lVert v \rVert^2 &= \tfrac{1}{4}(\lVert a \rVert^2 + \lVert b \rVert^2), \\
\langle u, v \rangle &= \tfrac{1}{4}(\lVert a \rVert^2 - \lVert b \rVert^2)
\end{aligned}
$$
이다. $\lVert a \rVert = \lVert b \rVert$이면 $u$, $v$는 길이가 같고 수직이므로 $v = \pm\operatorname{Rt}(\pi/2)u$이고 $L$은 정사각 격자이다. $\lVert b \rVert^2 = 3\lVert a \rVert^2$이면 $\lVert u \rVert^2 = \lVert a \rVert^2$이고 $\langle u, v \rangle = -\tfrac{1}{2}\lVert u \rVert^2$이다. $2\cos(2\pi/3) = -1$이므로([[crystallographic-restriction|결정학적 제한]]의 (1)) $\operatorname{Rt}(2\pi/3)u$와 $\operatorname{Rt}(-2\pi/3)u$는 길이가 $\lVert u \rVert$이고 $u$와의 내적이 $-\tfrac{1}{2}\lVert u \rVert^2$인 서로 다른 두 벡터이다. 그런 벡터는 $-\tfrac{1}{2}u$에 $u$와 수직이고 길이가 정해진 벡터를 더한 것이어서 둘뿐이므로 $v$는 둘 가운데 하나이다. $v = \operatorname{Rt}(2\pi/3)u$이거나 $u = \operatorname{Rt}(2\pi/3)v$이므로 $L$은 육각 격자이다. $\lVert a \rVert^2 = 3\lVert b \rVert^2$이면 $\langle u, -v \rangle = -\tfrac{1}{2}\lVert u \rVert^2$이고 $u$, $-v$도 $L$의 $\mathbb{Z}$-기저이므로 같은 까닭으로 육각 격자이다. 세 조건이 모두 거짓이면 (3)에 의해 $L$은 정사각 격자도 육각 격자도 아니다.

**5의 증명.** $S = I$, $S^{-1}$, 두 행렬의 곱을 쓰면 $\approx$는 동치관계이다.

$L \approx L'$이면 $|\operatorname{O}_L| = |\operatorname{O}_{L'}|$이다. 이것이 $4$이고 $M \in \operatorname{O}_L$이 반사행렬이면 $SMS^{-1}$은 행렬식이 $-1$인 $\operatorname{O}_{L'}$의 원소이므로 반사행렬이고, $L$의 $M$에 대한 꼴과 $L'$의 $SMS^{-1}$에 대한 꼴은 같다([[lattices-with-a-reflection|반사가 보존하는 격자의 두 꼴]]의 (6)). 따라서 유형이 같다.

거꾸로 유형이 같다고 하자. 빗꼴이면 $L$의 $\mathbb{Z}$-기저를 $L'$의 $\mathbb{Z}$-기저로 보내는 가역행렬 $S$를 잡는다. $SL = L'$이고 $S\{I, -I\}S^{-1} = \{I, -I\}$이다. 직사각 유형이나 마름모 유형이면 $M \in \operatorname{O}_L$과 $M' \in \operatorname{O}_{L'}$이 반사행렬일 때 $SL = L'$, $SMS^{-1} = M'$인 가역행렬 $S$가 있고([[lattices-with-a-reflection|같은 항목]]의 (6)) $S\{\pm I, \pm M\}S^{-1} = \{\pm I, \pm M'\}$이다. 정사각 유형이나 육각 유형이면 $L$, $L'$의 가장 짧은 벡터 $v$, $v'$을 잡는다. $c = \lVert v' \rVert/\lVert v \rVert$이고 $Q$가 $v$를 $c^{-1}v'$으로 보내는 회전행렬이면 $S = cQ$는 $v$를 $v'$으로 보내고 회전행렬 $R$과 교환되므로 $Rv$를 $Rv'$으로 보낸다. $R$을 $\operatorname{Rt}(\pi/2)$나 $\operatorname{Rt}(2\pi/3)$으로 잡으면 $\mathbb{Z}$-기저가 $\mathbb{Z}$-기저로 가므로 $SL = L'$이다. $\operatorname{O}_{SL} = Q\operatorname{O}_LQ^{-1} = S\operatorname{O}_LS^{-1}$이다([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (4)의 (ii)).

끝 문장은 $S = cQ$에 같은 식을 쓰면 $L \approx cQL$이라는 것이다.

다섯 유형이 모두 나타나는 것을 보인다. $a = (1, 0)$이고 $b$가 $(0, 1)$이거나 $(0, 2)$이면 (4)의 (i)에 의해 정사각 유형과 직사각 유형이 나온다. $b$가 $(0, \sqrt{3})$이거나 $(0, 2)$이면 (4)의 (ii)에 의해 육각 유형과 마름모 유형이 나온다. 빗꼴은 $p = (4, 0)$과 $q = (1, 3)$이 정하는 격자 $L$이다. 정수 $k$, $l$에서
$$
\lVert kp + lq \rVert^2 = (4k + l)^2 + 9l^2
$$
이다. $l = 0$이면 이 값은 $16k^2$이다. $l = \pm 1$이면 $4k + l$은 홀수이고, 값은 $4k + l = \pm 1$일 때 $10$, 아니면 $18$ 이상이다. $4k \pm 1$이 $\pm 1$인 것은 $k = 0$일 때뿐이다. $|l| \ge 2$이면 값은 $36$ 이상이다. 따라서 제곱한 길이가 $10$인 원소는 $\pm q$뿐이고 $16$인 원소는 $\pm p$뿐이다. $A \in \operatorname{O}_L$이면 $Aq = \pm q$, $Ap = \pm p$이고, $\langle Ap, Aq \rangle = \langle p, q \rangle = 4 \ne 0$이므로 두 부호는 같다. $p, q$는 기저이므로 $A = \pm I$이다.
:::

## 예시와 반례

:::example[마름모가 변해 가는 길]
길이가 $1$인 두 벡터 $u = (\cos\tau, \sin\tau)$, $v = (\cos\tau, -\sin\tau)$가 정하는 격자를 $0 < \tau < \pi/2$에서 봅시다. $a = u + v = (2\cos\tau, 0)$이고 $b = u - v = (0, 2\sin\tau)$입니다. (4)의 (ii)에 의해 $\tau = \pi/4$이면 정사각 유형, $\tau = \pi/6$이거나 $\tau = \pi/3$이면 육각 유형이고, 나머지 모든 $\tau$에서 마름모 유형입니다. 두 변의 사이의 각은 $2\tau$이므로 각이 90도, 60도, 120도인 순간에만 대칭이 늘어납니다.
:::

:::counterexample[칸의 모양으로 유형을 정할 수 없다]
$(1, 0)$과 $(1, 1)$이 정하는 격자는 두 변의 길이가 다르고 수직도 아닌 평행사변형을 칸으로 갖습니다. 그러나 $(0, 1) = (1, 1) - (1, 0)$이므로 이 격자는 $\mathbb{Z}^2$이고 정사각 유형입니다. 한 격자의 $\mathbb{Z}$-기저는 여럿이어서, 칸 하나의 모양만 보고 빗꼴이라고 할 수 없습니다. (2)의 정의는 기저를 고르지 않습니다.
:::

:::counterexample[전체 점군만으로는 다섯이 나뉘지 않는다]
$(1, 0)$, $(0, 2)$가 정하는 격자와 $(\tfrac{1}{2}, 1)$, $(\tfrac{1}{2}, -1)$이 정하는 격자를 봅시다. (4)에서 $a = (1, 0)$, $b = (0, 2)$인 경우이고 차례로 직사각 유형과 마름모 유형입니다. 두 격자의 전체 점군은 모두 $\mathrm{Dp}_2$로 같습니다. 행렬의 집합은 같은데 (5)의 뜻으로는 다른 종류입니다.
:::

## 확인 질문

:::check[평면의 격자를 보존하는 직교행렬 전체의 군이 $\mathrm{Cp}_4$일 수 있는가?]
없습니다. 회전 $\operatorname{Rt}(\pi/2)$가 격자를 보존하면 정사각 격자이므로 반사 넷도 격자를 보존합니다. 무늬의 점군은 전체 점군보다 작을 수 있으므로 $\mathrm{Cp}_4$일 수 있지만, 격자 자체는 언제나 반사를 갖습니다.
:::

:::check[$(3, 0)$과 $(1, 2)$가 정하는 격자의 유형은 무엇인가?]
빗꼴입니다. $\lVert k(3, 0) + l(1, 2) \rVert^2 = (3k + l)^2 + 4l^2$이고, 이 값이 $5$인 원소는 $\pm(1, 2)$뿐, $9$인 원소는 $\pm(3, 0)$뿐입니다. 격자를 보존하는 직교행렬은 두 벡터를 각각 자기 자신이나 부호를 바꾼 것으로 보내고, 두 벡터의 내적이 $3$으로 $0$이 아니므로 두 부호가 같습니다. 그래서 $\pm I$뿐입니다.
:::
