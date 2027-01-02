---
title: 특이 호몰로지와 함자성
title_en: Singular Homology and Its Functoriality
aliases: [특이 호몰로지, 특이 호몰로지 가군, 축약 특이 호몰로지, 첨가 사슬 복합체, singular homology, reduced singular homology, augmented singular chain complex]
kind: definition
field: algebraic-topology
msc: ["55N10"]
level: grad
summary: 특이 사슬 복합체의 호몰로지로 위상공간의 호몰로지 가군을 정의하고, 계수의 합으로 축약 호몰로지를 둔다. 연속함수가 준동형을 유도하며 합성을 지킨다는 것, 한 점의 호몰로지, 0차에서의 분해, 서로소인 두 열린집합으로 나뉘는 공간의 호몰로지를 적는다.
requires: [module, singular-simplex-and-chain-complex, chain-complex, chain-map-and-induced-map, internal-direct-sum-of-submodules, homeomorphism, convex-set, connected-space]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "1 Introduction: singular simplices and chains, Definition 1.7, p. 6; 2 More about homology, pp. 8–9; 5 Homotopy, star-shaped regions, p. 13; 11 The Eilenberg Steenrod axioms and the locality principle, pp. 30–31"
    checked: original
    note: "출처는 8쪽에서 공집합과 한 점의 호몰로지를 계산한다. (3)의 계산이 이것이다. 연속함수가 호몰로지에 준동형을 준다는 것은 8–9쪽에 있다. (5)는 30–31쪽이 'Milnor axiom'이라 부르는, 서로소 합집합의 호몰로지가 직합이라는 성질에서 조각이 둘인 경우이다. 축약 호몰로지는 13쪽에서 한 점으로 가는 사상의 핵으로 정의하고, 사슬 복합체의 −1차에 정수를 덧붙여 공집합에도 넓혀 −1차 호몰로지가 생기게 한다. 이 항목은 같은 덧붙임을 쓰되 공집합에는 축약 호몰로지를 두지 않는다."
  - ref: chen-napkin
    loc: "Singular homology 장, The singular homology groups 절, tex/homology/singular.tex:127–240; More examples of chain complexes 절, Example [Reduced homology groups], tex/homology/singular.tex:736–797"
    checked: original
    note: "출처의 축약 호몰로지도 −1차에 정수를 덧붙인 복합체의 호몰로지이고, 공집합이 아닌 공간에서 정의한다."
  - ref: isabelle-hol-homology
    loc: "Homology_Groups.thy:705 (hom_induced_id), 709 (hom_induced_compose), 1016 (homology_dimension_axiom), 1338 (homology_additivity_axiom_gen), 1534 (homology_additivity_axiom), 1845 (homeomorphic_space_imp_isomorphic_homology_groups)"
    checked: original
    note: "1534 행의 가법성은 서로소인 열린집합이 얼마든지 많은 경우까지 다루고, (5)는 두 개인 경우이다. 1338 행은 조각이 열려 있다는 가정 대신, 조각과 만나는 콤팩트한 경로연결 집합이 그 조각에 든다는 가정으로 같은 결론을 얻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $p$는 정수이다. 특이 단체와 특이 사슬 복합체 $C(X; R)$, $f_\sharp$, 부분공간의 사슬을 부분가군으로 보는 약속은 [[singular-simplex-and-chain-complex|특이 단체와 특이 사슬 복합체]]의 것이다. $Z_p$, $B_p$, $H_p$는 [[chain-complex|R-가군의 사슬 복합체]]의 것, 유도 사상은 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 것이고, 내부 직합은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 것이다. $X$, $Y$, $Z$는 위상공간이다.

**특이 호몰로지.** $Z_p(X; R) = Z_p(C(X; R))$, $B_p(X; R) = B_p(C(X; R))$로 쓰고 그 원소를 $X$의 **특이 $p$-순환**, **특이 $p$-경계**라 한다.
$$
\begin{aligned}
H_p(X; R) &= H_p(C(X; R)) \\
&= Z_p(X; R) / B_p(X; R)
\end{aligned}
$$
을 $X$의 ($R$ 계수) **$p$번째 특이 호몰로지 가군**(singular homology module)이라 한다. $z \in Z_p(X; R)$의 호몰로지류를 $[z]$로 쓴다. $R = \mathbb{Z}$이면 $H_p(X)$로 줄여 쓴다. $f : X \to Y$가 연속이면 $f_\sharp$의 유도 사상을 $f_* : H_p(X; R) \to H_p(Y; R)$로 쓴다. 차수를 밝힐 때는 $H_p(f)$로 쓴다.

**첨가 사상.** 모든 특이 $0$-단체에서의 값이 $1$인 $R$-준동형을 $\varepsilon : C_0(X; R) \to R$로 쓰고 **첨가 사상**(augmentation)이라 한다.

**축약 호몰로지.** $X \ne \emptyset$일 때, $C(X; R)$에서 $-1$차를 $R$로, $0$차의 경계 사상을 $\varepsilon$으로 바꾼 것을 $\tilde{C}(X; R)$로 쓰고 $X$의 **첨가 사슬 복합체**라 한다. 아래 (1)에 의해 이것은 사슬 복합체이다. 그 $p$번째 호몰로지를 $\tilde{H}_p(X; R)$로 쓰고 $X$의 **$p$번째 축약 호몰로지 가군**(reduced homology module)이라 한다. 공집합에는 축약 호몰로지를 두지 않는다.

다음이 성립한다.

1. (축약 호몰로지의 꼴) $\varepsilon \circ \partial_1$은 영 준동형이다. $X \ne \emptyset$이면 $p \ne 0$에서 $\tilde{H}_p(X; R) = H_p(X; R)$이고($p < 0$이면 둘 다 영가군이다),
   $$
   \tilde{H}_0(X; R) = \operatorname{Ker} \varepsilon / B_0(X; R)
   $$
   는 $H_0(X; R)$의 부분가군이다.
2. (함자성) $(i_X)_*$는 항등함수이고, $f : X \to Y$와 $g : Y \to Z$가 연속이면 $(g \circ f)_* = g_* \circ f_*$이다. $\varepsilon \circ f_\sharp = \varepsilon$이고, $X \ne \emptyset$이면 $f_*$는 $\tilde{H}_p(X; R)$를 $\tilde{H}_p(Y; R)$로 보낸다. $f$가 [[homeomorphism|위상동형사상]]이면 $f_*$는 $H_p$에서도 $\tilde{H}_p$에서도 동형사상이다.
3. (공집합과 한 점) 모든 $H_p(\emptyset; R)$는 영가군이다. $P$가 한 점 공간이면 $\varepsilon$은 동형사상 $H_0(P; R) \to R$를 유도하고, $p \ne 0$이면 $H_p(P; R)$는 영가군이다. 따라서 모든 $\tilde{H}_p(P; R)$는 영가군이다.
4. ($0$차의 분해) $x \in X$이면 $r$을 $r[x]$로 보내는 함수 $R \to H_0(X; R)$는 단사이고, $H_0(X; R)$는 $\tilde{H}_0(X; R)$와 $\{r[x] : r \in R\}$의 내부 직합이다.
5. (서로소인 두 열린집합) $A$, $B$가 $X$의 열린집합이고 $A \cup B = X$, $A \cap B = \emptyset$이며, $i : A \to X$, $j : B \to X$가 포함함수이면
   $$
   \begin{gathered}
   H_p(A; R) \oplus H_p(B; R) \\
   \to H_p(X; R), \\
   (\xi, \eta) \text{의 값은 } i_*\xi + j_*\eta
   \end{gathered}
   $$
   는 동형사상이다.
:::

:::english
Let $R$ be a commutative ring with identity, $p$ an integer, and $X$, $Y$, $Z$ topological spaces.

**Singular homology.** Write $Z_p(X; R) = Z_p(C(X; R))$ and $B_p(X; R) = B_p(C(X; R))$; their elements are the **singular $p$-cycles** and **singular $p$-boundaries** of $X$. The module $H_p(X; R) = H_p(C(X; R)) = Z_p(X; R)/B_p(X; R)$ is the **$p$-th singular homology module** of $X$ with coefficients in $R$. The class of $z \in Z_p(X; R)$ is written $[z]$. For $R = \mathbb{Z}$ we write $H_p(X)$. For continuous $f : X \to Y$ the map induced by $f_\sharp$ is written $f_* : H_p(X; R) \to H_p(Y; R)$, or $H_p(f)$ when the degree is to be shown.

**Augmentation.** $\varepsilon : C_0(X; R) \to R$ is the $R$-homomorphism with value $1$ on every singular $0$-simplex, called the **augmentation**.

**Reduced homology.** For $X \ne \emptyset$ let $\tilde{C}(X; R)$ be $C(X; R)$ with the module in degree $-1$ replaced by $R$ and the boundary map in degree $0$ replaced by $\varepsilon$; it is the **augmented chain complex** of $X$, and by 1 below it is a chain complex. Its $p$-th homology $\tilde{H}_p(X; R)$ is the **$p$-th reduced homology module** of $X$. No reduced homology is defined for the empty space.

The following hold.

1. (Form of reduced homology) $\varepsilon \circ \partial_1$ is zero. If $X \ne \emptyset$, then $\tilde{H}_p(X; R) = H_p(X; R)$ for $p \ne 0$ (both are zero for $p < 0$), and $\tilde{H}_0(X; R) = \operatorname{Ker} \varepsilon / B_0(X; R)$ is a submodule of $H_0(X; R)$.
2. (Functoriality) $(i_X)_*$ is the identity, and $(g \circ f)_* = g_* \circ f_*$ for continuous $f : X \to Y$ and $g : Y \to Z$. We have $\varepsilon \circ f_\sharp = \varepsilon$, and if $X \ne \emptyset$, then $f_*$ maps $\tilde{H}_p(X; R)$ into $\tilde{H}_p(Y; R)$. If $f$ is a homeomorphism, $f_*$ is an isomorphism both on $H_p$ and on $\tilde{H}_p$.
3. (The empty space and a point) All $H_p(\emptyset; R)$ are zero. If $P$ is a one-point space, $\varepsilon$ induces an isomorphism $H_0(P; R) \to R$, and $H_p(P; R)$ is zero for $p \ne 0$. Hence all $\tilde{H}_p(P; R)$ are zero.
4. (Splitting in degree $0$) If $x \in X$, the map $R \to H_0(X; R)$ sending $r$ to $r[x]$ is injective, and $H_0(X; R)$ is the internal direct sum of $\tilde{H}_0(X; R)$ and $\{r[x] : r \in R\}$.
5. (Two disjoint open sets) If $A$, $B$ are open in $X$ with $A \cup B = X$ and $A \cap B = \emptyset$, and $i : A \to X$, $j : B \to X$ are the inclusions, then $H_p(A; R) \oplus H_p(B; R) \to H_p(X; R)$, sending $(\xi, \eta)$ to $i_*\xi + j_*\eta$, is an isomorphism.
:::

## 직관

순환은 경계가 없는 사슬이고, 그 가운데 무엇인가의 경계인 것은 "속이 메워진" 순환입니다. 호몰로지는 메워지지 않은 순환만 셉니다. 여기까지는 단체 호몰로지와 같은 말이고, 다른 것은 재료입니다. 단체 호몰로지 $H_p(K; R)$에는 복합체 $K$를 적어야 했지만 $H_p(X; R)$에는 공간만 적습니다. 그래서 위상동형인 두 공간의 호몰로지가 동형이라는 것이 (2)에서 한 줄로 나옵니다. 앞 강의에서는 이것이 마지막에 얻는 정리였습니다.

대가는 계산입니다. 사슬군이 너무 커서 정의만으로 계산할 수 있는 공간은 한 점과 공집합 정도입니다. 한 점에서도 사슬군은 $0$ 이상의 모든 차수에 하나씩 살아 있고, 경계가 번갈아 $0$과 항등이 되어 서로 지웁니다.

축약 호몰로지는 공집합이 아닌 공간이면 늘 있는 $R$ 하나를 덜어 낸 것입니다. 한 점의 축약 호몰로지가 모두 $0$이 되므로, 앞으로 "호몰로지가 점과 같다"를 "축약 호몰로지가 $0$이다"로 말합니다.

## 성질의 증명

:::proof
**(1).** 특이 $1$-단체 $\sigma$에서 $\partial_1\sigma = \sigma \circ \delta^1_0 - \sigma \circ \delta^1_1$이므로 $\varepsilon(\partial_1\sigma) = 1 - 1 = 0$이다. 그래서 $\tilde{C}(X; R)$는 사슬 복합체이다. $p \ne 0, -1$이면 $\tilde{C}(X; R)$의 $p$차 순환과 경계는 $C(X; R)$의 것과 같다. $p = -1$이면 순환은 $R$ 전체이고, $X$에 점 $x$가 있어 $\varepsilon(rx) = r$이므로 경계도 $R$ 전체이다. 따라서 $\tilde{H}_{-1}(X; R)$는 영가군이고 $H_{-1}(X; R)$도 영가군이다. $p = 0$이면 순환은 $\operatorname{Ker} \varepsilon$, 경계는 $B_0(X; R)$이다. $C_{-1}(X; R)$가 영가군이므로 $Z_0(X; R) = C_0(X; R)$이고, $\operatorname{Ker} \varepsilon / B_0(X; R)$는 $C_0(X; R)/B_0(X; R) = H_0(X; R)$의 부분가군이다.

**(2).** 처음 두 식은 특이 단체와 특이 사슬 복합체의 (3)과 사슬 사상과 유도 사상의 (3)이다. $\varepsilon(f_\sharp\sigma) = 1 = \varepsilon(\sigma)$이므로 $\varepsilon \circ f_\sharp = \varepsilon$이고, $-1$차를 $R$의 항등함수로 둔 $f_\sharp$은 사슬 사상 $\tilde{C}(X; R) \to \tilde{C}(Y; R)$이다. 그 유도 사상은 $f_*$를 제한한 것이다. $f$가 위상동형사상이면 $f_*$와 $(f^{-1})_*$의 두 합성은 항등함수이고, 축약 호몰로지로 제한해도 그렇다.

**(3).** $C_p(\emptyset; R)$는 영가군이므로 $H_p(\emptyset; R)$도 그렇다. $p \ge 0$에서 $\operatorname{Sing}_p(P)$의 원소는 상수함수 $c^p$ 하나이고 모든 면은 $c^{p-1}$이다. $p \ge 1$이면
$$
\begin{aligned}
\partial_p c^p &= \sum_{i=0}^{p} (-1)^i c^{p-1} \\
&= \begin{cases} c^{p-1} & (p \text{는 짝수}) \\ 0 & (p \text{는 홀수}) \end{cases}
\end{aligned}
$$
이다. $p \ge 1$이 홀수이면 $Z_p(P; R) = C_p(P; R)$이고 $p + 1$은 $2$ 이상인 짝수이므로 $B_p(P; R) = C_p(P; R)$이다. $p \ge 2$가 짝수이면 $\partial_p$가 단사이므로 $Z_p(P; R) = \{0\}$이다. $p = 0$이면 $\partial_1$이 영 준동형이므로 $B_0(P; R) = \{0\}$이고 $\varepsilon : C_0(P; R) = \{rc^0 : r \in R\} \to R$는 동형사상이다. 그러므로 $\operatorname{Ker}\varepsilon = \{0\}$이고 축약 호몰로지는 모두 영가군이다.

**(4).** (1)에 의해 $\varepsilon$은 $R$-준동형 $\bar\varepsilon : H_0(X; R) \to R$를 유도하고 그 핵은 $\tilde{H}_0(X; R)$이다. $\bar\varepsilon(r[x]) = r$이므로 $r$을 $r[x]$로 보내는 함수는 단사이고, $r[x] \in \tilde{H}_0(X; R)$이면 $r = 0$이다. $\xi \in H_0(X; R)$이면 $\xi - \bar\varepsilon(\xi)[x]$는 $\bar\varepsilon$의 핵에 든다. 부분가군의 내부 직합의 (3)에 의해 내부 직합이다.

**(5).** $\sigma \in \operatorname{Sing}_p(X)$라 하자. $\Delta^p$는 볼록이므로 [[convex-set|볼록집합]]의 (5)에 의해 [[connected-space|연결]]이고, $\sigma^{-1}(A)$와 $\sigma^{-1}(B)$는 서로소인 열린집합으로 $\Delta^p$를 덮는다. 그러므로 하나는 공집합이고, $\sigma$의 상은 $A$와 $B$ 가운데 정확히 한쪽에 든다. 따라서 $(c, d)$를 $i_\sharp c + j_\sharp d$로 보내는 사슬 사상 $C(A; R) \oplus C(B; R) \to C(X; R)$는 모든 차수에서 전사이고, $C_p(A; R) \cap C_p(B; R) = C_p(\emptyset; R) = \{0\}$이므로 단사이다. 사슬 사상과 유도 사상의 (5)에 의해 이것은 호몰로지에 동형사상을 유도하고, (7)의 (ii)에 의해 직합의 호몰로지를 호몰로지의 직합으로 보면 그 값은 $i_*\xi + j_*\eta$이다.
:::

## 예시와 반례

:::example[두 점 공간]
이산위상을 준 $X = \{a, b\}$에서는 $\{a\}$와 $\{b\}$가 열려 있으므로 (5)와 (3)에 의해 $H_0(X; R) \cong R \oplus R$이고 다른 차수는 영가군입니다. $\varepsilon(r a + s b) = r + s$이고 $B_0(X; R) = \{0\}$이므로 $\tilde{H}_0(X; R) = \{r[a] - r[b] : r \in R\}$은 $R$와 동형입니다.
:::

:::counterexample[단사인 연속함수가 단사인 준동형을 주지 않는다]
위의 $X$에서 보통 위상을 준 $[0, 1]$로 가는 포함함수를 $f(a) = 0$, $f(b) = 1$이라 합시다. $f$는 단사이지만 $f_*([a] - [b]) = [0] - [1]$입니다. 괄호 안의 $0$과 $1$은 $[0, 1]$의 점입니다. $\gamma(s) = s$가 주는 $1$-단체의 경계가 점 $1$에서 점 $0$을 뺀 것이므로 이 류는 영원입니다. $[a] - [b]$는 영원이 아니므로 $f_*$는 단사가 아닙니다.
:::

:::counterexample[(5)에서 열려 있다는 가정을 뺄 때]
$X = [0, 1]$, $A = \{0\}$, $B = \{x \in [0, 1] : x > 0\}$으로 두면 $A$는 $X$에서 열려 있지 않습니다. 점 $0$과 점 $1$은 $H_0(X; R)$에서 같은 류이므로, $([0], -[1]) \in H_0(A; R) \oplus H_0(B; R)$의 값은 영원입니다. 그런데 $[0]$은 $H_0(A; R)$의 영원이 아니므로 (5)의 함수는 단사가 아닙니다.
:::

## 확인 질문

:::check[한 점으로 가는 함수]
$X \ne \emptyset$이고 $q : X \to P$가 한 점 공간으로 가는 함수이면 $\tilde{H}_0(X; R)$와 $q_* : H_0(X; R) \to H_0(P; R)$는 어떤 관계입니까?

---

$\tilde{H}_0(X; R) = \operatorname{Ker} q_*$입니다. (2)에 의해 $\varepsilon \circ q_\sharp = \varepsilon$이고 (3)에 의해 $\varepsilon$이 $H_0(P; R)$에서 $R$로의 동형사상을 유도하므로, $q_*\xi$가 영원인 것과 $\xi$의 계수의 합이 $0$인 것은 같은 말입니다.
:::

:::check[수축과 단사]
$A \subseteq X$이고 $r \circ i = i_A$인 연속함수 $r : X \to A$가 있으면($i$는 포함함수) $i_*$에 대하여 무엇을 알 수 있습니까?

---

$r_* \circ i_* = (r \circ i)_*$가 항등함수이므로 $i_* : H_p(A; R) \to H_p(X; R)$는 단사입니다. 위의 두 점 공간과 $[0, 1]$에서는 $i_*$가 단사가 아니었으므로 $[0, 1]$에서 $\{0, 1\}$로 가는 그런 $r$은 없습니다.
:::
