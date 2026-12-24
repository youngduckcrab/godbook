---
title: 반사로 보는 모듈러 군
title_en: The Modular Group and Reflections
aliases: [모듈러 군과 반사, 기본 영역의 반쪽, extended modular group, reflections and the modular group]
kind: theorem
field: geometry
msc: ["20H10", "11F06", "51M10"]
level: undergrad
summary: "SL₂(ℤ) 의 기본 영역을 허수축으로 자른 오른쪽 반쪽은 세 쌍곡 직선에 대한 거울 반평면 열의 닫힌 방이다. 그 반사군의 표시를 구하고, 방향을 보존하는 원소 전체가 정수 행렬이 주는 함수 전체와 같으며 모듈러 군과 동형임을 증명한다. 타일의 넓이, 안정자, 기본 영역 안의 동치인 점을 반사군으로 다시 읽는다."
requires: [complex-conjugate, special-linear-group, moebius-action-on-upper-half-plane, modular-group-is-a-free-product, free-product-of-groups, two-generators-of-sl2z, fundamental-domain-of-sl2z, equivalent-points-in-fundamental-domain, orbit-of-an-action, stabilizer-and-fixed-points, subgroup-generated-by-a-subset, group-isomorphism, first-isomorphism-theorem, lagrange-theorem, group-presentation, half-plane-automorphisms, hyperbolic-line, isometries-of-the-half-plane, hyperbolic-reflection, hyperbolic-angle, sides-of-a-hyperbolic-line, hyperbolic-area, area-of-a-hyperbolic-triangle, area-of-the-fundamental-domain-of-sl2z, discrete-group-of-hyperbolic-isometries, dirichlet-domain-examples, areas-of-tiles-of-a-discrete-group, two-hyperbolic-reflections, reflection-polygon, reflection-group-presentation, tiling-by-a-reflection-polygon, hyperbolic-triangle-groups]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "3.1.3 Discrete groups, Example 3.1.12, p.76; 3.3.1 Triangles, p.84; 3.4.1 Fundamental and Dirichlet domains, Figure 3.15, Exercise 3.4.3, p.90; 3.4.6 Coxeter polyhedra, p.93; 3.6.4 Hyperbolic, flat, and elliptic orbifolds, Example 3.6.16, p.105, Figure 3.22, p.106"
    checked: original
    note: "출처는 이상점 하나를 꼭짓점으로 갖는 삼각형이 정수 행렬의 군의 'fundamental domain' 임을 보이는 일을 연습문제로 둔다. 이 항목의 (5)에서 𝐅 가 Γ⁺-조각이라는 것이 이에 해당한다. 출처의 Example 3.1.12 는 이 군을 'modular group' 이라 부르고 −1/z 가 i 를 고정하는 것을 적는다. 3.3.1절은 ∞ 를 허락한 세 수 (a, b, c) 마다 각이 π/a, π/b, π/c 인 삼각형을 되풀이해 비추는 타일 깔기를 말하고, 본문의 (2, 3, ∞) 는 이 표기를 따른 것이다. 반사군으로 보는 것은 출처의 'Coxeter polyhedra' 절(3.4.6)의 일반론을 이상점이 있는 삼각형에 쓴 것이다. Figure 3.22 는 정수 행렬의 군으로 나눈 몫을 각이 π/3, π/2, 0 인 삼각형의 변을 따라 거울상을 붙여 얻는다. 이 삼각형이 𝐅⁺ 이고, 위수 2 와 3 의 점 둘이 (6)의 i 와 ρ + 1 에 해당한다."
  - ref: cohen-introduction-modular-forms
    loc: "3.2 Basic Results, Proposition 3.8, p.13; 6.1 Types of Subgroups, Exercise 6.1, p.42"
    checked: original
    note: "Proposition 3.8 은 정수 행렬의 군이 S, T 로 생성되고 관계가 S² = −I, (ST)³ = −I 로 생성된다고 증명 없이 적는다. (4)의 표시는 이것을 {I₂, −I₂} 로 나눈 꼴이다. Exercise 6.1 의 π/3 이 (5)의 𝐅 의 넓이이다."
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/Modular.lean:679 (cases_of_mem_fd_smul_mem_fd), 706 (stabilizer_of_ne), 722 (stabilizer_I), 732 (stabilizer_ρ)"
    checked: original
    note: "𝐅 의 점을 𝐅 로 옮기는 정수 행렬과 𝐅 의 점의 안정자를 행렬 계산으로 분류한다. (6)과 (7)에서 방향을 보존하는 원소에 대한 부분과 겹친다. 이 항목은 반사군의 타일 깔기에서 얻는다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "4절 The van Kampen theorem, Example 4.2, p. 10"
    checked: original
    note: "위수가 2 와 3 인 두 순환군의 자유곱이 PSL(2, Z) 라고 증명 없이 적는다. (4)의 표시 ⟨a, b | a² = 1, b³ = 1⟩ 가 이 자유곱의 것이다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-24
---

:::statement
거울 반평면 열, 만나는 쌍과 $m_{i,j}$, 떨어진 쌍, 닫힌 방은 [[reflection-polygon|거울 반평면 열과 반사 다각형]], 반사군과 $\Gamma^{+}$는 [[reflection-group-presentation|반사군의 표시와 겹치지 않는 조각]], 타일은 [[tiling-by-a-reflection-polygon|반사 다각형의 타일 깔기]]의 것이다. 군 $\operatorname{Isom}(\mathfrak{H})$와 $h_A$, $\overline{h}_M$은 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]], 행렬 $S$, $T$는 [[two-generators-of-sl2z|SL₂(ℤ) 의 두 행렬 S, T 와 아랫줄]], 군 $SL_2(\mathbb{Z})$와 모듈러 군, 행렬 $M$, $N$과 $E = \{I_2, -I_2\}$는 [[modular-group-is-a-free-product|모듈러 군은 자유곱이다]], 기본 영역 $\mathbf{F}$는 [[fundamental-domain-of-sl2z|SL₂(ℤ) 의 기본 영역]], 점 $\rho = \exp(2\pi i/3)$과 자연수 $e_z$는 [[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]]의 것이다. 이상점 $[1 : 0]$은 [[hyperbolic-line|쌍곡 직선]], $\operatorname{Fill}$은 [[area-of-a-hyperbolic-triangle|쌍곡 삼각형의 넓이]], $\Gamma$-조각은 [[areas-of-tiles-of-a-discrete-group|같은 군의 두 조각은 넓이가 같다]], 쌍곡 넓이는 [[hyperbolic-area|쌍곡 넓이]]의 것이다. $\operatorname{Isom}(\mathfrak{H})$의 항등함수를 $1$로, 합성을 곱으로 쓴다.

$$
\begin{aligned}
A_1 &= \{z \in \mathfrak{H} : \operatorname{Re} z > 0\}, \\
A_2 &= \{z \in \mathfrak{H} : \operatorname{Re} z < \tfrac{1}{2}\}, \\
A_3 &= \{z \in \mathfrak{H} : |z| > 1\}
\end{aligned}
$$
이라 하고, $A_i$의 경계 직선을 $L_i$, $s_i = \operatorname{Ref}_{L_i}$라 하자. 또
$$
\begin{aligned}
\mathbf{F}^{+} &= \{z \in \mathbf{F} : \operatorname{Re} z \ge 0\}, \\
\Gamma &= \langle \{s_1, s_2, s_3\} \rangle
\end{aligned}
$$
로 둔다.

다음이 성립한다.

1. (**닫힌 방**) $A_1$, $A_2$, $A_3$은 거울 반평면 열이다. $1$과 $3$은 $i$에서 만나는 쌍이고 $m_{1,3} = 2$, $2$와 $3$은 $\rho + 1$에서 만나는 쌍이고 $m_{2,3} = 3$이며, $1$과 $2$는 떨어진 쌍이다. 닫힌 방은 $\mathbf{F}^{+}$이고 콤팩트가 아니다. $\mathfrak{H}$의 모든 점 $z$에서
   $$
   \begin{gathered}
   s_1(z) = -\overline{z}, \quad s_2(z) = 1 - \overline{z}, \\
   s_3(z) = \frac{1}{\overline{z}}
   \end{gathered}
   $$
   이고 $\mathbf{F} = \mathbf{F}^{+} \cup s_1\mathbf{F}^{+}$이다.
2. (**정수 행렬의 군**)
   $$
   \begin{gathered}
   s_1s_3 = h_S, \quad s_2s_1 = h_T, \\
   \Gamma^{+} = \{h_A : A \in SL_2(\mathbb{Z})\}
   \end{gathered}
   $$
   이다. $\Gamma$의 원소 가운데 $\overline{h}_K$ 꼴인 것은 성분이 정수이고 행렬식이 $-1$인 $2 \times 2$ 행렬 $K$에 대한 $\overline{h}_K$ 전부이다.
3. (**표시**) $a_1$, $a_2$, $a_3$이 서로 다른 글자일 때, $\Gamma$는 $a_i$에서 $s_i$를 값으로 하는 함수로 표시
   $$
   \begin{aligned}
   \langle a_1, a_2, a_3 \mid{} &a_1^2 = 1,\ a_2^2 = 1, \\
   &a_3^2 = 1,\ (a_1a_3)^2 = 1, \\
   &(a_2a_3)^3 = 1 \rangle
   \end{aligned}
   $$
   을 갖는다.
4. (**모듈러 군**) $AE$를 $h_A$로 보내는 함수는 모듈러 군 $SL_2(\mathbb{Z})/E$에서 $\Gamma^{+}$로의 동형사상이다. 이 동형사상은 $ME$를 $s_1s_3$으로, $NE$를 $s_2s_3$으로 보낸다. 따라서 $a \ne b$이면 $\Gamma^{+}$는 $a$에서 $s_1s_3$, $b$에서 $s_2s_3$을 값으로 하는 함수로 표시 $\langle a, b \mid a^2 = 1,\ b^3 = 1 \rangle$을 갖는다. $s_1s_3$은 $i$를, $s_2s_3$은 $\rho + 1$을 고정한다.
5. (**넓이**) $\mathbf{F}^{+} = \operatorname{Fill}(\rho + 1, i, [1 : 0])$은 $\Gamma$-조각이고 $\mathbf{F}$는 $\Gamma^{+}$-조각이며
   $$
   \begin{aligned}
   &\operatorname{area}_{\mathfrak{H}}(\mathbf{F}^{+}) \\
   &\quad = \Bigl(1 - \frac{1}{2} - \frac{1}{3}\Bigr)\pi = \frac{\pi}{6}, \\
   &\operatorname{area}_{\mathfrak{H}}(\mathbf{F}) \\
   &\quad = [\Gamma : \Gamma^{+}] \cdot \frac{\pi}{6} = \frac{\pi}{3}
   \end{aligned}
   $$
   이다.
6. (**궤도와 안정자**) $\Gamma$의 모든 궤도는 $\mathbf{F}^{+}$와 정확히 한 점에서 만난다. $x \in \mathbf{F}^{+}$이면 $\Gamma_x \cap \Gamma^{+}$의 원소는 $e_x$개이다. $x$가 $L_1$, $L_2$, $L_3$ 가운데 하나에라도 들면 $\Gamma_x$의 원소는 $2e_x$개이고, 어디에도 들지 않으면 $\Gamma_x = \{1\}$이다. 곧 $x$를 원소로 갖는 타일은 $x = i$이면 $4$개, $x = \rho + 1$이면 $6$개, $\mathbf{F}^{+}$의 그 밖의 경계점이면 $2$개, 내부의 점이면 $1$개이다.
7. (**$\mathbf{F}$ 안의 동치인 점**) $z$, $w \in \mathbf{F}$이고 $z \ne w$라 하자. $z$와 $w$가 $\Gamma$의 한 궤도에 드는 것은 정확히 $w = -\overline{z}$일 때이고, $SL_2(\mathbb{Z})$-동치인 것은 정확히 $w = -\overline{z}$이면서 $|\operatorname{Re} z| = \tfrac{1}{2}$이거나 $|z| = 1$일 때이다.
8. (**쌍곡 삼각형군과의 관계**) $r$가 $7$ 이상인 정수라 하자. $s_1$을 $b$로, $s_2$를 $a$로, $s_3$을 $c$로 보내는 $\Gamma$에서 [[hyperbolic-triangle-groups|쌍곡 삼각형군]] $\operatorname{TriGrp}(2, 3, r)$로의 준동형이 정확히 하나 있고, 이 준동형은 전사이다. 여기서 $a$, $b$, $c$는 쌍곡 삼각형군의 정의에서 쓴 세 반사이다.

책에서는 $\Gamma$를 $(2, 3, \infty)$ 삼각형군이라 부르기도 한다. 이 사이트에서 이 말은 이름일 뿐이고, 기호 $\operatorname{TriGrp}$에는 정수만 쓴다.
:::

:::english
Mirror half-plane sequences, meeting pairs with $m_{i,j}$, separated pairs, closed chambers, reflection groups with $\Gamma^{+}$, and tiles are those of their entries, as are $\operatorname{Isom}(\mathfrak{H})$, $h_A$ and $\overline{h}_M$, the matrices $S$ and $T$, the group $SL_2(\mathbb{Z})$ and the modular group, the matrices $M$ and $N$ with $E = \{I_2, -I_2\}$, the fundamental domain $\mathbf{F}$, the point $\rho = \exp(2\pi i/3)$ and the natural number $e_z$, the ideal point $[1 : 0]$, $\operatorname{Fill}$, $\Gamma$-tiles, and hyperbolic area. We write $1$ for the identity map in $\operatorname{Isom}(\mathfrak{H})$ and write composition as a product.

Let
$$
\begin{aligned}
A_1 &= \{z \in \mathfrak{H} : \operatorname{Re} z > 0\}, \\
A_2 &= \{z \in \mathfrak{H} : \operatorname{Re} z < \tfrac{1}{2}\}, \\
A_3 &= \{z \in \mathfrak{H} : |z| > 1\},
\end{aligned}
$$
let $L_i$ be the boundary line of $A_i$, and let $s_i = \operatorname{Ref}_{L_i}$. Put
$$
\begin{aligned}
\mathbf{F}^{+} &= \{z \in \mathbf{F} : \operatorname{Re} z \ge 0\}, \\
\Gamma &= \langle \{s_1, s_2, s_3\} \rangle.
\end{aligned}
$$

The following hold.

1. (**The closed chamber**) $A_1$, $A_2$, $A_3$ is a mirror half-plane sequence. The indices $1$ and $3$ form a pair meeting at $i$ with $m_{1,3} = 2$, the indices $2$ and $3$ form a pair meeting at $\rho + 1$ with $m_{2,3} = 3$, and $1$ and $2$ form a separated pair. The closed chamber is $\mathbf{F}^{+}$, and it is not compact. For every point $z$ of $\mathfrak{H}$,
   $$
   \begin{gathered}
   s_1(z) = -\overline{z}, \quad s_2(z) = 1 - \overline{z}, \\
   s_3(z) = \frac{1}{\overline{z}},
   \end{gathered}
   $$
   and $\mathbf{F} = \mathbf{F}^{+} \cup s_1\mathbf{F}^{+}$.
2. (**The group of integer matrices**)
   $$
   \begin{gathered}
   s_1s_3 = h_S, \quad s_2s_1 = h_T, \\
   \Gamma^{+} = \{h_A : A \in SL_2(\mathbb{Z})\}.
   \end{gathered}
   $$
   The elements of $\Gamma$ of the form $\overline{h}_K$ are exactly the maps $\overline{h}_K$ for the $2 \times 2$ matrices $K$ with integer entries and determinant $-1$.
3. (**Presentation**) If $a_1$, $a_2$, $a_3$ are distinct letters, then via the function whose value at $a_i$ is $s_i$, $\Gamma$ has the presentation
   $$
   \begin{aligned}
   \langle a_1, a_2, a_3 \mid{} &a_1^2 = 1,\ a_2^2 = 1, \\
   &a_3^2 = 1,\ (a_1a_3)^2 = 1, \\
   &(a_2a_3)^3 = 1 \rangle.
   \end{aligned}
   $$
4. (**The modular group**) The function taking $AE$ to $h_A$ is an isomorphism from the modular group $SL_2(\mathbb{Z})/E$ to $\Gamma^{+}$. It takes $ME$ to $s_1s_3$ and $NE$ to $s_2s_3$. Hence if $a \ne b$, then via the function whose values at $a$ and $b$ are $s_1s_3$ and $s_2s_3$, $\Gamma^{+}$ has the presentation $\langle a, b \mid a^2 = 1,\ b^3 = 1 \rangle$. The map $s_1s_3$ fixes $i$, and $s_2s_3$ fixes $\rho + 1$.
5. (**Area**) $\mathbf{F}^{+} = \operatorname{Fill}(\rho + 1, i, [1 : 0])$ is a $\Gamma$-tile, $\mathbf{F}$ is a $\Gamma^{+}$-tile, and
   $$
   \begin{aligned}
   &\operatorname{area}_{\mathfrak{H}}(\mathbf{F}^{+}) \\
   &\quad = \Bigl(1 - \frac{1}{2} - \frac{1}{3}\Bigr)\pi = \frac{\pi}{6}, \\
   &\operatorname{area}_{\mathfrak{H}}(\mathbf{F}) \\
   &\quad = [\Gamma : \Gamma^{+}] \cdot \frac{\pi}{6} = \frac{\pi}{3}.
   \end{aligned}
   $$
6. (**Orbits and stabilizers**) Every orbit of $\Gamma$ meets $\mathbf{F}^{+}$ in exactly one point. If $x \in \mathbf{F}^{+}$, then $\Gamma_x \cap \Gamma^{+}$ has $e_x$ elements. If $x$ lies on at least one of $L_1$, $L_2$, $L_3$, then $\Gamma_x$ has $2e_x$ elements, and if it lies on none of them, then $\Gamma_x = \{1\}$. That is, the number of tiles containing $x$ is $4$ for $x = i$, $6$ for $x = \rho + 1$, $2$ for the other boundary points of $\mathbf{F}^{+}$, and $1$ for the interior points.
7. (**Equivalent points in $\mathbf{F}$**) Let $z$, $w \in \mathbf{F}$ with $z \ne w$. The points $z$ and $w$ lie in one orbit of $\Gamma$ if and only if $w = -\overline{z}$, and they are $SL_2(\mathbb{Z})$-equivalent if and only if $w = -\overline{z}$ and moreover $|\operatorname{Re} z| = \tfrac{1}{2}$ or $|z| = 1$.
8. (**Relation to hyperbolic triangle groups**) Let $r$ be an integer with $r \ge 7$. There is exactly one homomorphism from $\Gamma$ to the hyperbolic triangle group $\operatorname{TriGrp}(2, 3, r)$ taking $s_1$ to $b$, $s_2$ to $a$ and $s_3$ to $c$, and it is surjective. Here $a$, $b$, $c$ are the three reflections in the definition of hyperbolic triangle groups.

Some books call $\Gamma$ the $(2, 3, \infty)$ triangle group. On this site this phrase is only a name, and the symbol $\operatorname{TriGrp}$ takes only integers.
:::

## 직관

기본 영역 $\mathbf{F}$는 허수축에 대하여 좌우가 똑같습니다. 그런데 정수 행렬이 주는 함수들은 방향을 보존하므로 왼쪽 반쪽을 오른쪽 반쪽에 겹쳐 놓지 못합니다. 겹쳐 놓으려면 뒤집어야 합니다. 뒤집는 것까지 허락하면 조각이 절반으로 줄고, 남은 반쪽은 거울 세 장으로 둘러싸인 방이 됩니다. 두 장은 바닥에 세로로 서서 위로 올라갈수록 가까워지기만 하고 만나지 않으며, 한 장은 두 거울의 아래쪽을 둥글게 막습니다.

거울 둘에 차례로 비추면 회전이나 밀기가 됩니다. 세로 거울 둘을 이어서 쓰면 가로로 한 칸 밀기 $z + 1$이 나오고, 허수축과 둥근 거울을 이어서 쓰면 $-1/z$가 나옵니다. $SL_2(\mathbb{Z})$를 생성하는 두 행렬이 바로 이것입니다. 정수 행렬의 군이 거울 세 장짜리 만화경에서 짝수 번 비추기만 모은 것이라는 말이 (2)입니다.

만화경의 거울 사이에 남는 관계는 만나는 두 거울에서만 나옵니다. 만나는 곳은 $i$와 $\rho + 1$ 둘이고, 각은 $\pi/2$와 $\pi/3$입니다. 자유곱 $\mathbb{Z}_2 \amalg \mathbb{Z}_3$의 $2$와 $3$이 이 두 각에서 보입니다. 만나지 않는 세로 거울 둘은 관계를 남기지 않고, 그 사이의 밀기는 아무리 되풀이해도 제자리로 오지 않습니다.

## 증명

:::idea
세 반평면이 거울 반평면 열의 조건을 만족함을 방향으로 계산해 확인하면, 앞의 세 항목이 표시와 타일과 안정자를 준다. 세 반사의 곱을 계산해 $S$와 $T$가 주는 함수를 찾고, 두 행렬이 $SL_2(\mathbb{Z})$를 생성한다는 것으로 $\Gamma^{+}$를 정한다.
:::

:::hint
$s_1s_3$과 $s_2s_1$을 식으로 계산하라. $\Gamma^{+}$는 $s_1s_2$와 $s_1s_3$으로 생성된다.
:::

:::hint
(7)에서 $w = s_1(z)$라 하자. $w = \gamma(z)$인 $\gamma \in \Gamma^{+}$가 있는 것은 $\Gamma_z$에 $\Gamma^{+}$에 들지 않는 원소가 있는 것과 같다. 왜 그런가?
:::

:::proof
"타일 (4)"는 [[tiling-by-a-reflection-polygon|반사 다각형의 타일 깔기]], "반사군 (4)"는 [[reflection-group-presentation|반사군의 표시와 겹치지 않는 조각]], "각 (1)"은 [[hyperbolic-angle|쌍곡 각]]의 번호이다.

**1의 증명.** $L_1$, $L_2$는 $\operatorname{Re} z = 0$, $\operatorname{Re} z = \tfrac{1}{2}$이고 $L_3$은 $|z| = 1$이다. $A_i$는 $L_i$의 한 열린 쪽이고, 세 반사의 식은 [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]]의 (1)에서 나온다. $\tfrac{1}{4} + 2i$는 $A_1 \cap A_2 \cap A_3$의 점이다.

*$1$과 $3$.* $L_1$과 $L_3$은 $i$에서만 만난다. $L_1 \cap (A_3 \cup L_3)$은 $i$에서 $[1 : 0]$을 향한 쌍곡 반직선이고 방향은 $1$이다. $L_3 \cap (A_1 \cup L_1)$은 $i$에서 이상점 $\jmath(1)$을 향한 쌍곡 반직선이고, 각 (1)에 의해 방향은
$$
\frac{1 - i}{1 + i} = -i
$$
이다. 두 방향에 대한 $\operatorname{Re}(\overline{1} \cdot (-i))$는 $0$이므로 $A_1$과 $A_3$이 이루는 각은 $\pi/2$이다.

*$2$와 $3$.* $L_2$와 $L_3$은 $P = \tfrac{1 + \sqrt{3}\,i}{2} = \rho + 1$에서만 만난다. $L_2 \cap (A_3 \cup L_3)$은 $P$에서 $[1 : 0]$을 향한 쌍곡 반직선이고 방향은 $1$이다. $L_3 \cap (A_2 \cup L_2)$는 $P$에서 $\jmath(-1)$을 향한 쌍곡 반직선이고 방향은 $\dfrac{1 + P}{1 + \overline{P}}$이다. $P\overline{P} = 1$이므로 이 값은 $P$이다. $\operatorname{Re} P = \tfrac{1}{2}$이므로 $A_2$와 $A_3$이 이루는 각은 $\pi/3$이다.

*$1$과 $2$.* $A_1$의 바깥은 $\operatorname{Re} z \le 0$, $A_2$의 바깥은 $\operatorname{Re} z \ge \tfrac{1}{2}$이므로 서로소이다.

그러므로 거울 반평면 열이고, 닫힌 방은 $0 \le \operatorname{Re} z \le \tfrac{1}{2}$, $|z| \ge 1$인 $z \in \mathfrak{H}$ 전체, 곧 $\mathbf{F}^{+}$이다. 허수부가 얼마든지 큰 점을 가지므로 유계가 아니고 콤팩트가 아니다. $z \in \mathbf{F}$인 것은 $-\overline{z} \in \mathbf{F}$인 것과 같으므로 $s_1\mathbf{F}^{+}$는 $\operatorname{Re} z \le 0$인 $z \in \mathbf{F}$ 전체이고, $\mathbf{F} = \mathbf{F}^{+} \cup s_1\mathbf{F}^{+}$이다.

**2의 증명.** $z \in \mathfrak{H}$이면
$$
\begin{aligned}
s_1s_3(z) &= -\overline{1/\overline{z}} = -\frac{1}{z} = h_S(z), \\
s_2s_1(z) &= 1 - \overline{(-\overline{z})} \\
&= z + 1 = h_T(z)
\end{aligned}
$$
이다. $s_1s_2 = (s_2s_1)^{-1} = h_T^{-1}$이므로 반사군 (4)에 의해 $\Gamma^{+} = \langle \{h_T, h_S\} \rangle$이다. $A$에 $h_A$를 대응시키는 함수는 $SL_2(\mathbb{Z})$에서 $\operatorname{Isom}(\mathfrak{H})$로의 준동형이고([[isometries-of-the-half-plane|쌍곡 등거리사상 전체]]의 (2)), $SL_2(\mathbb{Z}) = \langle \{S, T\} \rangle$이므로(SL₂(ℤ) 의 두 행렬 S, T 와 아랫줄의 (2)) 그 상은 $\Gamma^{+}$이다.

$J = \begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}$이면 $s_1 = \overline{h}_J$이다. $\Gamma^{+}$의 지표가 $2$이고 $s_1 \notin \Gamma^{+}$이므로 $\overline{h}_K$ 꼴인 $\Gamma$의 원소 전체는 $s_1\Gamma^{+}$, 곧 $A \in SL_2(\mathbb{Z})$에 대한 $\overline{h}_J h_A = \overline{h}_{JA}$ 전체이다. $J^2 = I_2$이고 $\det J = -1$이므로 $A$가 $SL_2(\mathbb{Z})$ 전체를 움직일 때 $JA$는 성분이 정수이고 행렬식이 $-1$인 행렬 전체를 움직인다.

**3의 증명.** 반사군 (3)을 (1)의 열에 쓴 것이다. $1$과 $2$는 떨어진 쌍이므로 관계를 두지 않는다.

**4의 증명.** (2)의 준동형 $SL_2(\mathbb{Z}) \to \Gamma^{+}$는 전사이고, 그 핵은 [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 (5)에 의해 $E$이다. [[first-isomorphism-theorem|제1 동형 정리]]에 의해 $AE$를 $h_A$로 보내는 함수는 동형사상이다. $M = S$이므로 $ME$는 $s_1s_3$으로 간다. 또
$$
\begin{aligned}
s_2s_3(z) &= 1 - \overline{1/\overline{z}} = 1 - \frac{1}{z} \\
&= \frac{z - 1}{z} = h_N(z)
\end{aligned}
$$
이므로 $NE$는 $s_2s_3$으로 간다. 표시는 모듈러 군은 자유곱이다의 (4)의 표시를 이 동형사상으로 옮긴 것이다. $i \in L_1 \cap L_3$이고 $\rho + 1 \in L_2 \cap L_3$이므로 마지막 문장이 성립한다.

**5의 증명.** $\mathbf{F}^{+}$가 $\Gamma$-조각이라는 것은 타일 (2)의 (iv)이다. $\operatorname{Fill}$로 쓴 식과 넓이 $\pi/6$은 [[area-of-the-fundamental-domain-of-sl2z|SL₂(ℤ) 의 기본 영역의 넓이]]의 (4)이고, 그 값은 $\pi$에서 세 각 $\pi/2$, $\pi/3$, $0$을 뺀 것이다. [[dirichlet-domain-examples|디리클레 영역의 예]]의 (1)에 의해 $\mathbf{F}$는 $\Gamma^{+}$의 $2i$를 중심으로 한 디리클레 영역이고, $e_{2i} = 1$이므로 $\Gamma^{+}$에서 $2i$의 안정자는 $\{1\}$이다. 같은 군의 두 조각은 넓이가 같다의 (1)의 (i)에 의해 $\mathbf{F}$는 $\Gamma^{+}$-조각이다. $[\Gamma : \Gamma^{+}] = 2$이므로 같은 항목의 (3)의 (i)에서 넓이의 등식을 얻는다.

**6의 증명.** 첫 문장은 타일 (3)이다. (4)의 동형사상으로 $\Gamma_x \cap \Gamma^{+}$는 $SL_2(\mathbb{Z})$에서의 $x$의 안정자를 $E$로 나눈 것과 대응한다. 안정자의 원소는 $2e_x$개이므로 $\Gamma_x \cap \Gamma^{+}$의 원소는 $e_x$개이다.

$x \in L_i$이면 $s_i \in \Gamma_x$이고 $s_i \notin \Gamma^{+}$이다. $\Gamma_x$의 원소 가운데 $\Gamma^{+}$에 들지 않는 것 전체는 $s_i(\Gamma_x \cap \Gamma^{+})$이므로 $\Gamma_x$의 원소는 $2e_x$개이다. $x$가 어느 $L_i$에도 들지 않으면 타일 (4)에 의해 $\Gamma_x = \{1\}$이다. 타일 (4)에 의해 $x$를 원소로 갖는 타일의 개수는 $\Gamma_x$의 원소의 개수이다. $e_i = 2$, $e_{\rho+1} = 3$이고, $\mathbf{F}^{+}$의 그 밖의 점은 $i$, $\rho$, $\rho + 1$이 아닌 $\mathbf{F}$의 점이므로 기본 영역 안의 동치인 점과 안정자의 (4)에 의해 $e_x = 1$이다.

**7의 증명.** $w = -\overline{z} = s_1(z)$이면 한 궤도에 든다. 거꾸로 $z$와 $w$가 $\Gamma$의 한 궤도에 든다고 하자. $z$는 $\mathbf{F}^{+}$나 $s_1\mathbf{F}^{+}$에 들므로 $z$나 $s_1(z)$가 $\mathbf{F}^{+}$의 점이고, $w$도 그렇다. (6)에 의해 이 두 점은 같다. $z \ne w$이므로 $w = s_1(z)$이다.

이제 $w = s_1(z) \ne z$라 하자. $\Gamma^{+} = \{h_A : A \in SL_2(\mathbb{Z})\}$이므로 $z$와 $w$가 $SL_2(\mathbb{Z})$-동치인 것은 $\gamma(z) = s_1(z)$인 $\gamma \in \Gamma^{+}$가 있는 것이고, $s_1\gamma$를 생각하면 $\Gamma_z$에 $\Gamma^{+}$에 들지 않는 원소가 있는 것과 같다. $z$와 $s_1(z)$ 가운데 $\mathbf{F}^{+}$에 드는 것을 $x$라 하면 $\Gamma_z$는 $\Gamma_x$이거나 $s_1\Gamma_xs_1$이고, $s_1$에 의한 켤레는 $\Gamma^{+}$를 $\Gamma^{+}$로 보낸다. 따라서 이 조건은 $\Gamma_x$에 $\Gamma^{+}$에 들지 않는 원소가 있는 것과 같고, (6)의 증명에 의해 $x$가 어떤 $L_i$에 드는 것과 같다. $z \ne s_1(z)$이므로 $x \notin L_1$이다. 그러므로 $x$는 $L_2$나 $L_3$에 들고, 이것은 $|\operatorname{Re} z| = \tfrac{1}{2}$이거나 $|z| = 1$이라는 것이다.

**8의 증명.** $\operatorname{TriGrp}(2, 3, r)$에서 쌍곡 삼각형군의 (2)에 의해
$$
\begin{gathered}
a^2 = b^2 = c^2 = 1, \\
(cb)^2 = 1, \quad (ca)^3 = 1
\end{gathered}
$$
이다. 역원을 잡으면 $(bc)^2 = 1$, $(ac)^3 = 1$이다. 따라서 $a_1$, $a_2$, $a_3$에서의 값이 $b$, $a$, $c$인 함수는 (3)의 관계를 모두 지키고, [[group-presentation|생성원과 관계로 정한 군]]의 (3)에 의해 원하는 준동형이 정확히 하나 있다. 상은 생성원 $a$, $b$, $c$를 원소로 가지므로 전체이다.
:::

## 예시와 반례

:::example[행렬식이 −1 인 정수 행렬을 반사의 곱으로 쓰기]
$K = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$은 성분이 정수이고 행렬식이 $-1$입니다. $\overline{h}_K(z) = \dfrac{\overline{z} + 1}{\overline{z}} = 1 + \dfrac{1}{\overline{z}}$이고, 이것은 $h_T(s_3(z))$이므로 $\overline{h}_K = s_2s_1s_3$입니다. 쌍곡 반사 세 개의 곱이고, 쌍곡 반사 하나는 아닙니다. $\overline{h}_K$를 두 번 합성하면 $z$에서의 값이 $\dfrac{2z + 1}{z + 1}$이어서 항등함수가 아니기 때문입니다.
:::

:::example[점 하나를 F⁺ 로 옮기기]
$z = \tfrac{1}{5} + \tfrac{2}{5}i$를 거울의 바깥에 있을 때마다 비추어 봅시다. $|z|^2 = \tfrac{1}{5} < 1$이므로 $s_3$을 쓰면 $s_3(z) = z/|z|^2 = 1 + 2i$입니다. 실수부가 $\tfrac{1}{2}$보다 크므로 $s_2$를 쓰면 $s_2(1 + 2i) = 2i$이고, 이것은 $\mathbf{F}^{+}$의 점입니다. 두 번 비추었으므로 $s_2s_3 = h_N$은 정수 행렬이 주는 함수이고, $h_N(z) = 2i$입니다.
:::

:::counterexample[F⁺ 는 정수 행렬의 군의 조각이 아니다]
$SL_2(\mathbb{Z})$의 원소만으로 $\mathbf{F}^{+}$를 옮기면 상반평면이 덮이지 않습니다. 점 $z = -\tfrac{1}{4} + 2i$는 $\mathbf{F}$의 점이고 $|\operatorname{Re} z| < \tfrac{1}{2}$, $|z| > 1$이므로, (7)에 의해 $z$와 동치인 $\mathbf{F}$의 점은 $z$뿐입니다. $z \notin \mathbf{F}^{+}$이므로 $z$는 어떤 $\gamma \cdot \mathbf{F}^{+}$에도 들지 않습니다.
:::

## 확인 질문

:::check[$h_T$의 위수가 무한하다는 것을 거울로 어떻게 볼 수 있는가?]
$h_T = s_2s_1$이고 $1$과 $2$는 떨어진 쌍입니다. [[reflection-group-presentation|반사군의 표시와 겹치지 않는 조각]]의 (5)에 의해 떨어진 두 거울의 곱은 위수가 무한합니다. 식으로는 $h_T^n(z) = z + n$입니다.
:::

:::check[(8)의 준동형은 단사인가?]
아닙니다. $s_2s_1 = h_T$의 상은 $ab$이고 쌍곡 삼각형군의 (5)에 의해 그 위수는 $r$입니다. 그래서 $h_T^r$은 항등함수가 아니지만 항등함수로 갑니다.
:::
