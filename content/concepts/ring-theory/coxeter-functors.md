---
title: 콕세터 함자
title_en: Coxeter Functors
aliases: [퀴버의 콕세터 함자, 콕세터 함자와 콕세터 변환, 한 바퀴의 반사 함자, Coxeter functor, Coxeter functors, Coxeter functor of a quiver]
kind: theorem
field: ring-theory
msc: ["16G20"]
level: undergrad
summary: 방향 있는 순환이 없는 퀴버에서 허용 순서를 따라 모든 꼭짓점의 반사 함자를 한 번씩 합성하면, 같은 퀴버의 표현을 같은 퀴버의 표현으로 보내는 콕세터 함자가 된다. 이 함자가 영으로 보내는 직기약 표현은 꼭짓점의 개수만큼뿐이고, 나머지 직기약 표현은 직기약 표현으로 보내며 차원벡터를 콕세터 변환으로 옮긴다. 영으로 가는 것은 꼭짓점의 사영표현이고, 거꾸로 도는 함자에서는 단사표현이다.
requires: [field, dual-quiver-representation, projective-representations-of-a-quiver, injective-representations-of-a-quiver, reflection-functors-are-almost-inverse, quiver, path-in-a-quiver, representation-of-a-quiver, reflections-on-dimension-vectors, coxeter-transformation-of-a-dynkin-quiver, sinks-sources-and-admissible-orderings, indecomposable-module, reflection-functor, reflection-functors-and-indecomposables, reflection-functors-preserve-hom]
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "3.4 Coxeter functors, 정의와 Lemma 3.4.2, Proposition 3.4.3, pp.11–12; Proposition 7.3.2, p.24; 9.3 Kronecker quiver representations, p.31"
    checked: original
    note: "출처는 허용 순서를 정하고 콕세터 함자를 C^+, C^- 로 정의한다. Lemma 3.4.2 는 사영표현 P(i) 와 단사표현 I(i) 가 단순표현에 반사 함자를 차례로 쓴 것과 동형이라는 것과 그 차원벡터의 식이다. Proposition 3.4.3 은 직기약 표현 X 가 어떤 P(i) 와 동형이면 C^+ X = 0 이고 그 밖에는 C^- C^+ X 가 X 와 동형이라는 것과, I(i) 와 C^- 에 대한 같은 진술이다. 이 항목은 단순표현에 반사 함자를 차례로 쓴 표현을 T_k^+, T_k^- 로 적어 0 이 되는 조건을 먼저 보이고, 그것이 P(i), I(i) 와 동형이라는 것은 (6)에 둔다. 출처는 P(i) 의 차원벡터를 귀납으로 계산해 이것을 얻고, (6)의 증명은 싱크에서 반사한 P(j) 가 뒤집은 퀴버의 P(j) 라는 것을 경로로 보인다. Proposition 7.3.2 는 직기약인 사영표현을 직합인자로 갖지 않는 두 표현 사이에서 C^+ 가 Hom 의 동형을 준다는 것이고, (5)의 첫째 문장은 V 가 직기약 표현일 때 W 에 가정을 두지 않고 같은 것을 적는다. 예시 '크로네커 퀴버에서 차원벡터의 움직임'의 (0, 1), (2, 3) 과 (1, 0), (3, 2) 는 9.3 에서 C^- 와 C^+ 를 P(2) 와 I(1) 에 쓴 표현의 차원벡터이다. 두 함자가 허용 순서에 상관없다는 출처의 Lemma 3.4.1 은 다루지 않는다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체 위 무작위 표현의 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q$는 비순환 [[quiver|퀴버]]이며 $n = |Q_0|$이다. 비순환 퀴버는 [[path-in-a-quiver|퀴버의 경로와 방향 있는 순환]]의 것이다. 표현, 사상, 차원벡터, $\mathsf{S}_i$, $\mathbb{Z}^{Q_0}$은 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것이고, 꼭짓점의 반사 $s_i$는 [[reflections-on-dimension-vectors|차원벡터의 반사]]의 것, 반사 함자 $\mathcal{R}_i^+$, $\mathcal{R}_i^-$는 [[reflection-functor|반사 함자]]의 것, 직기약 표현은 [[indecomposable-module|직기약가군과 직기약 표현]]의 것이다. $i_1, \dots, i_n$은 $Q$의 허용 순서이고, $0 \le k \le n$일 때 $Q^{[k]}$는 $i_1, \dots, i_k$에서 차례로 뒤집은 퀴버이다([[sinks-sources-and-admissible-orderings|퀴버의 허용 순서]]). $Q^{[0]} = Q^{[n]} = Q$이다. $c = s_{i_n} \circ \cdots \circ s_{i_1}$은 이 순서가 정하는 [[coxeter-transformation-of-a-dynkin-quiver|콕세터 변환]]이고 $c^{-1} = s_{i_1} \circ \cdots \circ s_{i_n}$이다. (2)부터 표현은 모두 유한차원이다. 사영표현과 $\mathsf{P}_i$는 [[projective-representations-of-a-quiver|퀴버의 사영표현]]의 것, 단사표현과 $\mathsf{I}_i$는 [[injective-representations-of-a-quiver|퀴버의 단사표현]]의 것이다.

**콕세터 함자.** 표현과 사상에 반사 함자를 차례로 쓰는
$$
\begin{aligned}
\mathcal{C}^+ &= \mathcal{R}_{i_n}^+ \cdots \mathcal{R}_{i_2}^+\mathcal{R}_{i_1}^+, \\
\mathcal{C}^- &= \mathcal{R}_{i_1}^- \cdots \mathcal{R}_{i_{n-1}}^-\mathcal{R}_{i_n}^-
\end{aligned}
$$
를 이 허용 순서가 정하는 **콕세터 함자**(Coxeter functor)라 한다. $\mathcal{C}^+$에서는 $\mathcal{R}_{i_1}^+$를, $\mathcal{C}^-$에서는 $\mathcal{R}_{i_n}^-$를 가장 먼저 쓴다.

**영으로 가는 표현.** $1 \le k \le n$일 때 $Q$의 표현 $\mathsf{T}_k^+$, $\mathsf{T}_k^-$를
$$
\begin{aligned}
\mathsf{T}_k^+ &= \mathcal{R}_{i_1}^-\mathcal{R}_{i_2}^- \cdots \mathcal{R}_{i_{k-1}}^-\,\mathsf{S}_{i_k}, \\
\mathsf{T}_k^- &= \mathcal{R}_{i_n}^+\mathcal{R}_{i_{n-1}}^+ \cdots \mathcal{R}_{i_{k+1}}^+\,\mathsf{S}_{i_k}
\end{aligned}
$$
로 정한다. 첫째 줄의 $\mathsf{S}_{i_k}$는 $Q^{[k-1]}$의 표현이고 둘째 줄의 $\mathsf{S}_{i_k}$는 $Q^{[k]}$의 표현이다. $\mathsf{T}_1^+ = \mathsf{S}_{i_1}$, $\mathsf{T}_n^- = \mathsf{S}_{i_n}$이다.

다음이 성립한다.

1. (정해진다) $V$가 $Q$의 표현이면 $\mathcal{C}^+V$와 $\mathcal{C}^-V$는 $Q$의 표현이고, $f : V \to W$가 사상이면 $\mathcal{C}^+f : \mathcal{C}^+V \to \mathcal{C}^+W$와 $\mathcal{C}^-f : \mathcal{C}^-V \to \mathcal{C}^-W$는 사상이다. $\mathcal{C}^+$와 $\mathcal{C}^-$는 항등사상, 합성, 사상의 합과 스칼라배를 보존하고, 동형인 표현을 동형인 표현으로 보내며, 유한 개의 표현의 직합을 그 상들의 직합과 동형인 표현으로 보낸다.
2. (영으로 가는 직기약 표현) $1 \le k \le n$이면 $\mathsf{T}_k^+$와 $\mathsf{T}_k^-$는 $Q$의 직기약 표현이고 $\mathcal{C}^+\mathsf{T}_k^+ = 0$, $\mathcal{C}^-\mathsf{T}_k^- = 0$이며
   $$
   \begin{aligned}
   \underline{\dim}\,\mathsf{T}_k^+ &= (s_{i_1} \circ \cdots \circ s_{i_{k-1}})(e_{i_k}), \\
   \underline{\dim}\,\mathsf{T}_k^- &= (s_{i_n} \circ \cdots \circ s_{i_{k+1}})(e_{i_k})
   \end{aligned}
   $$
   이다. $\mathsf{T}_1^+, \dots, \mathsf{T}_n^+$는 어느 둘도 동형이 아니고, $\mathsf{T}_1^-, \dots, \mathsf{T}_n^-$도 그렇다.
3. ($\mathcal{C}^+$의 판정) $V$가 $Q$의 직기약 표현이면 다음은 서로 같다.
   - (가) $V$는 $\mathsf{T}_1^+, \dots, \mathsf{T}_n^+$ 가운데 어느 것과도 동형이 아니다.
   - (나) $\mathcal{C}^+V \ne 0$이다.
   - (다) $\mathcal{C}^+V$는 직기약 표현이다.
   - (라) $\mathcal{C}^-\mathcal{C}^+V \cong V$이다.
   - (마) $\underline{\dim}\,\mathcal{C}^+V = c(\underline{\dim}\,V)$이다.
   - (바) $c(\underline{\dim}\,V) \ge 0$이다.
4. ($\mathcal{C}^-$의 판정) $V$가 $Q$의 직기약 표현이면 다음은 서로 같다.
   - (가) $V$는 $\mathsf{T}_1^-, \dots, \mathsf{T}_n^-$ 가운데 어느 것과도 동형이 아니다.
   - (나) $\mathcal{C}^-V \ne 0$이다.
   - (다) $\mathcal{C}^-V$는 직기약 표현이다.
   - (라) $\mathcal{C}^+\mathcal{C}^-V \cong V$이다.
   - (마) $\underline{\dim}\,\mathcal{C}^-V = c^{-1}(\underline{\dim}\,V)$이다.
   - (바) $c^{-1}(\underline{\dim}\,V) \ge 0$이다.
5. (사상의 공간) $V$, $W$가 $Q$의 표현이라 하자. $V$가 직기약 표현이고 $\mathcal{C}^+V \ne 0$이면, $f$를 $\mathcal{C}^+f$로 보내는 함수는 동형사상 $\operatorname{Hom}_Q(V, W) \to \operatorname{Hom}_Q(\mathcal{C}^+V, \mathcal{C}^+W)$이다. $W$가 직기약 표현이고 $\mathcal{C}^-W \ne 0$이면, $f$를 $\mathcal{C}^-f$로 보내는 함수는 동형사상 $\operatorname{Hom}_Q(V, W) \to \operatorname{Hom}_Q(\mathcal{C}^-V, \mathcal{C}^-W)$이다.
6. (사영표현과 단사표현) $1 \le k \le n$이면 $\mathsf{T}_k^+ \cong \mathsf{P}_{i_k}$이고 $\mathsf{T}_k^- \cong \mathsf{I}_{i_k}$이다. 따라서 $Q$의 직기약 표현 $V$에 대하여, $\mathcal{C}^+V = 0$인 것은 정확히 $V$가 사영표현일 때이고, $\mathcal{C}^-V = 0$인 것은 정확히 $V$가 단사표현일 때이다.
:::

:::english
$F$ is a field, $Q$ is an acyclic quiver and $n = |Q_0|$. Acyclic quivers are those of the item on paths in a quiver. Representations, morphisms, dimension vectors, $\mathsf{S}_i$ and $\mathbb{Z}^{Q_0}$ are those of the item on representations of a quiver; the reflection $s_i$ at a vertex is that of the item on reflections on dimension vectors; the reflection functors $\mathcal{R}_i^+$, $\mathcal{R}_i^-$ are those of the item on reflection functors; and indecomposable representations are those of the item on indecomposable modules and representations. $i_1, \dots, i_n$ is an admissible ordering of $Q$, and for $0 \le k \le n$, $Q^{[k]}$ is the quiver obtained by reversing at $i_1, \dots, i_k$ in turn, as in the item on admissible orderings. $Q^{[0]} = Q^{[n]} = Q$. $c = s_{i_n} \circ \cdots \circ s_{i_1}$ is the Coxeter transformation determined by this ordering, and $c^{-1} = s_{i_1} \circ \cdots \circ s_{i_n}$. From (2) on, all representations are finite-dimensional. Projective representations and $\mathsf{P}_i$ are those of the item on projective representations of a quiver, and injective representations and $\mathsf{I}_i$ are those of the item on injective representations.

**Coxeter functors.** The rules
$$
\begin{aligned}
\mathcal{C}^+ &= \mathcal{R}_{i_n}^+ \cdots \mathcal{R}_{i_2}^+\mathcal{R}_{i_1}^+, \\
\mathcal{C}^- &= \mathcal{R}_{i_1}^- \cdots \mathcal{R}_{i_{n-1}}^-\mathcal{R}_{i_n}^-
\end{aligned}
$$
applying reflection functors in turn to representations and morphisms are called the **Coxeter functors** determined by this admissible ordering. In $\mathcal{C}^+$ the first to be applied is $\mathcal{R}_{i_1}^+$, and in $\mathcal{C}^-$ it is $\mathcal{R}_{i_n}^-$.

**Representations sent to zero.** For $1 \le k \le n$ define representations $\mathsf{T}_k^+$, $\mathsf{T}_k^-$ of $Q$ by
$$
\begin{aligned}
\mathsf{T}_k^+ &= \mathcal{R}_{i_1}^-\mathcal{R}_{i_2}^- \cdots \mathcal{R}_{i_{k-1}}^-\,\mathsf{S}_{i_k}, \\
\mathsf{T}_k^- &= \mathcal{R}_{i_n}^+\mathcal{R}_{i_{n-1}}^+ \cdots \mathcal{R}_{i_{k+1}}^+\,\mathsf{S}_{i_k}.
\end{aligned}
$$
$\mathsf{S}_{i_k}$ is a representation of $Q^{[k-1]}$ in the first line and of $Q^{[k]}$ in the second. $\mathsf{T}_1^+ = \mathsf{S}_{i_1}$ and $\mathsf{T}_n^- = \mathsf{S}_{i_n}$.

The following hold.

1. (Well defined) If $V$ is a representation of $Q$, then $\mathcal{C}^+V$ and $\mathcal{C}^-V$ are representations of $Q$, and if $f : V \to W$ is a morphism, then $\mathcal{C}^+f : \mathcal{C}^+V \to \mathcal{C}^+W$ and $\mathcal{C}^-f : \mathcal{C}^-V \to \mathcal{C}^-W$ are morphisms. $\mathcal{C}^+$ and $\mathcal{C}^-$ preserve identities, composition, and sums and scalar multiples of morphisms; they send isomorphic representations to isomorphic representations, and send a direct sum of finitely many representations to a representation isomorphic to the direct sum of the images.
2. (Indecomposables sent to zero) For $1 \le k \le n$, $\mathsf{T}_k^+$ and $\mathsf{T}_k^-$ are indecomposable representations of $Q$, $\mathcal{C}^+\mathsf{T}_k^+ = 0$, $\mathcal{C}^-\mathsf{T}_k^- = 0$, and
   $$
   \begin{aligned}
   \underline{\dim}\,\mathsf{T}_k^+ &= (s_{i_1} \circ \cdots \circ s_{i_{k-1}})(e_{i_k}), \\
   \underline{\dim}\,\mathsf{T}_k^- &= (s_{i_n} \circ \cdots \circ s_{i_{k+1}})(e_{i_k}).
   \end{aligned}
   $$
   No two of $\mathsf{T}_1^+, \dots, \mathsf{T}_n^+$ are isomorphic, and likewise for $\mathsf{T}_1^-, \dots, \mathsf{T}_n^-$.
3. (Criterion for $\mathcal{C}^+$) If $V$ is an indecomposable representation of $Q$, the following are equivalent.
   - (a) $V$ is not isomorphic to any of $\mathsf{T}_1^+, \dots, \mathsf{T}_n^+$.
   - (b) $\mathcal{C}^+V \ne 0$.
   - (c) $\mathcal{C}^+V$ is indecomposable.
   - (d) $\mathcal{C}^-\mathcal{C}^+V \cong V$.
   - (e) $\underline{\dim}\,\mathcal{C}^+V = c(\underline{\dim}\,V)$.
   - (f) $c(\underline{\dim}\,V) \ge 0$.
4. (Criterion for $\mathcal{C}^-$) If $V$ is an indecomposable representation of $Q$, the following are equivalent.
   - (a) $V$ is not isomorphic to any of $\mathsf{T}_1^-, \dots, \mathsf{T}_n^-$.
   - (b) $\mathcal{C}^-V \ne 0$.
   - (c) $\mathcal{C}^-V$ is indecomposable.
   - (d) $\mathcal{C}^+\mathcal{C}^-V \cong V$.
   - (e) $\underline{\dim}\,\mathcal{C}^-V = c^{-1}(\underline{\dim}\,V)$.
   - (f) $c^{-1}(\underline{\dim}\,V) \ge 0$.
5. (Spaces of morphisms) Let $V$, $W$ be representations of $Q$. If $V$ is indecomposable and $\mathcal{C}^+V \ne 0$, then sending $f$ to $\mathcal{C}^+f$ is an isomorphism $\operatorname{Hom}_Q(V, W) \to \operatorname{Hom}_Q(\mathcal{C}^+V, \mathcal{C}^+W)$. If $W$ is indecomposable and $\mathcal{C}^-W \ne 0$, then sending $f$ to $\mathcal{C}^-f$ is an isomorphism $\operatorname{Hom}_Q(V, W) \to \operatorname{Hom}_Q(\mathcal{C}^-V, \mathcal{C}^-W)$.
6. (Projective and injective representations) For $1 \le k \le n$, $\mathsf{T}_k^+ \cong \mathsf{P}_{i_k}$ and $\mathsf{T}_k^- \cong \mathsf{I}_{i_k}$. Hence for an indecomposable representation $V$ of $Q$, $\mathcal{C}^+V = 0$ exactly when $V$ is projective, and $\mathcal{C}^-V = 0$ exactly when $V$ is injective.
:::

## 직관

반사 함자를 한 번 쓰면 퀴버가 바뀝니다. 그래서 반사하기 전과 후의 표현을 바로 견줄 수 없습니다. 허용 순서를 따라 모든 꼭짓점을 한 번씩 거치면 화살표마다 두 번 뒤집혀 같은 퀴버로 돌아오므로, 그제서야 "$V$를 옮긴 것"과 $V$가 같은 자리에 놓입니다. 콕세터 함자는 이렇게 한 바퀴를 도는 조작입니다.

한 바퀴 도는 동안 $k$번째에 사라지는 직기약 표현은 그 순간에 $\mathsf{S}_{i_k}$가 되어 있던 것 하나뿐입니다. 온 길을 거꾸로 되짚으면 그것이 처음에 무엇이었는지 알 수 있고, 그것이 $\mathsf{T}_k^+$입니다. 꼭짓점이 $n$개이니 한 바퀴에 사라지는 것도 $n$개입니다. 살아남은 것은 직기약인 채로, 차원벡터만 $c$로 옮겨져 돌아옵니다.

$\mathsf{T}_k^+$는 이미 아는 표현입니다. $\mathsf{P}_j$는 $j$에서 시작하는 경로를 기저로 합니다. $j$ 아닌 싱크 $i$에 이르는 경로는 마지막 화살표 하나와 그 앞의 경로로 나뉘므로, $i$의 공간은 들어오는 공간을 모두 모은 것과 똑같고 관계식이 없습니다. 그래서 $i$에서 반사하면 $i$의 공간만 사라지고, 남는 것은 화살표를 뒤집은 퀴버에서 $j$로부터 시작하는 경로들입니다. 이렇게 앞의 꼭짓점을 하나씩 지우다가 $j$ 자신이 싱크가 되면 $\mathsf{S}_j$만 남습니다.

차원벡터를 보고 사라졌는지를 아는 것도 됩니다. 중간에 한 번 음수가 나오면 그 자리의 수 $-1$은 그 바퀴가 끝날 때까지 그대로 남습니다. 그 꼭짓점은 이미 지나갔기 때문입니다. 그래서 중간의 벡터를 모두 볼 필요 없이 $c(\underline{\dim}\,V)$만 보면 됩니다.

## 증명

:::idea
한 바퀴를 $n$번의 반사로 보고 반사 함자와 직기약 표현의 (3)을 $T = n$에 쓴다. 꼭짓점마다 한 번만 거치므로, 어떤 꼭짓점의 좌표는 그 차례가 지나면 바뀌지 않고 그 차례가 오기 전에는 처음 값 그대로이다.
:::

:::hint
$\mathsf{S}_{i_k}$에 $\mathcal{R}_{i_{k-1}}^-, \dots, \mathcal{R}_{i_1}^-$를 쓰는 동안 꼭짓점 $i_k$의 공간은 어떻게 되는가?
:::

:::hint
$V^{[k-1]} \cong \mathsf{S}_{i_k}$이면 $x^{[k]} = -e_{i_k}$이다. 그 뒤의 반사가 꼭짓점 $i_k$의 좌표를 바꾸는가?
:::

:::proof
$1 \le k \le n$이라 하자. $i_1, \dots, i_n$은 $Q$의 싱크의 열이고, 허용 순서의 항목의 (1)의 (ii)에 의해 $i_n, \dots, i_1$은 $Q^{[n]} = Q$의 소스의 열이며 그 처음 $r$개로 뒤집은 퀴버는 $Q^{[n-r]}$이다. 그러므로 $\mathcal{R}_{i_k}^+$는 $Q^{[k-1]}$의 표현을 $Q^{[k]}$의 표현으로, $\mathcal{R}_{i_k}^-$는 $Q^{[k]}$의 표현을 $Q^{[k-1]}$의 표현으로 보낸다. 이것으로 $\mathcal{C}^+$, $\mathcal{C}^-$, $\mathsf{T}_k^+$, $\mathsf{T}_k^-$가 정해지고 넷 모두 $Q$의 표현을 준다. $s_{i_k}$를 두 번 쓰면 항등함수이므로 진술의 $c^{-1}$은 $c$의 역함수이다. (1)은 [[reflection-functor|반사 함자]]의 (1)의 (ii)와 (2)를 $n$번 쓴 것이다. 아래에서 (A), (B)는 [[reflection-functors-and-indecomposables|반사 함자와 직기약 표현]]의 (3)의 (i), (ii)이다.

반사 함자의 정의에서 $j \ne i$이면 $(\mathcal{R}_i^+V)_j = (\mathcal{R}_i^-V)_j = V_j$이고, $s_i(x)_j = x_j$이다. 이것을 (바꾸지 않음)이라 하자.

**(2)의 증명.** $\mathsf{T}_k^+$를 보자. $i_{k-1}, \dots, i_1$은 $Q^{[k-1]}$의 소스의 열이다(허용 순서의 항목의 (1)의 (ii)를 $i_1, \dots, i_{k-1}$에 쓴다). $Q^{[k-1]}$의 직기약 표현 $\mathsf{S}_{i_k}$에서 출발해 이 열을 따라 반사하면, 이 열에 $i_k$가 없으므로 (바꾸지 않음)에 의해 $i_k$의 공간은 끝까지 $F$이다. 따라서 마지막 표현 $\mathsf{T}_k^+$는 영표현이 아니고, (A)에 의해 $\mathsf{T}_k^+$는 $Q$의 직기약 표현이며 차원벡터는 $e_{i_k}$에 $s_{i_{k-1}}, \dots, s_{i_1}$을 차례로 쓴 것이고, $\mathcal{R}_{i_{k-1}}^+ \cdots \mathcal{R}_{i_1}^+\,\mathsf{T}_k^+ \cong \mathsf{S}_{i_k}$이다. $\mathcal{R}_{i_k}^+\,\mathsf{S}_{i_k} = 0$이고 영표현의 반사는 영표현이므로 $\mathcal{C}^+\mathsf{T}_k^+ = 0$이다. $r > k$이면 (바꾸지 않음)에 의해 $\mathsf{T}_k^+$는 $i_r$에서 $\{0\}$이고 $i_k$에서 $F$이다. 곧 $k$는 $\mathsf{T}_k^+$가 $i_r$에서 영공간이 아닌 가장 큰 $r$이므로, $k$가 다르면 동형이 아니다.

$\mathsf{T}_k^-$를 보자. $i_{k+1}, \dots, i_n$은 $Q^{[k]}$의 싱크의 열이고 $i_k$가 들어 있지 않다. $Q^{[k]}$의 직기약 표현 $\mathsf{S}_{i_k}$에서 출발해 이 열을 따라 반사하면 $i_k$의 공간은 끝까지 $F$이므로, (A)에 의해 $\mathsf{T}_k^-$는 $Q^{[n]} = Q$의 직기약 표현이고 차원벡터는 적은 것과 같으며 $\mathcal{R}_{i_{k+1}}^- \cdots \mathcal{R}_{i_n}^-\,\mathsf{T}_k^- \cong \mathsf{S}_{i_k}$이다. $\mathcal{R}_{i_k}^-\,\mathsf{S}_{i_k} = 0$이므로 $\mathcal{C}^-\mathsf{T}_k^- = 0$이다. $r < k$이면 $\mathsf{T}_k^-$는 $i_r$에서 $\{0\}$이고 $i_k$에서 $F$이다. 곧 $k$는 영공간이 아닌 가장 작은 $r$이므로, $k$가 다르면 동형이 아니다.

**(3)의 증명.** (A)를 싱크의 열 $i_1, \dots, i_n$과 $T = n$에 쓴다. $V^{[n]} = \mathcal{C}^+V$이고 $x = \underline{\dim}\,V$이면 $x^{[n]} = c(x)$이다. (나)이면 (A)에 의해 (다), (라), (마), (바)가 성립한다. (다)이면 (나)이다.

(나)가 아니라 하자. (A)와 (B)에 의해 $V^{[k-1]} \cong \mathsf{S}_{i_k}$인 $k$가 있고 $V \cong \mathcal{R}_{i_1}^- \cdots \mathcal{R}_{i_{k-1}}^-\,\mathsf{S}_{i_k} = \mathsf{T}_k^+$이므로 (가)가 아니다. $\mathcal{C}^-\mathcal{C}^+V = 0 \not\cong V$이므로 (라)가 아니다. $x^{[k-1]} = e_{i_k}$이므로 $x^{[k]} = -e_{i_k}$이고, (바꾸지 않음)에 의해 $c(x) = x^{[n]}$의 $i_k$-좌표는 $-1$이다. 따라서 (바)가 아니고, $\underline{\dim}\,\mathcal{C}^+V = 0 \ne c(x)$이므로 (마)도 아니다. 끝으로 (가)가 아니면 (2)에 의해 $\mathcal{C}^+V = 0$이므로 (나)가 아니다.

**(4)의 증명.** (A)를 소스의 열 $i_n, \dots, i_1$과 $T = n$에 쓴다. 마지막 표현은 $\mathcal{C}^-V$이고, $x = \underline{\dim}\,V$를 이 열을 따라 반사한 마지막 벡터는 $c^{-1}(x)$이다. (나)이면 (A)에 의해 (다), (라), (마), (바)가 성립하고, (다)이면 (나)이다. (나)가 아니면 (A)와 (B)에 의해 $\mathcal{R}_{i_{k+1}}^- \cdots \mathcal{R}_{i_n}^-\,V \cong \mathsf{S}_{i_k}$인 $k$가 있고 $V \cong \mathcal{R}_{i_n}^+ \cdots \mathcal{R}_{i_{k+1}}^+\,\mathsf{S}_{i_k} = \mathsf{T}_k^-$이므로 (가)가 아니다. $\mathcal{C}^+\mathcal{C}^-V = 0 \not\cong V$이다. $i_k$에서 반사한 직후의 벡터는 $-e_{i_k}$이고 그 뒤에는 $i_{k-1}, \dots, i_1$에서만 반사하므로 $c^{-1}(x)$의 $i_k$-좌표는 $-1$이다. 따라서 (라), (바), (마)가 모두 아니다. (가)가 아니면 (2)에 의해 (나)가 아니다.

**(5)의 증명.** 첫 문장은 [[reflection-functors-preserve-hom|반사 함자와 사상의 공간]]의 (4)의 (i)을 싱크의 열 $i_1, \dots, i_n$에, 둘째 문장은 (4)의 (ii)를 소스의 열 $i_n, \dots, i_1$에 쓴 것이다.

**(6)의 증명.** 비순환 퀴버 $Q$의 $\mathsf{P}_j$를 $\mathsf{P}_j(Q)$로 쓴다. 먼저 다음을 보인다. (C) $Q$가 비순환 퀴버이고 $i$가 $Q$의 싱크이며 $\sigma_iQ$도 비순환 퀴버이고 $j \ne i$이면 $\mathsf{P}_j(Q) \cong \mathcal{R}_i^-\,\mathsf{P}_j(\sigma_iQ)$이다.

$V = \mathsf{P}_j(Q)$라 하자. 퀴버의 사영표현의 (1)의 (i)에 의해 $V_l$의 기저는 $\operatorname{Path}_Q(j, l)$이고 화살표 $a$는 $p$를 $ap$로 보낸다. $V_i^{\mathrm{in}}$의 기저는, $\mathsf{t}(a) = i$인 $a$와 $p \in \operatorname{Path}_Q(j, \mathsf{s}(a))$마다 $a$에서만 $p$인 모임이고, $\xi_{V,i}$는 이것을 $ap$로 보낸다. $j \ne i$이므로 $j$에서 $i$로 가는 경로는 길이가 $1$ 이상이고 $ap$ 꼴로 꼭 한 가지로 적힌다. 곧 $\xi_{V,i}$는 기저를 기저로 일대일로 보내는 동형사상이다. 그러므로 $(\mathcal{R}_i^+V)_i = \{0\}$이다. $l \ne i$이면 $j$에서 $l$로 가는 경로는 $Q$에서는 $i$가 싱크이고 $\sigma_iQ$에서는 $i$가 소스이므로 어느 쪽에서도 $i$를 지나지 않고, $i$에 붙지 않은 화살표는 두 퀴버에서 같다. 따라서 $\operatorname{Path}_Q(j, l) = \operatorname{Path}_{\sigma_iQ}(j, l)$이고, $\operatorname{Path}_{\sigma_iQ}(j, i) = \emptyset$이다. 곧 $\mathcal{R}_i^+V$와 $\mathsf{P}_j(\sigma_iQ)$는 $i$에서 영공간이고 다른 꼭짓점과 $i$에 붙지 않은 화살표에서 같으며, $i$에 붙은 화살표에서는 둘 다 영사상이므로 동형이다. $\xi_{V,i}$가 전사이므로 [[reflection-functors-are-almost-inverse|두 반사 함자의 합성]]의 (1)의 (ii)에 의해 $V \cong \mathcal{R}_i^-\mathcal{R}_i^+V$이고 (C)가 나온다.

$1 \le k \le n$이라 하자. 허용 순서의 항목의 (3)의 (i)에 의해 $Q^{[0]}, \dots, Q^{[k-1]}$은 비순환 퀴버이다. $i_1, \dots, i_{k-1}$은 $i_k$와 다르므로 (C)를 $Q^{[0]}, \dots, Q^{[k-2]}$와 $j = i_k$에 차례로 쓰면
$$
\begin{aligned}
\mathsf{P}_{i_k}(Q) &\cong \mathcal{R}_{i_1}^- \cdots \mathcal{R}_{i_{k-1}}^- \\
&\qquad \mathsf{P}_{i_k}(Q^{[k-1]})
\end{aligned}
$$
이다. $i_k$는 $Q^{[k-1]}$의 싱크이므로 퀴버의 사영표현의 (1)의 (iii)에 의해 $\mathsf{P}_{i_k}(Q^{[k-1]}) \cong \mathsf{S}_{i_k}$이고, 오른쪽은 $\mathsf{T}_k^+$와 동형이다.

$\mathsf{I}_{i_k} = \mathsf{P}_{i_k}(Q^{\mathrm{op}})^\vee$를 보자. 허용 순서의 항목의 (4)에 의해 $i_n, \dots, i_1$은 $Q^{\mathrm{op}}$의 허용 순서이고, $i_k$는 여기서 $n + 1 - k$번째이다. 반사 함자의 (5)의 (i)에 의해 반대 퀴버로 바꾸는 것과 한 꼭짓점에서 뒤집는 것은 차례를 바꾸어도 되므로, $Q^{\mathrm{op}}$를 $i_n, \dots, i_{k+1}$에서 차례로 뒤집은 퀴버는 $(Q^{[k]})^{\mathrm{op}}$이다. 방금 보인 것을 $Q^{\mathrm{op}}$에 쓰면
$$
\begin{aligned}
\mathsf{P}_{i_k}(Q^{\mathrm{op}}) &\cong \mathcal{R}_{i_n}^- \cdots \mathcal{R}_{i_{k+1}}^-\,\mathsf{S}_{i_k}
\end{aligned}
$$
이고 오른쪽의 $\mathsf{S}_{i_k}$는 $(Q^{[k]})^{\mathrm{op}}$의 표현이다. 반사 함자의 (5)의 (i)에 의해 소스 $i$를 갖는 퀴버의 유한차원 표현 $U$마다 $(\mathcal{R}_i^-U)^\vee \cong \mathcal{R}_i^+(U^\vee)$이다. 이것을 $i = i_n, \dots, i_{k+1}$에 차례로 쓰면 $\mathsf{I}_{i_k} \cong \mathcal{R}_{i_n}^+ \cdots \mathcal{R}_{i_{k+1}}^+(\mathsf{S}_{i_k}^\vee)$이다. [[dual-quiver-representation|퀴버의 쌍대표현]]의 (6)에 의해 $\mathsf{S}_{i_k}^\vee$는 $Q^{[k]}$의 $\mathsf{S}_{i_k}$와 동형이므로 $\mathsf{I}_{i_k} \cong \mathsf{T}_k^-$이다.

$V$가 직기약 표현이라 하자. (3)에 의해 $\mathcal{C}^+V = 0$인 것은 정확히 $V$가 어떤 $\mathsf{P}_{i_k}$와 동형일 때이고, 퀴버의 사영표현의 (3)의 (i), (ii)와 (5)의 (iii)에 의해 이것은 정확히 $V$가 사영표현일 때이다. (4)에 의해 $\mathcal{C}^-V = 0$인 것은 정확히 $V$가 어떤 $\mathsf{I}_{i_k}$와 동형일 때이고, 퀴버의 단사표현의 (1)의 (ii), (iii)과 (5)의 (iii)에 의해 이것은 정확히 $V$가 단사표현일 때이다.
:::

## 예시와 반례

:::example[한 줄 퀴버 1 → 2 → 3 의 콕세터 함자]
허용 순서는 $3, 2, 1$입니다. 차원벡터 $x = (x_1, x_2, x_3)$에 $s_3$, $s_2$, $s_1$을 차례로 쓰면 $c(x) = (-x_3,\ x_1 - x_3,\ x_2 - x_3)$입니다.

- $\mathsf{T}_1^+ = \mathsf{S}_3$, $\mathsf{T}_2^+$, $\mathsf{T}_3^+$의 차원벡터는 $(0, 0, 1)$, $(0, 1, 1)$, $(1, 1, 1)$이고, $c$는 이것들을 $(-1, -1, -1)$, $(-1, -1, 0)$, $(-1, 0, 0)$으로 보냅니다. 이 셋은 차례로 $\mathsf{P}_3$, $\mathsf{P}_2$, $\mathsf{P}_1$입니다. $2$에서 시작하는 경로는 $2$와 $3$에서 끝나는 것이 하나씩이므로 $\mathsf{P}_2$의 차원벡터가 $(0, 1, 1)$인 것과 맞습니다.
- $\mathsf{T}_1^-$, $\mathsf{T}_2^-$, $\mathsf{T}_3^-$의 차원벡터는 $(1, 1, 1)$, $(1, 1, 0)$, $(1, 0, 0)$이고, 이 셋은 차례로 $\mathsf{I}_3$, $\mathsf{I}_2$, $\mathsf{I}_1$입니다. $\mathsf{I}_2$의 기저는 $2$로 들어가는 경로에서 나옵니다.
- $c(1, 0, 0) = (0, 1, 0)$이고 $c(0, 1, 0) = (0, 0, 1)$이므로 $\mathcal{C}^+\mathsf{S}_1 \cong \mathsf{S}_2$이고 $\mathcal{C}^+\mathsf{S}_2 \cong \mathsf{S}_3$입니다.
- 차원벡터가 $(1, 1, 0)$인 직기약 표현은 차원벡터가 $(0, 1, 1)$인 직기약 표현으로 갑니다.
:::

:::example[크로네커 퀴버에서 차원벡터의 움직임]
$a, b : 1 \to 2$의 허용 순서는 $2, 1$이고 $c(x_1, x_2) = (3x_1 - 2x_2,\ 2x_1 - x_2)$입니다. $\mathsf{T}_1^+ = \mathsf{S}_2$이고 $\mathsf{T}_2^+ = \mathcal{R}_2^-\,\mathsf{S}_1$의 차원벡터는 $(1, 2)$입니다. 차원벡터가 $(2, 3)$인 직기약 표현에 $\mathcal{C}^+$를 쓰면 $c(2, 3) = (0, 1)$이므로 $\mathsf{S}_2$와 동형이 됩니다. $\mathsf{S}_1$에서 시작하면 $c(1, 0) = (3, 2)$, $c(3, 2) = (5, 4)$로 커집니다. $c(1, 1) = (1, 1)$이므로 차원벡터가 $(1, 1)$인 직기약 표현은 몇 번을 옮겨도 차원벡터가 $(1, 1)$입니다.
:::

:::counterexample[직기약이 아닌 표현의 차원벡터]
크로네커 퀴버에서 $V = \mathsf{S}_1 \oplus \mathsf{S}_2$의 차원벡터는 $(1, 1)$이고 $c(1, 1) = (1, 1) \ge 0$입니다. 그러나 $\mathcal{C}^+V \cong \mathcal{C}^+\mathsf{S}_1 \oplus \mathcal{C}^+\mathsf{S}_2 \cong \mathcal{C}^+\mathsf{S}_1$의 차원벡터는 $(3, 2)$입니다. (3)의 (바)에서 (마)로 가는 데에는 $V$가 직기약 표현이라는 가정이 필요합니다.
:::

## 확인 질문

:::check[퀴버에 화살표가 하나도 없으면 콕세터 함자는 무엇을 할까요?]
모든 표현을 영표현으로 보냅니다. 꼭짓점 $i$에서 반사하면 $i$의 공간이 지워지고 다른 공간은 그대로이므로, 한 바퀴를 돌면 모두 지워집니다. 직기약 표현은 $\mathsf{S}_1, \dots, \mathsf{S}_n$뿐이고 이것이 모두 $\mathsf{T}_k^+$입니다. $c(x) = -x$인 것과도 맞습니다.
:::

:::check[어떤 직기약 표현에 콕세터 함자를 쓴 결과가 다시 같은 표현과 동형이면 그 차원벡터는 무엇을 만족할까요?]
$c(\underline{\dim}\,V) = \underline{\dim}\,V$입니다. $\mathcal{C}^+V \cong V \ne 0$이므로 (3)의 (마)를 쓸 수 있기 때문입니다. [[coxeter-transformation-of-a-dynkin-quiver|콕세터 변환]]의 (2)에 의해 딘킨 퀴버에서는 $c(x) = x$이면 $x = 0$이므로 이런 직기약 표현이 없습니다.
:::
