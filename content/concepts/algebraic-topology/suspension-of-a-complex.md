---
title: 현수
title_en: Suspension of a Simplicial Complex
aliases: [복합체의 현수, 단체 복합체의 현수, suspension]
kind: theorem
field: algebraic-topology
msc: ["55U10", "55N10"]
level: undergrad
summary: "빈 복합체가 아닌 단체 복합체 K 와 K 의 꼭짓점이 아닌 서로 다른 두 정수 w₀, w₁ 에 대하여, 두 뿔 Cone_{w₀}(K) 와 Cone_{w₁}(K) 의 합집합을 K 의 현수 Susp_{w₀,w₁}(K) 라 한다. 두 뿔의 교집합은 K 이고 뿔은 비순환이므로, 마이어–비토리스 완전열의 연결 준동형이 동형사상이 되어 모든 정수 p 에서 축약 호몰로지가 H̃_p(Susp_{w₀,w₁}(K)) ≅ H̃_{p−1}(K) 이다. 현수는 연결된 복합체이고, H₁ 은 K 의 H̃₀ 과 동형이다."
requires: [abstract-simplicial-complex, subcomplex-and-skeleton, graph-of-a-simplicial-complex, simplicial-complex-examples, module, module-homomorphism, direct-sum-of-modules, chain-group, boundary-map, cycles-and-boundaries, simplicial-homology, augmentation-and-reduced-homology, cone-is-acyclic, homology-of-small-complexes, homology-of-simplex-and-its-boundary, homology-of-a-graph, mayer-vietoris-sequence]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.2.2 Mayer-Vietoris Sequences 소절, Definition 4.2.2, Theorem 4.2.4, p. 72 (postol.txt:3665–3681), 증명 p. 73 (postol.txt:3684–3689); 2.4.3 Quotient Spaces 소절, p. 18 (postol.txt:1096–1103); 9.7.3 Freudenthal’s Suspension Theorem 소절, p. 211 (postol.txt:10548–10553)"
    checked: original
    note: "출처 Definition 4.2.2 는 복합체 K 의 두 뿔 w0 ∗ K, w1 ∗ K 로서 다면체가 |K| 에서 만나는 것을 잡아 S(K) = (w0 ∗ K) ∪ (w1 ∗ K) 를 K 의 현수라 한다(3670–3671). 바로 앞 문단에서 뿔 w ∗ K 를 K 에 없는 점 w 와 K 의 단체 [v0, …, vp] 마다 [w, v0, …, vp] 를 더한 것으로 설명하고 뿔은 비순환이라 적는다(3665–3668). Theorem 4.2.4 는 '복합체 K' 에 대하여 모든 p 에서 동형 H̃p(S(K)) → H̃p−1(K) 가 있다고 진술한다(3679–3681). K 가 비어 있지 않다는 조건은 진술에 없다. 증명은 K0 = w0 ∗ K, K1 = w1 ∗ K 로 두어 S(K) = K0 ∪ K1, K0 ∩ K1 = K 라 하고, 축약 호몰로지의 마이어–비토리스 완전열을 적은 뒤 뿔이 비순환이므로 양 끝 항이 영이라 가운데 사상이 동형이라고 마친다(3684–3689). 출처가 같은 4.2.2 소절에서 적는 축약판 마이어–비토리스 완전열은 A = K0 ∩ K1 이 비어 있지 않을 때의 것이다(3623). 이 항목은 K ≠ ∅ 일 때만 현수를 두고, 반례 '$K$가 빈 복합체이면 두 뿔의 합집합은 연결되지 않는다' 에서 K = ∅ 인 경우를 따로 본다. 출처의 '다면체가 |K| 에서 만난다' 는 조건은 이 항목에서 w0 ≠ w1 이 K 의 꼭짓점이 아니라는 조건이 맡는다. 2.4.3 소절은 공간의 현수 SX 를 X × I 에서 (x, 0) 들과 (x, 1) 들을 각각 한 점으로 모은 것으로 정의하고, 현수가 구의 차원을 하나 올린다고 적는다(1096–1103). 4.2.2 소절의 3673–3677 도 현수가 구의 차원을 하나 올리고 구의 현수의 p차 호몰로지가 원래 구의 p − 1 차 호몰로지와 같다고 적는다. 예시 '점 둘의 현수: 정사각형의 둘레 모양' 과 확인 질문 '삼각형의 둘레의 현수, 그리고 점 둘에 현수를 두 번 한 것의 호몰로지는?' 은 이 말을 단체 복합체의 0차원 구와 1차원 구 모양에서 계산한 것과 같은 발상이다. 9.7.3 소절은 뿔이 비순환이라 모든 축약 호몰로지 군이 영이라는 것을 되새기고, 현수 SX 를 X 의 각 점을 두 점 x0, x1 에 잇는 것으로 설명하며 n ≥ 0 이면 S(Sⁿ) 이 Sⁿ⁺¹ 과 같다고 적는다(10548–10553)."
proof: full
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처 Thm 4.2.4 에 K 가 비지 않는다는 가정이 없다는 것을 원문으로 확인하고 마이어–비토리스 번호의 쓰임을 대조"
---

:::statement
단체 복합체, $V(K)$, $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체와 두 복합체의 합집합·교집합은 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이며, 연결된 복합체는 [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 것이다. 뿔 $\operatorname{Cone}_w(K)$는 [[simplicial-complex-examples|단체 복합체의 예]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, 영가군은 그 항목의 것, 동형사상과 $\cong$은 [[module-homomorphism|가군 준동형과 동형사상]]의 것이다. $H_p(K; R)$는 [[simplicial-homology|단체 호몰로지]]의 것, $\tilde{H}_p(K; R)$와 비순환은 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 것이다. $\delta_p$와 $\tilde{\delta}_1$은 [[mayer-vietoris-sequence|마이어–비토리스 완전열]]의 것이다.

**현수.** $K$가 빈 복합체가 아닌 단체 복합체이고, $w_0$, $w_1$이 $w_0 \ne w_1$인 정수로서 둘 다 $V(K)$의 원소가 아니라 하자. 두 뿔의 합집합
$$
\begin{aligned}
&\operatorname{Susp}_{w_0, w_1}(K) \\
&\quad = \operatorname{Cone}_{w_0}(K) \cup \operatorname{Cone}_{w_1}(K)
\end{aligned}
$$
를 꼭짓점 $w_0$, $w_1$에 의한 $K$의 **현수**(suspension)라 한다. 빈 복합체에는 현수를 두지 않는다.

다음이 성립한다. 아래에서 $K$, $w_0$, $w_1$은 위와 같고 $S = \operatorname{Susp}_{w_0, w_1}(K)$로 쓴다.

1. (복합체) $\operatorname{Cone}_{w_0}(K)$와 $\operatorname{Cone}_{w_1}(K)$는 $S$의 부분 복합체이고 $S$는 단체 복합체이며
   $$
   V(S) = V(K) \cup \{w_0, w_1\}
   $$
   이다. 또
   $$
   \operatorname{Cone}_{w_0}(K) \cap \operatorname{Cone}_{w_1}(K) = K
   $$
   이고 $K$는 $S$의 부분 복합체이다. $S$의 어느 단체도 $w_0$과 $w_1$을 함께 원소로 갖지 않는다.
2. (호몰로지) $\delta_p$와 $\tilde{\delta}_1$을 $K_1 = \operatorname{Cone}_{w_0}(K)$, $K_2 = \operatorname{Cone}_{w_1}(K)$에 대한 마이어–비토리스 완전열의 것이라 하자. (1)에 의해 그 항목의 $A$는 $K$이다.
   - (i) $p \ge 2$인 모든 정수 $p$에서 $\delta_p : H_p(S; R) \to H_{p-1}(K; R)$는 동형사상이다.
   - (ii) $\tilde{\delta}_1 : H_1(S; R) \to \tilde{H}_0(K; R)$는 동형사상이다.
   - (iii) $\tilde{H}_0(S; R)$는 영가군이고 $S$는 연결된 복합체이며, $H_0(S; R) \cong R$이다.
   - (iv) 따라서 모든 정수 $p$에서
     $$
     \tilde{H}_p(S; R) \cong \tilde{H}_{p-1}(K; R)
     $$
     이다.
:::

:::english
Let $R$ be a commutative ring with unity in the sense of the entry on modules. Simplicial complexes, $V(K)$, $K^{(p)}$, subcomplexes, unions and intersections of complexes, connected complexes and cones $\operatorname{Cone}_w(K)$ are those of the corresponding entries. Zero modules, isomorphisms, $\cong$, $H_p(K; R)$, $\tilde{H}_p(K; R)$ and acyclicity are those of the corresponding entries, and $\delta_p$, $\tilde{\delta}_1$ are those of the entry on the Mayer–Vietoris sequence.

**Suspension.** Let $K$ be a nonempty simplicial complex and let $w_0 \ne w_1$ be integers, neither of which lies in $V(K)$. The union of the two cones
$$
\begin{aligned}
&\operatorname{Susp}_{w_0, w_1}(K) \\
&\quad = \operatorname{Cone}_{w_0}(K) \cup \operatorname{Cone}_{w_1}(K)
\end{aligned}
$$
is called the **suspension** of $K$ by the vertices $w_0$, $w_1$. No suspension is defined for the empty complex.

Then the following hold, where $K$, $w_0$, $w_1$ are as above and $S = \operatorname{Susp}_{w_0, w_1}(K)$.

1. (Complex) $\operatorname{Cone}_{w_0}(K)$ and $\operatorname{Cone}_{w_1}(K)$ are subcomplexes of $S$, $S$ is a simplicial complex, and
   $$
   V(S) = V(K) \cup \{w_0, w_1\}.
   $$
   Also
   $$
   \operatorname{Cone}_{w_0}(K) \cap \operatorname{Cone}_{w_1}(K) = K,
   $$
   and $K$ is a subcomplex of $S$. No simplex of $S$ contains both $w_0$ and $w_1$.
2. (Homology) Let $\delta_p$ and $\tilde{\delta}_1$ be those of the Mayer–Vietoris sequence of $K_1 = \operatorname{Cone}_{w_0}(K)$, $K_2 = \operatorname{Cone}_{w_1}(K)$; by (1) the $A$ of that entry is $K$.
   - (i) For every integer $p \ge 2$, $\delta_p : H_p(S; R) \to H_{p-1}(K; R)$ is an isomorphism.
   - (ii) $\tilde{\delta}_1 : H_1(S; R) \to \tilde{H}_0(K; R)$ is an isomorphism.
   - (iii) $\tilde{H}_0(S; R)$ is the zero module, $S$ is a connected complex, and $H_0(S; R) \cong R$.
   - (iv) Hence for every integer $p$,
     $$
     \tilde{H}_p(S; R) \cong \tilde{H}_{p-1}(K; R).
     $$
:::

## 직관

뿔은 복합체의 "구멍을 막는" 것이어서 축약 호몰로지가 모두 영가군입니다([[cone-is-acyclic|뿔 연산자와 뿔의 비순환성]]). 현수는 $K$ 위에 뿔을 위아래로 하나씩 씌운 것입니다. 두 뿔은 각각 비순환이므로, 마이어–비토리스 완전열에서 $S$의 호몰로지는 겹치는 부분 $K$의 호몰로지로만 정해지고, 연결 준동형이 차원을 하나 내립니다((2)). 예컨대 점 둘의 현수는 정사각형의 둘레 모양이고 $H_1$이 $R$이며, 삼각형의 둘레의 현수는 $H_2$가 $R$인 복합체입니다(아래 예시와 확인 질문).

차원 $1$과 $0$에서는 축약 호몰로지가 나옵니다. $K$의 연결 성분이 $n$개이면 두 뿔의 꼭짓점을 거쳐 성분 사이를 오가는 고리가 생기는데, 이 고리들이 만드는 $H_1(S)$는 성분의 개수 $n$이 아니라 $n - 1$개의 $R$입니다. 이것이 $\tilde{H}_0(K) \cong R^{n-1}$과 맞습니다((2)의 (ii)). 그리고 $S$의 모든 꼭짓점은 $w_0$과 변으로 이어지거나 $w_0$ 자신이거나 $w_1$이고, $w_1$도 $K$의 꼭짓점을 거쳐 $w_0$에 이어지므로 $S$는 연결되어 있습니다((2)의 (iii)).

$K$가 빈 복합체이면 두 뿔은 점 하나씩이고 그 합집합은 점 둘이 되어 연결되지 않습니다. 이 경우를 진술에서 뺐습니다(아래 반례).

## 증명

:::idea
두 뿔 $\operatorname{Cone}_{w_0}(K)$, $\operatorname{Cone}_{w_1}(K)$의 교집합이 $K$라는 것은, $w_0$을 원소로 갖는 단체가 $\operatorname{Cone}_{w_1}(K)$에 들 수 없다는 데서 나온다($w_0$은 그 뿔의 꼭짓점이 아니다). 그다음 두 뿔이 비순환이므로 마이어–비토리스 완전열의 (4)와 (5)에서 두 뿔의 호몰로지 자리가 모두 영가군이 되고, 연결 준동형이 동형사상이 된다.
:::

:::hint
$p \ge 2$이면 $H_p$와 $H_{p-1}$이 모두 차원 $1$ 이상이므로 마이어–비토리스 완전열의 (5)의 (iv)를 쓴다. $p = 1$이면 같은 항목의 (4)의 (iv), $\tilde{H}_0(S)$는 같은 항목의 (4)의 (ii)의 끝 "$\to 0$"에서 나온다.
:::

:::proof
$N_0 = \operatorname{Cone}_{w_0}(K)$, $N_1 = \operatorname{Cone}_{w_1}(K)$로 쓴다.

**1의 증명.** [[simplicial-complex-examples|단체 복합체의 예]]의 (4)의 (i)에 의해 $N_0$, $N_1$은 단체 복합체이고 $V(N_i) = V(K) \cup \{w_i\}$이며, $K$는 $N_0$의 부분 복합체이다. [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (2)에 의해 $S = N_0 \cup N_1$은 단체 복합체이고 $N_0$, $N_1$은 $S$의 부분 복합체이며
$$
\begin{aligned}
V(S) &= V(N_0) \cup V(N_1) \\
&= V(K) \cup \{w_0, w_1\}
\end{aligned}
$$
이다. 같은 항목의 (1)의 (iii)에 의해 $K$는 $S$의 부분 복합체이다.

$N_0 \cap N_1 = K$를 보이자. $K \subseteq N_0$이고 $K \subseteq N_1$이므로 $K \subseteq N_0 \cap N_1$이다. 거꾸로 $\tau \in N_0 \cap N_1$이라 하자. $w_0 \in \tau$라면, [[abstract-simplicial-complex|단체 복합체]]의 조건 (ii)에 의해 $\{w_0\} \in N_1$이므로 $w_0 \in V(N_1) = V(K) \cup \{w_1\}$이다. 그런데 $w_0 \notin V(K)$이고 $w_0 \ne w_1$이므로 이것은 거짓이다. 따라서 $w_0 \notin \tau$이고, 단체 복합체의 예의 (4)의 (ii)에 의해 $N_0$의 단체 가운데 $w_0$을 원소로 갖지 않는 것은 정확히 $K$의 단체이므로 $\tau \in K$이다.

$S$의 단체 $\tau$가 $w_0$과 $w_1$을 함께 원소로 갖는다고 하자. $\tau \in N_0$이면 $\{w_1\} \in N_0$이므로 $w_1 \in V(N_0) = V(K) \cup \{w_0\}$인데, $w_1 \notin V(K)$이고 $w_1 \ne w_0$이므로 거짓이다. $\tau \in N_1$이면 같은 논리로 $w_0 \in V(N_1)$이 되어 거짓이다. 따라서 그런 단체는 없다.

**2의 증명.** [[cone-is-acyclic|뿔 연산자와 뿔의 비순환성]]의 (4)에 의해 $N_0$, $N_1$은 $R$ 계수로 비순환이다. 곧 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 정의에 의해, $i = 0, 1$과 모든 정수 $q$에서 $\tilde{H}_q(N_i; R)$는 영가군이다. 특히 $q \ne 0$이면 $H_q(N_i; R)$가 영가군이고 $\tilde{H}_0(N_i; R)$도 영가군이다. (1)에 의해 $N_0 \cup N_1 = S$이고 $N_0 \cap N_1 = K$이며, $K$는 빈 복합체가 아니다.

(i) $p \ge 2$이면 $p$와 $p - 1$은 모두 $1$ 이상이므로 $H_p(N_i; R)$와 $H_{p-1}(N_i; R)$($i = 0, 1$)는 모두 영가군이다. [[mayer-vietoris-sequence|마이어–비토리스 완전열]]의 (5)의 (iv)에 의해 $\delta_p$는 동형사상이다.

(ii) $A = K$는 빈 복합체가 아니고 $H_1(N_i; R)$와 $\tilde{H}_0(N_i; R)$($i = 0, 1$)는 모두 영가군이므로, 마이어–비토리스 완전열의 (4)의 (iv)에 의해 $\tilde{\delta}_1$은 동형사상이다.

(iii) 마이어–비토리스 완전열의 (4)의 (ii)에 의해 $\tilde{\nu}_0 : \tilde{H}_0(N_0; R) \oplus \tilde{H}_0(N_1; R) \to \tilde{H}_0(S; R)$는 전사이다. 정의역은 영가군 둘의 직합이므로 [[direct-sum-of-modules|가군의 유한 직합]]의 (1)에 의해 그 원소는 영원뿐이고, $R$-준동형 $\tilde{\nu}_0$은 영원을 영원으로 보내므로 $\tilde{H}_0(S; R)$의 원소도 영원뿐이다. 곧 $\tilde{H}_0(S; R)$는 영가군이다. $S$는 $K$를 품으므로 빈 복합체가 아니고, 첨가 사상과 축약 호몰로지의 (3)에 의해 $S$는 연결된 복합체이다. 같은 항목의 (2)에서 $v = w_0$으로 두면 $H_0(S; R)$는 부분가군 $\tilde{H}_0(S; R) = \{0\}$과 $\operatorname{Ran} \varphi_v$의 내부 직합이므로 $H_0(S; R) = \operatorname{Ran} \varphi_v$이고, $\varphi_v : R \to H_0(S; R)$는 단사이므로 동형사상이다. 따라서 $H_0(S; R) \cong R$이다.

(iv) $p$를 정수라 하자.
- $p \le -1$이면 $\tilde{H}_p(S; R) = H_p(S; R)$이고 $\tilde{H}_{p-1}(K; R) = H_{p-1}(K; R)$이며, [[simplicial-homology|단체 호몰로지]]의 (3)에 의해 둘 다 영가군이다.
- $p = 0$이면 (iii)에 의해 $\tilde{H}_0(S; R)$는 영가군이고, $\tilde{H}_{-1}(K; R) = H_{-1}(K; R)$도 단체 호몰로지의 (3)에 의해 영가군이다.
- $p = 1$이면 $\tilde{H}_1(S; R) = H_1(S; R)$이므로 (ii)의 $\tilde{\delta}_1$이 동형사상이다.
- $p \ge 2$이면 $p \ne 0$이고 $p - 1 \ne 0$이므로 $\tilde{H}_p(S; R) = H_p(S; R)$, $\tilde{H}_{p-1}(K; R) = H_{p-1}(K; R)$이고, (i)의 $\delta_p$가 동형사상이다.

두 영가군 사이에서는 영원을 영원으로 보내는 함수가 동형사상이므로([[module-homomorphism|가군 준동형과 동형사상]]) 어느 경우에나 $\tilde{H}_p(S; R) \cong \tilde{H}_{p-1}(K; R)$이다.
:::

## 예시와 반례

:::example[점 둘의 현수: 정사각형의 둘레 모양]
$K = \{\{0\}, \{1\}\}$이라 하자. 이것은 $\{0, 1\}$ 위의 단체의 둘레이고 연결 성분이 둘이다. $w_0 = 2$, $w_1 = 3$으로 두면
$$
\begin{aligned}
S = \{&\{0\}, \{1\}, \{2\}, \{3\}, \\
&\{0, 2\}, \{1, 2\}, \{0, 3\}, \{1, 3\}\}
\end{aligned}
$$
이다. $S$에는 $2$-단체가 없으므로 [[simplicial-complex-examples|단체 복합체의 예]]의 (3)의 (iii)에 의해 $S$는 꼭짓점 $4$개, 변 $4$개인 그래프의 복합체이고, 그 그래프는 순환 $0$–$2$–$1$–$3$–$0$을 이룬다. (2)의 (ii)에 의해 $H_1(S; R) \cong \tilde{H}_0(K; R)$이고, [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 (3)에 의해 $\tilde{H}_0(K; R) \cong R^{2-1} = R$이다. (2)의 (iii)에 의해 $S$는 연결된 복합체이므로 그 그래프의 연결 성분은 하나이고([[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 (4)의 (i)), [[homology-of-a-graph|그래프의 호몰로지]]의 (4)로도 $H_1(S; R) \cong R^{4-4+1} = R$이다.

연결 준동형을 마이어–비토리스 완전열의 (3)으로 계산해 보자.
$$
\begin{aligned}
z = {}& e_{\{0,2\}} - e_{\{1,2\}} \\
&+ e_{\{1,3\}} - e_{\{0,3\}}
\end{aligned}
$$
의 경계는
$$
\begin{aligned}
&(e_{\{2\}} - e_{\{0\}}) - (e_{\{2\}} - e_{\{1\}}) \\
&+ (e_{\{3\}} - e_{\{1\}}) - (e_{\{3\}} - e_{\{0\}}) = 0
\end{aligned}
$$
이므로 $z$는 $S$의 $1$-순환이다. $d = e_{\{0,2\}} - e_{\{1,2\}}$는 $\operatorname{Cone}_2(K)$의 사슬, $e = e_{\{1,3\}} - e_{\{0,3\}}$은 $\operatorname{Cone}_3(K)$의 사슬이고 그 합이 $z$이다. $d$의 경계는 $(e_{\{2\}} - e_{\{0\}}) - (e_{\{2\}} - e_{\{1\}}) = e_{\{1\}} - e_{\{0\}}$이므로
$$
\begin{aligned}
&\tilde{\delta}_1\bigl(z + B_1(S; R)\bigr) \\
&\quad = (e_{\{1\}} - e_{\{0\}}) + B_0(K; R)
\end{aligned}
$$
이다. 이것은 첨가 사상과 축약 호몰로지의 (3)에서 $C_0 = \{0\}$으로 둘 때 나오는 $\tilde{H}_0(K; R)$의 기저 원소이다. 고리 $z$가 두 점의 차이로 옮겨진다.
:::

:::counterexample[$K$가 빈 복합체이면 두 뿔의 합집합은 연결되지 않는다]
$K = \emptyset$이라 하자. [[simplicial-complex-examples|단체 복합체의 예]]의 (4)의 (iv)에 의해 $\operatorname{Cone}_{w_0}(\emptyset) = \{\{w_0\}\}$이고 $\operatorname{Cone}_{w_1}(\emptyset) = \{\{w_1\}\}$이므로, 두 뿔의 합집합은 점 둘로 이루어진 복합체 $\{\{w_0\}, \{w_1\}\}$이다. 이것은 $\{w_0, w_1\}$ 위의 단체의 둘레이므로 [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 (4)의 (ii)에 의해 연결된 복합체가 아니고, [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 (3)에 의해 그 $\tilde{H}_0$은 $R$와 동형이라 영가군이 아니다. 따라서 (2)의 (iii)은 $K = \emptyset$이면 성립하지 않는다. 또 빈 복합체에는 축약 호몰로지를 두지 않으므로 (2)의 (iv)의 오른쪽 $\tilde{H}_{-1}(\emptyset; R)$도 정해지지 않는다. 이 사이트가 현수를 빈 복합체가 아닌 $K$에만 두는 까닭이다.
:::

## 확인 질문

:::check[점 복합체의 현수는 무엇이고 호몰로지는 어떤가?]
$K = \{\{v\}\}$이면 $S = \operatorname{Susp}_{w_0, w_1}(K)$는 꼭짓점 $v$, $w_0$, $w_1$과 변 $\{v, w_0\}$, $\{v, w_1\}$로 이루어진, 변 둘을 이은 복합체이다. 점 복합체는 비순환이므로 $\tilde{H}_q(K; R)$가 모든 $q$에서 영가군이고, (2)의 (iv)에 의해 모든 $p$에서 $\tilde{H}_p(S; R)$도 영가군이다. $S$는 빈 복합체가 아니므로 $R$ 계수로 비순환이다.
:::

:::check[삼각형의 둘레의 현수, 그리고 점 둘에 현수를 두 번 한 것의 호몰로지는?]
$P$가 $\{0, 1, 2\}$ 위의 단체의 둘레이면 [[homology-of-simplex-and-its-boundary|단체의 둘레의 호몰로지]]의 (2)에 의해 $\tilde{H}_1(P; R) = H_1(P; R) \cong R$이고 다른 $\tilde{H}_q(P; R)$는 영가군이다. $q \notin \{0, 1\}$이면 같은 항목의 (2)의 (iii)에 의해, $q = 0$이면 $P$가 연결된 복합체이므로([[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 (4)의 (ii)) [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 (3)에 의해 그렇다. (2)의 (iv)에 의해 $S = \operatorname{Susp}_{3,4}(P)$는 $H_2(S; R) \cong R$이고 $H_1(S; R)$는 영가군이며 $H_0(S; R) \cong R$이다. 점 둘의 현수 $S'$(위 예시)은 연결된 복합체이고 $\tilde{H}_1(S'; R) \cong R$, 다른 $\tilde{H}_q(S'; R)$는 영가군이므로, $S'$의 현수 $S'' = \operatorname{Susp}_{4,5}(S')$도 $H_2(S''; R) \cong R$, $H_1(S''; R) = 0$, $H_0(S''; R) \cong R$이다. $S'$의 다른 $\tilde{H}_q$가 영가군인 것은 $\tilde{H}_q(S') \cong \tilde{H}_{q-1}(K)$에서 $K$의 $\tilde{H}$가 차원 $0$에서만 영가군이 아니기 때문이다.
:::
