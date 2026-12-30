---
title: 반사 함자와 직기약 표현
title_en: Reflection Functors and Indecomposable Representations
aliases: [반사 함자는 직기약을 보존한다, 직기약 표현의 반사, 싱크를 따라 되풀이한 반사, 반사 함자의 되풀이, reflection functors preserve indecomposables, iterated reflection functors, BGP theorem]
kind: theorem
field: ring-theory
msc: ["16G20"]
level: undergrad
summary: 싱크나 소스에서의 반사 함자는 그 꼭짓점의 단순표현 하나만 없애고, 나머지 직기약 표현은 직기약 표현으로 보내며 차원벡터를 꼭짓점의 반사로 옮긴다. 이것을 싱크의 열을 따라 되풀이하면, 차원벡터만 계산해서 언제 표현이 사라지는지 알 수 있고, 사라지는 직기약 표현은 차원벡터로 정해진다.
requires: [field, quiver, representation-of-a-quiver, reflections-on-dimension-vectors, sinks-sources-and-admissible-orderings, indecomposable-module, reflection-functor, reflection-functors-are-almost-inverse]
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "Lemma 3.3.3, Remark 3.3.4, Theorem 3.3.5, p.10; Proposition 3.5.2, p.12; Theorem 5.1.1 의 증명, p.17"
    checked: original
    note: "Lemma 3.3.3 은 직기약 표현 X 에서 X 가 S(i) 와 동형이 아니라는 것을 포함한 일곱 조건이 동치라는 것이고, Theorem 3.3.5 는 S(i) 가 아닌 직기약 표현의 동형류 사이의 일대일 대응이다. (1)과 (2)의 (i)이 이것이다. 출처는 Lemma 3.3.3 을 싱크에 대해 적고 소스의 경우는 Remark 3.3.4 에서 같은 것이 있다고 적는다. 이 항목은 두 경우를 한 목록으로 적는다. Proposition 3.5.2 는 preprojective 이거나 preinjective 인 직기약 표현이 차원벡터로 정해진다는 것이고, Theorem 5.1.1 의 증명은 딘킨 퀴버에서 단순표현에 이르는 반사의 열을 잡는다. (3)이 두 곳의 논법을 싱크의 열이나 소스의 열 하나에 대해 적은 것이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Proposition 5.30, p.92; Theorem 5.34, Corollary 5.35, Corollary 5.36, p.95; Corollary 5.37, p.96; Example 5.8, p.81"
    checked: original
    note: "Proposition 5.30 은 직기약 표현의 반사가 0 이거나 직기약이라는 것이다. 출처는 가브리엘 정리를 증명하면서 싱크를 차례로 따라가 단순표현에 이르는 것과, 차원벡터가 같은 직기약 표현이 동형이라는 것을 보인다. (3)은 그 논법을 딘킨이라는 가정 없이 유한한 싱크의 열이나 소스의 열에 대한 진술로 적은 것이다. Corollary 5.37 은 단순표현에서 반사를 되짚어 양근을 차원벡터로 갖는 직기약 표현을 만든다. 예시 '화살표가 하나인 퀴버의 세 표현'의 세 표현은 Example 5.8 이 구하는 것이다."
  - ref: thomas-coxeter-groups-and-quivers
    loc: "3 Reflection functors, Example 3.1, p.6"
    checked: original
    note: "출처는 꼭짓점 셋을 이은 A_3 형 퀴버의 직기약 표현 여섯 개가 가운데 싱크의 반사 함자로 어디에 가는지를 표로 적는다. 예시 '화살표가 하나인 퀴버의 세 표현'의 표와 같은 발상이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체 위 무작위 표현의 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q$는 [[quiver|퀴버]]이다. 표현, 차원벡터, $\mathsf{S}_i$, $\mathbb{Z}^{Q_0}$, $x \ge 0$, $e_i$는 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것이고, 싱크, 소스, $\sigma_iQ$, $s_i$는 [[reflections-on-dimension-vectors|차원벡터의 반사]]의 것이다. $\xi_{V,i}$, $\zeta_{V,i}$, $\mathcal{R}_i^+$, $\mathcal{R}_i^-$는 [[reflection-functor|반사 함자]]의 것이고, 직기약 표현은 [[indecomposable-module|직기약가군과 직기약 표현]]의 것이다. 싱크의 열, 소스의 열, $Q^{[t]}$는 [[sinks-sources-and-admissible-orderings|퀴버의 허용 순서]]의 것이다. 이 항목의 표현은 모두 유한차원이다.

꼭짓점 $i$가 $Q$의 싱크이면 $\mathcal{R} = \mathcal{R}_i^+$, $\mathcal{R}' = \mathcal{R}_i^-$로, 소스이면 $\mathcal{R} = \mathcal{R}_i^-$, $\mathcal{R}' = \mathcal{R}_i^+$로 쓴다. $\mathcal{R}$은 $Q$의 표현을 $\sigma_iQ$의 표현으로, $\mathcal{R}'$은 $\sigma_iQ$의 표현을 $Q$의 표현으로 보낸다. ($i$에 붙은 화살표가 없으면 $i$는 싱크이면서 소스이고, 둘 가운데 어느 쪽으로 정해도 아래가 성립한다.)

1. (한 번의 반사) $i$가 $Q$의 싱크이거나 소스이고 $V$가 $Q$의 직기약 표현이면 다음은 서로 같다.
   - (가) $V \not\cong \mathsf{S}_i$이다.
   - (나) $i$가 싱크인 경우에는 $\xi_{V,i}$가 전사이고, 소스인 경우에는 $\zeta_{V,i}$가 단사이다.
   - (다) $\mathcal{R}V \ne 0$이다.
   - (라) $\mathcal{R}V$는 $\sigma_iQ$의 직기약 표현이다.
   - (마) $\mathcal{R}'\mathcal{R}V \cong V$이다.
   - (바) $\underline{\dim}\,\mathcal{R}V = s_i(\underline{\dim}\,V)$이다.
   - (사) $s_i(\underline{\dim}\,V) \ge 0$이다.
2. (직기약 표현의 대응) $i$가 $Q$의 싱크이거나 소스라 하자.
   - (i) $V$, $V'$이 $\mathsf{S}_i$와 동형이 아닌 $Q$의 직기약 표현이면, $V \cong V'$인 것은 정확히 $\mathcal{R}V \cong \mathcal{R}V'$일 때이다. 또 $\mathcal{R}V$는 $\sigma_iQ$의 표현 $\mathsf{S}_i$와 동형이 아니다. $\mathsf{S}_i$와 동형이 아닌 $\sigma_iQ$의 직기약 표현 $U$마다 $\mathcal{R}V \cong U$인 $Q$의 직기약 표현 $V$가 있고, $V$는 $\mathsf{S}_i$와 동형이 아니다.
   - (ii) $m \ge 0$이라 하자. 어느 둘도 동형이 아닌 직기약 표현 $m$개가 $Q$에 있는 것은 정확히 $\sigma_iQ$에 있을 때이다.
3. (되풀이) $T \ge 0$이고 $j_1, \dots, j_T$가 $Q$의 싱크의 열이거나 소스의 열이라 하자. $1 \le t \le T$일 때 싱크의 열이면 $\mathcal{R}^{(t)} = \mathcal{R}_{j_t}^+$, $\mathcal{R}^{(t)\prime} = \mathcal{R}_{j_t}^-$로, 소스의 열이면 $\mathcal{R}^{(t)} = \mathcal{R}_{j_t}^-$, $\mathcal{R}^{(t)\prime} = \mathcal{R}_{j_t}^+$로 쓴다. $Q$의 표현 $V$에 대하여 $V^{[0]} = V$, $V^{[t]} = \mathcal{R}^{(t)}V^{[t-1]}$로 두면 $V^{[t]}$는 $Q^{[t]}$의 표현이다. $x \in \mathbb{Z}^{Q_0}$에 대하여 $x^{[0]} = x$, $x^{[t]} = s_{j_t}(x^{[t-1]})$로 둔다. $V$가 $Q$의 직기약 표현이고 $x = \underline{\dim}\,V$라 하자.
   - (i) $V^{[T]} \ne 0$인 것, $1 \le t \le T$인 모든 $t$에서 $V^{[t-1]} \not\cong \mathsf{S}_{j_t}$인 것, $0 \le t \le T$인 모든 $t$에서 $x^{[t]} \ge 0$인 것은 서로 같다. 이때 $0 \le t \le T$인 모든 $t$에서 $V^{[t]}$는 $Q^{[t]}$의 직기약 표현이고 $\underline{\dim}\,V^{[t]} = x^{[t]}$이며
     $$
     V \cong \mathcal{R}^{(1)\prime}\mathcal{R}^{(2)\prime} \cdots \mathcal{R}^{(t)\prime}\,V^{[t]}
     $$
     이다.
   - (ii) $x^{[t]} \ge 0$이 아닌 $t$가 있고 $t$가 그 가운데 가장 작은 것이면, $V^{[t-1]} \cong \mathsf{S}_{j_t}$이고 $x^{[t-1]} = e_{j_t}$이며
     $$
     V \cong \mathcal{R}^{(1)\prime}\mathcal{R}^{(2)\prime} \cdots \mathcal{R}^{(t-1)\prime}\,\mathsf{S}_{j_t}
     $$
     이다. 여기서 $\mathsf{S}_{j_t}$는 $Q^{[t-1]}$의 표현이고, $t = 1$이면 오른쪽은 $\mathsf{S}_{j_1}$이다. $t \le u \le T$이면 $V^{[u]} = 0$이다.
   - (iii) (차원벡터가 정한다) (ii)의 경우에, $V'$도 $Q$의 직기약 표현이고 $\underline{\dim}\,V' = \underline{\dim}\,V$이면 $V' \cong V$이다.
   - (iv) (있다는 것) $y \in \mathbb{Z}^{Q_0}$, $1 \le t \le T$이고, $0 \le u \le t - 1$인 모든 $u$에서 $y^{[u]} \ge 0$이며 $y^{[t-1]} = e_{j_t}$라 하자. 그러면 $\mathcal{R}^{(1)\prime}\mathcal{R}^{(2)\prime} \cdots \mathcal{R}^{(t-1)\prime}\,\mathsf{S}_{j_t}$는 차원벡터가 $y$인 $Q$의 직기약 표현이다.
:::

:::english
$F$ is a field and $Q$ is a quiver. Representations, dimension vectors, $\mathsf{S}_i$, $\mathbb{Z}^{Q_0}$, $x \ge 0$ and $e_i$ are those of the item on representations of a quiver; sinks, sources, $\sigma_iQ$ and $s_i$ are those of the item on reflections on dimension vectors. $\xi_{V,i}$, $\zeta_{V,i}$, $\mathcal{R}_i^+$ and $\mathcal{R}_i^-$ are those of the item on reflection functors, and indecomposable representations are those of the item on indecomposable modules and representations. Sink sequences, source sequences and $Q^{[t]}$ are those of the item on admissible orderings. All representations in this item are finite-dimensional.

If the vertex $i$ is a sink of $Q$, write $\mathcal{R} = \mathcal{R}_i^+$ and $\mathcal{R}' = \mathcal{R}_i^-$; if it is a source, write $\mathcal{R} = \mathcal{R}_i^-$ and $\mathcal{R}' = \mathcal{R}_i^+$. $\mathcal{R}$ sends representations of $Q$ to representations of $\sigma_iQ$, and $\mathcal{R}'$ sends representations of $\sigma_iQ$ to representations of $Q$. (If no arrow is attached to $i$, then $i$ is both a sink and a source, and what follows holds for either choice.)

1. (One reflection) If $i$ is a sink or a source of $Q$ and $V$ is an indecomposable representation of $Q$, the following are equivalent.
   - (a) $V \not\cong \mathsf{S}_i$.
   - (b) $\xi_{V,i}$ is surjective in the case of a sink, and $\zeta_{V,i}$ is injective in the case of a source.
   - (c) $\mathcal{R}V \ne 0$.
   - (d) $\mathcal{R}V$ is an indecomposable representation of $\sigma_iQ$.
   - (e) $\mathcal{R}'\mathcal{R}V \cong V$.
   - (f) $\underline{\dim}\,\mathcal{R}V = s_i(\underline{\dim}\,V)$.
   - (g) $s_i(\underline{\dim}\,V) \ge 0$.
2. (Correspondence of indecomposables) Let $i$ be a sink or a source of $Q$.
   - (i) If $V$, $V'$ are indecomposable representations of $Q$ not isomorphic to $\mathsf{S}_i$, then $V \cong V'$ exactly when $\mathcal{R}V \cong \mathcal{R}V'$. Moreover $\mathcal{R}V$ is not isomorphic to the representation $\mathsf{S}_i$ of $\sigma_iQ$. For every indecomposable representation $U$ of $\sigma_iQ$ not isomorphic to $\mathsf{S}_i$ there is an indecomposable representation $V$ of $Q$ with $\mathcal{R}V \cong U$, and $V$ is not isomorphic to $\mathsf{S}_i$.
   - (ii) Let $m \ge 0$. There are $m$ indecomposable representations of $Q$, no two of them isomorphic, exactly when there are such $m$ representations of $\sigma_iQ$.
3. (Repetition) Let $T \ge 0$ and let $j_1, \dots, j_T$ be a sink sequence or a source sequence of $Q$. For $1 \le t \le T$ write $\mathcal{R}^{(t)} = \mathcal{R}_{j_t}^+$ and $\mathcal{R}^{(t)\prime} = \mathcal{R}_{j_t}^-$ for a sink sequence, and $\mathcal{R}^{(t)} = \mathcal{R}_{j_t}^-$ and $\mathcal{R}^{(t)\prime} = \mathcal{R}_{j_t}^+$ for a source sequence. For a representation $V$ of $Q$ put $V^{[0]} = V$ and $V^{[t]} = \mathcal{R}^{(t)}V^{[t-1]}$; then $V^{[t]}$ is a representation of $Q^{[t]}$. For $x \in \mathbb{Z}^{Q_0}$ put $x^{[0]} = x$ and $x^{[t]} = s_{j_t}(x^{[t-1]})$. Let $V$ be an indecomposable representation of $Q$ and $x = \underline{\dim}\,V$.
   - (i) The following are equivalent: $V^{[T]} \ne 0$; $V^{[t-1]} \not\cong \mathsf{S}_{j_t}$ for every $t$ with $1 \le t \le T$; $x^{[t]} \ge 0$ for every $t$ with $0 \le t \le T$. In that case, for every $t$ with $0 \le t \le T$, $V^{[t]}$ is an indecomposable representation of $Q^{[t]}$, $\underline{\dim}\,V^{[t]} = x^{[t]}$, and
     $$
     V \cong \mathcal{R}^{(1)\prime}\mathcal{R}^{(2)\prime} \cdots \mathcal{R}^{(t)\prime}\,V^{[t]}.
     $$
   - (ii) If $x^{[t]} \ge 0$ fails for some $t$, and $t$ is the smallest such, then $V^{[t-1]} \cong \mathsf{S}_{j_t}$, $x^{[t-1]} = e_{j_t}$ and
     $$
     V \cong \mathcal{R}^{(1)\prime}\mathcal{R}^{(2)\prime} \cdots \mathcal{R}^{(t-1)\prime}\,\mathsf{S}_{j_t}.
     $$
     Here $\mathsf{S}_{j_t}$ is a representation of $Q^{[t-1]}$, and for $t = 1$ the right-hand side is $\mathsf{S}_{j_1}$. If $t \le u \le T$, then $V^{[u]} = 0$.
   - (iii) (Determined by the dimension vector) In the case of (ii), if $V'$ is also an indecomposable representation of $Q$ and $\underline{\dim}\,V' = \underline{\dim}\,V$, then $V' \cong V$.
   - (iv) (Existence) Let $y \in \mathbb{Z}^{Q_0}$ and $1 \le t \le T$, and suppose that $y^{[u]} \ge 0$ for every $u$ with $0 \le u \le t - 1$ and that $y^{[t-1]} = e_{j_t}$. Then $\mathcal{R}^{(1)\prime}\mathcal{R}^{(2)\prime} \cdots \mathcal{R}^{(t-1)\prime}\,\mathsf{S}_{j_t}$ is an indecomposable representation of $Q$ with dimension vector $y$.
:::

## 직관

[[reflection-functors-are-almost-inverse|두 반사 함자의 합성]]에서 반사할 때 잃는 것은 꼭짓점 $i$에 홀로 놓인 $\mathsf{S}_i$뿐임을 보았습니다. 직기약 표현은 더 나뉘지 않으므로, $\mathsf{S}_i$가 떨어져 나오는 일은 그 표현이 $\mathsf{S}_i$ 자신일 때에만 생깁니다. 그래서 직기약 표현에 대해서는 전부 아니면 전무입니다. $\mathsf{S}_i$는 완전히 사라지고, 다른 것은 아무것도 잃지 않습니다.

(사)는 표현을 전혀 보지 않고 정수만 계산하는 조건입니다. 직기약 표현의 차원벡터를 반사해서 음수가 나오면 그 표현은 $\mathsf{S}_i$입니다. (3)은 이것을 되풀이합니다. 차원벡터를 싱크를 따라 계속 반사하다가 처음으로 음수가 나오는 순간, 바로 앞의 표현이 단순표현이었다는 것을 알게 됩니다. 온 길을 거꾸로 되짚으면 처음의 표현이 되살아납니다. 길은 차원벡터만으로 정해지므로 표현도 차원벡터로 정해집니다.

이 방법이 언제나 끝나는 것은 아닙니다. 음수가 끝내 나오지 않는 차원벡터에 대해서는 (3)의 (i)만 말할 수 있습니다.

## 증명

:::idea
$\mathcal{R}V$가 둘로 나뉘면 $\mathcal{R}'$으로 되돌린 $V$도 둘로 나뉜다. 한쪽이 사라졌다면 그것은 $\mathsf{S}_i$를 더한 것인데, 반사한 결과에는 $\mathsf{S}_i$가 직합인자로 들어 있지 않다.
:::

:::hint
(1)에서 (나)를 가정하고 $\mathcal{R}V \cong Y \oplus Y'$이라 놓아 $\mathcal{R}'$을 써 보아라.
:::

:::hint
(3)의 (iv)는 $\mathsf{S}_{j_t}$에서 출발해 $j_{t-1}, \dots, j_1$을 따라가는 (i)이다. 싱크의 열을 거꾸로 읽으면 무엇이 되는가?
:::

:::proof
$i$가 $Q$의 싱크이면 $\sigma_iQ$의 소스이고, 소스이면 싱크이며, $\sigma_i(\sigma_iQ) = Q$이다. 그러므로 $\sigma_iQ$와 $i$에서 출발하면 $\mathcal{R}$과 $\mathcal{R}'$의 역할이 바뀐다. [[reflection-functors-are-almost-inverse|두 반사 함자의 합성]]의 (4)는 싱크에 대한, (5)는 소스에 대한 같은 목록이다. 이 증명에서 "(4)·(5)"는 $i$가 해당하는 퀴버의 싱크이면 (4), 소스이면 (5)를 뜻한다.

**(1)의 증명.** (4)·(5)에 의해 (나), (마), (바)는 서로 같고, 또 $V \cong \mathsf{S}_i \oplus X$인 표현 $X$가 없다는 것과 같다. $V \cong \mathsf{S}_i$이면 $X = 0$으로 이런 $X$가 있다. 거꾸로 이런 $X$가 있으면 $V$가 직기약 표현이고 $\mathsf{S}_i \ne 0$이므로 [[indecomposable-module|직기약가군과 직기약 표현]]의 (2)의 (ii)에 의해 $X = 0$이고 $V \cong \mathsf{S}_i$이다. 따라서 (가)와 (나)는 같다.

(바)이면 (사)이다. (가)가 아니면 $s_i(\underline{\dim}\,V) = s_i(e_i) = -e_i$이므로 (사)가 아니다. 그러므로 (사)이면 (가)이다. (라)이면 (다)이다. (가)가 아니면 [[reflection-functor|반사 함자]]의 (4)에 의해 $\mathcal{R}V \cong \mathcal{R}\,\mathsf{S}_i = 0$이므로, (다)이면 (가)이다. 남은 것은 (나)이면 (라)라는 것이다.

(나)를 가정하고 $U = \mathcal{R}V$라 하자. (마)에 의해 $\mathcal{R}'U \cong V \ne 0$이므로 $U \ne 0$이다. $U \cong Y \oplus Y'$이라 하자. 반사 함자의 (2)에 의해 $V \cong \mathcal{R}'U \cong \mathcal{R}'Y \oplus \mathcal{R}'Y'$이고, $V$가 직기약 표현이므로 둘 가운데 하나는 영표현이다. $Y$와 $Y'$은 바꾸어 놓아도 되므로 $\mathcal{R}'Y = 0$이라 하자. 두 반사 함자의 합성의 (3)을 $\sigma_iQ$와 $Y$에 쓰면 $Y \cong \mathcal{R}\mathcal{R}'Y \oplus \mathsf{S}_i^m \cong \mathsf{S}_i^m$인 $m \ge 0$이 있다. $m \ge 1$이면 $U \cong \mathsf{S}_i \oplus (\mathsf{S}_i^{m-1} \oplus Y')$이다. 그러나 그 항목의 (1)의 (i)과 (2)의 (i)에 의해, $i$가 $Q$의 싱크이면 $\zeta_{U,i}$가 단사이고 소스이면 $\xi_{U,i}$가 전사이므로, (4)·(5)를 $\sigma_iQ$와 $U$에 쓰면 이런 분해는 없다. 따라서 $m = 0$이고 $Y = 0$이다. 직기약가군과 직기약 표현의 (2)의 (ii)에 의해 $U$는 직기약 표현이다.

**(2)의 증명.** (i) $V \cong V'$이면 $\mathcal{R}V \cong \mathcal{R}V'$이다. $\mathcal{R}V \cong \mathcal{R}V'$이면 (1)에 의해 $V \cong \mathcal{R}'\mathcal{R}V \cong \mathcal{R}'\mathcal{R}V' \cong V'$이다. $\mathcal{R}V \cong \mathsf{S}_i$이면 $V \cong \mathcal{R}'\,\mathsf{S}_i = 0$이 되어 모순이다. $U$가 $\mathsf{S}_i$와 동형이 아닌 $\sigma_iQ$의 직기약 표현이라 하자. (1)을 $\sigma_iQ$와 $U$에 쓰면 $V = \mathcal{R}'U$는 $Q$의 직기약 표현이고 $\mathcal{R}V \cong U \ne 0$이다. $\mathcal{R}\,\mathsf{S}_i = 0$이므로 $V \not\cong \mathsf{S}_i$이다.

(ii) $V^{(1)}, \dots, V^{(m)}$이 어느 둘도 동형이 아닌 $Q$의 직기약 표현이라 하자. $V^{(k)} \not\cong \mathsf{S}_i$이면 $\mathcal{R}V^{(k)}$를, $V^{(k)} \cong \mathsf{S}_i$이면 $\sigma_iQ$의 표현 $\mathsf{S}_i$를 대응시킨다. $\mathsf{S}_i$는 두 퀴버 모두에서 직기약 표현이다(직기약가군과 직기약 표현의 (4)). (i)에 의해 얻은 $m$개는 직기약 표현이고 어느 둘도 동형이 아니다. 거꾸로는 $\sigma_iQ$와 $\mathcal{R}'$에서 같은 일을 한다.

**(3)의 증명.** $j_t$는 $Q^{[t-1]}$의 싱크이거나 소스이므로 $V^{[t]}$는 $Q^{[t]}$의 표현이다. 차원벡터의 반사의 (2)의 (iv)에 의해 $s_{j_t}$는 $Q^{[t-1]}$에서와 $Q$에서 같다.

먼저 다음을 보인다. (A) $0 \le t \le T$이고 $1 \le u \le t$인 모든 $u$에서 $V^{[u-1]} \not\cong \mathsf{S}_{j_u}$이면, $V^{[t]}$는 직기약 표현이고 $\underline{\dim}\,V^{[t]} = x^{[t]}$이며 (i)의 마지막 동형이 성립한다. $t$에 대한 귀납법을 쓴다. $t = 0$이면 분명하다. $t \ge 1$이면 귀납 가정에 의해 $V^{[t-1]}$은 $Q^{[t-1]}$의 직기약 표현이고 차원벡터는 $x^{[t-1]}$이다. (1)을 $Q^{[t-1]}$, $j_t$, $V^{[t-1]}$에 쓰면 $V^{[t]}$는 직기약 표현이고 차원벡터는 $s_{j_t}(x^{[t-1]}) = x^{[t]}$이며 $\mathcal{R}^{(t)\prime}V^{[t]} \cong V^{[t-1]}$이다. 이 동형에 $\mathcal{R}^{(t-1)\prime}, \dots, \mathcal{R}^{(1)\prime}$을 차례로 쓴다.

(i)과 (ii) $V^{[t-1]} \cong \mathsf{S}_{j_t}$인 $t$가 없으면 (A)에 의해 모든 $V^{[t]}$는 직기약 표현이므로 $V^{[T]} \ne 0$이고, $x^{[t]} = \underline{\dim}\,V^{[t]} \ge 0$이다. 이런 $t$가 있으면 가장 작은 것을 $t$라 하자. (A)를 $t - 1$에 쓰면 $1 \le u \le t - 1$에서 $x^{[u]} \ge 0$이고 $x^{[t-1]} = \underline{\dim}\,V^{[t-1]} = e_{j_t}$이므로 $x^{[t]} = -e_{j_t}$이다. 그러므로 $t$는 $x^{[t]} \ge 0$이 아닌 가장 작은 $t$이다. $V^{[t]} \cong \mathcal{R}^{(t)}\,\mathsf{S}_{j_t} = 0$이고, 영표현의 반사는 영표현이므로 $t \le u \le T$에서 $V^{[u]} = 0$이며 특히 $V^{[T]} = 0$이다. (A)의 동형에 $V^{[t-1]} \cong \mathsf{S}_{j_t}$를 넣으면 (ii)의 동형이다.

(iii) (ii)의 $t$는 $x$만으로 정해지므로 $V'$에서도 같고, (ii)의 동형의 오른쪽도 같다.

(iv) $T = t - 1$로 줄여 허용 순서의 항목의 (1)의 (ii)를 쓰면, $j_{t-1}, \dots, j_1$은 $Q^{[t-1]}$의 소스의 열(처음이 싱크의 열일 때) 또는 싱크의 열(처음이 소스의 열일 때)이고, 처음 $r$개로 차례로 뒤집은 퀴버는 $Q^{[t-1-r]}$이다. (처음이 소스의 열일 때는 그 진술을 $Q^{[t-1]}$과 $j_{t-1}, \dots, j_1$에 쓴다.) $Q^{[t-1]}$의 직기약 표현 $\mathsf{S}_{j_t}$의 차원벡터는 $e_{j_t} = y^{[t-1]}$이고, $s_{j_u}(y^{[u]}) = y^{[u-1]}$이므로 이 열을 따라 차원벡터를 반사하면 차례로 $y^{[t-2]}, \dots, y^{[0]} = y$이다. 이것들은 모두 $0$ 이상이다. (i)을 $Q^{[t-1]}$, 이 열, $\mathsf{S}_{j_t}$에 쓰면 마지막 표현은 차원벡터가 $y$인 $Q$의 직기약 표현이다.
:::

## 예시와 반례

:::example[화살표가 하나인 퀴버의 세 표현]
$1 \to 2$에는 직기약 표현 $\mathsf{S}_1$, $\mathsf{S}_2$와 $P = (F \to F,\ i_F)$가 있습니다. 싱크 $2$에서 반사하면 화살표가 $2 \to 1$인 퀴버의 표현이 됩니다.

| $V$ | $\underline{\dim}\,V$ | $s_2(\underline{\dim}\,V)$ | $\mathcal{R}_2^+V$ |
|---|---|---|---|
| $\mathsf{S}_1$ | $(1, 0)$ | $(1, 1)$ | $F \leftarrow F$, 항등함수 |
| $P$ | $(1, 1)$ | $(1, 0)$ | $\mathsf{S}_1$ |
| $\mathsf{S}_2$ | $(0, 1)$ | $(0, -1)$ | $0$ |

$\mathsf{S}_2$만 사라지고, 차원벡터를 반사해 음수가 나오는 것도 $\mathsf{S}_2$뿐입니다.
:::

:::example[싱크를 따라 단순표현까지]
$1 \to 2 \to 3$에서 $V$가 $F \to F \to F$이고 두 사상이 항등함수라 합시다. 싱크의 열 $3, 2, 1$을 따라 $x = (1, 1, 1)$을 반사하면 $x^{[1]} = (1, 1, 0)$, $x^{[2]} = (1, 0, 0) = e_1$, $x^{[3]} = (-1, 0, 0)$입니다. $V$는 직기약 표현이므로 (3)의 (ii)에 의해 $V \cong \mathcal{R}_3^-\mathcal{R}_2^-\,\mathsf{S}_1$이고, (iii)에 의해 차원벡터가 $(1, 1, 1)$인 직기약 표현은 모두 $V$와 동형입니다. $\mathsf{S}_1$은 화살표가 $2 \to 1$, $3 \to 2$인 퀴버의 표현입니다.
:::

:::counterexample[직기약이 아니면 차원벡터로 알 수 없는 경우]
$1 \to 2$에서 $V = \mathsf{S}_1^2 \oplus \mathsf{S}_2$의 차원벡터는 $(2, 1)$이고 $s_2(2, 1) = (2, 1) \ge 0$입니다. 그러나 $\xi_{V,2}$는 영사상이라 전사가 아니고, $\mathcal{R}_2^+V$의 차원벡터는 $(2, 2)$입니다. (1)의 (사)에서 (나)로 가는 데에는 $V$가 직기약 표현이라는 가정이 필요합니다.
:::

## 확인 질문

:::check[직기약 표현의 반사가 단순표현이 될 수 있을까요?]
될 수 있습니다. 첫 예시에서 $P$의 반사는 $\mathsf{S}_1$입니다. 될 수 없는 것은 반사한 바로 그 꼭짓점의 $\mathsf{S}_i$입니다. (2)의 (i)이 이것이고, $\mathcal{R}V \cong \mathsf{S}_i$이면 되돌렸을 때 $V$가 영표현이 되기 때문입니다.
:::

:::check[차원벡터의 반사에 음수가 끝내 나오지 않으면 그런 직기약 표현은 없는 것일까요?]
그렇지 않습니다. 크로네커 퀴버 $a, b : 1 \to 2$에서 $V_1 = V_2 = F$이고 두 사상이 항등함수인 표현은 직기약 표현이고 차원벡터가 $(1, 1)$입니다. $s_1$과 $s_2$는 $(1, 1)$을 움직이지 않으므로 음수는 나오지 않습니다. 이런 경우에는 (3)의 (iii)을 쓸 수 없습니다. 실제로 $V_a$가 항등함수이고 $V_b$가 영사상인 표현도 차원벡터가 같은 직기약 표현이지만 위의 것과 동형이 아닙니다.
:::
