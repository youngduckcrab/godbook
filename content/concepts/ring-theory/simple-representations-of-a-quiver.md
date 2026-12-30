---
title: 퀴버의 단순표현
title_en: Simple Representations of a Quiver
aliases: [단순표현, 멱영표현, 표현의 길이, 표현의 중복도, simple representation, irreducible representation of a quiver, nilpotent representation]
kind: theorem
field: ring-theory
msc: ["16G20"]
level: undergrad
summary: 부분표현이 0과 자기 자신뿐인 영이 아닌 표현이 단순표현이다. 꼭짓점 하나에만 1차원 공간을 놓은 표현은 단순표현이고, 비순환 퀴버의 단순표현은 이것뿐이다. 긴 경로가 모두 0인 유한차원 표현의 길이는 꼭짓점의 차원의 합이고 중복도는 꼭짓점의 차원이다. 방향 있는 순환이 있으면 다른 단순표현이 있고, 고리 하나의 단순표현은 모닉 기약 다항식과 하나씩 맞는다.
requires: [field, principal-ideal-domain, irreducible-polynomial, irreducible-polynomial-and-maximal-ideal, basis-of-quotient-of-polynomial-ring, module-of-a-linear-map, homomorphism-of-left-modules, composition-series-of-a-left-module, simple-left-module, quiver, representation-of-a-quiver, subrepresentation-and-quotient-representation, path-in-a-quiver, path-algebra, representations-as-modules-over-the-path-algebra, path-algebra-examples]
sources:
  - ref: krause-quivers-reflection-functors
    loc: "1.6 Simple representations, p.3–4, Lemma 1.6.1, Example 1.6.2, p.4; 6.3, p.20–21; 11.1, p.36"
    checked: original
    note: "단순표현의 정의와 S(i), 비순환이면 단순표현이 어떤 S(i) 와 동형이고 그 i 가 하나뿐이라는 것, 방향 있는 순환이 있으면 단순표현이 더 있다는 것이 여기에 있다. 출처는 뒤의 둘을 Lemma 1.6.1 뒤의 글에서 짧게 적는다. Example 1.6.2 는 고리 퀴버의 유한차원 단순표현이 모닉 기약 다항식으로 매개된다는 것을 동반행렬 꼴의 사상으로 적고 증명은 적지 않는다. 이 항목의 (4)의 (ii)는 다항식환의 몫으로 적는다. 6.3 은 부분표현의 열로 표현의 길이를 정하고 그것이 꼭짓점의 차원의 합과 같다고 적는다. (3)의 (ii)는 이것을 멱영표현에 대해 적은 것이다. 11.1 은 방향 있는 순환이 있으면 화살표의 상의 합이 전체인 단순표현이 있다고 증명 없이 적고, (4)의 (i)은 이런 단순표현이 있음을 증명한다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Problem 2.23, p.30; Problem 5.39 (a), p.96–97"
    checked: original
    note: "Problem 2.23 은 방향 있는 순환이 없는 퀴버의 경로 대수의 기약표현을 모두 찾으라는 문제이다. 같은 문제의 나머지는 그들 사이의 Ext¹ 과 2차원 표현의 분류이고 이 항목은 다루지 않는다. 풀이는 없다. Problem 5.39 (a)는 복소수체 위에서, 길이 2 인 순환 퀴버의 한 화살표에 조르당 블록을, 다른 화살표에 항등사상을 놓은 표현을 든다. 예시 '두 점을 도는 순환'은 블록의 크기가 1 인 경우이고, 그것이 단순표현인지와 길이를 본다."
proof: full
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 거짓이던 직관 문장 하나와 너무 넓던 단원 글의 문장들을 좁혔다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q$는 [[quiver|퀴버]]이다. 표현, 영표현, $\mathsf{S}_i$는 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것, 부분표현과 몫표현은 [[subrepresentation-and-quotient-representation|퀴버의 부분표현과 몫표현]]의 것, 경로 $p$가 주는 사상 $V_p$, 방향 있는 순환, 비순환 퀴버는 [[path-in-a-quiver|퀴버의 경로]]의 것이다. [[path-algebra|경로 대수]] $FQ$ 위의 왼쪽 가군 $\mathsf{M}(V)$는 [[representations-as-modules-over-the-path-algebra|표현은 경로 대수의 가군이다]]의 것이고, 단순가군, 조성열, 유한 길이, 길이, 중복도는 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 것이다.

**단순표현.** 영표현이 아닌 표현 $V$의 부분표현이 $0$과 $V$뿐일 때 $V$를 **단순표현**(simple representation)이라 한다.

**길이와 중복도.** $V$가 유한차원 표현이고 $S$가 단순표현일 때, $\mathsf{M}(V)$의 길이를 $V$의 **길이**라 하고 $\operatorname{len} V$로, $\mathsf{M}(V)$에서 $\mathsf{M}(S)$의 중복도를 $V$에서 $S$의 **중복도**라 하고 $[V : S]$로 쓴다. 아래 (1)에 의해 $\mathsf{M}(S)$는 단순가군이다.

**멱영표현.** 유한차원 표현 $V$에 대하여, 길이가 $N$ 이상인 모든 경로 $p$에서 $V_p$가 영사상인 정수 $N \ge 0$이 있을 때 $V$를 **멱영표현**(nilpotent representation)이라 한다.

다음이 성립한다. $i, j \in Q_0$이다.

1. (단순표현과 단순가군)
   - (i) 표현 $V$가 단순표현인 것은 정확히 $\mathsf{M}(V)$가 단순가군일 때이다. 단순표현과 동형인 표현은 단순표현이다.
   - (ii) $\mathsf{S}_i$는 단순표현이고, $i \ne j$이면 $\mathsf{S}_i$와 $\mathsf{S}_j$는 동형이 아니다.
   - (iii) $V$가 유한차원 표현이면, $0 = V^{(0)} \subseteq V^{(1)} \subseteq \cdots \subseteq V^{(m)} = V$이고 $1 \le k \le m$인 모든 $k$에서 $V^{(k)}/V^{(k-1)}$이 단순표현인 부분표현의 열이 있다. 이런 열에서 언제나 $m = \operatorname{len} V$이고, 단순표현 $S$마다 $V^{(k)}/V^{(k-1)} \cong S$인 $k$의 개수는 $[V : S]$이다.
2. (비순환 퀴버) $Q$가 비순환 퀴버이면, 모든 단순표현은 정확히 하나의 $i$에 대한 $\mathsf{S}_i$와 동형이다. 여기서 단순표현이 유한차원이라고 미리 가정하지 않는다.
3. (멱영표현)
   - (i) $Q$가 비순환 퀴버이면 모든 유한차원 표현은 멱영표현이다.
   - (ii) $V$가 멱영표현이면 $\operatorname{len} V = \sum_{i \in Q_0} \dim_F V_i$이고, 모든 $i$에서 $[V : \mathsf{S}_i] = \dim_F V_i$이며, 어느 $\mathsf{S}_i$와도 동형이 아닌 단순표현 $S$에서 $[V : S] = 0$이다.
   - (iii) 유한차원 표현 $V$가 멱영표현인 것은 정확히 $\operatorname{len} V = \sum_{i \in Q_0} \dim_F V_i$이고 모든 $i$에서 $[V : \mathsf{S}_i] = \dim_F V_i$일 때이다.
4. (방향 있는 순환이 있을 때)
   - (i) $Q$가 비순환 퀴버가 아니면, 유한차원이면서 어느 $\mathsf{S}_i$와도 동형이 아닌 단순표현이 있다. 따라서 $Q$가 비순환 퀴버인 것은 정확히 모든 단순표현이 어떤 $\mathsf{S}_i$와 동형일 때이다.
   - (ii) $Q$가 화살표가 $a$인 고리 퀴버라 하자. 모닉 [[irreducible-polynomial|기약 다항식]] $f \in F[X]$마다 $V_1 = F[X]/fF[X]$이고 $V_a$가 $X$를 곱하는 사상인 표현을 $V^{(f)}$로 쓰자. $V^{(f)}$는 차원이 $\deg f$인 단순표현이고, 모든 단순표현은 정확히 하나의 모닉 기약 다항식 $f$에 대한 $V^{(f)}$와 동형이다. $\mathsf{S}_1 \cong V^{(X)}$이다.
:::

:::english
$F$ is a field and $Q$ is a quiver. Representations, the zero representation and $\mathsf{S}_i$; subrepresentations and quotients; and the map $V_p$ given by a path $p$, oriented cycles and acyclic quivers are as in the items on them. The left module $\mathsf{M}(V)$ over the path algebra $FQ$ is as in the item on representations as modules over the path algebra, and simple modules, composition series, finite length, length and multiplicity are as in the item on composition series of left modules.

**Simple representations.** A representation $V$ that is not the zero representation is called a **simple representation** when its only subrepresentations are $0$ and $V$.

**Length and multiplicity.** For a finite-dimensional representation $V$ and a simple representation $S$, the length of $\mathsf{M}(V)$ is called the **length** of $V$, written $\operatorname{len} V$, and the multiplicity of $\mathsf{M}(S)$ in $\mathsf{M}(V)$ is called the **multiplicity** of $S$ in $V$, written $[V : S]$. By (1) below, $\mathsf{M}(S)$ is a simple module.

**Nilpotent representations.** A finite-dimensional representation $V$ is called a **nilpotent representation** when there is an integer $N \ge 0$ such that $V_p$ is the zero map for every path $p$ of length at least $N$.

The following hold. Here $i, j \in Q_0$.

1. (Simple representations and simple modules)
   - (i) A representation $V$ is simple if and only if $\mathsf{M}(V)$ is a simple module. A representation isomorphic to a simple representation is simple.
   - (ii) $\mathsf{S}_i$ is a simple representation, and $\mathsf{S}_i$ and $\mathsf{S}_j$ are not isomorphic if $i \ne j$.
   - (iii) If $V$ is a finite-dimensional representation, there is a list of subrepresentations $0 = V^{(0)} \subseteq V^{(1)} \subseteq \cdots \subseteq V^{(m)} = V$ such that $V^{(k)}/V^{(k-1)}$ is simple for all $k$ with $1 \le k \le m$. For every such list $m = \operatorname{len} V$, and for each simple representation $S$ the number of $k$ with $V^{(k)}/V^{(k-1)} \cong S$ is $[V : S]$.
2. (Acyclic quivers) If $Q$ is acyclic, every simple representation is isomorphic to $\mathsf{S}_i$ for exactly one $i$. It is not assumed in advance that the simple representation is finite-dimensional.
3. (Nilpotent representations)
   - (i) If $Q$ is acyclic, every finite-dimensional representation is nilpotent.
   - (ii) If $V$ is nilpotent, then $\operatorname{len} V = \sum_{i \in Q_0} \dim_F V_i$, $[V : \mathsf{S}_i] = \dim_F V_i$ for all $i$, and $[V : S] = 0$ for every simple representation $S$ not isomorphic to any $\mathsf{S}_i$.
   - (iii) A finite-dimensional representation $V$ is nilpotent if and only if $\operatorname{len} V = \sum_{i \in Q_0} \dim_F V_i$ and $[V : \mathsf{S}_i] = \dim_F V_i$ for all $i$.
4. (When there is an oriented cycle)
   - (i) If $Q$ is not acyclic, there is a finite-dimensional simple representation not isomorphic to any $\mathsf{S}_i$. Hence $Q$ is acyclic if and only if every simple representation is isomorphic to some $\mathsf{S}_i$.
   - (ii) Let $Q$ be the loop quiver with arrow $a$. For each monic irreducible polynomial $f \in F[X]$, write $V^{(f)}$ for the representation with $V_1 = F[X]/fF[X]$ in which $V_a$ is multiplication by $X$. $V^{(f)}$ is a simple representation of dimension $\deg f$, and every simple representation is isomorphic to $V^{(f)}$ for exactly one monic irreducible polynomial $f$. We have $\mathsf{S}_1 \cong V^{(X)}$.
:::

## 직관

단순표현은 더 작은 표현을 안에 품지 않은 표현입니다. 비순환 퀴버에서는 화살표를 따라가는 일이 언젠가 끝납니다. 영이 아닌 표현에서 $0$이 아닌 벡터를 하나 잡고 화살표를 따라 $0$이 되기 직전까지 밀고 가면, 어느 화살표로도 더 갈 곳이 없는 벡터가 남습니다. 그 벡터 하나가 꼭짓점 하나짜리 부분표현을 만듭니다. 그래서 단순표현은 $\mathsf{S}_i$뿐입니다.

이 논법은 퀴버의 모양보다 표현의 성질을 씁니다. 순환이 있는 퀴버라도 긴 경로가 모두 $0$인 표현이면 같은 일을 할 수 있습니다. 그런 표현은 꼭짓점의 차원만큼 $\mathsf{S}_i$를 쌓아 만든 것이고, 길이는 차원의 합입니다.

순환을 따라 도는 동안 $0$이 되지 않는 벡터가 있으면 이야기가 다릅니다. 같은 꼭짓점을 두 번 지나지 않는 순환을 하나 잡아 그 점마다 $1$차원 공간을 놓고 순환의 화살표를 모두 항등함수로 두면, 어느 점에서 시작해도 모든 점을 지나므로 더 작은 부분표현이 $0$뿐입니다. 고리 하나에서는 단순표현이 모닉 기약 다항식마다 하나씩 있습니다. 체가 대수적으로 닫혀 있으면 기약 다항식이 일차식뿐이므로 단순표현은 수 하나를 곱하는 $1$차원 표현뿐이고, 그 수가 $0$인 것이 $\mathsf{S}_1$입니다.

길이와 차원의 합이 같다는 것은 유한차원 표현이라고 언제나 성립하지는 않습니다. 차원의 합은 언제나 길이 이상입니다.

## 증명

:::idea
부분표현과 부분가군의 대응으로 가군의 정리를 옮긴다. 비순환이거나 멱영인 표현에서는, 화살표를 따라가면 $0$이 되는 $0$이 아닌 벡터를 찾아 $\mathsf{S}_i$와 동형인 부분표현을 만든다. 순환이 있으면 가장 짧은 순환 위에 $1$차원 공간을 놓고 화살표를 모두 항등함수로 둔다.
:::

:::hint
비순환 퀴버의 꼭짓점을 모든 화살표의 끝점이 시작점보다 앞에 오게 늘어놓는다. $V_i \ne \{0\}$인 맨 앞의 $i$에서 나가는 화살표의 사상은 무엇인가?
:::

:::hint
멱영표현에서 $V_p$가 영사상이 아닌 가장 긴 경로 $p$를 잡고 $V_p$의 상을 본다.
:::

:::hint
(4)의 (i)에서 가장 짧은 방향 있는 순환은 같은 꼭짓점을 두 번 지나지 않는다.
:::

:::proof
**(1)의 (i).** [[representations-as-modules-over-the-path-algebra|표현은 경로 대수의 가군이다]]의 (4)의 (iii)에 의해 $V$가 영표현인 것과 $\mathsf{M}(V)$가 영가군인 것은 같고, (5)의 (i)에 의해 $V$의 부분표현과 $\mathsf{M}(V)$의 부분가군은 하나씩 맞으며 $0$과 $V$가 $\{0\}$과 $\mathsf{M}(V)$에 맞는다. 따라서 앞의 문장이 성립한다. $V \cong W$이면 $\mathsf{M}(V) \cong \mathsf{M}(W)$이고 단순가군과 동형인 가군은 단순가군이므로 뒤의 문장도 성립한다.

**(1)의 (ii).** $\mathsf{M}(\mathsf{S}_i)$는 $F$ 위에서 $1$차원이므로 그 부분가군은 부분공간으로서 $\{0\}$과 전체뿐이다. 동형이 아닌 것은 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 (6)의 (i)이다.

**(1)의 (iii).** 표현은 경로 대수의 가군이다의 (6)의 (i)에 의해 $\mathsf{M}(V)$는 유한 길이이므로 조성열을 갖는다. 같은 항목의 (5)의 (i), (ii)와 이 항목의 (i)에 의해, 부분표현의 열 $V^{(0)}, \dots, V^{(m)}$이 말한 조건을 만족하는 것은 $\mathsf{M}(V^{(0)}), \dots, \mathsf{M}(V^{(m)})$이 $\mathsf{M}(V)$의 조성열인 것과 같고, $\mathsf{M}(V)$의 조성열은 모두 이런 꼴이다. $V^{(k)}/V^{(k-1)} \cong S$인 것은 $\mathsf{M}(V^{(k)})/\mathsf{M}(V^{(k-1)}) \cong \mathsf{M}(S)$인 것과 같으므로, 길이와 개수에 관한 문장은 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 (2)이다.

**(2).** $V$가 단순표현이라 하자. [[path-in-a-quiver|퀴버의 경로]]의 (3)의 (iv)의 나열, 곧 모든 화살표의 끝점이 시작점보다 앞에 오는 $Q_0$의 나열을 잡는다. $V$는 영표현이 아니므로 $V_i \ne \{0\}$인 꼭짓점이 있고, 그 가운데 나열에서 맨 앞에 오는 것을 $i$라 하자. $\mathsf{s}(a) = i$인 화살표 $a$의 끝점은 $i$보다 앞에 오므로 $V_{\mathsf{t}(a)} = \{0\}$이고 $V_a$는 영사상이다. $u \in V_i$, $u \ne 0$을 하나 잡으면, [[subrepresentation-and-quotient-representation|퀴버의 부분표현과 몫표현]]의 (6)의 (i)에 의해 $i$에서 $Fu$이고 다른 꼭짓점에서 $\{0\}$인 묶음은 $\mathsf{S}_i$와 동형인 부분표현이다. 이것은 $0$이 아니므로 $V$와 같다. 따라서 $V \cong \mathsf{S}_i$이다. $i$가 하나뿐인 것은 (1)의 (ii)이다.

**(3)의 (i).** 퀴버의 경로의 (3)에 의해 비순환 퀴버의 모든 경로의 길이는 $|Q_0| - 1$ 이하이므로 $N = |Q_0|$이면 된다. 길이가 $N$ 이상인 경로가 없기 때문이다.

**(3)의 (ii).** $d = \sum_{i \in Q_0} \dim_F V_i$에 대한 귀납법이다. $d = 0$이면 $V$는 영표현이고 길이와 모든 중복도가 $0$이다. $d \ge 1$이라 하고, $N$을 길이가 $N$ 이상인 모든 경로 $p$에서 $V_p$가 영사상인 정수라 하자. $V_i \ne \{0\}$인 $i$에서 $V_{\varepsilon_i}$는 영사상이 아니므로 $V_p$가 영사상이 아닌 경로가 있고, 그런 경로의 길이는 모두 $N$보다 작다. 그 가운데 길이가 가장 긴 것을 $p$, $j = \mathsf{t}(p)$라 하고, $u = V_p(w) \ne 0$인 $w \in V_{\mathsf{s}(p)}$를 잡는다. $\mathsf{s}(a) = j$인 화살표 $a$마다 $ap$는 $p$보다 긴 경로이므로 $V_a u = V_{ap}(w) = 0$이다. 퀴버의 부분표현과 몫표현의 (6)의 (i)에 의해, $j$에서 $Fu$이고 다른 꼭짓점에서 $\{0\}$인 $V$의 부분표현 $U$는 $\mathsf{S}_j$와 동형이다. $V/U$에서 경로 $q$가 주는 사상은 $x + U_{\mathsf{s}(q)}$를 $V_q(x) + U_{\mathsf{t}(q)}$로 보내므로 $V/U$도 멱영표현이고, 그 차원의 합은 $d - 1$이다. $\mathsf{M}(V)/\mathsf{M}(U) \cong \mathsf{M}(V/U)$이므로 조성열 항목의 (3)의 (i)과 (2)의 (i)에 의해
$$
\begin{aligned}
\operatorname{len} V &= 1 + \operatorname{len} V/U, \\
[V : S] &= [\mathsf{S}_j : S] + [V/U : S]
\end{aligned}
$$
이다. 여기서 $[\mathsf{S}_j : S]$는 $S \cong \mathsf{S}_j$이면 $1$이고 아니면 $0$이다. 귀납 가정에서 $\operatorname{len} V/U = d - 1$이고, $[V/U : \mathsf{S}_i]$는 $i = j$이면 $\dim_F V_j - 1$, $i \ne j$이면 $\dim_F V_i$이며, 어느 $\mathsf{S}_i$와도 동형이 아닌 $S$에서 $[V/U : S] = 0$이다. 더하면 원하는 식이 나온다.

**(3)의 (iii).** 한쪽은 (ii)이다. $V$가 유한차원이고 두 식이 성립한다고 하자. $m = \operatorname{len} V$로 두고 (1)의 (iii)의 열 $V^{(0)}, \dots, V^{(m)}$을 잡는다. $V^{(k)}/V^{(k-1)}$이 $\mathsf{S}_i$와 동형인 $k$의 개수를 모든 $i$에 대하여 더하면 $\sum_{i \in Q_0} \dim_F V_i = m$이므로, 모든 $k$에서 $V^{(k)}/V^{(k-1)}$은 어떤 $\mathsf{S}_i$와 동형이다. $\mathsf{S}_i$에서는 모든 화살표가 영사상이므로, 모든 화살표 $a$와 $k \ge 1$에서 $V_a(V^{(k)}_{\mathsf{s}(a)}) \subseteq V^{(k-1)}_{\mathsf{t}(a)}$이다. 따라서 길이가 $m$ 이상인 경로 $p$에서 처음 $m$개의 화살표를 지난 뒤의 상은 $V^{(0)} = 0$에 들고, $V_p$는 영사상이다. 곧 $V$는 멱영표현이다.

**(4)의 (i).** $Q$의 방향 있는 순환 가운데 길이가 가장 짧은 것을 $a_m \cdots a_1$($m \ge 1$)이라 하고 $j_r = \mathsf{s}(a_r)$라 하자. $1 \le r < s \le m$이고 $j_r = j_s$이면 $a_{s-1} \cdots a_r$은 $j_r$에서 $j_r$로 가는 길이 $s - r < m$인 방향 있는 순환이 되어 모순이다. 따라서 $j_1, \dots, j_m$은 서로 다르고, 화살표 $a_1, \dots, a_m$도 서로 다르다. $V$를 $j_1, \dots, j_m$에서 $F$, 다른 꼭짓점에서 $\{0\}$이고, $a_1, \dots, a_m$에서 $F$의 항등함수, 다른 화살표에서 영사상인 표현이라 하자. $r < m$이면 $\mathsf{t}(a_r) = j_{r+1}$이고 $\mathsf{t}(a_m) = j_1$이므로 이것은 표현이다. $U$가 $0$이 아닌 부분표현이면 $U_{j_r} = F$인 $r$이 있다. $V_{a_r}$가 항등함수이므로 다음 꼭짓점에서도 $U$는 $F$이고, 순환을 따라 되풀이하면 모든 $j_1, \dots, j_m$에서 $F$이다. 곧 $U = V$이고 $V$는 단순표현이다. $V_{a_1}$이 영사상이 아니고 $\mathsf{S}_i$에서는 모든 화살표가 영사상이므로, $V$는 어느 $\mathsf{S}_i$와도 동형이 아니다. 뒤의 문장은 이것과 (2)이다.

**(4)의 (ii).** [[path-algebra-examples|경로 대수의 예]]의 (2)의 동형사상 $\Theta : FQ \to F[X]$로 $\mathsf{M}(V)$를 $F[X]$-가군으로 보면 $(V_1)_{V_a}$이다. 전사인 환 준동형으로 스칼라를 제한해도 단순가군인지와 두 가군이 동형인지는 바뀌지 않으므로([[composition-series-of-a-left-module|조성열 항목]]의 (1)의 (iii), [[homomorphism-of-left-modules|왼쪽 가군의 준동형]]의 (7)), 단순 $F[X]$-가군을 구하면 된다. [[module-of-a-linear-map|선형사상이 정하는 가군]]의 (3)에 의해 $V^{(f)}$에 해당하는 가군은 $F[X]/fF[X]$이고, 모든 $F[X]$-가군은 어떤 표현에서 이렇게 나온다.

[[simple-left-module|단순가군]]의 (2)에 의해 단순 $F[X]$-가군은 정확히 $F[X]$의 극대 아이디얼 $L$에 대한 $F[X]/L$과 동형인 것이다. [[principal-ideal-domain|주 아이디얼 정역]]의 (2)에 의해 $L = hF[X]$인 $h$가 있고, [[irreducible-polynomial-and-maximal-ideal|기약 다항식과 극대 아이디얼]]의 (2)에 의해 $L$이 극대 아이디얼인 것은 $h$가 기약인 것과 같다. $h$를 최고차계수로 나눈 모닉 다항식도 기약이고([[irreducible-polynomial|기약 다항식]]의 (3)의 (iii)) 같은 아이디얼을 생성하므로(주 아이디얼 정역의 (3)), 단순 $F[X]$-가군은 정확히 모닉 기약 다항식 $f$에 대한 $F[X]/fF[X]$와 동형인 것이다. $g \in F[X]$가 $F[X]/fF[X]$의 모든 원소를 $0$으로 보내는 것은 $1 + fF[X]$를 $0$으로 보내는 것과 같고, 이것은 $g \in fF[X]$와 같다. 동형인 가군은 소멸 아이디얼이 같으므로(왼쪽 가군의 준동형의 (6)의 (iii)), $F[X]/fF[X] \cong F[X]/f'F[X]$이면 $fF[X] = f'F[X]$이고, 주 아이디얼 정역의 (4)의 (i)에 의해 $f = f'$이다. 차원은 [[basis-of-quotient-of-polynomial-ring|다항식으로 나눈 몫환의 기저]]의 (3)이다. $X$는 모닉 기약 다항식이고 $V^{(X)}$는 $1$차원이며 $X$를 곱하는 사상이 영사상이므로 $\mathsf{S}_1$과 동형이다.
:::

## 예시와 반례

:::example[화살표 하나의 표현을 쌓기]
$a : 1 \to 2$에서 $V_1 = V_2 = F$, $V_a = i_F$이면 $0 \subseteq (\{0\}, F) \subseteq V$가 (1)의 (iii)의 열이고, 차례로 나오는 몫은 $\mathsf{S}_2$와 $\mathsf{S}_1$입니다. $\operatorname{len} V = 2$이고 두 중복도는 $1$입니다. $\mathsf{S}_1 \oplus \mathsf{S}_2$도 길이와 중복도가 같지만 $V$와 동형이 아닙니다. 중복도는 쌓은 조각만 말하고 쌓은 방법은 말하지 않습니다.
:::

:::example[두 점을 도는 순환]
$a : 1 \to 2$, $b : 2 \to 1$에서 $V_1 = V_2 = F$이고 $V_a = i_F$, $V_b$가 $c$를 곱하는 사상인 표현을 봅시다. $c \ne 0$이면 단순표현이고 길이는 $1$입니다. 두 꼭짓점의 차원의 합은 $2$입니다. $c = 0$이면 길이가 $2$ 이상인 경로가 모두 $0$이므로 멱영표현이고 길이는 $2$입니다.
:::

:::counterexample[단순표현의 중복도가 꼭짓점의 차원과 다를 수 있다]
고리 퀴버에서 $V_1 = F$, $V_a = i_F$이면 $V$는 $1$차원이므로 단순표현입니다. $\dim_F V_1 = 1$이지만 $\mathsf{S}_1$에서는 고리가 영사상이므로 $V$는 $\mathsf{S}_1$과 동형이 아니고 $[V : \mathsf{S}_1] = 0$입니다. 이 표현은 긴 경로가 $0$이 되지 않으므로 멱영표현이 아닙니다.
:::

:::counterexample[단순표현의 꼭짓점의 차원이 1 보다 클 수 있다]
$F = \mathbb{R}$이고 $f = X^2 + 1$이면 고리 퀴버의 $V^{(f)}$는 $2$차원 단순표현입니다. $V_a$는 $\mathbb{R}^2$에서 직각으로 도는 회전이고, 회전이 자기 자신으로 보내는 직선이 없습니다.
:::

## 확인 질문

:::check[단순표현이 유한차원인지 미리 알아야 (2)를 쓸 수 있을까요?]
아닙니다. 증명은 $0$이 아닌 벡터 하나만 잡습니다. 비순환 퀴버의 단순표현은 무한차원 공간을 허락해도 $\mathsf{S}_i$와 동형이므로 결과적으로 $1$차원입니다. 고리 퀴버의 단순표현도 (4)의 (ii)에 의해 모두 유한차원입니다.
:::

:::check[길이가 차원의 합과 같기만 하면 멱영표현일까요?]
아닙니다. 고리 퀴버에서 $V_1 = F$, $V_a = i_F$이면 길이도 차원도 $1$이지만 멱영표현이 아닙니다. (3)의 (iii)은 중복도의 조건까지 함께 요구합니다.
:::
