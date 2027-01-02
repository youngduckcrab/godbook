---
title: 상대 특이 호몰로지와 긴 완전열
title_en: Relative Singular Homology and the Long Exact Sequence of a Pair
aliases: [상대 특이 호몰로지, 상대 순환, 쌍의 긴 완전열, 세 쌍의 긴 완전열, relative homology, relative cycle, long exact sequence of a pair, long exact sequence of a triple]
kind: definition
field: algebraic-topology
msc: ["55N10"]
level: grad
summary: 공간 X의 사슬을 부분공간 A의 사슬로 나눈 몫 복합체의 호몰로지를 상대 특이 호몰로지라 한다. 경계가 A에 들어가는 사슬이 순환 노릇을 하고, A와 X와 쌍의 호몰로지는 긴 완전열로 이어진다. 쌍의 사상에 대한 함자성, 호모토피 불변성, 세 쌍의 긴 완전열과 축약 호몰로지를 쓴 꼴, 콤팩트 집합으로 줄이는 법과 서로소인 열린 조각으로 나누는 법을 함께 보인다.
requires: [module, singular-simplex-and-chain-complex, singular-homology, short-exact-sequence-of-chain-complexes, long-exact-homology-sequence, homotopy-of-maps, free-module-on-a-set, compact-space, direct-sum-of-modules, quotient-module, first-isomorphism-theorem-for-modules, flat-module, chain-map-and-induced-map, homotopy-invariance-of-singular-homology, chain-homotopy, five-lemma, second-and-third-isomorphism-theorems-for-modules, continuous-image-of-compact, convex-set, connected-space, cone-operator-on-convex-sets]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "8 Relative homology, Lemma 8.5–Example 8.8, pp. 22–23; 9 The homology long exact sequence, Theorem 9.1–Proposition 9.6, pp. 24–27; 11 The Eilenberg Steenrod axioms and the locality principle, Definition 11.1, p. 30; 36 Fundamental class, p. 107"
    checked: original
    note: "출처는 정수 계수로 S_n(X)/S_n(A)를 정의하고, 쌍의 긴 완전열을 일반적인 짧은 완전열에서 얻는다. 상대 사슬군이 자유라는 것은 단사의 분해로 말하는데, 이 항목은 A 안의 단체를 지우는 준동형으로 (1)의 동형을 적는다. 예시 '구간과 두 끝점'은 Example 9.3 의 n = 1 인 경우이다. (5)의 완전열은 25–26쪽에, 쌍의 호모토피에 대한 성질은 30쪽의 공리 목록에 있다. 107쪽은 순환에 나오는 단체의 상의 합집합이 콤팩트하다는 (6)의 첫 문장을 다양체 M 의 순환에 대하여 쓴다."
  - ref: chen-napkin
    loc: "Singular homology 장, Example [Relative chain groups]와 그 뒤의 정의, tex/homology/singular.tex:806–831; The long exact sequence 장, tex/homology/long-exact.tex:100–122, 139–227, 757–775; Excision and relative homology 장, Motivation 절, tex/homology/excision.tex:33–36, The long exact sequences 절과 The category of pairs 절, tex/homology/excision.tex:116–276"
    checked: original
    note: "출처는 쌍의 호모토피가 상대 호몰로지에 같은 사상을 준다는 것을 각기둥 작용소로 얻는다고만 적고, 세 쌍의 긴 완전열은 연습문제(long-exact.tex:757–775)로 둔다. 쌍의 정의에서 두 부분공간이 공집합이 아니라고 가정하지만 이 항목은 공집합도 허용한다. (5)의 완전열은 long-exact.tex:220 의 정리에도 있다. 축약가능한 부분공간에 대한 상대 호몰로지가 축약 호몰로지와 같다는 보조정리가 (5)의 한 경우이다. 예시 '구간과 두 끝점'은 excision.tex:33–36 의 물음과 같은 쌍이다. 반례 '상대 호몰로지는 몫이 아니다'의 물음은 singular.tex:824–827 에도 있고, 출처는 평면과 원을 든다."
  - ref: isabelle-hol-homology
    loc: "Simplices.thy:321 (mod_subset), 343 (singular_relcycle), 402 (singular_relboundary), 477 (homologous_rel); Homology_Groups.thy:82 (relative_homology_group), 793·893·943 (완전성), 1045 (homology_homotopy_axiom), 2187 (hom_relboundary), 1209 (iso_chain_group_sum), 1338 (homology_additivity_axiom_gen), 2232·2323·2427 (homology_exactness_triple_1, 2, 3)"
    checked: original
    note: "출처는 몫 복합체를 만들지 않고 X 의 사슬 가운데 상대 순환과 상대 경계를 골라 몫군을 정의한다. (1)이 두 정의가 같음을 말한다. 1338 행은 A = ∅ 인 경우의 (7)을 조각이 무한히 많을 때까지 진술하고, 단체 하나가 조각 하나에 든다는 것을 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $p$는 정수이며 $X$, $Y$, $Z$는 위상공간이다. 특이 사슬, $f_\sharp$, 부분공간의 사슬을 부분가군으로 보는 약속은 [[singular-simplex-and-chain-complex|특이 단체와 특이 사슬 복합체]]의 것이고, $H_p(X; R)$, $\tilde{H}_p(X; R)$, $[z]$, $f_*$는 [[singular-homology|특이 호몰로지]]의 것이다. 부분 사슬 복합체와 몫 사슬 복합체는 [[short-exact-sequence-of-chain-complexes|사슬 복합체의 짧은 완전열]]의 것, 연결 준동형은 [[long-exact-homology-sequence|긴 완전열과 연결 준동형]]의 것이고, 호모토피는 [[homotopy-of-maps|연속사상의 호모토피]]의 것이다.

**쌍.** $X$와 그 부분집합 $A$의 순서쌍 $(X, A)$를 **공간의 쌍**이라 하고, $A$에는 부분공간 위상을 준다. $A = \emptyset$이어도 된다. 연속함수 $f : X \to Y$가 $f(A) \subseteq B$를 만족하면 $f$를 **쌍의 사상** $(X, A) \to (Y, B)$라 한다. 두 쌍의 사상 $f, g : (X, A) \to (Y, B)$에 대하여, $f$에서 $g$로의 호모토피 $F : X \times [0, 1] \to Y$가 $F(A \times [0, 1]) \subseteq B$를 만족하면 $F$를 **쌍의 호모토피**라 한다.

**상대 특이 호몰로지.** $C(A; R)$는 $C(X; R)$의 부분 사슬 복합체이므로 몫 사슬 복합체
$$
C(X, A; R) = C(X; R) / C(A; R)
$$
가 있다. 그 $p$번째 호몰로지를 $H_p(X, A; R)$로 쓰고 쌍 $(X, A)$의 **상대 특이 호몰로지 가군**(relative singular homology module)이라 한다.

**상대 순환과 상대 경계.** $c \in C_p(X; R)$가 $\partial c \in C_{p-1}(A; R)$를 만족하면 $c$를 $(X, A)$의 **상대 순환**(relative cycle)이라 한다. $d \in C_{p+1}(X; R)$와 $a \in C_p(A; R)$로 $c = \partial d + a$의 꼴이 되는 $c$를 $(X, A)$의 **상대 경계**(relative boundary)라 한다. 상대 순환 $c$에 대하여 $c + C_p(A; R)$는 $C(X, A; R)$의 순환이고((1)), 그 호몰로지류를 $[c] \in H_p(X, A; R)$로 쓴다.

다음이 성립한다.

1. (상대 순환으로 읽기) $c \in C_p(X; R)$의 잉여류 $c + C_p(A; R)$가 $C(X, A; R)$의 순환인 것은 정확히 $c$가 상대 순환일 때이고, 경계인 것은 정확히 $c$가 상대 경계일 때이다. 따라서 $H_p(X, A; R)$의 모든 원소는 상대 순환 $c$로 $[c]$의 꼴이고, 상대 순환 $c$, $c'$에서 $[c] = [c']$인 것은 정확히 $c - c'$이 상대 경계일 때이다. 또 다음이 성립한다.
   - (i) $S$를 $\sigma(\Delta^p) \subseteq A$가 아닌 $\sigma \in \operatorname{Sing}_p(X)$ 전체의 집합이라 하면 $p \ge 0$에서 $C_p(X, A; R)$는 [[free-module-on-a-set|집합 위의 자유 가군]] $R^{(S)}$와 동형이고, 모든 $p$에서 평탄하다.
   - (ii) $[z]$를 $[z]$로 보내는 함수 $H_p(X; R) \to H_p(X, \emptyset; R)$는 동형사상이고, $H_p(X, X; R)$는 영가군이다.
2. (쌍의 긴 완전열) $i : A \to X$가 포함함수이고 $q_* : H_p(X; R) \to H_p(X, A; R)$가 $[z]$를 $[z]$로 보내는 준동형이면, 상대 순환 $c$마다 $\delta_p[c] = [\partial c]$인 준동형 $\delta_p : H_p(X, A; R) \to H_{p-1}(A; R)$가 있고
   $$
   \begin{gathered}
   \cdots \to H_p(A; R) \xrightarrow{\ i_*\ } H_p(X; R) \\
   \xrightarrow{\ q_*\ } H_p(X, A; R) \\
   \xrightarrow{\ \delta_p\ } H_{p-1}(A; R) \to \cdots
   \end{gathered}
   $$
   은 모든 자리에서 완전하다.
3. (쌍의 사상) $f : (X, A) \to (Y, B)$가 쌍의 사상이면 상대 순환 $c$마다 $f_*[c] = [f_\sharp(c)]$인 준동형 $f_* : H_p(X, A; R) \to H_p(Y, B; R)$가 있다.
   - (i) (함자성) $(i_X)_*$는 항등함수이고, $g : (Y, B) \to (Z, D)$도 쌍의 사상이면 $(g \circ f)_* = g_* \circ f_*$이다.
   - (ii) (자연성) $f_0 : A \to B$가 $f$의 제한이면 $\delta_p \circ f_* = (f_0)_* \circ \delta_p$이고 $q_* \circ f_* = f_* \circ q_*$이다.
   - (iii) (호모토피 불변성) 쌍의 사상 $f$에서 $g$로의 쌍의 호모토피가 있으면 모든 $p$에서 $f_* = g_* : H_p(X, A; R) \to H_p(Y, B; R)$이다.
   - (iv) (셋 가운데 둘) 모든 차수의 $H_q(A; R) \to H_q(B; R)$, 모든 차수의 $H_q(X; R) \to H_q(Y; R)$, 모든 차수의 $H_q(X, A; R) \to H_q(Y, B; R)$ 셋 가운데 둘이 동형사상이면 나머지도 동형사상이다.
4. (세 쌍의 긴 완전열) $A \subseteq B \subseteq X$이면, 상대 순환 $c$마다 $\delta_p[c] = [\partial c]$인 준동형 $\delta_p : H_p(X, B; R) \to H_{p-1}(B, A; R)$가 있고
   $$
   \begin{gathered}
   \cdots \to H_p(B, A; R) \\
   \to H_p(X, A; R) \to H_p(X, B; R) \\
   \xrightarrow{\ \delta_p\ } H_{p-1}(B, A; R) \to \cdots
   \end{gathered}
   $$
   은 모든 자리에서 완전하다. 이름이 없는 화살표는 쌍의 포함함수가 유도하는 준동형이다.
5. (축약 호몰로지) $A \ne \emptyset$이면 (2)의 열에서 $H_p(A; R)$와 $H_p(X; R)$를 $\tilde{H}_p(A; R)$와 $\tilde{H}_p(X; R)$로 바꾼 열도 모든 자리에서 완전하다. 준동형은 (2)의 것을 제한한 것이고, $\delta_p$의 값은 $\tilde{H}_{p-1}(A; R)$에 든다. 따라서 다음이 성립한다.
   - (i) 모든 $\tilde{H}_q(A; R)$가 영가군이면 $q_* : \tilde{H}_p(X; R) \to H_p(X, A; R)$는 모든 $p$에서 동형사상이다. 특히 $x \in X$이면 $\tilde{H}_p(X; R) \cong H_p(X, \{x\}; R)$이다.
   - (ii) 모든 $\tilde{H}_q(X; R)$가 영가군이면 $\delta_p : H_p(X, A; R) \to \tilde{H}_{p-1}(A; R)$는 모든 $p$에서 동형사상이다.
6. (콤팩트 받침) $c \in C_p(X; R)$이면, $c$의 받침([[free-module-on-a-set|집합 위의 자유 가군]])에 드는 단체 $\sigma$들의 상 $\sigma(\Delta^p)$의 합집합 $K$는 $X$의 [[compact-space|콤팩트]] 부분집합이고 $c \in C_p(K; R)$이다. 따라서 $A \subseteq X$이면 다음이 성립한다.
   - (i) (콤팩트 집합에서 온다) $c$가 $(X, A)$의 상대 순환이면 이 $K$에서 $c$는 $(K, K \cap A)$의 상대 순환이다. 그러므로 $H_p(X, A; R)$의 모든 원소는 어떤 콤팩트 부분집합 $K \subseteq X$에 대하여 $H_p(K, K \cap A; R)$의 원소의 상이다.
   - (ii) (콤팩트 집합에서 사라진다) $L \subseteq X$이고 $\xi \in H_p(L, L \cap A; R)$의 $H_p(X, A; R)$에서의 상이 $0$이면, $H_p(L \cup K, (L \cup K) \cap A; R)$에서의 $\xi$의 상이 이미 $0$인 콤팩트 부분집합 $K \subseteq X$가 있다. $L$이 콤팩트이면 $L \cup K$도 콤팩트이고, $A \subseteq L$이면 $(L \cup K) \cap A = A$이다.
7. (서로소인 열린 조각) $m \ge 1$이고 $X$가 서로소인 열린집합 $X_1, \dots, X_m$의 합집합이며, 모든 $k$에서 $A_k \subseteq X_k$이고 $A = A_1 \cup \cdots \cup A_m$이라 하자. $j_k : (X_k, A_k) \to (X, A)$가 포함함수이면
   $$
   \begin{gathered}
   \bigoplus_{k=1}^{m} H_p(X_k, A_k; R) \\
   \to H_p(X, A; R), \\
   (\xi_1, \dots, \xi_m) \text{의 값은 } \sum_{k=1}^{m} (j_k)_*\xi_k
   \end{gathered}
   $$
   는 모든 $p$에서 동형사상이다. 왼쪽은 [[direct-sum-of-modules|가군의 유한 직합]]이다.
:::

:::english
Let $R$ be a commutative ring with identity, $p$ an integer and $X$, $Y$, $Z$ topological spaces.

**Pairs.** A **pair of spaces** $(X, A)$ is a space $X$ with a subset $A$, given the subspace topology; $A = \emptyset$ is allowed. A **map of pairs** $f : (X, A) \to (Y, B)$ is a continuous map $f : X \to Y$ with $f(A) \subseteq B$. A homotopy $F : X \times [0, 1] \to Y$ from $f$ to $g$ with $F(A \times [0, 1]) \subseteq B$ is a **homotopy of pairs**.

**Relative singular homology.** $C(A; R)$ is a subcomplex of $C(X; R)$, so there is a quotient complex $C(X, A; R) = C(X; R)/C(A; R)$. Its $p$-th homology $H_p(X, A; R)$ is the **relative singular homology module** of $(X, A)$.

**Relative cycles and boundaries.** A chain $c \in C_p(X; R)$ with $\partial c \in C_{p-1}(A; R)$ is a **relative cycle** of $(X, A)$; a chain of the form $c = \partial d + a$ with $d \in C_{p+1}(X; R)$ and $a \in C_p(A; R)$ is a **relative boundary**. For a relative cycle $c$ the coset $c + C_p(A; R)$ is a cycle of $C(X, A; R)$, whose homology class is written $[c] \in H_p(X, A; R)$.

The following hold.

1. (Reading classes by relative cycles) The coset $c + C_p(A; R)$ is a cycle if and only if $c$ is a relative cycle, and a boundary if and only if $c$ is a relative boundary. Hence every element of $H_p(X, A; R)$ is $[c]$ for a relative cycle $c$, and $[c] = [c']$ if and only if $c - c'$ is a relative boundary.
   - (i) If $S$ is the set of $\sigma \in \operatorname{Sing}_p(X)$ without $\sigma(\Delta^p) \subseteq A$, then $C_p(X, A; R) \cong R^{(S)}$ for $p \ge 0$, and $C_p(X, A; R)$ is flat for all $p$.
   - (ii) The map $H_p(X; R) \to H_p(X, \emptyset; R)$ sending $[z]$ to $[z]$ is an isomorphism, and $H_p(X, X; R)$ is zero.
2. (Long exact sequence of a pair) Let $i : A \to X$ be the inclusion and $q_* : H_p(X; R) \to H_p(X, A; R)$ the homomorphism sending $[z]$ to $[z]$. There is a homomorphism $\delta_p : H_p(X, A; R) \to H_{p-1}(A; R)$ with $\delta_p[c] = [\partial c]$ for relative cycles $c$, and $\cdots \to H_p(A; R) \to H_p(X; R) \to H_p(X, A; R) \to H_{p-1}(A; R) \to \cdots$ is exact everywhere.
3. (Maps of pairs) A map of pairs $f$ gives a homomorphism $f_* : H_p(X, A; R) \to H_p(Y, B; R)$ with $f_*[c] = [f_\sharp(c)]$.
   - (i) (Functoriality) $(i_X)_*$ is the identity and $(g \circ f)_* = g_* \circ f_*$ for maps of pairs $f$ and $g : (Y, B) \to (Z, D)$.
   - (ii) (Naturality) If $f_0 : A \to B$ is the restriction of $f$, then $\delta_p \circ f_* = (f_0)_* \circ \delta_p$ and $q_* \circ f_* = f_* \circ q_*$.
   - (iii) (Homotopy invariance) If there is a homotopy of pairs from $f$ to $g$, then $f_* = g_*$ on $H_p(X, A; R)$ for all $p$.
   - (iv) (Two out of three) If two of the three families $H_q(A; R) \to H_q(B; R)$, $H_q(X; R) \to H_q(Y; R)$, $H_q(X, A; R) \to H_q(Y, B; R)$ (all degrees) consist of isomorphisms, so does the third.
4. (Long exact sequence of a triple) If $A \subseteq B \subseteq X$, there is a homomorphism $\delta_p : H_p(X, B; R) \to H_{p-1}(B, A; R)$ with $\delta_p[c] = [\partial c]$, and $\cdots \to H_p(B, A; R) \to H_p(X, A; R) \to H_p(X, B; R) \to H_{p-1}(B, A; R) \to \cdots$ is exact everywhere, the unnamed arrows being induced by inclusions of pairs.
5. (Reduced homology) If $A \ne \emptyset$, the sequence in (2) stays exact when $H_p(A; R)$ and $H_p(X; R)$ are replaced by $\tilde{H}_p(A; R)$ and $\tilde{H}_p(X; R)$; the homomorphisms are restrictions, and $\delta_p$ takes values in $\tilde{H}_{p-1}(A; R)$.
   - (i) If every $\tilde{H}_q(A; R)$ is zero, $q_* : \tilde{H}_p(X; R) \to H_p(X, A; R)$ is an isomorphism for all $p$. In particular $\tilde{H}_p(X; R) \cong H_p(X, \{x\}; R)$ for $x \in X$.
   - (ii) If every $\tilde{H}_q(X; R)$ is zero, $\delta_p : H_p(X, A; R) \to \tilde{H}_{p-1}(A; R)$ is an isomorphism for all $p$.
6. (Compact supports) For $c \in C_p(X; R)$ the union $K$ of the images $\sigma(\Delta^p)$ of the simplices $\sigma$ in the support of $c$ is a compact subset of $X$, and $c \in C_p(K; R)$. Hence, for $A \subseteq X$:
   - (i) If $c$ is a relative cycle of $(X, A)$, it is a relative cycle of $(K, K \cap A)$ for this $K$. So every element of $H_p(X, A; R)$ is the image of an element of $H_p(K, K \cap A; R)$ for some compact $K \subseteq X$.
   - (ii) If $L \subseteq X$ and $\xi \in H_p(L, L \cap A; R)$ has image $0$ in $H_p(X, A; R)$, there is a compact $K \subseteq X$ such that the image of $\xi$ in $H_p(L \cup K, (L \cup K) \cap A; R)$ is already $0$. If $L$ is compact, so is $L \cup K$; if $A \subseteq L$, then $(L \cup K) \cap A = A$.
7. (Disjoint open pieces) Let $m \ge 1$, let $X$ be the union of disjoint open sets $X_1, \dots, X_m$, let $A_k \subseteq X_k$ for all $k$ and $A = A_1 \cup \cdots \cup A_m$. If $j_k : (X_k, A_k) \to (X, A)$ are the inclusions, the map $\bigoplus_{k=1}^{m} H_p(X_k, A_k; R) \to H_p(X, A; R)$ sending $(\xi_1, \dots, \xi_m)$ to $\sum_{k=1}^{m} (j_k)_*\xi_k$ is an isomorphism for all $p$.
:::

## 직관

$A$ 안에서 일어나는 일은 없는 셈 치고 $X$를 보는 것이 상대 호몰로지입니다. 양 끝이 $A$에 닿은 경로는 $X$에서는 순환이 아니지만, 끝점이 있는 $A$를 무시하면 순환입니다. 그래서 상대 순환은 "둘레가 $A$에 놓인 사슬"이고, 상대 경계는 "$A$의 사슬을 더하면 경계가 되는 사슬"입니다.

$\delta$는 그 둘레를 떼어 냅니다. $X$에서 메울 수 없는 것이 $A$에서 왔는지, $A$를 무시해야 생기는지를 긴 완전열이 차례로 적습니다. $A$에서는 경계가 아니지만 $X$에서는 경계인 순환 $z = \partial c$가 있으면, 바로 그 $c$가 $\delta[c] = [z]$인 상대 순환입니다.

$X$를 자르고 붙여 계산할 때 쓰는 것은 대개 $H_p(X)$가 아니라 $H_p(X, A)$입니다. $A$의 깊숙한 곳을 지워도 된다는 [[excision-theorem|절제 정리]]는 상대 호몰로지에 대한 것이고, $H_p(X)$에서는 한 점만 지워도 값이 달라질 수 있기 때문입니다. 세 쌍의 긴 완전열은 부분공간을 한 겹씩 더해 갈 때 쓰고, 축약 호몰로지를 쓴 꼴은 한 점에서 생기는 $R$ 하나를 매번 적지 않으려고 씁니다.

사슬에는 단체가 유한 개만 나오므로 호몰로지의 일은 모두 콤팩트 집합 안에서 일어납니다. (6)은 상대 순환도, 그것을 없애는 사슬도 콤팩트 집합 하나에 담긴다고 말합니다. 그래서 큰 공간의 문제를 콤팩트한 조각의 문제로 줄일 수 있습니다. (7)은 단체 하나가 떨어진 두 조각에 걸칠 수 없다는 것에서 나오고, 여러 조각을 한꺼번에 지우거나 붙일 때 조각마다 따로 계산하게 해 줍니다.

## 성질의 증명

:::proof
**(1).** [[quotient-module|몫가군]]의 (2)에 의해 $C_p(X, A; R)$의 원소 $c + C_p(A; R)$가 영원인 것은 정확히 $c \in C_p(A; R)$일 때이다. 몫 사슬 복합체의 경계 사상은 $c + C_p(A; R)$를 $\partial c + C_{p-1}(A; R)$로 보낸다(사슬 복합체의 짧은 완전열의 (2)의 (ii)). 그러므로 이 잉여류가 순환인 것은 $\partial c \in C_{p-1}(A; R)$인 것과 같고, 경계인 것은 $c - \partial d \in C_p(A; R)$인 $d$가 있는 것과 같다. 나머지는 이 두 말과 $H_p$의 정의이다.

(i) $p \ge 0$이라 하자. $\sigma \in S$이면 $e_\sigma$를 $e_\sigma$로, $\sigma \notin S$이면 $e_\sigma$를 $0$으로 보내는 준동형 $C_p(X; R) \to R^{(S)}$가 있다(집합 위의 자유 가군의 (4)). 이것은 함수를 $S$로 제한하는 것이므로 전사이고, 그 핵은 $S$에서 $0$인 사슬, 곧 상이 $A$에 드는 단체들이 생성한 부분가군이다. 특이 단체와 특이 사슬 복합체의 (5)에 의해 그것은 $C_p(A; R)$이다. [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (3)에 의해 $C_p(X, A; R) \cong R^{(S)}$이다. [[flat-module|평탄 가군]]의 (2), (3)에 의해 이것은 평탄하다. $p < 0$이면 영가군이고 역시 평탄하다.

(ii) $C_p(\emptyset; R)$는 영가군이므로 몫가군의 (5)에 의해 $C(X; R) \to C(X, \emptyset; R)$는 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 (5)의 사슬 동형사상이다. $C(X, X; R)$는 모든 차수에서 영가군이다.

**(2).** 사슬 복합체의 짧은 완전열의 (2)의 (iii)에 의해 $0 \to C(A; R) \to C(X; R) \to C(X, A; R) \to 0$은 짧은 완전열이다. $c$가 상대 순환이면 $(c, \partial c)$는 잉여류 $c + C_p(A; R)$의 연결 쌍이므로 긴 완전열과 연결 준동형의 (1)의 (iii)에 의해 $\delta_p[c] = [\partial c]$이다. 완전하다는 것은 그 (2)–(4)이다.

**(3).** $\sigma(\Delta^p) \subseteq A$이면 $(f \circ \sigma)(\Delta^p) \subseteq B$이므로 $f_\sharp(C_p(A; R)) \subseteq C_p(B; R)$이다. 가군의 제1 동형 정리의 (4)의 (i)에 의해 $f_\sharp$은 준동형 $C_p(X, A; R) \to C_p(Y, B; R)$를 유도하고, 경계 사상과 맞바뀌므로 이것들은 사슬 사상이다. 그 유도 사상이 $f_*$이다. (i)은 사슬에서 $(g \circ f)_\sharp = g_\sharp \circ f_\sharp$인 것에서 나온다. (ii)의 첫째 등식은 긴 완전열과 연결 준동형의 (5)이고, 둘째는 두 쪽이 모두 $[z]$를 $[f_\sharp(z)]$로 보낸다는 것이다.

(iii) $F$가 쌍의 호모토피이고 $P$가 [[homotopy-invariance-of-singular-homology|특이 호몰로지의 호모토피 불변성]]의 각기둥 작용소라 하자. 그 (1)에 의해 $P(C_p(A; R)) \subseteq C_{p+1}(A \times [0, 1]; R)$이고 $F(A \times [0, 1]) \subseteq B$이므로 $h = F_\sharp \circ P$는 $C_p(A; R)$를 $C_{p+1}(B; R)$로 보낸다. 그러므로 $h$는 준동형 $\bar{h} : C_p(X, A; R) \to C_{p+1}(Y, B; R)$를 유도하고, 그 (2)의 등식 $\partial h + h\partial = g_\sharp - f_\sharp$에서 잉여류를 취하면 $\bar{h}$는 $f$와 $g$가 주는 두 사슬 사상 사이의 사슬 호모토피이다. [[chain-homotopy|사슬 호모토피]]의 (1)의 (i)에 의해 $f_* = g_*$이다.

(iv) $(X, A)$와 $(Y, B)$의 긴 완전열 사이에 $f$가 유도하는 세로 준동형을 놓으면 (ii)와 함자성에 의해 네모꼴이 모두 맞바뀐다. 동형임을 보일 자리를 가운데에 둔 이웃한 다섯 항에 [[five-lemma|다섯 보조정리]]의 (3)을 쓴다.

**(4).** $C_p(A; R) \subseteq C_p(B; R) \subseteq C_p(X; R)$이다. 가군의 제1 동형 정리의 (5)의 (i)에 의해 $C_p(B, A; R)$는 $C_p(X, A; R)$의 부분가군이고, [[second-and-third-isomorphism-theorems-for-modules|가군의 제2·제3 동형 정리]]의 (3)에 의해 $c + C_p(A; R)$를 $c + C_p(B; R)$로 보내는 함수 $C_p(X, A; R) \to C_p(X, B; R)$는 전사이고 핵이 $C_p(B, A; R)$이다. 두 함수는 포함함수가 주는 사슬 사상이므로
$$
\begin{gathered}
0 \to C(B, A; R) \to C(X, A; R) \\
\to C(X, B; R) \to 0
\end{gathered}
$$
은 짧은 완전열이다. $c$가 $(X, B)$의 상대 순환이면 $\partial c \in C_{p-1}(B; R)$이고, $c + C_p(A; R)$와 $\partial c + C_{p-1}(A; R)$의 순서쌍이 연결 쌍이다. 나머지는 (2)에서와 같다.

**(5).** $X \ne \emptyset$이므로 두 첨가 사슬 복합체가 있다. 차수가 $0$ 이상이면 $C(A; R) \to C(X; R)$와 같고 $-1$차에서는 $R$의 항등함수인 열은, $\varepsilon \circ i_\sharp = \varepsilon$이므로 사슬 사상 $\tilde{C}(A; R) \to \tilde{C}(X; R)$이고 단사이다. 그 몫은 $0$차 이상에서 $C(X, A; R)$와 같고 $-1$차에서는 영가군이므로, $C(X, A; R)$와 사슬 동형이다. 그러므로
$$
\begin{gathered}
0 \to \tilde{C}(A; R) \to \tilde{C}(X; R) \\
\to C(X, A; R) \to 0
\end{gathered}
$$
은 짧은 완전열이고, 그 긴 완전열이 구하는 열이다. 연결 쌍이 (2)와 같으므로 $\delta_p[c] = [\partial c]$이고, 다른 준동형도 같은 식이다. (i)과 (ii)는 긴 완전열과 연결 준동형의 (6)의 (ii)와 (i)이고, 한 점 공간의 축약 호몰로지가 영가군이라는 것은 특이 호몰로지의 (3)이다.

**(6).** $\Delta^p$는 콤팩트하므로(특이 단체와 특이 사슬 복합체의 (1)) $\sigma(\Delta^p)$는 콤팩트 부분집합이다([[continuous-image-of-compact|콤팩트 집합의 연속 상]]의 (1)). 받침은 유한집합이므로 $K$는 콤팩트 부분집합의 유한 개의 합집합이고 콤팩트하다([[compact-space|콤팩트 공간]]의 (6)). $c$는 상이 $K$에 드는 단체들의 일차결합이므로 $c \in C_p(K; R)$이다.

(i) $\partial c \in C_{p-1}(K; R) \cap C_{p-1}(A; R) = C_{p-1}(K \cap A; R)$이다(특이 단체와 특이 사슬 복합체의 (5)). $H_p(X, A; R)$의 원소는 상대 순환 $c$로 $[c]$의 꼴이고, 이것은 $c$가 $H_p(K, K \cap A; R)$에서 나타내는 원소의 상이다.

(ii) $\xi = [c]$이고 $c \in C_p(L; R)$가 $(L, L \cap A)$의 상대 순환이라 하자. (1)에 의해 $c = \partial d + a$인 $d \in C_{p+1}(X; R)$와 $a \in C_p(A; R)$가 있다. $d$에 대한 첫 문장의 콤팩트 부분집합을 $K$라 하면 $d \in C_{p+1}(K; R)$이고, $a = c - \partial d \in C_p(L \cup K; R)$이므로 $a \in C_p((L \cup K) \cap A; R)$이다. 따라서 $c$는 $(L \cup K, (L \cup K) \cap A)$의 상대 경계이다. 나머지는 콤팩트 공간의 (6)과 $A \subseteq L \cup K$인 것이다.

**(7).** $p < 0$이면 모두 영가군이므로 $p \ge 0$이라 하자. 먼저 모든 $q \ge 0$에서 $C_q(X; R)$의 원소가 $c_k \in C_q(X_k; R)$들의 합 $c_1 + \cdots + c_m$으로 꼭 한 가지로 쓰인다는 것을 보인다. $\sigma \in \operatorname{Sing}_q(X)$이면 $\sigma^{-1}(X_1), \dots, \sigma^{-1}(X_m)$은 $\Delta^q$를 덮는 서로소인 열린집합이다. $\Delta^q$는 볼록하므로 [[convex-set|볼록집합]]의 (5)에 의해 [[connected-space|연결]]이고, 공집합이 아닌 $\sigma^{-1}(X_k)$ 하나와 나머지의 합집합은 서로소인 열린집합이므로 $\sigma^{-1}(X_k) = \Delta^q$이다. 그러므로 $\sigma$의 상은 정확히 하나의 $X_k$에 든다. $c$의 항을 이 $k$에 따라 모은 것이 $c_k$이고, 서로 다른 $k$의 단체는 서로 다르므로 쓰는 방법은 하나뿐이다. $c_k$를 $c$의 $k$번째 조각이라 하자.

$c \in C_q(A; R)$이면 $c_k$의 받침에 드는 단체의 상은 $X_k \cap A = A_k$에 들므로 $c_k \in C_q(A_k; R)$이다. 거꾸로 모든 $c_k \in C_q(A_k; R)$이면 $c \in C_q(A; R)$이다. $\partial c_k \in C_{q-1}(X_k; R)$이므로 $q \ge 1$이면 $\partial c$의 $k$번째 조각은 $\partial c_k$이다.

*전사.* $c$가 $(X, A)$의 상대 순환이면 모든 $\partial c_k \in C_{p-1}(A_k; R)$이므로($p = 0$이면 $\partial c_k = 0$이다) $c_k$는 $(X_k, A_k)$의 상대 순환이고, $[c]$는 $([c_1], \dots, [c_m])$의 값이다.

*단사.* $c_k$가 $(X_k, A_k)$의 상대 순환이고 $c_1 + \cdots + c_m = \partial d + a$, $d \in C_{p+1}(X; R)$, $a \in C_p(A; R)$라 하자. 두 쪽의 $k$번째 조각을 견주면 $c_k = \partial d_k + a_k$이고 $a_k \in C_p(A_k; R)$이므로 모든 $[c_k] = 0$이다. 이 함수는 $R$-준동형이므로(가군의 유한 직합의 (5)의 (i)) 동형사상이다.
:::

## 예시와 반례

:::example[구간과 두 끝점]
$X = [0, 1]$, $A = \{0, 1\}$이라 합시다. $X$는 볼록하므로 [[cone-operator-on-convex-sets|볼록집합의 뿔 작용소]]의 (3)에 의해 축약 호몰로지가 모두 $0$이고, (5)의 (ii)에 의해 $H_p(X, A; R) \cong \tilde{H}_{p-1}(A; R)$입니다. 두 점 공간의 축약 호몰로지는 $0$차의 $R$뿐이므로 $H_1(X, A; R) \cong R$이고 나머지는 영가군입니다. 생성원은 아핀 단체 $[0, 1]$의 류이고, 그 경계는 점 $1$에서 점 $0$을 뺀 것입니다. $H_1(X; R)$은 영가군인데 상대 호몰로지에는 $R$가 생겼습니다.
:::

:::counterexample[상대 호몰로지는 몫이 아니다]
$H_p(X, A; R)$는 $H_p(X; R)$를 $H_p(A; R)$의 상으로 나눈 것이 아닙니다. 위의 예에서 $H_1(X; R)$의 몫은 영가군뿐이지만 $H_1(X, A; R) \cong R$입니다. 사슬에서 나눈 뒤 호몰로지를 구하는 것과 호몰로지를 구한 뒤 나누는 것은 다르고, 그 차이를 $\delta$가 적습니다. (2)의 완전성에 의해 $q_*$의 상은 그 몫과 동형이고, 모자라는 부분은 $i_* : H_{p-1}(A; R) \to H_{p-1}(X; R)$의 핵입니다.
:::

:::counterexample[공간으로는 호모토픽하지만 쌍으로는 아니다]
$X = [0, 1]$, $A = \{0, 1\}$에서 항등함수 $i_X$와 모든 값이 $0$인 함수 $g$는 둘 다 쌍의 사상 $(X, A) \to (X, A)$이고 호모토픽합니다. 그러나 $(i_X)_*$는 $H_1(X, A; R) \cong R$의 항등함수이고, $g_\sharp$은 $[0, 1]$을 $A$ 안의 상수 단체로 보내므로 $g_*$는 $H_1$에서 영 준동형입니다. (3)의 (iii)에 의해 둘 사이에는 $F(A \times [0, 1]) \subseteq A$인 호모토피가 없습니다.
:::

## 확인 질문

:::check[0차의 상대 호몰로지]
$X$가 경로연결이고 $A \ne \emptyset$이면 $H_0(X, A; R)$는 무엇입니까?

---

영가군입니다. (5)의 열에서 $\tilde{H}_0(X; R) \to H_0(X, A; R) \to \tilde{H}_{-1}(A; R)$가 완전하고, $X$가 경로연결이므로 왼쪽은 영가군, $-1$차의 축약 호몰로지인 오른쪽도 영가군입니다. 직접 보면 $X$의 모든 점은 $A$의 점과 경로로 이어지므로 $0$-사슬은 모두 상대 경계입니다.
:::

:::check[포함함수가 동형을 줄 때]
포함함수 $A \to X$가 모든 차수에서 호몰로지의 동형사상을 유도하면 $H_p(X, A; R)$는 무엇입니까? 거꾸로는 어떻습니까?

---

모두 영가군입니다. (2)에서 $i_*$가 전사이면 $q_*$가 영 준동형이고, $i_*$가 단사이면 $\delta_p$가 영 준동형이므로, $H_p(X, A; R) = \operatorname{Ker}\delta_p = \operatorname{Ran} q_* = \{0\}$입니다. 거꾸로 모든 $H_p(X, A; R)$가 영가군이면 같은 열에서 모든 $i_*$가 동형사상입니다.
:::
