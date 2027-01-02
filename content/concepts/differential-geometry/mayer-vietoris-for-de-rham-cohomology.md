---
title: 드람 코호몰로지의 마이어–비토리스 완전열
title_en: "Mayer–Vietoris Sequence for De Rham Cohomology"
aliases: ["드람 코호몰로지의 마이어-비토리스 열", "두 열린집합의 합집합의 드람 코호몰로지", "드람 코호몰로지의 연결 준동형", "Mayer-Vietoris sequence of differential forms", "connecting homomorphism in de Rham cohomology"]
kind: theorem
field: differential-geometry
msc: ["58A12", "55N30"]
level: grad
summary: "다양체를 두 열린집합의 합집합으로 나누었을 때 전체, 두 조각, 겹친 부분의 드람 코호몰로지를 잇는 긴 완전열을 증명한다. 연결 준동형을 단위분할로 적은 식, 매끄러운 사상에 대한 자연성, 두 조각의 순서를 바꿀 때의 부호, 곱과의 관계, 차원의 교대합을 함께 얻는다."
requires: [abstract-smooth-manifold, smooth-map-between-abstract-manifolds, smooth-partition-of-unity-on-a-manifold, differential-form-on-a-manifold, exterior-derivative-on-a-manifold, de-rham-cohomology, chain-complex, chain-map-and-induced-map, exact-sequence-of-modules, short-exact-sequence-of-chain-complexes, long-exact-homology-sequence, rank-nullity-theorem, dimension-of-subspace, angle-form-is-not-exact, star-shaped-open-set-in-rn]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "5장 De Rham Cohomology, 4절 Mayer-Vietoris Sequences 1: Statement와 5절 Proof of Mayer-Vietoris, Theorem 4.1·5.1, p.38–44; 6절 Using Mayer-Vietoris, p.45"
    checked: original
    note: "두 사상과 완전열의 진술, 형식의 짧은 완전열은 p.39, 그것이 완전하다는 증명은 p.40, 단위분할로 적은 연결 준동형의 식은 p.43에 있고, 부호의 약속이 이 항목과 같다. 출처는 긴 완전열을 뱀 보조정리로 직접 증명하고, 이 항목은 사슬 복합체의 긴 완전열을 인용한다. 예시 '각 형식이 연결 준동형에서 나온다'는 p.45에서 원의 1차 코호몰로지의 생성원을 연결 준동형으로 얻는 것과 같은 발상이다."
  - ref: chua-differential-geometry
    loc: "Homological algebra and Mayer-Vietoris theorem, dg.tex:2561–2774"
    checked: original
    note: "진술은 2675–2694행, 단위분할을 쓴 증명은 2744–2774행이다. 긴 완전열을 주는 보조정리는 2646–2672행에 증명 없이 적혀 있다. 완전열의 차원의 교대합이 0이라는 2592–2597행은 (7)의 (ii)에 쓰이는 사실이다."
  - ref: petrov-essence-of-de-rham
    loc: "3절, Theorem 3.1, p.10–11; 4절, Mayer-Vietoris, p.14–16"
    checked: original
    note: "진술은 p.10–11, 단위분할을 쓴 증명은 p.14–16이고 제한한 것의 차를 잡는 부호가 이 항목과 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
형식과 제한은 [[differential-form-on-a-manifold|다양체 위의 미분형식]], $d$는 [[exterior-derivative-on-a-manifold|다양체의 외미분]], $H^k$, 코호몰로지류 $[\omega]$, 사슬 복합체 $C(M)$은 [[de-rham-cohomology|드람 코호몰로지]]의 것이고, 완전하다는 말은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것이다. $M$은 [[abstract-smooth-manifold|매끄러운 다양체]]이고 $U$, $V$는 $M = U \cup V$인 열린집합이다. $W = U \cap V$로 쓴다. $U$, $V$, $W$는 공집합이어도 된다.

**두 사상.** $r(\omega) = (\omega|_U, \omega|_V)$와 $s(a, b) = a|_W - b|_W$로 정한다. 순서쌍 $(U, V)$의 순서가 $s$의 부호를 정한다. 류에도 같은 글자를 써서 $r(c) = (c|_U, c|_V)$, $s(a, b) = a|_W - b|_W$로 쓴다.

**나누는 함수.** $\sigma_U, \sigma_V \in C^\infty(M)$이 $0$ 이상이고 $\sigma_U + \sigma_V = 1$, $\operatorname{supp} \sigma_U \subseteq U$, $\operatorname{supp} \sigma_V \subseteq V$를 만족한다고 하자. 그런 쌍은 [[smooth-partition-of-unity-on-a-manifold|다양체의 매끄러운 단위분할]]의 (2)의 (ii)에 의해 있다. $w \in \Omega^k(W)$이면 $\sigma_Vw$를 $U - W$에서 $0$으로 늘린 것은 $U$ 위의 형식이고, $\sigma_Uw$를 $V - W$에서 $0$으로 늘린 것은 $V$ 위의 형식이다.

다음이 성립한다. $k$는 정수이다.

1. (형식의 짧은 완전열) $r$와 $s$는 $d$와 바뀌고
   $$
   \begin{aligned}
   0 &\to \Omega^k(M) \xrightarrow{\ r\ } \Omega^k(U) \oplus \Omega^k(V) \\
   &\xrightarrow{\ s\ } \Omega^k(W) \to 0
   \end{aligned}
   $$
   은 완전하다. $w \in \Omega^k(W)$이면 $s(\sigma_Vw, -\sigma_Uw) = w$이다.
2. (연결 준동형) 다음을 만족하는 선형사상 $\delta : H^k(W) \to H^{k+1}(M)$이 꼭 하나 있다. $w \in \Omega^k(W)$가 닫힌 형식이고 $a \in \Omega^k(U)$, $b \in \Omega^k(V)$가 $a|_W - b|_W = w$를 만족하면, $U$에서 $da$이고 $V$에서 $db$인 형식 $\tau \in \Omega^{k+1}(M)$이 있고 $\tau$는 닫힌 형식이며 $\delta[w] = [\tau]$이다.
   - (i) 특히 $\delta[w]$는 $U$에서 $d(\sigma_Vw)$, $V$에서 $-d(\sigma_Uw)$인 형식의 류이다. 이 형식은 $W$에서 $d\sigma_V \wedge w$이고 $M - W$에서 $0$이다.
   - (ii) 그 류는 $\sigma_U$, $\sigma_V$에 따르지 않는다.
3. (긴 완전열) 다음 열은 모든 자리에서 완전하다.
   $$
   \begin{aligned}
   \cdots &\to H^k(M) \\
   &\xrightarrow{\ r\ } H^k(U) \oplus H^k(V) \\
   &\xrightarrow{\ s\ } H^k(W) \\
   &\xrightarrow{\ \delta\ } H^{k+1}(M) \to \cdots
   \end{aligned}
   $$
   $k < 0$인 자리는 모두 $0$이므로 $r : H^0(M) \to H^0(U) \oplus H^0(V)$는 단사이다.
4. (자연성) $F : M' \to M$이 매끄럽고 $U' = F^{-1}(U)$, $V' = F^{-1}(V)$, $W' = F^{-1}(W)$라 하자. $(M', U', V')$의 연결 준동형을 $\delta'$이라 하면 모든 $c \in H^k(W)$에서
   $$
   F^*(\delta c) = \delta'\bigl((F|_{W'})^*c\bigr)
   $$
   이다.
5. (순서를 바꿀 때) 순서쌍 $(V, U)$의 연결 준동형은 $-\delta$이다.
6. (곱) $c \in H^k(W)$이고 $e \in H^l(M)$이면 $\delta(c \wedge e|_W) = \delta c \wedge e$이다.
7. (차원)
   - (i) $H^k(U)$, $H^k(V)$, $H^{k-1}(W)$가 유한차원이면 $H^k(M)$도 유한차원이다.
   - (ii) $U$, $V$, $W$의 모든 차수의 코호몰로지가 유한차원이면 $M$도 그렇고, $\chi(X) = \sum_k (-1)^k \dim H^k(X)$로 쓸 때 $\chi(M) = \chi(U) + \chi(V) - \chi(W)$이다.
:::

:::english
Let $M = U \cup V$ with $U$, $V$ open and $W = U \cap V$. Put $r(\omega) = (\omega|_U, \omega|_V)$ and $s(a, b) = a|_W - b|_W$, and let $\sigma_U + \sigma_V = 1$ be a partition of unity with $\operatorname{supp}\sigma_U \subseteq U$ and $\operatorname{supp}\sigma_V \subseteq V$.

1. (Forms) $0 \to \Omega^k(M) \to \Omega^k(U) \oplus \Omega^k(V) \to \Omega^k(W) \to 0$ is exact and compatible with $d$, and $s(\sigma_Vw, -\sigma_Uw) = w$.
2. (Connecting homomorphism) There is a unique linear $\delta : H^k(W) \to H^{k+1}(M)$ such that, whenever $w$ is closed and $w = a|_W - b|_W$, $\delta[w]$ is the class of the form equal to $da$ on $U$ and $db$ on $V$. In particular $\delta[w]$ is represented by the form equal to $d\sigma_V \wedge w$ on $W$ and $0$ elsewhere, for any choice of $\sigma_U$, $\sigma_V$.
3. (Long exact sequence) $\cdots \to H^k(M) \to H^k(U) \oplus H^k(V) \to H^k(W) \to H^{k+1}(M) \to \cdots$ is exact.
4. (Naturality) If $F : M' \to M$ is smooth and $\delta'$ belongs to the preimages of $U$, $V$, then $F^* \circ \delta = \delta' \circ (F|_{W'})^*$.
5. (Order) Exchanging $U$ and $V$ replaces $\delta$ by $-\delta$.
6. (Product) $\delta(c \wedge e|_W) = \delta c \wedge e$ for $c \in H^k(W)$ and $e \in H^l(M)$.
7. (Dimension) If $H^k(U)$, $H^k(V)$ and $H^{k-1}(W)$ are finite-dimensional, so is $H^k(M)$. If all cohomology of $U$, $V$, $W$ is finite-dimensional, then $\chi(M) = \chi(U) + \chi(V) - \chi(W)$ for the alternating sums of dimensions.
:::

## 직관

$M$ 위의 형식을 준다는 것은 $U$ 위의 형식과 $V$ 위의 형식을 겹친 곳에서 같게 주는 것입니다. 이 말이 (1)의 짧은 완전열의 왼쪽 반입니다. 오른쪽 반은 겹친 곳의 아무 형식이나 $U$의 것과 $V$의 것의 차이로 적을 수 있다는 말이고, 여기에 단위분할이 쓰입니다. $W$ 위의 형식은 $W$의 가장자리로 가며 커질 수 있어서 그대로는 $U$로 늘릴 수 없습니다. $\sigma_V$를 곱하면 $U$ 안에서 $W$를 벗어나기 전에 $0$이 됩니다.

$\sigma$의 아래첨자가 엇갈리는 것을 눈여겨보십시오. $U$로 늘리려면 $U - W$, 곧 $V$가 아닌 곳에서 사라져야 하므로 $V$의 함수 $\sigma_V$를 곱합니다.

연결 준동형은 두 조각에서 따로 완전하지만 맞춰지지 않는 형식을 잡아냅니다. $\tau$는 $U$에서도 $V$에서도 완전 형식입니다. 두 원시형식의 차이가 $w$이고, 이 차이를 $U$와 $V$의 닫힌 형식으로 없앨 수 없을 때 $\tau$는 $M$ 전체에서 완전하지 않습니다.

## 증명

:::idea
형식의 짧은 완전열을 만들고 사슬 복합체의 긴 완전열을 인용한다. 연결 준동형의 식은 그 항목의 연결 쌍을 단위분할로 적은 것이다.
:::

:::hint
$w = \sigma_Vw + \sigma_Uw$이다. 이것을 $U$ 위의 형식과 $V$ 위의 형식의 차이로 읽으려면 부호를 어떻게 붙여야 하는가?
:::

:::hint
$w$가 닫힌 형식이면 $W$에서 $d(\sigma_Vw) = d\sigma_V \wedge w$이다. $\sigma_U = 1 - \sigma_V$이므로 $-d(\sigma_Uw)$는 무엇인가?
:::

:::proof
**(1).** 제한은 $d$와 바뀌므로 $r$와 $s$도 그렇다. $\sigma_V|_U \in C^\infty(U)$의 받침은 $U \cap \operatorname{supp}\sigma_V \subseteq W$이므로 다양체 위의 미분형식의 (6)의 (ii)에 의해 $\sigma_Vw$를 $U$ 위의 형식으로 늘릴 수 있다. $\sigma_Uw$를 $V$로 늘리는 것도 같은 까닭이다. $W$에서 $\sigma_Vw - (-\sigma_Uw) = w$이므로 $s$는 전사이다. $\{U, V\}$가 $M$의 덮개이므로 $r$는 단사이고, $a|_W = b|_W$이면 같은 항목의 (6)의 (i)에 의해 $r(\omega) = (a, b)$인 $\omega$가 있다. $s \circ r = 0$이므로 $\operatorname{Ran} r = \operatorname{Ker} s$이다.

**(2), (3).** (1)에 의해 $C(M)$, $C(U) \oplus C(V)$, $C(W)$는 [[short-exact-sequence-of-chain-complexes|사슬 복합체의 짧은 완전열]]을 이룬다. 가운데의 호몰로지는 [[chain-complex|사슬 복합체]]의 (5)의 (ii)에 의해 $H^k(U) \oplus H^k(V)$로 보고, 그때 유도 사상이 류 위의 $r$와 $s$인 것은 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 (7)이다. [[long-exact-homology-sequence|긴 완전열과 연결 준동형]]을 차수 $p = -k$에 쓴다. 그 항목의 연결 쌍은 $s(a, b) = w$인 $(a, b)$와 $r(\tau) = (da, db)$인 $\tau$의 쌍이므로, 그 항목의 (1)이 $\delta$를 주고 (2)–(4)가 긴 완전열을 준다. 모든 $w$에 이런 $a$, $b$가 있으므로 $\delta$는 하나뿐이다.

(i)은 $a = \sigma_Vw$, $b = -\sigma_Uw$로 둔 것이다. $W$에서 $dw = 0$이므로 $d(\sigma_Vw) = d\sigma_V \wedge w$이다. $\sigma_Vw$는 $U - \operatorname{supp}\sigma_V$에서 $0$이므로 그 외미분은 $U - W$에서 $0$이고, $V - W$에서도 같은 까닭으로 $0$이다. (ii)는 어떤 $a$, $b$를 써도 류가 같다는 것에 들어 있다.

**(4).** $w$, $a$, $b$, $\tau$가 (2)와 같다고 하자. $a' = (F|_{U'})^*a$, $b' = (F|_{V'})^*b$이면 $W'$에서 $a' - b' = (F|_{W'})^*w$이고, $F^*\tau$는 $U'$에서 $da'$, $V'$에서 $db'$이다. (2)를 $M'$에 쓰면 $\delta'[(F|_{W'})^*w] = [F^*\tau] = F^*\delta[w]$이다.

**(5).** $a|_W - b|_W = w$이면 $(-b)|_W - (-a)|_W = w$이다. 순서쌍 $(V, U)$에 대하여 $V$의 형식 $-b$와 $U$의 형식 $-a$를 쓰면 (2)의 형식은 $V$에서 $-db$, $U$에서 $-da$이므로 $-\tau$이다.

**(6).** $w$가 $c$를, $\eta$가 $e$를 나타낸다고 하자. $a$, $b$, $\tau$가 (2)와 같으면 $W$에서 $w \wedge \eta = a \wedge \eta - b \wedge \eta$이고, $d\eta = 0$이므로 $U$에서 $d(a \wedge \eta) = da \wedge \eta$, $V$에서 $d(b \wedge \eta) = db \wedge \eta$이다. 그러므로 $\delta[w \wedge \eta|_W] = [\tau \wedge \eta]$이다.

**(7).** (i) $H^{k-1}(W) \xrightarrow{\delta} H^k(M) \xrightarrow{r} H^k(U) \oplus H^k(V)$가 가운데에서 완전하므로 $r$의 핵은 유한차원 공간의 상이고, $r$의 상은 유한차원 공간의 [[dimension-of-subspace|부분공간]]이므로 둘 다 유한차원이다. 핵의 기저와, $r$로 보내면 상의 기저가 되는 유한 개의 원소를 모으면 $H^k(M)$을 생성한다.

(ii) $k < 0$이거나 $k > \dim M$이면 모든 자리가 $0$이므로 열은 유한하다. 유한차원인 것은 (i)이다. $r$, $s$, $\delta$의 $k$차에서의 상의 차원을 $u_k$, $v_k$, $w_k$라 하자. [[rank-nullity-theorem|차원 정리]]와 완전성에 의해
$$
\begin{aligned}
&\dim H^k(M) = w_{k-1} + u_k, \\
&\dim H^k(U) + \dim H^k(V) \\
&\quad = u_k + v_k, \\
&\dim H^k(W) = v_k + w_k
\end{aligned}
$$
이다. $(-1)^k$을 곱해 더하면 $\chi(M) - \chi(U) - \chi(V) + \chi(W)$는 $\sum_k (-1)^k(w_{k-1} + w_k)$이고, 이것은 $0$이다.
:::

## 예시와 반례

:::example[각 형식이 연결 준동형에서 나온다]
$M = \mathbb{R}^2 - \{0\}$을 [[star-shaped-open-set-in-rn|잘린 평면]] $H = \mathbb{R}^2 - \{(a, 0) : a \le 0\}$과 $H' = \mathbb{R}^2 - \{(a, 0) : a \ge 0\}$으로 나눕니다. 둘은 별 모양이므로 $k \ge 1$인 코호몰로지가 $0$이고, $H \cap H'$은 위 반평면과 아래 반평면입니다. 완전열은
$$
\begin{aligned}
0 &\to H^0(M) \to \mathbb{R}^2 \\
&\to \mathbb{R}^2 \to H^1(M) \to 0
\end{aligned}
$$
이 되어 $\dim H^1(M) = 1 - 2 + 2 = 1$이고 $H^2(M) = \{0\}$입니다. $H$에서 값이 $-\pi$와 $\pi$ 사이인 각과 $H'$에서 값이 $0$과 $2\pi$ 사이인 각을 $a$, $b$로 잡으면 차이 $a - b$는 위 반평면에서 $0$, 아래 반평면에서 $-2\pi$인 국소 상수 함수이고, $da$와 $db$를 붙인 것은 [[angle-form-is-not-exact|각 형식]] $\vartheta$입니다. 그러므로 $[\vartheta]$는 이 국소 상수 함수의 $\delta$입니다.
:::

:::example[경계가 되는 경우]
$W = \emptyset$이면 $H^k(W) = \{0\}$이므로 $r$는 동형사상이고, 서로소 합집합의 코호몰로지가 직합이라는 것과 같습니다. $U = M$이면 $W = V$이고 모든 $(0, -c)$가 $s$로 $c$에 가므로 $s$는 전사이고 $\delta = 0$입니다.
:::

:::counterexample[조각의 차원만으로는 모자라는 경우]
$D_1$, $D_2$가 평면의 서로 만나지 않는 열린 원판이고 $M = U = V = D_1 \cup D_2$이면 $U$, $V$, $W$의 $H^0$은 모두 $2$차원이고 나머지는 $0$이며, $H^1(M) = \{0\}$입니다. 이번에는 $\mathbb{R}^2 - \{0\}$과 $D_1$, $D_2$의 서로소 합집합을 $M$이라 하고 $U = H \cup D_1$, $V = H' \cup D_2$로 나눕니다. $W = H \cap H'$이므로 세 조각의 차원은 앞과 같습니다. 그러나 [[de-rham-cohomology|드람 코호몰로지]]의 (5)에 의해 $H^1(M)$은 $1$차원입니다. 조각의 차원이 같아도 사상 $s$의 상이 달라서 답이 달라집니다.
:::

## 확인 질문

:::check[$\sigma_V$ 대신 $\sigma_U$를 곱한 $\sigma_Uw$를 $U$로 늘리려 하면 무엇이 잘못되는가?]
$\sigma_U$의 받침은 $U$에 들 뿐 $W$에 든다는 보장이 없습니다. $U - W$의 점 가까이에서 $\sigma_U = 1$이고 거기에서 $w$가 얼마든지 커질 수 있으므로 $0$으로 늘린 것이 연속이 아닐 수 있습니다.
:::

:::check[$H^k(U) = H^k(V) = \{0\}$이고 $H^{k+1}(U) = H^{k+1}(V) = \{0\}$이면 $\delta : H^k(W) \to H^{k+1}(M)$은 어떤 사상인가?]
동형사상입니다. (3)에서 $\delta$의 양옆이 모두 $0$입니다.
:::
