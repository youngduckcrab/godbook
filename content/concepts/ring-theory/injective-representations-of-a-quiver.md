---
title: 퀴버의 단사표현
title_en: Injective Representations of a Quiver
aliases: [단사표현, 꼭짓점의 단사표현, injective representation of a quiver, indecomposable injective representation]
kind: theorem
field: ring-theory
msc: ["16G20", "16D50"]
level: undergrad
summary: 반대 퀴버의 사영표현의 쌍대표현이 단사표현이다. 꼭짓점의 단사표현으로 들어가는 사상은 그 꼭짓점의 선형 범함수 하나로 정해지고, 그래서 부분표현에서 정한 사상을 전체로 늘릴 수 있다. 비순환 퀴버의 단사표현은 모두 꼭짓점의 단사표현의 직합이다.
requires: [field, quiver, representation-of-a-quiver, subrepresentation-and-quotient-representation, direct-sum-of-quiver-representations, dual-quiver-representation, dual-space, path-in-a-quiver, projective-representations-of-a-quiver, indecomposable-module]
sources:
  - ref: krause-quivers-reflection-functors
    loc: "1.7 Projective and injective representations, p.4–5, Lemma 1.7.1, Lemma 1.7.2, p.4, Lemma 1.7.3, p.4–5, Remark 1.7.4, p.5; 1.5 Duality, Lemma 1.5.1, p.3"
    checked: original
    note: "I(i) 를 반대 퀴버의 P(i) 의 쌍대로 보는 것, Hom(X, I(i)) 와 X_i 의 쌍대공간의 동형을 Lemma 1.5.1 로 얻는 것, 둘씩 동형이 아니라는 것과 End, 단사인 사상을 따라 늘린다는 것이 있다. 출처는 퀴버가 비순환이라는 가정을 유한차원과 End 를 말할 때만 두고, 이 항목은 꼭짓점의 단사표현을 처음부터 비순환 퀴버에서만 만든다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Problem 5.41 (a), p.97"
    checked: original
    note: "딘킨 퀴버에서, 들어오는 화살표가 없는 꼭짓점의 1차원 표현을 둘째 자리에 둔 Ext¹ 이 모두 0 임을 보이라는 문제이다. 이 항목은 모든 비순환 퀴버를 다루고, (1)의 (iii)에서는 그런 꼭짓점의 단순표현이 단사표현이라는 것으로 나온다. 풀이는 없다."
proof: full
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체 위 무작위 표현의 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$는 [[quiver|퀴버]], $Q^{\mathrm{op}}$는 그 반대 퀴버이다. 표현과 사상, $\operatorname{Hom}_Q$, 차원벡터, $\mathsf{S}_i$는 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것, 부분표현, 몫표현, 단사인 사상은 [[subrepresentation-and-quotient-representation|퀴버의 부분표현과 몫표현]]의 것, 직합과 내부 직합은 [[direct-sum-of-quiver-representations|퀴버의 표현의 직합]]의 것이다. 쌍대표현 $V^\vee$와 $f^\vee$는 [[dual-quiver-representation|쌍대표현]]의 것이고 쌍대기저는 [[dual-space|쌍대공간과 쌍대기저]]의 것, $\operatorname{Path}_Q(i, j)$, $\varepsilon_i$, $p^{\mathrm{op}}$, 비순환 퀴버는 [[path-in-a-quiver|퀴버의 경로]]의 것, 사영표현과 $\mathsf{P}_i(Q)$는 [[projective-representations-of-a-quiver|퀴버의 사영표현]]의 것이다. 직기약 표현은 [[indecomposable-module|직기약가군과 직기약 표현]]의 것이다.

**단사표현.** 유한차원 표현 $I$가 **단사표현**(injective representation)인 것은 정확히 모든 유한차원 표현 $V$, $V'$과 모든 단사인 사상 $\iota : V' \to V$, 모든 사상 $\varphi : V' \to I$에 대하여 $\psi \circ \iota = \varphi$인 사상 $\psi : V \to I$가 있을 때이다.

**꼭짓점의 단사표현.** $Q$가 비순환 퀴버이고 $i \in Q_0$이라 하자. $Q^{\mathrm{op}}$도 비순환 퀴버이므로 $\mathsf{P}_i(Q^{\mathrm{op}})$는 $Q^{\mathrm{op}}$의 유한차원 표현이다. $Q$의 표현 $\mathsf{P}_i(Q^{\mathrm{op}})^\vee$를 $\mathsf{I}_i$로 쓴다.

다음이 성립한다. (2)–(5)와 (1)의 (iii)에서 $Q$는 비순환 퀴버이고 $i, j \in Q_0$이다.

1. (쌍대와 직합)
   - (i) $Q$의 유한차원 표현 $I$가 단사표현인 것은 정확히 $I^\vee$가 $Q^{\mathrm{op}}$의 사영표현일 때이다. $Q$의 유한차원 표현 $P$가 사영표현인 것은 정확히 $P^\vee$가 $Q^{\mathrm{op}}$의 단사표현일 때이다.
   - (ii) 단사표현과 동형인 표현은 단사표현이다. $n \ge 0$이고 $I^{(1)}, \dots, I^{(n)}$이 유한차원 표현의 열이면, $\bigoplus_{k=1}^{n} I^{(k)}$가 단사표현인 것은 정확히 모든 $I^{(k)}$가 단사표현일 때이다. $I$가 단사표현이고 $X$가 유한차원 표현이며 $\iota : I \to X$가 단사인 사상이면, $r \circ \iota = 1_I$인 사상 $r : X \to I$가 있다.
   - (iii) $Q$가 비순환 퀴버이면 $\mathsf{I}_i$는 단사표현이다. $\mathsf{I}_i \cong \mathsf{S}_i$인 것은 정확히 $i$로 들어오는 화살표가 없을 때이다.
2. (경로로 된 기저) $(\underline{\dim}\,\mathsf{I}_i)_j = |\operatorname{Path}_Q(j, i)|$이고 $(\underline{\dim}\,\mathsf{I}_i)_i = 1$이다. $p \in \operatorname{Path}_Q(j, i)$마다, $q \in \operatorname{Path}_Q(j, i)$에 대하여 $q^{\mathrm{op}}$에서의 값이 $q = p$이면 $1$, $q \ne p$이면 $0$인 $(\mathsf{I}_i)_j$의 원소를 $\hat{p}$로 쓰면, $\hat{p}$들은 $(\mathsf{I}_i)_j$의 기저이다. $a \in Q_1$이고 $\mathsf{s}(a) = j$이면 $(\mathsf{I}_i)_a$는, $p = p'a$인 경로 $p'$이 있으면 $\hat{p}$를 $\hat{p'}$으로, 그런 경로가 없으면 $\hat{p}$를 $0$으로 보낸다.
3. ($\mathsf{I}_i$로 들어가는 사상) $V$가 유한차원 표현이면, $f$를 $x \in V_i$에서의 값이 $f_i(x)(\varepsilon_i)$인 범함수로 보내는 함수는 벡터공간의 동형사상 $\operatorname{Hom}_Q(V, \mathsf{I}_i) \to V_i^\vee$이다. 따라서 $\dim_F \operatorname{Hom}_Q(V, \mathsf{I}_i) = \dim_F V_i$이고, $\dim_F \operatorname{Hom}_Q(\mathsf{S}_j, \mathsf{I}_i)$는 $i = j$이면 $1$, $i \ne j$이면 $0$이다. $\operatorname{End}_Q(\mathsf{I}_i) = \{c\,1_{\mathsf{I}_i} : c \in F\}$이고, $i \ne j$이면 $\mathsf{I}_i$와 $\mathsf{I}_j$는 동형이 아니다.
4. (하나뿐인 극소 부분표현) $\mathsf{I}_i$의 부분표현 $T$로서 $T \cong \mathsf{S}_i$이고, $\mathsf{I}_i$의 $0$이 아닌 모든 부분표현에 포함되는 것이 있다. 따라서 $\mathsf{I}_i$는 직기약 표현이다.
5. (모든 단사표현) $i_1, \dots, i_n$이 $Q_0$의 나열이라 하고, 정수 $m_i \ge 0$에 대하여 $\mathsf{I}_{i_1}^{m_{i_1}} \oplus \cdots \oplus \mathsf{I}_{i_n}^{m_{i_n}}$을 $\bigoplus_{i \in Q_0} \mathsf{I}_i^{m_i}$로 쓴다.
   - (i) $V$가 유한차원 표현이면 단사인 사상 $V \to \bigoplus_{i \in Q_0} \mathsf{I}_i^{\dim_F V_i}$가 있다.
   - (ii) 유한차원 표현 $I$가 단사표현인 것은 정확히 $I \cong \bigoplus_{i \in Q_0} \mathsf{I}_i^{m_i}$인 정수 $m_i \ge 0$이 있을 때이다. 이때 $m_i = \dim_F \operatorname{Hom}_Q(\mathsf{S}_i, I)$이다.
   - (iii) 직기약 표현인 단사표현은 정확히 하나의 $i$에 대한 $\mathsf{I}_i$와 동형이다.
:::

:::english
$F$ is a field, $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$ is a quiver and $Q^{\mathrm{op}}$ is its opposite quiver. Representations and morphisms, $\operatorname{Hom}_Q$, dimension vectors and $\mathsf{S}_i$; subrepresentations, quotients and injective morphisms; direct sums and internal direct sums; the dual representation $V^\vee$ and $f^\vee$; dual bases; $\operatorname{Path}_Q(i, j)$, $\varepsilon_i$, $p^{\mathrm{op}}$ and acyclic quivers; projective representations and $\mathsf{P}_i(Q)$; and indecomposable representations are as in the items on them.

**Injective representations.** A finite-dimensional representation $I$ is an **injective representation** exactly when for all finite-dimensional representations $V$, $V'$, every injective morphism $\iota : V' \to V$ and every morphism $\varphi : V' \to I$ there is a morphism $\psi : V \to I$ with $\psi \circ \iota = \varphi$.

**The injective representation of a vertex.** Let $Q$ be acyclic and $i \in Q_0$. Since $Q^{\mathrm{op}}$ is acyclic as well, $\mathsf{P}_i(Q^{\mathrm{op}})$ is a finite-dimensional representation of $Q^{\mathrm{op}}$. Write $\mathsf{I}_i$ for the representation $\mathsf{P}_i(Q^{\mathrm{op}})^\vee$ of $Q$.

The following hold. In (2)–(5) and in (1)(iii), $Q$ is acyclic and $i, j \in Q_0$.

1. (Duality and direct sums)
   - (i) A finite-dimensional representation $I$ of $Q$ is injective exactly when $I^\vee$ is a projective representation of $Q^{\mathrm{op}}$. A finite-dimensional representation $P$ of $Q$ is projective exactly when $P^\vee$ is an injective representation of $Q^{\mathrm{op}}$.
   - (ii) A representation isomorphic to an injective representation is injective. If $n \ge 0$ and $I^{(1)}, \dots, I^{(n)}$ are finite-dimensional representations, then $\bigoplus_{k=1}^{n} I^{(k)}$ is injective exactly when every $I^{(k)}$ is injective. If $I$ is injective, $X$ is finite-dimensional and $\iota : I \to X$ is an injective morphism, then there is a morphism $r : X \to I$ with $r \circ \iota = 1_I$.
   - (iii) If $Q$ is acyclic, then $\mathsf{I}_i$ is an injective representation. We have $\mathsf{I}_i \cong \mathsf{S}_i$ exactly when no arrow enters $i$.
2. (Basis from paths) $(\underline{\dim}\,\mathsf{I}_i)_j = |\operatorname{Path}_Q(j, i)|$ and $(\underline{\dim}\,\mathsf{I}_i)_i = 1$. For $p \in \operatorname{Path}_Q(j, i)$ write $\hat{p}$ for the element of $(\mathsf{I}_i)_j$ whose value at $q^{\mathrm{op}}$, for $q \in \operatorname{Path}_Q(j, i)$, is $1$ if $q = p$ and $0$ if $q \ne p$; the $\hat{p}$ form a basis of $(\mathsf{I}_i)_j$. If $a \in Q_1$ and $\mathsf{s}(a) = j$, then $(\mathsf{I}_i)_a$ sends $\hat{p}$ to $\hat{p'}$ if there is a path $p'$ with $p = p'a$, and to $0$ if there is no such path.
3. (Morphisms into $\mathsf{I}_i$) If $V$ is a finite-dimensional representation, then sending $f$ to the functional with value $f_i(x)(\varepsilon_i)$ at $x \in V_i$ is an isomorphism of vector spaces $\operatorname{Hom}_Q(V, \mathsf{I}_i) \to V_i^\vee$. Hence $\dim_F \operatorname{Hom}_Q(V, \mathsf{I}_i) = \dim_F V_i$, and $\dim_F \operatorname{Hom}_Q(\mathsf{S}_j, \mathsf{I}_i)$ is $1$ if $i = j$ and $0$ if $i \ne j$. We have $\operatorname{End}_Q(\mathsf{I}_i) = \{c\,1_{\mathsf{I}_i} : c \in F\}$, and $\mathsf{I}_i$ and $\mathsf{I}_j$ are not isomorphic when $i \ne j$.
4. (The unique minimal subrepresentation) There is a subrepresentation $T$ of $\mathsf{I}_i$ with $T \cong \mathsf{S}_i$ that is contained in every nonzero subrepresentation of $\mathsf{I}_i$. Hence $\mathsf{I}_i$ is an indecomposable representation.
5. (All injective representations) Let $i_1, \dots, i_n$ be an enumeration of $Q_0$, and for integers $m_i \ge 0$ write $\bigoplus_{i \in Q_0} \mathsf{I}_i^{m_i}$ for $\mathsf{I}_{i_1}^{m_{i_1}} \oplus \cdots \oplus \mathsf{I}_{i_n}^{m_{i_n}}$.
   - (i) If $V$ is a finite-dimensional representation, there is an injective morphism $V \to \bigoplus_{i \in Q_0} \mathsf{I}_i^{\dim_F V_i}$.
   - (ii) A finite-dimensional representation $I$ is injective exactly when there are integers $m_i \ge 0$ with $I \cong \bigoplus_{i \in Q_0} \mathsf{I}_i^{m_i}$. In that case $m_i = \dim_F \operatorname{Hom}_Q(\mathsf{S}_i, I)$.
   - (iii) An injective representation that is indecomposable is isomorphic to $\mathsf{I}_i$ for exactly one $i$.
:::

## 직관

사영표현은 나가는 사상이 자유로운 표현이었습니다. 화살표를 모두 뒤집고 공간을 모두 쌍대공간으로 바꾸면 들어오는 사상이 자유로운 표현이 됩니다. 이것이 단사표현입니다.

$\mathsf{P}_i$가 $i$의 씨앗에서 경로를 따라 퍼져 나간 표현이라면, $\mathsf{I}_i$는 경로를 따라 $i$로 모여드는 표현입니다. $j$에서 $i$로 가는 경로마다 $j$에 기저 벡터가 하나 있고, 화살표를 하나 지나면 경로의 앞부분이 한 칸 지워집니다. 지울 앞부분이 맞지 않으면 $0$이 됩니다. 남은 경로가 $\varepsilon_i$뿐이면 $i$에 도착한 것입니다.

$V$에서 $\mathsf{I}_i$로 가는 사상은 $V_i$의 벡터를 수로 재는 범함수 하나로 정해집니다. 다른 꼭짓점 $j$의 벡터 $x$를 어디로 보낼지는, $x$를 경로마다 $i$까지 옮겨 그 범함수로 잰 값이 말해 줍니다. 부분표현 위의 범함수는 전체로 늘릴 수 있으므로 사상도 늘릴 수 있습니다.

이 항목은 유한차원 표현끼리만 견줍니다. 무한차원 표현까지 넣은 단사성은 다루지 않습니다.

## 증명

:::idea
단사인 사상의 쌍대는 전사이고, 두 번 뒤집으면 처음으로 돌아온다. 그래서 올림의 그림을 뒤집으면 늘림의 그림이 된다. 나머지는 사영표현의 정리를 $Q^{\mathrm{op}}$에 쓰고 쌍대표현의 정리로 옮긴다.
:::

:::hint
(3): $P = \mathsf{P}_i(Q^{\mathrm{op}})$라 하면 $f : V \to P^\vee$의 쌍대 $f^\vee : P^{\vee\vee} \to V^\vee$를 얻고, $\eta_P$와 합성하면 $P$에서 $V^\vee$로 가는 사상이 된다.
:::

:::proof
증명에서 $\mathsf{P}^{\ast}_i = \mathsf{P}_i(Q^{\mathrm{op}})$로 쓴다. 곧 $\mathsf{I}_i = (\mathsf{P}^{\ast}_i)^\vee$이다.

**(1)의 증명.** (i) $P$가 $Q$의 사영표현이라 하고 $P^\vee$가 $Q^{\mathrm{op}}$의 단사표현임을 보이자. $\iota : Y' \to Y$가 $Q^{\mathrm{op}}$의 유한차원 표현 사이의 단사인 사상이고 $\varphi : Y' \to P^\vee$가 사상이라 하자. [[dual-quiver-representation|쌍대표현]]의 (3)의 (ii)에 의해 $\iota^\vee : Y^\vee \to Y'^\vee$는 $Q$의 표현의 전사인 사상이다. $\varphi^\vee \circ \eta_P : P \to Y'^\vee$의 $\iota^\vee$에 대한 올림 $\psi_0 : P \to Y^\vee$가 있다. $\iota^\vee \circ \psi_0 = \varphi^\vee \circ \eta_P$의 쌍대는 $\psi_0^\vee \circ \iota^{\vee\vee} = \eta_P^\vee \circ \varphi^{\vee\vee}$이다. $\psi = \psi_0^\vee \circ \eta_Y : Y \to P^\vee$로 두면 쌍대표현의 (2)에 의해
$$
\begin{aligned}
\psi \circ \iota &= \psi_0^\vee \circ \iota^{\vee\vee} \circ \eta_{Y'} \\
&= \eta_P^\vee \circ \varphi^{\vee\vee} \circ \eta_{Y'} \\
&= \eta_P^\vee \circ \eta_{P^\vee} \circ \varphi
\end{aligned}
$$
이다. $\xi \in P_j^\vee$와 $x \in P_j$에서 $\eta_{P}^\vee(\eta_{P^\vee}(\xi))(x) = \eta_{P^\vee}(\xi)(\eta_P(x)) = \eta_P(x)(\xi) = \xi(x)$이므로 $\eta_P^\vee \circ \eta_{P^\vee}$는 항등사상이고 $\psi \circ \iota = \varphi$이다.

$I$가 $Q$의 단사표현이라 하고 $I^\vee$가 $Q^{\mathrm{op}}$의 사영표현임을 보이자. $\pi : Y \to Y'$이 $Q^{\mathrm{op}}$의 유한차원 표현 사이의 전사인 사상이고 $\varphi : I^\vee \to Y'$이 사상이라 하자. $\pi^\vee : Y'^\vee \to Y^\vee$는 단사이므로, 사상 $\eta_I^{-1} \circ \varphi^\vee : Y'^\vee \to I$에 대하여 $\psi_0 \circ \pi^\vee = \eta_I^{-1} \circ \varphi^\vee$인 $\psi_0 : Y^\vee \to I$가 있다. 쌍대를 취하면 $\pi^{\vee\vee} \circ \psi_0^\vee = \varphi^{\vee\vee} \circ (\eta_I^{-1})^\vee$이다. $\psi = \eta_Y^{-1} \circ \psi_0^\vee : I^\vee \to Y$로 두면
$$
\begin{aligned}
\pi \circ \psi &= \eta_{Y'}^{-1} \circ \pi^{\vee\vee} \circ \psi_0^\vee \\
&= \eta_{Y'}^{-1} \circ \varphi^{\vee\vee} \circ (\eta_I^{-1})^\vee \\
&= \varphi \circ \eta_{I^\vee}^{-1} \circ (\eta_I^\vee)^{-1}
\end{aligned}
$$
이고, 앞의 계산에 의해 $\eta_I^\vee \circ \eta_{I^\vee}$는 항등사상이므로 $\pi \circ \psi = \varphi$이다.

두 역방향을 보인다. $I^\vee$가 $Q^{\mathrm{op}}$의 사영표현이면 방금 보인 첫째 것을 $Q^{\mathrm{op}}$에 써서 $I^{\vee\vee}$가 $Q$의 단사표현이다. $P^\vee$가 $Q^{\mathrm{op}}$의 단사표현이면 둘째 것을 $Q^{\mathrm{op}}$에 써서 $P^{\vee\vee}$가 $Q$의 사영표현이다. $\eta_P$는 동형사상이므로 [[projective-representations-of-a-quiver|퀴버의 사영표현]]의 (3)의 (ii)에 의해 $P$는 사영표현이다. $I \cong I^{\vee\vee}$가 단사표현이라는 것은 아래 (ii)의 첫째 문장에서 나온다.

(ii) $\theta : I \to I'$이 동형사상이고 $I$가 단사표현이라 하자. $\iota : V' \to V$가 단사이고 $\varphi : V' \to I'$이 사상이면 $\psi \circ \iota = \theta^{-1} \circ \varphi$인 $\psi$가 있고 $(\theta \circ \psi) \circ \iota = \varphi$이다. 이 문장은 (i)을 쓰지 않았다. $X = \bigoplus_{k=1}^{n} I^{(k)}$이면 쌍대표현의 (5)에 의해 $X^\vee \cong \bigoplus_{k=1}^{n} (I^{(k)})^\vee$이다. 그러므로 (i)과 퀴버의 사영표현의 (3)의 (ii)를 $Q^{\mathrm{op}}$에 쓰면 직합에 관한 문장이 나온다. 끝으로 $\varphi = 1_I$에 정의를 쓰면 $r \circ \iota = 1_I$인 $r$이 있다.

(iii) $\mathsf{P}^{\ast}_i$는 $Q^{\mathrm{op}}$의 사영표현이므로 (i)에 의해 $\mathsf{I}_i$는 단사표현이다. $Q^{\mathrm{op}}$에서 $i$에서 나가는 화살표는 $Q$에서 $i$로 들어오는 화살표이다. 이것이 없으면 퀴버의 사영표현의 (1)의 (iii)에 의해 $\mathsf{P}^{\ast}_i \cong \mathsf{S}_i$이고, 쌍대표현의 (6)에 의해 $\mathsf{I}_i \cong \mathsf{S}_i$이다. 거꾸로 $\mathsf{I}_i \cong \mathsf{S}_i$이면 $\mathsf{I}_i$의 쌍대표현은 $\mathsf{P}^{\ast}_i$와도, $Q^{\mathrm{op}}$의 $\mathsf{S}_i$와도 동형이므로 같은 (1)의 (iii)에 의해 그런 화살표가 없다.

**(2)의 증명.** 퀴버의 사영표현의 (1)의 (i)에 의해 $(\mathsf{P}^{\ast}_i)_j$는 $\operatorname{Path}_{Q^{\mathrm{op}}}(i, j)$를 기저로 갖고, [[path-in-a-quiver|퀴버의 경로]]의 (5)에 의해 이 집합의 원소는 정확히 $q \in \operatorname{Path}_Q(j, i)$에 대한 $q^{\mathrm{op}}$이며 $q$마다 다르다. 따라서 $\hat{p}$들은 이 기저의 쌍대기저이다. $Q$에서 $i$에서 $i$로 가는 경로는 $\varepsilon_i$뿐이므로 $(\underline{\dim}\,\mathsf{I}_i)_i = 1$이다.

$a : j \to l$이 $Q$의 화살표라 하자. $Q^{\mathrm{op}}$에서 $a$는 $l \to j$이고, $(\mathsf{P}^{\ast}_i)_a$는 $q \in \operatorname{Path}_Q(l, i)$에 대한 $q^{\mathrm{op}}$를 $aq^{\mathrm{op}} = (qa)^{\mathrm{op}}$로 보낸다. $(\mathsf{I}_i)_a$는 그 쌍대사상이므로 $(\mathsf{I}_i)_a(\hat{p})$의 $q^{\mathrm{op}}$에서의 값은 $\hat{p}((qa)^{\mathrm{op}})$이고, 이것은 $qa = p$이면 $1$, 아니면 $0$이다. 퀴버의 경로의 (1)의 (ii)에 의해 $qa = p$인 $q$는 많아야 하나이다. 있으면 그것을 $p'$이라 할 때 이 범함수는 $\hat{p'}$이고, 없으면 $0$이다.

**(3)의 증명.** 쌍대표현의 (1)의 (ii)에 의해 $f$를 $f^\vee$로 보내는 함수는 동형사상 $\operatorname{Hom}_Q(V, (\mathsf{P}^{\ast}_i)^\vee) \to \operatorname{Hom}_{Q^{\mathrm{op}}}((\mathsf{P}^{\ast}_i)^{\vee\vee}, V^\vee)$이다. 동형사상 $\eta$를 $\mathsf{P}^{\ast}_i$의 이중 쌍대 사상이라 하면, $f^\vee$를 $f^\vee \circ \eta$로 보내는 함수는 $\operatorname{Hom}_{Q^{\mathrm{op}}}(\mathsf{P}^{\ast}_i, V^\vee)$로의 동형사상이다. 퀴버의 사영표현의 (2)의 (i)에 의해 $h$를 $h_i(\varepsilon_i)$로 보내는 함수는 $\operatorname{Hom}_{Q^{\mathrm{op}}}(\mathsf{P}^{\ast}_i, V^\vee)$에서 $V_i^\vee$로의 동형사상이다. 셋을 합성하면 $f$는 $f_i^\vee(\eta_i(\varepsilon_i)) = \eta_i(\varepsilon_i) \circ f_i$로 가고, 그 $x$에서의 값은 $f_i(x)(\varepsilon_i)$이다.

차원에 관한 두 문장은 $\dim_F V_i^\vee = \dim_F V_i$라는 것과, 거기에서 $V = \mathsf{S}_j$인 경우이다. $V = \mathsf{I}_i$이면 (2)에 의해 $\operatorname{End}_Q(\mathsf{I}_i)$는 $1$차원이고 $1_{\mathsf{I}_i} \ne 0$을 원소로 갖는다. $\mathsf{I}_i \cong \mathsf{I}_j$이면 $\dim_F \operatorname{Hom}_Q(\mathsf{S}_i, \mathsf{I}_j) = \dim_F \operatorname{Hom}_Q(\mathsf{S}_i, \mathsf{I}_i) = 1$이므로 $i = j$이다.

**(4)의 증명.** $N = \mathfrak{r}\mathsf{P}^{\ast}_i$라 하고 $T = N^{\perp}$를 쌍대표현의 소멸 부분표현이라 하자. 쌍대표현의 (4)와 (6), 퀴버의 사영표현의 (1)의 (iii)에 의해 $T \cong (\mathsf{P}^{\ast}_i/N)^\vee \cong \mathsf{S}_i$이다. $U$가 $\mathsf{I}_i$의 $0$이 아닌 부분표현이면 쌍대표현의 (4)에 의해 $U = M^{\perp}$인 $\mathsf{P}^{\ast}_i$의 부분표현 $M$이 있다. $(\mathsf{P}^{\ast}_i)^{\perp} = 0$이므로 $M \ne \mathsf{P}^{\ast}_i$이고, 퀴버의 사영표현의 (4)에 의해 $M \subseteq N$이다. 따라서 $T = N^{\perp} \subseteq M^{\perp} = U$이다. 부분표현 $U$와 $U'$이 모두 $0$이 아니면 둘 다 $T \ne 0$을 포함하므로 $U \cap U' \ne 0$이고, $\mathsf{I}_i$는 둘의 내부 직합이 아니다. $\mathsf{I}_i \ne 0$이므로 $\mathsf{I}_i$는 직기약 표현이다.

**(5)의 증명.** (i) $V^\vee$는 $Q^{\mathrm{op}}$의 유한차원 표현이고 차원벡터가 $V$와 같다. 퀴버의 사영표현의 (5)의 (i)에 의해 전사인 사상 $\rho : \bigoplus_{i} (\mathsf{P}^{\ast}_i)^{\dim_F V_i} \to V^\vee$가 있다. $\rho^\vee \circ \eta_V$는 $V$에서 이 직합의 쌍대표현으로 가는 단사인 사상이고, 쌍대표현의 (5)에 의해 그 쌍대표현은 $\bigoplus_{i} \mathsf{I}_i^{\dim_F V_i}$와 동형이다.

(ii) $\mathsf{I}_i$들의 직합과 그것과 동형인 표현은 (1)의 (ii)와 (iii)에 의해 단사표현이다. $I$가 단사표현이면 (1)의 (i)에 의해 $I^\vee$는 $Q^{\mathrm{op}}$의 사영표현이므로 퀴버의 사영표현의 (5)의 (ii)에 의해 $I^\vee \cong \bigoplus_{i} (\mathsf{P}^{\ast}_i)^{m_i}$이다. 쌍대를 취하면 $I \cong I^{\vee\vee} \cong \bigoplus_{i} \mathsf{I}_i^{m_i}$이다. [[direct-sum-of-quiver-representations|퀴버의 표현의 직합]]의 (4)와 이 항목의 (3)에 의해 $\dim_F \operatorname{Hom}_Q(\mathsf{S}_i, I) = m_i$이다.

(iii) $I$가 직기약 표현인 단사표현이면 $I \ne 0$이므로 (ii)에서 $m_i \ge 1$인 $i$가 있고 $I \cong \mathsf{I}_i \oplus X$인 $X$가 있다. $\mathsf{I}_i \ne 0$이므로 [[indecomposable-module|직기약가군과 직기약 표현]]의 (2)의 (ii)에 의해 $X = 0$이고 $I \cong \mathsf{I}_i$이다. $i$가 하나뿐인 것은 (3)이다.
:::

## 예시와 반례

:::example[한 방향인 한 줄]
꼭짓점이 $1, \dots, n$이고 화살표가 $k + 1 \to k$인 퀴버에서 $j$에서 $i$로 가는 경로는 $j \ge i$일 때 하나, 아니면 없습니다. 따라서 $\mathsf{I}_i$는 $i, i + 1, \dots, n$에서 $1$차원이고 그 사이의 화살표에서 동형사상입니다. $\mathsf{I}_1$과 $\mathsf{P}_n$은 둘 다 모든 꼭짓점에서 $1$차원이고 서로 동형입니다. 곧 사영표현이면서 단사표현인 표현이 있습니다.
:::

:::example[크로네커 퀴버]
$a, b : 1 \to 2$이면 $\mathsf{I}_1 \cong \mathsf{S}_1$이고, $\mathsf{I}_2$는 $1$에서 $\hat{a}$, $\hat{b}$를, $2$에서 $\hat{\varepsilon_2}$를 기저로 갖습니다. $(\mathsf{I}_2)_a$는 $\hat{a}$를 $\hat{\varepsilon_2}$로, $\hat{b}$를 $0$으로 보내고, $(\mathsf{I}_2)_b$는 $\hat{b}$를 $\hat{\varepsilon_2}$로, $\hat{a}$를 $0$으로 보냅니다. 차원벡터는 $1$에서 $2$, $2$에서 $1$로, $\mathsf{P}_1$의 것과 자리가 바뀌어 있습니다.
:::

:::counterexample[사영표현이 단사표현이 아닐 수 있다]
$1 \to 2$에서 $\mathsf{P}_2 \cong \mathsf{S}_2$는 사영표현입니다. $\mathsf{P}_1$은 두 꼭짓점에서 $1$차원이고 $\mathsf{S}_2$와 동형인 부분표현 $\mathfrak{r}\mathsf{P}_1$을 갖습니다. $\mathsf{S}_2$의 항등사상이 $\mathsf{P}_1$로 늘어난다면 $r_2 \ne 0$인 사상 $r : \mathsf{P}_1 \to \mathsf{S}_2$가 있어야 합니다. 그러나 $r_2 \circ (\mathsf{P}_1)_a = 0$이고 $(\mathsf{P}_1)_a$는 전사이므로 $r_2 = 0$입니다.
:::

## 확인 질문

:::check[들어오는 화살표도 나가는 화살표도 없는 꼭짓점 i 에서 𝖯_i 와 𝖨_i 는 무엇일까요?]
비순환 퀴버에서 둘 다 $\mathsf{S}_i$와 동형입니다. 화살표가 하나도 없는 퀴버에서는 모든 유한차원 표현이 $\mathsf{S}_i$들의 직합이므로 모두 사영표현이고 단사표현입니다.
:::

:::check[화살표가 1 → 3, 2 → 3 인 퀴버에서 𝖨_3 의 차원벡터는 무엇이고, 𝖨_3 의 극소 부분표현은 어디에 있을까요?]
$1$, $2$, $3$에서 $3$으로 가는 경로가 하나씩이므로 차원벡터는 $(1, 1, 1)$입니다. 두 화살표에서 모두 동형사상입니다. $0$이 아닌 모든 부분표현에 들어 있는 $T \cong \mathsf{S}_3$은 꼭짓점 $3$에만 있습니다.
:::
