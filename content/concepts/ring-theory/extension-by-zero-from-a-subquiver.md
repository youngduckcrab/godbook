---
title: 부분 퀴버의 표현을 영으로 늘리기
title_en: Extending a Representation of a Subquiver by Zero
aliases: [영으로 늘린 표현, 표현의 제한, 표현의 받침, 연결 성분마다의 표현, 받침이 연결이 아닌 표현, extension by zero, restriction of a representation, support of a representation]
kind: theorem
field: ring-theory
msc: ["16G20"]
level: undergrad
summary: 부분 퀴버의 표현은 나머지 꼭짓점에 영공간을, 나머지 화살표에 영사상을 놓아 전체 퀴버의 표현으로 늘릴 수 있다. 이때 사상의 공간, 동형 여부, 부분표현, 직합 분해가 그대로 옮겨진다. 한 끝만 어떤 꼭짓점의 집합에 있는 화살표가 모두 영사상인 표현은 두 조각의 직합이다. 따라서 연결이 아닌 퀴버의 표현은 연결 성분마다의 표현의 직합이다.
requires: [set, subset, set-operations, function, field, vector-space-over-a-field, linear-maps-over-a-field, direct-sum-of-left-modules, graph, subgraph, components-of-a-graph, quiver, representation-of-a-quiver, subrepresentation-and-quotient-representation, direct-sum-of-quiver-representations]
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "5.3, Corollary 5.3.3 의 증명, p.19"
    checked: original
    note: "출처는 증명 안에서 부분 퀴버 Q' 의 표현을 Q' 에 없는 꼭짓점과 화살표에서 0 으로 두어 Q 의 표현으로 늘리고, 이로부터 Q 에 서로 동형이 아닌 직기약 표현이 무한히 많다고 적는다. (1)과 (2)는 늘리는 것이 동형 여부와 직합 분해를 바꾸지 않는다는, 거기서 쓰인 사실의 증명이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 직합의 셋째 관계식과 유한차원 조건, 쌍대의 직합 사상을 보완했다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$는 [[quiver|퀴버]]이다. 부분 퀴버, $Q[S]$, 이음 그래프 $G_Q$는 그 항목의 것이고, $\mathcal{C}_G$는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다. 표현과 사상은 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것, 부분표현은 [[subrepresentation-and-quotient-representation|퀴버의 부분표현과 몫표현]]의 것, 직합과 내부 직합은 [[direct-sum-of-quiver-representations|퀴버의 표현의 직합]]의 것이다. $Q'$은 $Q$의 부분 퀴버이고 그 꼭짓점 집합과 화살표 집합을 $Q'_0$, $Q'_1$로 쓴다. 표현은 유한차원이 아니어도 된다.

**제한.** $V$가 $Q$의 표현일 때, $i \in Q'_0$에서 $V_i$이고 $a \in Q'_1$에서 $V_a$인 $Q'$의 표현을 $V$의 $Q'$으로의 **제한**이라 하고 $V|_{Q'}$으로 쓴다.

**영으로 늘리기.** $V'$이 $Q'$의 표현일 때, $i \in Q'_0$에서 $V'_i$이고 $i \in Q_0 - Q'_0$에서 영공간 $\{0\}$이며, $a \in Q'_1$에서 $V'_a$이고 $a \in Q_1 - Q'_1$에서 영사상인 $Q$의 표현을 $V'$을 **영으로 늘린 표현**이라 하고 $V'|^{Q}$로 쓴다. $f' : V' \to W'$이 $Q'$의 표현의 사상일 때, $i \in Q'_0$에서 $f'_i$이고 $i \in Q_0 - Q'_0$에서 영공간 사이의 함수인 묶음을 $f'|^{Q}$로 쓴다.

**받침.** $Q$의 표현 $V$에 대하여 $\operatorname{supp} V = \{i \in Q_0 : V_i \ne \{0\}\}$을 $V$의 **받침**(support)이라 한다.

**꼭짓점의 집합 위의 조각.** $S \subseteq Q_0$일 때, $i \in S$에서 $V_i$이고 $i \in Q_0 - S$에서 $\{0\}$인 부분공간의 묶음을 $V^{[S]}$로 쓴다.

다음이 성립한다.

1. (사상) $V'$, $W'$이 $Q'$의 표현이라 하자. $(V'|^{Q})|_{Q'} = V'$이다. $f'$을 $f'|^{Q}$로 보내는 함수는 $\operatorname{Hom}_{Q'}(V', W')$에서 $\operatorname{Hom}_Q(V'|^{Q}, W'|^{Q})$으로의 벡터공간의 동형사상이고 합성과 항등사상을 보존한다.
2. (옮겨지는 것) $V'$, $W'$이 $Q'$의 표현이라 하자.
   - (i) $V' \cong W'$인 것은 정확히 $V'|^{Q} \cong W'|^{Q}$일 때이다. $V'$이 영표현인 것은 정확히 $V'|^{Q}$가 영표현일 때이다.
   - (ii) $U'$을 $U'|^{Q}$로 보내는 함수는 $V'$의 부분표현 전체에서 $V'|^{Q}$의 부분표현 전체로의 전단사이고 포함 관계를 보존한다. $V'$이 부분표현 $U'^{(1)}, \dots, U'^{(n)}$의 내부 직합인 것은 정확히 $V'|^{Q}$가 $U'^{(1)}|^{Q}, \dots, U'^{(n)}|^{Q}$의 내부 직합일 때이다($n \ge 0$).
   - (iii) $V'^{(1)}, \dots, V'^{(n)}$이 $Q'$의 표현의 열이면 $\bigl(\bigoplus_{k=1}^{n} V'^{(k)}\bigr)|^{Q} \cong \bigoplus_{k=1}^{n} V'^{(k)}|^{Q}$이다.
   - (iv) $V'$이 유한차원 표현이면 $V'|^{Q}$도 그렇고, 그 차원벡터는 $i \in Q'_0$에서 $\dim_F V'_i$, $i \in Q_0 - Q'_0$에서 $0$이다.
3. (늘려서 얻는 표현) $V$가 $Q$의 표현이라 하자. 어떤 $Q'$의 표현 $V'$에 대하여 $V \cong V'|^{Q}$인 것은 정확히 $\operatorname{supp} V \subseteq Q'_0$이고 모든 $a \in Q_1 - Q'_1$에서 $V_a$가 영사상일 때이고, 그때 $V \cong (V|_{Q'})|^{Q}$이다. 특히 $S$가 $Q_0$의 공집합이 아닌 부분집합이고 $\operatorname{supp} V \subseteq S$이면 $V \cong (V|_{Q[S]})|^{Q}$이다.
4. (조각으로 나누기) $V$가 $Q$의 표현이라 하자.
   - (i) $S \subseteq Q_0$이고, 양 끝 가운데 정확히 하나가 $S$에 속하는 모든 $a \in Q_1$에서 $V_a$가 영사상이라 하자. 그러면 $V^{[S]}$와 $V^{[Q_0 - S]}$는 $V$의 부분표현이고 $V$는 이 둘의 내부 직합이다.
   - (ii) $C_1, \dots, C_m$이 $G_Q$의 연결 성분을 한 번씩 늘어놓은 것이라 하자. $V$는 $V^{[C_1]}, \dots, V^{[C_m]}$의 내부 직합이고 $V^{[C_k]} \cong (V|_{Q[C_k]})|^{Q}$이다. $W$도 $Q$의 표현이면, $V \cong W$인 것은 정확히 모든 $k$에서 $V|_{Q[C_k]} \cong W|_{Q[C_k]}$일 때이다.
   - (iii) $\operatorname{supp} V \ne \emptyset$이고 $Q[\operatorname{supp} V]$가 연결 퀴버가 아니면, $V$는 영표현이 아닌 두 부분표현의 내부 직합이다.
:::

:::english
$F$ is a field and $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$ is a quiver. Subquivers, $Q[S]$ and the joining graph $G_Q$ are those of that item, and $\mathcal{C}_G$ is that of the item on connected components of graphs. Representations and morphisms are those of the item on representations of a quiver, subrepresentations those of the item on subrepresentations and quotient representations of a quiver, and direct sums and internal direct sums those of the item on direct sums of quiver representations. $Q'$ is a subquiver of $Q$, and its vertex set and arrow set are written $Q'_0$, $Q'_1$. Representations need not be finite-dimensional.

**Restriction.** For a representation $V$ of $Q$, the representation of $Q'$ that is $V_i$ at $i \in Q'_0$ and $V_a$ at $a \in Q'_1$ is the **restriction** of $V$ to $Q'$, written $V|_{Q'}$.

**Extension by zero.** For a representation $V'$ of $Q'$, the representation of $Q$ that is $V'_i$ at $i \in Q'_0$, the zero space $\{0\}$ at $i \in Q_0 - Q'_0$, $V'_a$ at $a \in Q'_1$, and the zero map at $a \in Q_1 - Q'_1$ is the representation $V'$ **extended by zero**, written $V'|^{Q}$. For a morphism $f' : V' \to W'$ of representations of $Q'$, the family that is $f'_i$ at $i \in Q'_0$ and the function between zero spaces at $i \in Q_0 - Q'_0$ is written $f'|^{Q}$.

**Support.** For a representation $V$ of $Q$, $\operatorname{supp} V = \{i \in Q_0 : V_i \ne \{0\}\}$ is the **support** of $V$.

**The piece on a set of vertices.** For $S \subseteq Q_0$, the family of subspaces that is $V_i$ at $i \in S$ and $\{0\}$ at $i \in Q_0 - S$ is written $V^{[S]}$.

The following hold.

1. (Morphisms) Let $V'$, $W'$ be representations of $Q'$. $(V'|^{Q})|_{Q'} = V'$. The function sending $f'$ to $f'|^{Q}$ is an isomorphism of vector spaces from $\operatorname{Hom}_{Q'}(V', W')$ to $\operatorname{Hom}_Q(V'|^{Q}, W'|^{Q})$, and it preserves composites and identity morphisms.
2. (What is carried over) Let $V'$, $W'$ be representations of $Q'$.
   - (i) $V' \cong W'$ exactly when $V'|^{Q} \cong W'|^{Q}$. $V'$ is a zero representation exactly when $V'|^{Q}$ is a zero representation.
   - (ii) The function sending $U'$ to $U'|^{Q}$ is a bijection from the subrepresentations of $V'$ to the subrepresentations of $V'|^{Q}$ and preserves inclusion. $V'$ is the internal direct sum of subrepresentations $U'^{(1)}, \dots, U'^{(n)}$ exactly when $V'|^{Q}$ is the internal direct sum of $U'^{(1)}|^{Q}, \dots, U'^{(n)}|^{Q}$ ($n \ge 0$).
   - (iii) If $V'^{(1)}, \dots, V'^{(n)}$ is a sequence of representations of $Q'$, then $\bigl(\bigoplus_{k=1}^{n} V'^{(k)}\bigr)|^{Q} \cong \bigoplus_{k=1}^{n} V'^{(k)}|^{Q}$.
   - (iv) If $V'$ is a finite-dimensional representation, then so is $V'|^{Q}$, and its dimension vector is $\dim_F V'_i$ at $i \in Q'_0$ and $0$ at $i \in Q_0 - Q'_0$.
3. (Representations obtained by extension) Let $V$ be a representation of $Q$. $V \cong V'|^{Q}$ for some representation $V'$ of $Q'$ exactly when $\operatorname{supp} V \subseteq Q'_0$ and $V_a$ is the zero map for all $a \in Q_1 - Q'_1$, and then $V \cong (V|_{Q'})|^{Q}$. In particular, if $S$ is a nonempty subset of $Q_0$ and $\operatorname{supp} V \subseteq S$, then $V \cong (V|_{Q[S]})|^{Q}$.
4. (Splitting into pieces) Let $V$ be a representation of $Q$.
   - (i) Let $S \subseteq Q_0$ and suppose that $V_a$ is the zero map for every $a \in Q_1$ exactly one of whose ends belongs to $S$. Then $V^{[S]}$ and $V^{[Q_0 - S]}$ are subrepresentations of $V$, and $V$ is the internal direct sum of these two.
   - (ii) Let $C_1, \dots, C_m$ be the connected components of $G_Q$, each listed once. $V$ is the internal direct sum of $V^{[C_1]}, \dots, V^{[C_m]}$, and $V^{[C_k]} \cong (V|_{Q[C_k]})|^{Q}$. If $W$ is also a representation of $Q$, then $V \cong W$ exactly when $V|_{Q[C_k]} \cong W|_{Q[C_k]}$ for all $k$.
   - (iii) If $\operatorname{supp} V \ne \emptyset$ and $Q[\operatorname{supp} V]$ is not a connected quiver, then $V$ is the internal direct sum of two subrepresentations that are not zero representations.
:::

## 직관

큰 도면의 한쪽 구석만 쓰는 표현은 그 구석의 표현과 다를 것이 없습니다. 쓰지 않는 자리에는 영공간을 놓으면 됩니다. 영공간으로 가거나 영공간에서 나오는 선형사상은 하나뿐이므로 늘리는 방법에 고를 것이 없고, 사상의 조건도 새로 생기지 않습니다. 그래서 작은 퀴버에서 서로 다른 표현을 찾으면 그것들은 큰 퀴버에서도 서로 다릅니다.

화살표를 빼는 것도 같은 식입니다. 부분 퀴버에 없는 화살표에는 영사상을 놓습니다. 다만 거꾸로 갈 때는 조심해야 합니다. 꼭짓점은 그대로 두고 화살표만 뺀 부분 퀴버로 제한하면 그 화살표에 놓인 사상을 잊게 되므로, 그 사상이 영사상일 때에만 원래의 표현으로 돌아옵니다.

(4)는 표현이 나뉘는 가장 단순한 까닭을 적은 것입니다. 두 무리의 꼭짓점 사이를 잇는 화살표가 없거나 모두 영사상이면 두 무리는 서로 아무 영향을 주지 못합니다. 그러므로 나뉘지 않는 표현을 찾으려면 연결 퀴버만, 그것도 받침이 연결된 표현만 보면 됩니다.

## 증명

:::idea
영공간이 하나라도 낀 등식은 저절로 성립한다. (1)은 $Q'_1$에 없는 화살표에서 늘린 표현의 사상이 영사상이므로 맞물림의 조건이 $0 = 0$이 된다는 것이다. (4)는 부분표현의 조건을 화살표의 양 끝이 $S$에 있는지에 따라 나누어 확인한다.
:::

:::hint
(4)의 (iii)에서는 $Q[\operatorname{supp} V]$의 연결 성분 하나를 $S$로 둔다. 한 끝만 $S$에 있는 화살표의 다른 끝은 받침 밖에 있다.
:::

:::proof
**(1)의 증명.** 첫째 등식은 정의이다. $\widehat{V} = V'|^{Q}$, $\widehat{W} = W'|^{Q}$로 쓰자. $i \in Q_0 - Q'_0$이면 $\widehat{V}_i$, $\widehat{W}_i$는 영공간이므로 $i$-성분은 하나뿐이고, $\widehat{V}$에서 $\widehat{W}$로 가는 선형사상의 묶음 $f$는 $i \in Q'_0$에서의 성분으로 정해진다. $a \in Q_1 - Q'_1$이면 $\widehat{V}_a$와 $\widehat{W}_a$가 영사상이므로 맞물림의 등식의 양변이 모두 영사상이다. $a \in Q'_1$이면 $f$의 맞물림의 등식은 $Q'$의 표현 사이의 묶음 $(f_i)_{i \in Q'_0}$의 맞물림의 등식과 같다. 따라서 $f$가 사상인 것은 정확히 $f = f'|^{Q}$인 사상 $f'$이 있을 때이고, $f' = (f_i)_{i \in Q'_0}$이다. 덧셈, 스칼라배, 합성, 항등함수는 성분마다이므로 보존된다.

**(2)의 증명.** (i) (1)에 의해 $g' \circ f' = 1_{V'}$, $f' \circ g' = 1_{W'}$인 $f'$, $g'$이 있는 것은 정확히 늘린 표현 사이에 그런 두 사상이 있을 때이다. [[representation-of-a-quiver|퀴버의 표현과 사상]]의 (2)를 쓴다. 영표현에 관한 문장은 정의이다.

(ii) $V'|^{Q}$의 부분표현 $U$는 $i \in Q_0 - Q'_0$에서 $\{0\}$이고, 화살표에 관한 조건은 $a \in Q_1 - Q'_1$에서 저절로 성립하므로 $a \in Q'_1$에서의 조건, 곧 $(U_i)_{i \in Q'_0}$이 $V'$의 부분표현이라는 조건과 같다. 영공간은 $n$개의 영공간의 내부 직합이므로($n \ge 0$) 내부 직합의 조건도 $i \in Q'_0$에서의 조건과 같다.

(iii) 두 표현은 $i \in Q'_0$에서 같은 공간이고, 다른 꼭짓점에서는 둘 다 영공간이다. $a \in Q'_1$에서 같은 사상이고 나머지 화살표에서는 영사상이다. $Q'_0$에서 항등함수이고 다른 꼭짓점에서 영공간 사이의 함수인 묶음이 동형사상이다.

(iv) 영공간의 차원은 $0$이다.

**(3)의 증명.** $f : V \to V'|^{Q}$가 동형사상이라 하자. $i \in Q_0 - Q'_0$이면 $V_i \cong \{0\}$이므로 $V_i$는 영공간이다. $a \in Q_1 - Q'_1$이면 $f_{\mathsf{t}(a)} \circ V_a = (V'|^{Q})_a \circ f_{\mathsf{s}(a)} = 0$이고 $f_{\mathsf{t}(a)}$가 단사이므로 $V_a = 0$이다. 거꾸로 두 조건이 성립하면, $Q'_0$에서 항등함수이고 다른 꼭짓점에서 영공간 사이의 함수인 묶음 $V \to (V|_{Q'})|^{Q}$는 $a \in Q'_1$에서 맞물리고, $a \in Q_1 - Q'_1$에서는 두 표현의 사상이 모두 영사상이므로 맞물린다. 이것은 동형사상이다. $\operatorname{supp} V \subseteq S$이고 $a$가 $Q[S]$의 화살표가 아니면 $a$의 한 끝이 $S$에 속하지 않아 그 끝의 공간이 영공간이므로 $V_a = 0$이다. 따라서 $Q' = Q[S]$에 앞의 것을 쓸 수 있다.

**(4)의 증명.** (i) $U = V^{[S]}$라 하고 $a \in Q_1$이라 하자. $\mathsf{s}(a) \notin S$이면 $V_a(U_{\mathsf{s}(a)}) = \{0\}$이다. $\mathsf{s}(a), \mathsf{t}(a) \in S$이면 $U_{\mathsf{t}(a)} = V_{\mathsf{t}(a)}$이다. $\mathsf{s}(a) \in S$, $\mathsf{t}(a) \notin S$이면 가정에 의해 $V_a = 0$이다. 어느 경우에나 $V_a(U_{\mathsf{s}(a)}) \subseteq U_{\mathsf{t}(a)}$이다. 가정은 $S$를 $Q_0 - S$로 바꾸어도 같으므로 $V^{[Q_0 - S]}$도 부분표현이다. 꼭짓점마다 두 부분공간 가운데 하나는 $V_i$이고 다른 하나는 $\{0\}$이므로 $V_i$는 이 둘의 내부 직합이다.

(ii) [[quiver|퀴버]]의 (3)의 (i)에 의해 모든 화살표는 양 끝이 한 $C_k$에 속하므로 $S = C_k$는 (i)의 가정을 만족하고 $V^{[C_k]}$는 부분표현이다. 꼭짓점 $i$는 정확히 한 $C_k$에 속하므로 $V^{[C_1]}_i, \dots, V^{[C_m]}_i$ 가운데 하나는 $V_i$이고 나머지는 $\{0\}$이다. 따라서 내부 직합이다. $\operatorname{supp} V^{[C_k]} \subseteq C_k$이므로 (3)에 의해 $V^{[C_k]} \cong (V^{[C_k]}|_{Q[C_k]})|^{Q} = (V|_{Q[C_k]})|^{Q}$이다. $V \cong W$이면 동형사상의 성분을 $C_k$에서만 본 것이 $V|_{Q[C_k]} \cong W|_{Q[C_k]}$를 준다. 거꾸로 모든 $k$에서 동형이면 (2)의 (i)에 의해 $V^{[C_k]} \cong W^{[C_k]}$이고, [[direct-sum-of-quiver-representations|퀴버의 표현의 직합]]의 (2)의 (i)과 (1)의 (iii)에 의해 $V \cong \bigoplus_{k=1}^{m} V^{[C_k]} \cong \bigoplus_{k=1}^{m} W^{[C_k]} \cong W$이다.

(iii) $T = \operatorname{supp} V$라 하자. 퀴버의 (3)의 (ii)를 $Q[T]$에 쓰면, 공집합도 $T$도 아닌 $T$의 부분집합 $S$로서 한 끝은 $S$에, 다른 끝은 $T - S$에 속하는 $Q[T]$의 화살표가 없는 것이 있다. $a \in Q_1$의 양 끝 가운데 정확히 하나가 $S$에 속한다고 하자. 다른 끝이 $T$에 속하면 $a$는 $Q[T]$의 화살표이고 다른 끝은 $T - S$에 속하므로 모순이다. 따라서 다른 끝은 $T$에 속하지 않고 그 끝의 공간이 영공간이므로 $V_a = 0$이다. (i)에 의해 $V$는 $V^{[S]}$, $V^{[Q_0 - S]}$의 내부 직합이다. $S \ne \emptyset$이고 $S \subseteq T$이므로 $V^{[S]}$는 영표현이 아니고, $T - S \ne \emptyset$이므로 $V^{[Q_0 - S]}$도 영표현이 아니다.
:::

## 예시와 반례

:::example[한 꼭짓점의 표현은 늘린 표현]
꼭짓점 $i$ 하나로 이루어지고 화살표가 없는 부분 퀴버의 표현 $F$를 영으로 늘린 것이 $\mathsf{S}_i$입니다. $i$에 고리가 있을 때 $Q[\{i\}]$는 그 고리를 갖습니다. $Q[\{i\}]$의 표현 가운데 $F$ 위에서 고리가 $0$이 아닌 스칼라 $\lambda$의 곱인 것을 늘리면 차원벡터가 $e_i$이고 $\mathsf{S}_i$와 동형이 아닌 표현을 얻습니다.
:::

:::example[가운데가 빈 표현]
$1 \to 2 \to 3$의 표현 $V$에서 $V_2 = \{0\}$이면 받침은 $\{1, 3\}$에 포함되고, $\{1, 3\}$ 사이에는 화살표가 없습니다. (4)의 (i)에서 $S = \{1\}$로 두면 $V$는 $1$에만 놓인 조각과 $3$에만 놓인 조각의 내부 직합입니다. 유한차원이면 $\mathsf{S}_1$과 동형인 것 $\dim_F V_1$개와 $\mathsf{S}_3$과 동형인 것 $\dim_F V_3$개로 나뉩니다.
:::

:::counterexample[받침이 부분 퀴버에 들어가도 화살표를 잊으면 돌아오지 못한다]
$Q$가 $a : 1 \to 2$이고 $Q'$이 꼭짓점은 $1, 2$이고 화살표가 없는 부분 퀴버라 합시다. $V_1 = V_2 = F$, $V_a = i_F$이면 $\operatorname{supp} V \subseteq Q'_0$이지만 $(V|_{Q'})|^{Q} \cong \mathsf{S}_1 \oplus \mathsf{S}_2$이고 이것은 $V$와 동형이 아닙니다. (3)에서 $a \in Q_1 - Q'_1$에 관한 조건을 뺄 수 없습니다.
:::

:::counterexample[받침이 연결되어도 나뉠 수 있다]
$1 \to 2$의 표현 $\mathsf{S}_1 \oplus \mathsf{S}_2$는 받침이 $\{1, 2\}$이고 $Q[\{1, 2\}] = Q$는 연결 퀴버입니다. 그런데도 이 표현은 나뉩니다. (4)의 (iii)의 역은 거짓입니다. 받침이 연결되었다는 것은 나뉘지 않기 위한 필요조건일 뿐입니다.
:::

## 확인 질문

:::check[늘린 표현 사이의 사상이 새로 생기지 않는 까닭은 무엇일까요?]
부분 퀴버에 없는 꼭짓점에서는 두 표현의 공간이 모두 영공간이어서 성분이 하나뿐이고, 부분 퀴버의 꼭짓점에서의 성분은 이미 $Q'$의 화살표와 맞물립니다. 부분 퀴버에 없는 화살표에서는 두 표현 모두 영사상이므로 조건이 더해지지도 않습니다.
:::

:::check[Q 의 두 표현을 부분 퀴버로 제한한 것이 동형이면 처음의 두 표현도 동형일까요?]
그렇지 않을 수 있습니다. 제한하면 부분 퀴버 밖의 공간과 사상을 잊습니다. $1 \to 2$의 표현 $V_a = i_F$와 $\mathsf{S}_1$은 꼭짓점 $1$로 제한하면 같지만 동형이 아닙니다. 연결 성분 하나가 아니라 모든 연결 성분에서 동형이어야 (4)의 (ii)를 쓸 수 있습니다.
:::
