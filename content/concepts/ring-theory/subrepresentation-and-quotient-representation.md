---
title: 퀴버의 부분표현과 몫표현
title_en: Subrepresentations and Quotient Representations of a Quiver
aliases: [퀴버의 부분표현, 퀴버의 몫표현, 사상의 핵과 상, 사상의 여핵, 표현의 짧은 완전열, 표현의 동형 정리, subrepresentation of a quiver, quotient representation, kernel and image of a morphism, cokernel, short exact sequence of representations]
kind: theorem
field: ring-theory
msc: ["16G20"]
level: undergrad
summary: 부분표현은 꼭짓점마다의 부분공간으로서 화살표를 따라 옮겨도 벗어나지 않는 것이고, 몫표현은 꼭짓점마다의 몫공간이다. 사상의 핵과 상, 동형 정리, 부분표현의 대응, 완전열이 꼭짓점마다의 선형대수에서 따라 나온다. 나가는 화살표가 모두 0 으로 보내는 벡터는 부분표현을 주고, 들어오는 화살표의 상을 모두 담는 부분공간도 부분표현을 준다.
requires: [set, function, field, vector-space-over-a-field, dimension-over-a-field, linear-maps-over-a-field, rank-nullity-over-a-field, basis-extension-over-a-field, modules-vector-spaces-and-abelian-groups, left-module, homomorphism-of-left-modules, quiver, representation-of-a-quiver]
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "1.3 The category of representations, p.2–3; 1.6 의 Lemma 1.6.1, p.4; 6.3, p.20–21; Lemma 9.2.2, p.30; Appendix A. Exact sequences, p.40"
    checked: original
    note: "출처는 부분표현과 사상의 핵을 정의하고 여핵과 상은 같은 방식으로 꼭짓점마다 정한다고 적는다. 여핵이 0 인 것과 전사, 핵이 0 인 것과 단사가 같다는 것도 거기에 있다. 출처의 부분표현의 정의는 이미 표현인 X 가 Y 의 꼭짓점마다의 부분공간이고 화살표의 값이 같다는 것이고, 이 항목은 부분공간의 묶음이 화살표로 닫혀 있다는 것으로 적었다. Lemma 1.6.1 은 X_i 가 0 이 아니고 i 에서 시작하는 모든 화살표가 0 이면 S(i) 가 X 의 부분표현이라는 것이고, (6)의 (i)은 그 화살표들이 V_i 의 부분공간 N 에서만 0 이면 된다는 것으로 적었다. 완전열의 정의는 Appendix A 의 것과 같다. 6.3 은 표현의 길이가 부분표현의 길이와 몫의 길이의 합이고 꼭짓점의 차원의 합과 같다고 적는다. (5)의 (i)은 꼭짓점마다의 차원으로 적은 것이다. Lemma 9.2.2 는 조르당 블록 하나가 주는 고리 퀴버의 표현에서 부분표현이 포함 관계로 한 줄을 이룬다는 것이고, 예시 '고리 퀴버의 부분표현은 불변 부분공간'은 크기가 2 이고 고윳값이 0 인 경우이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Definition 1.35, p.14"
    checked: original
    note: "부분표현을 x_h(W_{h'}) ⊆ W_{h''} 인 부분공간의 묶음과 제한한 사상으로 정의한다. 이 항목의 정의와 같다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 직합의 셋째 관계식과 유한차원 조건, 쌍대의 직합 사상을 보완했다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$는 [[quiver|퀴버]]이다. 표현, 사상, 동형사상, $1_V$, 영표현, 차원벡터, $\mathsf{S}_i$는 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것이다. $F$ 위의 벡터공간을 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)로 $F$-가군으로 보고, 몫공간 $V_i/U_i$와 $\pi_{U_i}$는 [[left-module|왼쪽 가군]]의 몫가군의 것이다. $V$, $W$는 $Q$의 표현이고 유한차원이 아니어도 된다.

**부분표현.** $i \in Q_0$마다 $V_i$의 부분공간 $U_i$가 정해져 있고 모든 $a \in Q_1$에서 $V_a(U_{\mathsf{s}(a)}) \subseteq U_{\mathsf{t}(a)}$일 때, 이 부분공간들과 $V_a$를 제한한 선형사상 $U_a : U_{\mathsf{s}(a)} \to U_{\mathsf{t}(a)}$로 이루어진 $U$를 $V$의 **부분표현**(subrepresentation)이라 하고 $U \subseteq V$로 쓴다. 부분표현은 부분공간의 묶음 $(U_i)$로 정해진다. 모든 $U_i = \{0\}$인 부분표현을 $0$으로 쓴다.

**몫표현.** $U$가 $V$의 부분표현일 때, $i$에서는 $V_i/U_i$이고 $a$에서는 모든 $x \in V_{\mathsf{s}(a)}$에서
$$
(V/U)_a(x + U_{\mathsf{s}(a)}) = V_a x + U_{\mathsf{t}(a)}
$$
인 표현을 $V$의 $U$에 대한 **몫표현**(quotient representation)이라 하고 $V/U$로 쓴다. $i$-성분이 $\pi_{U_i}$인 묶음을 $\pi_U : V \to V/U$로 쓴다.

**핵, 상, 여핵.** $f : V \to W$가 사상, $U$가 $V$의, $T$가 $W$의 부분표현일 때, $i$에서 각각 $f_i(U_i)$, $f_i^{-1}(T_i)$인 부분공간의 묶음을 $f(U)$, $f^{-1}(T)$로 쓴다. $\operatorname{Ran} f = f(V)$를 $f$의 **상**, $\operatorname{Ker} f = f^{-1}(0)$을 $f$의 **핵**, $\operatorname{Coker} f = W/\operatorname{Ran} f$를 $f$의 **여핵**(cokernel)이라 한다. 모든 $f_i$가 단사이면 $f$를 단사인 사상, 모든 $f_i$가 전사이면 $f$를 전사인 사상이라 한다.

**합과 교집합.** $U$, $U'$이 $V$의 부분표현일 때 $i$에서 각각 $U_i + U'_i$, $U_i \cap U'_i$인 묶음을 $U + U'$, $U \cap U'$으로 쓴다. 모든 $i$에서 $U_i \subseteq U'_i$이면 $U \subseteq U'$으로 쓴다.

**완전열.** 사상 $f : V' \to V$, $g : V \to V''$이 $\operatorname{Ran} f = \operatorname{Ker} g$를 만족하면 $V' \to V \to V''$이 $V$에서 **완전하다**고 한다. $f$가 단사이고 $g$가 전사이며 $\operatorname{Ran} f = \operatorname{Ker} g$일 때
$$
0 \to V' \xrightarrow{\ f\ } V \xrightarrow{\ g\ } V'' \to 0
$$
을 표현의 **짧은 완전열**(short exact sequence)이라 한다.

다음이 성립한다. $f : V \to W$는 사상, $U$, $U'$은 $V$의 부분표현, $T$는 $W$의 부분표현이다.

1. (부분표현과 몫표현)
   - (i) $U$는 $Q$의 표현이고, $i$-성분이 포함 함수 $U_i \to V_i$인 묶음은 단사인 사상 $U \to V$이다. $U$의 부분표현은 정확히 $U$에 포함되는 $V$의 부분표현이다. $0$과 $V$는 $V$의 부분표현이다.
   - (ii) $(V/U)_a$는 대표 $x$에 상관없이 정해지는 선형사상이다. $\pi_U$는 전사인 사상이고 $\operatorname{Ker} \pi_U = U$이다. $V/U$가 영표현인 것은 정확히 $U = V$일 때이다.
2. (핵과 상)
   - (i) $f(U)$와 $\operatorname{Ran} f$는 $W$의, $f^{-1}(T)$와 $\operatorname{Ker} f$는 $V$의 부분표현이다. $f$가 단사인 것은 정확히 $\operatorname{Ker} f = 0$일 때이고, 전사인 것은 정확히 $\operatorname{Ran} f = W$일 때이며, 정확히 $\operatorname{Coker} f$가 영표현일 때이다. 동형사상은 정확히 단사이고 전사인 사상이다.
   - (ii) $\operatorname{Ran} f \subseteq T$이면 공역을 $T_i$로 바꾼 $f_i$의 묶음은 사상 $V \to T$이다.
   - (iii) $U \subseteq \operatorname{Ker} f$이면 $g \circ \pi_U = f$인 사상 $g : V/U \to W$가 정확히 하나 있다. $\operatorname{Ran} g = \operatorname{Ran} f$이고, $g$가 단사인 것은 정확히 $U = \operatorname{Ker} f$일 때이다. 따라서 $V/\operatorname{Ker} f \cong \operatorname{Ran} f$이다.
   - (iv) $f(U) \subseteq T$이면 $h \circ \pi_U = \pi_T \circ f$인 사상 $h : V/U \to W/T$가 정확히 하나 있다. $f$가 동형사상이고 $f(U) = T$이면 $h$는 동형사상이다.
3. (합과 교집합, 동형 정리)
   - (i) $U + U'$과 $U \cap U'$은 $V$의 부분표현이다.
   - (ii) $U/(U \cap U') \cong (U + U')/U'$이다. $U \subseteq U'$이면 $U'/U$는 $V/U$의 부분표현이고 $(V/U)/(U'/U) \cong V/U'$이다.
   - (iii) $U'$을 $U'/U = \pi_U(U')$으로 보내는 함수는 $U$를 포함하는 $V$의 부분표현 전체에서 $V/U$의 부분표현 전체로의 전단사이고 포함 관계를 보존한다. 그 역함수는 $T$를 $\pi_U^{-1}(T)$로 보낸다.
4. (짧은 완전열) $U$의 포함 사상과 $\pi_U$는 짧은 완전열 $0 \to U \to V \to V/U \to 0$을 이룬다. $0 \to V' \xrightarrow{f'} V \xrightarrow{g'} V'' \to 0$이 짧은 완전열이면 $V' \cong \operatorname{Ran} f'$이고 $V/\operatorname{Ran} f' \cong V''$이다.
5. (차원벡터)
   - (i) $V$가 유한차원 표현이면 $U$와 $V/U$도 유한차원 표현이고 $\underline{\dim}\,V = \underline{\dim}\,U + \underline{\dim}\,V/U$이다. $U$와 $V/U$가 유한차원 표현이면 $V$도 유한차원 표현이다.
   - (ii) $0 \to V' \to V \to V'' \to 0$이 유한차원 표현의 짧은 완전열이면 $\underline{\dim}\,V = \underline{\dim}\,V' + \underline{\dim}\,V''$이다.
   - (iii) $V$가 유한차원 표현이고 $\underline{\dim}\,U = \underline{\dim}\,V$이면 $U = V$이다. $V$, $W$가 유한차원 표현이고 $\underline{\dim}\,V = \underline{\dim}\,W$이면 $f$가 단사인 것, 전사인 것, 동형사상인 것은 서로 같다.
   - (iv) $V$가 유한차원 표현이면 $\underline{\dim}(U + U') + \underline{\dim}(U \cap U') = \underline{\dim}\,U + \underline{\dim}\,U'$이다.
6. (한 꼭짓점에서 만드는 부분표현) $i \in Q_0$이고 $N$이 $V_i$의 부분공간이라 하자.
   - (i) $\mathsf{s}(a) = i$인 모든 $a \in Q_1$에서 $V_a(N) = \{0\}$이면, $i$에서 $N$이고 다른 꼭짓점에서 $\{0\}$인 묶음은 $V$의 부분표현이다. $\dim_F N = 1$이면 이 부분표현은 $\mathsf{S}_i$와 동형이다.
   - (ii) $\mathsf{t}(a) = i$인 모든 $a \in Q_1$에서 $\operatorname{Ran} V_a \subseteq N$이면, $i$에서 $N$이고 다른 꼭짓점 $j$에서 $V_j$인 묶음 $U$는 $V$의 부분표현이다. $\dim_F V_i/N = 1$이면 $V/U \cong \mathsf{S}_i$이다.
:::

:::english
$F$ is a field and $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$ is a quiver. Representations, morphisms, isomorphisms, $1_V$, zero representations, dimension vectors and $\mathsf{S}_i$ are those of the item on representations of a quiver. Vector spaces over $F$ are regarded as $F$-modules by (1) of the item on modules, vector spaces and abelian groups, and the quotient space $V_i/U_i$ and $\pi_{U_i}$ are those of quotient modules in the item on left modules. $V$, $W$ are representations of $Q$ and need not be finite-dimensional.

**Subrepresentation.** If a subspace $U_i$ of $V_i$ is given for each $i \in Q_0$ and $V_a(U_{\mathsf{s}(a)}) \subseteq U_{\mathsf{t}(a)}$ for all $a \in Q_1$, then $U$, consisting of these subspaces and the linear maps $U_a : U_{\mathsf{s}(a)} \to U_{\mathsf{t}(a)}$ obtained by restricting $V_a$, is a **subrepresentation** of $V$, written $U \subseteq V$. A subrepresentation is determined by the family $(U_i)$ of subspaces. The subrepresentation with all $U_i = \{0\}$ is written $0$.

**Quotient representation.** For a subrepresentation $U$ of $V$, the representation that is $V_i/U_i$ at $i$ and satisfies, at $a$, for all $x \in V_{\mathsf{s}(a)}$,
$$
(V/U)_a(x + U_{\mathsf{s}(a)}) = V_a x + U_{\mathsf{t}(a)}
$$
is the **quotient representation** of $V$ by $U$, written $V/U$. The family with $i$-component $\pi_{U_i}$ is written $\pi_U : V \to V/U$.

**Kernel, image, cokernel.** For a morphism $f : V \to W$ and subrepresentations $U$ of $V$ and $T$ of $W$, the families of subspaces that are $f_i(U_i)$ and $f_i^{-1}(T_i)$ at $i$ are written $f(U)$ and $f^{-1}(T)$ respectively. $\operatorname{Ran} f = f(V)$ is the **image** of $f$, $\operatorname{Ker} f = f^{-1}(0)$ is the **kernel** of $f$, and $\operatorname{Coker} f = W/\operatorname{Ran} f$ is the **cokernel** of $f$. If all $f_i$ are injective, $f$ is an injective morphism, and if all $f_i$ are surjective, $f$ is a surjective morphism.

**Sum and intersection.** For subrepresentations $U$, $U'$ of $V$, the families that are $U_i + U'_i$ and $U_i \cap U'_i$ at $i$ are written $U + U'$ and $U \cap U'$ respectively. If $U_i \subseteq U'_i$ for all $i$, we write $U \subseteq U'$.

**Exact sequences.** If morphisms $f : V' \to V$, $g : V \to V''$ satisfy $\operatorname{Ran} f = \operatorname{Ker} g$, then $V' \to V \to V''$ is **exact** at $V$. When $f$ is injective, $g$ is surjective and $\operatorname{Ran} f = \operatorname{Ker} g$,
$$
0 \to V' \xrightarrow{\ f\ } V \xrightarrow{\ g\ } V'' \to 0
$$
is a **short exact sequence** of representations.

The following hold. $f : V \to W$ is a morphism, $U$, $U'$ are subrepresentations of $V$, and $T$ is a subrepresentation of $W$.

1. (Subrepresentations and quotients)
   - (i) $U$ is a representation of $Q$, and the family whose $i$-component is the inclusion $U_i \to V_i$ is an injective morphism $U \to V$. The subrepresentations of $U$ are exactly the subrepresentations of $V$ contained in $U$. $0$ and $V$ are subrepresentations of $V$.
   - (ii) $(V/U)_a$ is a linear map that does not depend on the representative $x$. $\pi_U$ is a surjective morphism and $\operatorname{Ker} \pi_U = U$. $V/U$ is a zero representation exactly when $U = V$.
2. (Kernel and image)
   - (i) $f(U)$ and $\operatorname{Ran} f$ are subrepresentations of $W$, and $f^{-1}(T)$ and $\operatorname{Ker} f$ are subrepresentations of $V$. $f$ is injective exactly when $\operatorname{Ker} f = 0$; it is surjective exactly when $\operatorname{Ran} f = W$, and exactly when $\operatorname{Coker} f$ is a zero representation. The isomorphisms are exactly the morphisms that are injective and surjective.
   - (ii) If $\operatorname{Ran} f \subseteq T$, then the family of the $f_i$ with codomains changed to $T_i$ is a morphism $V \to T$.
   - (iii) If $U \subseteq \operatorname{Ker} f$, then there is exactly one morphism $g : V/U \to W$ with $g \circ \pi_U = f$. $\operatorname{Ran} g = \operatorname{Ran} f$, and $g$ is injective exactly when $U = \operatorname{Ker} f$. Hence $V/\operatorname{Ker} f \cong \operatorname{Ran} f$.
   - (iv) If $f(U) \subseteq T$, then there is exactly one morphism $h : V/U \to W/T$ with $h \circ \pi_U = \pi_T \circ f$. If $f$ is an isomorphism and $f(U) = T$, then $h$ is an isomorphism.
3. (Sum and intersection, isomorphism theorems)
   - (i) $U + U'$ and $U \cap U'$ are subrepresentations of $V$.
   - (ii) $U/(U \cap U') \cong (U + U')/U'$. If $U \subseteq U'$, then $U'/U$ is a subrepresentation of $V/U$ and $(V/U)/(U'/U) \cong V/U'$.
   - (iii) The function sending $U'$ to $U'/U = \pi_U(U')$ is a bijection from the subrepresentations of $V$ containing $U$ to the subrepresentations of $V/U$, and it preserves inclusion. Its inverse sends $T$ to $\pi_U^{-1}(T)$.
4. (Short exact sequences) The inclusion of $U$ and $\pi_U$ form a short exact sequence $0 \to U \to V \to V/U \to 0$. If $0 \to V' \xrightarrow{f'} V \xrightarrow{g'} V'' \to 0$ is a short exact sequence, then $V' \cong \operatorname{Ran} f'$ and $V/\operatorname{Ran} f' \cong V''$.
5. (Dimension vectors)
   - (i) If $V$ is a finite-dimensional representation, then so are $U$ and $V/U$, and $\underline{\dim}\,V = \underline{\dim}\,U + \underline{\dim}\,V/U$. If $U$ and $V/U$ are finite-dimensional representations, then so is $V$.
   - (ii) If $0 \to V' \to V \to V'' \to 0$ is a short exact sequence of finite-dimensional representations, then $\underline{\dim}\,V = \underline{\dim}\,V' + \underline{\dim}\,V''$.
   - (iii) If $V$ is a finite-dimensional representation and $\underline{\dim}\,U = \underline{\dim}\,V$, then $U = V$. If $V$, $W$ are finite-dimensional representations and $\underline{\dim}\,V = \underline{\dim}\,W$, then $f$ being injective, being surjective, and being an isomorphism are equivalent.
   - (iv) If $V$ is a finite-dimensional representation, then $\underline{\dim}(U + U') + \underline{\dim}(U \cap U') = \underline{\dim}\,U + \underline{\dim}\,U'$.
6. (Subrepresentations made at one vertex) Let $i \in Q_0$ and let $N$ be a subspace of $V_i$.
   - (i) If $V_a(N) = \{0\}$ for all $a \in Q_1$ with $\mathsf{s}(a) = i$, then the family that is $N$ at $i$ and $\{0\}$ at the other vertices is a subrepresentation of $V$. If $\dim_F N = 1$, this subrepresentation is isomorphic to $\mathsf{S}_i$.
   - (ii) If $\operatorname{Ran} V_a \subseteq N$ for all $a \in Q_1$ with $\mathsf{t}(a) = i$, then the family $U$ that is $N$ at $i$ and $V_j$ at every other vertex $j$ is a subrepresentation of $V$. If $\dim_F V_i/N = 1$, then $V/U \cong \mathsf{S}_i$.
:::

## 직관

표현의 일부분이 스스로 표현이 되려면 화살표를 따라 옮겼을 때 밖으로 나가지 않아야 합니다. 꼭짓점마다 부분공간을 아무렇게나 고르면 안 되고, 한 곳에서 고른 벡터가 화살표를 타고 도착하는 곳까지 함께 골라야 합니다. 반대로 몫은 화살표를 거슬러 생각합니다. 어떤 것을 $0$으로 보기로 했으면 그것이 화살표를 타고 간 곳도 $0$으로 보아야 합니다. 그 조건이 바로 부분표현입니다.

핵, 상, 동형 정리에는 새로운 일이 없습니다. 꼭짓점마다 선형대수의 정리가 있고, 그 정리가 만드는 사상이 원래의 사상으로 정해지므로 화살표와 저절로 맞물립니다. 그래서 이 항목의 증명은 꼭짓점마다의 정리를 쓴 뒤 맞물림만 확인합니다.

(6)은 화살표의 방향이 하는 일을 보여 줍니다. 어떤 벡터에서 나가는 화살표가 모두 그것을 $0$으로 보내면 그 벡터는 혼자서 부분표현을 이룹니다. 들어오는 화살표들이 닿지 못하는 방향이 있으면 그 방향은 몫으로 떨어져 나옵니다. 꼭짓점의 표현 $\mathsf{S}_i$가 앞의 경우에는 부분으로, 뒤의 경우에는 몫으로 나타납니다.

## 증명

:::idea
모든 진술에서 벡터공간에 관한 부분은 왼쪽 가군의 준동형에 관한 정리를 $R = F$에 쓴다. 남는 일은 화살표와의 맞물림이고, 전사인 $\pi_U$를 합성한 뒤 비교한다.
:::

:::hint
$g \circ \pi_U = f$이고 $\pi_U$의 성분이 전사이면, $g$의 맞물림은 $f$와 $\pi_U$의 맞물림에서 나온다.
:::

:::hint
(6)에서 고리는 시작점과 끝점이 모두 $i$이다. (i)에서는 $V_a(N) = \{0\} \subseteq N$이고, (ii)에서는 $V_a(N) \subseteq \operatorname{Ran} V_a \subseteq N$이다.
:::

:::proof
아래에서 "가군의 정리"는 [[homomorphism-of-left-modules|왼쪽 가군의 준동형]]의 진술을 $R = F$로 두고 한 꼭짓점의 벡터공간에 쓴 것이다. $a \in Q_1$이면 $s = \mathsf{s}(a)$, $t = \mathsf{t}(a)$로 줄여 쓴다.

**(1)의 증명.** (i) $U_a$는 부분공간 사이의 선형사상이므로 $U$는 표현이다. $x \in U_s$이면 $V_a x = U_a x$이므로 포함 함수의 묶음은 사상이다. $U$에 포함되는 부분공간의 묶음이 $U_a$로 닫혀 있는 것과 $V_a$로 닫혀 있는 것은 같다. $V_a(\{0\}) = \{0\}$이고 $V_a(V_s) \subseteq V_t$이다.

(ii) $V_a(U_s) \subseteq U_t$이므로 가군의 정리 (3)의 (iii)에 의해 $(V/U)_a$는 잘 정해지는 선형사상이다. 정의가 곧 $(V/U)_a \circ \pi_{U_s} = \pi_{U_t} \circ V_a$이므로 $\pi_U$는 사상이고, (2)의 (ii)에 의해 성분마다 전사이고 핵이 $U_i$이다. $V_i/U_i$가 영공간인 것은 정확히 $U_i = V_i$일 때이다.

**(2)의 증명.** (i) $W_a(f_s(U_s)) = f_t(V_a(U_s)) \subseteq f_t(U_t)$이므로 $f(U)$는 부분표현이다. $x \in f_s^{-1}(T_s)$이면 $f_t(V_a x) = W_a(f_s(x)) \in T_t$이므로 $f^{-1}(T)$는 부분표현이다. 각 성분이 부분공간인 것과 단사의 판정은 가군의 정리 (2)의 (i)이고, 전사의 판정은 정의와 (1)의 (ii)이다. 동형사상은 모든 성분이 전단사인 사상이다.

(ii) 공역을 바꾸어도 값은 같으므로 $T_a \circ f_s = f_t \circ V_a$가 성립한다.

(iii) 가군의 정리 (3)의 (i)에 의해 $i$마다 $g_i \circ \pi_{U_i} = f_i$인 선형사상 $g_i : V_i/U_i \to W_i$가 정확히 하나 있고, $\operatorname{Ran} g_i = \operatorname{Ran} f_i$이며, $g_i$가 단사인 것은 정확히 $U_i = \operatorname{Ker} f_i$일 때이다. 맞물림을 보자.
$$
\begin{aligned}
W_a \circ g_s \circ \pi_{U_s} &= W_a \circ f_s \\
&= f_t \circ V_a \\
&= g_t \circ \pi_{U_t} \circ V_a \\
&= g_t \circ (V/U)_a \circ \pi_{U_s}
\end{aligned}
$$
이고 $\pi_{U_s}$가 전사이므로 $W_a \circ g_s = g_t \circ (V/U)_a$이다. $U = \operatorname{Ker} f$로 두고 (ii)로 공역을 $\operatorname{Ran} f$로 바꾸면 단사이고 전사인 사상 $V/\operatorname{Ker} f \to \operatorname{Ran} f$를 얻는다.

(iv) $\pi_T \circ f$의 핵은 $f^{-1}(T)$이고 이것이 $U$를 포함하므로 (iii)에 의해 $h$가 정확히 하나 있다. $f$가 동형사상이고 $f(U) = T$이면 $f^{-1}(T) = U$이므로 $h$는 단사이고, $\pi_T \circ f$가 전사이므로 $h$는 전사이다.

**(3)의 증명.** (i) $V_a(U_s + U'_s) = V_a(U_s) + V_a(U'_s) \subseteq U_t + U'_t$이고 $V_a(U_s \cap U'_s) \subseteq U_t \cap U'_t$이다.

(ii) 포함 사상 $U \to U + U'$과 $\pi_{U'} : U + U' \to (U + U')/U'$의 합성의 핵은 $U \cap U'$이다. $u + u' + U'_i = u + U'_i$이므로 이 합성은 전사이다. (2)의 (iii)에 의해 첫째 동형을 얻는다. $U \subseteq U'$이라 하자. $U'/U = \pi_U(U')$은 (2)의 (i)에 의해 $V/U$의 부분표현이다. $U \subseteq U' = \operatorname{Ker} \pi_{U'}$이므로 (2)의 (iii)에 의해 $g \circ \pi_U = \pi_{U'}$인 전사인 사상 $g : V/U \to V/U'$이 있고, $g_i(x + U_i) = x + U'_i$이므로 $\operatorname{Ker} g = U'/U$이다. 다시 (2)의 (iii)을 쓴다.

(iii) $U \subseteq U'$이면 $\pi_U(U')$은, $T$가 $V/U$의 부분표현이면 $\pi_U^{-1}(T)$는 (2)의 (i)에 의해 부분표현이고 뒤의 것은 $\operatorname{Ker} \pi_U = U$를 포함한다. 가군의 정리 (5)에 의해 두 대응은 성분마다 서로 역이고 포함 관계를 보존한다.

**(4)의 증명.** 첫째 문장은 (1)이다. $f'$이 단사이므로 (2)의 (ii)에 의해 $f'$은 $V'$에서 $\operatorname{Ran} f'$으로의 동형사상을 준다. (2)의 (iii)에 의해 $V/\operatorname{Ker} g' \cong \operatorname{Ran} g' = V''$이고 $\operatorname{Ker} g' = \operatorname{Ran} f'$이다.

**(5)의 증명.** (i) $V_i$가 유한차원이면 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)에 의해 $U_i$가 유한차원이다. [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (1)과 (2)의 (i)을 $\pi_{U_i}$에 쓰면 $V_i/U_i$는 유한차원이고 $\dim_F V_i = \dim_F U_i + \dim_F V_i/U_i$이다. $U_i$와 $V_i/U_i$가 유한차원이면 [[left-module|왼쪽 가군]]의 (6)에 의해 $V_i$는 유한 개의 원소로 생성되므로 유한차원이다.

(ii) (4)와 (i), 그리고 동형인 표현의 차원벡터가 같다는 것([[representation-of-a-quiver|퀴버의 표현과 사상]]의 (4)의 (i))이다.

(iii) 첫째 문장은 꼭짓점마다 기저로 늘리기와 줄이기의 (5)이다. 둘째 문장은 꼭짓점마다 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (6)이다. 모든 $f_i$가 단사이면 모든 $f_i$가 동형사상이고, 모든 $f_i$가 전사일 때도 그렇다.

(iv) (3)의 (ii)의 첫째 동형과 (i)에 의해 $\underline{\dim}\,U - \underline{\dim}(U \cap U') = \underline{\dim}(U + U') - \underline{\dim}\,U'$이다.

**(6)의 증명.** (i) 이 묶음을 $U$라 하자. $s \ne i$이면 $V_a(U_s) = V_a(\{0\}) = \{0\}$이고, $s = i$이면 $V_a(U_s) = V_a(N) = \{0\}$이다. 따라서 $U$는 부분표현이고 모든 $U_a$는 영사상이다. $\dim_F N = 1$이면 $\underline{\dim}\,U = e_i$이고 $i$의 모든 고리에서 $U_a = 0$이므로 퀴버의 표현과 사상의 (6)의 (ii)에 의해 $U \cong \mathsf{S}_i$이다.

(ii) $t \ne i$이면 $V_a(U_s) \subseteq V_t = U_t$이고, $t = i$이면 $V_a(U_s) \subseteq \operatorname{Ran} V_a \subseteq N = U_t$이다. $V/U$는 $i$가 아닌 꼭짓점에서 영공간이다. $a$가 $i$의 고리이면 $\operatorname{Ran} V_a \subseteq N$이므로 $(V/U)_a$는 영사상이다. $\dim_F V_i/N = 1$이면 $\underline{\dim}\,V/U = e_i$이므로 같은 진술에 의해 $V/U \cong \mathsf{S}_i$이다.
:::

## 예시와 반례

:::example[화살표 하나의 표현의 부분표현]
$1 \to 2$에서 $V_1 = V_2 = F$, $V_a = i_F$인 $V$의 부분표현을 모두 찾아봅시다. $(U_1, U_2)$는 $\{0\}$과 $F$에서 고르고 조건은 $U_1 \subseteq U_2$입니다. 그러므로 $0$, $(\{0\}, F)$, $V$의 셋뿐입니다. 가운데 것은 $\mathsf{S}_2$와 동형이고 몫은 $\mathsf{S}_1$과 동형입니다. 짧은 완전열
$$
0 \to \mathsf{S}_2 \to V \to \mathsf{S}_1 \to 0
$$
이 있습니다. 차원벡터는 $(0, 1) + (1, 0) = (1, 1)$로 맞습니다.
:::

:::example[고리 퀴버의 부분표현은 불변 부분공간]
고리 퀴버의 표현 $V$의 부분표현은 $V_a(U_1) \subseteq U_1$인 부분공간 $U_1$입니다. $V_1 = F^2$이고 $V_a$가 행렬 $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$로 정해지면, $u = (1, 0)$, $v = (0, 1)$에서 $V_a u = 0$, $V_a v = u$이므로 부분표현은 $0$, $Fu$, $V$의 셋입니다. $x = \alpha u + \beta v$에서 $\beta \ne 0$이면 $V_a x = \beta u$가 $Fx$에 속하지 않기 때문입니다.
:::

:::counterexample[부분공간의 묶음이 부분표현은 아닐 수 있다]
첫째 예의 $V$에서 $(F, \{0\})$은 꼭짓점마다 부분공간이지만 $V_a(F) = F$가 $\{0\}$에 포함되지 않으므로 부분표현이 아닙니다. $\operatorname{Hom}_Q(\mathsf{S}_1, V)$에 영 사상뿐이므로 $\mathsf{S}_1$과 동형인 부분표현은 아예 없습니다. $\mathsf{S}_1$은 $V$의 몫이지만 부분은 아닙니다.
:::

:::counterexample[무한차원이면 단사와 전사가 갈라진다]
꼭짓점이 하나이고 화살표가 없는 퀴버의 표현은 벡터공간입니다. 유한 개를 뺀 항이 모두 $0$인 $F$의 원소의 열 $(x_1, x_2, \dots)$의 공간에서 $(0, x_1, x_2, \dots)$로 보내는 사상은 단사이지만 전사가 아닙니다. (5)의 (iii)에는 유한차원이라는 가정이 필요합니다.
:::

## 확인 질문

:::check[부분표현의 합집합은 부분표현일까요?]
꼭짓점마다의 합집합 $U_i \cup U'_i$가 부분공간이 아닐 수 있으므로 그렇지 않을 수 있습니다. 화살표로 닫혀 있다는 조건은 만족합니다. 꼭짓점이 하나이고 화살표가 없는 퀴버에서 $F^2$의 서로 다른 두 직선이 그 예입니다.
:::

:::check[몫표현이 부분표현과 동형이 아닐 수 있을까요?]
그렇습니다. $1 \to 2$의 첫째 예에서 몫 $\mathsf{S}_1$은 $V$의 어떤 부분표현과도 동형이 아닙니다. 유한차원 벡터공간에서는 $V_i/U_i$가 늘 $V_i$의 어떤 부분공간과 동형이지만, 그 부분공간들을 화살표와 맞물리게 고르지 못할 수 있습니다.
:::
