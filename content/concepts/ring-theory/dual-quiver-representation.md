---
title: 퀴버의 쌍대표현
title_en: Dual Representations of a Quiver
aliases: [반대 퀴버의 쌍대표현, 표현의 쌍대, 쌍대사상의 묶음, 소멸 부분표현, dual representation of a quiver, duality for quiver representations, annihilator subrepresentation]
kind: theorem
field: ring-theory
msc: ["16G20"]
level: undergrad
summary: 퀴버의 표현의 모든 벡터공간과 선형사상을 쌍대로 바꾸면 화살표를 모두 뒤집은 반대 퀴버의 표현이 된다. 유한차원 표현에서는 두 번 하면 처음의 표현과 동형이고, 사상의 공간이 방향을 바꾸어 그대로 옮겨진다. 완전열은 완전열로, 부분표현은 몫표현으로, 직합은 직합으로 간다. 그래서 한 퀴버에 관한 정리를 반대 퀴버에 쓰면 화살표를 뒤집은 정리를 얻는다.
requires: [set, function, function-composition, field, vector-space-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, basis-extension-over-a-field, dual-space, dual-map, quiver, representation-of-a-quiver, subrepresentation-and-quotient-representation, direct-sum-of-quiver-representations]
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "1.5 Duality, Lemma 1.5.1, p.3"
    checked: original
    note: "쌍대표현 (DX)_i = D(X_i), (DX)_α = D(X_α)와 사상의 쌍대, 사상 X → D²X 는 출처의 것이다. 출처의 Lemma 1.5.1 은 유한차원이라는 가정 없이 X → D²X 가 단사이고 Hom(Y, DX) 와 Hom(X, DY) 가 동형이라는 것이다. 이 항목은 유한차원 표현에서 Hom_Q(V, W)와 반대 퀴버의 Hom(W^∨, V^∨)이 동형이라는 꼴로 적었다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 직합의 셋째 관계식과 유한차원 조건, 쌍대의 직합 사상을 보완했다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$는 [[quiver|퀴버]], $Q^{\mathrm{op}}$는 그 반대 퀴버이다. 표현과 사상, $\operatorname{Hom}_Q$, 차원벡터, $\mathsf{S}_i$는 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것이고, 부분표현, 몫표현, 완전하다는 말, 짧은 완전열은 [[subrepresentation-and-quotient-representation|퀴버의 부분표현과 몫표현]]의 것이며, 직합과 내부 직합은 [[direct-sum-of-quiver-representations|퀴버의 표현의 직합]]의 것이다. 쌍대공간 $V_i^\vee$와 이중 쌍대 사상 $\eta_{V_i}$는 [[dual-space|쌍대공간과 쌍대기저]]의 것이고, 쌍대사상 $T^\vee$는 [[dual-map|쌍대사상]]의 것이다.

**쌍대표현.** $V$가 $Q$의 표현일 때, $i \in Q_0$에서는 $(V^\vee)_i = V_i^\vee$이고 $a \in Q_1$에서는 $(V^\vee)_a = (V_a)^\vee$인 $Q^{\mathrm{op}}$의 표현을 $V$의 **쌍대표현**이라 하고 $V^\vee$로 쓴다. $(V_a)^\vee$는 $V_{\mathsf{t}(a)}^\vee$에서 $V_{\mathsf{s}(a)}^\vee$로 가고, $Q^{\mathrm{op}}$에서 $a$의 시작점은 $\mathsf{t}(a)$, 끝점은 $\mathsf{s}(a)$이다. $f : V \to W$가 $Q$의 표현의 사상일 때 $i$-성분이 $(f_i)^\vee : W_i^\vee \to V_i^\vee$인 묶음을 $f^\vee$로 쓴다. $(Q^{\mathrm{op}})^{\mathrm{op}} = Q$이므로 $V^{\vee\vee} = (V^\vee)^\vee$는 $Q$의 표현이고, $i$-성분이 $\eta_{V_i}$인 묶음을 $\eta_V : V \to V^{\vee\vee}$로 쓴다.

**소멸 부분표현.** $U$가 $V$의 부분표현일 때 $i$에서 $\{\varphi \in V_i^\vee : \text{모든 } x \in U_i\text{에서 } \varphi(x) = 0\}$인 묶음을 $U^{\perp}$로 쓴다.

다음이 성립한다. $V$, $W$, $X$는 $Q$의 유한차원 표현이다.

1. (사상)
   - (i) $f : V \to W$, $g : W \to X$가 사상이면 $f^\vee : W^\vee \to V^\vee$는 $Q^{\mathrm{op}}$의 표현의 사상이고 $(g \circ f)^\vee = f^\vee \circ g^\vee$, $(1_V)^\vee = 1_{V^\vee}$이다. $f$가 동형사상이면 $f^\vee$도 동형사상이다.
   - (ii) $f$를 $f^\vee$로 보내는 함수는 $\operatorname{Hom}_Q(V, W)$에서 $\operatorname{Hom}_{Q^{\mathrm{op}}}(W^\vee, V^\vee)$로의 벡터공간의 동형사상이다. 특히 두 공간의 차원이 같다.
2. (두 번 하기) $V^\vee$는 유한차원 표현이고 $\underline{\dim}\,V^\vee = \underline{\dim}\,V$이다. $\eta_V : V \to V^{\vee\vee}$는 동형사상이고, $f : V \to W$가 사상이면 $f^{\vee\vee} \circ \eta_V = \eta_W \circ f$이다. $V \cong W$인 것은 정확히 $V^\vee \cong W^\vee$일 때이다. $Q^{\mathrm{op}}$의 모든 유한차원 표현은 $Q$의 어떤 유한차원 표현의 쌍대표현과 동형이다.
3. (완전열)
   - (i) $V \xrightarrow{f} W \xrightarrow{g} X$가 $W$에서 완전하면 $X^\vee \xrightarrow{g^\vee} W^\vee \xrightarrow{f^\vee} V^\vee$는 $W^\vee$에서 완전하다.
   - (ii) $f : V \to W$가 단사인 것은 정확히 $f^\vee$가 전사일 때이고, 전사인 것은 정확히 $f^\vee$가 단사일 때이다. $0 \to V \xrightarrow{f} W \xrightarrow{g} X \to 0$이 짧은 완전열이면 $0 \to X^\vee \xrightarrow{g^\vee} W^\vee \xrightarrow{f^\vee} V^\vee \to 0$도 짧은 완전열이다.
4. (부분표현과 몫표현) $U$가 $V$의 부분표현이면 $U^{\perp}$는 $V^\vee$의 부분표현이고 $U^{\perp} \cong (V/U)^\vee$, $V^\vee/U^{\perp} \cong U^\vee$이다. $U$를 $U^{\perp}$로 보내는 함수는 $V$의 부분표현 전체에서 $V^\vee$의 부분표현 전체로의 전단사이고 포함 관계를 뒤집는다. 곧 $U \subseteq U'$인 것은 정확히 $U'^{\perp} \subseteq U^{\perp}$일 때이다.
5. (직합) $n \ge 0$이고 $V^{(1)}, \dots, V^{(n)}$이 $Q$의 유한차원 표현의 열이고 $\iota_k$가 $\bigoplus_{k=1}^{n} V^{(k)}$로의 포함 사상이면, 모든 $k$에서 $\operatorname{pr}_k \circ g = \iota_k^\vee$인 사상 $g : \bigl(\bigoplus_{k=1}^{n} V^{(k)}\bigr)^\vee \to \bigoplus_{k=1}^{n} (V^{(k)})^\vee$는 동형사상이다. $V$가 영표현인 것은 정확히 $V^\vee$가 영표현일 때이다.
6. (한 꼭짓점의 표현) $i \in Q_0$이면 $Q$의 $\mathsf{S}_i$의 쌍대표현은 $Q^{\mathrm{op}}$의 $\mathsf{S}_i$와 동형이다.
:::

:::english
$F$ is a field, $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$ is a quiver, and $Q^{\mathrm{op}}$ is its opposite quiver. Representations and morphisms, $\operatorname{Hom}_Q$, dimension vectors and $\mathsf{S}_i$ are those of the item on representations of a quiver; subrepresentations, quotient representations, exactness and short exact sequences are those of the item on subrepresentations and quotient representations of a quiver; and direct sums and internal direct sums are those of the item on direct sums of quiver representations. The dual space $V_i^\vee$ and the map $\eta_{V_i}$ to the double dual are those of the item on dual spaces, and the dual map $T^\vee$ is that of the item on dual maps.

**Dual representation.** For a representation $V$ of $Q$, the representation of $Q^{\mathrm{op}}$ with $(V^\vee)_i = V_i^\vee$ at $i \in Q_0$ and $(V^\vee)_a = (V_a)^\vee$ at $a \in Q_1$ is the **dual representation** of $V$, written $V^\vee$. $(V_a)^\vee$ goes from $V_{\mathsf{t}(a)}^\vee$ to $V_{\mathsf{s}(a)}^\vee$, and in $Q^{\mathrm{op}}$ the source of $a$ is $\mathsf{t}(a)$ and the target is $\mathsf{s}(a)$. For a morphism $f : V \to W$ of representations of $Q$, the family with $i$-component $(f_i)^\vee : W_i^\vee \to V_i^\vee$ is written $f^\vee$. Since $(Q^{\mathrm{op}})^{\mathrm{op}} = Q$, $V^{\vee\vee} = (V^\vee)^\vee$ is a representation of $Q$, and the family with $i$-component $\eta_{V_i}$ is written $\eta_V : V \to V^{\vee\vee}$.

**Annihilator subrepresentation.** For a subrepresentation $U$ of $V$, the family that is $\{\varphi \in V_i^\vee : \varphi(x) = 0 \text{ for all } x \in U_i\}$ at $i$ is written $U^{\perp}$.

The following hold. $V$, $W$, $X$ are finite-dimensional representations of $Q$.

1. (Morphisms)
   - (i) If $f : V \to W$, $g : W \to X$ are morphisms, then $f^\vee : W^\vee \to V^\vee$ is a morphism of representations of $Q^{\mathrm{op}}$, and $(g \circ f)^\vee = f^\vee \circ g^\vee$, $(1_V)^\vee = 1_{V^\vee}$. If $f$ is an isomorphism, then so is $f^\vee$.
   - (ii) The function sending $f$ to $f^\vee$ is an isomorphism of vector spaces from $\operatorname{Hom}_Q(V, W)$ to $\operatorname{Hom}_{Q^{\mathrm{op}}}(W^\vee, V^\vee)$. In particular the two spaces have the same dimension.
2. (Doing it twice) $V^\vee$ is a finite-dimensional representation and $\underline{\dim}\,V^\vee = \underline{\dim}\,V$. $\eta_V : V \to V^{\vee\vee}$ is an isomorphism, and if $f : V \to W$ is a morphism, then $f^{\vee\vee} \circ \eta_V = \eta_W \circ f$. $V \cong W$ exactly when $V^\vee \cong W^\vee$. Every finite-dimensional representation of $Q^{\mathrm{op}}$ is isomorphic to the dual representation of some finite-dimensional representation of $Q$.
3. (Exact sequences)
   - (i) If $V \xrightarrow{f} W \xrightarrow{g} X$ is exact at $W$, then $X^\vee \xrightarrow{g^\vee} W^\vee \xrightarrow{f^\vee} V^\vee$ is exact at $W^\vee$.
   - (ii) $f : V \to W$ is injective exactly when $f^\vee$ is surjective, and surjective exactly when $f^\vee$ is injective. If $0 \to V \xrightarrow{f} W \xrightarrow{g} X \to 0$ is a short exact sequence, then so is $0 \to X^\vee \xrightarrow{g^\vee} W^\vee \xrightarrow{f^\vee} V^\vee \to 0$.
4. (Subrepresentations and quotients) If $U$ is a subrepresentation of $V$, then $U^{\perp}$ is a subrepresentation of $V^\vee$, and $U^{\perp} \cong (V/U)^\vee$, $V^\vee/U^{\perp} \cong U^\vee$. The function sending $U$ to $U^{\perp}$ is a bijection from the subrepresentations of $V$ to the subrepresentations of $V^\vee$ and reverses inclusion. That is, $U \subseteq U'$ exactly when $U'^{\perp} \subseteq U^{\perp}$.
5. (Direct sums) If $n \ge 0$ and $V^{(1)}, \dots, V^{(n)}$ is a sequence of finite-dimensional representations of $Q$ and $\iota_k$ are the inclusion morphisms into $\bigoplus_{k=1}^{n} V^{(k)}$, then the morphism $g : \bigl(\bigoplus_{k=1}^{n} V^{(k)}\bigr)^\vee \to \bigoplus_{k=1}^{n} (V^{(k)})^\vee$ with $\operatorname{pr}_k \circ g = \iota_k^\vee$ for all $k$ is an isomorphism. $V$ is a zero representation exactly when $V^\vee$ is a zero representation.
6. (The representation at a vertex) For $i \in Q_0$, the dual representation of the $\mathsf{S}_i$ of $Q$ is isomorphic to the $\mathsf{S}_i$ of $Q^{\mathrm{op}}$.
:::

## 직관

선형사상의 쌍대사상은 거꾸로 갑니다. 그러므로 표현의 모든 것을 쌍대로 바꾸면 화살표가 모두 뒤집힌 도면 위의 표현이 됩니다. 이렇게 얻은 표현은 처음의 표현과 같은 정보를 담고 있습니다. 한 번 더 뒤집으면 처음으로 돌아오기 때문입니다. 행렬로 적으면 모든 행렬을 전치행렬로 바꾸는 일입니다.

쓸모는 증명을 반으로 줄이는 데에 있습니다. 나가는 화살표에 관한 정리를 퀴버 $Q$에서 증명했다고 합시다. 그 정리를 $Q^{\mathrm{op}}$의 표현 $V^\vee$에 쓰고 다시 쌍대로 옮기면 들어오는 화살표에 관한 정리가 나옵니다. 이때 단사와 전사, 부분과 몫, 핵과 여핵이 자리를 바꿉니다. 무엇이 무엇으로 바뀌는지를 (3)과 (4)가 적어 둔 것입니다.

유한차원이라는 가정은 두 번 뒤집어 돌아오는 데에 쓰입니다. 무한차원이면 $V^\vee$가 $V$보다 훨씬 클 수 있어서, 차원을 견주는 논법이 통하지 않습니다. 기호 $U^{\perp}$는 내적이 있는 공간의 직교여공간과 같은 모양이지만, 여기서는 내적이 없고 $V$가 아니라 $V^\vee$의 부분표현입니다.

## 증명

:::idea
(1)과 (2)는 꼭짓점마다 쌍대공간과 쌍대사상의 정리를 쓰고 화살표에서 맞물림을 확인한 것이다. (3)은 $\operatorname{Ker} g_i$에서 $0$인 범함수가 $\operatorname{Ran} g_i$를 거쳐 가고, $\operatorname{Ran} g_i$ 위의 범함수를 $X_i$로 늘릴 수 있다는 것이다. (4)는 (3)을 $U \to V \to V/U$에 쓴다.
:::

:::hint
(1)의 (ii)의 전사: $h : W^\vee \to V^\vee$가 주어지면 $\eta_W^{-1} \circ h^\vee \circ \eta_V$를 생각한다.
:::

:::proof
**(1)의 증명.** (i) $a \in Q_1$, $s = \mathsf{s}(a)$, $t = \mathsf{t}(a)$라 하자. $W_a \circ f_s = f_t \circ V_a$의 양변의 쌍대사상을 취하면 [[dual-map|쌍대사상]]의 (2)에 의해 $f_s^\vee \circ W_a^\vee = V_a^\vee \circ f_t^\vee$이다. $Q^{\mathrm{op}}$에서 $a$의 시작점은 $t$이고 끝점은 $s$이므로 이것은 $f^\vee : W^\vee \to V^\vee$가 사상이라는 등식 $(V^\vee)_a \circ f_t^\vee = f_s^\vee \circ (W^\vee)_a$이다. 합성과 항등에 관한 식은 같은 항목의 (2), 동형사상에 관한 문장은 그 (3)을 성분마다 쓴 것이다.

(ii) 쌍대사상의 (1)에 의해 $f$를 $f^\vee$로 보내는 함수는 선형이다. $\eta$에 관한 (2)의 둘째 문장은 (1)의 (ii)를 쓰지 않고 아래에서 증명하므로 여기서 쓴다. $f^\vee = 0$이면 $f^{\vee\vee} = 0$이고 $\eta_W \circ f = f^{\vee\vee} \circ \eta_V = 0$이며 $\eta_W$의 성분은 단사이므로 $f = 0$이다. 따라서 단사이다. $h : W^\vee \to V^\vee$가 $Q^{\mathrm{op}}$의 표현의 사상이라 하자. $f = \eta_W^{-1} \circ h^\vee \circ \eta_V : V \to W$는 사상이다. $\eta_W \circ f = h^\vee \circ \eta_V$와 $\eta_W \circ f = f^{\vee\vee} \circ \eta_V$에서 $h^\vee \circ \eta_V = f^{\vee\vee} \circ \eta_V$이고 $\eta_V$의 성분은 전사이므로 $h^\vee = (f^\vee)^\vee$이다. 앞에서 보인 단사성을 $Q^{\mathrm{op}}$의 표현 $W^\vee$, $V^\vee$ 사이의 사상 $h - f^\vee$에 쓰면 $h = f^\vee$이다.

**(2)의 증명.** [[dual-space|쌍대공간과 쌍대기저]]의 (3)에 의해 $V_i^\vee$는 유한차원이고 차원이 $V_i$와 같다. 그 항목의 (5)의 (ii)에 의해 $\eta_{V_i}$는 동형사상이다. 쌍대사상의 (6)에 의해 $(V_a)^{\vee\vee} \circ \eta_{V_{\mathsf{s}(a)}} = \eta_{V_{\mathsf{t}(a)}} \circ V_a$이고 $(V_a)^{\vee\vee} = (V^{\vee\vee})_a$이므로 $\eta_V$는 사상이고 동형사상이다. $f^{\vee\vee} \circ \eta_V = \eta_W \circ f$는 같은 (6)을 $f_i$에 쓴 것이다. $V \cong W$이면 (1)의 (i)에 의해 $V^\vee \cong W^\vee$이다. $V^\vee \cong W^\vee$이면 방금 것을 $Q^{\mathrm{op}}$의 표현에 써서 $V \cong V^{\vee\vee} \cong W^{\vee\vee} \cong W$이다. $Y$가 $Q^{\mathrm{op}}$의 유한차원 표현이면 $Y^\vee$는 $Q$의 유한차원 표현이고 $Y \cong (Y^\vee)^\vee$이다.

**(3)의 증명.** (i) 꼭짓점 $i$를 하나 잡고 첨자를 빼고 쓴다. $\operatorname{Ran} f = \operatorname{Ker} g$이다. $g \circ f = 0$이므로 $f^\vee \circ g^\vee = 0$이고 $\operatorname{Ran} g^\vee \subseteq \operatorname{Ker} f^\vee$이다. 거꾸로 $\varphi \in W^\vee$이고 $f^\vee(\varphi) = \varphi \circ f = 0$이라 하자. $\varphi$는 $\operatorname{Ran} f = \operatorname{Ker} g$에서 $0$이므로, $g(y) = g(y')$이면 $\varphi(y) = \varphi(y')$이다. 따라서 $\psi_0(g(y)) = \varphi(y)$로 함수 $\psi_0 : \operatorname{Ran} g \to F$가 정해지고 이것은 선형이다. [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (2)에 의해 $\operatorname{Ran} g$의 기저를 $X$의 기저로 늘릴 수 있고, 쌍대공간과 쌍대기저의 (1)에 의해 $\operatorname{Ran} g$의 기저에서는 $\psi_0$의 값을, 늘린 부분에서는 $0$을 값으로 갖는 $\psi \in X^\vee$가 있다. $\psi$는 $\operatorname{Ran} g$에서 $\psi_0$과 같으므로 $g^\vee(\psi) = \psi \circ g = \varphi$이다.

(ii) $f$가 단사이면 영표현 $0$에서 오는 $0 \to V \xrightarrow{f} W$가 $V$에서 완전하므로 (i)에 의해 $\operatorname{Ran} f^\vee$는 $V^\vee$에서 영표현 $0^\vee$로 가는 사상의 핵, 곧 $V^\vee$이다. $f$가 전사이면 $V \xrightarrow{f} W \to 0$이 $W$에서 완전하므로 $\operatorname{Ker} f^\vee$는 $0^\vee$에서 오는 사상의 상, 곧 $0$이다. $f^\vee$가 전사이면 방금 보인 것을 $Q^{\mathrm{op}}$에서 $f^\vee$에 써서 $f^{\vee\vee}$가 단사이고, $f = \eta_W^{-1} \circ f^{\vee\vee} \circ \eta_V$이므로 $f$는 단사이다. $f^\vee$가 단사이면 같은 식에서 $f^{\vee\vee}$가 전사이고 $f$는 전사이다. 짧은 완전열에 관한 문장은 이것과 (i)이다.

**(4)의 증명.** $j : U \to V$를 포함 사상이라 하자. $\varphi \in V_i^\vee$에서 $j_i^\vee(\varphi)$는 $\varphi$의 $U_i$로의 제한이므로 $U^{\perp} = \operatorname{Ker} j^\vee$이고, 따라서 $V^\vee$의 부분표현이다. $0 \to U \to V \to V/U \to 0$에 (3)의 (ii)를 쓰면 $0 \to (V/U)^\vee \to V^\vee \xrightarrow{j^\vee} U^\vee \to 0$이 짧은 완전열이다. [[subrepresentation-and-quotient-representation|퀴버의 부분표현과 몫표현]]의 (4)에 의해 $(V/U)^\vee \cong \operatorname{Ker} j^\vee = U^{\perp}$이고 $V^\vee/U^{\perp} \cong U^\vee$이다.

$T$가 $V^\vee$의 부분표현일 때 $i$에서 $\{x \in V_i : \text{모든 } \varphi \in T_i\text{에서 } \varphi(x) = 0\}$인 묶음을 $T^{\ast}$로 쓰자. $x$가 이 집합에 속하는 것은 정확히 $\eta_{V_i}(x) \in (T^{\perp})_i$일 때이므로 $T^{\ast} = \eta_V^{-1}(T^{\perp})$이고, 이것은 $V$의 부분표현이다. $U_i \subseteq (U^{\perp})^{\ast}_i$는 분명하다. $x \in V_i$이고 $x \notin U_i$이면 $x + U_i$는 $V_i/U_i$의 $0$이 아닌 원소이므로, 쌍대공간과 쌍대기저의 (4)에 의해 $\psi(x + U_i) = 1$인 $\psi \in (V_i/U_i)^\vee$가 있다. $\psi \circ \pi_{U_i}$는 $U^{\perp}_i$에 속하고 $x$에서 값이 $1$이므로 $x \notin (U^{\perp})^{\ast}_i$이다. 따라서 $(U^{\perp})^{\ast} = U$이다. $T \subseteq (T^{\ast})^{\perp}$도 정의에서 나온다. $U^{\perp} \cong (V/U)^\vee$이므로 $\underline{\dim}\,U^{\perp} = \underline{\dim}\,V - \underline{\dim}\,U$이고, 이것을 $T$에 쓰면 $\underline{\dim}\,T^{\ast} = \underline{\dim}\,T^{\perp} = \underline{\dim}\,V - \underline{\dim}\,T$이다. 그러므로 $\underline{\dim}(T^{\ast})^{\perp} = \underline{\dim}\,T$이고 부분표현과 몫표현의 (5)의 (iii)에 의해 $(T^{\ast})^{\perp} = T$이다. 두 대응이 서로 역이므로 전단사이다. $U \subseteq U'$이면 정의에서 $U'^{\perp} \subseteq U^{\perp}$이고, $U'^{\perp} \subseteq U^{\perp}$이면 $U = (U^{\perp})^{\ast} \subseteq (U'^{\perp})^{\ast} = U'$이다.

**(5)의 증명.** $V = \bigoplus_{k=1}^{n} V^{(k)}$라 하고, $V$의 포함 사상과 사영을 $\iota_k$, $\operatorname{pr}_k$로, $\bigoplus_{k=1}^{n} (V^{(k)})^\vee$의 것을 $\iota'_k$, $\operatorname{pr}'_k$로 쓰자. 진술의 $\operatorname{pr}_k$는 $\operatorname{pr}'_k$이다. [[direct-sum-of-quiver-representations|퀴버의 표현의 직합]]의 (1)의 (i)의 세 관계식의 쌍대사상을 취하면 $\iota_k^\vee \circ \operatorname{pr}_k^\vee = 1$, $l \ne k$이면 $\iota_k^\vee \circ \operatorname{pr}_l^\vee = 0$, $\sum_{k=1}^{n} \operatorname{pr}_k^\vee \circ \iota_k^\vee = 1_{V^\vee}$이다. 그 항목의 (1)의 (ii)에 의해 $g = \sum_{k=1}^{n} \iota'_k \circ \iota_k^\vee$이다. $h = \sum_{k=1}^{n} \operatorname{pr}_k^\vee \circ \operatorname{pr}'_k$로 두면 $h \circ g = \sum_{k=1}^{n} \operatorname{pr}_k^\vee \circ \iota_k^\vee = 1_{V^\vee}$이고 $g \circ h = \sum_{k=1}^{n} \iota'_k \circ \operatorname{pr}'_k$는 항등사상이다. 따라서 $g$는 동형사상이다. 영표현에 관한 문장은 (2)의 차원벡터의 등식이다.

**(6)의 증명.** (2)에 의해 $\underline{\dim}\,\mathsf{S}_i^\vee = e_i$이고 모든 화살표에서 영사상이다. [[representation-of-a-quiver|퀴버의 표현과 사상]]의 (6)의 (ii)를 $Q^{\mathrm{op}}$에 쓴다.
:::

## 예시와 반례

:::example[화살표 하나의 표현의 쌍대]
$1 \to 2$에서 $V_1 = F^2$, $V_2 = F$이고 $V_a$가 행렬 $(1 \;\; 0)$으로 정해진 표현의 쌍대표현은 $2 \to 1$의 표현이고, 쌍대기저로 적은 행렬은 전치행렬 $\begin{pmatrix} 1 \\ 0 \end{pmatrix}$입니다. $V_a$는 전사이고 단사가 아니며, 쌍대는 단사이고 전사가 아닙니다. $V_1$의 핵의 방향이 주는 부분표현 $\mathsf{S}_1$은 쌍대표현에서 몫표현 $\mathsf{S}_1$로 나타납니다.
:::

:::example[부분표현의 목록 뒤집기]
$1 \to 2$에서 $V_1 = V_2 = F$, $V_a = i_F$이면 부분표현은 $0 \subseteq U \subseteq V$의 셋이고 $U$는 $2$에서만 $0$이 아닙니다. $2 \to 1$의 표현 $V^\vee$의 부분표현은 $V^{\perp} = 0$, $U^{\perp}$, $0^{\perp} = V^\vee$이고, $U^{\perp}$는 $1$에서만 $0$이 아닙니다. 순서가 뒤집혔고 꼭짓점도 바뀌었습니다.
:::

:::counterexample[무한차원이면 쌍대표현이 더 클 수 있다]
꼭짓점이 하나이고 화살표가 없는 퀴버의 표현으로, 유한 개를 뺀 항이 모두 $0$인 $F$의 원소의 열의 공간 $V$를 봅시다. $V$의 $n$번째 자리만 $1$인 열을 $\delta_n$이라 하면, 범함수 $\varphi \in V^\vee$는 값의 열 $(\varphi(\delta_1), \varphi(\delta_2), \dots)$로 정해지고 어떤 열이든 나옵니다. $F$가 원소 $0$, $1$만 갖는 체라 합시다. $V$의 원소는 이진법으로 적은 $0$ 이상인 정수와 하나씩 짝지어지므로 $x_1, x_2, \dots$로 모두 늘어놓을 수 있습니다. $V$와 $V^\vee$가 동형이라면 $V^\vee$의 원소도 $\varphi_1, \varphi_2, \dots$로 모두 늘어놓을 수 있습니다. 그런데 모든 $n$에서 $\varphi(\delta_n) = \varphi_n(\delta_n) + 1$인 범함수 $\varphi$는 이 가운데 어느 것과도 다릅니다. 그러므로 둘은 동형이 아닙니다. 유한차원이면 (2)의 차원벡터의 등식 때문에 이 퀴버에서 $V$와 $V^\vee$가 늘 동형입니다.
:::

## 확인 질문

:::check[부분표현 U 의 쌍대표현이 쌍대표현의 부분표현일까요?]
일반으로는 그렇지 않습니다. 포함 사상 $U \to V$의 쌍대는 전사인 사상 $V^\vee \to U^\vee$이므로 $U^\vee$는 $V^\vee$의 몫표현과 동형입니다. $V^\vee$의 부분표현과 동형인 것은 $(V/U)^\vee$입니다. $U$가 직합인자이면 (5)에 의해 $U^\vee$도 직합인자와 동형입니다.
:::

:::check[퀴버가 자기의 반대 퀴버와 같으면 모든 표현이 자기의 쌍대표현과 동형일까요?]
그렇지 않을 수 있습니다. 고리의 개수가 $m$이고 꼭짓점이 하나인 퀴버는 $Q^{\mathrm{op}} = Q$입니다. $m = 2$이고 $V_1 = F^2$에서 두 고리의 행렬이 $E_{1,1} = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$, $E_{1,2} = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이면 두 상의 합은 $1$차원이지만, 전치행렬 $E_{1,1}$, $E_{2,1}$의 상의 합은 $2$차원입니다. 상의 합의 차원은 동형인 표현에서 같으므로 둘은 동형이 아닙니다.
:::
