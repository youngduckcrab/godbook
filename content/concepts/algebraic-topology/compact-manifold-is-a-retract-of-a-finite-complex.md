---
title: 콤팩트 다양체는 유한 복합체의 수축이다
title_en: A Compact Manifold Is a Retract of a Finite Complex
aliases: [콤팩트 다양체는 유한 복합체의 수축이다, 콤팩트 다양체의 매장, 닫힌 다양체의 오일러 지표, 근방의 수축, compact manifold is a retract of a finite complex, Euclidean neighborhood retract, ENR]
kind: theorem
proof: full
field: algebraic-topology
msc: ["57N65", "55M15", "57N35"]
level: grad
summary: 닫힌 다양체를 유클리드 공간에 넣고, 그 둘레의 열린집합에서 다양체로 되돌아오는 수축사상을 차트마다 티체 확장을 써서 만든다. 둘레를 작은 정육면체로 채우면 다양체는 유한 CW 복합체의 수축이 된다. 그래서 호몰로지가 유한생성이고 오일러 지표가 계수체와 관계없이 정해지며, 유한 CW 복합체에서 동형사상인 자연스러운 준동형은 닫힌 다양체에서도 동형사상이다.
requires: [topological-manifold, module, singular-homology, singular-cohomology, retraction, finite-cw-complex, internal-direct-sum-of-submodules, kernel-and-image-of-module-homomorphism, interior-and-closure, homeomorphism, homology-near-compact-sets, euclidean-domain, field, euler-characteristic-of-a-finite-cw-complex, homotopy-equivalence, heine-borel-in-rn, continuous-image-of-compact, compact-subset-of-hausdorff-is-closed, closed-subset-of-compact, pasting-lemma, tietze-extension-in-metric-spaces, continuity-of-maps-into-rn, rn-identifications-and-concatenation, cellular-homology, singular-simplex-and-chain-complex, tensor-product-and-direct-sums, universal-coefficients-for-torsion-free-complexes, homotopy-invariance-of-singular-homology, kunneth-examples, continuous-image-of-connected, connected-subsets-of-reals, singular-homology-and-path-components, free-module-on-a-set, contractible-space, orientation-of-a-topological-manifold]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "36 Fundamental class, p. 107, Claim 36.1; 18 Euler characteristic, and homology approximation, pp. 47–48, Theorem 18.3"
    checked: original
    note: "출처의 p. 107 은 콤팩트 다양체의 호몰로지가 주 아이디얼 정역 계수에서 유한생성임을 좋은 덮개를 가정하고 마이어–비토리스 완전열의 귀납으로 얻는다. 이 항목은 유클리드 정역 계수에서 (5)의 (i)을 좋은 덮개 없이 (3)과 (4)로 얻는다. 출처의 Theorem 18.3 은 유한 CW 복합체의 오일러 지표를 호몰로지로 적은 것이고, (5)의 (ii)는 이것을 닫힌 다양체로 옮긴다."
  - ref: martelli-geometric-topology
    loc: "Theorem 1.7.2, p.37"
    checked: original
    note: "콤팩트인 미분다양체가 유한 세포 복합체의 구조를 갖는다는 정리이다. 이 항목은 위상다양체에서 유한 CW 복합체의 수축이라는 것까지만 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 1$과 $p$는 정수이고 $M$은 $n$차원 [[topological-manifold|위상다양체]]이다. 차트와 닫힌 다양체도 그 항목의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $N'$은 $R$-가군이다. $H_p(X; R)$와 $f_*$는 [[singular-homology|특이 호몰로지]]의 것이고, $H^p(X; N')$과 $f^*$, 평가 준동형 $h$는 [[singular-cohomology|특이 코호몰로지]]의 것이다. 수축과 수축사상은 [[retraction|수축사상]]의 것, 유한 CW 복합체는 [[finite-cw-complex|유한 CW 복합체]]의 것, 내부 직합은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 것이다. $\operatorname{Ker}$와 $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것이다. $\operatorname{Int}$는 [[interior-and-closure|내부]]이고, 부분집합에는 부분공간 위상을 준다. 항등함수는 $i_A : A \to A$로 쓴다.

**매장.** 위상공간 $A$에서 $Y$로의 연속인 단사 $e$가 $A$에서 $e(A)$로의 [[homeomorphism|위상동형사상]]을 주면 $e$를 이 항목에서 **매장**이라 한다.

다음이 성립한다.

1. (매장) $M$이 콤팩트이면 어떤 정수 $N \ge 1$과 매장 $e : M \to \mathbb{R}^N$이 있다.
2. (근방의 수축) $N \ge 1$이고 $M$이 $\mathbb{R}^N$의 콤팩트 집합이면, $M \subseteq W$인 $\mathbb{R}^N$의 열린집합 $W$와 수축사상 $r : W \to M$이 있다. $W'$이 $M \subseteq W' \subseteq W$인 집합이면 $r|_{W'}$도 수축사상이다.
3. (유한 복합체의 수축) $N$과 $M$이 (2)와 같고, $W$가 $M$을 품는 $\mathbb{R}^N$의 열린집합, $r : W \to M$이 수축사상이라 하자. $j \ge 0$이 정수일 때 $M_j$는 $\mathbb{R}^N$의 콤팩트 집합 $M$의 격자 근사, 곧 $M$과 만나는 한 변이 $2^{-j}$인 격자 정육면체 전체의 합집합이다([[homology-near-compact-sets|콤팩트 집합 둘레의 호몰로지]]).
   - (i) $M_j \subseteq W$인 $j$가 있다. 그런 $j$마다 $X = M_j$는 유한 CW 복합체의 세포 구조를 갖고 $M \subseteq \operatorname{Int} X$이며 $r|_X : X \to M$은 수축사상이다.
   - (ii) 따라서 $M$이 닫힌 다양체이면 ($\mathbb{R}^N$의 부분집합이 아니어도) 유한 CW 복합체 $X$와 연속함수 $i : M \to X$, $r : X \to M$으로서 $r \circ i = i_M$인 것이 있다.
4. (옮기기) $A$, $X$가 위상공간이고 $i : A \to X$, $r : X \to A$가 연속이며 $r \circ i = i_A$라 하자. $A$가 $X$의 수축이고 $i$가 포함함수인 경우가 그 예이다.
   - (i) (직합인자) $r_* \circ i_*$와 $i^* \circ r^*$는 항등함수이다. $H_p(X; R)$는 $\operatorname{Ran} i_*$와 $\operatorname{Ker} r_*$의 내부 직합이고 $i_*$는 단사, $r_*$는 전사이다. $H^p(X; N')$은 $\operatorname{Ran} r^*$와 $\operatorname{Ker} i^*$의 내부 직합이고 $r^*$는 단사, $i^*$는 전사이다.
   - (ii) (자연스러운 준동형) $P$, $P'$, $Q$, $Q'$이 $R$-가군이고 $R$-준동형
     $$
     \begin{aligned}
     &P \xrightarrow{\alpha} P' \xrightarrow{\alpha'} P, \\
     &Q \xrightarrow{\beta} Q' \xrightarrow{\beta'} Q, \\
     &\eta : P \to Q,\quad \eta' : P' \to Q'
     \end{aligned}
     $$
     이 $\alpha' \circ \alpha = i_P$, $\beta' \circ \beta = i_Q$, $\eta' \circ \alpha = \beta \circ \eta$, $\eta \circ \alpha' = \beta' \circ \eta'$을 만족한다고 하자. $\eta'$이 단사이면 $\eta$도 단사이고, $\eta'$이 전사이면 $\eta$도 전사이다. $\alpha$는 $\operatorname{Ker} \eta$를 $\operatorname{Ker} \eta'$ 안으로 단사로 보낸다.
   - (iii) (평가 준동형) $h_X : H^p(X; N') \to \operatorname{ModHom}_R(H_p(X; R), N')$이 단사이면 $h_A$도 단사이고, 전사이면 $h_A$도 전사이다. $r^*$는 $\operatorname{Ker} h_A$를 $\operatorname{Ker} h_X$ 안으로 단사로 보낸다.
5. (유한성과 오일러 지표) $M$이 닫힌 다양체라 하자.
   - (i) $D$가 [[euclidean-domain|유클리드 정역]]이면 $H_p(M; D)$는 유한생성 $D$-가군이고, $p < 0$이거나 $p > n$이면 영가군이다.
   - (ii) $F$가 [[field|체]]이면 정수
     $$
     \begin{aligned}
     &\chi(M) \\
     &= \sum_{p=0}^{n} (-1)^p \\
     &\qquad \cdot \dim_F H_p(M; F)
     \end{aligned}
     $$
     은 $F$에 달려 있지 않다. 이것을 $M$의 **오일러 지표**라 한다. $M$이 유한 CW 복합체의 세포 구조를 가지면 [[euler-characteristic-of-a-finite-cw-complex|유한 CW 복합체의 오일러 지표]]와 같다. 두 닫힌 다양체가 [[homotopy-equivalence|호모토피 동치]]이면 오일러 지표가 같다.
:::

:::english
Let $n \ge 1$ and $p$ be integers and $M$ an $n$-dimensional topological manifold. Charts and closed manifolds are as in that entry. $R$ is a commutative ring with identity and $N'$ is an $R$-module. $H_p(X; R)$ and $f_*$ are as in singular homology, and $H^p(X; N')$, $f^*$ and the evaluation homomorphism $h$ as in singular cohomology. Retracts and retractions, finite CW complexes and internal direct sums are as in their entries. $\operatorname{Ker}$ and $\operatorname{Ran}$ are the kernel and the image of a module homomorphism. $\operatorname{Int}$ is the interior, and subsets carry the subspace topology. The identity map is written $i_A : A \to A$.

**Embeddings.** If a continuous injection $e$ from a space $A$ to a space $Y$ gives a homeomorphism from $A$ onto $e(A)$, we call $e$ an **embedding** in this entry.

The following hold.

1. (Embedding) If $M$ is compact, there are an integer $N \ge 1$ and an embedding $e : M \to \mathbb{R}^N$.
2. (Retraction of a neighbourhood) If $N \ge 1$ and $M$ is a compact subset of $\mathbb{R}^N$, there are an open subset $W$ of $\mathbb{R}^N$ with $M \subseteq W$ and a retraction $r : W \to M$. If $W'$ is a set with $M \subseteq W' \subseteq W$, then $r|_{W'}$ is a retraction too.
3. (Retract of a finite complex) Let $N$ and $M$ be as in (2), $W$ an open subset of $\mathbb{R}^N$ containing $M$, and $r : W \to M$ a retraction. For an integer $j \ge 0$, $M_j$ is the grid approximation of the compact subset $M$ of $\mathbb{R}^N$, that is, the union of all grid cubes of side $2^{-j}$ that meet $M$.
   - (i) There is a $j$ with $M_j \subseteq W$. For each such $j$, $X = M_j$ has a cell structure of a finite CW complex, $M \subseteq \operatorname{Int} X$, and $r|_X : X \to M$ is a retraction.
   - (ii) Hence if $M$ is a closed manifold (not necessarily a subset of $\mathbb{R}^N$), there are a finite CW complex $X$ and continuous maps $i : M \to X$, $r : X \to M$ with $r \circ i = i_M$.
4. (Transfer) Let $A$, $X$ be topological spaces and $i : A \to X$, $r : X \to A$ continuous maps with $r \circ i = i_A$. An example is a retract $A$ of $X$ with $i$ the inclusion.
   - (i) (Direct summands) $r_* \circ i_*$ and $i^* \circ r^*$ are identity maps. $H_p(X; R)$ is the internal direct sum of $\operatorname{Ran} i_*$ and $\operatorname{Ker} r_*$, $i_*$ is injective and $r_*$ is surjective. $H^p(X; N')$ is the internal direct sum of $\operatorname{Ran} r^*$ and $\operatorname{Ker} i^*$, $r^*$ is injective and $i^*$ is surjective.
   - (ii) (Natural homomorphisms) Let $P$, $P'$, $Q$, $Q'$ be $R$-modules, and let $R$-homomorphisms
     $$
     \begin{aligned}
     &P \xrightarrow{\alpha} P' \xrightarrow{\alpha'} P, \\
     &Q \xrightarrow{\beta} Q' \xrightarrow{\beta'} Q, \\
     &\eta : P \to Q,\quad \eta' : P' \to Q'
     \end{aligned}
     $$
     satisfy $\alpha' \circ \alpha = i_P$, $\beta' \circ \beta = i_Q$, $\eta' \circ \alpha = \beta \circ \eta$ and $\eta \circ \alpha' = \beta' \circ \eta'$. If $\eta'$ is injective, so is $\eta$; if $\eta'$ is surjective, so is $\eta$. $\alpha$ maps $\operatorname{Ker} \eta$ injectively into $\operatorname{Ker} \eta'$.
   - (iii) (Evaluation) If $h_X : H^p(X; N') \to \operatorname{ModHom}_R(H_p(X; R), N')$ is injective, so is $h_A$; if it is surjective, so is $h_A$. $r^*$ maps $\operatorname{Ker} h_A$ injectively into $\operatorname{Ker} h_X$.
5. (Finiteness and the Euler characteristic) Let $M$ be a closed manifold.
   - (i) If $D$ is a Euclidean domain, $H_p(M; D)$ is a finitely generated $D$-module, and it is zero if $p < 0$ or $p > n$.
   - (ii) If $F$ is a field, the integer
     $$
     \begin{aligned}
     &\chi(M) \\
     &= \sum_{p=0}^{n} (-1)^p \\
     &\qquad \cdot \dim_F H_p(M; F)
     \end{aligned}
     $$
     does not depend on $F$. It is called the **Euler characteristic** of $M$. If $M$ has a cell structure of a finite CW complex, it equals the Euler characteristic of that finite CW complex. Homotopy equivalent closed manifolds have the same Euler characteristic.
:::

## 직관

유한 CW 복합체는 세포가 유한 개이므로 다루기 쉽습니다. 호몰로지가 유한생성이고, 귀납으로 증명할 수 있는 사실도 많습니다. 닫힌 다양체에는 차트가 있을 뿐 세포가 주어져 있지 않습니다. 이 정리는 다양체에 세포를 주지 않고도 같은 이득을 얻는 방법입니다. 다양체를 품는 유한 복합체 $X$와, $X$를 다양체로 되돌리는 사상 $r$이 있으면 됩니다.

되돌리는 사상이 있으면 다양체의 호몰로지는 $X$의 호몰로지에서 한 조각으로 떨어져 나옵니다. $X$에서 성립하는 사실 가운데 조각으로 물려받을 수 있는 것은 모두 다양체에서도 성립합니다. 유한생성이라는 것, 어떤 자연스러운 준동형이 단사이거나 전사라는 것이 그렇습니다. $X$와 다양체의 호몰로지가 같다는 말은 아닙니다.

수축사상은 차트 하나씩 만듭니다. 다양체의 일부에 대해 이미 만든 되돌림이 있을 때, 차트 하나의 영역을 더하려고 합니다. 차트의 영역은 $\mathbb{R}^n$과 같으므로, 그리로 가는 사상을 넓히는 일은 실숫값 함수 $n$개를 넓히는 일입니다. 이것은 티체 확장 정리가 해 줍니다.

## 증명

:::idea
매장은 차트를 바깥에서 $0$이 되도록 고친 함수들을 나란히 놓아 얻는다. 수축사상은 $M$을 차트에 든 콤팩트 집합 유한 개로 나누고 하나씩 더하며 만든다. 이미 만든 수축의 값이 새 차트에 드는 곳과 $M$ 위에서는 값이 정해져 있으므로, 거기서 정해진 함수를 티체 확장 정리로 둘레까지 넓힌다.
:::

:::hint
차트 $\varphi : U \to \mathbb{R}^n$을 $M$ 전체에서 정의된 연속함수로 바꾸려면, $\lVert \varphi(x) \rVert$가 클 때 $0$에 가까워지는 함수를 곱하십시오. $U$ 밖의 점에서 연속인 것은 $\varphi^{-1}$로 옮긴 닫힌 공이 콤팩트라는 데서 나옵니다.
:::

:::hint
$L \subseteq M$의 둘레 $W'$에서 $r' : W' \to M$을 이미 만들었고 $K$가 차트의 영역 $U$에 든 콤팩트 집합이라 합시다. $L$의 콤팩트 근방 $P \subseteq W'$에서 $r'$의 값이 $U$에 들지 않는 점을 모두 버리고, $U$에 들지 않는 $M$의 점도 버리십시오. 남은 열린집합에서는 $P$와 $M$의 점의 값이 모두 $U$에 듭니다.
:::

:::proof
**(1).** 위상다양체의 (4)의 (i)을 $K = W = M$에 쓰면 $M = U_1 \cup \cdots \cup U_m$인 차트 $(U_i, \varphi_i)$($1 \le i \le m$)가 있다. $m = 0$이면 $M = \emptyset$이고 빈 함수 $M \to \mathbb{R}^1$이 매장이다. $m \ge 1$이라 하자. $f_i : M \to \mathbb{R}^{n+1}$을 $x \in U_i$에서
$$
f_i(x) = \frac{1}{1 + \lVert \varphi_i(x) \rVert^2}\,\bigl(\varphi_i(x),\ 1\bigr)
$$
로, $x \in M - U_i$에서 $0$으로 정한다. $x \in U_i$이면 $\lVert f_i(x) \rVert^2 = (1 + \lVert \varphi_i(x) \rVert^2)^{-1}$이다.

*$f_i$는 연속이다.* $U_i$는 열린집합이고 $f_i|_{U_i}$는 연속이므로 $U_i$의 점에서 연속이다. $x \in M - U_i$이고 $\varepsilon > 0$이라 하자. $\lVert f_i(y) \rVert \ge \varepsilon$인 점 $y$ 전체는 $\lVert \varphi_i(y) \rVert^2 \le \varepsilon^{-2} - 1$인 $y \in U_i$ 전체이고, 공집합이거나 $\mathbb{R}^n$의 콤팩트 집합을 연속함수 $\varphi_i^{-1}$로 옮긴 것이다([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)). 따라서 콤팩트이고([[continuous-image-of-compact|콤팩트공간의 연속 상]]의 (1)), $M$이 하우스도르프이므로 닫힌집합이다([[compact-subset-of-hausdorff-is-closed|하우스도르프 공간의 콤팩트 부분집합]]의 (2)). 그 여집합은 $x$의 열린 근방이고 거기서 $\lVert f_i(y) - f_i(x) \rVert < \varepsilon$이다.

*매장.* $N = m(n + 1)$로 두고, $f_i(x)$의 $k$번째 좌표를 $(i - 1)(n + 1) + k$번째 좌표로 갖는 점을 $e(x) \in \mathbb{R}^N$이라 하자. $\lVert e(x) - e(y) \rVert^2 = \sum_i \lVert f_i(x) - f_i(y) \rVert^2$이므로 $e$는 연속이다. $e(x) = e(y)$라 하고 $x \in U_i$인 $i$를 잡자. $f_i(x)$의 마지막 좌표는 양수이므로 $f_i(y)$의 마지막 좌표도 양수이고 $y \in U_i$이다. 앞의 $n$개 좌표를 마지막 좌표로 나누면 $\varphi_i(x) = \varphi_i(y)$이므로 $x = y$이다. 곧 $e$는 콤팩트 공간에서 하우스도르프 공간으로의 연속인 단사이고, 콤팩트공간의 연속 상의 (3)의 (ii)에 의해 매장이다.

**(2).** $M$은 콤팩트이므로 $\mathbb{R}^N$의 닫힌집합이다. 위상다양체의 (4)의 (i)에 의해 차트 $(U_i, \varphi_i)$와 콤팩트 집합 $K_i \subseteq U_i$($1 \le i \le m$)로서 $M = K_1 \cup \cdots \cup K_m$인 것이 있다. $0 \le j \le m$에서 $L_j = K_1 \cup \cdots \cup K_j$라 하고, 다음 (*)를 $j$에 대한 귀납으로 보인다.

(*) $L_j \subseteq W_j$인 $\mathbb{R}^N$의 열린집합 $W_j$와, $W_j \cap M$의 모든 점을 그 자신으로 보내는 연속함수 $r_j : W_j \to M$이 있다.

$j = 0$이면 $L_0 = \emptyset$이므로 $W_0 = \emptyset$과 빈 함수로 된다. $0 \le j < m$이고 $W_j$와 $r_j$가 있다고 하자. $U = U_{j+1}$, $\varphi = \varphi_{j+1}$, $K = K_{j+1}$로 쓴다.

*버릴 점.* $\mathbb{R}^N$은 위상다양체이므로(위상다양체의 (7)) 위상다양체의 (4)의 (ii)에 의해 $L_j \subseteq \operatorname{Int} P$이고 $P \subseteq W_j$인 콤팩트 집합 $P$가 있다.
$$
\begin{aligned}
&E = \{x \in P : r_j(x) \notin U\}, \\
&G = \mathbb{R}^N - \bigl(E \cup (M - U)\bigr)
\end{aligned}
$$
라 하자. $U$는 $M$의 열린집합이므로 $M - U$는 $M$에서 닫혀 있고, $r_j|_P$가 연속이므로 $E$는 $P$에서 닫혀 있다. 콤팩트 공간의 닫힌집합은 콤팩트이므로([[closed-subset-of-compact|콤팩트공간의 닫힌 부분집합]]의 (2)) $M - U$와 $E$는 콤팩트이고 $\mathbb{R}^N$에서 닫혀 있다. 따라서 $G$는 $\mathbb{R}^N$의 열린집합이다. 또 $G \cap M \subseteq U$이다.

$K \subseteq G$이다. 실제로 $x \in K$이면 $x \in U$이므로 $x \notin M - U$이다. $x \in E$라면 $x \in W_j \cap M$이어서 $r_j(x) = x \in U$인데 이것은 $x \in E$에 어긋난다.

*값이 정해진 곳.* $F = (G \cap M) \cup (G \cap P)$라 하자. $M$과 $P$가 $\mathbb{R}^N$에서 닫혀 있으므로 $G \cap M$, $G \cap P$, $F$는 $G$의 닫힌집합이다. $x \in G \cap M$에서 $g(x) = x$로, $x \in G \cap P$에서 $g(x) = r_j(x)$로 정한다. 앞의 값은 $U$에 들고, 뒤의 값도 $x \notin E$이므로 $U$에 든다. $x \in G \cap M \cap P$이면 $x \in W_j \cap M$이므로 두 값이 같다. [[pasting-lemma|붙이기 보조정리]]의 (1)과 (3)에 의해 $g : F \to U$는 연속이다.

*넓히기.* $t$를 $t/(1 + |t|)$로 보내는 함수는 $\mathbb{R}$에서 $(-1, 1)$로의 위상동형사상이고 그 역은 $s$를 $s/(1 - |s|)$로 보낸다. $\varphi$ 뒤에 이 함수를 좌표마다 적용한 것을 $\psi : U \to (-1, 1)^n$이라 하면 $\psi$는 위상동형사상이다. $\psi \circ g$의 좌표 $n$개는 거리공간 $G$의 닫힌집합 $F$에서 값이 $[-1, 1]$에 드는 연속함수이므로, [[tietze-extension-in-metric-spaces|거리공간의 티체 확장 정리]]의 (1)에 의해 $G$에서 값이 $[-1, 1]$에 드는 연속함수로 각각 넓어진다. 그것들을 좌표로 하는 연속함수를 $H : G \to [-1, 1]^n$이라 하자([[continuity-of-maps-into-rn|ℝⁿ 으로 가는 함수의 연속]]). $G' = H^{-1}((-1, 1)^n)$은 $G$의 열린집합이므로 $\mathbb{R}^N$의 열린집합이고, $F$에서 $H = \psi \circ g$의 값은 $(-1, 1)^n$에 들므로 $F \subseteq G'$이다. $g'(x) = \psi^{-1}(H(x))$로 정한 $g' : G' \to U$는 연속이고 $F$에서 $g$와 같다.

*붙이기.* $W_{j+1} = \operatorname{Int} P \cup G'$이라 하자. $x \in \operatorname{Int} P \cap G'$이면 $x \in G \cap P \subseteq F$이므로 $g'(x) = g(x) = r_j(x)$이다. 따라서 $\operatorname{Int} P$에서 $r_j$이고 $G'$에서 $g'$인 함수 $r_{j+1} : W_{j+1} \to M$이 있고, 붙이기 보조정리의 (2)에 의해 연속이다. $x \in W_{j+1} \cap M$이라 하자. $x \in \operatorname{Int} P$이면 $x \in W_j \cap M$이므로 $r_{j+1}(x) = r_j(x) = x$이고, $x \in G'$이면 $x \in G \cap M \subseteq F$이므로 $r_{j+1}(x) = g(x) = x$이다. 끝으로 $L_j \subseteq \operatorname{Int} P$이고 $K \subseteq G \cap M \subseteq F \subseteq G'$이므로 $L_{j+1} \subseteq W_{j+1}$이다. 귀납이 끝났다.

$W = W_m$, $r = r_m$이면 $M = L_m \subseteq W$이고 $r : W \to M$은 수축사상이다. $M \subseteq W' \subseteq W$이면 $r|_{W'}$은 연속이고 $M$의 점을 움직이지 않는다.

**(3).** (i) 콤팩트 집합 둘레의 호몰로지의 (2)를 $\mathbb{R}^N$과 $K = M$에 쓰면, $M_j$는 격자 정육면체 유한 개의 합집합이고 $M \subseteq \operatorname{Int} M_j$이며, $M_j \subseteq W$인 $j$가 있다. (2)에 의해 $r|_{M_j}$는 수축사상이다. 세포 구조만 남았다.

$\delta = 2^{-j}$로 두고 정수 $l \ge 1$을 잡아 $I = [-l\delta, l\delta]$라 하자. 점 $k\delta$($-l \le k \le l$)를 $0$-세포로, $x \in \mathbb{B}^1 = [-1, 1]$을 $\delta\bigl(k + \tfrac{1}{2}(1 + x)\bigr)$로 보내는 함수($-l \le k < l$)를 특성 사상으로 하는 $1$-세포 $(k\delta, (k + 1)\delta)$를 두면 세포 구조의 세 조건이 성립한다. 유한 CW 복합체의 (6)을 거듭 쓰고, 벡터를 이어 붙이는 위상동형사상([[rn-identifications-and-concatenation|벡터 이어 붙이기]]의 (4)의 (v))으로 곱을 $\mathbb{R}^N$의 부분집합으로 보면, $I^N$은 $\mathsf{e}_1 \times \cdots \times \mathsf{e}_N$ 꼴의 집합을 세포로 하는 유한 CW 복합체이다. 여기서 각 $\mathsf{e}_i$는 $I$의 세포이다. 격자 정육면체
$$
\prod_{i=1}^{N} [a_i\delta, (a_i + 1)\delta]
$$
는 $-l \le a_i < l$이면 $I^N$에 들고, 각 $\mathsf{e}_i$가 $\{a_i\delta\}$, $\{(a_i + 1)\delta\}$, $(a_i\delta, (a_i + 1)\delta)$ 가운데 하나인 세포들의 합집합이다. $M_j$의 정육면체는 유한 개이므로 $l$을 크게 잡으면 모두 $I^N$에 든다. 그러면 $M_j$는 세포들의 합집합이고 닫힌집합이므로 유한 CW 복합체의 (2)에 의해 $I^N$의 부분 복합체이고, 유한 CW 복합체이다.

(ii) (1)의 매장 $e : M \to \mathbb{R}^N$을 잡는다. $e(M)$은 $M$과 위상동형이므로 $\mathbb{R}^N$의 콤팩트 집합이면서 $n$차원 위상다양체이다. $e(M)$에 (2)와 (i)을 써서 얻은 수축사상을 $r_0 : X \to e(M)$이라 하자. $x$를 $e(x)$로 보내는 함수를 $i : M \to X$, $r = e^{-1} \circ r_0$으로 두면 $r \circ i = i_M$이다.

**(4).** (i) 특이 호몰로지의 (2)와 특이 코호몰로지의 (2)에 의해 $r_* \circ i_* = (r \circ i)_*$와 $i^* \circ r^* = (r \circ i)^*$는 항등함수이다. 따라서 $i_*$와 $r^*$는 단사이고 $r_*$와 $i^*$는 전사이다. $R$-준동형 $\alpha : P \to P'$, $\alpha' : P' \to P$가 $\alpha' \circ \alpha = i_P$를 만족하면, $y \in P'$은
$$
y = \alpha(\alpha'(y)) + \bigl(y - \alpha(\alpha'(y))\bigr)
$$
이고 둘째 항은 $\operatorname{Ker} \alpha'$에 든다. $\alpha(x) \in \operatorname{Ker} \alpha'$이면 $x = \alpha'(\alpha(x)) = 0$이다. 따라서 부분가군의 내부 직합의 (3)에 의해 $P'$은 $\operatorname{Ran} \alpha$와 $\operatorname{Ker} \alpha'$의 내부 직합이다. 이것을 $(i_*, r_*)$와 $(r^*, i^*)$에 쓴다.

(ii) $\alpha$와 $\beta$는 단사이고 $\alpha'$과 $\beta'$은 전사이다. $\eta'$이 단사이면 $\beta \circ \eta = \eta' \circ \alpha$가 단사이므로 $\eta$는 단사이다. $\eta'$이 전사이면 $\eta \circ \alpha' = \beta' \circ \eta'$이 전사이므로 $\eta$는 전사이다. $\eta(x) = 0$이면 $\eta'(\alpha(x)) = \beta(\eta(x)) = 0$이다.

(iii) $P = H^p(A; N')$, $P' = H^p(X; N')$, $\alpha = r^*$, $\alpha' = i^*$라 하자. $Q = \operatorname{ModHom}_R(H_p(A; R), N')$, $Q' = \operatorname{ModHom}_R(H_p(X; R), N')$이라 하고, $\beta$는 $u$를 $u \circ r_*$로, $\beta'$은 $v$를 $v \circ i_*$로 보내는 준동형이라 하자. $r_* \circ i_*$가 항등함수이므로 $\beta' \circ \beta = i_Q$이다. 특이 코호몰로지의 (6)의 (ii)에 의해 $h_X(r^*a) = h_A(a) \circ r_*$이고 $h_A(i^*b) = h_X(b) \circ i_*$이다. 곧 $\eta = h_A$, $\eta' = h_X$로 (ii)의 가정이 모두 성립한다.

**(5).** (i) (3)의 (ii)의 $X$, $i$, $r$를 잡는다. [[cellular-homology|세포 호몰로지]]의 (4)의 (ii)에 의해 $H_p(X; D)$는 유한생성이다. (4)의 (i)에 의해 $r_* : H_p(X; D) \to H_p(M; D)$는 전사이므로 $H_p(M; D)$도 유한생성이다([[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (4)). $p > n$일 때는 콤팩트 집합 둘레의 호몰로지의 (4)이고, $p < 0$일 때는 특이 단체가 없다.

(ii) 체는 유클리드 정역이므로 (i)에 의해 모든 차원은 유한하다. $S_p$를 $M$의 특이 $p$-단체 전체의 집합이라 하면 $C_p(M; \mathbb{Z}) = \mathbb{Z}^{(S_p)}$이고 $C_p(M; F) = F^{(S_p)}$이다([[singular-simplex-and-chain-complex|특이 단체와 특이 사슬 복합체]]). [[tensor-product-and-direct-sums|텐서곱과 직합]]의 (3)에 의해 $\sigma \otimes a$를 $a\sigma$로 보내는 동형사상
$$
C_p(M; \mathbb{Z}) \otimes_{\mathbb{Z}} F \to C_p(M; F)
$$
가 있다. 이것은 $F$의 스칼라배를 보존하고, 두 쪽의 경계가 모두 $\sum_i (-1)^i\,\sigma \circ \delta^p_i$라는 같은 정수 계수의 식에서 나오므로 경계 사상과 맞바뀐다. 따라서 $H_p(C(M; \mathbb{Z}) \otimes_{\mathbb{Z}} F) \cong H_p(M; F)$이다. $C_p(M; \mathbb{Z})$는 꼬임이 없고, (i)에 의해 $H_p(M; \mathbb{Z})$는 모두 유한생성이며 $0 \le p \le n$이 아니면 영가군이다. [[universal-coefficients-for-torsion-free-complexes|꼬임 없는 복합체의 보편 계수 정리]]의 (7)의 (ii)에 의해 교대합은 $F$와 관계없다.

$M$이 세포 구조를 가지면 유한 CW 복합체의 오일러 지표의 (1)이 같은 식을 준다. 호모토피 동치인 두 공간의 호몰로지는 동형이므로([[homotopy-invariance-of-singular-homology|특이 호몰로지의 호모토피 불변성]]의 (3)) 마지막 주장이 나온다. 합의 범위 밖에서는 (i)에 의해 항이 $0$이므로 두 합의 범위가 달라도 된다.
:::

## 예시와 반례

:::example[평면의 원]
$M = \mathbb{S}^1 \subseteq \mathbb{R}^2$에서는 $W = \mathbb{R}^2 - \{0\}$과 $r(x) = x/\lVert x \rVert$로 (2)가 성립합니다. 한 변이 $1$인 격자에서는 $[0, 1]^2$이 점 $(1, 0)$에서 원과 만나므로 $M_0$에 원점이 들고, $M_0 \subseteq W$가 아닙니다.

한 변을 $\tfrac{1}{2}$로 줄입니다. $a, b \ge 0$이 정수일 때 왼쪽 아래 꼭짓점이 $(\tfrac{a}{2}, \tfrac{b}{2})$인 정사각형이 원과 만나는 것은 정확히
$$
a^2 + b^2 \le 4 \le (a + 1)^2 + (b + 1)^2
$$
일 때이고, $(a, b)$는 $(1, 0)$, $(0, 1)$, $(1, 1)$, $(2, 0)$, $(0, 2)$의 다섯입니다. 네 사분면을 합치면 $M_1$은 정사각형 $20$개의 합집합이고 원점을 품지 않습니다. 따라서 $X = M_1$로 (3)이 성립합니다. 꼭짓점이 $36$개, 모서리가 $56$개이므로 $\chi(M_1) = 36 - 56 + 20 = 0$이고, $\chi(\mathbb{S}^1) = 1 - 1 = 0$과 같습니다.
:::

:::example[닫힌 다양체의 오일러 지표]
$\mathbb{S}^n$은 차원이 $0$과 $n$인 세포 하나씩으로 된 유한 CW 복합체이므로([[finite-cw-complex|유한 CW 복합체]]의 (7)의 (i)) $\chi(\mathbb{S}^n) = 1 + (-1)^n$입니다. $M$이 세포 구조를 찾지 못한 닫힌 다양체이더라도 (5)의 (ii)의 $\chi(M)$은 정해지고, 아무 체나 편한 것을 골라 계산할 수 있습니다. 예컨대 $\mathbb{Z}_2$ 계수로 계산해도 $\mathbb{Q}$ 계수와 같은 값을 얻습니다. 차수마다의 차원은 체에 따라 다를 수 있습니다.
:::

:::counterexample[복합체와 호몰로지가 같다는 말이 아니다]
$y_0 \in \mathbb{S}^1$을 하나 정하면 $\mathbb{S}^1 \times \{y_0\}$은 $(x, y)$를 $(x, y_0)$으로 보내는 사상으로 $X = \mathbb{S}^1 \times \mathbb{S}^1$의 수축입니다. 그러나 $H_1(\mathbb{S}^1) \cong \mathbb{Z}$이고 $H_1(X) \cong \mathbb{Z}^2$입니다([[kunneth-examples|곱공간의 호몰로지의 예]]의 (3)). (4)의 (i)이 말하는 것은 $H_1(\mathbb{S}^1)$이 $H_1(X)$의 직합인자라는 것까지입니다. 오일러 지표도 일반적으로 물려받지 않습니다. 한 점은 $\mathbb{S}^1$의 수축인데 오일러 지표는 $1$과 $0$입니다.
:::

:::counterexample[다양체가 아닌 콤팩트 집합]
$K = \{0\} \cup \{\tfrac{1}{k} : k \ge 1\} \subseteq \mathbb{R}$은 콤팩트이지만, $K$를 품는 어떤 열린집합 $W$에서도 $K$로의 수축사상이 없습니다. $r : W \to K$가 수축사상이라 합시다. $(-\delta, \delta) \subseteq W$인 $\delta > 0$을 잡으면 $r((-\delta, \delta))$는 연결입니다([[continuous-image-of-connected|연결공간의 연속 상]]의 (2)). $\tfrac{1}{k} < \delta$인 $k$를 잡으면 이 집합은 $r(0) = 0$과 $r(\tfrac{1}{k}) = \tfrac{1}{k}$을 품으므로 그 사이의 수를 모두 품어야 합니다([[connected-subsets-of-reals|실수의 연결 부분집합]]의 (1)). $K$는 $\tfrac{1}{k+1}$과 $\tfrac{1}{k}$ 사이의 수를 품지 않으므로 모순입니다. (2)의 증명은 차트를 쓰는 곳에서 막힙니다. $0$의 둘레는 $\mathbb{R}^n$과 위상동형이 아닙니다.
:::

:::counterexample[콤팩트라는 가정을 빼면]
$M = \{(k, t) : k \in \mathbb{Z},\ t \in \mathbb{R}\} \subseteq \mathbb{R}^2$은 $1$차원 위상다양체입니다. 경로 성분이 무한히 많으므로 $H_0(M; \mathbb{Z}) \cong \mathbb{Z}^{(\mathbb{Z})}$이고([[singular-homology-and-path-components|경로 성분과 0차 특이 호몰로지]]의 (1)), 이것은 유한생성이 아닙니다([[free-module-on-a-set|집합 위의 자유 가군]]의 (6)). 따라서 (5)의 (i)의 결론이 성립하지 않습니다. $M$에는 (3)의 (ii)와 같은 $X$, $i$, $r$도 없습니다. 있다면 (4)의 (i)에 의해 $H_0(M; \mathbb{Z})$가 유한생성 가군 $H_0(X; \mathbb{Z})$의 상입니다. 연결인 $\mathbb{R}$에도 그런 것이 없습니다. 유한 CW 복합체는 콤팩트이고 $r$는 전사이므로, 있다면 $\mathbb{R}$이 콤팩트입니다.
:::

## 확인 질문

:::check[공간 전체에서 수축]
$M$이 공집합이 아닌 닫힌 다양체이고 $M \subseteq \mathbb{R}^N$일 때 (2)에서 $W = \mathbb{R}^N$으로 잡을 수 있습니까?

---

없습니다. 수축사상 $\mathbb{R}^N \to M$이 있으면 (4)의 (i)에 의해 $H_n(M; \mathbb{Z}_2)$가 $H_n(\mathbb{R}^N; \mathbb{Z}_2)$에 단사로 들어갑니다. $\mathbb{R}^N$은 [[contractible-space|축약가능]]하고 $n \ge 1$이므로 뒤의 것은 영가군입니다([[homotopy-invariance-of-singular-homology|특이 호몰로지의 호모토피 불변성]]의 (3)의 (i)). 그런데 $M$에는 $\mathbb{Z}_2$-방향이 있고([[orientation-of-a-topological-manifold|위상다양체의 방향과 기본류]]의 (4)), 그 기본류 $[M] \in H_n(M; \mathbb{Z}_2)$는 $M$의 점으로 제한하면 생성원이므로 $0$이 아닙니다.
:::

:::check[나올 수 없는 호몰로지]
닫힌 다양체 $M$에서 $H_1(M; \mathbb{Z}) \cong \mathbb{Q}$일 수 있습니까?

---

없습니다. (5)의 (i)에 의해 $H_1(M; \mathbb{Z})$는 유한생성 아벨군입니다. $\mathbb{Q}$의 원소 유한 개의 정수 계수 일차결합은 분모의 공배수 $d$에 대하여 모두 $\tfrac{1}{d}\mathbb{Z}$에 들고, $\tfrac{1}{2d}$는 거기에 들지 않습니다. 따라서 $\mathbb{Q}$는 유한생성이 아닙니다.
:::

:::check[복합체에서 아는 것을 옮길 때]
모든 유한 CW 복합체 $X$에서 $h_X : H^p(X; F) \to \operatorname{ModHom}_F(H_p(X; F), F)$가 동형사상이라는 것을 안다고 합시다. 닫힌 다양체 $M$에서도 그렇다는 것은 어떻게 얻습니까?

---

(3)의 (ii)에서 유한 CW 복합체 $X$와 $r \circ i = i_M$인 $i$, $r$를 얻고 (4)의 (iii)을 씁니다. $h_X$가 단사이므로 $h_M$이 단사이고, $h_X$가 전사이므로 $h_M$이 전사입니다. $M$의 세포 구조는 쓰지 않습니다.
:::
