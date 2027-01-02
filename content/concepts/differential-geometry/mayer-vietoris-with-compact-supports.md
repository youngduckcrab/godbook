---
title: 콤팩트 받침 코호몰로지의 마이어–비토리스 완전열
title_en: "Mayer–Vietoris Sequence with Compact Supports"
aliases: ["콤팩트 받침의 마이어-비토리스 열", "콤팩트 받침 코호몰로지의 연결 준동형", "Mayer-Vietoris sequence for compact supports"]
kind: theorem
field: differential-geometry
msc: ["58A12", "55N30"]
level: grad
summary: "다양체를 두 열린집합으로 나누었을 때 콤팩트 받침 코호몰로지를 잇는 긴 완전열을 증명한다. 제한 대신 늘리기를 쓰므로 화살표의 방향이 겹친 곳에서 조각으로, 조각에서 전체로 향한다. 연결 준동형을 단위분할로 적고, 유한한 볼록한 좋은 덮개가 있으면 모든 차수가 유한차원임을 보인다."
requires: [abstract-smooth-manifold, differential-form-on-a-manifold, exterior-derivative-on-a-manifold, abstract-manifold-with-boundary, smooth-partition-of-unity-on-a-manifold, de-rham-cohomology, mayer-vietoris-for-de-rham-cohomology, compactly-supported-cohomology, convex-good-cover, exact-sequence-of-modules, chain-complex, chain-map-and-induced-map, short-exact-sequence-of-chain-complexes, long-exact-homology-sequence, dimension-of-subspace, de-rham-cohomology-of-spheres]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "6장 Top cohomology, Poincare duality, and degree, 3절 Poincare duality, Theorem 3.1의 증명과 Exercise 4, p.54–55"
    checked: original
    note: "출처는 이 완전열을 p.54의 쌍대 정리의 증명에서 쓰고, 세우는 일은 p.55의 Exercise 4로 남긴다. 이 항목의 짧은 완전열은 겹친 곳의 형식을 두 조각에 부호를 달리해 늘리는 것에서 시작하고, 연결 준동형의 식과 부호를 단위분할로 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega^k_c$, $H^k_c$, 류 $[\omega]_c$와 늘리기 $j_*$는 [[compactly-supported-cohomology|콤팩트 받침 코호몰로지]]의 것이고, 완전하다는 말은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것이다. $M$은 경계가 없는 [[abstract-smooth-manifold|매끄러운 다양체]]이고 $U$, $V$는 $M = U \cup V$인 열린집합이며 $W = U \cap V$이다. 공집합이어도 된다. 열린집합 위의 형식을 더 큰 열린집합으로 $0$으로 늘린 것은 같은 글자로 쓴다.

**두 사상.** $\alpha \in \Omega^k_c(W)$와 $(a, b) \in \Omega^k_c(U) \oplus \Omega^k_c(V)$에 대하여
$$
\begin{aligned}
\iota(\alpha) &= (\alpha, -\alpha), \\
\Sigma(a, b) &= a + b
\end{aligned}
$$
로 정한다. 류에도 같은 글자를 쓴다. $\sigma_U$, $\sigma_V$는 [[mayer-vietoris-for-de-rham-cohomology|드람 코호몰로지의 마이어–비토리스 완전열]]에서 정한 나누는 함수, 곧 $0$ 이상이고 $\sigma_U + \sigma_V = 1$, $\operatorname{supp} \sigma_U \subseteq U$, $\operatorname{supp} \sigma_V \subseteq V$인 매끄러운 함수이다.

다음이 성립한다. $k$는 정수이다.

1. (형식의 짧은 완전열) $\iota$와 $\Sigma$는 $d$와 바뀌고
   $$
   \begin{aligned}
   0 &\to \Omega^k_c(W) \\
   &\xrightarrow{\ \iota\ } \Omega^k_c(U) \oplus \Omega^k_c(V) \\
   &\xrightarrow{\ \Sigma\ } \Omega^k_c(M) \to 0
   \end{aligned}
   $$
   은 완전하다. $\eta \in \Omega^k_c(M)$이면 $\Sigma(\sigma_U\eta, \sigma_V\eta) = \eta$이다.
2. (연결 준동형) 다음을 만족하는 선형사상 $d_* : H^k_c(M) \to H^{k+1}_c(W)$가 꼭 하나 있다. $\eta \in Z^k_c(M)$이고 $a \in \Omega^k_c(U)$, $b \in \Omega^k_c(V)$가 $a + b = \eta$를 만족하면, $da$의 받침은 $W$에 포함되는 콤팩트 집합이고 $d_*[\eta]_c = [da|_W]_c$이다.
   - (i) 특히 $d_*[\eta]_c$는 $d\sigma_U \wedge \eta$를 $W$로 제한한 것의 류이고, 이 류는 $\sigma_U$, $\sigma_V$에 따르지 않는다.
   - (ii) 순서쌍 $(V, U)$의 연결 준동형은 $-d_*$이다.
3. (긴 완전열) 다음 열은 모든 자리에서 완전하다.
   $$
   \begin{aligned}
   \cdots &\to H^k_c(W) \\
   &\xrightarrow{\ \iota\ } H^k_c(U) \oplus H^k_c(V) \\
   &\xrightarrow{\ \Sigma\ } H^k_c(M) \\
   &\xrightarrow{\ d_*\ } H^{k+1}_c(W) \to \cdots
   \end{aligned}
   $$
4. (유한차원)
   - (i) $H^k_c(U)$, $H^k_c(V)$, $H^{k+1}_c(W)$가 유한차원이면 $H^k_c(M)$도 유한차원이다.
   - (ii) $M$이 유한한 [[convex-good-cover|볼록한 좋은 덮개]]를 가지면 모든 $k$에서 $H^k_c(M)$은 유한차원이다.
:::

:::english
Let $M = U \cup V$ with $U$, $V$ open and $W = U \cap V$. Forms with compact support are extended by zero. Put $\iota(\alpha) = (\alpha, -\alpha)$ and $\Sigma(a, b) = a + b$.

1. $0 \to \Omega^k_c(W) \to \Omega^k_c(U) \oplus \Omega^k_c(V) \to \Omega^k_c(M) \to 0$ is exact.
2. (Connecting map) There is a unique linear $d_* : H^k_c(M) \to H^{k+1}_c(W)$ with $d_*[\eta]_c = [da|_W]_c$ whenever $\eta = a + b$ with $a \in \Omega^k_c(U)$, $b \in \Omega^k_c(V)$. In particular $d_*[\eta]_c = [d\sigma_U \wedge \eta|_W]_c$ for a partition of unity $\sigma_U$, $\sigma_V$. Exchanging $U$ and $V$ changes the sign.
3. (Long exact sequence) $\cdots \to H^k_c(W) \to H^k_c(U) \oplus H^k_c(V) \to H^k_c(M) \xrightarrow{d_*} H^{k+1}_c(W) \to \cdots$ is exact.
4. (Finite dimension) $H^k_c(M)$ is finite-dimensional if $H^k_c(U)$, $H^k_c(V)$ and $H^{k+1}_c(W)$ are. If $M$ has a finite convex good cover, every $H^k_c(M)$ is finite-dimensional.
:::

## 직관

보통의 형식은 큰 곳에서 작은 곳으로 제한됩니다. 받침이 콤팩트한 형식을 제한하면 받침이 콤팩트하지 않게 될 수 있어서 이 방향은 쓸 수 없습니다. 그 대신 작은 곳에서 큰 곳으로 $0$으로 늘릴 수 있습니다. 그래서 완전열의 화살표가 모두 거꾸로 섭니다.

$M$ 위의 형식 $\eta$를 단위분할로 $\sigma_U\eta + \sigma_V\eta$로 나누면 조각의 합으로 돌아갑니다. $\eta$가 닫힌 형식이어도 조각은 닫힌 형식이 아닐 수 있고, 어긋난 양 $d(\sigma_U\eta) = d\sigma_U \wedge \eta$는 두 조각이 겹친 곳에만 삽니다. 연결 준동형은 이 어긋난 양의 류입니다. 그것이 겹친 곳에서 콤팩트 받침으로 없어진다면 조각을 고쳐 닫힌 형식 둘의 합으로 만들 수 있습니다.

## 증명

:::idea
형식의 짧은 완전열을 확인하고 사슬 복합체의 긴 완전열을 인용한다. 확인할 것은 받침이 콤팩트한지뿐이다.
:::

:::hint
$a + b = \eta$이고 $d\eta = 0$이면 $da = -db$이다. 왼쪽의 받침은 어디에 포함되고 오른쪽의 받침은 어디에 포함되는가?
:::

:::proof
**(1).** 늘리기는 받침을 바꾸지 않고 $d$와 바뀐다. $\iota$는 단사이고 $\Sigma \circ \iota = 0$이다. $a + b = 0$이면 $M$에서 $a = -b$이므로 $\operatorname{supp} a \subseteq \operatorname{supp} a \cap \operatorname{supp} b$이고, 이것은 $W$에 포함되는 콤팩트 집합이다. $\alpha = a|_W$라 하면 $\iota(\alpha) = (a, b)$이다. $\eta \in \Omega^k_c(M)$이면 $\sigma_U\eta$의 받침은 콤팩트 집합 $\operatorname{supp} \eta$의 닫힌 부분집합 $\operatorname{supp} \sigma_U \cap \operatorname{supp} \eta$에 포함되고 이것은 $U$에 포함된다. $\sigma_V\eta$도 같다. 그러므로 $(\sigma_U\eta, \sigma_V\eta)$는 $\Omega^k_c(U) \oplus \Omega^k_c(V)$의 원소이고 그 합은 $\eta$이다.

**(2), (3).** $X$가 $W$, $U$, $V$, $M$ 가운데 하나일 때 $C_c(X)_p = \Omega^{-p}_c(X)$와 $d$는 [[chain-complex|사슬 복합체]]이고 그 $-k$번째 호몰로지가 $H^k_c(X)$이다. (1)에 의해 이들은 [[short-exact-sequence-of-chain-complexes|사슬 복합체의 짧은 완전열]]을 이룬다. 가운데의 호몰로지를 $H^k_c(U) \oplus H^k_c(V)$로 보는 것은 사슬 복합체의 (5)의 (ii)이고, 그때 유도 사상이 류 위의 $\iota$, $\Sigma$인 것은 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 (7)이다. [[long-exact-homology-sequence|긴 완전열과 연결 준동형]]을 차수 $-k$에 쓰면, $\eta$의 연결 쌍은 $a + b = \eta$인 $(a, b)$와 $\iota(\alpha) = (da, db)$인 $\alpha$의 쌍이다. 그래서 $\alpha = da|_W$이고 그 받침은 $da = -db$의 받침과 같아 $W$에 포함되는 콤팩트 집합이다. 그 항목의 (1)이 $d_*$를 주고 (2)–(4)가 긴 완전열을 준다.

(i)은 $a = \sigma_U\eta$, $b = \sigma_V\eta$로 둔 것이다. $d\eta = 0$이므로 $da = d\sigma_U \wedge \eta$이다. 어떤 $a$, $b$를 써도 류가 같으므로 $\sigma_U$, $\sigma_V$에 따르지 않는다. (ii) 순서쌍 $(V, U)$에서는 $V$의 형식이 $b$이므로 류는 $[db|_W]_c = -[da|_W]_c$이다.

**(4).** (i) $H^k_c(U) \oplus H^k_c(V) \to H^k_c(M) \to H^{k+1}_c(W)$가 가운데에서 완전하므로 $d_*$의 핵은 유한차원 공간의 상이고 $d_*$의 상은 유한차원 공간의 [[dimension-of-subspace|부분공간]]이다. 핵의 기저와, $d_*$로 보내면 상의 기저가 되는 유한 개의 원소를 모으면 $H^k_c(M)$을 생성한다.

(ii) 열린집합 $O \subseteq M$에 대하여 "모든 $k$에서 $H^k_c(O)$가 유한차원이다"를 $\mathcal{P}(O)$라 하고 볼록한 좋은 덮개의 (4)를 쓴다. $\mathcal{P}(\emptyset)$은 참이고, 볼록 열린집합과 미분동형인 $O$에서는 콤팩트 받침 코호몰로지의 (4)에 의해 참이다. 그 항목의 (나)는 (i)을 $O \cup O'$의 두 열린집합 $O$, $O'$에 쓴 것이다.
:::

## 예시와 반례

:::example[직선을 두 반직선으로]
$M = \mathbb{R}$, $U = (-\infty, 1)$, $V = (-1, \infty)$이면 $W = (-1, 1)$입니다. 넷이 모두 볼록 열린집합이므로 $H^1_c$만 $1$차원이고 나머지는 $0$입니다. 완전열은
$$
0 \to \mathbb{R} \to \mathbb{R}^2 \to \mathbb{R} \to 0
$$
이고, 적분값으로 적으면 첫 사상은 $x$를 $(x, -x)$로, 둘째 사상은 $(x, y)$를 $x + y$로 보냅니다.
:::

:::example[원의 연결 준동형]
[[de-rham-cohomology-of-spheres|원을 두 호로 나눈]] $\mathbb{S}^1 = U \cup V$에서 $W$는 호 둘입니다. 함수 $1$의 류에 대한 $d_*[1]_c$는 $d\sigma_U$의 류입니다. 한 바퀴를 돌면 $\sigma_U$는 한 호에서 $0$에서 $1$로 올라가고 다른 호에서 $1$에서 $0$으로 내려갑니다. 그래서 두 호에서의 적분은 $1$과 $-1$이고, $d_*[1]_c \ne 0$입니다. $H^0_c(U) = H^0_c(V) = \{0\}$이므로 완전열에서도 $d_* : H^0_c(\mathbb{S}^1) \to H^1_c(W)$는 단사여야 합니다.
:::

:::counterexample[제한으로는 만들 수 없다]
$M = \mathbb{R}$, $U = (-\infty, 1)$이고 $f$가 $[0, 2]$에서 $1$인 콤팩트 받침의 함수이면 $f|_U$의 받침은 $U$에서 콤팩트하지 않습니다. 그 받침은 $1$ 바로 왼쪽까지 모두 품고 $1$은 $U$에 없기 때문입니다. 보통의 마이어–비토리스 완전열의 사상 $r$는 $\Omega^k_c$ 사이의 사상이 되지 않습니다.
:::

## 확인 질문

:::check[$W = \emptyset$이면 (3)은 무엇을 말하는가?]
$H^k_c(W) = \{0\}$이므로 $\Sigma : H^k_c(U) \oplus H^k_c(V) \to H^k_c(M)$이 동형사상입니다. 서로소 합집합의 콤팩트 받침 코호몰로지가 직합이라는 것과 같습니다.
:::

:::check[$d\sigma_U \wedge \eta$는 $d(\sigma_U\eta)$이므로 완전 형식이다. 그런데 $d_*$의 값이 $0$이 아닐 수 있는 까닭은?]
$\sigma_U\eta$의 받침은 $U$에서는 콤팩트하지만 $W$에 포함된다는 보장이 없습니다. $H^{k+1}_c(W)$에서 $0$이려면 받침이 $W$ 안의 콤팩트 집합인 원시형식이 있어야 합니다.
:::
