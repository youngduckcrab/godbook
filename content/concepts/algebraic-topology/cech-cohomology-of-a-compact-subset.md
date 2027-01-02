---
title: 콤팩트 부분집합의 체흐 코호몰로지
title_en: Čech Cohomology of a Compact Subset
aliases: [체흐 코호몰로지, 콤팩트 부분집합의 체흐 코호몰로지, 근방의 코호몰로지의 극한, 체흐 코호몰로지의 마이어–비토리스 완전열, Čech cohomology, Alexander–Čech cohomology]
kind: definition
field: algebraic-topology
msc: ["55N05", "55N10"]
level: grad
summary: 콤팩트 집합을 품는 열린집합들의 코호몰로지류를, 더 작은 열린집합에서 같아지면 같은 것으로 보아 모은 가군을 체흐 코호몰로지라 한다. 줄어드는 콤팩트 집합의 열에서 류가 넓혀지고 일찍 사라진다는 것, 볼록집합에서의 값을 증명하고, 두 콤팩트 집합의 마이어–비토리스 완전열을 연결 준동형의 식과 함께 얻는다. 집합 자신의 특이 코호몰로지와 다를 수 있음을 예로 보인다.
requires: [module, hausdorff-space, compact-space, singular-cohomology, exact-sequences-in-singular-cohomology, direct-sum-of-modules, exact-sequence-of-modules, convex-set, distance-to-a-set, heine-borel-in-rn, realization-of-a-simplex-is-contractible, closed-subset-of-compact, compact-subset-of-hausdorff-is-closed]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "32 Cap product and Čech cohomology, Definition 32.4, p. 95, Lemma 32.5, p. 96; 33 Čech cohomology as a cohomology theory, Theorem 33.5, p. 101; 34, Example 34.1, Lemma 34.5, pp. 102–103, Lemma 34.8, pp. 103–104; 35, p. 104"
    checked: original
    note: "출처는 근방의 코호몰로지의 귀납 극한으로 정의한다. 이 항목은 그 극한을 근방과 류의 순서쌍의 동치류로 직접 적는다. 출처는 정규공간의 닫힌집합에서 상대 체흐 코호몰로지의 절제를 먼저 보이고 마이어–비토리스 완전열을 거기서 얻는다. 이 항목은 하우스도르프 공간의 콤팩트 집합에서 (5)로 근방을 맞추어 열린집합의 완전열에서 곧바로 얻는다. Lemma 32.5 는 근방이 호몰로지에서 집합과 같은 것들로 줄어들 때의 비교이고, 구면의 예가 그 경우이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $p$는 정수이다. $X$는 [[hausdorff-space|하우스도르프 공간]]이고 $K$, $L$, $A$, $B$는 $X$의 [[compact-space|콤팩트 집합]]이다. 코호몰로지 $H^p(U; R)$와 제한 $a|_V$는 [[singular-cohomology|특이 코호몰로지]]의 것이고 계수는 늘 $R$이다. 코호몰로지의 마이어–비토리스 완전열과 그 연결 준동형 $\delta^p$는 [[exact-sequences-in-singular-cohomology|코호몰로지의 완전열과 절제]]의 (5)의 것이다. 직합은 [[direct-sum-of-modules|가군의 유한 직합]], 완전하다는 말은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것이다.

**체흐 코호몰로지.** $K$를 품는 $X$의 열린집합 $U$와 $a \in H^p(U; R)$의 순서쌍 $(U, a)$ 전체에서, $K \subseteq W \subseteq U \cap V$이고 $a|_W = b|_W$인 열린집합 $W$가 있을 때 $(U, a)$와 $(V, b)$를 동치라 한다. 이것은 동치관계이다. $(U, a)$의 동치류를 $[U, a]_K$나 $[U, a]$로 쓰고, 동치류 전체의 집합을
$$
\check{H}^p(K; R)
$$
로 쓰며 $X$ 안의 $K$의 ($R$ 계수) **체흐 코호몰로지**(Čech cohomology)라 한다.

다음이 성립한다.

1. (가군) $[U, a] + [V, b] = [U \cap V, a|_{U \cap V} + b|_{U \cap V}]$와 $r[U, a] = [U, ra]$는 대표를 어떻게 잡아도 같고, 이 연산으로 $\check{H}^p(K; R)$는 $R$-가군이다.
   - (i) $a$를 $[U, a]$로 보내는 $H^p(U; R) \to \check{H}^p(K; R)$는 준동형이다. $[U, a] = 0$인 것은 정확히 $K \subseteq W \subseteq U$이고 $a|_W = 0$인 열린집합 $W$가 있을 때이다.
   - (ii) $K$가 $X$의 열린집합이기도 하면 $a$를 $[K, a]$로 보내는 $H^p(K; R) \to \check{H}^p(K; R)$는 동형사상이다. $K = \emptyset$이거나 $p < 0$이면 $\check{H}^p(K; R)$는 영가군이다.
2. (연속함수) $Y$가 하우스도르프 공간이고 $f : X \to Y$가 연속이며 $K'$이 $f(K) \subseteq K'$인 $Y$의 콤팩트 집합이면, $f^*[U, a] = [f^{-1}(U), f^*a]$는 준동형 $f^* : \check{H}^p(K'; R) \to \check{H}^p(K; R)$를 정한다. 항등함수에는 항등 준동형이, 합성 $g \circ f$에는 $f^* \circ g^*$가 대응한다.
   - (i) (제한) $L \subseteq K$이고 $f$가 $X$의 항등함수일 때의 값을 $u|_L$로 쓴다. 곧 $([U, a]_K)|_L = [U, a]_L$이다.
   - (ii) (열린 부분공간) $X'$이 $K \subseteq X'$인 $X$의 열린집합이면 포함함수 $X' \to X$가 정하는 준동형은 $X$에서 만든 $\check{H}^p(K; R)$에서 $X'$에서 만든 것으로 가는 동형사상이다.
   - (iii) ($K$ 자신의 코호몰로지) $[U, a]$를 $a|_K$로 보내는 $\check{H}^p(K; R) \to H^p(K; R)$는 준동형이다.
3. (줄어드는 열) $j \ge 0$마다 $K_j$가 $X$의 콤팩트 집합이고 $K \subseteq K_{j+1} \subseteq K_j$이며, $K$를 품는 모든 열린집합이 어떤 $K_j$를 품는다고 하자.
   - (i) 모든 $u \in \check{H}^p(K; R)$에 대하여 $u = u'|_K$인 $j$와 $u' \in \check{H}^p(K_j; R)$가 있다.
   - (ii) $u' \in \check{H}^p(K_j; R)$이고 $u'|_K = 0$이면, $u'|_{K_i} = 0$인 $i \ge j$가 있다.
4. (볼록집합) $K$가 $\mathbb{R}^n$($n \ge 1$)의 공집합이 아닌 콤팩트 [[convex-set|볼록집합]]이고 $X = \mathbb{R}^n$이면, $p \ne 0$일 때 $\check{H}^p(K; R)$는 영가군이고, $r$을 $[\mathbb{R}^n, r1]$로 보내는 $R \to \check{H}^0(K; R)$는 동형사상이다. $1$은 모든 점에서 값이 $1$인 $0$-코사이클의 류이다.
5. (근방 맞추기) $W$, $U_0$, $V_0$이 $X$의 열린집합이고 $A \cap B \subseteq W \subseteq U_0 \cap V_0$, $A \subseteq U_0$, $B \subseteq V_0$이면, $A \subseteq U \subseteq U_0$, $B \subseteq V \subseteq V_0$이고 $U \cap V = W$인 열린집합 $U$, $V$가 있다.
6. (마이어–비토리스 완전열) $w = [W, c] \in \check{H}^p(A \cap B; R)$이면 $A \subseteq U$, $B \subseteq V$, $U \cap V \subseteq W$인 열린집합 $U$, $V$가 있고,
   $$
   \delta^pw = [U \cup V, \delta^p(c|_{U \cap V})]
   $$
   는 $w$만으로 정해지는 $\check{H}^{p+1}(A \cup B; R)$의 원소이다. 오른쪽의 $\delta^p$는 공간 $U \cup V$와 그 열린집합 $U$, $V$의 연결 준동형이다. 이 $\delta^p$는 준동형이고
   $$
   \begin{gathered}
   \cdots \to \check{H}^p(A \cup B; R) \\
   \to \check{H}^p(A; R) \oplus \check{H}^p(B; R) \\
   \to \check{H}^p(A \cap B; R) \\
   \xrightarrow{\ \delta^p\ } \check{H}^{p+1}(A \cup B; R) \to \cdots
   \end{gathered}
   $$
   은 모든 자리에서 완전하다. 이름이 없는 두 준동형은 $u$를 $(u|_A, u|_B)$로, $(u, v)$를 $u|_{A \cap B} - v|_{A \cap B}$로 보낸다. $A' \subseteq A$, $B' \subseteq B$가 콤팩트이면 제한은 두 완전열의 모든 준동형과 맞바뀐다.
:::

:::english
Let $R$ be a commutative ring with identity and $p$ an integer. Let $X$ be a Hausdorff space and $K$, $L$, $A$, $B$ compact subsets of $X$. The cohomology $H^p(U; R)$ and the restriction $a|_V$ are singular, always with coefficients in $R$. The Mayer–Vietoris sequence in cohomology and its connecting homomorphism $\delta^p$ are as usual. Direct sums and exactness are as usual.

**Čech cohomology.** Consider all pairs $(U, a)$ of an open set $U$ of $X$ containing $K$ and $a \in H^p(U; R)$. We call $(U, a)$ and $(V, b)$ equivalent if there is an open set $W$ with $K \subseteq W \subseteq U \cap V$ and $a|_W = b|_W$. This is an equivalence relation. The class of $(U, a)$ is written $[U, a]_K$ or $[U, a]$, and the set of classes
$$
\check{H}^p(K; R)
$$
is the **Čech cohomology** of $K$ in $X$ (with coefficients in $R$).

The following hold.

1. (Module) The operations $[U, a] + [V, b] = [U \cap V, a|_{U \cap V} + b|_{U \cap V}]$ and $r[U, a] = [U, ra]$ do not depend on the representatives and make $\check{H}^p(K; R)$ an $R$-module.
   - (i) The map $H^p(U; R) \to \check{H}^p(K; R)$ sending $a$ to $[U, a]$ is a homomorphism. We have $[U, a] = 0$ exactly when there is an open set $W$ with $K \subseteq W \subseteq U$ and $a|_W = 0$.
   - (ii) If $K$ is also open in $X$, then $H^p(K; R) \to \check{H}^p(K; R)$, sending $a$ to $[K, a]$, is an isomorphism. If $K = \emptyset$ or $p < 0$, then $\check{H}^p(K; R)$ is zero.
2. (Continuous maps) Let $Y$ be a Hausdorff space, $f : X \to Y$ continuous and $K'$ a compact subset of $Y$ with $f(K) \subseteq K'$. Then $f^*[U, a] = [f^{-1}(U), f^*a]$ defines a homomorphism $f^* : \check{H}^p(K'; R) \to \check{H}^p(K; R)$. The identity map gives the identity, and a composite $g \circ f$ gives $f^* \circ g^*$.
   - (i) (Restriction) If $L \subseteq K$ and $f$ is the identity map of $X$, we write $u|_L$ for the value. Thus $([U, a]_K)|_L = [U, a]_L$.
   - (ii) (Open subspaces) If $X'$ is an open subset of $X$ with $K \subseteq X'$, the homomorphism given by the inclusion $X' \to X$ is an isomorphism from $\check{H}^p(K; R)$ formed in $X$ to that formed in $X'$.
   - (iii) (The cohomology of $K$ itself) The map $\check{H}^p(K; R) \to H^p(K; R)$ sending $[U, a]$ to $a|_K$ is a homomorphism.
3. (Decreasing sequences) For every $j \ge 0$ let $K_j$ be a compact subset of $X$ with $K \subseteq K_{j+1} \subseteq K_j$, and suppose that every open set containing $K$ contains some $K_j$.
   - (i) For every $u \in \check{H}^p(K; R)$ there are $j$ and $u' \in \check{H}^p(K_j; R)$ with $u = u'|_K$.
   - (ii) If $u' \in \check{H}^p(K_j; R)$ and $u'|_K = 0$, there is $i \ge j$ with $u'|_{K_i} = 0$.
4. (Convex sets) If $K$ is a nonempty compact convex subset of $\mathbb{R}^n$ ($n \ge 1$) and $X = \mathbb{R}^n$, then $\check{H}^p(K; R)$ is zero for $p \ne 0$, and $R \to \check{H}^0(K; R)$, sending $r$ to $[\mathbb{R}^n, r1]$, is an isomorphism. Here $1$ is the class of the $0$-cocycle with value $1$ at every point.
5. (Fitting neighbourhoods) If $W$, $U_0$, $V_0$ are open subsets of $X$ with $A \cap B \subseteq W \subseteq U_0 \cap V_0$, $A \subseteq U_0$ and $B \subseteq V_0$, then there are open sets $U$, $V$ with $A \subseteq U \subseteq U_0$, $B \subseteq V \subseteq V_0$ and $U \cap V = W$.
6. (Mayer–Vietoris sequence) If $w = [W, c] \in \check{H}^p(A \cap B; R)$, there are open sets $U$, $V$ with $A \subseteq U$, $B \subseteq V$, $U \cap V \subseteq W$, and
   $$
   \delta^pw = [U \cup V, \delta^p(c|_{U \cap V})]
   $$
   is an element of $\check{H}^{p+1}(A \cup B; R)$ determined by $w$ alone. On the right, $\delta^p$ is the connecting homomorphism of the space $U \cup V$ and its open subsets $U$, $V$. This $\delta^p$ is a homomorphism, and the sequence
   $$
   \begin{gathered}
   \cdots \to \check{H}^p(A \cup B; R) \\
   \to \check{H}^p(A; R) \oplus \check{H}^p(B; R) \\
   \to \check{H}^p(A \cap B; R) \\
   \xrightarrow{\ \delta^p\ } \check{H}^{p+1}(A \cup B; R) \to \cdots
   \end{gathered}
   $$
   is exact everywhere. The two unnamed homomorphisms send $u$ to $(u|_A, u|_B)$ and $(u, v)$ to $u|_{A \cap B} - v|_{A \cap B}$. If $A' \subseteq A$ and $B' \subseteq B$ are compact, restriction commutes with all homomorphisms of the two sequences.
:::

## 직관

콤팩트 집합 $K$의 둘레를 보는 호몰로지 $H_*(X, X - K)$는 $K$를 품는 열린집합을 아무리 줄여도 변하지 않습니다. 이것과 짝을 이룰 코호몰로지도 $K$ 자신이 아니라 $K$의 둘레를 보아야 합니다. 그래서 $K$를 품는 열린집합 위의 류를 모두 모으고, 열린집합을 줄이면 같아지는 것들을 하나로 봅니다.

$K$의 생김새가 얌전하면 이것은 $K$ 자신의 코호몰로지와 같습니다. 얌전하지 않으면 다릅니다. $K$의 특이 단체는 $K$ 안의 경로와 면만 보므로, 아주 가까이 모여드는 조각들이 이어질 듯한 것을 보지 못합니다. 열린집합은 그런 조각들을 한꺼번에 품으므로 이것을 봅니다.

정의에는 근방을 고르는 일이 없습니다. 모든 근방을 한꺼번에 놓고 동치류를 취했기 때문입니다. 증명에서 근방을 잡는 일은 류 하나를 다룰 때마다 유한 번입니다.

$\check{H}^p(K; R)$라는 기호에는 $X$가 드러나지 않습니다. (2)의 (ii)에 의해 $X$를 $K$를 품는 열린 부분공간으로 바꾸어도 같지만, $K$를 전혀 다른 공간에 넣었을 때 같은지는 여기서 말하지 않습니다. 이 강의에서는 $X$를 정해 놓고 씁니다.

(6)은 열린집합의 마이어–비토리스 완전열을 줄여 가며 얻습니다. $A \cap B$의 근방 $W$ 위의 류가 주어졌을 때 $U \cap V$가 $W$에 들도록 $A$와 $B$의 근방을 잡을 수 있어야 하고, (5)가 그 일을 합니다. 하우스도르프라는 가정은 (5)에서 콤팩트 집합을 가를 때 쓰입니다.

## 성질의 증명

:::proof
계수 $R$를 적지 않는다. $K$를 품는 열린집합을 $K$의 열린 근방이라 하자. 두 열린 근방의 교집합은 열린 근방이다.

**동치관계와 (1).** 반사와 대칭은 분명하다. $(U, a)$와 $(V, b)$가 $W$에서, $(V, b)$와 $(V', b')$이 $W'$에서 같으면 $(U, a)$와 $(V', b')$은 $W \cap W'$에서 같다. 연산의 대표를 바꾸어도 같은 것도 두 열린 근방의 교집합으로 줄여 보면 된다. 가군의 공리는 유한 개의 류를 한 열린 근방 $W$로 제한하여 $H^p(W)$에서 확인한다. 영원은 $[X, 0]$이고 (i)은 정의를 풀어 쓴 것이다.

(ii) $K$가 열려 있으면 모든 $[U, a]$는 $[K, a|_K]$와 같고, $[K, a] = 0$이면 $K \subseteq W \subseteq K$인 $W$에서 $a|_W = 0$이므로 $a = 0$이다. $K = \emptyset$이면 이 말과 특이 코호몰로지의 (5)의 $H^p(\emptyset) = 0$을 쓴다. $p < 0$이면 모든 $H^p(U)$가 영가군이다.

**(2).** $U$가 $K'$의 열린 근방이면 $f^{-1}(U)$는 $K$의 열린 근방이다. $a|_W = b|_W$이면 $f^*a$와 $f^*b$는 $f^{-1}(W)$에서 같으므로 $f^*$는 잘 정해진다. 준동형이라는 것과 합성은 특이 코호몰로지의 (2)에서 나온다. (i)은 정의이다. (ii)에서 $[U, a]$는 $[U \cap X', a|_{U \cap X'}]$으로 간다. $X'$의 열린집합은 $X$의 열린집합이므로 $X'$에서 만든 $[V, b]$를 $X$에서 만든 $[V, b]$로 보내는 것이 그 역이다. (iii)에서 $a|_W = b|_W$이면 $a|_K = b|_K$이다.

**(3).** (i) $u = [U, a]_K$라 하자. $K_j \subseteq U$인 $j$를 잡고 $u' = [U, a]_{K_j}$로 둔다. (ii) $u' = [U, a]_{K_j}$라 하자. $u'|_K = 0$이므로 $K \subseteq W \subseteq U$이고 $a|_W = 0$인 열린집합 $W$가 있다. $K_i \subseteq W$인 $i$가 있고, 열이 줄어드므로 $i \ge j$로 잡을 수 있다. $u'|_{K_i} = [U, a]_{K_i} = [W, a|_W]_{K_i} = 0$이다.

**(4).** $\varepsilon > 0$마다 $U_\varepsilon = \{y \in \mathbb{R}^n : \operatorname{dist}(y, K) < \varepsilon\}$으로 두자. 집합까지의 거리는 연속이므로([[distance-to-a-set|집합까지의 거리]]의 (3)) $U_\varepsilon$은 $K$의 열린 근방이다. $y, y' \in U_\varepsilon$이면 $\lVert y - k \rVert < \varepsilon$, $\lVert y' - k' \rVert < \varepsilon$인 $k, k' \in K$가 있고(같은 항목의 (2)), $t \in [0, 1]$에서 $(1 - t)k + tk' \in K$와 $(1 - t)y + ty'$ 사이의 거리는 $(1 - t)\lVert y - k \rVert + t\lVert y' - k' \rVert < \varepsilon$ 이하이므로 $U_\varepsilon$은 볼록하다. $K$의 모든 열린 근방 $U$는 어떤 $U_\varepsilon$을 품는다. $U = \mathbb{R}^n$이면 분명하고, 아니면 $K$에서 $\operatorname{dist}(x, \mathbb{R}^n - U)$가 갖는 최솟값이 양수이므로([[heine-borel-in-rn|하이네–보렐 정리]]의 (4), 집합까지의 거리의 (5)) 이것을 $\varepsilon$으로 두면 된다.

공집합이 아닌 볼록집합은 축약가능하므로([[realization-of-a-simplex-is-contractible|볼록집합의 축약가능성]]의 (2)) 특이 코호몰로지의 (5)에 의해 $p \ne 0$이면 $H^p(U_\varepsilon) = 0$이고 $H^0(U_\varepsilon)$의 원소는 $r1$의 꼴이다. $[U, a] = [U_\varepsilon, a|_{U_\varepsilon}]$이므로 $p \ne 0$이면 $\check{H}^p(K) = 0$이고, $p = 0$이면 모든 원소가 $[\mathbb{R}^n, r1]$의 꼴이다. $[\mathbb{R}^n, r1] = 0$이면 공집합이 아닌 어떤 열린집합에서 상수 $r$이 $0$이므로 $r = 0$이다.

**(5).** $A - W$와 $B - W$는 콤팩트이고([[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)) 서로소이다. 이 둘을 가르는 서로소인 열린집합 $P \supseteq A - W$, $Q \supseteq B - W$가 있음을 보이자. $x \in A - W$이면 $x \in O$, $B - W \subseteq O'$이고 $O \cap O' = \emptyset$인 열린집합 $O$, $O'$이 있다([[compact-subset-of-hausdorff-is-closed|하우스도르프 공간의 콤팩트 부분집합]]의 (1)). 이런 $O'$이 있는 $O$ 전체가 $A - W$를 덮으므로 그 가운데 유한 개 $O_1, \dots, O_m$이 덮는다. 이들에 맞는 $O'_1, \dots, O'_m$을 잡고 $P = O_1 \cup \cdots \cup O_m$, $Q = O'_1 \cap \cdots \cap O'_m$으로 둔다($m = 0$이면 $P = \emptyset$, $Q = X$).
$$
\begin{aligned}
&U = (P \cap U_0) \cup W, \\
&V = (Q \cap V_0) \cup W
\end{aligned}
$$
로 두면 $A \subseteq U \subseteq U_0$, $B \subseteq V \subseteq V_0$이고, $P \cap Q = \emptyset$이므로 $U \cap V = W$이다.

**(6).** *정의.* (5)에서 $W_0 = W$, $U_0 = V_0 = X$로 두면 첫 문장의 $U$, $V$가 있다. $U' \subseteq U$, $V' \subseteq V$가 $A$와 $B$의 열린 근방이면, 완전열의 자연성(코호몰로지의 완전열과 절제의 (7))에 의해
$$
\begin{aligned}
&\delta^p(c|_{U \cap V})|_{U' \cup V'} \\
&\quad = \delta^p(c|_{U' \cap V'})
\end{aligned}
$$
이므로 $U$, $V$를 $U'$, $V'$으로 바꾸어도 $\delta^pw$는 같다. 이것을 (가)라 하자. $w = [W, c] = [W', c']$이고 $(W, c)$에는 $U$, $V$를, $(W', c')$에는 $U'$, $V'$을 썼다고 하자. $c$와 $c'$이 같아지는 $A \cap B$의 열린 근방을 $U \cap U' \cap V \cap V'$과 교집합하여 $W''$이라 하자. (5)에 의해 $U'' \cap V'' = W''$이고 $A \subseteq U'' \subseteq U \cap U'$, $B \subseteq V'' \subseteq V \cap V'$인 $U''$, $V''$이 있다. (가)에 의해 두 값은 모두 $[U'' \cup V'', \delta^p(c|_{W''})]$이다. 두 원소를 같은 $W$, $U$, $V$로 나타내면 준동형임이 나온다.

*$\check{H}^p(A) \oplus \check{H}^p(B)$에서.* 합성이 영인 것은 분명하다. $([U, a], [V, b])$의 상이 $0$이면 $A \cap B \subseteq W \subseteq U \cap V$이고 $a|_W = b|_W$인 열린집합 $W$가 있다. (5)에 의해 $U' \subseteq U$, $V' \subseteq V$이고 $U' \cap V' = W$인 $A$와 $B$의 열린 근방이 있다. $U' \cup V'$의 완전열에서 $a|_{U'}$과 $b|_{V'}$으로 제한되는 $e \in H^p(U' \cup V')$이 있고, $[U' \cup V', e]$가 구하는 원소이다.

*$\check{H}^p(A \cap B)$에서.* $u = [U, a]$, $v = [V, b]$이면 $u|_{A \cap B} - v|_{A \cap B} = [U \cap V, a|_{U \cap V} - b|_{U \cap V}]$이고, $U \cup V$의 완전열에서 이 류의 $\delta^p$는 $0$이다. 거꾸로 $\delta^p[W, c] = 0$이면 $A \cup B \subseteq T \subseteq U \cup V$이고 $\delta^p(c|_{U \cap V})|_T = 0$인 열린집합 $T$가 있다. $U' = U \cap T$, $V' = V \cap T$로 두면 $U' \cup V' = T$이고 자연성에 의해 $\delta^p(c|_{U' \cap V'}) = 0$이다. $T$의 완전열에서 $c|_{U' \cap V'} = a|_{U' \cap V'} - b|_{U' \cap V'}$인 $a \in H^p(U')$, $b \in H^p(V')$이 있고, $[W, c]$는 $([U', a], [V', b])$의 상이다.

*$\check{H}^{p+1}(A \cup B)$에서.* $\delta^pw = [U \cup V, \delta^p(c|_{U \cap V})]$를 $A$로 제한하면 $[U, \delta^p(c|_{U \cap V})|_U] = 0$이고 $B$에서도 그렇다. 거꾸로 $[Y, e]$가 $A$와 $B$에서 $0$으로 제한되면 $U, V \subseteq Y$이고 $e|_U = 0$, $e|_V = 0$인 $A$와 $B$의 열린 근방 $U$, $V$가 있다. $U \cup V$의 완전열에서 $e|_{U \cup V} = \delta^p(c)$인 $c \in H^p(U \cap V)$가 있으므로 $[Y, e] = \delta^p[U \cap V, c]$이다.

*제한.* $A' \subseteq A$, $B' \subseteq B$이면 $W$, $U$, $V$, $c$는 $A'$, $B'$에서도 쓸 수 있으므로 $\delta^p(w|_{A' \cap B'}) = (\delta^pw)|_{A' \cup B'}$이다. 다른 두 준동형에서는 분명하다.
:::

## 예시와 반례

:::example[구면]
$n \ge 2$이고 $K = \mathbb{S}^{n-1} \subseteq \mathbb{R}^n = X$이면 (2)의 (iii)의 $\check{H}^p(K; R) \to H^p(K; R)$는 모든 $p$에서 동형사상입니다. $0 < \varepsilon < 1$에서 $U_\varepsilon = \{y : 1 - \varepsilon < \lVert y \rVert < 1 + \varepsilon\}$은 $\rho(y) = \lVert y \rVert^{-1}y$ 쪽으로 곧게 밀어 $K$로 변형 수축되므로 $H^p(U_\varepsilon; R) \to H^p(K; R)$는 동형사상입니다. $K$의 모든 열린 근방은 어떤 $U_\varepsilon$을 품습니다. $H^p(K; R)$의 원소는 $U_\varepsilon$의 류로 넓혀지므로 전사이고, $a|_K = 0$이면 $a|_{U_\varepsilon} = 0$이므로 단사입니다.
:::

:::example[두 점]
$K = \{x, y\}$가 $\mathbb{R}^n$의 서로 다른 두 점이면 $A = \{x\}$, $B = \{y\}$로 둔 (6)의 완전열에서 $\check{H}^p(A \cap B; R) = 0$이므로 $\check{H}^p(K; R) \cong \check{H}^p(\{x\}; R) \oplus \check{H}^p(\{y\}; R)$입니다. (4)에 의해 $\check{H}^0(K; R) \cong R \oplus R$이고 다른 차수는 영가군입니다.
:::

:::counterexample[한 점으로 모여드는 점들]
$X = \mathbb{R}$이고 $K = \{0\} \cup \{1/k : k \ge 1\}$이라 합시다. $K$는 닫혀 있고 유계이므로 콤팩트입니다. $K$의 경로 성분은 모두 한 점이므로 [[singular-cohomology|특이 코호몰로지]]의 (4)에 의해 $H^0(K; \mathbb{Z})$는 $K$에서 $\mathbb{Z}$로 가는 모든 함수의 가군입니다.

한편 $[U, a] \in \check{H}^0(K; \mathbb{Z})$이면 $a$는 $U$의 경로 성분마다 상수인 함수이고, $U$는 $0$을 품는 열린구간을 품으므로 $k$가 충분히 크면 $a$의 $1/k$에서의 값은 $0$에서의 값과 같습니다. 따라서 $0$에서 $1$이고 모든 $1/k$에서 $0$인 함수는 $\check{H}^0(K; \mathbb{Z}) \to H^0(K; \mathbb{Z})$의 상에 들지 않고, 이 준동형은 전사가 아닙니다.
:::

## 확인 질문

:::check[열린집합이 아닌 분해]
(6)의 증명에서 $\delta^p[W, c]$를 정할 때, $W$를 줄이지 않고 곧바로 $U$와 $V$를 아무렇게나 크게 잡으면 무엇이 문제입니까?

---

$c$는 $W$에서만 정해져 있습니다. $U \cap V$가 $W$에 들지 않으면 $c|_{U \cap V}$가 뜻이 없습니다. (5)는 $U \cap V$를 정확히 $W$로 만들 수 있게 해 줍니다.
:::

:::check[콤팩트 공간 전체]
$X$가 콤팩트이고 $K = X$이면 $\check{H}^p(K; R)$는 무엇입니까?

---

$H^p(X; R)$입니다. $K = X$는 $X$의 열린집합이므로 (1)의 (ii)에 의해 $a$를 $[X, a]$로 보내는 것이 동형사상입니다.
:::
