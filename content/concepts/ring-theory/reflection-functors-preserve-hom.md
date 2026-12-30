---
title: 반사 함자와 사상의 공간
title_en: Reflection Functors and Spaces of Morphisms
aliases: [반사 함자는 사상의 공간을 보존한다, 반사 함자와 자기준동형환, 반사 함자의 충실성, reflection functors preserve Hom, reflection functors and Hom spaces, reflection functors and endomorphism rings]
kind: theorem
field: ring-theory
msc: ["16G20"]
level: undergrad
summary: 싱크에서의 반사 함자가 두 표현 사이의 사상의 공간에 만드는 선형사상은 유한차원 표현에서 언제나 전사이고, 핵은 그 꼭짓점에만 놓인 사상들이다. 처음 표현에 그 꼭짓점의 단순표현이 떨어져 나오지 않으면 동형이다. 소스에서는 도착하는 표현의 조건으로 바뀐다. 그래서 반사를 되풀이해 단순표현에 이르는 직기약 표현의 자기준동형은 상수배뿐이다. 확대의 공간의 차원은 사상의 공간과 반대쪽 표현의 조건으로 보존된다.
requires: [field, first-extension-space-of-representations, euler-form-as-hom-minus-ext, tits-form-of-a-quiver, basis-extension-over-a-field, dual-space, homomorphism-of-left-modules, quiver, representation-of-a-quiver, reflections-on-dimension-vectors, sinks-sources-and-admissible-orderings, indecomposable-module, reflection-functor, reflection-functors-and-indecomposables]
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "Lemma 7.3.1, p.23; Proposition 7.3.3, p.24; 9.3 Kronecker quiver representations, p.31"
    checked: original
    note: "출처는 싱크 i 와 S(i) 가 아닌 두 직기약 표현 X, Y 에서 S_i^+ 가 Hom(X, Y) 와 그 부분공간 Rad^n(X, Y), 몫공간 Irr(X, Y) 의 동형을 준다는 것을 보인다. 사상의 부분은 S_i^- S_i^+ X 와 X 를, S_i^- S_i^+ Y 와 Y 를 같은 것으로 보고 S_i^- 를 역으로 써서 얻는다. 이 항목은 직기약이라는 가정 없이 싱크 i 에 놓을 선형사상을 직접 만들어 증명한다. 필요한 가정이 한쪽 표현에만 있다는 것과 가정이 없을 때의 핵을 함께 적는다. (6)은 (1), (2)의 핵의 차원과 오일러 형식의 계산으로 얻는다. Proposition 7.3.3 은 preprojective 이거나 preinjective 인 직기약 표현의 자기준동형환이 k 라는 것이고, (5)는 단순표현에 이르는 직기약 표현에 대한 같은 결론이다. 예시 '크로네커 퀴버에서 자기준동형 세기'의 표현은 9.3 의 P_1 이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Problem 5.41 (a), p.97"
    checked: original
    note: "딘킨 퀴버에서 i 가 소스이면 Ext¹(V, V_{α_i}) 가, 싱크이면 Ext¹(V_{α_i}, V) 가 영공간임을 보이는 문제이다. V_{α_i} 는 꼭짓점 i 의 단순표현이다. 반례 '도착하는 표현의 단순표현과 함께 사라지는 확대'의 둘째 문단에서 Ext¹(S_2, S_1) 이 영공간인 것이 싱크의 경우이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체 위 무작위 표현의 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q$는 [[quiver|퀴버]]이다. 표현, 사상, 벡터공간 $\operatorname{Hom}_Q(V, W)$, $\operatorname{End}_Q(V)$, $\mathsf{S}_i$는 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것이고, 싱크, 소스, $\sigma_iQ$는 [[reflections-on-dimension-vectors|차원벡터의 반사]]의 것이다. $\xi_{V,i}$, $\zeta_{V,i}$, $\mathcal{R}_i^+$, $\mathcal{R}_i^-$는 [[reflection-functor|반사 함자]]의 것이다. 직기약 표현은 [[indecomposable-module|직기약가군과 직기약 표현]]의 것, 싱크의 열과 소스의 열, $Q^{[t]}$는 [[sinks-sources-and-admissible-orderings|퀴버의 허용 순서]]의 것, $V^{[t]}$와 $x^{[t]}$는 [[reflection-functors-and-indecomposables|반사 함자와 직기약 표현]]의 (3)의 것이다. $V$, $W$는 $Q$의 표현이고, 유한차원이 아니어도 될 때에는 그렇게 적는다. (6)의 $\operatorname{Ext}^1_Q(V, W)$는 [[first-extension-space-of-representations|퀴버의 표현의 확대와 Ext¹]]의 것이다.

1. (싱크) $i$가 $Q$의 싱크이고
   $$
   \begin{aligned}
   r &: \operatorname{Hom}_Q(V, W) \\
   &\quad \to \operatorname{Hom}_{\sigma_iQ}(\mathcal{R}_i^+V, \mathcal{R}_i^+W)
   \end{aligned}
   $$
   가 $r(f) = \mathcal{R}_i^+f$인 함수라 하자.
   - (i) $r$은 선형이다. $\operatorname{Ker} r$은 모든 $j \ne i$에서 $f_j = 0$인 사상 $f : V \to W$ 전체이고, $f$를 $f_i$로 보내는 함수는 $\operatorname{Ker} r$에서 $\operatorname{Ran} \xi_{V,i}$ 위에서 $0$인 선형사상 $V_i \to W_i$ 전체로의 동형사상이다.
   - (ii) $\xi_{V,i}$가 전사이면 $r$은 동형사상이다. $V$, $W$는 유한차원이 아니어도 되고 $W$에는 가정이 없다.
   - (iii) $V$, $W$가 유한차원 표현이면 $r$은 전사이고
     $$
     \begin{aligned}
     &\dim_F \operatorname{Ker} r \\
     &= \dim_F(V_i/\operatorname{Ran} \xi_{V,i}) \\
     &\quad \cdot \dim_F W_i
     \end{aligned}
     $$
     이다.
2. (소스) $i$가 $Q$의 소스이고
   $$
   \begin{aligned}
   r &: \operatorname{Hom}_Q(V, W) \\
   &\quad \to \operatorname{Hom}_{\sigma_iQ}(\mathcal{R}_i^-V, \mathcal{R}_i^-W)
   \end{aligned}
   $$
   가 $r(f) = \mathcal{R}_i^-f$인 함수라 하자.
   - (i) $r$은 선형이다. $\operatorname{Ker} r$은 모든 $j \ne i$에서 $f_j = 0$인 사상 $f : V \to W$ 전체이고, $f$를 $f_i$로 보내는 함수는 $\operatorname{Ker} r$에서 상이 $\operatorname{Ker} \zeta_{W,i}$에 포함되는 선형사상 $V_i \to W_i$ 전체로의 동형사상이다.
   - (ii) $\zeta_{W,i}$가 단사이면 $r$은 동형사상이다. $V$, $W$는 유한차원이 아니어도 되고 $V$에는 가정이 없다.
   - (iii) $V$, $W$가 유한차원 표현이면 $r$은 전사이고
     $$
     \begin{aligned}
     &\dim_F \operatorname{Ker} r \\
     &= \dim_F V_i \cdot \dim_F \operatorname{Ker} \zeta_{W,i}
     \end{aligned}
     $$
     이다.
3. (자기준동형) $V$가 영표현이 아니라 하자. $i$가 $Q$의 싱크이고 $\xi_{V,i}$가 전사이거나, $i$가 $Q$의 소스이고 $\zeta_{V,i}$가 단사이면, 그 꼭짓점의 반사 함자가 $V$를 보낸 표현 $U$는 영표현이 아니고 $r$은 단위원을 갖는 환의 동형사상 $\operatorname{End}_Q(V) \to \operatorname{End}_{\sigma_iQ}(U)$이다. $r(c\,1_V) = c\,1_U$($c \in F$)이다.
4. (되풀이) $T \ge 0$이고 $V$, $W$가 유한차원 표현이라 하자.
   - (i) $j_1, \dots, j_T$가 $Q$의 싱크의 열이고 $V$가 직기약 표현이며 $V^{[T]} \ne 0$이면, $f$에 $\mathcal{R}_{j_1}^+, \dots, \mathcal{R}_{j_T}^+$를 차례로 쓰는 함수는 동형사상 $\operatorname{Hom}_Q(V, W) \to \operatorname{Hom}_{Q^{[T]}}(V^{[T]}, W^{[T]})$이다. $W$는 직기약 표현이 아니어도 된다.
   - (ii) $j_1, \dots, j_T$가 $Q$의 소스의 열이고 $W$가 직기약 표현이며 $W^{[T]} \ne 0$이면, $f$에 $\mathcal{R}_{j_1}^-, \dots, \mathcal{R}_{j_T}^-$를 차례로 쓰는 함수는 동형사상 $\operatorname{Hom}_Q(V, W) \to \operatorname{Hom}_{Q^{[T]}}(V^{[T]}, W^{[T]})$이다. $V$는 직기약 표현이 아니어도 된다.
5. (단순표현에 이르는 표현) $j_1, \dots, j_T$가 $Q$의 싱크의 열이거나 소스의 열이고, $V$가 유한차원인 직기약 표현이며 $V^{[T]} = 0$이면 $\operatorname{End}_Q(V) = \{c\,1_V : c \in F\}$이다.
6. (확대의 공간의 차원) $V$, $W$가 유한차원 표현이라 하자.
   - (i) $i$가 $Q$의 싱크이고 $V' = \mathcal{R}_i^+V$, $W' = \mathcal{R}_i^+W$이면
     $$
     \begin{aligned}
     &\dim_F \operatorname{Ext}^1_Q(V, W) \\
     &= \dim_F \operatorname{Ext}^1_{\sigma_iQ}(V', W') \\
     &\quad + \dim_F(W_i/\operatorname{Ran} \xi_{W,i}) \\
     &\qquad \cdot \dim_F V'_i
     \end{aligned}
     $$
     이다. 따라서 $\xi_{W,i}$가 전사이면 $\operatorname{Ext}^1_Q(V, W)$와 $\operatorname{Ext}^1_{\sigma_iQ}(V', W')$의 차원이 같다. $V$에는 가정이 없다.
   - (ii) $i$가 $Q$의 소스이고 $V' = \mathcal{R}_i^-V$, $W' = \mathcal{R}_i^-W$이면
     $$
     \begin{aligned}
     &\dim_F \operatorname{Ext}^1_Q(V, W) \\
     &= \dim_F \operatorname{Ext}^1_{\sigma_iQ}(V', W') \\
     &\quad + \dim_F \operatorname{Ker} \zeta_{V,i} \\
     &\qquad \cdot \dim_F W'_i
     \end{aligned}
     $$
     이다. 따라서 $\zeta_{V,i}$가 단사이면 $\operatorname{Ext}^1_Q(V, W)$와 $\operatorname{Ext}^1_{\sigma_iQ}(V', W')$의 차원이 같다. $W$에는 가정이 없다.
   - (iii) $i$가 싱크이고 $\xi_{V,i}$, $\xi_{W,i}$가 전사이거나, $i$가 소스이고 $\zeta_{V,i}$, $\zeta_{W,i}$가 단사이면, $\operatorname{Hom}$과 $\operatorname{Ext}^1$의 차원이 모두 보존된다.
:::

:::english
$F$ is a field and $Q$ is a quiver. Representations, morphisms, the vector spaces $\operatorname{Hom}_Q(V, W)$, $\operatorname{End}_Q(V)$ and $\mathsf{S}_i$ are those of the item on representations of a quiver; sinks, sources and $\sigma_iQ$ are those of the item on reflections on dimension vectors. $\xi_{V,i}$, $\zeta_{V,i}$, $\mathcal{R}_i^+$ and $\mathcal{R}_i^-$ are those of the item on reflection functors. Indecomposable representations are those of the item on indecomposable modules and representations; sink sequences, source sequences and $Q^{[t]}$ are those of the item on admissible orderings; $V^{[t]}$ and $x^{[t]}$ are those of (3) of the item on reflection functors and indecomposable representations. $V$ and $W$ are representations of $Q$; it is stated where they need not be finite-dimensional. The space $\operatorname{Ext}^1_Q(V, W)$ in (6) is that of the item on extensions of representations.

1. (Sink) Let $i$ be a sink of $Q$ and let
   $$
   \begin{aligned}
   r &: \operatorname{Hom}_Q(V, W) \\
   &\quad \to \operatorname{Hom}_{\sigma_iQ}(\mathcal{R}_i^+V, \mathcal{R}_i^+W)
   \end{aligned}
   $$
   be the function $r(f) = \mathcal{R}_i^+f$.
   - (i) $r$ is linear. $\operatorname{Ker} r$ is the set of all morphisms $f : V \to W$ with $f_j = 0$ for every $j \ne i$, and sending $f$ to $f_i$ is an isomorphism from $\operatorname{Ker} r$ onto the space of all linear maps $V_i \to W_i$ that are $0$ on $\operatorname{Ran} \xi_{V,i}$.
   - (ii) If $\xi_{V,i}$ is surjective, then $r$ is an isomorphism. $V$ and $W$ need not be finite-dimensional, and nothing is assumed about $W$.
   - (iii) If $V$ and $W$ are finite-dimensional, then $r$ is surjective and
     $$
     \begin{aligned}
     &\dim_F \operatorname{Ker} r \\
     &= \dim_F(V_i/\operatorname{Ran} \xi_{V,i}) \\
     &\quad \cdot \dim_F W_i.
     \end{aligned}
     $$
2. (Source) Let $i$ be a source of $Q$ and let
   $$
   \begin{aligned}
   r &: \operatorname{Hom}_Q(V, W) \\
   &\quad \to \operatorname{Hom}_{\sigma_iQ}(\mathcal{R}_i^-V, \mathcal{R}_i^-W)
   \end{aligned}
   $$
   be the function $r(f) = \mathcal{R}_i^-f$.
   - (i) $r$ is linear. $\operatorname{Ker} r$ is the set of all morphisms $f : V \to W$ with $f_j = 0$ for every $j \ne i$, and sending $f$ to $f_i$ is an isomorphism from $\operatorname{Ker} r$ onto the space of all linear maps $V_i \to W_i$ whose image is contained in $\operatorname{Ker} \zeta_{W,i}$.
   - (ii) If $\zeta_{W,i}$ is injective, then $r$ is an isomorphism. $V$ and $W$ need not be finite-dimensional, and nothing is assumed about $V$.
   - (iii) If $V$ and $W$ are finite-dimensional, then $r$ is surjective and
     $$
     \begin{aligned}
     &\dim_F \operatorname{Ker} r \\
     &= \dim_F V_i \cdot \dim_F \operatorname{Ker} \zeta_{W,i}.
     \end{aligned}
     $$
3. (Endomorphisms) Let $V$ be a representation that is not zero. If $i$ is a sink of $Q$ and $\xi_{V,i}$ is surjective, or $i$ is a source of $Q$ and $\zeta_{V,i}$ is injective, then the representation $U$ to which the reflection functor at that vertex sends $V$ is not zero, and $r$ is an isomorphism of rings with identity $\operatorname{End}_Q(V) \to \operatorname{End}_{\sigma_iQ}(U)$. Moreover $r(c\,1_V) = c\,1_U$ ($c \in F$).
4. (Repetition) Let $T \ge 0$ and let $V$, $W$ be finite-dimensional representations.
   - (i) If $j_1, \dots, j_T$ is a sink sequence of $Q$, $V$ is indecomposable and $V^{[T]} \ne 0$, then applying $\mathcal{R}_{j_1}^+, \dots, \mathcal{R}_{j_T}^+$ in turn to $f$ is an isomorphism $\operatorname{Hom}_Q(V, W) \to \operatorname{Hom}_{Q^{[T]}}(V^{[T]}, W^{[T]})$. $W$ need not be indecomposable.
   - (ii) If $j_1, \dots, j_T$ is a source sequence of $Q$, $W$ is indecomposable and $W^{[T]} \ne 0$, then applying $\mathcal{R}_{j_1}^-, \dots, \mathcal{R}_{j_T}^-$ in turn to $f$ is an isomorphism $\operatorname{Hom}_Q(V, W) \to \operatorname{Hom}_{Q^{[T]}}(V^{[T]}, W^{[T]})$. $V$ need not be indecomposable.
5. (Representations that reach a simple one) If $j_1, \dots, j_T$ is a sink sequence or a source sequence of $Q$, $V$ is a finite-dimensional indecomposable representation and $V^{[T]} = 0$, then $\operatorname{End}_Q(V) = \{c\,1_V : c \in F\}$.
6. (Dimension of the extension space) Let $V$ and $W$ be finite-dimensional representations.
   - (i) If $i$ is a sink of $Q$, $V' = \mathcal{R}_i^+V$ and $W' = \mathcal{R}_i^+W$, then
     $$
     \begin{aligned}
     &\dim_F \operatorname{Ext}^1_Q(V, W) \\
     &= \dim_F \operatorname{Ext}^1_{\sigma_iQ}(V', W') \\
     &\quad + \dim_F(W_i/\operatorname{Ran} \xi_{W,i}) \\
     &\qquad \cdot \dim_F V'_i.
     \end{aligned}
     $$
     Hence if $\xi_{W,i}$ is surjective, $\operatorname{Ext}^1_Q(V, W)$ and $\operatorname{Ext}^1_{\sigma_iQ}(V', W')$ have the same dimension. Nothing is assumed about $V$.
   - (ii) If $i$ is a source of $Q$, $V' = \mathcal{R}_i^-V$ and $W' = \mathcal{R}_i^-W$, then
     $$
     \begin{aligned}
     &\dim_F \operatorname{Ext}^1_Q(V, W) \\
     &= \dim_F \operatorname{Ext}^1_{\sigma_iQ}(V', W') \\
     &\quad + \dim_F \operatorname{Ker} \zeta_{V,i} \\
     &\qquad \cdot \dim_F W'_i.
     \end{aligned}
     $$
     Hence if $\zeta_{V,i}$ is injective, $\operatorname{Ext}^1_Q(V, W)$ and $\operatorname{Ext}^1_{\sigma_iQ}(V', W')$ have the same dimension. Nothing is assumed about $W$.
   - (iii) If $i$ is a sink and $\xi_{V,i}$, $\xi_{W,i}$ are surjective, or $i$ is a source and $\zeta_{V,i}$, $\zeta_{W,i}$ are injective, then the dimensions of both $\operatorname{Hom}$ and $\operatorname{Ext}^1$ are preserved.
:::

## 직관

$V$에서 $W$로 가는 사상은 꼭짓점마다 선형사상을 하나씩 갖습니다. 싱크 $i$에서 반사하면 $V_i$와 $W_i$가 지워지므로 $f_i$에 대한 정보가 사라지는 것처럼 보입니다. 그런데 들어오는 화살표가 $V_i$ 전체에 닿으면 $f_i$는 다른 성분들로 이미 정해져 있습니다. $v = \sum V_a x_a$이면 $f_i(v) = \sum W_a f_{\mathsf{s}(a)}(x_a)$일 수밖에 없기 때문입니다. 그래서 지워도 잃는 것이 없습니다.

반대로 다른 성분들만 보고 $f_i$를 만들려면, 같은 $v$를 다르게 적었을 때 같은 값이 나와야 합니다. 그 차이는 들어오는 벡터들 사이의 관계식이고, 관계식을 관계식으로 보낸다는 것이 바로 반사한 쪽에서 사상이라는 조건입니다. 반사는 "$f_i$가 잘 정해진다"는 조건을 "$i$에서도 사상이다"라는 조건으로 바꾸어 적습니다.

$V_i$에 닿지 않는 부분이 있으면 그 부분에서 $f_i$는 아무렇게나 정할 수 있습니다. 이 자유가 (1)의 핵입니다. 소스에서는 조건이 $V$가 아니라 $W$ 쪽에 있습니다. $f_i(v)$는 나가는 화살표를 따라간 뒤의 값들로 정해져야 하고, $W_i$에서 나가는 사상들이 함께 단사이면 하나로 정해집니다.

$\operatorname{Ext}^1$의 차원은 조건이 놓이는 쪽이 바뀝니다. 싱크 $i$의 단순표현 $\mathsf{S}_i$는 부분으로 붙을 수는 있어도 몫으로는 갈라지지 않게 붙을 수 없습니다. 그래서 $V$에 $\mathsf{S}_i$가 들어 있는 것은 확대에 영향을 주지 않고, $W$에 들어 있는 $\mathsf{S}_i$가 사라지면 그만큼의 확대도 사라집니다.

## 증명

:::idea
$i$ 아닌 꼭짓점의 성분은 그대로 두고 $i$에서의 성분만 새로 만든다. 싱크에서는 들어오는 사상으로 정해지는 값이 관계식에 상관없는지를, 소스에서는 나가는 사상으로 본 값이 $W_i$에서 온 것인지를 확인한다.
:::

:::hint
$g : \mathcal{R}_i^+V \to \mathcal{R}_i^+W$가 사상이면, $x \in \operatorname{Ker} \xi_{V,i}$에서 $g_i(x)$는 $j \ne i$인 $g_j$들로 어떻게 적히는가?
:::

:::hint
(5)에서는 $V^{[t-1]} \cong \mathsf{S}_{j_t}$인 $t$까지 (3)을 되풀이한다.
:::

:::proof
$\mathcal{R}_i^+$, $\mathcal{R}_i^-$가 덧셈, 스칼라배, 합성, 항등사상을 보존한다는 것은 [[reflection-functor|반사 함자]]의 (1)의 (ii)이고, 특히 $r$은 선형이다. 싱크와 소스에는 고리가 없으므로 $i$에 붙은 화살표의 다른 끝은 $i$가 아니다. $j \ne i$마다 선형사상 $g_j : V_j \to W_j$가 정해져 있으면, 반사 함자의 진술과 같은 식 $x$를 $(g_{\mathsf{s}(a)}(x_a))$로, $y$를 $(g_{\mathsf{t}(a)}(y_a))$로 보내는 식으로 $g^{\mathrm{in}} : V_i^{\mathrm{in}} \to W_i^{\mathrm{in}}$, $g^{\mathrm{out}} : V_i^{\mathrm{out}} \to W_i^{\mathrm{out}}$을 정한다.

**(1)의 증명.** (i) $r(f)$의 $j \ne i$에서의 성분은 $f_j$이다. 이것이 모두 $0$이면 $f_i^{\mathrm{in}} = 0$이므로 $i$에서의 성분도 $0$이다. 따라서 $\operatorname{Ker} r$은 적은 것과 같다. $j \ne i$에서 $0$이고 $i$에서 $h : V_i \to W_i$인 묶음이 사상인 것은 정확히 $\mathsf{t}(a) = i$인 모든 $a$에서 $h \circ V_a = 0$일 때이고, 이것은 $h$가 $\operatorname{Ran} \xi_{V,i}$ 위에서 $0$이라는 것과 같다($V_a y$는 $a$에서만 $y$인 모임의 $\xi_{V,i}$의 값이다).

$g : \mathcal{R}_i^+V \to \mathcal{R}_i^+W$가 사상이라 하자. $x \in \operatorname{Ker} \xi_{V,i}$이면, $\mathsf{t}(a) = i$인 $a$에서의 사상의 조건에 의해 $g_i(x)$의 $a$-성분은 $g_{\mathsf{s}(a)}(x_a)$이다. 곧
$$
g_i(x) = g^{\mathrm{in}}(x) \quad (x \in \operatorname{Ker} \xi_{V,i})
$$
이고, $g_i(x) \in \operatorname{Ker} \xi_{W,i}$이므로 $\xi_{W,i} \circ g^{\mathrm{in}}$은 $\operatorname{Ker} \xi_{V,i}$ 위에서 $0$이다. [[homomorphism-of-left-modules|왼쪽 가군의 준동형]]의 (3)의 (i)과 (ii)에 의해, 모든 $x \in V_i^{\mathrm{in}}$에서 $\bar g(\xi_{V,i}(x)) = \xi_{W,i}(g^{\mathrm{in}}(x))$인 선형사상 $\bar g : \operatorname{Ran} \xi_{V,i} \to W_i$가 있다. 다음을 (A)라 하자. 선형사상 $h : V_i \to W_i$가 $\operatorname{Ran} \xi_{V,i}$ 위에서 $\bar g$와 같으면, $j \ne i$에서 $g_j$이고 $i$에서 $h$인 묶음 $f$는 사상이고 $r(f) = g$이다. 이것을 보자. $\mathsf{t}(a) \ne i$인 화살표에서 사상의 조건은 $g$의 것이다. $\mathsf{t}(a) = i$이고 $y \in V_{\mathsf{s}(a)}$이면 $a$에서만 $y$인 모임에 $\bar g$의 식을 써서 $h(V_a y) = W_a g_{\mathsf{s}(a)}(y)$이다. $r(f)$의 $i$에서의 성분은 $g^{\mathrm{in}}$의 $\operatorname{Ker} \xi_{V,i}$로의 제한이고, 위의 식에 의해 $g_i$이다.

(ii) $\xi_{V,i}$가 전사이면 (i)에 의해 $\operatorname{Ker} r = \{0\}$이고, $h = \bar g$로 두면 (A)에 의해 $r$은 전사이다.

(iii) [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (2)로 $\operatorname{Ran} \xi_{V,i}$의 기저를 $V_i$의 기저로 늘리고, 늘린 벡터에서 $0$이고 $\operatorname{Ran} \xi_{V,i}$ 위에서 $\bar g$인 선형사상을 $h$라 하면([[dual-space|쌍대공간과 쌍대기저]]의 (1)) (A)에 의해 $r$은 전사이다. $\operatorname{Ran} \xi_{V,i}$ 위에서 $0$인 선형사상 $V_i \to W_i$ 전체는 왼쪽 가군의 준동형의 (3)의 (i)에 의해 $L(V_i/\operatorname{Ran} \xi_{V,i}, W_i)$와 동형이고, 쌍대공간과 쌍대기저의 (1)에 의해 그 차원은 두 차원의 곱이다.

**(2)의 증명.** (i) $r(f)$의 $j \ne i$에서의 성분은 $f_j$이고, 이것이 모두 $0$이면 $f_i^{\mathrm{out}} = 0$이므로 $i$에서의 성분도 $0$이다. $j \ne i$에서 $0$이고 $i$에서 $h$인 묶음이 사상인 것은 정확히 $\mathsf{s}(a) = i$인 모든 $a$에서 $W_a \circ h = 0$일 때, 곧 $\zeta_{W,i} \circ h = 0$일 때이다.

$g : \mathcal{R}_i^-V \to \mathcal{R}_i^-W$가 사상이라 하자. $\mathsf{s}(a) = i$인 $a$와 $y \in V_{\mathsf{t}(a)}$에서 사상의 조건은 $g_i(\iota_a(y) + \operatorname{Ran} \zeta_{V,i}) = \iota_a(g_{\mathsf{t}(a)}(y)) + \operatorname{Ran} \zeta_{W,i}$이다. $V_i^{\mathrm{out}}$의 원소는 $\iota_a(y)$ 꼴의 합이므로
$$
\begin{aligned}
&g_i(y + \operatorname{Ran} \zeta_{V,i}) \\
&= g^{\mathrm{out}}(y) + \operatorname{Ran} \zeta_{W,i} \quad (y \in V_i^{\mathrm{out}})
\end{aligned}
$$
이다. $y \in \operatorname{Ran} \zeta_{V,i}$이면 왼쪽이 $0$이므로 $g^{\mathrm{out}}(\operatorname{Ran} \zeta_{V,i}) \subseteq \operatorname{Ran} \zeta_{W,i}$이다. 다음을 (B)라 하자. 선형사상 $h : V_i \to W_i$가 $\zeta_{W,i} \circ h = g^{\mathrm{out}} \circ \zeta_{V,i}$를 만족하면, $j \ne i$에서 $g_j$이고 $i$에서 $h$인 묶음 $f$는 사상이고 $r(f) = g$이다. $\mathsf{s}(a) \ne i$인 화살표에서 사상의 조건은 $g$의 것이고, $\mathsf{s}(a) = i$이면 $h$의 조건의 $a$-성분이 $W_a \circ h = g_{\mathsf{t}(a)} \circ V_a$이다. $r(f)$의 $i$에서의 성분은 $y + \operatorname{Ran} \zeta_{V,i}$를 $g^{\mathrm{out}}(y) + \operatorname{Ran} \zeta_{W,i}$로 보내므로 $g_i$이다.

(ii) $\zeta_{W,i}$가 단사이면 (i)에 의해 $\operatorname{Ker} r = \{0\}$이다. $\zeta_{W,i}$는 $W_i$에서 $\operatorname{Ran} \zeta_{W,i}$로의 동형사상이므로, 그 역과 $g^{\mathrm{out}} \circ \zeta_{V,i} : V_i \to \operatorname{Ran} \zeta_{W,i}$의 합성을 $h$로 두면 (B)에 의해 $r$은 전사이다.

(iii) $V_i$의 기저를 잡고, 기저의 벡터 $b$마다 $\zeta_{W,i}(w_b) = g^{\mathrm{out}}(\zeta_{V,i}(b))$인 $w_b \in W_i$를 하나씩 정해 $h(b) = w_b$인 선형사상 $h$를 두면 (B)에 의해 $r$은 전사이다. $\operatorname{Ker} r$은 (i)에 의해 $L(V_i, \operatorname{Ker} \zeta_{W,i})$와 동형이고, 쌍대공간과 쌍대기저의 (1)에 의해 차원은 두 차원의 곱이다.

**(3)의 증명.** (1)의 (ii)나 (2)의 (ii)를 $W = V$에 쓰면 $r$은 전단사이고, 덧셈과 합성을 보존하며 $r(c\,1_V) = c\,1_U$이다. $1_V \ne 0$이므로 $1_U = r(1_V) \ne 0$이고 $U \ne 0$이다.

**(4)의 증명.** (i) $1 \le t \le T$라 하자. [[reflection-functors-and-indecomposables|반사 함자와 직기약 표현]]의 (3)의 (i)에 의해 $V^{[t-1]}$은 직기약 표현이고 $V^{[t-1]} \not\cong \mathsf{S}_{j_t}$이다. 그 항목의 (1)에 의해 $\xi_{V^{[t-1]},j_t}$는 전사이므로, (1)의 (ii)를 $Q^{[t-1]}$, $V^{[t-1]}$, $W^{[t-1]}$에 쓰면 $\mathcal{R}_{j_t}^+$는 $V^{[t-1]}$에서 $W^{[t-1]}$로의 사상의 공간에서 $V^{[t]}$에서 $W^{[t]}$로의 사상의 공간으로의 동형사상이다. $T$개를 합성한다.

(ii) $1 \le t \le T$이면 같은 항목의 (3)의 (i)과 (1)을 $W$에 써서 $\zeta_{W^{[t-1]},j_t}$는 단사이다. (2)의 (ii)를 $Q^{[t-1]}$, $V^{[t-1]}$, $W^{[t-1]}$에 쓰고 $T$개를 합성한다.

**(5)의 증명.** 반사 함자와 직기약 표현의 (3)의 (i)에 의해 $V^{[t-1]} \cong \mathsf{S}_{j_t}$인 $t$가 있다. 가장 작은 것을 $t$라 하자. $1 \le u \le t - 1$이면 같은 (3)의 (i)을 $T = t - 1$에 써서 $V^{[u-1]}$은 $\mathsf{S}_{j_u}$와 동형이 아닌 직기약 표현이고, 그 항목의 (1)에 의해 (3)을 $Q^{[u-1]}$과 $V^{[u-1]}$에 쓸 수 있다. 그러므로 $\operatorname{End}_Q(V)$는 $\operatorname{End}_{Q^{[t-1]}}(V^{[t-1]})$과 $F$ 위의 벡터공간으로 동형이다. $V^{[t-1]} \cong \mathsf{S}_{j_t}$이고, $\mathsf{S}_{j_t}$의 자기준동형은 $1$차원 공간 $F$의 선형사상이므로 이 공간은 $1$차원이다. $1_V \ne 0$이므로 $\operatorname{End}_Q(V)$의 원소는 $c\,1_V$뿐이다.

**(6)의 증명.** $x = \underline{\dim}\,V$, $y = \underline{\dim}\,W$라 하자. [[euler-form-as-hom-minus-ext|Hom 과 Ext¹ 의 차원의 차]]의 (1)의 오른쪽은 [[tits-form-of-a-quiver|오일러 형식과 티츠 형식]]의 $\langle x, y \rangle_Q$이므로, $Q$와 $\sigma_iQ$에서
$$
\begin{aligned}
&\dim_F \operatorname{Ext}^1_Q(V, W) \\
&= \dim_F \operatorname{Hom}_Q(V, W) - \langle x, y \rangle_Q
\end{aligned}
$$
와 $V'$, $W'$에 대한 같은 식이 성립한다. $\langle \cdot, \cdot \rangle_{\sigma_iQ}$를 $\langle \cdot, \cdot \rangle'$으로 쓴다. 아래에서 "반사의 (3), (4)"는 [[reflections-on-dimension-vectors|차원벡터의 반사]]의 (3)의 (ii)와 (4)이다. $s_i(e_i) = -e_i$이고 $\langle s_i(x), s_i(y) \rangle' = \langle x, y \rangle_Q$이다.

(i) $m = \dim_F(V_i/\operatorname{Ran} \xi_{V,i})$, $l = \dim_F(W_i/\operatorname{Ran} \xi_{W,i})$라 하자. 반사 함자의 (3)에 의해 $\underline{\dim}\,V' = s_i(x) + m\,e_i$, $\underline{\dim}\,W' = s_i(y) + l\,e_i$이다. $i$는 $Q$의 싱크이고 $\sigma_iQ$의 소스이므로, 반사의 (3), (4)에 의해 $\langle e_i, s_i(y) \rangle' = -\langle e_i, y \rangle_Q = -y_i$이고, 모든 $z$에서 $\langle z, e_i \rangle' = z_i$이다. 형식은 쌍선형이므로
$$
\begin{aligned}
&\langle \underline{\dim}\,V', \underline{\dim}\,W' \rangle' \\
&= \langle s_i(x), s_i(y) \rangle' + m\langle e_i, s_i(y) \rangle' \\
&\quad + l\,\langle \underline{\dim}\,V', e_i \rangle' \\
&= \langle x, y \rangle_Q - m\,y_i + l \dim_F V'_i
\end{aligned}
$$
이다. (1)의 (iii)에 의해 $\dim_F \operatorname{Hom}_{\sigma_iQ}(V', W') = \dim_F \operatorname{Hom}_Q(V, W) - m\,y_i$이다. 둘을 빼면 $m\,y_i$가 지워지고 $\dim_F \operatorname{Ext}^1_{\sigma_iQ}(V', W') = \dim_F \operatorname{Ext}^1_Q(V, W) - l \dim_F V'_i$이다.

(ii) $m = \dim_F \operatorname{Ker} \zeta_{V,i}$, $l = \dim_F \operatorname{Ker} \zeta_{W,i}$라 하면 $\underline{\dim}\,V' = s_i(x) + m\,e_i$, $\underline{\dim}\,W' = s_i(y) + l\,e_i$이다. $i$는 $Q$의 소스이고 $\sigma_iQ$의 싱크이므로 $\langle s_i(x), e_i \rangle' = -\langle x, e_i \rangle_Q = -x_i$이고, 모든 $z$에서 $\langle e_i, z \rangle' = z_i$이다. 따라서
$$
\begin{aligned}
&\langle \underline{\dim}\,V', \underline{\dim}\,W' \rangle' \\
&= \langle s_i(x), s_i(y) \rangle' + l\,\langle s_i(x), e_i \rangle' \\
&\quad + m\langle e_i, \underline{\dim}\,W' \rangle' \\
&= \langle x, y \rangle_Q - l\,x_i + m \dim_F W'_i
\end{aligned}
$$
이다. (2)의 (iii)에 의해 $\dim_F \operatorname{Hom}_{\sigma_iQ}(V', W') = \dim_F \operatorname{Hom}_Q(V, W) - l\,x_i$이므로, 빼면 (ii)의 식이다.

(iii) $\operatorname{Hom}$은 (1)의 (ii)와 (2)의 (ii), $\operatorname{Ext}^1$은 (i)과 (ii)이다.
:::

## 예시와 반례

:::example[도착하는 표현에 단순표현이 있어도 되는 경우]
$1 \to 2$에서 $P = (F \to F,\ i_F)$이고 $W = \mathsf{S}_2$라 합시다. $\xi_{P,2}$는 전사이므로 (1)의 (ii)에 의해 $\operatorname{Hom}_Q(P, \mathsf{S}_2)$는 $\mathcal{R}_2^+P$에서 $\mathcal{R}_2^+\mathsf{S}_2 = 0$으로의 사상의 공간과 동형이고, 따라서 $\{0\}$입니다. 직접 보아도 그렇습니다. $f_2 \circ i_F = 0 \circ f_1 = 0$이므로 $f_2 = 0$입니다.
:::

:::example[크로네커 퀴버에서 자기준동형 세기]
크로네커 퀴버 $a, b : 1 \to 2$에서 $V_1 = F$, $V_2 = F^2$, $V_a(c) = (c, 0)$, $V_b(c) = (0, c)$라 합시다. $\xi_{V,2}$는 동형사상이므로 $\mathcal{R}_2^+V$는 $2$에서 영공간이고 $\mathsf{S}_1$과 동형입니다. (3)에 의해 $\operatorname{End}_Q(V)$는 $\mathsf{S}_1$의 자기준동형환과 동형이고, $V$의 자기준동형은 상수배뿐입니다. 따라서 [[indecomposable-module|직기약가군과 직기약 표현]]의 (6)에 의해 $V$는 직기약 표현입니다.
:::

:::counterexample[출발하는 표현에 단순표현이 떨어져 나올 때]
$1 \to 2$에서 $V = \mathsf{S}_2$이고 $W = P$라 합시다. $1$을 $W_2$의 $c$로 보내는 사상이 $c \in F$마다 있으므로 $\operatorname{Hom}_Q(\mathsf{S}_2, P)$는 $1$차원입니다. 그러나 $\mathcal{R}_2^+\mathsf{S}_2 = 0$이므로 반사한 뒤의 사상의 공간은 $\{0\}$입니다. (1)의 (iii)의 핵의 차원은 $1 \cdot 1 = 1$입니다. (1)의 (ii)에서 가정을 $\xi_{V,i}$가 아니라 $\xi_{W,i}$가 전사라는 것으로 바꾸면 거짓이 됩니다. 이 예에서 $\xi_{P,2}$는 전사입니다.
:::

:::counterexample[도착하는 표현의 단순표현과 함께 사라지는 확대]
$1 \to 2$에서 $V = \mathsf{S}_1$, $W = \mathsf{S}_2$라 합시다. [[first-extension-space-of-representations|퀴버의 표현의 확대와 Ext¹]]의 (7)에 의해 $\operatorname{Ext}^1_Q(\mathsf{S}_1, \mathsf{S}_2)$는 $1$차원입니다. 그러나 $\mathcal{R}_2^+\mathsf{S}_2 = 0$이므로 반사한 뒤에는 $\{0\}$입니다. $\xi_{V,2}$는 $V_2 = \{0\}$이라 전사인데 $\xi_{W,2}$는 전사가 아닙니다. $\mathcal{R}_2^+\mathsf{S}_1$은 $2$에서 $1$차원이므로 (6)의 (i)의 끝 항은 $1 \cdot 1 = 1$이고 식이 맞습니다.

거꾸로 $V = \mathsf{S}_2$, $W = \mathsf{S}_1$이면 $\operatorname{Ext}^1_Q(\mathsf{S}_2, \mathsf{S}_1) = \{0\}$이고 반사한 뒤에도 $\{0\}$입니다. 출발하는 표현에 $\mathsf{S}_2$가 있는 것은 $\operatorname{Ext}^1$의 차원을 바꾸지 않습니다.
:::

## 확인 질문

:::check[반사한 두 표현 사이에 사상이 있으면 처음 두 표현 사이에도 그것을 만드는 사상이 있을까요?]
유한차원 표현이면 언제나 있습니다. (1)과 (2)의 (iii)이 말하는 전사성입니다. 여러 개 있을 수도 있고, 두 사상의 차이는 꼭짓점 $i$에서만 $0$이 아닐 수 있습니다.
:::

:::check[자기준동형이 상수배뿐이 아닌 직기약 표현을 싱크를 따라 반사하면 어떻게 될까요?]
영표현이 되지 않습니다. (5)의 대우입니다. 유한차원인 직기약 표현 $V$에 상수배가 아닌 자기준동형이 있으면 어떤 싱크의 열을 따라가도 $V^{[T]} \ne 0$이고, 반사한 표현에도 상수배가 아닌 자기준동형이 있습니다.
:::
