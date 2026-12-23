---
title: 세잎매듭의 군
title_en: The Trefoil Group
aliases: [세잎매듭군, 세잎매듭의 매듭군, xyx = yxy 군, trefoil knot group, group of the trefoil]
kind: theorem
field: low-dimensional-topology
msc: ["57K10", "20F05"]
level: undergrad
summary: 오른손 세잎매듭 다이어그램의 군은 생성원 x, y와 관계 xyx = yxy 하나로 정한 군이고, a^2 = b^3 으로 정한 군과 동형이다. 중심과 중심으로 나눈 몫군을 구하고, 정수 성분이고 행렬식이 1인 2 × 2 행렬의 군으로 가는 전사 준동형을 만든다. 군만으로도 세잎매듭이 풀리지 않음을 알 수 있다.
requires: [function, function-composition, injective-surjective-bijective, group, power-in-a-group, order-of-an-element, number-groups, group-homomorphism, group-isomorphism, homomorphism-kernel-and-image, homomorphism-through-a-quotient, quotient-group, subgroup-examples, subgroup-generated-by-a-subset, symmetric-group, group-presentation, free-product-of-groups, modular-group-is-a-free-product, two-generator-one-relator-torus-groups, link-diagram, link-diagram-examples, equivalence-of-link-diagrams, mirror-reverse-crossing-change, quandle, quandle-coloring, group-of-a-link-diagram, group-is-invariant, abelianization-of-link-group]
proof: full
sources:
  - ref: mustapha-torus-knot-group
    loc: "Example 3.3.4, p. 30"
    checked: original
    note: "출처는 비르팅거 표시에서 세잎매듭의 군이 ⟨a_1, a_2, a_3 | a_1a_2 = a_3a_1, a_2a_3 = a_1a_2, a_3a_1 = a_2a_3⟩ 이라 하고, a_3 을 지워 ⟨a_1, a_2 | a_2a_1a_2 = a_1a_2a_1⟩ 을 얻은 뒤 b = a_2a_1, a = a_1b 로 바꾸어 ⟨a, b | b^3 = a^2⟩ 을 얻는다. (1), (2)가 같은 길이다. 이 항목은 이 강의의 다이어그램에서 정한 군으로 같은 계산을 하고, 표시를 고치는 대신 색칠과 군의 판정으로 동형을 확인한다."
  - ref: goussarov-polyak-viro-virtual-knots
    loc: "Figure 7과 그 다음 문단, p. 6"
    checked: original
    note: "출처는 위 군이 세잎매듭의 군과 동형이고 아래 군이 ℤ 인 가상 매듭을 위 군과 아래 군이 다른 예로 든다. 두 군이 다르다는 것은 (4)에서 나온다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$T$를 [[link-diagram-examples|오른손 세잎매듭]]의 다이어그램 O1+ U2+ O3+ U1+ O2+ U3+이라 하자. $\operatorname{KG}(D)$와 $\xi_D$는 [[group-of-a-link-diagram|다이어그램의 군]], 거울상 $T^-$와 뒤집은 $T^{\mathsf r}$은 [[mirror-reverse-crossing-change|거울상, 뒤집기, 교차점 바꾸기]], $\sim$은 [[equivalence-of-link-diagrams|다이어그램의 동치]]의 것이다. $\bigcirc$는 [[link-diagram|연환 다이어그램]]의 것이다. 군 $G_{2,3} = \langle a, b \mid a^2 = b^3 \rangle$은 [[two-generator-one-relator-torus-groups|관계 a^p = b^q 하나로 정한 군]]의 것, $SL_2(\mathbb{Z})$와 그 부분군 $E = \{I_2, -I_2\}$는 [[modular-group-is-a-free-product|모듈러 군은 자유곱]]의 것이고, 중심 $Z(G)$는 [[subgroup-examples|부분군의 예와 교집합]]의 (5)의 것이다. $\operatorname{KG}(T)$에서 $x = \xi_T(1_o)$, $y = \xi_T(3_o)$라 하자.

1. (표시) $xyx = yxy$이고, 변의 생성원은 다음과 같다.

   | 변 | $\xi_T$의 값 |
   |---|---|
   | $3_u$, $1_o$ | $x$ |
   | $2_u$, $3_o$ | $y$ |
   | $1_u$, $2_o$ | $x^{-1}yx = yxy^{-1}$ |

   생성원 $\mathsf{x}$, $\mathsf{y}$에 대하여 $\overline{\mathsf{x}}$를 $x$로, $\overline{\mathsf{y}}$를 $y$로 보내는 동형사상 $\langle \mathsf{x}, \mathsf{y} \mid \mathsf{x}\mathsf{y}\mathsf{x} = \mathsf{y}\mathsf{x}\mathsf{y} \rangle \to \operatorname{KG}(T)$가 꼭 하나 있다.
2. (두 거듭제곱) $\overline{a}$를 $xyx$로, $\overline{b}$를 $xy$로 보내는 동형사상 $G_{2,3} \to \operatorname{KG}(T)$가 꼭 하나 있다. 그 역은 $x$를 $\overline{b}^{\,-1}\overline{a}$로, $y$를 $\overline{a}^{\,-1}\overline{b}^{\,2}$으로 보낸다.
3. (중심) $z = (xyx)^2 = (xy)^3$이라 하면 $Z(\operatorname{KG}(T)) = \langle z \rangle$이고, 이것은 무한 순환군이다. 몫군 $\operatorname{KG}(T)/\langle z \rangle$는 [[free-product-of-groups|자유곱]] $\mathbb{Z}_2 \amalg \mathbb{Z}_3$과 동형이고 모듈러 군 $SL_2(\mathbb{Z})/E$와도 동형이다.
4. (풀리지 않는다) $\operatorname{KG}(T)$는 아벨군이 아니다. 따라서 $T$, $T^-$, $T^{\mathsf r}$은 모두 $\bigcirc$와 동치가 아니다.
5. (행렬로 보내기) 다음 등식을 만족하는 준동형 $\rho : \operatorname{KG}(T) \to SL_2(\mathbb{Z})$가 꼭 하나 있다.
   $$
   \begin{aligned}
   \rho(x) &= \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}, \\
   \rho(y) &= \begin{pmatrix} 1 & 0 \\ -1 & 1 \end{pmatrix}
   \end{aligned}
   $$
   $\rho$는 전사이고 $\operatorname{Ker} \rho = \langle z^2 \rangle$이다.
:::

:::english
Let $T$ be the diagram O1+ U2+ O3+ U1+ O2+ U3+ of the right-handed trefoil. $\operatorname{KG}(D)$ and $\xi_D$ are as in the entry on the group of a link diagram, the mirror image $T^-$ and the reverse $T^{\mathsf r}$ as in the entry on mirror images, reverses and crossing changes, and $\sim$ as in the entry on equivalence of link diagrams. $\bigcirc$ is as in the entry on link diagrams. The group $G_{2,3} = \langle a, b \mid a^2 = b^3 \rangle$ is as in the entry on the group with the single relation a^p = b^q, $SL_2(\mathbb{Z})$ and its subgroup $E = \{I_2, -I_2\}$ are as in the entry on the modular group as a free product, and the center $Z(G)$ is as in (5) of the entry on examples of subgroups. In $\operatorname{KG}(T)$ let $x = \xi_T(1_o)$ and $y = \xi_T(3_o)$.

1. (Presentation) We have $xyx = yxy$, and the generators of the edges are as follows.

   | edges | value of $\xi_T$ |
   |---|---|
   | $3_u$, $1_o$ | $x$ |
   | $2_u$, $3_o$ | $y$ |
   | $1_u$, $2_o$ | $x^{-1}yx = yxy^{-1}$ |

   For generators $\mathsf{x}$, $\mathsf{y}$ there is exactly one isomorphism $\langle \mathsf{x}, \mathsf{y} \mid \mathsf{x}\mathsf{y}\mathsf{x} = \mathsf{y}\mathsf{x}\mathsf{y} \rangle \to \operatorname{KG}(T)$ sending $\overline{\mathsf{x}}$ to $x$ and $\overline{\mathsf{y}}$ to $y$.
2. (Two powers) There is exactly one isomorphism $G_{2,3} \to \operatorname{KG}(T)$ sending $\overline{a}$ to $xyx$ and $\overline{b}$ to $xy$. Its inverse sends $x$ to $\overline{b}^{\,-1}\overline{a}$ and $y$ to $\overline{a}^{\,-1}\overline{b}^{\,2}$.
3. (Center) If $z = (xyx)^2 = (xy)^3$, then $Z(\operatorname{KG}(T)) = \langle z \rangle$, and this is an infinite cyclic group. The quotient $\operatorname{KG}(T)/\langle z \rangle$ is isomorphic to the free product $\mathbb{Z}_2 \amalg \mathbb{Z}_3$ and also to the modular group $SL_2(\mathbb{Z})/E$.
4. (It cannot be untied) $\operatorname{KG}(T)$ is not abelian. Hence none of $T$, $T^-$, $T^{\mathsf r}$ is equivalent to $\bigcirc$.
5. (Sending it to matrices) There is exactly one homomorphism $\rho : \operatorname{KG}(T) \to SL_2(\mathbb{Z})$ satisfying the following equations.
   $$
   \begin{aligned}
   \rho(x) &= \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}, \\
   \rho(y) &= \begin{pmatrix} 1 & 0 \\ -1 & 1 \end{pmatrix}
   \end{aligned}
   $$
   $\rho$ is surjective and $\operatorname{Ker} \rho = \langle z^2 \rangle$.
:::

## 직관

세잎매듭에는 교차점이 셋이고 호도 셋입니다. 호 하나의 생성원은 나머지 둘의 켤레로 적히므로 지울 수 있고, 두 문자 $x$, $y$가 남습니다. 남은 교차점 둘의 관계는 모두 $xyx = yxy$로 바뀝니다. 이웃한 두 문자를 번갈아 셋 곱하면 어느 문자로 시작해도 같다는 말입니다.

이 관계만 보아서는 군이 아벨군인지조차 바로 알기 어렵습니다. 문자를 바꾸어 봅시다. $a = xyx$, $b = xy$라 하면 $a^2 = (xyx)(yxy)$이고 $b^3 = (xy)(xy)(xy)$인데, 두 곱은 글자 그대로 $xyxyxy$로 같습니다. 그래서 군이 $a^2 = b^3$으로 정한 군이 되고, 앞 항목에서 구한 중심과 몫군을 그대로 옮겨 올 수 있습니다. 중심으로 나누면 원소가 둘인 군과 셋인 군의 자유곱, 곧 모듈러 군입니다.

색칠의 수로도 세잎매듭이 풀리지 않음을 보였습니다. 군으로 하는 증명은 결론이 같지만 더 많은 것을 알려 줍니다. (5)는 이 군의 원소를 눈에 보이는 정수 행렬로 바꾸어 계산하게 해 줍니다. 행렬로 옮길 때 항등행렬이 되는 원소는 중심에 있는 $z^2$의 거듭제곱뿐입니다.

## 증명

:::idea
(1)은 $T$를 아무 군 $G$로 칠하는 색칠이 $aba = bab$인 쌍 $(a, b)$와 하나씩 대응함을 보이고 다이어그램의 군의 (7)로 표시를 읽는다. 나머지는 $a^2 = b^3$으로 정한 군에 관하여 이미 증명한 것을 옮긴 것이다.
:::

:::hint
호마다 한 색이므로 세 색 $a$, $b$, $c$만 있으면 됩니다. 교차점 1의 조건으로 $c$를 $a$, $b$로 적고 나머지 두 조건에 넣어 보세요.
:::

:::hint
(5)의 핵을 구할 때는 $\rho$ 다음에 $E$로 나눈 준동형의 핵을 먼저 구하세요. 그 안에서 값이 $I_2$인 것만 고르면 됩니다.
:::

:::proof
**(1)** $T$에서 $3_u$ 다음이 $1_o$, $1_o$ 다음이 $2_u$, $2_u$ 다음이 $3_o$, $3_o$ 다음이 $1_u$, $1_u$ 다음이 $2_o$, $2_o$ 다음이 $3_u$이다. $G$가 군이고 $\lambda : E_T \to G$가 함수라 하자. (위 가닥)의 조건은 $\lambda(3_u) = \lambda(1_o)$, $\lambda(2_u) = \lambda(3_o)$, $\lambda(1_u) = \lambda(2_o)$이다. 이 값을 차례로 $a$, $b$, $c$라 하자. 부호가 모두 $1$이므로 교차점 1, 2, 3의 (아래 가닥)의 조건은 차례로
$$
\begin{gathered}
c = a^{-1}ba, \\
b = c^{-1}ac, \quad a = b^{-1}cb
\end{gathered}
$$
이다. 첫 식이 성립하면 둘째 식 $cb = ac$는 $a^{-1}bab = ba$, 곧 $bab = aba$와 같다. 셋째 식 $ba = cb$는 $ba = a^{-1}bab$이므로 역시 $aba = bab$와 같다. 따라서 $\operatorname{Conj}(G)$-색칠은 $aba = bab$인 쌍 $(a, b) \in G \times G$와 하나씩 대응하고, 색은 $a$, $b$, $a^{-1}ba$이다.

다이어그램의 군의 7을 $u(\mathsf{x}) = 1_o$, $u(\mathsf{y}) = 3_o$로 쓰면 진술의 동형사상을 얻는다. $xyx = yxy$와 표는 $\xi_T$가 색칠이라는 것에서 나오고, $yx = x^{-1}yxy$이므로 $x^{-1}yx = yxy^{-1}$이다.

**(2)** 관계 $a^p = b^q$ 하나로 정한 군의 7의 동형사상과 그 역을 (1)의 동형사상과 이어서 한 것이다. $\overline{a}$, $\overline{b}$가 $G_{2,3}$을 생성하므로 하나뿐이다.

**(3)** (2)의 동형사상은 $\overline{a}^{\,2} = \overline{b}^{\,3}$을 $z$로 보낸다. 같은 항목의 4에 의해 중심은 $\langle z \rangle$이고 무한 순환군이며, 3에 의해 몫군은 $\mathbb{Z}_2 \amalg \mathbb{Z}_3$과 동형이다. 모듈러 군은 자유곱의 4에 의해 이것은 $SL_2(\mathbb{Z})/E$와 동형이다.

**(4)** 같은 항목의 4에 의해 $G_{2,3}$은 아벨군이 아니므로 $\operatorname{KG}(T)$도 아벨군이 아니다. [[group-is-invariant|군은 불변량이다]]의 3에 의해 $\operatorname{KG}(T^-)$와 $\operatorname{KG}(T^{\mathsf r})$은 $\operatorname{KG}(T)$와 동형이다. $\operatorname{KG}(\bigcirc) \cong \mathbb{Z}$는 아벨군이므로 같은 항목의 2에 의해 셋 모두 $\bigcirc$와 동치가 아니다.

**(5)** $X = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, $Y = \begin{pmatrix} 1 & 0 \\ -1 & 1 \end{pmatrix}$이라 하면
$$
\begin{aligned}
XY &= \begin{pmatrix} 0 & 1 \\ -1 & 1 \end{pmatrix}, \\
XYX &= \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} = YXY
\end{aligned}
$$
이다. 따라서 (1)과 생성원과 관계로 정한 군의 3에 의해 $\rho$가 꼭 하나 있다. $Y^{-1} = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$이므로 모듈러 군은 자유곱의 3에 의해 $X$와 $Y$는 $SL_2(\mathbb{Z})$를 생성하고, $\rho$는 전사이다.

$M$, $N$을 모듈러 군은 자유곱의 두 행렬이라 하자. $XYX = M^{-1}$이고, $N^{-1} = \begin{pmatrix} 0 & 1 \\ -1 & 1 \end{pmatrix}$이므로 $XY = N^{-1}$이다. $\pi : SL_2(\mathbb{Z}) \to SL_2(\mathbb{Z})/E$가 표준 준동형일 때 $f = \pi \circ \rho$의 핵을 구하자. $M^2 = N^3 = -I_2$이므로 $f(xyx) = M^{-1}E = ME$, $f(xy) = N^{-1}E$이다. $\mathbb{Z}_2 \amalg \mathbb{Z}_3$의 원소 $s$, $t$를 모듈러 군은 자유곱의 것이라 하자. (3)의 첫 동형사상과 그 항목의 4의 동형사상 $\Phi$를 이어서 한 것을 $\theta : \operatorname{KG}(T)/\langle z \rangle \to SL_2(\mathbb{Z})/E$라 하면 $\theta(xyx\langle z \rangle) = \Phi(s) = ME$, $\theta(xy\langle z \rangle) = \Phi(t) = NE$이다. $\mathbb{Z}_3$에서 $[1]$을 $[-1]$로 보내는 함수는 동형사상이므로, 자유곱의 6에 의해 $s$를 $s$로, $t$를 $t^{-1}$로 보내는 $\mathbb{Z}_2 \amalg \mathbb{Z}_3$에서 자기 자신으로의 동형사상이 있다. 이것을 $\Phi$ 앞에 끼워 넣은 동형사상 $\theta' : \operatorname{KG}(T)/\langle z \rangle \to SL_2(\mathbb{Z})/E$는 $xyx\langle z \rangle$를 $ME$로, $xy\langle z \rangle$를 $N^{-1}E$로 보낸다. $xyx$와 $xy$는 $\operatorname{KG}(T)$를 생성하므로 모든 $g$에서 $f(g) = \theta'(g\langle z \rangle)$이고, 따라서 $\operatorname{Ker} f = \langle z \rangle$이다.

$\operatorname{Ker} \rho \subseteq \operatorname{Ker} f = \langle z \rangle$이고 $\rho(z) = M^{-2} = -I_2$이므로, $\rho(z^m) = (-I_2)^m = I_2$인 것은 $m$이 짝수일 때이다. 따라서 $\operatorname{Ker} \rho = \langle z^2 \rangle$이다.
:::

## 예시와 반례

:::example[대칭군으로 보내기]
[[symmetric-group|대칭군]] $S_3$에서 $a = (1\ 2)$, $b = (2\ 3)$이면 $aba = (1\ 3) = bab$입니다. 그러므로 $x$를 $(1\ 2)$로, $y$를 $(2\ 3)$으로 보내는 준동형 $\operatorname{KG}(T) \to S_3$이 있습니다. 호환 둘이 $S_3$을 생성하므로 전사입니다. 호 셋의 색은 서로 다른 세 호환이고, 이것이 세잎매듭을 세 색으로 칠한 것입니다. 이 준동형 하나만으로도 $\operatorname{KG}(T)$가 아벨군이 아님을 알 수 있습니다.
:::

:::example[행렬로 셈해 보기]
$xy^{-1}$은 항등원인가요? $\rho(x)\rho(y)^{-1} = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$이므로 아닙니다. 이 원소는 [[abelianization-of-link-group|아벨화]]에서는 $1 - 1 = 0$으로 사라집니다. 아벨화로 보이지 않는 원소를 행렬은 봅니다.
:::

:::counterexample[행렬로 옮겼을 때 사라지는 원소]
$z^2 = (xy)^6$은 $\rho$에서 $I_2$가 되지만, (3)에 의해 $z$의 위수가 무한하므로 항등원이 아닙니다. $h_T(z^2) = 12$라는 것으로도 알 수 있습니다. 그러므로 $\operatorname{KG}(T)$의 원소가 항등원인지를 $\rho$ 하나로 판정할 수는 없습니다.
:::

## 확인 질문

:::check[세잎매듭과 거울상]
(4)로 오른손 세잎매듭의 다이어그램과 그 거울상이 동치가 아님을 알 수 있나요?

**답.** 알 수 없습니다. 두 군은 동형이므로 군으로는 둘을 가르지 못합니다. 동치인지 아닌지는 다른 불변량으로 물어야 합니다.
:::

:::check[같은 값을 갖는 두 거듭제곱]
$(xyx)^2 = (xy)^3$을 관계 $xyx = yxy$를 써서 직접 확인해 보세요.

**답.** $(xyx)(xyx) = (xyx)(yxy) = xyxyxy = (xy)^3$입니다. 관계는 뒤의 $xyx$를 $yxy$로 바꿀 때 한 번 썼습니다.
:::

:::check[$x$와 $z$가 교환되는 것]
$z$가 중심의 원소라는 것을 $x$에 대하여 직접 확인해 보세요.

**답.** $x(xyx) = x(yxy) = (xyx)y$이고 $y(xyx) = (yxy)x = (xyx)x$입니다. $x$나 $y$가 $xyx$를 왼쪽에서 오른쪽으로 건너가면 서로 바뀐다는 말입니다. 두 번 건너가면 제자리로 돌아오므로 $x(xyx)^2 = (xyx)y(xyx) = (xyx)^2x$입니다.
:::
