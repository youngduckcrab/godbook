---
title: 반사 함자
title_en: Reflection Functors
aliases: [퀴버의 반사 함자, 베른시테인–겔판트–포노마레프 반사 함자, 싱크에서의 반사 함자, 소스에서의 반사 함자, reflection functor, BGP reflection functor, reflection functors for quivers]
kind: theorem
field: ring-theory
msc: ["16G20"]
level: undergrad
summary: 퀴버의 싱크에 놓인 공간을 들어오는 사상을 모두 더한 사상의 핵으로 바꾸면, 그 꼭짓점의 화살표를 모두 뒤집은 퀴버의 표현이 된다. 소스에서는 나가는 사상을 모은 사상의 여핵으로 바꾼다. 이 두 조작은 사상도 옮기고 합성과 직합을 보존하며 서로 쌍대이다. 차원벡터는 꼭짓점의 반사로 옮겨지고, 어긋나는 만큼을 식으로 적을 수 있다.
requires: [field, rank-nullity-over-a-field, sum-over-a-finite-set-in-an-abelian-group, direct-sum-of-left-modules, left-module, homomorphism-of-left-modules, quiver, representation-of-a-quiver, direct-sum-of-quiver-representations, dual-quiver-representation, reflections-on-dimension-vectors]
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "3.3 Reflection functors, (1), (2), p.9; Lemma 3.3.1, Lemma 3.3.2 의 (1), (3), (4), p.10; Theorem 3.3.5, p.10; Lemma 7.4.1, p.24"
    checked: original
    note: "두 함자의 정의는 출처의 것이다. 출처는 함자를 S_i^+, S_i^- 로 쓰고, 싱크로 들어오는 사상을 모은 사상과 소스에서 나가는 사상을 모은 사상을 둘 다 ξ 로 쓴다. Lemma 3.3.1 은 함자라는 것, Lemma 3.3.2 의 (1)은 직합을 보존한다는 것이다. Lemma 3.3.2 의 (3), (4)는 ξ 가 전사이거나 단사일 때의 차원벡터의 식이고, 이 항목의 (3)은 그런 가정 없이 어긋나는 항까지 적는다. 출처는 소스의 함자를 쌍대로 만든다고 적는다. (5)는 그 쌍대를 반대 퀴버의 쌍대표현으로 적은 것이다. Theorem 3.3.5 는 S(i) 가 두 함자로 사라진다고 적는다. (4)와 확인 질문 '영 사상이 아닌 사상이 반사 함자로 영 사상이 될 수 있을까요?'에 나오는 표현이 이것이다. Lemma 7.4.1 은 짧은 완전열에 싱크의 함자를 쓰면 오른쪽 끝에 S(i) 의 복사본들의 직합이 하나 더 붙은 완전열이 된다는 것이고, 반례 '전사인 사상을 전사로 보내지 못하는 경우'가 그 끝 항이 영이 아닌 경우이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Definition 5.26, Definition 5.27, p.90; Proposition 5.31, p.93"
    checked: original
    note: "출처는 같은 두 함자를 F_i^+, F_i^- 로 쓰고 핵과 여핵으로 정의한다. Proposition 5.31 의 증명이 핵의 차원을 세어 차원벡터의 식을 얻는다. (3)의 증명과 같은 계산이다."
  - ref: thomas-coxeter-groups-and-quivers
    loc: "3 Reflection functors, p.5–7"
    checked: original
    note: "출처는 싱크의 함자를 핵으로 정의하고 사상을 보내는 규칙을 두 완전열의 그림으로 설명하며, 소스의 함자는 쌍대로 여핵을 써서 정한다. Proposition 3.1 의 (3)은 싱크의 함자가 왼쪽 완전이고 소스의 함자가 오른쪽 완전이라는 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체 위 무작위 표현의 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$는 [[quiver|퀴버]]이며 $i \in Q_0$이다. 표현, 사상, 영표현, 차원벡터, $\mathsf{S}_i$는 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것이고, 직합은 [[direct-sum-of-quiver-representations|퀴버의 표현의 직합]], 쌍대표현 $V^\vee$와 $f^\vee$는 [[dual-quiver-representation|퀴버의 쌍대표현]]의 것이다. 싱크, 소스, $\sigma_iQ$, 반사 $s_i$는 [[reflections-on-dimension-vectors|차원벡터의 반사]]의 것이다. 몫공간은 [[left-module|왼쪽 가군]]의 몫가군을 체 $F$에 쓴 것이다. $V$, $W$, $X$는 $Q$의 표현이고, 따로 말하지 않으면 유한차원이 아니어도 된다.

**들어오는 공간과 나가는 공간.** $\mathsf{t}(a) = i$인 화살표 $a$마다 $x_a \in V_{\mathsf{s}(a)}$를 하나씩 정한 모임 $x = (x_a)$ 전체의 집합을 $V_i^{\mathrm{in}}$으로, $\mathsf{s}(a) = i$인 화살표 $a$마다 $y_a \in V_{\mathsf{t}(a)}$를 하나씩 정한 모임 $y = (y_a)$ 전체의 집합을 $V_i^{\mathrm{out}}$으로 쓴다. 둘 다 화살표마다의 덧셈과 스칼라배로 $F$ 위의 벡터공간이다. 첨자는 꼭짓점이 아니라 화살표이므로 겹화살표는 따로 센다. 해당하는 화살표가 없으면 영공간이다. 선형사상 $\xi_{V,i} : V_i^{\mathrm{in}} \to V_i$와 $\zeta_{V,i} : V_i \to V_i^{\mathrm{out}}$을
$$
\begin{aligned}
\xi_{V,i}(x) &= \sum_{a \in Q_1,\, \mathsf{t}(a) = i} V_a x_a, \\
\zeta_{V,i}(v) &= (V_a v)_{a \in Q_1,\, \mathsf{s}(a) = i}
\end{aligned}
$$
로 정한다. $\mathsf{s}(a) = i$이고 $y \in V_{\mathsf{t}(a)}$일 때, $a$에서 $y$이고 다른 화살표에서 $0$인 $V_i^{\mathrm{out}}$의 원소를 $\iota_a(y)$로 쓴다. $f : V \to W$가 사상이면 $f_i^{\mathrm{in}}(x) = (f_{\mathsf{s}(a)}(x_a))$, $f_i^{\mathrm{out}}(y) = (f_{\mathsf{t}(a)}(y_a))$로 선형사상 $f_i^{\mathrm{in}} : V_i^{\mathrm{in}} \to W_i^{\mathrm{in}}$, $f_i^{\mathrm{out}} : V_i^{\mathrm{out}} \to W_i^{\mathrm{out}}$을 정한다.

**싱크에서의 반사 함자.** $i$가 $Q$의 싱크라 하자. $\sigma_iQ$의 표현 $\mathcal{R}_i^+V$를 다음과 같이 정한다. $j \ne i$이면 $(\mathcal{R}_i^+V)_j = V_j$이고
$$
(\mathcal{R}_i^+V)_i = \operatorname{Ker} \xi_{V,i} \subseteq V_i^{\mathrm{in}}
$$
이다. $Q$에서 $\mathsf{t}(a) \ne i$인 화살표 $a$에서는 $V_a$이다. $Q$에서 $\mathsf{t}(a) = i$인 화살표 $a$는 $\sigma_iQ$에서 $i$에서 $\mathsf{s}(a)$로 가고, 여기에는 $x$를 $x_a$로 보내는 선형사상을 놓는다. 사상 $f : V \to W$에는 $j \ne i$에서 $f_j$이고 $i$에서 $f_i^{\mathrm{in}}$의 제한인 묶음 $\mathcal{R}_i^+f$를 대응시킨다.

**소스에서의 반사 함자.** $i$가 $Q$의 소스라 하자. $\sigma_iQ$의 표현 $\mathcal{R}_i^-V$를 다음과 같이 정한다. $j \ne i$이면 $(\mathcal{R}_i^-V)_j = V_j$이고
$$
(\mathcal{R}_i^-V)_i = V_i^{\mathrm{out}}/\operatorname{Ran} \zeta_{V,i}
$$
이다. $Q$에서 $\mathsf{s}(a) \ne i$인 화살표 $a$에서는 $V_a$이다. $Q$에서 $\mathsf{s}(a) = i$인 화살표 $a$는 $\sigma_iQ$에서 $\mathsf{t}(a)$에서 $i$로 가고, 여기에는 $y$를 $\iota_a(y) + \operatorname{Ran} \zeta_{V,i}$로 보내는 선형사상을 놓는다. 사상 $f : V \to W$에는 $j \ne i$에서 $f_j$이고 $i$에서 $y + \operatorname{Ran} \zeta_{V,i}$를 $f_i^{\mathrm{out}}(y) + \operatorname{Ran} \zeta_{W,i}$로 보내는 묶음 $\mathcal{R}_i^-f$를 대응시킨다.

$\mathcal{R}_i^+$와 $\mathcal{R}_i^-$를 꼭짓점 $i$의 **반사 함자**(reflection functor)라 한다. 표현마다 표현을, 사상마다 사상을 정하는 규칙의 이름이다.

다음이 성립한다. $\mathcal{R}$은, $i$가 싱크이면 $\mathcal{R}_i^+$, $i$가 소스이면 $\mathcal{R}_i^-$이다. $i$에 붙은 화살표가 없으면 둘 가운데 어느 쪽으로 정해도 된다.

1. (사상) $f, f' : V \to W$, $g : W \to X$가 사상이고 $\alpha \in F$라 하자.
   - (i) 모든 꼭짓점 $i$에서 $\xi_{W,i} \circ f_i^{\mathrm{in}} = f_i \circ \xi_{V,i}$이고 $\zeta_{W,i} \circ f_i = f_i^{\mathrm{out}} \circ \zeta_{V,i}$이다.
   - (ii) $\mathcal{R}V$는 $\sigma_iQ$의 표현이고 $\mathcal{R}f : \mathcal{R}V \to \mathcal{R}W$는 사상이다. $\mathcal{R}(1_V) = 1_{\mathcal{R}V}$, $\mathcal{R}(g \circ f) = \mathcal{R}g \circ \mathcal{R}f$이고, $\mathcal{R}(f + f') = \mathcal{R}f + \mathcal{R}f'$, $\mathcal{R}(\alpha f) = \alpha\,\mathcal{R}f$이다. $f$가 동형사상이면 $\mathcal{R}f$도 동형사상이다. 따라서 $V \cong W$이면 $\mathcal{R}V \cong \mathcal{R}W$이다.
2. (직합) $n \ge 0$이고 $V^{(1)}, \dots, V^{(n)}$이 $Q$의 표현의 열이면 $\mathcal{R}\bigl(\bigoplus_{k=1}^{n} V^{(k)}\bigr) \cong \bigoplus_{k=1}^{n} \mathcal{R}V^{(k)}$이다.
3. (차원벡터) $V$가 유한차원 표현이면 $\mathcal{R}V$도 유한차원 표현이다. $i$가 싱크이면
   $$
   \begin{aligned}
   &\underline{\dim}\,\mathcal{R}_i^+V \\
   &= s_i(\underline{\dim}\,V) \\
   &\quad + \dim_F(V_i/\operatorname{Ran} \xi_{V,i})\, e_i
   \end{aligned}
   $$
   이고, $i$가 소스이면
   $$
   \begin{aligned}
   &\underline{\dim}\,\mathcal{R}_i^-V \\
   &= s_i(\underline{\dim}\,V) \\
   &\quad + \dim_F(\operatorname{Ker} \zeta_{V,i})\, e_i
   \end{aligned}
   $$
   이다.
4. (영표현이 되는 경우) $\mathcal{R}V$가 영표현인 것은 정확히 모든 $j \in Q_0 - \{i\}$에서 $V_j$가 영공간일 때이다. 특히 $\mathcal{R}\,\mathsf{S}_i = 0$이다. $i$에 붙은 화살표가 없으면 $\sigma_iQ = Q$이고 $\mathcal{R}V$는 $i$에서 영공간이며 다른 꼭짓점과 모든 화살표에서 $V$와 같다.
5. (쌍대) $V$, $W$가 유한차원 표현이라 하자.
   - (i) $i$가 $Q$의 소스이면 $i$는 $Q^{\mathrm{op}}$의 싱크이고 $\sigma_i(Q^{\mathrm{op}}) = (\sigma_iQ)^{\mathrm{op}}$이다. 동형사상 $\theta_V : \mathcal{R}_i^+(V^\vee) \to (\mathcal{R}_i^-V)^\vee$가 표현 $V$마다 정해져 있어, 모든 사상 $f : V \to W$에서 $\theta_V \circ \mathcal{R}_i^+(f^\vee) = (\mathcal{R}_i^-f)^\vee \circ \theta_W$이다.
   - (ii) $i$가 $Q$의 소스이면 $\mathcal{R}_i^-V \cong (\mathcal{R}_i^+(V^\vee))^\vee$이고, 싱크이면 $\mathcal{R}_i^+V \cong (\mathcal{R}_i^-(V^\vee))^\vee$이다.
   - (iii) $i$가 $Q$의 소스이면 $\zeta_{V,i}$가 단사인 것은 정확히 $\xi_{V^\vee,i}$가 전사일 때이다. $i$가 $Q$의 싱크이면 $\xi_{V,i}$가 전사인 것은 정확히 $\zeta_{V^\vee,i}$가 단사일 때이다.
:::

:::english
$F$ is a field, $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$ is a quiver and $i \in Q_0$. Representations, morphisms, zero representations, dimension vectors and $\mathsf{S}_i$ are those of the item on representations of a quiver; direct sums are those of the item on direct sums of quiver representations; and the dual representation $V^\vee$ and $f^\vee$ are those of the item on dual representations. Sinks, sources, $\sigma_iQ$ and the reflection $s_i$ are those of the item on reflections on dimension vectors. Quotient spaces are the quotient modules of the item on left modules applied to the field $F$. $V$, $W$, $X$ are representations of $Q$, not necessarily finite-dimensional unless stated.

**Incoming and outgoing spaces.** Let $V_i^{\mathrm{in}}$ be the set of all families $x = (x_a)$ choosing an $x_a \in V_{\mathsf{s}(a)}$ for each arrow $a$ with $\mathsf{t}(a) = i$, and let $V_i^{\mathrm{out}}$ be the set of all families $y = (y_a)$ choosing a $y_a \in V_{\mathsf{t}(a)}$ for each arrow $a$ with $\mathsf{s}(a) = i$. Both are vector spaces over $F$ under arrowwise addition and scalar multiplication. The index is the arrow, not the vertex, so parallel arrows are counted separately. If there is no such arrow, the space is a zero space. Define linear maps $\xi_{V,i} : V_i^{\mathrm{in}} \to V_i$ and $\zeta_{V,i} : V_i \to V_i^{\mathrm{out}}$ by
$$
\begin{aligned}
\xi_{V,i}(x) &= \sum_{a \in Q_1,\, \mathsf{t}(a) = i} V_a x_a, \\
\zeta_{V,i}(v) &= (V_a v)_{a \in Q_1,\, \mathsf{s}(a) = i}.
\end{aligned}
$$
For $\mathsf{s}(a) = i$ and $y \in V_{\mathsf{t}(a)}$, write $\iota_a(y)$ for the element of $V_i^{\mathrm{out}}$ that is $y$ at $a$ and $0$ at every other arrow. For a morphism $f : V \to W$, the formulas $f_i^{\mathrm{in}}(x) = (f_{\mathsf{s}(a)}(x_a))$ and $f_i^{\mathrm{out}}(y) = (f_{\mathsf{t}(a)}(y_a))$ define linear maps $f_i^{\mathrm{in}} : V_i^{\mathrm{in}} \to W_i^{\mathrm{in}}$ and $f_i^{\mathrm{out}} : V_i^{\mathrm{out}} \to W_i^{\mathrm{out}}$.

**Reflection functor at a sink.** Let $i$ be a sink of $Q$. Define a representation $\mathcal{R}_i^+V$ of $\sigma_iQ$ as follows. For $j \ne i$, $(\mathcal{R}_i^+V)_j = V_j$, and
$$
(\mathcal{R}_i^+V)_i = \operatorname{Ker} \xi_{V,i} \subseteq V_i^{\mathrm{in}}.
$$
At an arrow $a$ with $\mathsf{t}(a) \ne i$ in $Q$ it is $V_a$. An arrow $a$ with $\mathsf{t}(a) = i$ in $Q$ goes from $i$ to $\mathsf{s}(a)$ in $\sigma_iQ$, and carries the linear map sending $x$ to $x_a$. To a morphism $f : V \to W$ assign the family $\mathcal{R}_i^+f$ that is $f_j$ at $j \ne i$ and the restriction of $f_i^{\mathrm{in}}$ at $i$.

**Reflection functor at a source.** Let $i$ be a source of $Q$. Define a representation $\mathcal{R}_i^-V$ of $\sigma_iQ$ as follows. For $j \ne i$, $(\mathcal{R}_i^-V)_j = V_j$, and
$$
(\mathcal{R}_i^-V)_i = V_i^{\mathrm{out}}/\operatorname{Ran} \zeta_{V,i}.
$$
At an arrow $a$ with $\mathsf{s}(a) \ne i$ in $Q$ it is $V_a$. An arrow $a$ with $\mathsf{s}(a) = i$ in $Q$ goes from $\mathsf{t}(a)$ to $i$ in $\sigma_iQ$, and carries the linear map sending $y$ to $\iota_a(y) + \operatorname{Ran} \zeta_{V,i}$. To a morphism $f : V \to W$ assign the family $\mathcal{R}_i^-f$ that is $f_j$ at $j \ne i$ and sends $y + \operatorname{Ran} \zeta_{V,i}$ to $f_i^{\mathrm{out}}(y) + \operatorname{Ran} \zeta_{W,i}$ at $i$.

$\mathcal{R}_i^+$ and $\mathcal{R}_i^-$ are called the **reflection functors** at the vertex $i$. This is a name for a rule assigning a representation to each representation and a morphism to each morphism.

The following hold. $\mathcal{R}$ denotes $\mathcal{R}_i^+$ if $i$ is a sink and $\mathcal{R}_i^-$ if $i$ is a source. If no arrow is attached to $i$, either choice may be made.

1. (Morphisms) Let $f, f' : V \to W$ and $g : W \to X$ be morphisms and $\alpha \in F$.
   - (i) At every vertex $i$, $\xi_{W,i} \circ f_i^{\mathrm{in}} = f_i \circ \xi_{V,i}$ and $\zeta_{W,i} \circ f_i = f_i^{\mathrm{out}} \circ \zeta_{V,i}$.
   - (ii) $\mathcal{R}V$ is a representation of $\sigma_iQ$ and $\mathcal{R}f : \mathcal{R}V \to \mathcal{R}W$ is a morphism. $\mathcal{R}(1_V) = 1_{\mathcal{R}V}$, $\mathcal{R}(g \circ f) = \mathcal{R}g \circ \mathcal{R}f$, $\mathcal{R}(f + f') = \mathcal{R}f + \mathcal{R}f'$ and $\mathcal{R}(\alpha f) = \alpha\,\mathcal{R}f$. If $f$ is an isomorphism, then so is $\mathcal{R}f$. Hence $V \cong W$ implies $\mathcal{R}V \cong \mathcal{R}W$.
2. (Direct sums) If $n \ge 0$ and $V^{(1)}, \dots, V^{(n)}$ is a sequence of representations of $Q$, then $\mathcal{R}\bigl(\bigoplus_{k=1}^{n} V^{(k)}\bigr) \cong \bigoplus_{k=1}^{n} \mathcal{R}V^{(k)}$.
3. (Dimension vectors) If $V$ is finite-dimensional, then so is $\mathcal{R}V$. If $i$ is a sink, then
   $$
   \begin{aligned}
   &\underline{\dim}\,\mathcal{R}_i^+V \\
   &= s_i(\underline{\dim}\,V) \\
   &\quad + \dim_F(V_i/\operatorname{Ran} \xi_{V,i})\, e_i,
   \end{aligned}
   $$
   and if $i$ is a source, then
   $$
   \begin{aligned}
   &\underline{\dim}\,\mathcal{R}_i^-V \\
   &= s_i(\underline{\dim}\,V) \\
   &\quad + \dim_F(\operatorname{Ker} \zeta_{V,i})\, e_i.
   \end{aligned}
   $$
4. (When the result is zero) $\mathcal{R}V$ is a zero representation exactly when $V_j$ is a zero space for every $j \in Q_0 - \{i\}$. In particular $\mathcal{R}\,\mathsf{S}_i = 0$. If no arrow is attached to $i$, then $\sigma_iQ = Q$, and $\mathcal{R}V$ is a zero space at $i$ and agrees with $V$ at the other vertices and at all arrows.
5. (Duality) Let $V$, $W$ be finite-dimensional representations.
   - (i) If $i$ is a source of $Q$, then $i$ is a sink of $Q^{\mathrm{op}}$ and $\sigma_i(Q^{\mathrm{op}}) = (\sigma_iQ)^{\mathrm{op}}$. For each representation $V$ there is a specified isomorphism $\theta_V : \mathcal{R}_i^+(V^\vee) \to (\mathcal{R}_i^-V)^\vee$ such that $\theta_V \circ \mathcal{R}_i^+(f^\vee) = (\mathcal{R}_i^-f)^\vee \circ \theta_W$ for every morphism $f : V \to W$.
   - (ii) If $i$ is a source of $Q$, then $\mathcal{R}_i^-V \cong (\mathcal{R}_i^+(V^\vee))^\vee$; if $i$ is a sink, then $\mathcal{R}_i^+V \cong (\mathcal{R}_i^-(V^\vee))^\vee$.
   - (iii) If $i$ is a source of $Q$, then $\zeta_{V,i}$ is injective exactly when $\xi_{V^\vee,i}$ is surjective. If $i$ is a sink of $Q$, then $\xi_{V,i}$ is surjective exactly when $\zeta_{V^\vee,i}$ is injective.
:::

## 직관

싱크 $i$로 여러 화살표가 들어온다고 합시다. 화살표마다 하나씩 온 벡터들을 $V_i$에서 더합니다. 이 합이 $0$이 되는 모임, 곧 들어오는 벡터들 사이의 관계식 전체가 $\operatorname{Ker} \xi_{V,i}$입니다. 반사 함자는 $V_i$를 지우고 그 자리에 관계식의 공간을 놓습니다. 관계식은 화살표마다 성분을 하나씩 갖고 있으므로 성분을 읽는 사상이 생기고, 그 방향은 원래 화살표와 반대입니다.

소스에서는 반대로 합니다. $V_i$의 벡터 하나는 나가는 화살표를 따라 여러 곳에 상을 남깁니다. 도착하는 공간들을 모두 모은 뒤, $V_i$의 한 벡터에서 온 상의 모임을 $0$으로 여겨 나눈 것이 새 공간입니다. 두 함자가 지우고 새로 만드는 자리는 한 곳뿐이고, 나머지 자리와 나머지 화살표는 그대로입니다.

차원을 세면 왜 "반사"인지 보입니다. $\xi_{V,i}$가 전사이면 핵의 차원은 들어오는 공간들의 차원의 합에서 $\dim_F V_i$를 뺀 것이고, 이것이 바로 $s_i$의 식입니다. 전사가 아니면 전사가 되지 못한 만큼이 남습니다. (3)의 끝 항이 그것입니다. $V_i$ 안에서 아무 화살표도 닿지 않는 부분은 반사 함자가 기억하지 못합니다.

## 증명

:::idea
(1)의 (i)의 두 등식이 전부이다. 첫째 등식은 핵을 핵으로, 둘째 등식은 상을 상으로 보낸다. 쌍대는 $V_i^{\mathrm{out}}$ 위의 범함수가 화살표마다의 범함수의 모임과 같다는 것에서 나온다.
:::

:::hint
$x \in \operatorname{Ker} \xi_{V,i}$이면 $(f_{\mathsf{s}(a)}(x_a))$도 $\operatorname{Ker} \xi_{W,i}$에 속하는지 계산해 보아라.
:::

:::hint
(5)에서 $V_i^{\mathrm{out}}/\operatorname{Ran} \zeta_{V,i}$ 위의 범함수는 $\operatorname{Ran} \zeta_{V,i}$에서 $0$인 $V_i^{\mathrm{out}}$ 위의 범함수이다.
:::

:::proof
**(1)의 증명.** (i) $x \in V_i^{\mathrm{in}}$이면 $\mathsf{t}(a) = i$인 $a$마다 $W_a(f_{\mathsf{s}(a)}(x_a)) = f_i(V_a x_a)$이고, $f_i$가 선형이므로 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (5)의 (i)에 의해 더하면 $\xi_{W,i}(f_i^{\mathrm{in}}(x)) = f_i(\xi_{V,i}(x))$이다. $v \in V_i$이면 $\mathsf{s}(a) = i$인 $a$마다 $W_a(f_i(v)) = f_{\mathsf{t}(a)}(V_a v)$이므로 $\zeta_{W,i}(f_i(v)) = f_i^{\mathrm{out}}(\zeta_{V,i}(v))$이다.

(ii) 싱크와 소스에는 고리가 없으므로, $i$에 붙은 화살표의 다른 끝은 $i$가 아니고 진술이 정한 사상들의 정의역과 공역은 $\sigma_iQ$의 화살표에 맞는다. 모두 선형이므로 $\mathcal{R}V$는 $\sigma_iQ$의 표현이다.

$i$가 싱크라 하자. (i)에 의해 $f_i^{\mathrm{in}}$은 $\operatorname{Ker} \xi_{V,i}$를 $\operatorname{Ker} \xi_{W,i}$로 보낸다. $\mathsf{t}(a) \ne i$인 화살표에서는 싱크이므로 $\mathsf{s}(a) \ne i$이고, 사상의 조건은 $f$의 것과 같다. $\mathsf{t}(a) = i$인 화살표에서는 $x \in \operatorname{Ker} \xi_{V,i}$에서 $f_i^{\mathrm{in}}(x)$의 $a$-성분이 $f_{\mathsf{s}(a)}(x_a)$라는 것이 사상의 조건이다.

$i$가 소스라 하자. (i)에 의해 $f_i^{\mathrm{out}}$은 $\operatorname{Ran} \zeta_{V,i}$를 $\operatorname{Ran} \zeta_{W,i}$ 안으로 보내므로, [[homomorphism-of-left-modules|왼쪽 가군의 준동형]]의 (3)의 (iii)에 의해 몫공간 사이의 선형사상이 정해진다. $\mathsf{s}(a) \ne i$인 화살표에서는 $\mathsf{t}(a) \ne i$이고 조건은 $f$의 것과 같다. $\mathsf{s}(a) = i$인 화살표에서는 $y \in V_{\mathsf{t}(a)}$에서 $f_i^{\mathrm{out}}(\iota_a(y)) = \iota_a(f_{\mathsf{t}(a)}(y))$라는 것이 사상의 조건이다.

$f_i^{\mathrm{in}}$과 $f_i^{\mathrm{out}}$은 화살표마다 $f$의 성분을 쓴 것이므로 항등, 합성, 합, 스칼라배를 보존하고, 부분공간으로 제한하거나 몫으로 옮겨도 그렇다. $f$가 동형사상이면 $\mathcal{R}(f^{-1})$이 $\mathcal{R}f$의 역이고, [[representation-of-a-quiver|퀴버의 표현과 사상]]의 (2)에 의해 $\mathcal{R}f$는 동형사상이다.

**(2)의 증명.** $X = \bigoplus_{k=1}^{n} V^{(k)}$라 하고 $\iota_k$, $\operatorname{pr}_k$를 그 포함 사상과 사영이라 하자. [[direct-sum-of-quiver-representations|퀴버의 표현의 직합]]의 (1)의 (i)의 관계식에 (1)의 (ii)를 쓰면 $\mathcal{R}\operatorname{pr}_k \circ \mathcal{R}\iota_k = 1$, $l \ne k$이면 $\mathcal{R}\operatorname{pr}_l \circ \mathcal{R}\iota_k = \mathcal{R}(0) = 0$, $\sum_{k=1}^{n} \mathcal{R}\iota_k \circ \mathcal{R}\operatorname{pr}_k = 1_{\mathcal{R}X}$이다. $n = 0$이면 $1_X = 0$이므로 끝의 식은 $1_{\mathcal{R}X} = 0$이다. 그 항목의 (2)의 (iv)에 의해 $\mathcal{R}X \cong \bigoplus_{k=1}^{n} \mathcal{R}V^{(k)}$이다.

**(3)의 증명.** $x = \underline{\dim}\,V$라 하자. $\mathsf{t}(a) = i$인 화살표를 $a_1, \dots, a_p$로 늘어놓으면 $V_i^{\mathrm{in}}$은 $V_{\mathsf{s}(a_1)}, \dots, V_{\mathsf{s}(a_p)}$의 직합과 동형이므로, [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (2)의 (iv)와 (6)에 의해 $V_i^{\mathrm{in}}$은 유한차원이고 차원은 $\sum_{\mathsf{t}(a) = i} x_{\mathsf{s}(a)}$이다. 같은 이유로 $\dim_F V_i^{\mathrm{out}} = \sum_{\mathsf{s}(a) = i} x_{\mathsf{t}(a)}$이다. $j \ne i$에서 $\mathcal{R}V$의 차원은 $x_j = s_i(x)_j$이다.

$i$가 싱크라 하자. [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (2)의 (i)을 $\xi_{V,i}$와 표준 사상 $V_i \to V_i/\operatorname{Ran} \xi_{V,i}$에 쓰면
$$
\begin{aligned}
&\dim_F \operatorname{Ker} \xi_{V,i} \\
&= \dim_F V_i^{\mathrm{in}} - \dim_F \operatorname{Ran} \xi_{V,i} \\
&= \dim_F V_i^{\mathrm{in}} - x_i \\
&\qquad + \dim_F(V_i/\operatorname{Ran} \xi_{V,i})
\end{aligned}
$$
이다. [[reflections-on-dimension-vectors|차원벡터의 반사]]의 (1)에 의해 $\dim_F V_i^{\mathrm{in}} - x_i = s_i(x)_i$이다. $i$가 소스이면 같은 정리에 의해
$$
\begin{aligned}
&\dim_F(V_i^{\mathrm{out}}/\operatorname{Ran} \zeta_{V,i}) \\
&= \dim_F V_i^{\mathrm{out}} - \dim_F \operatorname{Ran} \zeta_{V,i} \\
&= \dim_F V_i^{\mathrm{out}} - x_i \\
&\qquad + \dim_F \operatorname{Ker} \zeta_{V,i}
\end{aligned}
$$
이고 $\dim_F V_i^{\mathrm{out}} - x_i = s_i(x)_i$이다.

**(4)의 증명.** $\mathcal{R}V$가 영표현이면 $j \ne i$에서 $V_j = (\mathcal{R}V)_j$는 영공간이다. 거꾸로 $j \ne i$인 모든 $V_j$가 영공간이라 하자. $i$에 붙은 화살표의 다른 끝은 $i$가 아니므로, $i$가 싱크이면 $V_i^{\mathrm{in}}$이, 소스이면 $V_i^{\mathrm{out}}$이 영공간이고 $(\mathcal{R}V)_i$도 영공간이다. $\mathsf{S}_i$는 이 조건을 만족한다. $i$에 붙은 화살표가 없으면 $V_i^{\mathrm{in}}$과 $V_i^{\mathrm{out}}$이 영공간이므로 $(\mathcal{R}V)_i$는 영공간이고, 나머지는 정의이다.

**(5)의 증명.** (i) $Q^{\mathrm{op}}$에서 나가는 화살표는 $Q$에서 들어오는 화살표이므로 $i$는 $Q^{\mathrm{op}}$의 싱크이다. $Q$에서 $i$에 붙은 화살표를 뒤집고 모든 화살표를 뒤집은 것은, 모든 화살표를 뒤집고 $i$에 붙은 화살표를 뒤집은 것과 같다. $Q^{\mathrm{op}}$의 표현 $V^\vee$에서 $(V^\vee)_i^{\mathrm{in}}$은 $\mathsf{s}(a) = i$인 $Q$의 화살표 $a$마다 $\varphi_a \in V_{\mathsf{t}(a)}^\vee$를 정한 모임 $\varphi = (\varphi_a)$ 전체이다. 모임 $\varphi$에 대하여 $V_i^{\mathrm{out}}$ 위의 범함수
$$
\beta(\varphi)(y) = \sum_{a \in Q_1,\, \mathsf{s}(a) = i} \varphi_a(y_a)
$$
를 두자. $\beta$는 선형이고, $\varphi_a(y) = \beta(\varphi)(\iota_a(y))$이므로 단사이다. $\psi$가 $V_i^{\mathrm{out}}$ 위의 범함수이면 $y = \sum_{\mathsf{s}(a) = i} \iota_a(y_a)$이므로 $\varphi_a = \psi \circ \iota_a$로 두어 $\beta(\varphi) = \psi$이다. 곧 $\beta : (V^\vee)_i^{\mathrm{in}} \to (V_i^{\mathrm{out}})^\vee$는 동형사상이다. $v \in V_i$이면
$$
\begin{aligned}
\xi_{V^\vee,i}(\varphi)(v) &= \sum_{a \in Q_1,\, \mathsf{s}(a) = i} \varphi_a(V_a v) \\
&= \beta(\varphi)(\zeta_{V,i}(v))
\end{aligned}
$$
이다. 이 식을 (A)라 하자. (A)에 의해 $\varphi \in \operatorname{Ker} \xi_{V^\vee,i}$인 것은 정확히 $\beta(\varphi)$가 $\operatorname{Ran} \zeta_{V,i}$에서 $0$일 때이고, 왼쪽 가군의 준동형의 (3)의 (i)에 의해 정확히 $\beta(\varphi)$가 $V_i^{\mathrm{out}}/\operatorname{Ran} \zeta_{V,i}$ 위의 범함수 $\bar\beta(\varphi)$를 정할 때이다. 몫공간 위의 범함수는 모두 이렇게 하나씩 얻어지므로 $\bar\beta : \operatorname{Ker} \xi_{V^\vee,i} \to ((\mathcal{R}_i^-V)_i)^\vee$는 동형사상이다. $j \ne i$에서 항등함수이고 $i$에서 $\bar\beta$인 묶음을 $\theta_V$라 하자.

$\theta_V$가 사상인지는 $\mathsf{s}(a) = i$인 화살표 $a$에서만 보면 된다. $(\sigma_iQ)^{\mathrm{op}}$에서 $a$는 $i$에서 $\mathsf{t}(a)$로 간다. $\varphi \in \operatorname{Ker} \xi_{V^\vee,i}$를 $\mathcal{R}_i^+(V^\vee)$에서 보내면 $\varphi_a$이고, $(\mathcal{R}_i^-V)^\vee$에서 $\bar\beta(\varphi)$를 보내면 $y$에서의 값이 $\beta(\varphi)(\iota_a(y)) = \varphi_a(y)$인 범함수이다. 둘이 같으므로 $\theta_V$는 사상이고 동형사상이다.

$f : V \to W$가 사상이라 하자. $j \ne i$에서 $\theta_V \circ \mathcal{R}_i^+(f^\vee)$와 $(\mathcal{R}_i^-f)^\vee \circ \theta_W$의 성분은 모두 $f_j^\vee$이다. $i$에서 $\varphi \in \operatorname{Ker} \xi_{W^\vee,i}$를 보내면 두 쪽 모두 $y + \operatorname{Ran} \zeta_{V,i}$에서의 값이 $\sum_{\mathsf{s}(a) = i} \varphi_a(f_{\mathsf{t}(a)}(y_a))$인 범함수이다.

(ii) $i$가 $Q$의 소스이면 (i)의 동형사상에 [[dual-quiver-representation|퀴버의 쌍대표현]]의 (1)의 (i)과 (2)를 써서 $\mathcal{R}_i^-V \cong (\mathcal{R}_i^-V)^{\vee\vee} \cong (\mathcal{R}_i^+(V^\vee))^\vee$이다. $i$가 $Q$의 싱크라 하자. $i$는 $Q^{\mathrm{op}}$의 소스이므로 (i)을 퀴버 $Q^{\mathrm{op}}$와 그 표현 $V^\vee$에 쓰면 $\mathcal{R}_i^+(V^{\vee\vee}) \cong (\mathcal{R}_i^-(V^\vee))^\vee$이다. $V \cong V^{\vee\vee}$이므로 (1)의 (ii)에 의해 왼쪽은 $\mathcal{R}_i^+V$와 동형이다.

(iii) $i$가 $Q$의 소스라 하자. $\underline{\dim}\,V^\vee = \underline{\dim}\,V$이고, 차원벡터의 반사의 (2)의 (iv)에 의해 $s_i$는 $Q$와 $Q^{\mathrm{op}}$에서 같다. (i)에 의해 $\mathcal{R}_i^-V$와 $\mathcal{R}_i^+(V^\vee)$의 차원벡터는 같다. (3)의 두 식을 견주면 $\dim_F \operatorname{Ker} \zeta_{V,i} = \dim_F(V_i^\vee/\operatorname{Ran} \xi_{V^\vee,i})$이고, 한쪽이 $0$인 것과 다른 쪽이 $0$인 것이 같다. $i$가 $Q$의 싱크라 하자. 방금 보인 것을 $Q^{\mathrm{op}}$의 표현 $V^\vee$에 쓰면 $\zeta_{V^\vee,i}$가 단사인 것은 정확히 $\xi_{V^{\vee\vee},i}$가 전사일 때이다. 동형사상 $\eta_V : V \to V^{\vee\vee}$에 (1)의 (i)을 쓰면 $\xi_{V^{\vee\vee},i} \circ (\eta_V)_i^{\mathrm{in}} = (\eta_V)_i \circ \xi_{V,i}$이고 $(\eta_V)_i^{\mathrm{in}}$과 $(\eta_V)_i$는 전단사이므로, 이것은 $\xi_{V,i}$가 전사인 것과 같다.
:::

## 예시와 반례

:::example[두 부분공간의 교집합]
$1 \to 3 \leftarrow 2$에서 $U_1$, $U_2$가 벡터공간 $E$의 부분공간이고 $V_1 = U_1$, $V_2 = U_2$, $V_3 = E$, 두 화살표가 포함 함수라 합시다. $3$은 싱크이고 $\operatorname{Ker} \xi_{V,3} = \{(u_1, u_2) : u_1 + u_2 = 0\}$입니다. 이 공간은 $u_1$을 읽으면 $U_1 \cap U_2$와 동형입니다. $\mathcal{R}_3^+V$는 $1 \leftarrow 3 \to 2$의 표현으로 교집합을 두 부분공간에 넣은 것이고, 한쪽은 $u$를 $u$로, 다른 쪽은 $u$를 $-u$로 보냅니다. $\operatorname{Ran} \xi_{V,3} = U_1 + U_2$이므로, $E$가 유한차원이면 (3)의 끝 항에 나오는 수는 $\dim_F E - \dim_F(U_1 + U_2)$입니다.
:::

:::example[겹화살표에서 화살표마다 세기]
크로네커 퀴버 $a, b : 1 \to 2$에서 $V_1 = V_2 = F$, $V_a = i_F$이고 $V_b$가 $c$를 곱하는 사상이라 합시다. $V_2^{\mathrm{in}}$은 $(x_a, x_b)$ 전체이고 $2$차원입니다. $\xi_{V,2}(x_a, x_b) = x_a + cx_b$이므로 핵은 $(-c, 1)$이 생성합니다. $\mathcal{R}_2^+V$는 $2$에서 $1$로 가는 두 화살표의 표현이고, 이 생성원을 기저로 하면 $a$는 $-c$를, $b$는 $1$을 곱합니다. 차원벡터는 $s_2(1, 1) = (1, 2 - 1) = (1, 1)$입니다.
:::

:::counterexample[전사인 사상을 전사로 보내지 못하는 경우]
$1 \to 2$의 표현 $V = (F \to F,\ i_F)$에서 $1$에서만 항등함수인 사상 $f : V \to \mathsf{S}_1$은 전사입니다. $2$는 싱크입니다. $\operatorname{Ker} \xi_{V,2} = \{0\}$이므로 $\mathcal{R}_2^+V$의 차원벡터는 $(1, 0)$이고, $\xi_{\mathsf{S}_1,2} : F \to \{0\}$의 핵은 $F$이므로 $\mathcal{R}_2^+\mathsf{S}_1$의 차원벡터는 $(1, 1)$입니다. $\mathcal{R}_2^+f$는 $2$에서 $\{0\}$에서 $F$로 가므로 전사가 아닙니다.
:::

## 확인 질문

:::check[들어오는 화살표가 없는 싱크에서 반사 함자를 쓰면 무엇이 남을까요?]
그 꼭짓점에 놓인 공간이 지워지고 나머지는 그대로입니다. 더할 벡터가 없으므로 관계식의 공간이 영공간이기 때문입니다. 이런 꼭짓점은 소스이기도 하고, $\mathcal{R}_i^-$를 써도 같은 결과입니다. $s_i(x)_i = -x_i$이고 (3)의 끝 항이 $x_i$이므로 차원의 식도 맞습니다.
:::

:::check[영 사상이 아닌 사상이 반사 함자로 영 사상이 될 수 있을까요?]
그럴 수 있습니다. $i$가 싱크일 때 $\mathsf{S}_i$의 항등사상은 영 사상이 아니지만 $\mathcal{R}_i^+\mathsf{S}_i = 0$이므로 그 상은 영 사상입니다. $\mathcal{R}_i^+f = 0$이면 $j \ne i$인 모든 $f_j$가 영사상이므로, 이런 $f$는 $i$에서만 $0$이 아닐 수 있습니다.
:::
