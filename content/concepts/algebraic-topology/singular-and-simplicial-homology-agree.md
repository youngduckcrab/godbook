---
title: 단체 호몰로지와 특이 호몰로지의 일치
title_en: Agreement of Simplicial and Singular Homology
aliases: [단체 호몰로지와 특이 호몰로지의 비교, 단체 복합체의 특이 호몰로지, comparison of simplicial and singular homology, simplicial homology equals singular homology]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55N10"]
level: grad
summary: 단체 복합체의 단체마다 꼭짓점을 크기순으로 늘어놓은 아핀 단체를 주는 사슬 사상은 단체 호몰로지에서 실현의 특이 호몰로지로 가는 동형을 유도한다. 이 동형이 부분 복합체의 쌍에서도 성립하고, 연속함수가 유도하는 준동형과 기본군에서 오는 사상에 맞는다는 것을 증명한다.
requires: [module, abstract-simplicial-complex, subcomplex-and-skeleton, geometric-realization, chain-group, boundary-map, simplicial-homology, augmentation-and-reduced-homology, chain-map-of-a-simplicial-map, realization-of-a-simplicial-map, induced-homomorphism-of-a-continuous-map, singular-simplex-and-chain-complex, singular-homology, relative-singular-homology, long-exact-homology-sequence, edge-path-group-theorem, first-homology-as-abelianization, first-singular-homology-and-fundamental-group, singular-homology-of-balls-and-spheres, excision-theorem, five-lemma, cone-operator-on-convex-sets, simplicial-approximation, simplicial-approximation-theorem, simplicial-approximation-is-homotopic, subdivision-preserves-homology, homotopy-invariance-of-singular-homology, pasting-lemma, deformation-retraction, continuous-image-of-compact, compact-subset-of-hausdorff-is-closed, max-metric-and-product-topology, edge-path-group, six-vertex-projective-plane-complex]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "14 CW-complexes, 첫 문단, p. 37"
    checked: original
    note: "출처의 이 문단은 단체 복합체가 공간을 나타내는 한 방법이며, 만들 때 조합적인 고르기를 많이 해야 한다고 말한다. (2)와 (4)의 증명은 이 강의의 절제 정리와 앞 강의의 단체 근사를 써서 적었다."
  - ref: isabelle-hol-homology
    loc: "Simplices.thy:1017–1065"
    checked: original
    note: "출처는 아핀 단체로 이루어진 사슬을 simplicial chain 이라 부르고 세분을 만드는 데 쓴다. 이 이름이 단체 호몰로지의 기초로 쓰려는 것이 아니라고 그 자리에 적혀 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $p$는 정수이며 $K$는 [[abstract-simplicial-complex|단체 복합체]]이다. 꼭짓점 집합 $V(K)$와 $K^{(p)}$는 그 항목의 것이고, 부분 복합체는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이다. 실현 $X_K$, 점 $e_{K,v}$, $\operatorname{conv}_K \sigma$, $X_K(L)$은 [[geometric-realization|기하적 실현]]의 것이다. 단체 쪽의 사슬군 $C_p(K; R)$와 $e_\sigma$는 [[chain-group|사슬군]], 사슬 복합체 $C(K; R)$는 [[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]], $H_p(K; R)$는 [[simplicial-homology|단체 호몰로지]], $\varepsilon^K$와 $\tilde{H}_p(K; R)$는 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 것이다. 공간 쪽의 $C_p(X; R)$와 아핀 단체는 [[singular-simplex-and-chain-complex|특이 단체와 특이 사슬 복합체]], $H_p(X; R)$, $\tilde{H}_p(X; R)$, $f_*$는 [[singular-homology|특이 호몰로지]], $H_p(X, A; R)$는 [[relative-singular-homology|상대 특이 호몰로지]]의 것이다.

**비교 사상.** $p \ge 0$이고 $\sigma = \{u_0, \dots, u_p\} \in K^{(p)}$, $u_0 < \cdots < u_p$라 하자. 아핀 단체 $[e_{K,u_0}, \dots, e_{K,u_p}]$의 값은 $\operatorname{conv}_K \sigma \subseteq X_K$에 들므로 이것은 $X_K$의 특이 $p$-단체이다.
$$
\Lambda^K(e_\sigma) = [e_{K,u_0}, \dots, e_{K,u_p}]
$$
인 $R$-준동형을 $\Lambda^K : C_p(K; R) \to C_p(X_K; R)$로 쓰고 **비교 사상**(comparison map)이라 한다. $p < 0$이면 영 준동형으로 둔다.

다음이 성립한다.

1. (사슬 사상) $\Lambda^K$는 사슬 사상이고 $\varepsilon \circ \Lambda^K_0 = \varepsilon^K$이다. 따라서 준동형 $\Lambda^K_* : H_p(K; R) \to H_p(X_K; R)$를 유도하고, $K \ne \emptyset$이면 $\tilde{H}_p(K; R)$를 $\tilde{H}_p(X_K; R)$로 보낸다.
2. (일치) $\Lambda^K_* : H_p(K; R) \to H_p(X_K; R)$는 모든 $p$에서 동형사상이다. $K \ne \emptyset$이면 $\tilde{H}_p(K; R) \to \tilde{H}_p(X_K; R)$도 그렇다.
3. (부분 복합체의 쌍) $L$이 $K$의 부분 복합체이면 $\Lambda^K$는 $C_p(L; R)$를 $C_p(X_K(L); R)$로 보내고, 모든 $p$에서 동형사상
   $$
   \begin{aligned}
   &H_p\bigl(C(K; R)/C(L; R)\bigr) \\
   &\to H_p(X_K, X_K(L); R)
   \end{aligned}
   $$
   를 유도한다. 여기서 $C(L; R)$는 영으로 넓히기로 $C(K; R)$의 부분 사슬 복합체로 본다.
4. (자연성) $L$이 단체 복합체이고 $\varphi : X_K \to X_L$이 연속이면
   $$
   \varphi_* \circ \Lambda^K_* = \Lambda^L_* \circ H_p^{K,L}(\varphi)
   $$
   이다. $H_p^{K,L}(\varphi)$는 [[induced-homomorphism-of-a-continuous-map|연속함수가 유도하는 준동형]]의 것이다.
5. (기본군) $K$가 연결된 복합체이고 $v_0 \in V(K)$, $R = \mathbb{Z}$라 하자. $w$가 $K$의 [[edge-path-group|변 경로]]이고 $\lambda_w$가 [[edge-path-group-theorem|실현의 기본군과 변 경로군]]의 연속 경로, $c_w$가 [[first-homology-as-abelianization|기본군의 아벨화와 1차 호몰로지]]의 사슬이며 $\hat\lambda_w$가 $\lambda_w$가 주는 $1$-단체이면
   $$
   \hat\lambda_w - \Lambda^K(c_w) \in B_1(X_K)
   $$
   이다. 따라서 $v_0$에서의 닫힌 변 경로 $w$에서 $\Lambda^K_*(c_w + B_1(K))$는 [[first-singular-homology-and-fundamental-group|후레비치 사상]]의 값 $\chi([\lambda_w])$이다.
6. (삼각화된 공간) 위상공간 $Y$가 $X_K$와 위상동형이면 모든 $p$에서 $H_p(Y; R) \cong H_p(K; R)$이다. 특히 $p < 0$이거나 $K^{(p)} = \emptyset$이면 $H_p(Y; R)$는 영가군이다.
:::

:::english
Let $R$ be a commutative ring with identity, $p$ an integer and $K$ a simplicial complex.

**The comparison map.** Let $p \ge 0$ and $\sigma = \{u_0, \dots, u_p\} \in K^{(p)}$ with $u_0 < \cdots < u_p$. The affine simplex $[e_{K,u_0}, \dots, e_{K,u_p}]$ has its values in $\operatorname{conv}_K \sigma \subseteq X_K$, so it is a singular $p$-simplex of $X_K$. The $R$-homomorphism $\Lambda^K : C_p(K; R) \to C_p(X_K; R)$ with $\Lambda^K(e_\sigma) = [e_{K,u_0}, \dots, e_{K,u_p}]$ is called the **comparison map**; it is zero for $p < 0$.

The following hold.

1. (Chain map) $\Lambda^K$ is a chain map and $\varepsilon \circ \Lambda^K_0 = \varepsilon^K$. Hence it induces $\Lambda^K_* : H_p(K; R) \to H_p(X_K; R)$, and for $K \ne \emptyset$ it sends $\tilde{H}_p(K; R)$ to $\tilde{H}_p(X_K; R)$.
2. (Agreement) $\Lambda^K_* : H_p(K; R) \to H_p(X_K; R)$ is an isomorphism for all $p$. If $K \ne \emptyset$, so is $\tilde{H}_p(K; R) \to \tilde{H}_p(X_K; R)$.
3. (Pairs) If $L$ is a subcomplex of $K$, then $\Lambda^K$ sends $C_p(L; R)$ to $C_p(X_K(L); R)$ and induces isomorphisms $H_p(C(K; R)/C(L; R)) \to H_p(X_K, X_K(L); R)$ for all $p$. Here $C(L; R)$ is regarded as a subcomplex of $C(K; R)$ via extension by zero.
4. (Naturality) If $L$ is a simplicial complex and $\varphi : X_K \to X_L$ is continuous, then $\varphi_* \circ \Lambda^K_* = \Lambda^L_* \circ H_p^{K,L}(\varphi)$, where $H_p^{K,L}(\varphi)$ is the homomorphism induced on simplicial homology.
5. (Fundamental group) Let $K$ be connected, $v_0 \in V(K)$ and $R = \mathbb{Z}$. If $w$ is an edge path of $K$, $\lambda_w$ the path following $w$, $c_w$ the chain of $w$ and $\hat\lambda_w$ the $1$-simplex given by $\lambda_w$, then $\hat\lambda_w - \Lambda^K(c_w) \in B_1(X_K)$. Hence, for a closed edge path $w$ at $v_0$, $\Lambda^K_*(c_w + B_1(K))$ is the value $\chi([\lambda_w])$ of the Hurewicz map.
6. (Triangulated spaces) If a topological space $Y$ is homeomorphic to $X_K$, then $H_p(Y; R) \cong H_p(K; R)$ for all $p$. In particular $H_p(Y; R)$ is zero if $p < 0$ or $K^{(p)} = \emptyset$.
:::

## 직관

단체 복합체의 사슬은 유한 개의 단체에 계수를 붙인 것이고, 실현의 특이 사슬은 모든 연속함수 $\Delta^p \to X_K$에 계수를 붙인 것입니다. 뒤의 것이 비교할 수 없이 큰데도 호몰로지는 같습니다. 비교 사상은 단체 하나를 그것을 채우는 아핀 단체 하나로 보내고, 꼭짓점의 순서는 정수의 크기로 정합니다.

두 호몰로지가 같다는 것을 한꺼번에 보이지 않고 단체를 하나씩 더하며 보입니다. 극대 단체 $t$를 더할 때 생기는 차이는 어느 쪽에서나 $t$의 차원에 $R$ 하나입니다. 특이 쪽에서 이것을 보이는 데 절제 정리를 씁니다. $t$의 한가운데 점을 뺀 공간은 $t$의 둘레로 줄어들므로, 차이를 재는 일이 단체 하나와 그 둘레를 보는 일이 됩니다.

(4)에는 조심할 점이 있습니다. 단체 사상이 꼭짓점의 크기 순서를 지키지 않으면 사슬 단계에서는 두 길의 값이 다릅니다. 그래도 둘은 같은 기하적 단체 안의 사슬이므로 그 안에서 뿔을 씌워 차이를 메울 수 있습니다.

이 정리로 앞 강의에서 계산한 단체 호몰로지를 실현의 특이 호몰로지로 그대로 읽습니다. 실현이 위상동형이면 단체 호몰로지가 같다는 [[topological-invariance-of-homology|호몰로지의 위상 불변성]]도 여기서 다시 나옵니다.

## 증명

:::idea
(2)는 단체의 수에 대한 귀납이다. 극대 단체를 하나 떼고 두 긴 완전열을 다섯 보조정리로 비교한다. (4)는 단체 사상에서 사슬 호모토피를 뿔로 만들고, 일반 연속함수는 단체 근사로 줄인다.
:::

:::hint
극대 단체 $t$를 뗀 복합체를 $K'$이라 할 때, $H_p(X_K, X_K(K'); R)$를 $t$ 하나만 보고 구해 보십시오.
:::

:::hint
$b$가 $\operatorname{conv}_K t$의 무게중심이면 $X_K - \{b\}$는 $X_K(K')$으로 변형 수축됩니다.
:::

:::hint
(4)에서 $f$가 단체 사상이면 $(X_f)_\sharp \Lambda^K(e_\sigma)$와 $\Lambda^L f_\#(e_\sigma)$는 모두 볼록집합 $\operatorname{conv}_L f(\sigma)$의 사슬입니다.
:::

:::proof
계수 $R$를 적지 않는다. $\Lambda^K$를 $\Lambda$로도 쓴다.

**(1).** $p \ge 1$이고 $u$가 $\sigma$의 크기순 꼭짓점 열이면 특이 단체와 특이 사슬 복합체의 (4)에 의해 $\partial \Lambda(e_\sigma)$는 $[e_{K,u_0}, \dots, e_{K,u_p}]$에서 $i$번째 꼭짓점을 뺀 아핀 단체에 $(-1)^i$을 곱해 더한 것이다. 꼭짓점을 하나 빼도 나머지는 크기순이므로 그 아핀 단체는 $\Lambda(e_{\sigma - \{u_i\}})$이고, [[boundary-map|경계 사상]]의 (2)의 (i)에 의해 $\partial \Lambda(e_\sigma) = \Lambda(\partial e_\sigma)$이다. $p \le 0$이면 양쪽이 $0$이다. $p = 0$에서 $\Lambda(e_{\{v\}})$는 점 $e_{K,v}$이고 그 첨가 사상의 값은 $1 = \varepsilon^K(e_{\{v\}})$이다.

**(3)의 앞부분과 부분 복합체.** $L$이 $K$의 부분 복합체이고 $\sigma \in L$이면 $\operatorname{conv}_K \sigma \subseteq X_K(L)$이므로 $\Lambda^K$는 $C_p(L)$을 $C_p(X_K(L))$로 보낸다. $L \ne \emptyset$이고 $\iota : L \to K$가 포함이 주는 단체 사상이면 [[realization-of-a-simplicial-map|단체 사상의 실현]]의 (6)의 (iii)에 의해 $X_\iota$는 $X_L$에서 $X_K(L)$로의 위상동형사상이고, 같은 항목의 (2)의 (iii)에 의해 모든 $\sigma \in L$에서 $X_\iota \circ \Lambda^L(e_\sigma) = \Lambda^K(e_\sigma)$이다. 그러므로 다음이 성립한다.

- (가) $\Lambda^L_*$가 모든 차수에서 동형사상이면, $\Lambda^K$의 제한도 모든 차수에서 동형사상 $H_p(L) \to H_p(X_K(L))$를 유도한다.

$L = \emptyset$이면 두 쪽이 모두 영가군이므로 그때도 맞다.

**극대 단체 하나의 쌍.** $K \ne \emptyset$이고 $t$가 $K$의 극대 단체라 하자. $n$을 $t$의 차원이라 하고 $K' = K - \{t\}$로 둔다. $t$를 진부분집합으로 포함하는 단체가 없으므로 $K'$은 $K$의 부분 복합체이다($K' = \emptyset$일 수도 있다). 다음을 보인다.
$$
\begin{gathered}
\text{(나)}\quad \Lambda^K \text{는 모든 } p \text{에서 동형사상} \\
H_p(C(K)/C(K')) \\
\to H_p(X_K, X_K(K')) \text{를 유도한다.}
\end{gathered}
$$

$C(K)/C(K')$은 $n$차에서 $e_t$의 잉여류 하나를 기저로 갖고 다른 차수에서 영가군이다. 따라서 그 호몰로지는 $n$차에서 $r$을 $r[e_t]$로 보내는 $R$와의 동형이고 다른 차수에서 영가군이다.

특이 쪽을 보자. $T = \operatorname{conv}_K t$, $T' = T \cap X_K(K')$으로 두고 $h = \Lambda(e_t) : \Delta^n \to T$라 하자. 기하적 실현의 (1)의 (ii)에 의해 $T$의 점은 무게중심 좌표로 꼭 한 가지로 적히므로 $h$는 연속인 전단사이고, $\Delta^n$은 콤팩트하고 $T$는 하우스도르프이므로 위상동형사상이다([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (3)). 기하적 실현의 (2)의 (ii)와 (4)의 (i)에 의해 $x \in T$인 것은 정확히 $\operatorname{car}_K(x) \subseteq t$일 때이고, $x \in X_K(K')$인 것은 정확히 $\operatorname{car}_K(x) \ne t$일 때이다. 그러므로
$$
\begin{aligned}
T' &= \{x \in T : \operatorname{car}_K(x) \ne t\} \\
&= h(\partial\Delta^n), \\
O &= T - T' = X_K - X_K(K')
\end{aligned}
$$
이다($T$의 점의 운반 단체가 $t$인 것은 무게중심 좌표가 모두 양수인 것과 같다). [[singular-homology-of-balls-and-spheres|공과 구면의 특이 호몰로지]]의 (4)에 의해 $H_p(T, T')$은 $n$차에서 $r$을 $r[h]$로 보내는 $R$와의 동형이고 다른 차수에서 영가군이다. $\Lambda(e_t) = h$이므로 (나)를 보이려면 포함함수가 유도하는 $H_p(T, T') \to H_p(X_K, X_K(K'))$이 모든 $p$에서 동형사상임을 보이면 된다.

$X_K(K')$은 유한 개의 콤팩트 집합 $\operatorname{conv}_K \sigma$의 합집합이므로 닫힌집합이고([[compact-subset-of-hausdorff-is-closed|하우스도르프 공간의 콤팩트 부분집합]]의 (2)), $O$는 $X_K$에서도 $T$에서도 열린집합이다. $b_n \in \Delta^n$을 모든 좌표가 $\frac{1}{n+1}$인 점, $b = h(b_n)$이라 하면 $b \in O$이다.

*변형 수축.* $s \in \Delta^n - \{b_n\}$에 대하여 $\mu(s) = \min_i s_i$라 하면 $0 \le \mu(s) < \frac{1}{n+1}$이다.
$$
\begin{aligned}
&g(s) = \frac{s - (n+1)\mu(s)\,b_n}{1 - (n+1)\mu(s)}, \\
&G(s, r) = (1 - r)s + r\,g(s)
\end{aligned}
$$
로 두자. $g(s)$의 $i$번째 좌표는 $\frac{s_i - \mu(s)}{1 - (n+1)\mu(s)} \ge 0$이고 합은 $1$이며 $s_i = \mu(s)$인 $i$에서 $0$이므로 $g(s) \in \partial\Delta^n$이다. $s = (1 - (n+1)\mu(s))g(s) + (n+1)\mu(s)b_n$이므로 $s$는 $b_n$에서 $g(s)$로 가는 선분 위의 $b_n$이 아닌 점이고, $G(s, r)$도 그렇다. 따라서 $G(s, r) \in \Delta^n - \{b_n\}$이다. $s \in \partial\Delta^n$이면 $\mu(s) = 0$이고 $G(s, r) = s$이다. $\mu$가 연속이므로 $G$도 연속이다([[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (1)에 의해 곱위상은 거리위상이다). 곧 $G$는 $\Delta^n - \{b_n\}$에서 $\partial\Delta^n$으로의 [[deformation-retraction|변형 수축]]이고, $h$로 옮기면 $T - \{b\}$에서 $T'$으로의 변형 수축 $G_T$가 된다. $n = 0$이면 두 집합은 공집합이다.

$X_K - \{b\}$는 $X_K(K')$과 $T - \{b\}$의 합집합이고 둘은 $X_K - \{b\}$의 닫힌집합이며 그 교집합은 $T'$이다. $x \in X_K(K')$이면 $(x, r)$을 $x$로, $x \in T - \{b\}$이면 $(x, r)$을 $G_T(x, r)$로 보내는 함수는 겹치는 곳에서 값이 같으므로 [[pasting-lemma|붙이기 보조정리]]에 의해 연속이고, $X_K - \{b\}$에서 $X_K(K')$으로의 변형 수축이다.

*네 준동형.* 포함함수가 유도하는 다음 네모꼴은 맞바뀐다.
$$
\begin{gathered}
H_p(T, T') \to H_p(T, T - \{b\}), \\
H_p(X_K, X_K(K')) \\
\to H_p(X_K, X_K - \{b\})
\end{gathered}
$$
위아래를 잇는 두 준동형도 포함함수의 것이다. 윗줄과 아랫줄은 위의 두 변형 수축과 [[excision-theorem|절제 정리]]의 (3)에 의해 동형사상이다. $O$는 $T$와 $X_K$에서 $b$를 품는 열린집합이고 $\{b\}$는 닫힌집합이므로 절제 정리의 (4)에 의해 $H_p(O, O - \{b\})$에서 $H_p(T, T - \{b\})$로, 또 $H_p(X_K, X_K - \{b\})$로 가는 두 준동형은 동형사상이다. 뒤의 것은 앞의 것과 $H_p(T, T - \{b\}) \to H_p(X_K, X_K - \{b\})$의 합성이므로 오른쪽 세로가 동형사상이고, 따라서 왼쪽 세로 $H_p(T, T') \to H_p(X_K, X_K(K'))$도 동형사상이다. (나)가 증명되었다.

**(2).** $|K|$에 대한 귀납이다. $K = \emptyset$이면 양쪽이 영가군이다. $K \ne \emptyset$이면 원소의 개수가 가장 큰 단체 가운데 하나를 $t$라 하자. $t$는 극대이고 $K' = K - \{t\}$은 단체가 하나 적다. 사슬 복합체의 짧은 완전열
$$
\begin{gathered}
0 \to C(K') \to C(K) \\
\to C(K)/C(K') \to 0, \\
0 \to C(X_K(K')) \to C(X_K) \\
\to C(X_K, X_K(K')) \to 0
\end{gathered}
$$
사이에 $\Lambda$가 주는 세 사슬 사상이 있고 네모꼴은 맞바뀐다. 그러므로 두 긴 완전열 사이의 준동형이 정해지고 모든 네모꼴이 맞바뀐다([[long-exact-homology-sequence|긴 완전열과 연결 준동형]]의 (5)). $C(K')$ 자리의 준동형은 귀납 가정과 (가)에 의해, 몫 자리의 준동형은 (나)에 의해 모든 차수에서 동형사상이므로, [[five-lemma|다섯 보조정리]]의 (3)에 의해 $\Lambda_* : H_p(K) \to H_p(X_K)$도 동형사상이다.

$K \ne \emptyset$이면 $p \ne 0$에서 축약 호몰로지는 호몰로지와 같다. $p = 0$에서는 $\tilde{H}_0$이 양쪽에서 첨가 사상이 유도하는 $R$로의 준동형의 핵이고 $\varepsilon \circ \Lambda_0 = \varepsilon^K$이므로, 동형사상 $\Lambda_*$는 $\tilde{H}_0(K)$를 $\tilde{H}_0(X_K)$ 위로 옮긴다.

**(3).** 위의 두 짧은 완전열을 $K'$ 대신 $L$로 쓴다. 첫 자리의 준동형은 (2)와 (가)에 의해, 가운데 자리의 준동형은 (2)에 의해 동형사상이므로 다섯 보조정리의 (3)에 의해 몫 자리의 준동형도 동형사상이다.

**(4).** *단체 사상.* 먼저 $f : K \to L$이 단체 사상일 때
$$
(X_f)_* \circ \Lambda^K_* = \Lambda^L_* \circ H_p(f_\#)
$$
임을 보인다. $\sigma \in K$에 대하여 $W_\sigma = \operatorname{conv}_L f(\sigma)$로 쓴다. $\tau \subseteq \sigma$이면 $W_\tau \subseteq W_\sigma$이다. $p \ge 0$인 정수마다 $R$-준동형 $D_p : C_p(K) \to C_{p+1}(X_L)$을, $\sigma \in K^{(p)}$이면 $D_p(e_\sigma) \in C_{p+1}(W_\sigma)$이고
$$
\begin{aligned}
&\partial D_p + D_{p-1} \partial \\
&= (X_f)_\sharp \Lambda^K - \Lambda^L f_\#
\end{aligned}
$$
이 되도록 차례로 정한다. $D_{-1} = 0$으로 둔다.

$D_0 = 0$으로 둔다. $v \in V(K)$에서 $(X_f)_\sharp\Lambda^K(e_{\{v\}})$는 점 $X_f(e_{K,v}) = e_{L,f(v)}$이고 $f_\#(e_{\{v\}}) = e_{\{f(v)\}}$이므로 오른쪽은 $0$이다.

$p \ge 1$이고 $D_{p-1}$까지 정했다고 하자. $\sigma \in K^{(p)}$에 대하여
$$
\begin{aligned}
g_\sigma = {}&(X_f)_\sharp \Lambda^K(e_\sigma) - \Lambda^L f_\#(e_\sigma) \\
&- D_{p-1}(\partial e_\sigma)
\end{aligned}
$$
로 둔다. 단체 사상의 실현의 (2)의 (iv)에 의해 첫 항은 $W_\sigma$의 사슬이고, 둘째 항은 $0$이거나 $\pm\Lambda^L(e_{f(\sigma)})$이므로 그렇고, 셋째 항은 $D_{p-1}$의 성질에 의해 그렇다. 또 $\Lambda^K$, $\Lambda^L$, $f_\#$, $(X_f)_\sharp$는 사슬 사상이므로
$$
\begin{aligned}
\partial g_\sigma = {}&\bigl((X_f)_\sharp \Lambda^K - \Lambda^L f_\#\bigr)(\partial e_\sigma) \\
&- \partial D_{p-1}(\partial e_\sigma) \\
= {}&D_{p-2}(\partial \partial e_\sigma) = 0
\end{aligned}
$$
이다. $q_\sigma = e_{L, f(\min \sigma)} \in W_\sigma$라 하고 $D_p(e_\sigma) = \operatorname{cone}_{q_\sigma}(g_\sigma)$로 정한다. $W_\sigma$는 볼록이므로 [[cone-operator-on-convex-sets|볼록집합의 뿔 작용소]]의 (3)에 의해 $\partial D_p(e_\sigma) = g_\sigma$이고, $D_p(e_\sigma) \in C_{p+1}(W_\sigma)$이다. 이렇게 모든 $D_p$가 정해지고, $K$의 순환 $z$에서 $(X_f)_\sharp\Lambda^K(z) - \Lambda^L f_\#(z) = \partial D_p(z)$이므로 위의 등식이 성립한다.

*일반 경우.* $\varphi : X_K \to X_L$이 연속이라 하자. [[simplicial-approximation-theorem|단체 근사 정리]]의 (2)에 의해 $\varphi$의 $N$번 세분한 단체 근사 $g : J \to L$이 있다. 여기서 $J = \operatorname{Sd}^N K$이다. $\beta = \beta_K^N : X_J \to X_K$, $\ell = \ell_K^N : J \to K$로 쓰자. [[simplicial-approximation|단체 근사]]의 (4)에 의해 $\ell$은 $X_K$의 항등함수의 $N$번 세분한 단체 근사이므로 [[simplicial-approximation-is-homotopic|단체 근사의 실현은 호모토픽하다]]의 (2)의 (i)에 의해 $\beta$는 $X_\ell$과, $\varphi \circ \beta$는 $X_g$와 호모토픽이다. [[homotopy-invariance-of-singular-homology|특이 호몰로지의 호모토피 불변성]]의 (2)와 단체 사상의 경우에 의해
$$
\begin{aligned}
&\varphi_* \Lambda^K_* H_p(\ell_\#) \\
&= \varphi_* (X_\ell)_* \Lambda^J_* = \varphi_* \beta_* \Lambda^J_* \\
&= (X_g)_* \Lambda^J_* = \Lambda^L_* H_p(g_\#) \\
&= \Lambda^L_* H_p^{K,L}(\varphi) H_p(\ell_\#)
\end{aligned}
$$
이다. 마지막 등호는 $H_p^{K,L}(\varphi)$의 정의이다. [[subdivision-preserves-homology|무게중심 세분은 호몰로지를 바꾸지 않는다]]의 (4)의 (iv)에 의해 $H_p(\ell_\#)$는 전사이므로 양쪽에서 지울 수 있다.

**(5).** $w$의 길이 $m$에 대한 귀납이다. $m = 0$이면 $c_w = 0$이고 $\lambda_w$는 상수 연속 경로이므로 1차 특이 호몰로지와 기본군의 (1)의 (i)이다.

$m = 1$이고 $w = (u, v)$라 하자. $\lambda_w(r) = (1 - r)e_{K,u} + r e_{K,v}$이므로 $\hat\lambda_w = [e_{K,u}, e_{K,v}]$이다. $u < v$이면 이것은 $\Lambda(c_w)$이다. $u = v$이면 $c_w = 0$이고 $\lambda_w$는 상수이다. $u > v$이면 $c_w = [u, v] = -e_{\{u, v\}}$이므로 $\Lambda(c_w) = -\hat\lambda_{(v, u)}$이고, $\lambda_{(v,u)} = (\lambda_w)^-$이므로 같은 (1)의 (iv)에 의해 $\hat\lambda_w - \Lambda(c_w) = \hat\lambda_w + \hat\lambda_{(v,u)} \in B_1(X_K)$이다.

$m \ge 2$이면 $w = w' \cdot w''$으로 $w'$의 길이가 $m - 1$, $w''$의 길이가 $1$이 되게 나눈다. 실현의 기본군과 변 경로군의 (1)의 (ii)에 의해 $\lambda_w$는 $\lambda_{w'} \ast \lambda_{w''}$과 경로 호모토픽이므로 1차 특이 호몰로지와 기본군의 (1)의 (ii)와 (iii)에 의해 $\hat\lambda_w - \hat\lambda_{w'} - \hat\lambda_{w''} \in B_1(X_K)$이고, 기본군의 아벨화와 1차 호몰로지의 (1)에 의해 $c_w = c_{w'} + c_{w''}$이다. 귀납 가정을 쓴다. 마지막 문장은 $\chi$의 정의이다.

**(6).** 특이 호몰로지의 (2)와 이 항목의 (2)이다. $K^{(p)} = \emptyset$이면 $C_p(K)$가 영가군이다.
:::

## 예시와 반례

:::example[세 변으로 이루어진 원]
$K = \{\{0\}, \{1\}, \{2\}, \{0, 1\}, \{0, 2\}, \{1, 2\}\}$이라 합시다. $z = e_{\{0,1\}} + e_{\{1,2\}} - e_{\{0,2\}}$는 $H_1(K; R) \cong R$의 생성원을 나타내고, (2)에 의해
$$
\begin{aligned}
\Lambda^K(z) = {}&[e_{K,0}, e_{K,1}] + [e_{K,1}, e_{K,2}] \\
&- [e_{K,0}, e_{K,2}]
\end{aligned}
$$
의 류가 $H_1(X_K; R)$를 생성합니다. 세 변을 도는 연속 경로 하나가 주는 $1$-단체도 (5)에 의해 $R = \mathbb{Z}$에서 같은 류를 나타냅니다.
:::

:::example[꼭짓점 여섯인 사영평면 모양 복합체]
$K$가 [[six-vertex-projective-plane-complex|꼭짓점 여섯인 사영평면 모양 복합체]]이면 $H_1(K; R) \cong R/2R$입니다. (6)에 의해 $K$의 실현과 위상동형인 모든 공간 $Y$에서 $H_1(Y; R) \cong R/2R$입니다. $R = \mathbb{Z}$이면 원소가 둘인 군이므로 $Y$의 호몰로지에 꼬임이 있습니다. 특이 사슬 복합체를 따로 계산하지 않아도 됩니다.
:::

:::counterexample[순서를 뒤집는 단체 사상에서는 사슬이 같지 않다]
$K = L$이 $\{0, 1\}$의 공집합이 아닌 부분집합 전체이고 $f$가 $0$과 $1$을 맞바꾸는 단체 사상이면, $(X_f)_\sharp \Lambda^K(e_{\{0,1\}}) = [e_{K,1}, e_{K,0}]$이지만 $\Lambda^L f_\#(e_{\{0,1\}}) = -[e_{K,0}, e_{K,1}]$입니다. 한쪽은 서로 다른 두 $1$-단체 가운데 하나이고 다른 쪽은 나머지의 $-1$배이므로 사슬로는 다릅니다. (4)의 등식은 호몰로지에서만 말합니다.
:::

## 확인 질문

:::check[극대 단체가 아니면 어디가 막히는가?]
(나)의 증명에서 $t$가 극대라는 것을 쓴 곳은 어디입니까?

---

$K' = K - \{t\}$이 부분 복합체라는 것과 $O = X_K - X_K(K')$이 기하적 단체 $T$의 안쪽과 같다는 것입니다. $t$를 진부분집합으로 포함하는 단체 $s$가 있으면 $K - \{t\}$은 $s$를 가지면서 그 부분집합 $t$를 갖지 않으므로 단체 복합체가 아닙니다.
:::

:::check[단체가 유한 개라는 것]
(2)의 증명은 단체가 유한 개라는 것을 어디에서 씁니까?

---

$|K|$에 대한 귀납과, $X_K(K')$이 콤팩트 집합 유한 개의 합집합이라 닫혀 있다는 것에서 씁니다. 이 사이트의 단체 복합체는 정의부터 단체가 유한 개입니다.
:::
