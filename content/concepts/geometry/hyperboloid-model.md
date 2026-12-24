---
title: 쌍곡면 모형
title_en: The Hyperboloid Model
aliases: [로런츠 모형, 로런츠 형식, 쌍곡면, hyperboloid model, Lorentz model, Minkowski model, Lorentzian scalar product]
kind: theorem
field: geometry
msc: ["51M10", "51F25"]
level: undergrad
summary: "상반평면의 점을 ℝ³ 의 이차곡면 x₁² + x₂² − x₃² = −1 의 위쪽 반에 하나씩 옮기고, 쌍곡 거리의 쌍곡코사인이 부호가 섞인 쌍선형 형식의 값에 −1 을 곱한 것임을 증명한다. 쌍곡 직선은 원점을 지나는 평면과의 교집합이 되고, 클라인 모형은 이 곡면을 원점에서 비추어 본 그림이다. 쌍곡 등거리사상은 이 형식과 곡면을 보존하는 선형사상과 하나씩 짝이 된다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, complex-number, complex-conjugate, modulus-of-complex-number, upper-half-plane, euclidean-metric-on-rn, continuous-map, homeomorphism, linear-map, composition-of-linear-maps, linear-independence, independent-and-spanning-bounds, basis, linear-map-determined-by-basis, matrix-product, transpose, special-linear-group, half-plane-automorphisms, group, group-isomorphism, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, hyperbolic-distance, hyperbolic-isometry, hyperbolic-circles-and-topology, isometries-of-the-half-plane, hyperbolic-line, hyperbolic-reflection, sides-of-a-hyperbolic-line, klein-model]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "2.1.1 Hyperboloid, Definition 2.1.1, p.45; 2.1.2 Isometries of the hyperboloid, Proposition 2.1.4, p.47; 2.1.3 Subspaces, Definition 2.1.7, Remark 2.1.8, p.47–48; 2.1.4 Reflections, p.48; 2.1.5 Lines, Proposition 2.1.12, p.48–49, Proposition 2.1.15, p.49; 2.2.3 Klein model, p.60; 2.4.3 Convex combinations, p.70"
    checked: original
    note: "출처는 쌍곡면 모형을 쌍곡공간의 첫 정의로 삼고 로런츠 스칼라곱의 제한을 리만 계량으로 써서 거리를 정한다. Proposition 2.1.15 의 cosh d = −⟨p, q⟩ 는 그 거리에 관한 명제이고, (2)는 상반평면의 거리를 옮긴 식이다. Proposition 2.1.4 는 등거리사상 전체가 위쪽 곡면을 보존하는 O⁺(n, 1)이라는 것으로, 접공간의 틀을 옮기는 논법으로 증명한다. (5)는 같은 내용을 평면에서, 기저 셋의 상으로 선형사상을 정해 보인다. Definition 2.1.7 과 Remark 2.1.8 은 부분공간을 벡터 부분공간과의 교집합으로 정하고 만나는 조건을 적으며, (3)이 평면에서 그 내용이다. 2.1.4 의 반사는 부분공간에서는 그대로, 직교 여공간에서는 −1 배인 사상이다. Proposition 2.1.12 는 p 에서 v 방향으로 가는 직선을 cosh(t)·p + sinh(t)·v 로 적고, 예시 '허수축의 상'의 매개는 p = (0, 0, 1), v = (0, 1, 0)인 경우이다. 2.2.3 은 공간꼴 벡터가 정하는 반직선과 초평면이 하나씩 짝지어진다고 적으며, (3)의 벡터와 직선의 관계이다. 2.4.3 은 쌍곡면의 점들의 일차결합을 그 크기 √(−⟨v, v⟩) 로 나누어 볼록결합을 정의한다. 확인 질문 '$x$, $y \\in \\mathcal{Q}$이면 $x + y$를 양수로 나누어 $\\mathcal{Q}$의 점으로 만들 수 있는가?'가 두 점에서 같은 계산이다."
  - ref: martelli-coxeter-polyhedra
    loc: "1.1 Hyperbolic space, p.2–3; 1.3 Half-spaces, p.3"
    checked: original
    note: "출처는 음의 부호가 붙는 좌표를 첫째로 두고 같은 모형을 쓴다. 클라인 모형은 사영공간의 아핀 좌표로 본 것이라고 적으며, (4)가 식으로 적은 같은 관계이다. 반공간은 ⟨v, v⟩ = 1 인 벡터 v 로 나타낸다. (3)에서 정규화된 계수를 옮긴 벡터가 그 구실을 한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$ 위의 쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], 쌍곡 직선과 그 계수는 [[hyperbolic-line|쌍곡 직선]], 정규화된 계수 $n$과 $f_n$, $L_n$, $\langle n, n' \rangle$은 [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]], $\operatorname{Isom}(\mathfrak{H})$는 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]], 쌍곡 반사 $\operatorname{Ref}_L$은 [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]], $\operatorname{Kl}$은 [[klein-model|클라인 모형]]의 것이다. $\mathbb{R}^3$의 원소를 $x = (x_1, x_2, x_3)$으로 쓰고, $\mathbb{R}^3$에는 [[euclidean-metric-on-rn|유클리드 거리]]의 위상을 준다. [[linear-map|선형사상]]은 $\mathbb{R}^3$에서 자신으로 가는 것만 생각한다.

**로런츠 형식.** $x$, $y \in \mathbb{R}^3$에 대하여
$$
\begin{aligned}
&\operatorname{lor}(x, y) \\
&\quad = x_1y_1 + x_2y_2 - x_3y_3
\end{aligned}
$$
으로 두고 이것을 **로런츠 형식**(Lorentz form)이라 한다. $\operatorname{lor}(x, y) = \operatorname{lor}(y, x)$이고, $\operatorname{lor}$는 두 자리에서 저마다 선형이다. $\operatorname{lor}(x, x)$는 음수일 수도 있고, $x$가 영벡터가 아니어도 $0$일 수 있으므로 내적이 아니다.

**쌍곡면.** 집합
$$
\begin{aligned}
\mathcal{Q} = \{&x \in \mathbb{R}^3 : \\
&\operatorname{lor}(x, x) = -1,\ x_3 > 0\}
\end{aligned}
$$
을 이 항목에서 **쌍곡면**(hyperboloid)이라 한다. $z \in \mathfrak{H}$에 대하여
$$
\begin{aligned}
&\operatorname{Hb}(z) = \frac{1}{2\operatorname{Im} z} \\
&\quad \cdot \bigl(2\operatorname{Re} z,\ |z|^2 - 1,\ |z|^2 + 1\bigr)
\end{aligned}
$$
로 둔다. $\mathfrak{H}$의 점을 $\operatorname{Hb}$로 옮겨 $\mathcal{Q}$의 점으로 나타낸 것을 상반평면의 쌍곡 거리의 **쌍곡면 모형**(hyperboloid model)이라 부른다.

다음이 성립한다. 아래에서 $z$, $w \in \mathfrak{H}$이다.

1. (**전단사**) $\operatorname{Hb}$는 $\mathfrak{H}$에서 $\mathcal{Q}$로의 [[homeomorphism|위상동형사상]]이다. $x \in \mathcal{Q}$이면 $x_3 - x_2 > 0$이고, 역함수의 값은
   $$
   \frac{x_1 + i}{x_3 - x_2}
   $$
   이다. $\operatorname{Hb}(i) = (0, 0, 1)$이다.
2. (**거리**)
   $$
   \begin{aligned}
   &\cosh d_{\mathfrak{H}}(z, w) \\
   &\quad = -\operatorname{lor}(\operatorname{Hb}(z), \operatorname{Hb}(w))
   \end{aligned}
   $$
   이다. 따라서 $x$, $y \in \mathcal{Q}$이면 $\operatorname{lor}(x, y) \le -1$이고, 등호는 $x = y$일 때만 성립한다.
3. (**직선과 평면**) 실수 $a$, $b$, $c$에 대하여 $\operatorname{N}(a, b, c) = (b,\ a - c,\ -(a + c)) \in \mathbb{R}^3$으로 둔다. $\operatorname{N}$은 $\mathbb{R}^3$에서 자신으로의 전단사인 선형사상이다.
   - (i) 실수 $a$, $b$, $c$, $a'$, $b'$, $c'$에 대하여
     $$
     \begin{aligned}
     &\operatorname{lor}(\operatorname{Hb}(z), \operatorname{N}(a, b, c)) \\
     &\quad = \frac{a|z|^2 + b\operatorname{Re} z + c}{\operatorname{Im} z}, \\
     &\operatorname{lor}(\operatorname{N}(a, b, c), \operatorname{N}(a', b', c')) \\
     &\quad = bb' - 2ac' - 2a'c
     \end{aligned}
     $$
     이다. 특히 $n$, $n'$이 정규화된 계수이면 $\operatorname{lor}(\operatorname{Hb}(z), \operatorname{N}(n)) = f_n(z)$이고 $\operatorname{lor}(\operatorname{N}(n), \operatorname{N}(n')) = \langle n, n' \rangle$이며 $\operatorname{lor}(\operatorname{N}(n), \operatorname{N}(n)) = 1$이다.
   - (ii) $\nu \in \mathbb{R}^3$이 영벡터가 아니라 하자. $\operatorname{lor}(x, \nu) = 0$인 $x \in \mathcal{Q}$가 있는 것은 정확히 $\operatorname{lor}(\nu, \nu) > 0$일 때이다. 이때 $\{z \in \mathfrak{H} : \operatorname{lor}(\operatorname{Hb}(z), \nu) = 0\}$은 쌍곡 직선이고, 모든 쌍곡 직선은 이렇게 나온다.
4. (**클라인 모형과의 관계**) $x = \operatorname{Hb}(z)$이면
   $$
   \operatorname{Kl}(z) = \Bigl(\frac{x_1}{x_3},\ \frac{x_2}{x_3}\Bigr)
   $$
   이다. 곧 $(\operatorname{Kl}(z), 1)$은 원점과 $\operatorname{Hb}(z)$를 지나는 유클리드 직선이 평면 $x_3 = 1$과 만나는 점이다.
5. (**등거리사상과 선형사상**) 모든 $x$, $y \in \mathbb{R}^3$에서 $\operatorname{lor}(Tx, Ty) = \operatorname{lor}(x, y)$이고 $T(\mathcal{Q}) \subseteq \mathcal{Q}$인 선형사상 $T$ 전체의 집합을 $\mathcal{G}$라 하자.
   - (i) $f \in \operatorname{Isom}(\mathfrak{H})$이면 $\mathfrak{H}$의 모든 $z$에서 $\operatorname{Hb}(f(z)) = T(\operatorname{Hb}(z))$인 선형사상 $T$가 정확히 하나 있고, $T \in \mathcal{G}$이다. 이것을 $T_f$로 쓴다.
   - (ii) $\mathcal{G}$는 합성으로 군이고, $f$에 $T_f$를 대응시키는 함수는 $\operatorname{Isom}(\mathfrak{H})$에서 $\mathcal{G}$로의 [[group-isomorphism|군의 동형]]사상이다.
   - (iii) $n$이 정규화된 계수이고 $\nu = \operatorname{N}(n)$이면, $f = \operatorname{Ref}_{L_n}$일 때
     $$
     T_f(x) = x - 2\operatorname{lor}(x, \nu)\,\nu
     $$
     이다.
6. (**대칭행렬로 쓰기**) $x \in \mathbb{R}^3$에 대하여
   $$
   \operatorname{S}(x) = \begin{pmatrix} x_3 + x_2 & x_1 \\ x_1 & x_3 - x_2 \end{pmatrix}
   $$
   로 두면 $\det \operatorname{S}(x) = -\operatorname{lor}(x, x)$이고
   $$
   \begin{aligned}
   &\operatorname{S}(\operatorname{Hb}(z)) \\
   &\quad = \frac{1}{\operatorname{Im} z}\begin{pmatrix} |z|^2 & \operatorname{Re} z \\ \operatorname{Re} z & 1 \end{pmatrix}
   \end{aligned}
   $$
   이다. $A \in SL_2(\mathbb{R})$이고 $f = h_A$이면 모든 $x \in \mathbb{R}^3$에서
   $$
   \operatorname{S}(T_f(x)) = A\operatorname{S}(x)A^{\mathsf{T}}
   $$
   이다. 여기서 $A^{\mathsf{T}}$는 $A$의 [[transpose|전치행렬]]이다.
:::

:::english
The hyperbolic distance $d_{\mathfrak{H}}$ on the upper half-plane $\mathfrak{H}$, hyperbolic lines and their coefficients, normalized coefficients $n$ with $f_n$, $L_n$, and $\langle n, n' \rangle$, the group $\operatorname{Isom}(\mathfrak{H})$, hyperbolic reflections $\operatorname{Ref}_L$, and $\operatorname{Kl}$ are those of their entries. Elements of $\mathbb{R}^3$ are written $x = (x_1, x_2, x_3)$, and $\mathbb{R}^3$ carries the topology of the euclidean metric. Only linear maps from $\mathbb{R}^3$ to itself are considered.

**The Lorentz form.** For $x$, $y \in \mathbb{R}^3$ put
$$
\begin{aligned}
&\operatorname{lor}(x, y) \\
&\quad = x_1y_1 + x_2y_2 - x_3y_3
\end{aligned}
$$
and call this the **Lorentz form**. We have $\operatorname{lor}(x, y) = \operatorname{lor}(y, x)$, and $\operatorname{lor}$ is linear in each argument. The value $\operatorname{lor}(x, x)$ may be negative, and may be $0$ for a nonzero $x$, so this is not an inner product.

**The hyperboloid.** In this entry the set
$$
\begin{aligned}
\mathcal{Q} = \{&x \in \mathbb{R}^3 : \\
&\operatorname{lor}(x, x) = -1,\ x_3 > 0\}
\end{aligned}
$$
is called the **hyperboloid**. For $z \in \mathfrak{H}$ put
$$
\begin{aligned}
&\operatorname{Hb}(z) = \frac{1}{2\operatorname{Im} z} \\
&\quad \cdot \bigl(2\operatorname{Re} z,\ |z|^2 - 1,\ |z|^2 + 1\bigr).
\end{aligned}
$$
Representing the points of $\mathfrak{H}$ by points of $\mathcal{Q}$ through $\operatorname{Hb}$ is called the **hyperboloid model** of the hyperbolic distance on the upper half-plane.

The following hold. Below, $z$, $w \in \mathfrak{H}$.

1. (**Bijection**) $\operatorname{Hb}$ is a homeomorphism from $\mathfrak{H}$ to $\mathcal{Q}$. If $x \in \mathcal{Q}$, then $x_3 - x_2 > 0$, and the value of the inverse is
   $$
   \frac{x_1 + i}{x_3 - x_2}.
   $$
   We have $\operatorname{Hb}(i) = (0, 0, 1)$.
2. (**Distance**)
   $$
   \begin{aligned}
   &\cosh d_{\mathfrak{H}}(z, w) \\
   &\quad = -\operatorname{lor}(\operatorname{Hb}(z), \operatorname{Hb}(w)).
   \end{aligned}
   $$
   Hence $\operatorname{lor}(x, y) \le -1$ for $x$, $y \in \mathcal{Q}$, with equality only if $x = y$.
3. (**Lines and planes**) For real $a$, $b$, $c$ put $\operatorname{N}(a, b, c) = (b,\ a - c,\ -(a + c)) \in \mathbb{R}^3$. Then $\operatorname{N}$ is a bijective linear map from $\mathbb{R}^3$ to itself.
   - (i) For real $a$, $b$, $c$, $a'$, $b'$, $c'$,
     $$
     \begin{aligned}
     &\operatorname{lor}(\operatorname{Hb}(z), \operatorname{N}(a, b, c)) \\
     &\quad = \frac{a|z|^2 + b\operatorname{Re} z + c}{\operatorname{Im} z}, \\
     &\operatorname{lor}(\operatorname{N}(a, b, c), \operatorname{N}(a', b', c')) \\
     &\quad = bb' - 2ac' - 2a'c.
     \end{aligned}
     $$
     In particular, if $n$, $n'$ are normalized coefficients, then $\operatorname{lor}(\operatorname{Hb}(z), \operatorname{N}(n)) = f_n(z)$, $\operatorname{lor}(\operatorname{N}(n), \operatorname{N}(n')) = \langle n, n' \rangle$, and $\operatorname{lor}(\operatorname{N}(n), \operatorname{N}(n)) = 1$.
   - (ii) Let $\nu \in \mathbb{R}^3$ be nonzero. There is an $x \in \mathcal{Q}$ with $\operatorname{lor}(x, \nu) = 0$ if and only if $\operatorname{lor}(\nu, \nu) > 0$. In that case $\{z \in \mathfrak{H} : \operatorname{lor}(\operatorname{Hb}(z), \nu) = 0\}$ is a hyperbolic line, and every hyperbolic line arises in this way.
4. (**Relation to the Klein model**) If $x = \operatorname{Hb}(z)$, then
   $$
   \operatorname{Kl}(z) = \Bigl(\frac{x_1}{x_3},\ \frac{x_2}{x_3}\Bigr).
   $$
   That is, $(\operatorname{Kl}(z), 1)$ is the point where the euclidean line through the origin and $\operatorname{Hb}(z)$ meets the plane $x_3 = 1$.
5. (**Isometries and linear maps**) Let $\mathcal{G}$ be the set of all linear maps $T$ with $\operatorname{lor}(Tx, Ty) = \operatorname{lor}(x, y)$ for all $x$, $y \in \mathbb{R}^3$ and $T(\mathcal{Q}) \subseteq \mathcal{Q}$.
   - (i) If $f \in \operatorname{Isom}(\mathfrak{H})$, there is exactly one linear map $T$ with $\operatorname{Hb}(f(z)) = T(\operatorname{Hb}(z))$ for all $z$ in $\mathfrak{H}$, and $T \in \mathcal{G}$. We write it $T_f$.
   - (ii) $\mathcal{G}$ is a group under composition, and the function sending $f$ to $T_f$ is a group isomorphism from $\operatorname{Isom}(\mathfrak{H})$ to $\mathcal{G}$.
   - (iii) If $n$ is a normalized coefficient triple and $\nu = \operatorname{N}(n)$, then for $f = \operatorname{Ref}_{L_n}$
     $$
     T_f(x) = x - 2\operatorname{lor}(x, \nu)\,\nu.
     $$
6. (**In terms of symmetric matrices**) For $x \in \mathbb{R}^3$ put
   $$
   \operatorname{S}(x) = \begin{pmatrix} x_3 + x_2 & x_1 \\ x_1 & x_3 - x_2 \end{pmatrix}.
   $$
   Then $\det \operatorname{S}(x) = -\operatorname{lor}(x, x)$ and
   $$
   \begin{aligned}
   &\operatorname{S}(\operatorname{Hb}(z)) \\
   &\quad = \frac{1}{\operatorname{Im} z}\begin{pmatrix} |z|^2 & \operatorname{Re} z \\ \operatorname{Re} z & 1 \end{pmatrix}.
   \end{aligned}
   $$
   If $A \in SL_2(\mathbb{R})$ and $f = h_A$, then for all $x \in \mathbb{R}^3$
   $$
   \operatorname{S}(T_f(x)) = A\operatorname{S}(x)A^{\mathsf{T}},
   $$
   where $A^{\mathsf{T}}$ is the transpose of $A$.
:::

## 직관

구면은 $x_1^2 + x_2^2 + x_3^2 = 1$이고, 구면 위의 두 점 사이의 각은 내적의 아크코사인입니다. 구면의 큰 원은 원점을 지나는 평면이 구면을 자른 자리이고, 구면의 대칭은 내적을 보존하는 선형사상입니다. 부호 하나를 바꾸어 $x_1^2 + x_2^2 - x_3^2 = -1$로 하면 같은 이야기가 쌍곡 거리로 옮겨 갑니다. 코사인 대신 쌍곡코사인이, 내적 대신 로런츠 형식이 들어옵니다.

이 모형의 좋은 점은 모든 것이 선형대수가 된다는 것입니다. 상반평면에서 분수식이던 등거리사상이 $3 \times 3$ 행렬이 되고, 반원이나 세로 직선이던 쌍곡 직선이 평면이 됩니다. 정규화된 계수 세 수로 셈하던 $\langle n, n' \rangle$은 두 평면을 정하는 두 벡터의 로런츠 형식입니다.

대신 이 곡면을 눈에 보이는 대로 읽으면 안 됩니다. 두 점의 유클리드 거리는 쌍곡 거리가 아닙니다. $(0, 0, 1)$에서 쌍곡 거리로 $t$만큼 떨어진 점은 높이가 $\cosh t$여서, 그 점까지의 유클리드 거리는 $t$보다 훨씬 빨리 커집니다. 원점에서 이 곡면을 바라보며 높이 $1$인 평면에 비추면 클라인 모형이 나옵니다. 원점을 지나는 평면은 비춘 그림에서 직선이 되므로, 클라인 모형에서 쌍곡 직선이 곧게 보이는 까닭이 여기에 있습니다.

## 증명

:::idea
(1)–(4)는 식을 대입해 확인한다. (5)에서는 $\operatorname{Hb}$의 값 셋으로 $\mathbb{R}^3$의 기저를 만든다. 등거리사상은 로런츠 형식의 값을 보존하므로 기저의 상도 일차독립이고, 기저를 그 상으로 보내는 선형사상이 나머지 점도 맞게 옮긴다는 것이 로런츠 형식의 값 셋으로 확인된다.
:::

:::hint
$x \in \mathcal{Q}$이면 $x_3^2 = 1 + x_1^2 + x_2^2$이다. $x_3 - x_2$의 부호는 무엇인가?
:::

:::hint
$\mathbb{R}^3$의 기저 $e_1$, $e_2$, $e_3$에 대하여 $\operatorname{lor}(x, e_k) = \operatorname{lor}(y, e_k)$($k = 1, 2, 3$)이면 $x = y$인가?
:::

:::proof
$z \in \mathfrak{H}$일 때 $x = \operatorname{Hb}(z)$이면 다음이 성립한다. 아래에서 이것을 (가)로 부른다.
$$
\begin{aligned}
x_1 &= \frac{\operatorname{Re} z}{\operatorname{Im} z}, \\
x_3 + x_2 &= \frac{|z|^2}{\operatorname{Im} z}, \\
x_3 - x_2 &= \frac{1}{\operatorname{Im} z}
\end{aligned}
$$
또 (나) $\operatorname{lor}(x, y) = 0$이 모든 $y \in \mathbb{R}^3$에서 성립하면 $x$는 영벡터이다. $y$로 $(1, 0, 0)$, $(0, 1, 0)$, $(0, 0, 1)$을 넣으면 $x_1 = x_2 = -x_3 = 0$이기 때문이다. $\operatorname{lor}$는 두 자리에서 선형이므로, $\mathbb{R}^3$을 생성하는 벡터 $y$에서만 확인해도 같은 결론이 나온다.

**1의 증명.** (가)에 의해
$$
\begin{aligned}
&\operatorname{lor}(x, x) \\
&\quad = x_1^2 - (x_3 + x_2)(x_3 - x_2) \\
&\quad = \frac{(\operatorname{Re} z)^2 - |z|^2}{(\operatorname{Im} z)^2} = -1
\end{aligned}
$$
이고 $x_3 > 0$이므로 $\operatorname{Hb}(z) \in \mathcal{Q}$이다. 거꾸로 $x \in \mathcal{Q}$이면 $x_3^2 = 1 + x_1^2 + x_2^2 > x_2^2$이고 $x_3 > 0$이므로 $x_3 > |x_2|$이고 $x_3 - x_2 > 0$이다. $z = (x_1 + i)/(x_3 - x_2)$로 두면 $z \in \mathfrak{H}$이고 $\operatorname{Im} z = 1/(x_3 - x_2)$, $\operatorname{Re} z / \operatorname{Im} z = x_1$이며
$$
\begin{aligned}
\frac{|z|^2}{\operatorname{Im} z} &= \frac{x_1^2 + 1}{x_3 - x_2} \\
&= \frac{x_3^2 - x_2^2}{x_3 - x_2} \\
&= x_3 + x_2
\end{aligned}
$$
이므로 $\operatorname{Hb}(z) = x$이다. $\operatorname{Hb}(z) = x$이면 (가)에 의해 $\operatorname{Im} z = 1/(x_3 - x_2)$이고 $\operatorname{Re} z = x_1/(x_3 - x_2)$이므로 $z$는 하나뿐이다. 두 함수의 좌표는 모두 분모가 $0$이 아닌 연속함수의 사칙연산으로 쓰이므로 연속이다. $\mathfrak{H}$의 위상은 $\mathbb{C}$의 거리로 보아도 $d_{\mathfrak{H}}$로 보아도 같다([[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]]의 (3)).

**2의 증명.** $x = \operatorname{Hb}(z)$, $y = \operatorname{Hb}(w)$라 하자.
$$
\begin{aligned}
&-2\operatorname{lor}(x, y) \\
&\ = (x_3 + x_2)(y_3 - y_2) \\
&\ \quad + (x_3 - x_2)(y_3 + y_2) - 2x_1y_1 \\
&\ = \frac{|z|^2 + |w|^2 - 2\operatorname{Re} z\operatorname{Re} w}{\operatorname{Im} z\operatorname{Im} w}
\end{aligned}
$$
이고, 분자는 $|z - w|^2 + 2\operatorname{Im} z\operatorname{Im} w$이다. 따라서
$$
-\operatorname{lor}(x, y) = 1 + \frac{|z - w|^2}{2\operatorname{Im} z\operatorname{Im} w}
$$
이고, 이것은 [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (1)에 의해 $\cosh d_{\mathfrak{H}}(z, w)$이다. 이 값은 $1$ 이상이고 $z = w$일 때만 $1$이다. (1)에 의해 $\mathcal{Q}$의 모든 점은 $\operatorname{Hb}(z)$의 꼴이다.

**3의 증명.** $\operatorname{N}$은 선형이고, $\nu = (\nu_1, \nu_2, \nu_3)$에 대하여 $\operatorname{N}(a, b, c) = \nu$인 것은 $b = \nu_1$, $a = \tfrac{1}{2}(\nu_2 - \nu_3)$, $c = -\tfrac{1}{2}(\nu_2 + \nu_3)$인 것과 같으므로 전단사이다.

(i) $x = \operatorname{Hb}(z)$이면 (가)에 의해
$$
\begin{aligned}
&bx_1 + (a - c)x_2 + (a + c)x_3 \\
&\quad = a(x_3 + x_2) + bx_1 + c(x_3 - x_2) \\
&\quad = \frac{a|z|^2 + b\operatorname{Re} z + c}{\operatorname{Im} z}
\end{aligned}
$$
이다. 또
$$
\begin{aligned}
&bb' + (a - c)(a' - c') \\
&\qquad - (a + c)(a' + c') \\
&\quad = bb' - 2ac' - 2a'c
\end{aligned}
$$
이다. 정규화된 계수에서는 $b^2 - 4ac = 1$이다.

(ii) $\nu = \operatorname{N}(a, b, c)$로 쓰면 $a$, $b$, $c$가 모두 $0$은 아니고 $\operatorname{lor}(\nu, \nu) = b^2 - 4ac$이다. (1)과 (i)에 의해 $\operatorname{lor}(x, \nu) = 0$인 $x \in \mathcal{Q}$는 $a|z|^2 + b\operatorname{Re} z + c = 0$인 $z \in \mathfrak{H}$의 상이다. $b^2 - 4ac > 0$이면 그런 $z$의 집합은 계수가 $(a, b, c)$인 쌍곡 직선이고, 쌍곡 직선은 공집합이 아니다. 모든 쌍곡 직선은 이런 계수를 갖는다. $b^2 - 4ac \le 0$이라 하자. $a = 0$이면 $b = 0$이고 $c \ne 0$이므로 그런 $z$가 없다. $a \ne 0$이면
$$
\begin{aligned}
&4a(a|z|^2 + b\operatorname{Re} z + c) \\
&\quad = (2a\operatorname{Re} z + b)^2 \\
&\qquad + 4a^2(\operatorname{Im} z)^2 + (4ac - b^2) \\
&\quad > 0
\end{aligned}
$$
이므로 역시 없다.

**4의 증명.** $x_1/x_3 = 2\operatorname{Re} z/(|z|^2 + 1)$이고 $x_2/x_3 = (|z|^2 - 1)/(|z|^2 + 1)$이다. 원점과 $x$를 지나는 유클리드 직선의 점은 $tx$($t$는 실수)이고, 셋째 좌표가 $1$인 것은 $t = 1/x_3$일 때이다.

**5의 증명.** 세 벡터
$$
\begin{aligned}
e_1 &= \operatorname{Hb}(i) = (0, 0, 1), \\
e_2 &= \operatorname{Hb}(2i) = \bigl(0, \tfrac{3}{4}, \tfrac{5}{4}\bigr), \\
e_3 &= \operatorname{Hb}(1 + i) = \bigl(1, \tfrac{1}{2}, \tfrac{3}{2}\bigr)
\end{aligned}
$$
은 $\mathbb{R}^3$의 [[basis|기저]]이다. 일차결합이 영벡터이면 첫째 좌표, 둘째 좌표, 셋째 좌표의 차례로 $e_3$, $e_2$, $e_1$의 계수가 $0$이므로 일차독립이고, 길이가 $3$이다([[independent-and-spanning-bounds|일차독립인 열과 생성하는 열의 길이]]의 (3)). $p_1 = i$, $p_2 = 2i$, $p_3 = 1 + i$로 쓴다.

(i) $e_k' = \operatorname{Hb}(f(p_k))$라 하자. (2)에 의해 모든 $k$, $l$에서 $\operatorname{lor}(e_k', e_l') = \operatorname{lor}(e_k, e_l)$이다. $e_1'$, $e_2'$, $e_3'$은 일차독립이다. $c_1e_1' + c_2e_2' + c_3e_3'$이 영벡터이면 모든 $l$에서
$$
\begin{aligned}
0 &= c_1\operatorname{lor}(e_1', e_l') + c_2\operatorname{lor}(e_2', e_l') \\
&\quad + c_3\operatorname{lor}(e_3', e_l') \\
&= \operatorname{lor}(c_1e_1 + c_2e_2 + c_3e_3, e_l)
\end{aligned}
$$
이므로, (나)에 의해 $c_1e_1 + c_2e_2 + c_3e_3$이 영벡터이고 $c_1 = c_2 = c_3 = 0$이기 때문이다. 따라서 $e_1'$, $e_2'$, $e_3'$도 기저이다.

$T$를 $Te_k = e_k'$($k = 1, 2, 3$)인 선형사상이라 하자([[linear-map-determined-by-basis|기저 위의 값으로 정해지는 선형사상]]의 (2)). $\operatorname{lor}(Te_k, Te_l) = \operatorname{lor}(e_k, e_l)$이고 양쪽이 두 자리에서 선형이므로 모든 $x$, $y$에서 $\operatorname{lor}(Tx, Ty) = \operatorname{lor}(x, y)$이다. $z \in \mathfrak{H}$이고 $x = \operatorname{Hb}(z)$이면 (2)에 의해 모든 $k$에서
$$
\begin{aligned}
&\operatorname{lor}(\operatorname{Hb}(f(z)), e_k') \\
&\quad = -\cosh d_{\mathfrak{H}}(f(z), f(p_k)) \\
&\quad = -\cosh d_{\mathfrak{H}}(z, p_k) \\
&\quad = \operatorname{lor}(x, e_k) \\
&\quad = \operatorname{lor}(Tx, e_k')
\end{aligned}
$$
이다. $e_1'$, $e_2'$, $e_3'$이 $\mathbb{R}^3$을 생성하므로 (나)에 의해 $\operatorname{Hb}(f(z)) = Tx$이다. (1)에 의해 $\mathcal{Q}$의 모든 점이 $\operatorname{Hb}(z)$의 꼴이므로 $T(\mathcal{Q}) \subseteq \mathcal{Q}$이고 $T \in \mathcal{G}$이다. 조건을 만족하는 선형사상은 $e_k$에서의 값이 정해지므로 하나뿐이다.

(ii) $T \in \mathcal{G}$라 하자. $f = \operatorname{Hb}^{-1} \circ T \circ \operatorname{Hb}$로 정한 함수 $f : \mathfrak{H} \to \mathfrak{H}$는 (2)와 $\cosh$가 $0$ 이상인 실수에서 단사라는 것에 의해 쌍곡 등거리사상이고, $T_f = T$이다. $f$와 $g$가 쌍곡 등거리사상이고 $T_f = T_g$이면 $\operatorname{Hb} \circ f = \operatorname{Hb} \circ g$이고, $\operatorname{Hb}$가 단사이므로 $f = g$이다. 따라서 대응은 전단사이다. $T_f \circ T_g$는 모든 $z$에서 $\operatorname{Hb}(z)$를 $\operatorname{Hb}(f(g(z)))$로 보내므로 유일성에 의해 $T_{f \circ g} = T_f \circ T_g$이다. $\operatorname{Isom}(\mathfrak{H})$가 합성으로 군이므로([[isometries-of-the-half-plane|쌍곡 등거리사상 전체]]의 (3)) $\mathcal{G}$도 합성으로 군이고, 대응은 군의 동형사상이다.

(iii) $Tx = x - 2\operatorname{lor}(x, \nu)\nu$로 두면 $T$는 선형사상이고, $\operatorname{lor}(\nu, \nu) = 1$이므로
$$
\begin{aligned}
&\operatorname{lor}(Tx, Ty) \\
&\quad = \operatorname{lor}(x, y) - 4\operatorname{lor}(x, \nu)\operatorname{lor}(y, \nu) \\
&\qquad + 4\operatorname{lor}(x, \nu)\operatorname{lor}(y, \nu) \\
&\quad = \operatorname{lor}(x, y)
\end{aligned}
$$
이다. $x \in \mathcal{Q}$이고 $y = Tx$라 하자. $\operatorname{lor}(y, y) = -1$이므로 $y_3^2 = 1 + y_1^2 + y_2^2$이고 $y_3 \ne 0$이다. 또
$$
\begin{aligned}
&\operatorname{lor}(y, x) \\
&\quad = -1 - 2\operatorname{lor}(x, \nu)^2 < 0
\end{aligned}
$$
이다. $y_3 < 0$이면 $-y \in \mathcal{Q}$이고 (2)에 의해 $\operatorname{lor}(-y, x) \le -1$이어서 $\operatorname{lor}(y, x) \ge 1$이 되어 어긋난다. 따라서 $y_3 > 0$이고 $y \in \mathcal{Q}$이다. 그러므로 $T \in \mathcal{G}$이고 (ii)에 의해 $T = T_f$인 $f \in \operatorname{Isom}(\mathfrak{H})$가 있다. $\nu$는 영벡터가 아니므로 $f(z) = z$인 것은 $\operatorname{lor}(\operatorname{Hb}(z), \nu) = 0$, 곧 (3)의 (i)에 의해 $f_n(z) = 0$인 것과 같다. $f$는 $L_n$의 모든 점을 고정하고 $L_n$ 밖의 점은 고정하지 않으므로, [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]]의 (2)에 의해 $f = \operatorname{Ref}_{L_n}$이다.

**6의 증명.** $\det \operatorname{S}(x) = x_3^2 - x_2^2 - x_1^2 = -\operatorname{lor}(x, x)$이고, 둘째 식은 (가)이다. $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in SL_2(\mathbb{R})$, $z \in \mathfrak{H}$, $w = h_A(z)$라 하자. $\operatorname{Im} w = \operatorname{Im} z/|cz + d|^2$이므로([[half-plane-automorphisms|상반평면의 쌍정칙 자기동형]]의 (1)) (가)에 의해 $\operatorname{Im} z \cdot \operatorname{S}(\operatorname{Hb}(w))$의 네 성분은
$$
\begin{gathered}
|az + b|^2, \\
\operatorname{Re}\bigl((az + b)\overline{(cz + d)}\bigr), \\
|cz + d|^2
\end{gathered}
$$
이고, 차례로 $(1, 1)$ 성분, $(1, 2)$ 성분이자 $(2, 1)$ 성분, $(2, 2)$ 성분이다. 한편 행렬의 곱을 계산하면
$$
A\begin{pmatrix} |z|^2 & \operatorname{Re} z \\ \operatorname{Re} z & 1 \end{pmatrix}A^{\mathsf{T}}
$$
의 같은 자리의 성분은
$$
\begin{gathered}
a^2|z|^2 + 2ab\operatorname{Re} z + b^2, \\
ac|z|^2 + (ad + bc)\operatorname{Re} z + bd, \\
c^2|z|^2 + 2cd\operatorname{Re} z + d^2
\end{gathered}
$$
이고, 이것은 위의 세 수와 같다. 따라서 $x = \operatorname{Hb}(z)$일 때 $\operatorname{S}(T_f(x)) = A\operatorname{S}(x)A^{\mathsf{T}}$이다. $\operatorname{S}$는 선형이므로 양쪽은 $x$에 관해 선형이고, 기저 $e_1$, $e_2$, $e_3$에서 같으므로 모든 $x \in \mathbb{R}^3$에서 같다.
:::

## 예시와 반례

:::example[허수축의 상]
허수축의 정규화된 계수는 $n = (0, 1, 0)$이고 $\operatorname{N}(n) = (1, 0, 0)$이므로, 허수축의 상은 $\mathcal{Q}$의 점 가운데 $x_1 = 0$인 것입니다. 실수 $t$에 대하여 $\operatorname{Hb}(i\exp(t)) = (0, \sinh t, \cosh t)$입니다. $s$도 실수이면
$$
\begin{aligned}
&-\operatorname{lor}\bigl((0, \sinh s, \cosh s), \\
&\qquad\quad (0, \sinh t, \cosh t)\bigr) \\
&\quad = \cosh s\cosh t - \sinh s\sinh t \\
&\quad = \cosh(s - t)
\end{aligned}
$$
이고, 이것은 $d_{\mathfrak{H}}(i\exp(s), i\exp(t)) = |s - t|$와 맞습니다.
:::

:::example[$z$를 $z + 1$로 보내는 등거리사상의 선형사상]
$A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$이고 $f = h_A$이면 (6)에서
$$
\begin{aligned}
T_f(x) = \bigl(&x_1 - x_2 + x_3, \\
&x_1 + \tfrac{1}{2}x_2 + \tfrac{1}{2}x_3, \\
&x_1 - \tfrac{1}{2}x_2 + \tfrac{3}{2}x_3\bigr)
\end{aligned}
$$
을 얻습니다. $T_f(0, 0, 1) = (1, \tfrac{1}{2}, \tfrac{3}{2})$이고 이것은 $\operatorname{Hb}(1 + i)$입니다. $T_f(0, 1, 1) = (0, 1, 1)$이므로 $T_f$는 영벡터가 아닌 벡터를 고정하지만, $\operatorname{lor}((0, 1, 1), (0, 1, 1)) = 0$이어서 이 벡터의 양수 배는 $\mathcal{Q}$에 들지 않습니다. $f$에 고정점이 없는 것과 맞습니다.
:::

:::counterexample[로런츠 형식을 보존하지만 쌍곡면을 벗어나는 선형사상]
$Tx = -x$로 정한 $T$는 모든 $x$, $y$에서 $\operatorname{lor}(Tx, Ty) = \operatorname{lor}(x, y)$를 만족합니다. 그러나 $T(0, 0, 1) = (0, 0, -1)$은 셋째 좌표가 음수이므로 $\mathcal{Q}$에 들지 않습니다. $\mathcal{G}$의 정의에 $T(\mathcal{Q}) \subseteq \mathcal{Q}$를 넣은 까닭입니다.
:::

:::counterexample[원점을 지나지만 쌍곡면과 만나지 않는 평면]
$\nu = (0, 0, 1)$이면 $\operatorname{lor}(x, \nu) = 0$은 $x_3 = 0$이고, $\mathcal{Q}$의 점은 $x_3 > 0$이므로 만나지 않습니다. $\operatorname{lor}(\nu, \nu) = -1$입니다. $\nu = (0, 1, 1)$이면 $\operatorname{lor}(\nu, \nu) = 0$이고 평면은 $x_2 = x_3$인데, (1)에 의해 $\mathcal{Q}$의 점에서는 $x_3 - x_2 > 0$이므로 역시 만나지 않습니다.
:::

## 확인 질문

:::check[$x$, $y \in \mathcal{Q}$이면 $x + y$를 양수로 나누어 $\mathcal{Q}$의 점으로 만들 수 있는가?]
그렇습니다. $\operatorname{lor}(x + y, x + y) = -2 + 2\operatorname{lor}(x, y)$이고 (2)에 의해 이 값은 $-4$ 이하입니다. $s = \sqrt{2 - 2\operatorname{lor}(x, y)}$로 두면 $(x + y)/s$의 로런츠 형식의 값은 $-1$이고 셋째 좌표는 양수입니다. $u = (x + y)/s$이면 $\operatorname{lor}(x, u) = \operatorname{lor}(y, u)$이므로, $u$는 $x$와 $y$가 나타내는 두 점에서 같은 쌍곡 거리에 있는 점입니다.
:::

:::check[허수축에 대한 쌍곡 반사는 어떤 선형사상이 되는가?]
$\nu = (1, 0, 0)$이므로 (5)의 (iii)에 의해 $x - 2x_1\nu = (-x_1, x_2, x_3)$입니다. $\operatorname{ref}_0(z) = -\overline{z}$는 $\operatorname{Im} z$와 $|z|^2$을 그대로 두고 $\operatorname{Re} z$의 부호만 바꾸므로, $\operatorname{Hb}$의 식에서도 같은 결과가 나옵니다.
:::
