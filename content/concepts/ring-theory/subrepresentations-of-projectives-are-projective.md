---
title: 사영표현의 부분표현은 사영표현이다
title_en: Subrepresentations of Projective Representations Are Projective
aliases: [사영표현의 부분표현, 단사표현의 몫표현, hereditary property of quiver representations, standard resolution of a simple representation]
kind: theorem
field: ring-theory
msc: ["16G20", "16E60"]
level: undergrad
summary: 유한차원 표현이 사영표현인 것은 그 표현을 첫째 자리에 둔 Ext¹이 모두 0인 것과 같다. 그래서 퀴버의 유한차원 표현에서는 사영표현의 부분표현이 사영표현이고 단사표현의 몫표현이 단사표현이다. 꼭짓점의 단순표현은 사영표현 둘로 된 짧은 완전열을 갖고, 사영표현은 차원벡터만으로 정해진다.
requires: [field, quiver, representation-of-a-quiver, subrepresentation-and-quotient-representation, direct-sum-of-quiver-representations, path-in-a-quiver, projective-representations-of-a-quiver, injective-representations-of-a-quiver, first-extension-space-of-representations, sum-over-a-finite-set-in-an-abelian-group, indecomposable-module, six-term-exact-sequence-of-ext, strong-induction, simple-representations-of-a-quiver, dual-quiver-representation, euler-form-as-hom-minus-ext]
sources:
  - ref: krause-quivers-reflection-functors
    loc: "Lemma 4.4.1 (2), p.15–16, Lemma 4.4.2 (1), p.16; 7.1 Irreducible morphisms between indecomposable projectives, Lemma 7.1.1, p.21; 7.4 Reflection functors and exact sequences, Lemma 7.4.2 의 식 (7.4.1), p.25"
    checked: original
    note: "화살표 α : i → j 를 먼저 지나게 하여 j 에서 시작하는 경로를 i 에서 시작하는 경로로 바꾸는 사상 P(j) → P(i) 와 그것이 단사라는 것, 상을 모두 모으면 하나뿐인 극대 부분표현이 된다는 것, S(i) 로 끝나는 완전열 (7.4.1) 이 있다. (4)의 (i)이 이 완전열이다. 이 항목은 단사표현의 완전열을 쌍대로 얻고, 사영표현의 부분표현에 관한 문장은 Ext¹ 의 여섯 항 완전열에서 얻는다. Lemma 4.4.1 의 (2)의 증명은 단위벡터 e_i 를 P(i) 의 차원벡터에서 i 에서 나가는 화살표의 끝점의 P 의 차원벡터를 모두 뺀 것으로, 또 I(i) 에 대해서도 같은 꼴로 적는다. 이것은 (4)의 (i)과 (ii)의 완전열을 차원벡터로 읽은 식이다. Lemma 4.4.2 의 (1)은 (6)의 (i)과 같은 식이고 단위벡터마다 확인하면 된다고 적는다. 이 항목은 Hom 과 Ext¹ 의 차원으로 얻는다."
  - ref: etingof-introduction-to-representation-theory
    loc: "7.1 Projective modules, Theorem 7.1, p.106; Problem 5.41 (a), p.97"
    checked: original
    note: "Theorem 7.1 은 아무 대수에서 사영 가군의 네 조건이 같음을 보인다. 이 항목의 (1)은 유한차원 표현끼리만 견준 것이고 Ext¹ 의 조건을 더한다. Problem 5.41 (a)는 딘킨 퀴버에서, 나가는 화살표가 없는 꼭짓점의 1차원 표현을 첫째 자리에, 들어오는 화살표가 없는 꼭짓점의 것을 둘째 자리에 둔 Ext¹ 이 0 임을 보이라는 문제이다."
proof: full
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체 위 무작위 표현의 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$는 [[quiver|퀴버]]이다. 표현, 사상, 차원벡터, $\mathsf{S}_i$는 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것, 부분표현, 몫표현, 짧은 완전열, 핵과 상은 [[subrepresentation-and-quotient-representation|퀴버의 부분표현과 몫표현]]의 것, 직합과 갈라진다는 말은 [[direct-sum-of-quiver-representations|퀴버의 표현의 직합]]의 것이다. 비순환 퀴버와 $\operatorname{Path}_Q$는 [[path-in-a-quiver|퀴버의 경로]]의 것, 사영표현, $\mathsf{P}_i$, $\mathfrak{r}\mathsf{P}_i$는 [[projective-representations-of-a-quiver|퀴버의 사영표현]]의 것, 단사표현과 $\mathsf{I}_i$는 [[injective-representations-of-a-quiver|퀴버의 단사표현]]의 것, $\operatorname{Ext}^1_Q$는 [[first-extension-space-of-representations|퀴버의 표현의 확대와 Ext¹]]의 것이다. 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이고, $E \subseteq Q_1$ 위의 직합은 $E$의 나열을 하나 정해 만든 것으로 읽는다. $E = \emptyset$이면 영표현이다.

1. (사영표현의 판정) $P$가 유한차원 표현이면 다음 셋은 서로 같다. (가) $P$는 사영표현이다. (나) $X$가 유한차원 표현이고 $\rho : X \to P$가 전사인 사상이면 $\rho \circ s = 1_P$인 사상 $s : P \to X$가 있다. (다) 모든 유한차원 표현 $W$에서 $\operatorname{Ext}^1_Q(P, W) = \{0\}$이다. $Q$가 비순환 퀴버이면 이 셋은 (라) 모든 $j \in Q_0$에서 $\operatorname{Ext}^1_Q(P, \mathsf{S}_j) = \{0\}$이라는 것과도 같다.
2. (단사표현의 판정) $I$가 유한차원 표현이면 다음 셋은 서로 같다. (가) $I$는 단사표현이다. (나) $X$가 유한차원 표현이고 $\iota : I \to X$가 단사인 사상이면 $r \circ \iota = 1_I$인 사상 $r : X \to I$가 있다. (다) 모든 유한차원 표현 $V$에서 $\operatorname{Ext}^1_Q(V, I) = \{0\}$이다. $Q$가 비순환 퀴버이면 이 셋은 (라) 모든 $j \in Q_0$에서 $\operatorname{Ext}^1_Q(\mathsf{S}_j, I) = \{0\}$이라는 것과도 같다.
3. (부분과 몫) 사영표현의 부분표현은 사영표현이고, 단사표현의 몫표현은 단사표현이다.
4. (꼭짓점의 단순표현의 완전열) $Q$가 비순환 퀴버이고 $i \in Q_0$이라 하자.
   - (i) $a \in Q_1$이고 $\mathsf{s}(a) = i$이면, 경로 $p$를 $pa$로 보내는 사상 $\rho_a : \mathsf{P}_{\mathsf{t}(a)} \to \mathsf{P}_i$가 있고 단사이다. 이 사상들이 주는 사상의 상은 $\mathfrak{r}\mathsf{P}_i$이고, 다음은 짧은 완전열이다.
     $$
     \begin{aligned}
     0 &\to \bigoplus_{\mathsf{s}(a) = i} \mathsf{P}_{\mathsf{t}(a)} \\
     &\to \mathsf{P}_i \to \mathsf{S}_i \to 0
     \end{aligned}
     $$
   - (ii) 짧은 완전열 $0 \to \mathsf{S}_i \to \mathsf{I}_i \to \bigoplus_{\mathsf{t}(a) = i} \mathsf{I}_{\mathsf{s}(a)} \to 0$이 있다.
   - (iii) $V$가 유한차원 표현이면 사영표현 $P'$, $P''$이 있는 짧은 완전열 $0 \to P' \to P'' \to V \to 0$과, 단사표현 $I'$, $I''$이 있는 짧은 완전열 $0 \to V \to I' \to I'' \to 0$이 있다.
5. (사영표현 사이의 사상) $P$, $P'$이 사영표현이고 $f : P \to P'$이 사상이면 $\operatorname{Ran} f$와 $\operatorname{Ker} f$는 사영표현이고 $P \cong \operatorname{Ker} f \oplus \operatorname{Ran} f$이다. 따라서 $P$가 [[indecomposable-module|직기약 표현]]이면 $f$는 $0$이거나 단사이다. 특히 $Q$가 비순환 퀴버이면 $\mathsf{P}_i$에서 사영표현으로 가는 $0$이 아닌 사상은 모두 단사이다.
6. (차원벡터) $Q$가 비순환 퀴버라 하자.
   - (i) $k \in Q_0$이고 $x$가 $Q_0$에서 정수로 가는 함수이며 $p = \underline{\dim}\,\mathsf{P}_k$, $r = \underline{\dim}\,\mathsf{I}_k$이면
     $$
     \begin{gathered}
     \sum_{i \in Q_0} p_ix_i - \sum_{a \in Q_1} p_{\mathsf{s}(a)}\,x_{\mathsf{t}(a)} \\
     = x_k, \\
     \sum_{i \in Q_0} x_ir_i - \sum_{a \in Q_1} x_{\mathsf{s}(a)}\,r_{\mathsf{t}(a)} \\
     = x_k
     \end{gathered}
     $$
     이다.
   - (ii) $P \cong \bigoplus_{i \in Q_0} \mathsf{P}_i^{m_i}$이면 $m_k = \dim_F P_k - \sum_{\mathsf{t}(a) = k} \dim_F P_{\mathsf{s}(a)}$이고, $I \cong \bigoplus_{i \in Q_0} \mathsf{I}_i^{m_i}$이면 $m_k = \dim_F I_k - \sum_{\mathsf{s}(a) = k} \dim_F I_{\mathsf{t}(a)}$이다. 따라서 차원벡터가 같은 두 사영표현은 동형이고, 차원벡터가 같은 두 단사표현은 동형이다.
:::

:::english
$F$ is a field and $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$ is a quiver. Representations, morphisms, dimension vectors and $\mathsf{S}_i$; subrepresentations, quotients, short exact sequences, kernels and images; direct sums and splitting; acyclic quivers and $\operatorname{Path}_Q$; projective representations, $\mathsf{P}_i$ and $\mathfrak{r}\mathsf{P}_i$; injective representations and $\mathsf{I}_i$; $\operatorname{Ext}^1_Q$; and sums over finite sets are as in the items on them. A direct sum over $E \subseteq Q_1$ is read as formed with a fixed enumeration of $E$; it is the zero representation if $E = \emptyset$.

1. (Criterion for projectives) For a finite-dimensional representation $P$ the following three are equivalent. (a) $P$ is a projective representation. (b) If $X$ is finite-dimensional and $\rho : X \to P$ is a surjective morphism, then there is a morphism $s : P \to X$ with $\rho \circ s = 1_P$. (c) $\operatorname{Ext}^1_Q(P, W) = \{0\}$ for every finite-dimensional representation $W$. If $Q$ is acyclic, they are also equivalent to (d) $\operatorname{Ext}^1_Q(P, \mathsf{S}_j) = \{0\}$ for all $j \in Q_0$.
2. (Criterion for injectives) For a finite-dimensional representation $I$ the following three are equivalent. (a) $I$ is an injective representation. (b) If $X$ is finite-dimensional and $\iota : I \to X$ is an injective morphism, then there is a morphism $r : X \to I$ with $r \circ \iota = 1_I$. (c) $\operatorname{Ext}^1_Q(V, I) = \{0\}$ for every finite-dimensional representation $V$. If $Q$ is acyclic, they are also equivalent to (d) $\operatorname{Ext}^1_Q(\mathsf{S}_j, I) = \{0\}$ for all $j \in Q_0$.
3. (Subobjects and quotients) A subrepresentation of a projective representation is projective, and a quotient of an injective representation is injective.
4. (Exact sequences for the simple representation of a vertex) Let $Q$ be acyclic and $i \in Q_0$.
   - (i) If $a \in Q_1$ and $\mathsf{s}(a) = i$, there is a morphism $\rho_a : \mathsf{P}_{\mathsf{t}(a)} \to \mathsf{P}_i$ sending a path $p$ to $pa$, and it is injective. The morphism given by these has image $\mathfrak{r}\mathsf{P}_i$, and the following is a short exact sequence.
     $$
     \begin{aligned}
     0 &\to \bigoplus_{\mathsf{s}(a) = i} \mathsf{P}_{\mathsf{t}(a)} \\
     &\to \mathsf{P}_i \to \mathsf{S}_i \to 0
     \end{aligned}
     $$
   - (ii) There is a short exact sequence $0 \to \mathsf{S}_i \to \mathsf{I}_i \to \bigoplus_{\mathsf{t}(a) = i} \mathsf{I}_{\mathsf{s}(a)} \to 0$.
   - (iii) If $V$ is a finite-dimensional representation, there are a short exact sequence $0 \to P' \to P'' \to V \to 0$ with $P'$, $P''$ projective and a short exact sequence $0 \to V \to I' \to I'' \to 0$ with $I'$, $I''$ injective.
5. (Morphisms between projectives) If $P$, $P'$ are projective representations and $f : P \to P'$ is a morphism, then $\operatorname{Ran} f$ and $\operatorname{Ker} f$ are projective and $P \cong \operatorname{Ker} f \oplus \operatorname{Ran} f$. Hence if $P$ is indecomposable, then $f$ is $0$ or injective. In particular, if $Q$ is acyclic, every nonzero morphism from $\mathsf{P}_i$ to a projective representation is injective.
6. (Dimension vectors) Let $Q$ be acyclic.
   - (i) If $k \in Q_0$, $x$ is a function from $Q_0$ to the integers, $p = \underline{\dim}\,\mathsf{P}_k$ and $r = \underline{\dim}\,\mathsf{I}_k$, then
     $$
     \begin{gathered}
     \sum_{i \in Q_0} p_ix_i - \sum_{a \in Q_1} p_{\mathsf{s}(a)}\,x_{\mathsf{t}(a)} \\
     = x_k, \\
     \sum_{i \in Q_0} x_ir_i - \sum_{a \in Q_1} x_{\mathsf{s}(a)}\,r_{\mathsf{t}(a)} \\
     = x_k.
     \end{gathered}
     $$
   - (ii) If $P \cong \bigoplus_{i \in Q_0} \mathsf{P}_i^{m_i}$, then $m_k = \dim_F P_k - \sum_{\mathsf{t}(a) = k} \dim_F P_{\mathsf{s}(a)}$, and if $I \cong \bigoplus_{i \in Q_0} \mathsf{I}_i^{m_i}$, then $m_k = \dim_F I_k - \sum_{\mathsf{s}(a) = k} \dim_F I_{\mathsf{t}(a)}$. Hence two projective representations with the same dimension vector are isomorphic, and so are two injective representations with the same dimension vector.
:::

## 직관

사영표현은 "그 위로 오는 전사가 모두 갈라지는 표현"입니다. 갈라지는지는 확대의 류가 말해 주므로, 사영표현인지는 $\operatorname{Ext}^1_Q(P, \cdot)$가 언제나 $\{0\}$인지로 가려집니다. 그런데 앞의 여섯 항 완전열에서, 부분표현 $U \subseteq P$이면 $\operatorname{Ext}^1_Q(P, W)$에서 $\operatorname{Ext}^1_Q(U, W)$로 가는 사상이 전사였습니다. 앞이 $\{0\}$이면 뒤도 $\{0\}$입니다. 한 줄이지만 (3)의 증명은 이것이 전부입니다.

이 성질은 흔하지 않습니다. [[principal-ideal-domain|주 아이디얼 정역]] 위에서 유한생성 자유 가군의 부분가군이 자유 가군인 것과 같은 종류의 일이고, 다른 환에서는 쉽게 깨집니다. 퀴버의 표현에서 되는 까닭은 화살표의 사상 사이에 관계를 요구하지 않는다는 데에 있습니다.

(4)의 완전열은 경로를 첫 화살표로 나눈 것입니다. $i$에서 시작하는 경로는 $\varepsilon_i$이거나, 첫 화살표 $a$를 지난 뒤 $\mathsf{t}(a)$에서 시작하는 경로를 이어 붙인 것입니다. 앞의 것이 $\mathsf{S}_i$이고 뒤의 것들이 $\mathsf{P}_{\mathsf{t}(a)}$입니다. 나무의 뿌리를 떼면 가지마다 작은 나무가 하나씩 남는 것과 같습니다.

(6)은 차원만 세어도 사영표현을 알아볼 수 있다는 말입니다. $k$에 있는 차원 가운데 다른 곳에서 흘러든 만큼을 빼면, $k$에서 새로 시작한 $\mathsf{P}_k$의 개수가 남습니다.

## 증명

:::idea
전사 $X \to P$는 $P$의 확대이고, 모든 확대가 갈라지는 것은 $\operatorname{Ext}^1_Q(P, \cdot)$가 $\{0\}$인 것이다. (3)은 여섯 항 완전열의 오른쪽 끝에서 나오고, 단사표현의 문장은 쌍대표현으로 $Q^{\mathrm{op}}$의 사영표현의 문장이 된다.
:::

:::hint
(1)의 (나)에서 (가)로: 올릴 문제 $\pi : V \to V'$, $\varphi : P \to V'$에 여섯 항 완전열의 (3)의 (iv)를 쓴다.
:::

:::hint
(6)의 (ii): (i)에서 $x$를 $k$에서 $1$이고 나머지에서 $0$인 함수로 둔다.
:::

:::proof
**(1)의 증명.** (가)이면 [[projective-representations-of-a-quiver|퀴버의 사영표현]]의 (3)의 (iii)에 의해 (나)이다. (나)이면 $P$의 $W$에 의한 모든 확대가 갈라지므로 [[first-extension-space-of-representations|퀴버의 표현의 확대와 Ext¹]]의 (5)에 의해 (다)이다. (다)라 하자. $\pi : V \to V'$이 유한차원 표현 사이의 전사인 사상이고 $\varphi : P \to V'$이 사상이면, $\xi : 0 \to \operatorname{Ker} \pi \to V \to V' \to 0$에 대하여 $\varphi^*[\xi] \in \operatorname{Ext}^1_Q(P, \operatorname{Ker} \pi) = \{0\}$이다. [[six-term-exact-sequence-of-ext|Hom 과 Ext¹ 의 여섯 항 완전열]]의 (3)의 (iv)에 의해 $\pi \circ \psi = \varphi$인 사상 $\psi$가 있다. 곧 (가)이다.

$Q$가 비순환 퀴버라 하자. (다)이면 (라)이다. (라)라 하고 유한차원 표현 $W$의 차원의 합 $D = \sum_{i \in Q_0} \dim_F W_i$에 관한 [[strong-induction|강한 귀납법]]으로 $\operatorname{Ext}^1_Q(P, W) = \{0\}$임을 보이자. $D = 0$이면 $W$가 영표현이므로 그렇다. $D \ge 1$이면 [[simple-representations-of-a-quiver|퀴버의 단순표현]]의 (1)의 (iii)과 (2)에 의해, $W/W'$이 어떤 $\mathsf{S}_j$와 동형인 부분표현 $W'$이 있다. 여섯 항 완전열의 (1)에 의해 $\operatorname{Ext}^1_Q(P, W') \to \operatorname{Ext}^1_Q(P, W) \to \operatorname{Ext}^1_Q(P, W/W')$은 완전하다. 왼쪽은 귀납 가정에 의해, 오른쪽은 (라)에 의해 $\{0\}$이므로 가운데도 $\{0\}$이다.

**(2)의 증명.** (가)이면 [[injective-representations-of-a-quiver|퀴버의 단사표현]]의 (1)의 (ii)에 의해 (나)이다. (나)라 하고 $0 \to I \xrightarrow{\alpha} E \xrightarrow{\beta} V \to 0$이 확대라 하자. $r \circ \alpha = 1_I$인 $r$이 있으므로 $1_E - \alpha \circ r$는 $\operatorname{Ran} \alpha = \operatorname{Ker} \beta$에서 $0$이다. $\beta$가 전사이므로 $\sigma \circ \beta = 1_E - \alpha \circ r$인 사상 $\sigma : V \to E$가 있고([[subrepresentation-and-quotient-representation|퀴버의 부분표현과 몫표현]]의 (2)의 (iii)), $\beta \circ \sigma \circ \beta = \beta$이므로 $\beta \circ \sigma = 1_V$이다. 곧 확대가 갈라지고 (다)이다. (다)라 하자. $\iota : V' \to V$가 유한차원 표현 사이의 단사인 사상이고 $\varphi : V' \to I$가 사상이면, $\xi : 0 \to V' \xrightarrow{\iota} V \to V/\operatorname{Ran} \iota \to 0$에 대하여 $\varphi_*[\xi] \in \operatorname{Ext}^1_Q(V/\operatorname{Ran} \iota, I) = \{0\}$이다. 여섯 항 완전열의 (3)의 (iv)에 의해 $\psi \circ \iota = \varphi$인 사상 $\psi$가 있다. 곧 (가)이다.

$Q$가 비순환 퀴버이고 (라)가 성립한다고 하자. 퀴버의 표현의 확대와 Ext¹의 (8)과 $\mathsf{S}_j^\vee \cong \mathsf{S}_j$([[dual-quiver-representation|쌍대표현]]의 (6))에 의해 모든 $j$에서 $\operatorname{Ext}^1_{Q^{\mathrm{op}}}(I^\vee, \mathsf{S}_j) = \{0\}$이다. $Q^{\mathrm{op}}$도 비순환 퀴버이므로 (1)을 $Q^{\mathrm{op}}$와 $I^\vee$에 쓰면 $I^\vee$는 $Q^{\mathrm{op}}$의 사영표현이고, 퀴버의 단사표현의 (1)의 (i)에 의해 $I$는 단사표현이다. (다)이면 (라)이다.

**(3)의 증명.** $P$가 사영표현이고 $U$가 부분표현이면, 모든 유한차원 표현 $W$에서 (1)에 의해 $\operatorname{Ext}^1_Q(P, W) = \{0\}$이고 여섯 항 완전열의 (3)의 (ii)에 의해 $\operatorname{Ext}^1_Q(U, W) = \{0\}$이다. (1)에 의해 $U$는 사영표현이다. $I$가 단사표현이고 $U$가 부분표현이면, 모든 유한차원 표현 $V$에서 (2)에 의해 $\operatorname{Ext}^1_Q(V, I) = \{0\}$이고 여섯 항 완전열의 (3)의 (i)에 의해 $\operatorname{Ext}^1_Q(V, I/U) = \{0\}$이다. (2)에 의해 $I/U$는 단사표현이다.

**(4)의 증명.** (i) $a \in (\mathsf{P}_i)_{\mathsf{t}(a)}$에 대응하는 사상을 $\rho_a$라 하면 퀴버의 사영표현의 (2)의 (iii)에 의해 $\rho_a$는 $p$를 $pa$로 보낸다. $j \in Q_0$이라 하자. $\operatorname{Path}_Q(i, j)$의 길이가 $1$ 이상인 원소는 $\mathsf{s}(a) = i$인 화살표 $a$와 $p \in \operatorname{Path}_Q(\mathsf{t}(a), j)$로 $pa$ 꼴로 정확히 한 가지로 쓰인다. 따라서 직합에서 $\mathsf{P}_i$로 가는 사상은 $j$에서 기저의 원소들을 $(\mathfrak{r}\mathsf{P}_i)_j$의 기저의 원소들로 하나씩 보낸다. 그러므로 이 사상은 단사이고 상이 $\mathfrak{r}\mathsf{P}_i$이며, 각 $\rho_a$도 단사이다. 퀴버의 사영표현의 (1)의 (iii)에 의해 $\mathsf{P}_i/\mathfrak{r}\mathsf{P}_i \cong \mathsf{S}_i$이다.

(ii) (i)을 $Q^{\mathrm{op}}$에 쓴다. $Q^{\mathrm{op}}$에서 $i$에서 시작하는 화살표는 $Q$에서 $\mathsf{t}(a) = i$인 $a$이고 그 끝점은 $\mathsf{s}(a)$이다. 얻은 짧은 완전열의 쌍대는 쌍대표현의 (3)의 (i)에 의해 짧은 완전열이고, 그 (5)와 (6)에 의해 세 항은 각각 $\mathsf{S}_i$, $\mathsf{I}_i$, $\bigoplus_{\mathsf{t}(a) = i} \mathsf{I}_{\mathsf{s}(a)}$와 동형이다.

(iii) 퀴버의 사영표현의 (5)의 (i)과 (3)에 의해 사영표현 $P''$과 전사인 사상 $P'' \to V$가 있고, 그 핵 $P'$은 (3)에 의해 사영표현이다. 퀴버의 단사표현의 (5)의 (i)과 (1)에 의해 단사표현 $I'$과 단사인 사상 $V \to I'$이 있고, 그 상으로 나눈 몫 $I''$은 (3)에 의해 단사표현이다.

**(5)의 증명.** $\operatorname{Ran} f$는 $P'$의 부분표현이므로 (3)에 의해 사영표현이다. $f$가 정하는 전사인 사상 $P \to \operatorname{Ran} f$에 퀴버의 사영표현의 (3)의 (iii)을 쓰면 $P \cong \operatorname{Ker} f \oplus \operatorname{Ran} f$이고, $\operatorname{Ker} f$는 $P$의 부분표현이므로 사영표현이다. $P$가 직기약 표현이면 [[indecomposable-module|직기약가군과 직기약 표현]]의 (2)의 (ii)에 의해 $\operatorname{Ker} f$나 $\operatorname{Ran} f$가 영표현이다. 앞의 경우 $f$는 단사이고 뒤의 경우 $f = 0$이다. $Q$가 비순환 퀴버이면 퀴버의 사영표현의 (4)에 의해 $\mathsf{P}_i$는 직기약 표현이다.

**(6)의 증명.** (i) $e_j$를 $j$에서 $1$이고 나머지에서 $0$인 함수라 하자. 두 식의 왼쪽은 $x$에 대하여 덧셈과 정수배를 보존하고 $x = \sum_{j \in Q_0} x_je_j$이므로 $x = e_j$인 경우만 보이면 된다. $\underline{\dim}\,\mathsf{S}_j = e_j$이므로 [[euler-form-as-hom-minus-ext|Hom 과 Ext¹ 의 차원의 차]]의 (1)에 의해 첫째 식의 왼쪽은 $\dim_F \operatorname{Hom}_Q(\mathsf{P}_k, \mathsf{S}_j) - \dim_F \operatorname{Ext}^1_Q(\mathsf{P}_k, \mathsf{S}_j)$이다. 둘째 항은 (1)에 의해 $0$이고 첫째 항은 퀴버의 사영표현의 (2)의 (iv)에 의해 $(e_j)_k$이다. 둘째 식의 왼쪽은 $\dim_F \operatorname{Hom}_Q(\mathsf{S}_j, \mathsf{I}_k) - \dim_F \operatorname{Ext}^1_Q(\mathsf{S}_j, \mathsf{I}_k)$이고, 둘째 항은 (2)에 의해 $0$, 첫째 항은 퀴버의 단사표현의 (3)에 의해 $(e_j)_k$이다.

(ii) $\underline{\dim}\,P = \sum_{i \in Q_0} m_i\,\underline{\dim}\,\mathsf{P}_i$이다. (i)의 첫째 식에서 $\mathsf{P}_i$와 $x = e_k$를 쓰고 $m_i$를 곱해 $i$에 대하여 더하면
$$
\begin{aligned}
&\dim_F P_k - \sum_{\mathsf{t}(a) = k} \dim_F P_{\mathsf{s}(a)} \\
&\quad = \sum_{i \in Q_0} m_i\,(e_k)_i = m_k
\end{aligned}
$$
이다. 둘째 식에서 $\mathsf{I}_i$와 $x = e_k$를 쓰면 $\underline{\dim}\,I = \sum_{i \in Q_0} m_i\,\underline{\dim}\,\mathsf{I}_i$에서 단사표현의 식이 나온다. 퀴버의 사영표현의 (5)의 (ii)와 퀴버의 단사표현의 (5)의 (ii)에 의해 모든 사영표현과 단사표현은 이런 직합과 동형이고, $m_k$가 차원벡터로 정해지므로 마지막 문장이 성립한다.
:::

## 예시와 반례

:::example[한 줄에서 완전열 읽기]
꼭짓점이 $1, \dots, n$이고 화살표가 $k + 1 \to k$이면 $i \ge 2$일 때 $0 \to \mathsf{P}_{i-1} \to \mathsf{P}_i \to \mathsf{S}_i \to 0$이고, $i = 1$이면 $\mathsf{P}_1 \cong \mathsf{S}_1$입니다. $\mathsf{P}_i$의 부분표현은 $0$과 $\mathsf{P}_1, \dots, \mathsf{P}_i$에 동형인 것뿐이고 모두 사영표현입니다. 차원벡터가 $(3, 2, 2)$인 표현이 사영표현이면 $m_3 = 2$, $m_2 = 2 - 2 = 0$, $m_1 = 3 - 2 = 1$이므로 $\mathsf{P}_1 \oplus \mathsf{P}_3^2$과 동형입니다.
:::

:::example[크로네커 퀴버의 단순표현]
$a, b : 1 \to 2$이면 (4)의 (i)은 $0 \to \mathsf{P}_2 \oplus \mathsf{P}_2 \to \mathsf{P}_1 \to \mathsf{S}_1 \to 0$입니다. 차원벡터로는 $(1, 2) - 2\,(0, 1) = (1, 0)$입니다. 이 열을 여섯 항 완전열에 넣으면 $\operatorname{Hom}_Q(\mathsf{P}_1, \mathsf{S}_2) = \{0\}$이고 $\operatorname{Ext}^1_Q(\mathsf{P}_1, \mathsf{S}_2) = \{0\}$이므로 $\operatorname{Ext}^1_Q(\mathsf{S}_1, \mathsf{S}_2) \cong \operatorname{Hom}_Q(\mathsf{P}_2 \oplus \mathsf{P}_2, \mathsf{S}_2)$입니다. $2$차원이고 화살표의 개수와 같습니다.
:::

:::counterexample[차원벡터가 사영표현의 것이라도 사영표현이 아닐 수 있다]
$1 \to 2$에서 $\mathsf{P}_1$의 차원벡터는 $(1, 1)$입니다. $\mathsf{S}_1 \oplus \mathsf{S}_2$의 차원벡터도 $(1, 1)$이지만, $\mathsf{S}_1$이 사영표현이 아니므로 이 직합은 사영표현이 아닙니다. (6)의 (ii)는 두 표현이 모두 사영표현이라고 알 때의 말입니다.
:::

:::counterexample[관계식이 있으면 부분가군이 사영이 아닐 수 있다]
$R = F[X]/(X^2)$ 위에서는 $R$ 자신이 자유 가군이지만, 부분가군 $XR$은 사영 가군이 아닙니다. $X$를 곱하는 전사 $R \to XR$이 갈라진다면 $XR$의 생성원 $X$로 가는 원소 $y \in R$로서 $Xy = 0$인 것이 있어야 합니다. 그런데 $X$로 가는 원소는 $y = 1 + cX$ 꼴이고 $Xy = X \ne 0$입니다. $R$ 위의 가군은 고리 퀴버의 표현에 $V_a \circ V_a = 0$이라는 관계를 붙인 것입니다.
:::

:::counterexample[고리 퀴버의 사영표현]
고리 퀴버에서 사영표현은 영표현뿐입니다. $V$가 영표현이 아닌 유한차원 표현이면 차원의 차의 식의 오른쪽이 $0$이므로 $\dim_F \operatorname{Ext}^1_Q(V, V) = \dim_F \operatorname{End}_Q(V) \ge 1$이고, (1)에 의해 $V$는 사영표현이 아닙니다. 그래서 (4)의 (iii)과 같은 완전열은 $V \ne 0$이면 없습니다.
:::

## 확인 질문

:::check[비순환 퀴버에서 모든 단순표현이 사영표현이면 퀴버는 어떤 모양일까요?]
화살표가 없습니다. 화살표 $a$가 있으면 $\mathsf{s}(a) = i$, $\mathsf{t}(a) = j$일 때 $\operatorname{Ext}^1_Q(\mathsf{S}_i, \mathsf{S}_j) \ne \{0\}$이므로 (1)에 의해 $\mathsf{S}_i$는 사영표현이 아닙니다. 거꾸로 화살표가 없으면 $\mathsf{P}_i \cong \mathsf{S}_i$입니다.
:::

:::check[𝖯_j 에서 𝖯_i 로 가는 사상을 두 경로의 차 x = p − q 로 만들어도 단사일까요?]
$p$, $q$가 $i$에서 $j$로 가는 서로 다른 경로이면 $x \ne 0$이므로 (5)에 의해 단사입니다. 크로네커 퀴버에서 $x = a - b$이면 $\mathsf{P}_2$에서 $\mathsf{P}_1$로 가는 단사이고, 몫은 두 화살표가 같은 동형사상인 차원벡터 $(1, 1)$의 표현입니다.
:::
