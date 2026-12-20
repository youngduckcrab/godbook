---
title: 대칭 텐서와 교대 텐서
title_en: Symmetric and Alternating Tensors
aliases: [대칭 텐서, 교대 텐서, 대칭 제곱, 교대 제곱, Sym², ∧², symmetric tensor, alternating tensor, symmetric square, alternating square, exterior square]
kind: theorem
field: linear-algebra
msc: ["15A69"]
level: undergrad
summary: "ℂ 위의 유한차원 벡터공간 V 에서 자리 바꾸기 s 가 그대로 두는 텐서 전체 Sym²V 와 부호를 바꾸는 텐서 전체 ∧²V 는 V ⊗ V 의 부분공간이고, 모든 텐서는 대칭인 것과 교대인 것의 합으로 꼭 한 가지로 쓰인다. 기저 b_i 에서 b_i ⊗ b_j + b_j ⊗ b_i (i ≤ j) 와 b_i ⊗ b_j − b_j ⊗ b_i (i < j) 가 각각 Sym²V 와 ∧²V 의 기저이고, 그래서 2 dim Sym²V = n(n + 1), 2 dim ∧²V = n(n − 1) 이다. 선형사상 P 에 대해 P ⊗ P 는 자리 바꾸기와 바뀌므로 두 부분공간을 각각 자기 안으로 보내고, 두 부분공간으로 제한한 P ⊗ P 의 대각합은 ½((tr P)² ± tr(P ∘ P)) 이다(tr(s ∘ (P ⊗ P)) = tr(P ∘ P) 에서 나온다)."
requires: [function, cartesian-product, finite-set, subset-of-finite-set, field, complex-field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, invariant-subspace-over-a-field, sum-over-a-finite-set-in-an-abelian-group, dual-space, tensor-product-of-vector-spaces, universal-property-of-tensor-product, tensor-product-of-linear-maps, tensor-product-and-linear-maps, matrix-product-over-a-ring, matrix-in-bases-over-a-field, dual-map, trace-of-linear-map-over-a-field]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "7장 Constructing New Representations, 7.7 Decomposition of the Representation V ⊗ V, Theorem 7.14 와 그 증명(p.36–37)"
    checked: original
    note: "출처 Theorem 7.14 는 ℂ 위의 표현 (ρ, V) 에 대해 V ⊗ V = Sym²(V) ⊕ ∧²(V) 이고 두 부분공간이 G-불변이라고 진술한다. 증명은 θ(v ⊗ w) = w ⊗ v 인 선형사상 θ 가 θ² = 1 을 만족한다고 적고 Sym²(V) = {x : θ(x) = x}, ∧²(V) = {x : θ(x) = −x} 로 둔 뒤, '{v_i ⊗ v_j + v_j ⊗ v_i : 1 ≤ i ≤ j ≤ n} 이 Sym²(V) 의 기저이고 그래서 차원이 n(n+1)/2', '{v_i ⊗ v_j − v_j ⊗ v_i : 1 ≤ i < j ≤ n} 이 ∧²(V) 의 기저이고 차원이 n(n−1)/2' 라고 적는다(두 기저인 까닭은 적지 않는다). 그 뒤 두 부분공간의 교집합이 {0} 이고 차원의 합이 n² 이라서 직합이라고 결론짓는다. 이 항목의 정의와 (4)의 두 기저는 출처와 같고, 기저인 까닭을 계수의 계산으로 보인다. 출처는 직합을 차원의 합으로 얻고, 이 항목의 (2)는 B 를 (B + s(B))/2 와 (B − s(B))/2 의 합으로 바로 나눈다. 출처의 G-불변 증명은 Sym²(V) 의 원소를 v_i ⊗ v_j + v_j ⊗ v_i 의 일차결합으로 쓰고 ρ(g) 를 항마다 계산해 θ 가 그 상을 그대로 둔다는 것을 보이는 것이고, 이 항목의 (5)가 같은 사실을 아무 선형사상 P 의 P ⊗ P 로 진술한다. 출처의 θ 를 이 항목은 s 로 쓴다(이 강의에서 θ 는 부분군의 지표에 쓴다). 차원은 정수의 나눗셈 대신 2 dim Sym²V = n(n + 1) 꼴로 적는다."
  - ref: etingof-introduction-to-representation-theory
    loc: "1.10절 Tensor products, Problem 1.49 (d)(e)(p.18)"
    checked: original
    note: "출처 Problem 1.49 (d)는 Sⁿ V 와 ∧ⁿ V 를 V^{⊗n} 의 몫공간으로 정의하고(대칭 텐서와 교대 텐서의 부분공간이 아니다) 기저와 차원을 묻는다. (e)는 표수가 0 이면 Sⁿ V 를 모든 자리 바꿈 s 에 대해 T = sT 인 T ∈ V^{⊗n} 전체와, ∧ⁿ V 를 T = −sT 인 T 전체와 자연스럽게 같은 것으로 볼 수 있다고 한다. 이 항목은 n = 2 이고 부분공간으로 정의하는 쪽(출처 (e)의 공간)만 다룬다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음. 대각합 진술 (6)(7)과 차원 진술을 보완"
updated: 2026-12-20
---

:::statement
$V$는 [[complex-field|복소수체]] $\mathbb{C}$ 위의 유한차원 [[vector-space-over-a-field|벡터공간]]이다. 부분공간, 일차독립, 기저, $\dim_{\mathbb{C}}$는 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], [[basis-over-a-field|체 위의 기저와 좌표]], [[dimension-over-a-field|체 위의 차원]]의 것이고, $T$-불변 부분공간은 [[invariant-subspace-over-a-field|체 위의 불변 부분공간]]의 것이다. 쌍대기저 $b_i^\vee$는 [[dual-space|쌍대공간과 쌍대기저]], 텐서곱 $V \otimes V$와 순수 텐서는 [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]], 선형사상의 텐서곱 $P \otimes P$는 [[tensor-product-of-linear-maps|선형사상의 텐서곱과 그 대각합]]의 것이다. 자리 바꾸기 $s_{V,V}$는 [[tensor-product-and-linear-maps|텐서곱과 선형사상의 공간]]의 (2)의 것이고 이 항목에서는 $s$로 줄여 쓴다. 곧 $B \in V \otimes V$이면 모든 $f, g \in V^\vee$에서 $s(B)(f, g) = B(g, f)$이다.

**대칭 텐서와 교대 텐서.** $s(B) = B$인 $B \in V \otimes V$를 **대칭 텐서**(symmetric tensor), $s(B) = -B$인 $B$를 **교대 텐서**(alternating tensor)라 한다. 대칭 텐서 전체를 $\operatorname{Sym}^2 V$로, 교대 텐서 전체를 $\wedge^2 V$로 쓰고, 각각 $V$의 **대칭 제곱**, **교대 제곱**이라 한다.

다음이 성립한다. 아래에서 $n = \dim_{\mathbb{C}} V$이고 $b_1, \dots, b_n$은 $V$의 기저이며,
$$
\begin{aligned}
X &= \{1, \dots, n\} \times \{1, \dots, n\}, \\
Y_{\le} &= \{(i, j) \in X : i \le j\}, \\
Y_{<} &= \{(i, j) \in X : i < j\}
\end{aligned}
$$
이다.

1. (판정과 부분공간)
   - (i) $s \circ s = i_{V \otimes V}$이다.
   - (ii) $B \in V \otimes V$가 대칭 텐서인 것은 정확히 모든 $f, g \in V^\vee$에서 $B(f, g) = B(g, f)$일 때이고, 또 정확히 모든 $(i, j) \in X$에서 $B(b_i^\vee, b_j^\vee) = B(b_j^\vee, b_i^\vee)$일 때이다. 교대 텐서에 대해서도 같은 말이 등식의 오른쪽에 $-$를 붙여 성립한다. 교대 텐서 $B$는 모든 $i$에서 $B(b_i^\vee, b_i^\vee) = 0$이다.
   - (iii) $\operatorname{Sym}^2 V$와 $\wedge^2 V$는 $V \otimes V$의 부분공간이다.
2. (분해) $\operatorname{Sym}^2 V \cap \wedge^2 V = \{0\}$이다. $B \in V \otimes V$이면
   $$
   \begin{aligned}
   B_+ &= \tfrac{1}{2}\bigl(B + s(B)\bigr) \in \operatorname{Sym}^2 V, \\
   B_- &= \tfrac{1}{2}\bigl(B - s(B)\bigr) \in \wedge^2 V
   \end{aligned}
   $$
   이고 $B = B_+ + B_-$이다. $B = B' + B''$이고 $B' \in \operatorname{Sym}^2 V$, $B'' \in \wedge^2 V$이면 $B' = B_+$, $B'' = B_-$이다.
3. (순수 텐서로 만든 것) $v, w \in V$이면 $v \otimes w + w \otimes v$와 $v \otimes v$는 대칭 텐서이고 $v \otimes w - w \otimes v$는 교대 텐서이다.
4. (기저와 차원)
   - (i) $Y_{\le}$의 나열 $h : \{1, \dots, |Y_{\le}|\} \to Y_{\le}$에 대하여, $k$번째 항이 $h(k) = (i, j)$일 때의 $b_i \otimes b_j + b_j \otimes b_i$인 열은 $\operatorname{Sym}^2 V$의 기저이다. $B \in \operatorname{Sym}^2 V$의 이 기저에 관한 $k$번째 좌표는 $h(k) = (i, j)$에서 $i < j$이면 $B(b_i^\vee, b_j^\vee)$, $i = j$이면 $\tfrac{1}{2} B(b_i^\vee, b_i^\vee)$이다.
   - (ii) $Y_{<}$의 나열 $h : \{1, \dots, |Y_{<}|\} \to Y_{<}$에 대하여, $k$번째 항이 $h(k) = (i, j)$일 때의 $b_i \otimes b_j - b_j \otimes b_i$인 열은 $\wedge^2 V$의 기저이다. $B \in \wedge^2 V$의 이 기저에 관한 $k$번째 좌표는 $h(k) = (i, j)$일 때 $B(b_i^\vee, b_j^\vee)$이다.
   - (iii) $|Y_{\le}| = \dim_{\mathbb{C}} \operatorname{Sym}^2 V$, $|Y_{<}| = \dim_{\mathbb{C}} \wedge^2 V$이고
     $$
     \begin{aligned}
     2 \dim_{\mathbb{C}} \operatorname{Sym}^2 V &= n(n + 1), \\
     2 \dim_{\mathbb{C}} \wedge^2 V &= n(n - 1)
     \end{aligned}
     $$
     이다. 특히 $n \le 1$이면 $\wedge^2 V = \{0\}$이다.
5. (선형사상의 텐서곱) $V_1$도 $\mathbb{C}$ 위의 유한차원 벡터공간이고 $P \in L(V, V_1)$이면
   $$
   s_{V_1,V_1} \circ (P \otimes P) = (P \otimes P) \circ s
   $$
   이다. 따라서 $P \otimes P$는 $\operatorname{Sym}^2 V$의 원소를 $\operatorname{Sym}^2 V_1$로, $\wedge^2 V$의 원소를 $\wedge^2 V_1$로 보낸다. 특히 $P \in L(V, V)$이면 $\operatorname{Sym}^2 V$와 $\wedge^2 V$는 $P \otimes P$-불변 부분공간이다.
6. (자리 바꾸기와 합성한 사상의 대각합) $P \in L(V, V)$이면
   $$
   \operatorname{tr}\bigl(s \circ (P \otimes P)\bigr) = \operatorname{tr}(P \circ P)
   $$
   이다.
7. (두 부분공간으로 제한한 대각합) $P \in L(V, V)$이면
   $$
   \begin{aligned}
   &2 \operatorname{tr}\bigl((P \otimes P)|_{\operatorname{Sym}^2 V}\bigr) \\
   &\quad = (\operatorname{tr} P)^2 + \operatorname{tr}(P \circ P), \\
   &2 \operatorname{tr}\bigl((P \otimes P)|_{\wedge^2 V}\bigr) \\
   &\quad = (\operatorname{tr} P)^2 - \operatorname{tr}(P \circ P)
   \end{aligned}
   $$
   이다. 곧 두 대각합은 각각 $\tfrac{1}{2}\bigl((\operatorname{tr} P)^2 + \operatorname{tr}(P \circ P)\bigr)$와 $\tfrac{1}{2}\bigl((\operatorname{tr} P)^2 - \operatorname{tr}(P \circ P)\bigr)$이다. 여기서 $(P \otimes P)|_{\operatorname{Sym}^2 V}$와 $(P \otimes P)|_{\wedge^2 V}$는 (5)의 불변 부분공간으로 제한한 사상이다.
:::

:::english
Let $V$ be a finite-dimensional vector space over the field $\mathbb{C}$ of complex numbers, and write $s$ for the swap map $s_{V,V}$, so that $s(B)(f, g) = B(g, f)$ for $B \in V \otimes V$ and $f, g \in V^\vee$.

**Symmetric and alternating tensors.** An element $B \in V \otimes V$ with $s(B) = B$ is a **symmetric tensor**, and one with $s(B) = -B$ is an **alternating tensor**. The set of symmetric tensors is written $\operatorname{Sym}^2 V$ and the set of alternating tensors $\wedge^2 V$; they are called the **symmetric square** and the **alternating square** of $V$.

The following hold, where $n = \dim_{\mathbb{C}} V$, $b_1, \dots, b_n$ is a basis of $V$, $X = \{1, \dots, n\} \times \{1, \dots, n\}$, $Y_{\le} = \{(i, j) \in X : i \le j\}$ and $Y_{<} = \{(i, j) \in X : i < j\}$.

1. (Criteria and subspaces)
   - (i) $s \circ s = i_{V \otimes V}$.
   - (ii) $B \in V \otimes V$ is symmetric exactly when $B(f, g) = B(g, f)$ for all $f, g \in V^\vee$, and exactly when $B(b_i^\vee, b_j^\vee) = B(b_j^\vee, b_i^\vee)$ for all $(i, j) \in X$. The same holds for alternating tensors with a $-$ on the right-hand sides. An alternating tensor $B$ satisfies $B(b_i^\vee, b_i^\vee) = 0$ for all $i$.
   - (iii) $\operatorname{Sym}^2 V$ and $\wedge^2 V$ are subspaces of $V \otimes V$.
2. (Decomposition) $\operatorname{Sym}^2 V \cap \wedge^2 V = \{0\}$. If $B \in V \otimes V$, then
   $$
   \begin{aligned}
   B_+ &= \tfrac{1}{2}\bigl(B + s(B)\bigr) \in \operatorname{Sym}^2 V, \\
   B_- &= \tfrac{1}{2}\bigl(B - s(B)\bigr) \in \wedge^2 V,
   \end{aligned}
   $$
   and $B = B_+ + B_-$. If $B = B' + B''$ with $B' \in \operatorname{Sym}^2 V$ and $B'' \in \wedge^2 V$, then $B' = B_+$ and $B'' = B_-$.
3. (Made from pure tensors) For $v, w \in V$, $v \otimes w + w \otimes v$ and $v \otimes v$ are symmetric and $v \otimes w - w \otimes v$ is alternating.
4. (Bases and dimensions)
   - (i) For an enumeration $h : \{1, \dots, |Y_{\le}|\} \to Y_{\le}$, the sequence whose $k$-th term is $b_i \otimes b_j + b_j \otimes b_i$ for $h(k) = (i, j)$ is a basis of $\operatorname{Sym}^2 V$. The $k$-th coordinate of $B \in \operatorname{Sym}^2 V$ with respect to it is $B(b_i^\vee, b_j^\vee)$ if $i < j$ and $\tfrac{1}{2} B(b_i^\vee, b_i^\vee)$ if $i = j$, where $h(k) = (i, j)$.
   - (ii) For an enumeration $h : \{1, \dots, |Y_{<}|\} \to Y_{<}$, the sequence whose $k$-th term is $b_i \otimes b_j - b_j \otimes b_i$ for $h(k) = (i, j)$ is a basis of $\wedge^2 V$. The $k$-th coordinate of $B \in \wedge^2 V$ with respect to it is $B(b_i^\vee, b_j^\vee)$, where $h(k) = (i, j)$.
   - (iii) $|Y_{\le}| = \dim_{\mathbb{C}} \operatorname{Sym}^2 V$, $|Y_{<}| = \dim_{\mathbb{C}} \wedge^2 V$, and
     $$
     \begin{aligned}
     2 \dim_{\mathbb{C}} \operatorname{Sym}^2 V &= n(n + 1), \\
     2 \dim_{\mathbb{C}} \wedge^2 V &= n(n - 1).
     \end{aligned}
     $$
     In particular, $\wedge^2 V = \{0\}$ if $n \le 1$.
5. (Tensor products of linear maps) If $V_1$ is also a finite-dimensional vector space over $\mathbb{C}$ and $P \in L(V, V_1)$, then
   $$
   s_{V_1,V_1} \circ (P \otimes P) = (P \otimes P) \circ s.
   $$
   Hence $P \otimes P$ sends elements of $\operatorname{Sym}^2 V$ into $\operatorname{Sym}^2 V_1$ and elements of $\wedge^2 V$ into $\wedge^2 V_1$. In particular, if $P \in L(V, V)$, then $\operatorname{Sym}^2 V$ and $\wedge^2 V$ are $P \otimes P$-invariant subspaces.
6. (Trace of the composite with the swap) If $P \in L(V, V)$, then
   $$
   \operatorname{tr}\bigl(s \circ (P \otimes P)\bigr) = \operatorname{tr}(P \circ P).
   $$
7. (Traces of the restrictions to the two subspaces) If $P \in L(V, V)$, then
   $$
   \begin{aligned}
   &2 \operatorname{tr}\bigl((P \otimes P)|_{\operatorname{Sym}^2 V}\bigr) \\
   &\quad = (\operatorname{tr} P)^2 + \operatorname{tr}(P \circ P), \\
   &2 \operatorname{tr}\bigl((P \otimes P)|_{\wedge^2 V}\bigr) \\
   &\quad = (\operatorname{tr} P)^2 - \operatorname{tr}(P \circ P).
   \end{aligned}
   $$
   That is, the two traces are $\tfrac{1}{2}\bigl((\operatorname{tr} P)^2 + \operatorname{tr}(P \circ P)\bigr)$ and $\tfrac{1}{2}\bigl((\operatorname{tr} P)^2 - \operatorname{tr}(P \circ P)\bigr)$ respectively. Here $(P \otimes P)|_{\operatorname{Sym}^2 V}$ and $(P \otimes P)|_{\wedge^2 V}$ are the restrictions to the invariant subspaces of (5).
:::

## 직관

$V \otimes V$의 원소는 두 범함수를 받는 함수이므로, 두 자리를 바꾸어도 값이 같은 것(대칭)과 부호만 바뀌는 것(교대)을 생각할 수 있습니다. 정사각행렬을 대칭행렬과 반대칭행렬의 합으로 나누는 것과 같은 일입니다. 실제로 기저에 관한 계수 $B(b_i^\vee, b_j^\vee)$를 $(i, j)$ 성분으로 늘어놓으면 대칭 텐서는 대칭인 계수, 교대 텐서는 반대칭인 계수에 해당합니다((1)의 (ii)). 나누는 식에 $\tfrac{1}{2}$이 들어가므로 $2$가 역원을 갖는 체가 필요하고, 이 항목은 $\mathbb{C}$에서만 진술합니다.

반대칭인 계수는 대각선이 $0$이고 대각선 위쪽($i < j$)이 나머지를 정하므로 자유롭게 고를 수 있는 계수는 $n(n - 1)/2$개이고, 대칭인 계수는 대각선을 포함한 위쪽이 나머지를 정하므로 $n(n + 1)/2$개입니다((4)). 두 수를 더하면 $n^2$입니다. $P \otimes P$는 두 자리에 같은 사상을 쓰므로 자리를 바꾸는 것과 순서가 상관없고, 그래서 대칭인 것은 대칭인 것으로, 교대인 것은 교대인 것으로 갑니다((5)).

## 증명

:::idea
판정은 $s(B)(f, g) = B(g, f)$와 계수가 텐서를 정한다는 것에서 바로 나온다. 분해는 $s \circ s = i$와 $\tfrac{1}{2}$로 보인다. 기저는 기저 후보의 계수를 계산해 "계수가 하나로 정해진다"와 "대칭(교대) 텐서는 대각선 위쪽의 계수로 정해진다"를 보인다.
:::

:::hint
$(b_i \otimes b_j)(b_k^\vee, b_l^\vee)$는 $(i, j) = (k, l)$이면 $1$, 아니면 $0$이다([[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (4)). 그러면 $i < j$, $k < l$일 때 $(b_i \otimes b_j - b_j \otimes b_i)(b_k^\vee, b_l^\vee)$는 $(i, j) = (k, l)$일 때만 $1$이고 나머지는 $0$이다.
:::

:::hint
(4)의 (iii)의 수는 $X$를 $Y_{<}$, 대각선 $\{(i, i)\}$, $\{(i, j) : i > j\}$로 나누고, 첫째와 셋째가 $(i, j)$를 $(j, i)$로 보내는 전단사로 이어진다는 것으로 센다.
:::

:::proof
아래에서 $(b_i \otimes b_j)(b_k^\vee, b_l^\vee)$는 [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (4)와 [[dual-space|쌍대공간과 쌍대기저]]의 (2)의 (i)에 의해 $b_k^\vee(b_i)\, b_l^\vee(b_j)$, 곧 $(i, j) = (k, l)$이면 $1$이고 아니면 $0$이다. 또 두 원소 $B, C \in V \otimes V$가 모든 $(k, l) \in X$에서 $B(b_k^\vee, b_l^\vee) = C(b_k^\vee, b_l^\vee)$이면 같은 텐서곱 항목의 (2)의 (i)에 의해 $B = C$이다. 이것을 (★)라 한다.

**(1)** (i)은 [[tensor-product-and-linear-maps|텐서곱과 선형사상의 공간]]의 (2)의 $s_{V,V} \circ s_{V,V} = i_{V \otimes V}$이다. (ii) 함수의 같음에 의해 $s(B) = B$인 것은 모든 $(f, g)$에서 $B(g, f) = B(f, g)$일 때이다. 그러면 특히 $f = b_i^\vee$, $g = b_j^\vee$에서도 성립한다. 거꾸로 계수가 대칭이면 모든 $(k, l)$에서 $s(B)(b_k^\vee, b_l^\vee) = B(b_l^\vee, b_k^\vee) = B(b_k^\vee, b_l^\vee)$이므로 (★)에 의해 $s(B) = B$이다. 교대 텐서도 같고, $i = j$로 두면 $B(b_i^\vee, b_i^\vee) = -B(b_i^\vee, b_i^\vee)$이므로 $2B(b_i^\vee, b_i^\vee) = 0$이고, $\mathbb{C}$에서 $2 \ne 0$이므로 $B(b_i^\vee, b_i^\vee) = 0$이다. (iii) $s - i_{V \otimes V}$와 $s + i_{V \otimes V}$는 선형사상이고([[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (1)), $\operatorname{Sym}^2 V$와 $\wedge^2 V$는 각각 그 핵이므로 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2)에 의해 부분공간이다.

**(2)** $s$가 선형이고 (1)의 (i)에 의해 $s(s(B)) = B$이므로
$$
\begin{aligned}
s(B_+) &= \tfrac{1}{2}\bigl(s(B) + B\bigr) = B_+, \\
s(B_-) &= \tfrac{1}{2}\bigl(s(B) - B\bigr) = -B_-
\end{aligned}
$$
이고, $\tfrac{1}{2} + \tfrac{1}{2} = 1$이므로 $B_+ + B_- = B$이다. $B \in \operatorname{Sym}^2 V \cap \wedge^2 V$이면 $B = s(B) = -B$이므로 $2B = 0$이고 $B = 0$이다. 끝으로 $B' + B'' = B_+ + B_-$이면 $B' - B_+ = B_- - B''$이고, (1)의 (iii)에 의해 왼쪽은 $\operatorname{Sym}^2 V$에, 오른쪽은 $\wedge^2 V$에 속하므로 둘 다 $0$이다.

**(3)** [[tensor-product-and-linear-maps|텐서곱과 선형사상의 공간]]의 (2)와 $s$의 선형성에 의해 $s(v \otimes w \pm w \otimes v) = w \otimes v \pm v \otimes w$이다. 부호가 $+$이면 이것은 $v \otimes w + w \otimes v$이고, $-$이면 $-(v \otimes w - w \otimes v)$이다. $v \otimes v$는 $s(v \otimes v) = v \otimes v$이다.

**(4)의 (ii)** $(i, j) \in Y_{<}$마다 $u_{(i, j)} = b_i \otimes b_j - b_j \otimes b_i$로 둔다. $(i, j), (k, l) \in Y_{<}$이면
$$
\begin{aligned}
&u_{(i, j)}(b_k^\vee, b_l^\vee) \\
&\quad = b_k^\vee(b_i)\, b_l^\vee(b_j) - b_k^\vee(b_j)\, b_l^\vee(b_i)
\end{aligned}
$$
이다. 둘째 항이 $0$이 아니려면 $j = k$, $i = l$이어야 하는데, 그러면 $k = j > i = l$이 되어 $k < l$과 어긋난다. 그래서 이 값은 $(i, j) = (k, l)$이면 $1$, 아니면 $0$이다. 함수 $a : Y_{<} \to \mathbb{C}$에 대해 $C_a = \sum_{y \in Y_{<}} a(y)\, u_y$로 두면, $(k, l)$에서 값을 매기는 것이 선형이므로([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (5)의 (i)) 같은 항목의 (4)의 (iv)에 의해 모든 $(k, l) \in Y_{<}$에서 $C_a(b_k^\vee, b_l^\vee) = a(k, l)$이다. *일차독립*: 열의 일차결합 $\sum_{k} \alpha_k u_{h(k)}$가 $0$이면, $a(h(k)) = \alpha_k$인 $a$에 대해 그것은 합의 정의에 의해 $C_a$이므로 모든 $a(k, l)$, 곧 모든 $\alpha_k$가 $0$이다. *생성과 좌표*: $B \in \wedge^2 V$이면 $a(i, j) = B(b_i^\vee, b_j^\vee)$로 둔다. (3)과 (1)의 (iii)에 의해 $C_a \in \wedge^2 V$이다. $(k, l) \in Y_{<}$에서 $C_a$와 $B$의 값은 같다. $k > l$이면 (1)의 (ii)에 의해 $C_a(b_k^\vee, b_l^\vee) = -C_a(b_l^\vee, b_k^\vee) = -B(b_l^\vee, b_k^\vee) = B(b_k^\vee, b_l^\vee)$이고, $k = l$이면 (1)의 (ii)에 의해 둘 다 $0$이다. (★)에 의해 $B = C_a$이고, 합의 정의에 의해 이것은 좌표가 주어진 꼴인 일차결합이다.

**(4)의 (i)** $(i, j) \in Y_{\le}$마다 $u_{(i, j)} = b_i \otimes b_j + b_j \otimes b_i$로 둔다. $(i, j), (k, l) \in Y_{\le}$이면 $u_{(i, j)}(b_k^\vee, b_l^\vee) = b_k^\vee(b_i)\, b_l^\vee(b_j) + b_k^\vee(b_j)\, b_l^\vee(b_i)$이다. 둘째 항이 $0$이 아니려면 $j = k$, $i = l$이고 $i \le j = k \le l = i$이므로 $i = j = k = l$이다. 그래서 이 값은 $(i, j) = (k, l)$이고 $k < l$이면 $1$, $(i, j) = (k, l)$이고 $k = l$이면 $2$, 나머지는 $0$이다. $a : Y_{\le} \to \mathbb{C}$에 대해 $C_a = \sum_{y \in Y_{\le}} a(y)\, u_y$로 두면, (ii)와 같은 계산으로 $C_a(b_k^\vee, b_l^\vee)$는 $k < l$이면 $a(k, l)$, $k = l$이면 $2a(k, k)$이다. 일차독립은 (ii)와 같다($2a(k, k) = 0$이면 $a(k, k) = 0$). $B \in \operatorname{Sym}^2 V$이면 $i < j$에서 $a(i, j) = B(b_i^\vee, b_j^\vee)$, $a(i, i) = \tfrac{1}{2} B(b_i^\vee, b_i^\vee)$로 둔다. $C_a \in \operatorname{Sym}^2 V$이고 $Y_{\le}$의 모든 $(k, l)$에서 $C_a$와 $B$의 값이 같으며, $k > l$이면 (1)의 (ii)에 의해 $C_a(b_k^\vee, b_l^\vee) = C_a(b_l^\vee, b_k^\vee) = B(b_l^\vee, b_k^\vee) = B(b_k^\vee, b_l^\vee)$이다. (★)에 의해 $B = C_a$이다.

**(4)의 (iii)** $X$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (9)와 [[finite-set|유한집합과 원소의 개수]]의 (F2)에 의해 원소가 $n^2$개인 유한집합이고, 그 부분집합 $Y_{<}$, $Y_{\le}$, $D = \{(i, i) : i \in \{1, \dots, n\}\}$, $Y_{>} = \{(i, j) \in X : i > j\}$는 [[subset-of-finite-set|유한집합의 부분집합]]에 의해 유한집합이다. $i$에서의 값이 $(i, i)$인 함수 $\{1, \dots, n\} \to D$와 $(i, j)$에서의 값이 $(j, i)$인 함수 $Y_{<} \to Y_{>}$는 전단사이므로 같은 합 항목의 (3)에 의해 $|D| = n$, $|Y_{>}| = |Y_{<}|$이다. $(i, j) \in X$에서 $i < j$, $i = j$, $i > j$ 가운데 정확히 하나가 성립하므로 $X$는 서로소인 $Y_{<}$, $D$, $Y_{>}$의 합집합이고 $Y_{\le}$는 서로소인 $Y_{<}$, $D$의 합집합이므로, 같은 합 항목의 (7)의 (i)에 의해
$$
\begin{aligned}
n^2 &= 2|Y_{<}| + n, \\
|Y_{\le}| &= |Y_{<}| + n
\end{aligned}
$$
이다. 따라서 $2|Y_{<}| = n(n - 1)$, $2|Y_{\le}| = n(n - 1) + 2n = n(n + 1)$이다. (i), (ii)에 의해 두 공간에는 길이가 각각 $|Y_{\le}|$, $|Y_{<}|$인 기저가 있으므로 [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 차원이 그 수이다. $n \le 1$이면 $n(n - 1) = 0$이므로 $\dim_{\mathbb{C}} \wedge^2 V = 0$이고, 같은 차원 항목의 (6)에 의해 $\wedge^2 V = \{0\}$이다.

**(5)** 양쪽은 선형사상 $V \otimes V \to V_1 \otimes V_1$의 합성이므로 선형사상이고, 순수 텐서에서
$$
\begin{aligned}
&s_{V_1,V_1}\bigl((P \otimes P)(v \otimes w)\bigr) \\
&\quad = s_{V_1,V_1}(Pv \otimes Pw) = Pw \otimes Pv \\
&\quad = (P \otimes P)(w \otimes v) \\
&\quad = (P \otimes P)\bigl(s(v \otimes w)\bigr)
\end{aligned}
$$
이다([[tensor-product-and-linear-maps|텐서곱과 선형사상의 공간]]의 (2)). [[universal-property-of-tensor-product|텐서곱의 보편 성질]]의 (4)에 의해 두 사상은 같다. $B \in \operatorname{Sym}^2 V$이면 $s_{V_1,V_1}((P \otimes P)(B)) = (P \otimes P)(s(B)) = (P \otimes P)(B)$이고, $B \in \wedge^2 V$이면 $P \otimes P$의 선형성에 의해 $s_{V_1,V_1}((P \otimes P)(B)) = (P \otimes P)(-B) = -(P \otimes P)(B)$이다. $V_1 = V$이면 이것이 두 부분공간이 $P \otimes P$-불변이라는 말이다.

**(6)** $n = 0$이면 $V \otimes V = \{0\}$이고 $V = \{0\}$이므로 양쪽은 대각합의 정의에 의해 $0$이다. $n \ge 1$이라 하자. $H = [P]_{\mathcal{B}}$($\mathcal{B} = b_1, \dots, b_n$)의 $(i, j)$ 성분을 $h_{i,j}$로 쓰면 [[dual-map|쌍대사상]]의 (4)의 (i)에 의해 $h_{i,j} = b_i^\vee(Pb_j)$이다. 나열 $h : \{1, \dots, n^2\} \to X$를 하나 잡으면, [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (2)의 (iii)에 의해 $k$번째 항이 $h(k) = (i, j)$일 때의 $b_i \otimes b_j$인 열 $\mathcal{D}$는 $V \otimes V$의 기저이고, 이 기저에 관한 $B$의 $k$번째 좌표는 $B(b_i^\vee, b_j^\vee)$이다. [[tensor-product-and-linear-maps|텐서곱과 선형사상의 공간]]의 (2)에 의해
$$
\begin{aligned}
&\bigl(s \circ (P \otimes P)\bigr)(b_i \otimes b_j) \\
&\quad = s(Pb_i \otimes Pb_j) = Pb_j \otimes Pb_i
\end{aligned}
$$
이므로, [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]]의 (2)에 의해 $[s \circ (P \otimes P)]_{\mathcal{D}}$의 $(k, k)$ 성분은
$$
\begin{aligned}
&(Pb_j \otimes Pb_i)(b_i^\vee, b_j^\vee) \\
&\quad = b_i^\vee(Pb_j)\, b_j^\vee(Pb_i) = h_{i,j}\, h_{j,i}
\end{aligned}
$$
이다. $(i, j) \in X$에서의 값이 $h_{i,j}\, h_{j,i}$인 함수를 $r : X \to \mathbb{C}$로 두면, 대각합의 정의와 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 정의, (9), (2)의 (i)에 의해
$$
\begin{aligned}
&\operatorname{tr}\bigl(s \circ (P \otimes P)\bigr) \\
&\quad = \sum_{k=1}^{n^2} r(h(k)) = \sum_{(i, j) \in X} r(i, j) \\
&\quad = \sum_{i=1}^{n} \sum_{j=1}^{n} h_{i,j}\, h_{j,i}
\end{aligned}
$$
이다. 한편 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]]의 (4)에 의해 $[P \circ P]_{\mathcal{B}} = HH$이고, [[matrix-product-over-a-ring|환 위의 행렬의 곱]]의 정의에 의해 $HH$의 $(i, i)$ 성분은 $\sum_{j=1}^{n} h_{i,j}\, h_{j,i}$이므로, 대각합의 정의에 의해 $\operatorname{tr}(P \circ P)$도 위의 이중 합이다.

**(7)** $T = P \otimes P$, $U = s \circ T$로 두자. (5)에 의해 $\operatorname{Sym}^2 V$와 $\wedge^2 V$는 $T$-불변이다. $B \in \operatorname{Sym}^2 V$이면 $T(B) \in \operatorname{Sym}^2 V$이므로 $U(B) = s(T(B)) = T(B)$이고, $B \in \wedge^2 V$이면 $T(B) \in \wedge^2 V$이므로 $U(B) = -T(B)$이다. 그래서 두 부분공간은 $U$-불변이고 $U|_{\operatorname{Sym}^2 V} = T|_{\operatorname{Sym}^2 V}$, $U|_{\wedge^2 V} = -T|_{\wedge^2 V}$이다. (2)에 의해 $\operatorname{Sym}^2 V + \wedge^2 V = V \otimes V$이고 $\operatorname{Sym}^2 V \cap \wedge^2 V = \{0\}$이므로, $a = \operatorname{tr}(T|_{\operatorname{Sym}^2 V})$, $c = \operatorname{tr}(T|_{\wedge^2 V})$로 두면 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (5)의 (i)을 $T$와 $U$에 쓰고 같은 항목의 (3)의 (i)을 쓴 것으로
$$
\operatorname{tr} T = a + c, \qquad \operatorname{tr} U = a - c
$$
이다. [[tensor-product-of-linear-maps|선형사상의 텐서곱과 그 대각합]]의 (6)에 의해 $\operatorname{tr} T = (\operatorname{tr} P)^2$이고 (6)에 의해 $\operatorname{tr} U = \operatorname{tr}(P \circ P)$이다. 두 식을 더하고 빼면 $2a = (\operatorname{tr} P)^2 + \operatorname{tr}(P \circ P)$, $2c = (\operatorname{tr} P)^2 - \operatorname{tr}(P \circ P)$이고, $\mathbb{C}$에서 $2$로 나누면 뒤 문장이다.
:::

## 예시와 반례

:::example[ℂ² 의 대칭 제곱과 교대 제곱]
$V = \mathbb{C}^2$, 표준기저 $e_1, e_2$라 하자. $Y_{\le} = \{(1, 1), (1, 2), (2, 2)\}$, $Y_{<} = \{(1, 2)\}$이므로 (4)에 의해
$$
\begin{gathered}
2\,(e_1 \otimes e_1),\quad e_1 \otimes e_2 + e_2 \otimes e_1, \\
2\,(e_2 \otimes e_2)
\end{gathered}
$$
가 $\operatorname{Sym}^2 \mathbb{C}^2$의 기저이고 $e_1 \otimes e_2 - e_2 \otimes e_1$이 $\wedge^2 \mathbb{C}^2$의 기저이다. 차원은 $3$과 $1$이고 $2 \cdot 3 = 2 \cdot (2 + 1)$, $2 \cdot 1 = 2 \cdot (2 - 1)$로 (4)의 (iii)과 맞으며, 합은 $4 = \dim_{\mathbb{C}}(\mathbb{C}^2 \otimes \mathbb{C}^2)$이다. (2)에 의해
$$
\begin{aligned}
e_1 \otimes e_2 &= \tfrac{1}{2}(e_1 \otimes e_2 + e_2 \otimes e_1) \\
&\quad + \tfrac{1}{2}(e_1 \otimes e_2 - e_2 \otimes e_1)
\end{aligned}
$$
이다.
:::

:::example[ℂ² 의 교대 텐서와 $P \otimes P$]
$a, b, c, d \in \mathbb{C}$이고 $P \in L(\mathbb{C}^2, \mathbb{C}^2)$가 $Pe_1 = ae_1 + ce_2$, $Pe_2 = be_1 + de_2$인 사상이라 하자. [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (1)로 전개하면 $e_1 \otimes e_1$과 $e_2 \otimes e_2$의 항은 지워지고
$$
\begin{aligned}
&(P \otimes P)(e_1 \otimes e_2 - e_2 \otimes e_1) \\
&\quad = Pe_1 \otimes Pe_2 - Pe_2 \otimes Pe_1 \\
&\quad = (ad - bc)(e_1 \otimes e_2 - e_2 \otimes e_1)
\end{aligned}
$$
이다. (5)대로 교대 텐서가 교대 텐서로 갔고, $\wedge^2 \mathbb{C}^2$가 1차원이므로 $P \otimes P$는 그 위에서 $ad - bc$를 곱하는 사상이다.
:::

:::counterexample[$\mathbb{C}^2$ 에서 $e_1 \otimes e_2$는 대칭 텐서도 교대 텐서도 아니다]
$s(e_1 \otimes e_2) = e_2 \otimes e_1$이다. $(e_2 \otimes e_1)(e_1^\vee, e_2^\vee) = 0$이고 $(e_1 \otimes e_2)(e_1^\vee, e_2^\vee) = 1$이므로 $s(e_1 \otimes e_2)$는 $e_1 \otimes e_2$와도 $-(e_1 \otimes e_2)$와도 다르다. 그래서 $\operatorname{Sym}^2 V \cup \wedge^2 V$는 $V \otimes V$ 전체가 아니고, (2)의 분해는 합집합이 아니라 합으로 하는 분해이다.
:::

## 확인 질문

:::check[$\dim_{\mathbb{C}} V = 1$이면 $\operatorname{Sym}^2 V$와 $\wedge^2 V$는 무엇인가?]
(4)의 (iii)에 의해 $\dim_{\mathbb{C}} \wedge^2 V = 0$, 곧 $\wedge^2 V = \{0\}$이고, $2 \dim_{\mathbb{C}} \operatorname{Sym}^2 V = 2$이므로 $\operatorname{Sym}^2 V$는 1차원이다. (2)에 의해 $\operatorname{Sym}^2 V = V \otimes V$이다.
:::

:::check[$\dim_{\mathbb{C}} V = 3$이면 두 차원은 얼마인가?]
$2 \dim_{\mathbb{C}} \operatorname{Sym}^2 V = 12$, $2 \dim_{\mathbb{C}} \wedge^2 V = 6$이므로 $6$과 $3$이다. 합은 $9 = 3^2$이다.
:::

:::check[$\lambda \in \mathbb{C}$이고 $P = \lambda\, i_V$이면 $P \otimes P$는 $\wedge^2 V$ 위에서 무엇인가?]
[[tensor-product-of-linear-maps|선형사상의 텐서곱과 그 대각합]]의 (2)와 (3)에 의해 $P \otimes P = \lambda^2\, i_{V \otimes V}$이므로 $\wedge^2 V$의 원소마다 $\lambda^2$을 곱한다. 위의 예에서 $a = d = \lambda$, $b = c = 0$이면 $ad - bc = \lambda^2$과 맞는다.
:::
