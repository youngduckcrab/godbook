---
title: 퀴버의 사영표현
title_en: Projective Representations of a Quiver
aliases: [사영표현, 꼭짓점의 사영표현, projective representation of a quiver, indecomposable projective representation]
kind: theorem
field: ring-theory
msc: ["16G20", "16D40"]
level: undergrad
summary: 꼭짓점에서 시작하는 경로를 기저로 하는 표현에서 다른 표현으로 가는 사상은 그 꼭짓점의 벡터 하나로 정해진다. 그래서 이 표현에서 나가는 사상은 전사를 따라 언제나 올라간다. 비순환 퀴버에서는 이런 성질을 갖는 유한차원 표현이 모두 꼭짓점의 사영표현의 직합이고, 각각이 몇 번 나오는지도 하나로 정해진다.
requires: [field, quiver, representation-of-a-quiver, subrepresentation-and-quotient-representation, direct-sum-of-quiver-representations, path-in-a-quiver, path-algebra, representations-as-modules-over-the-path-algebra, indecomposable-module, strong-induction, simple-representations-of-a-quiver]
sources:
  - ref: krause-quivers-reflection-functors
    loc: "1.7 Projective and injective representations, p.4–5, Lemma 1.7.1, Lemma 1.7.2, p.4, Lemma 1.7.3, p.4–5, Remark 1.7.4, p.5; 7.1 Irreducible morphisms between indecomposable projectives, Lemma 7.1.1, p.21"
    checked: original
    note: "1.7 이 P(i), Hom(P(i), X) 와 X_i 의 동형, 둘씩 동형이 아니라는 것, 비순환일 때의 유한차원과 End, 전사에 대한 올림을 다룬다. 출처는 k 위의 자유 벡터공간으로 P(i) 를 적고, 이 항목은 경로 대수의 왼쪽 아이디얼이 주는 표현으로 적는다. 하나뿐인 극대 부분표현은 Lemma 7.1.1 에 있고, 부분표현이 P(i) 와 같은 것은 길이 0 인 경로를 품을 때라는 증명도 거기에 있다. Remark 1.7.4 는 올림의 성질을 아무 표현에서 말하고, 이 항목의 정의는 유한차원 표현 사이의 전사만 본다."
  - ref: etingof-introduction-to-representation-theory
    loc: "1.2 Algebras, p.7; 7절의 머리말, p.106; 7.1 Projective modules, Theorem 7.1, Definition 7.2, p.106; 7.3 Projective covers, Theorem 7.6, p.107"
    checked: original
    note: "대수 위의 사영 가군의 네 조건과, 유한차원 대수의 직기약 유한생성 사영 가군이 단순가군과 하나씩 맞는다는 것이 있다. 출처는 따로 말하지 않으면 체가 대수적으로 닫혔다고 두고(p.7) 7절의 머리말에서도 그렇게 두며, 근기로 나눈 몫의 멱등원을 올려 증명한다. Theorem 7.6 의 (i)은 사영 가군 P_i 를 dim Hom(P_i, M_j) 가 i = j 이면 1, 아니면 0 이라는 것으로 정하고, (2)의 (iv)가 꼭짓점의 사영표현과 단순표현에서 같은 값을 준다. 이 항목의 (5)는 아무 체에서, 꼭짓점의 사영표현을 직합인자로 하나씩 떼어 내어 증명한다."
proof: full
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체 위 무작위 표현의 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$는 [[quiver|퀴버]]이다. 표현, 사상, $\operatorname{Hom}_Q$, $\operatorname{End}_Q$, 차원벡터, $\mathsf{S}_i$는 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것, 부분표현, 몫표현, 핵과 상, 전사인 사상은 [[subrepresentation-and-quotient-representation|퀴버의 부분표현과 몫표현]]의 것, 직합과 내부 직합은 [[direct-sum-of-quiver-representations|퀴버의 표현의 직합]]의 것이다. 경로, $\varepsilon_i$, $\operatorname{Path}_Q(i, j)$, 경로 $p$가 주는 사상 $V_p$, 비순환 퀴버는 [[path-in-a-quiver|퀴버의 경로]]의 것이고, $FQ$와 무한할 수 있는 기저는 [[path-algebra|경로 대수]]의 것, 가군 $M$이 주는 표현 $\mathsf{V}(M)$은 [[representations-as-modules-over-the-path-algebra|표현은 경로 대수의 가군이다]]의 것이다. 직기약 표현은 [[indecomposable-module|직기약가군과 직기약 표현]]의 것이다.

**꼭짓점의 사영표현.** $i \in Q_0$일 때 왼쪽 $FQ$-가군 $FQ\varepsilon_i$가 주는 표현 $\mathsf{V}(FQ\varepsilon_i)$를 $\mathsf{P}_i$로 쓴다. 곧 $j \in Q_0$에서는 $(\mathsf{P}_i)_j = \varepsilon_jFQ\varepsilon_i$이고, 화살표 $a$에서는 $x$를 $ax$로 보내는 선형사상이다. 퀴버를 밝혀야 하면 $\mathsf{P}_i(Q)$로 쓴다. $j$에서 $\operatorname{Path}_Q(i, j)$의 원소 가운데 길이가 $1$ 이상인 것 전체를 기저로 갖는 부분공간의 묶음을 $\mathfrak{r}\mathsf{P}_i$로 쓴다.

**사영표현.** $\pi : V \to V'$과 $\varphi : P \to V'$이 사상일 때 $\pi \circ \psi = \varphi$인 사상 $\psi : P \to V$를 $\pi$에 대한 $\varphi$의 **올림**이라 한다. 유한차원 표현 $P$가 **사영표현**(projective representation)인 것은 정확히 모든 유한차원 표현 $V$, $V'$과 모든 전사인 사상 $\pi : V \to V'$, 모든 사상 $\varphi : P \to V'$에 대하여 $\pi$에 대한 $\varphi$의 올림이 있을 때이다.

다음이 성립한다. $i, j \in Q_0$이다.

1. (경로로 된 기저)
   - (i) $(\mathsf{P}_i)_j$는 $\operatorname{Path}_Q(i, j)$를 기저로 갖는다. $p \in \operatorname{Path}_Q(i, j)$이고 $q$가 $\mathsf{s}(q) = j$인 경로이면 $(\mathsf{P}_i)_q(p) = qp$이다. 특히 $p = (\mathsf{P}_i)_p(\varepsilon_i)$이다.
   - (ii) $Q$가 비순환 퀴버이면 $\mathsf{P}_i$는 유한차원 표현이고 $(\underline{\dim}\,\mathsf{P}_i)_j = |\operatorname{Path}_Q(i, j)|$이다. 특히 $(\mathsf{P}_i)_i = \{c\,\varepsilon_i : c \in F\}$이고 $(\underline{\dim}\,\mathsf{P}_i)_i = 1$이다.
   - (iii) $\mathfrak{r}\mathsf{P}_i$는 $\mathsf{P}_i$의 부분표현이고 $\mathsf{P}_i/\mathfrak{r}\mathsf{P}_i \cong \mathsf{S}_i$이다. $\mathsf{P}_i \cong \mathsf{S}_i$인 것은 정확히 $i$에서 나가는 화살표가 없을 때이다.
2. ($\mathsf{P}_i$에서 나가는 사상) $V$는 $Q$의 표현이고 유한차원이 아니어도 된다.
   - (i) $f$를 $f_i(\varepsilon_i)$로 보내는 함수는 벡터공간의 동형사상 $\operatorname{Hom}_Q(\mathsf{P}_i, V) \to V_i$이다. $x \in V_i$가 이 함수로 $f$에 대응하면, 모든 $j$와 $p \in \operatorname{Path}_Q(i, j)$에서 $f_j(p) = V_p x$이다.
   - (ii) $g : V \to W$가 사상이고 $f \in \operatorname{Hom}_Q(\mathsf{P}_i, V)$에 $x$가 대응하면 $g \circ f$에는 $g_i(x)$가 대응한다.
   - (iii) $x \in (\mathsf{P}_i)_j$에 대응하는 사상 $\mathsf{P}_j \to \mathsf{P}_i$는 $y$를 $yx$로 보낸다. $Q$가 비순환 퀴버이면 $\dim_F \operatorname{Hom}_Q(\mathsf{P}_j, \mathsf{P}_i) = |\operatorname{Path}_Q(i, j)|$이고 $\operatorname{End}_Q(\mathsf{P}_i) = \{c\,1_{\mathsf{P}_i} : c \in F\}$이다.
   - (iv) $\dim_F \operatorname{Hom}_Q(\mathsf{P}_i, \mathsf{S}_j)$는 $i = j$이면 $1$, $i \ne j$이면 $0$이다. 따라서 $i \ne j$이면 $\mathsf{P}_i$와 $\mathsf{P}_j$는 동형이 아니다.
3. (올림)
   - (i) $V$, $V'$이 유한차원이 아니어도 되는 표현이고 $\pi : V \to V'$이 전사인 사상, $\varphi : \mathsf{P}_i \to V'$이 사상이면 $\pi$에 대한 $\varphi$의 올림이 있다. 따라서 $Q$가 비순환 퀴버이면 $\mathsf{P}_i$는 사영표현이다.
   - (ii) 사영표현과 동형인 표현은 사영표현이다. $n \ge 0$이고 $P^{(1)}, \dots, P^{(n)}$이 유한차원 표현의 열이면, $\bigoplus_{k=1}^{n} P^{(k)}$가 사영표현인 것은 정확히 모든 $P^{(k)}$가 사영표현일 때이다. 영표현은 사영표현이다.
   - (iii) $P$가 사영표현이고 $X$가 유한차원 표현이며 $\rho : X \to P$가 전사인 사상이면, $\rho \circ s = 1_P$인 사상 $s : P \to X$가 있고 $X \cong \operatorname{Ker} \rho \oplus P$이다.
4. (하나뿐인 극대 부분표현) $Q$가 비순환 퀴버라 하자. $\mathsf{P}_i$의 부분표현 $U$가 $U \ne \mathsf{P}_i$인 것은 정확히 $U \subseteq \mathfrak{r}\mathsf{P}_i$일 때이다. 따라서 $\mathsf{P}_i$는 직기약 표현이다.
5. (모든 사영표현) $Q$가 비순환 퀴버이고 $i_1, \dots, i_n$이 $Q_0$의 나열이라 하자. 정수 $m_i \ge 0$($i \in Q_0$)에 대하여 $\mathsf{P}_{i_1}^{m_{i_1}} \oplus \cdots \oplus \mathsf{P}_{i_n}^{m_{i_n}}$을 $\bigoplus_{i \in Q_0} \mathsf{P}_i^{m_i}$로 쓴다.
   - (i) $V$가 유한차원 표현이면 전사인 사상 $\bigoplus_{i \in Q_0} \mathsf{P}_i^{\dim_F V_i} \to V$가 있다.
   - (ii) 유한차원 표현 $P$가 사영표현인 것은 정확히 $P \cong \bigoplus_{i \in Q_0} \mathsf{P}_i^{m_i}$인 정수 $m_i \ge 0$이 있을 때이다. 이때 $m_i = \dim_F \operatorname{Hom}_Q(P, \mathsf{S}_i)$이므로 $m_i$는 $P$로 정해진다.
   - (iii) 직기약 표현인 사영표현은 정확히 하나의 $i$에 대한 $\mathsf{P}_i$와 동형이다.
:::

:::english
$F$ is a field and $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$ is a quiver. Representations, morphisms, $\operatorname{Hom}_Q$, $\operatorname{End}_Q$, dimension vectors and $\mathsf{S}_i$; subrepresentations, quotients, kernels, images and surjective morphisms; direct sums and internal direct sums; paths, $\varepsilon_i$, $\operatorname{Path}_Q(i, j)$, the map $V_p$ given by a path $p$ and acyclic quivers; $FQ$ and possibly infinite bases; the representation $\mathsf{V}(M)$ given by a module $M$; and indecomposable representations are as in the items on them.

**The projective representation of a vertex.** For $i \in Q_0$ write $\mathsf{P}_i$ for the representation $\mathsf{V}(FQ\varepsilon_i)$ given by the left $FQ$-module $FQ\varepsilon_i$. That is, $(\mathsf{P}_i)_j = \varepsilon_jFQ\varepsilon_i$ for $j \in Q_0$, and at an arrow $a$ it is the linear map sending $x$ to $ax$. When the quiver has to be shown we write $\mathsf{P}_i(Q)$. Write $\mathfrak{r}\mathsf{P}_i$ for the family of subspaces that at $j$ has as basis all elements of $\operatorname{Path}_Q(i, j)$ of length at least $1$.

**Projective representations.** For morphisms $\pi : V \to V'$ and $\varphi : P \to V'$, a morphism $\psi : P \to V$ with $\pi \circ \psi = \varphi$ is called a **lift** of $\varphi$ along $\pi$. A finite-dimensional representation $P$ is a **projective representation** exactly when for all finite-dimensional representations $V$, $V'$, every surjective morphism $\pi : V \to V'$ and every morphism $\varphi : P \to V'$ there is a lift of $\varphi$ along $\pi$.

The following hold, with $i, j \in Q_0$.

1. (Basis of paths)
   - (i) $(\mathsf{P}_i)_j$ has $\operatorname{Path}_Q(i, j)$ as a basis. If $p \in \operatorname{Path}_Q(i, j)$ and $q$ is a path with $\mathsf{s}(q) = j$, then $(\mathsf{P}_i)_q(p) = qp$. In particular $p = (\mathsf{P}_i)_p(\varepsilon_i)$.
   - (ii) If $Q$ is acyclic, then $\mathsf{P}_i$ is finite-dimensional and $(\underline{\dim}\,\mathsf{P}_i)_j = |\operatorname{Path}_Q(i, j)|$. In particular $(\mathsf{P}_i)_i = \{c\,\varepsilon_i : c \in F\}$ and $(\underline{\dim}\,\mathsf{P}_i)_i = 1$.
   - (iii) $\mathfrak{r}\mathsf{P}_i$ is a subrepresentation of $\mathsf{P}_i$ and $\mathsf{P}_i/\mathfrak{r}\mathsf{P}_i \cong \mathsf{S}_i$. We have $\mathsf{P}_i \cong \mathsf{S}_i$ exactly when no arrow leaves $i$.
2. (Morphisms out of $\mathsf{P}_i$) Let $V$ be a representation of $Q$, not necessarily finite-dimensional.
   - (i) Sending $f$ to $f_i(\varepsilon_i)$ is an isomorphism of vector spaces $\operatorname{Hom}_Q(\mathsf{P}_i, V) \to V_i$. If $x \in V_i$ corresponds to $f$ under it, then $f_j(p) = V_p x$ for all $j$ and $p \in \operatorname{Path}_Q(i, j)$.
   - (ii) If $g : V \to W$ is a morphism and $f \in \operatorname{Hom}_Q(\mathsf{P}_i, V)$ corresponds to $x$, then $g \circ f$ corresponds to $g_i(x)$.
   - (iii) The morphism $\mathsf{P}_j \to \mathsf{P}_i$ corresponding to $x \in (\mathsf{P}_i)_j$ sends $y$ to $yx$. If $Q$ is acyclic, then $\dim_F \operatorname{Hom}_Q(\mathsf{P}_j, \mathsf{P}_i) = |\operatorname{Path}_Q(i, j)|$ and $\operatorname{End}_Q(\mathsf{P}_i) = \{c\,1_{\mathsf{P}_i} : c \in F\}$.
   - (iv) $\dim_F \operatorname{Hom}_Q(\mathsf{P}_i, \mathsf{S}_j)$ is $1$ if $i = j$ and $0$ if $i \ne j$. Hence $\mathsf{P}_i$ and $\mathsf{P}_j$ are not isomorphic when $i \ne j$.
3. (Lifting)
   - (i) If $V$, $V'$ are representations, not necessarily finite-dimensional, $\pi : V \to V'$ is a surjective morphism and $\varphi : \mathsf{P}_i \to V'$ is a morphism, then there is a lift of $\varphi$ along $\pi$. Hence $\mathsf{P}_i$ is a projective representation if $Q$ is acyclic.
   - (ii) A representation isomorphic to a projective representation is projective. If $n \ge 0$ and $P^{(1)}, \dots, P^{(n)}$ are finite-dimensional representations, then $\bigoplus_{k=1}^{n} P^{(k)}$ is projective exactly when every $P^{(k)}$ is projective. The zero representation is projective.
   - (iii) If $P$ is projective, $X$ is finite-dimensional and $\rho : X \to P$ is a surjective morphism, then there is a morphism $s : P \to X$ with $\rho \circ s = 1_P$, and $X \cong \operatorname{Ker} \rho \oplus P$.
4. (The unique maximal subrepresentation) Let $Q$ be acyclic. A subrepresentation $U$ of $\mathsf{P}_i$ satisfies $U \ne \mathsf{P}_i$ exactly when $U \subseteq \mathfrak{r}\mathsf{P}_i$. Hence $\mathsf{P}_i$ is an indecomposable representation.
5. (All projective representations) Let $Q$ be acyclic and let $i_1, \dots, i_n$ be an enumeration of $Q_0$. For integers $m_i \ge 0$ ($i \in Q_0$) write $\bigoplus_{i \in Q_0} \mathsf{P}_i^{m_i}$ for $\mathsf{P}_{i_1}^{m_{i_1}} \oplus \cdots \oplus \mathsf{P}_{i_n}^{m_{i_n}}$.
   - (i) If $V$ is a finite-dimensional representation, there is a surjective morphism $\bigoplus_{i \in Q_0} \mathsf{P}_i^{\dim_F V_i} \to V$.
   - (ii) A finite-dimensional representation $P$ is projective exactly when there are integers $m_i \ge 0$ with $P \cong \bigoplus_{i \in Q_0} \mathsf{P}_i^{m_i}$. In that case $m_i = \dim_F \operatorname{Hom}_Q(P, \mathsf{S}_i)$, so the $m_i$ are determined by $P$.
   - (iii) A projective representation that is indecomposable is isomorphic to $\mathsf{P}_i$ for exactly one $i$.
:::

## 직관

꼭짓점 $i$에 벡터 하나를 놓고, 화살표를 따라 옮기되 어떤 관계도 억지로 만들지 않는다고 합시다. 그러면 $i$에서 시작하는 경로마다 새 벡터가 하나씩 생깁니다. 이렇게 얻은 표현이 $\mathsf{P}_i$입니다. 씨앗 하나 $\varepsilon_i$에서 자라난 표현이고, 다른 벡터는 모두 씨앗을 경로로 옮긴 것입니다.

그래서 $\mathsf{P}_i$에서 $V$로 가는 사상은 씨앗을 $V_i$의 어디로 보낼지만 정하면 끝납니다. 이것이 (2)입니다. 정할 것이 그것뿐이고 지켜야 할 관계가 없으므로, 전사 $V \to V'$을 따라 사상을 올리는 일도 벡터 하나를 올리는 일이 됩니다. 벡터 하나는 전사이면 언제나 올릴 수 있습니다. 가환환 위의 자유 가군에서 기저를 아무 데로나 보낼 수 있었던 것과 같은 까닭입니다.

비순환 퀴버에서는 $i$로 돌아오는 경로가 $\varepsilon_i$뿐이므로 $(\mathsf{P}_i)_i$가 $1$차원입니다. 부분표현이 이 자리에서 $0$이 아니면 씨앗을 품고, 그러면 전체가 됩니다. 이 관찰 하나가 (4)이고, (5)의 분류는 (4)와 올림을 번갈아 쓴 것입니다.

이름에 주의할 것이 있습니다. 군 코호몰로지에서 나온 [[projective-representation|사영 표현]]은 군의 표현의 조건을 스칼라만큼 느슨하게 한 것이고, 여기의 사영표현과는 뜻이 다릅니다. 여기의 말은 가환환 위의 [[finitely-generated-projective-module|사영 가군]]과 같은 생각에서 왔습니다.

## 증명

:::idea
$\mathsf{P}_i$의 모든 기저 벡터는 $\varepsilon_i$를 경로로 옮긴 것이므로 사상은 $\varepsilon_i$의 값으로 정해지고, 값은 마음대로 정할 수 있다. 분류에서는 $P$의 단순인 몫 $\mathsf{S}_i$로 가는 사상을 $\mathsf{P}_i$로 올린다. 올린 사상은 (4) 때문에 전사이고, $\mathsf{P}_i$로 가는 전사는 갈라지므로 $\mathsf{P}_i$가 $P$에서 떨어져 나온다.
:::

:::hint
(2)의 (i)의 단사: 사상은 경로가 주는 사상과 맞물린다. $p = (\mathsf{P}_i)_p(\varepsilon_i)$에 $f$를 적용해 본다.
:::

:::hint
(5)의 (ii): $P \ne 0$이면 전사 $P \to \mathsf{S}_i$가 있는 $i$가 있다. 전사 $\mathsf{P}_i \to \mathsf{S}_i$에 대한 올림의 상이 $\mathfrak{r}\mathsf{P}_i$에 들어갈 수 있는가?
:::

:::proof
**(1)의 증명.** (i) 기저에 관한 문장은 [[path-algebra|경로 대수]]의 (2)의 (ii)이다. [[representations-as-modules-over-the-path-algebra|표현은 경로 대수의 가군이다]]의 (2)에 의해 $(\mathsf{P}_i)_q(p)$는 $FQ$의 곱 $qp$이고, $\mathsf{s}(q) = \mathsf{t}(p)$이므로 경로 대수의 (1)의 (ii)에 의해 이어 붙인 경로이다. $p\,\varepsilon_i = p$이므로 $p = (\mathsf{P}_i)_p(\varepsilon_i)$이다.

(ii) [[path-in-a-quiver|퀴버의 경로]]의 (3)에 의해 경로가 유한 개이므로 차원은 기저의 원소의 개수이다. 같은 항목의 (4)에 의해 $\operatorname{Path}_Q(i, i) = \{\varepsilon_i\}$이다.

(iii) 화살표 $a$는 길이가 $1$ 이상인 경로 $p$를 길이가 $2$ 이상인 경로 $ap$로 보내므로 $\mathfrak{r}\mathsf{P}_i$는 부분표현이다. $\varepsilon_i$는 $i$에서 시작하는 길이 $0$인 하나뿐인 경로이고 $(\mathsf{P}_i)_i$에 속한다. 따라서 $j \ne i$이면 $(\mathfrak{r}\mathsf{P}_i)_j = (\mathsf{P}_i)_j$이고, $(\mathsf{P}_i)_i/(\mathfrak{r}\mathsf{P}_i)_i$는 $\varepsilon_i + (\mathfrak{r}\mathsf{P}_i)_i$를 기저로 갖는다. $a$가 $i$의 고리이면 $a\varepsilon_i = a \in (\mathfrak{r}\mathsf{P}_i)_i$이므로 몫표현의 $a$에서의 사상은 영사상이다. [[representation-of-a-quiver|퀴버의 표현과 사상]]의 (6)의 (ii)에 의해 $\mathsf{P}_i/\mathfrak{r}\mathsf{P}_i \cong \mathsf{S}_i$이다.

$i$에서 나가는 화살표가 없으면 $i$에서 시작하는 경로는 $\varepsilon_i$뿐이므로 $\mathfrak{r}\mathsf{P}_i = 0$이고 $\mathsf{P}_i \cong \mathsf{S}_i$이다. $i$에서 나가는 화살표 $a$가 있다고 하자. $\mathsf{t}(a) \ne i$이면 $a \in (\mathsf{P}_i)_{\mathsf{t}(a)}$는 $0$이 아니지만 $(\mathsf{S}_i)_{\mathsf{t}(a)} = \{0\}$이다. $\mathsf{t}(a) = i$이면 $\varepsilon_i$와 $a$가 $(\mathsf{P}_i)_i$에서 일차독립이지만 $(\mathsf{S}_i)_i$는 $1$차원이다. 어느 경우나 두 표현은 동형이 아니다.

**(2)의 증명.** (i) 이 함수는 선형이다. $f$가 사상이고 $x = f_i(\varepsilon_i)$라 하자. 퀴버의 경로의 (2)의 (ii)와 이 항목의 (1)의 (i)에 의해 모든 $p \in \operatorname{Path}_Q(i, j)$에서
$$
\begin{aligned}
f_j(p) &= f_j\bigl((\mathsf{P}_i)_p(\varepsilon_i)\bigr) \\
&= V_p\bigl(f_i(\varepsilon_i)\bigr) = V_p x
\end{aligned}
$$
이다. 그러므로 $f$는 $x$로 정해지고 함수는 단사이다. 거꾸로 $x \in V_i$라 하자. $j$마다 경로 대수의 (1)의 (i)에 의해, $p \in \operatorname{Path}_Q(i, j)$에서 값이 $V_p x$이고 다른 경로에서 값이 $0$인 선형사상 $FQ \to V_j$가 있다. 이것을 $\varepsilon_jFQ\varepsilon_i$로 제한한 것을 $f_j$라 하자. $a : j \to l$이 화살표이고 $p \in \operatorname{Path}_Q(i, j)$이면 퀴버의 경로의 (2)의 (i)에 의해 $V_a f_j(p) = V_aV_p x = V_{ap}x = f_l(ap)$이므로 $f = (f_j)$는 사상이다. $f_i(\varepsilon_i) = V_{\varepsilon_i}x = x$이다.

(ii) $(g \circ f)_i(\varepsilon_i) = g_i(f_i(\varepsilon_i)) = g_i(x)$이다.

(iii) (i)에 의해 $x$에 대응하는 사상은 $j$에서 시작하는 경로 $p$를 $(\mathsf{P}_i)_p(x) = px$로 보낸다. 두 변수에 대하여 선형이므로 $y$를 $yx$로 보낸다. $Q$가 비순환 퀴버이면 (1)의 (ii)에 의해 $(\mathsf{P}_i)_j$의 차원은 $|\operatorname{Path}_Q(i, j)|$이다. $j = i$이면 이 차원이 $1$이고 $1_{\mathsf{P}_i} \ne 0$이므로 $\operatorname{End}_Q(\mathsf{P}_i)$는 $1_{\mathsf{P}_i}$의 스칼라배 전체이다.

(iv) (i)에 의해 차원은 $\dim_F (\mathsf{S}_j)_i$이다. $\mathsf{P}_i \cong \mathsf{P}_j$이면 $\operatorname{Hom}_Q(\mathsf{P}_i, \mathsf{S}_i)$와 $\operatorname{Hom}_Q(\mathsf{P}_j, \mathsf{S}_i)$의 차원이 같아야 하므로 $i = j$이다.

**(3)의 증명.** (i) $x' = \varphi_i(\varepsilon_i) \in V'_i$라 하자. $\pi_i$가 전사이므로 $\pi_i(x) = x'$인 $x \in V_i$가 있다. $x$에 대응하는 사상 $\psi : \mathsf{P}_i \to V$를 잡으면 (2)의 (ii)에 의해 $\pi \circ \psi$에는 $x'$이 대응하므로, (2)의 (i)의 단사성에 의해 $\pi \circ \psi = \varphi$이다. $Q$가 비순환 퀴버이면 (1)의 (ii)에 의해 $\mathsf{P}_i$는 유한차원이므로 사영표현이다.

(ii) $\theta : P \to P'$이 동형사상이고 $P$가 사영표현이라 하자. $\pi : V \to V'$이 유한차원 표현 사이의 전사, $\varphi : P' \to V'$이 사상이면 $\varphi \circ \theta$의 올림 $\psi$가 있고 $\psi \circ \theta^{-1}$이 $\varphi$의 올림이다. $X = \bigoplus_{k=1}^{n} P^{(k)}$라 하자. 모든 $P^{(k)}$가 사영표현이고 $\varphi : X \to V'$이 사상이면 $\varphi \circ \iota_k$의 올림 $\psi_k$가 있다. [[direct-sum-of-quiver-representations|퀴버의 표현의 직합]]의 (1)의 (ii)에 의해 $\psi \circ \iota_k = \psi_k$인 $\psi : X \to V$가 있고, 모든 $k$에서 $\pi \circ \psi \circ \iota_k = \varphi \circ \iota_k$이므로 $\pi \circ \psi = \varphi$이다. 거꾸로 $X$가 사영표현이고 $\varphi : P^{(k)} \to V'$이 사상이면 $\varphi \circ \operatorname{pr}_k$의 올림 $\psi$가 있고, $\pi \circ \psi \circ \iota_k = \varphi \circ \operatorname{pr}_k \circ \iota_k = \varphi$이다. $n = 0$인 경우가 영표현이고, 영표현끼리는 동형이다.

(iii) $1_P$의 $\rho$에 대한 올림을 $s$라 하면 $\rho \circ s = 1_P$이다. 따라서 짧은 완전열 $0 \to \operatorname{Ker} \rho \to X \xrightarrow{\rho} P \to 0$은 갈라지고, 퀴버의 표현의 직합의 (6)의 (iii)에 의해 $X \cong \operatorname{Ker} \rho \oplus P$이다.

**(4)의 증명.** (1)의 (iii)에 의해 $\mathfrak{r}\mathsf{P}_i \ne \mathsf{P}_i$이므로 $U \subseteq \mathfrak{r}\mathsf{P}_i$이면 $U \ne \mathsf{P}_i$이다. $U \not\subseteq \mathfrak{r}\mathsf{P}_i$라 하자. $j \ne i$이면 $(\mathfrak{r}\mathsf{P}_i)_j = (\mathsf{P}_i)_j$이므로 $U_i \not\subseteq (\mathfrak{r}\mathsf{P}_i)_i$이고, 특히 $U_i \ne \{0\}$이다. (1)의 (ii)에 의해 $(\mathsf{P}_i)_i$는 $\varepsilon_i$가 생성하는 $1$차원 공간이므로 $\varepsilon_i \in U_i$이다. 퀴버의 경로의 (2)의 (ii)에 의해 모든 $j$와 $p \in \operatorname{Path}_Q(i, j)$에서 $p = (\mathsf{P}_i)_p(\varepsilon_i) \in U_j$이므로 $U = \mathsf{P}_i$이다.

$(\mathsf{P}_i)_i \ne \{0\}$이므로 $\mathsf{P}_i$는 영표현이 아니다. $\mathsf{P}_i$가 부분표현 $U$, $U'$의 내부 직합이라 하자. 둘 다 $\mathsf{P}_i$와 다르면 $U + U' \subseteq \mathfrak{r}\mathsf{P}_i$이므로 $U + U' = \mathsf{P}_i$에 어긋난다. $U = \mathsf{P}_i$이면 $U' = U \cap U' = 0$이고, $U' = \mathsf{P}_i$이면 $U = 0$이다. 따라서 $\mathsf{P}_i$는 직기약 표현이다.

**(5)의 증명.** (i) $i$마다 $V_i$의 기저 $x_{i,1}, \dots, x_{i,d_i}$($d_i = \dim_F V_i$)를 잡고, $x_{i,k}$에 대응하는 사상 $\mathsf{P}_i \to V$를 $f_{i,k}$라 하자. 퀴버의 표현의 직합의 (1)의 (ii)에 의해 이 사상들은 직합에서 $V$로의 사상 하나를 준다. 그 상은 모든 $x_{i,k}$를 원소로 가지므로 $V$이다.

(ii) $\mathsf{P}_i$는 (3)의 (i)에 의해 사영표현이므로 (3)의 (ii)에 의해 직합 $\bigoplus_{i} \mathsf{P}_i^{m_i}$와 그것과 동형인 표현은 사영표현이다. 거꾸로는 $D = \sum_{i \in Q_0} \dim_F P_i$에 관한 [[strong-induction|강한 귀납법]]을 쓴다. $D = 0$이면 $P$는 영표현이고 모든 $m_i = 0$이다. $D \ge 1$이고 $D$가 더 작은 사영표현에서 성립한다고 하자. $P \ne 0$이므로 [[simple-representations-of-a-quiver|퀴버의 단순표현]]의 (1)의 (iii)의 열에서 $m \ge 1$이고 $P/P^{(m-1)}$은 단순표현이다. 그 항목의 (2)에 의해 이것은 어떤 $\mathsf{S}_i$와 동형이므로 전사인 사상 $\tau : P \to \mathsf{S}_i$가 있다.

(1)의 (iii)에 의해 $\operatorname{Ker} \kappa = \mathfrak{r}\mathsf{P}_i$인 전사인 사상 $\kappa : \mathsf{P}_i \to \mathsf{S}_i$가 있다. $P$가 사영표현이므로 $\kappa \circ \alpha = \tau$인 사상 $\alpha : P \to \mathsf{P}_i$가 있다. $\tau \ne 0$이므로 $\operatorname{Ran} \alpha \not\subseteq \mathfrak{r}\mathsf{P}_i$이고, (4)에 의해 $\operatorname{Ran} \alpha = \mathsf{P}_i$이다. $\alpha$는 사영표현 $\mathsf{P}_i$로 가는 전사이므로 (3)의 (iii)에 의해 $P \cong \operatorname{Ker} \alpha \oplus \mathsf{P}_i$이다. (3)의 (ii)에 의해 $\operatorname{Ker} \alpha$는 사영표현이고, $(\mathsf{P}_i)_i \ne \{0\}$이므로 그 차원의 합은 $D$보다 작다. 귀납 가정에 의해 $\operatorname{Ker} \alpha$는 $\mathsf{P}_j$들의 직합과 동형이고, 퀴버의 표현의 직합의 (1)의 (iii)으로 순서를 바꾸면 $P$도 그렇다.

$P \cong \bigoplus_{j} \mathsf{P}_j^{m_j}$이면 퀴버의 표현의 직합의 (4)와 이 항목의 (2)의 (iv)에 의해 $\dim_F \operatorname{Hom}_Q(P, \mathsf{S}_i) = m_i$이다.

(iii) $P$가 직기약 표현인 사영표현이라 하고 (ii)의 $m_i$를 쓰자. $P \ne 0$이므로 $m_i \ge 1$인 $i$가 있고, 순서를 바꾸면 $P \cong \mathsf{P}_i \oplus X$인 $X$가 있다. $\mathsf{P}_i \ne 0$이므로 [[indecomposable-module|직기약가군과 직기약 표현]]의 (2)의 (ii)에 의해 $X = 0$이고 $P \cong \mathsf{P}_i$이다. $i$가 하나뿐인 것은 (2)의 (iv)이다.
:::

## 예시와 반례

:::example[한 방향인 한 줄]
꼭짓점이 $1, \dots, n$이고 화살표가 $k + 1 \to k$인 퀴버에서 $i$에서 $j$로 가는 경로는 $j \le i$이면 하나, $j > i$이면 없습니다. 그러므로 $\mathsf{P}_i$는 $1, \dots, i$에서 $1$차원이고 나머지에서 $0$이며, $1, \dots, i$ 사이의 화살표에서는 모두 동형사상입니다. $\mathsf{P}_1 \cong \mathsf{S}_1$이고 $\mathsf{P}_n$은 모든 꼭짓점에서 $1$차원입니다. $j \le i$이면 $\mathsf{P}_j \to \mathsf{P}_i$인 사상의 공간이 $1$차원이고, 반대쪽은 $j = i$가 아니면 $0$입니다.
:::

:::example[크로네커 퀴버]
$a, b : 1 \to 2$이면 $\mathsf{P}_2 \cong \mathsf{S}_2$이고, $\mathsf{P}_1$은 $1$에서 $\varepsilon_1$을, $2$에서 $a$와 $b$를 기저로 갖습니다. 차원벡터는 $1$에서 $1$, $2$에서 $2$이고 두 화살표는 $\varepsilon_1$을 각각 $a$와 $b$로 보냅니다. $1$에서 $1$차원이고 $2$에서 $1$차원이며 두 화살표가 모두 $1$을 $1$로 보내는 표현 $V$에는 $\mathsf{P}_1$에서 오는 전사가 있고, 그 핵은 $a - b$가 생성하는 부분표현으로 $\mathsf{S}_2$와 동형입니다.
:::

:::counterexample[단순표현이 사영표현이 아닐 수 있다]
$1 \to 2$에서 $V_1 = V_2 = F$, $V_a = i_F$인 표현 $V$를 봅시다. $1$에서 항등함수이고 $2$에서 $0$인 전사 $V \to \mathsf{S}_1$이 있습니다. $\mathsf{S}_1 \to V$인 사상 $\psi$는 $V_a(\psi_1(1)) = \psi_2(0) = 0$이어야 하므로 $\psi_1(1) = 0$입니다. 따라서 $\mathsf{S}_1$의 항등사상이 올라가지 않습니다. $1$에서 나가는 화살표가 있으므로 (1)의 (iii)과도 맞습니다.
:::

:::counterexample[고리가 있으면 (4)가 성립하지 않을 수 있다]
고리 퀴버에서 $\mathsf{P}_1$은 $\varepsilon_1, a, aa, \dots$를 기저로 갖고 무한차원입니다. 경로 대수를 $F[X]$로 보면 $\mathsf{P}_1$의 부분표현은 $F[X]$의 아이디얼이고 $\mathfrak{r}\mathsf{P}_1 = XF[X]$입니다. $(X + 1)F[X]$는 $\mathsf{P}_1$과 다른 부분표현이지만 $\mathfrak{r}\mathsf{P}_1$에 들어 있지 않습니다. (4)의 증명에서는 $(\mathsf{P}_i)_i$가 $1$차원이라는 것이 깨집니다.
:::

## 확인 질문

:::check[Hom(𝖯_i, V) 의 차원으로 V 의 차원벡터를 읽을 수 있을까요?]
그렇습니다. $V$가 유한차원이면 (2)의 (i)에 의해 $\dim_F \operatorname{Hom}_Q(\mathsf{P}_i, V) = \dim_F V_i$입니다. 퀴버에 고리나 순환이 있어서 $\mathsf{P}_i$가 무한차원이어도 이 등식은 성립합니다.
:::

:::check[화살표가 1 → 2, 1 → 3 인 퀴버에서 사영표현의 차원벡터로 (1, 0, 0)이 나올까요?]
나오지 않습니다. $\mathsf{P}_1$, $\mathsf{P}_2$, $\mathsf{P}_3$의 차원벡터는 $(1, 1, 1)$, $(0, 1, 0)$, $(0, 0, 1)$입니다. (5)의 (ii)에 의해 사영표현의 차원벡터는 $(m_1, m_1 + m_2, m_1 + m_3)$이므로 둘째와 셋째 성분이 첫째 성분 이상입니다.
:::
