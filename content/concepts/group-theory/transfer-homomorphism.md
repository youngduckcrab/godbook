---
title: 이행 준동형
title_en: The Transfer Homomorphism
aliases: [이행, 이행 사상, 군의 이행, transfer, transfer map, Verlagerung]
kind: theorem
field: group-theory
msc: ["20D20", "20J06"]
level: undergrad
summary: 지표가 유한한 부분군 H 가 있으면 큰 군에서 H 를 교환자 부분군으로 나눈 아벨군으로 가는 준동형이 하나 정해진다. 잉여류의 대표를 옮길 때마다 생기는 H 의 원소를 모두 곱한 것이고, 대표를 어떻게 잡아도 같다. 순환 부분군의 궤도로 계산하는 식을 적고, 자명한 계수의 1차 여제한 사상이 이 준동형에서 나온다는 것을 보인다.
requires: [group, subgroup, lagrange-theorem, schreier-transversal, sum-over-a-finite-set-in-an-abelian-group, commutator-subgroup, quotient-group, homomorphism-through-a-quotient, cyclic-subgroup, group-action-examples, orbit-of-an-action, g-module, low-degree-cocycles, corestriction, group-of-units-modulo-n, complements-of-an-abelian-normal-subgroup]
proof: full
sources:
  - ref: vendramin-transfer
    loc: "Lemma, transfer.tex:51–70; Theorem, transfer.tex:88–109; Definition, transfer.tex:113–123; Lemma, transfer.tex:179–227; Exercise [Gauss' lemma], transfer.tex:249–273; Proposition, transfer.tex:335–355; Exercise, transfer.tex:359–367"
    checked: original
    note: "출처의 이행 준동형은 왼쪽 대표계 R 에 대한 d(R, gR) = ∏ α(r^{-1}s) 이고(α 는 H → H/[H,H]), rH = sH 인 쌍에 대해 곱한다. s = gt 이면 r = rep(gt) 이므로 이 항목의 식과 같다. (1)을 출처는 d 의 성질로 보이고 이 항목은 대표를 직접 옮겨 보인다. (2)는 출처에서 치환의 순환마디로 적은 것과 같은 식이다. (3)의 끝 문장은 출처에서 H = Z(G) 인 Proposition 과, 중심에 포함된 부분군에 대한 연습문제로 나온다. 예시 '소수를 법으로 하는 곱셈군과 부호'는 출처의 Gauss' lemma 연습문제와 같은 군, 같은 대표계의 계산이다."
  - ref: mathlib4-group-cohomology
    loc: "GroupTheory/Transfer.lean:46 (diff), 146 (transfer), 159 (transfer_eq_prod_quotient_orbitRel_zpowers_quot), 204 (transfer_eq_pow), 222 (transfer_center_eq_pow)"
    checked: original
    note: "출처는 H 에서 아벨군으로 가는 준동형 ϕ 마다 이행을 정의한다. ϕ 를 H 에서 H/⟨Comm(H)⟩ 로의 표준 준동형으로 잡은 것이 이 항목의 V 이다. (3)의 조건은 transfer_eq_pow 의 가정과 같은 꼴이다."
  - ref: mathcomp-finmodule
    loc: "transfer, finmodule.v:436, transferM, finmodule.v:439, transfer_indep, finmodule.v:452, transfer_cycle_expansion, finmodule.v:534"
    checked: original
    note: "출처는 유한군 G 의 부분군 H 에서 상이 아벨군인 준동형 α 마다 오른쪽 잉여류의 대표로 이행을 정의한다. transferM 과 transfer_indep 가 이 항목의 (1)에, ⟨g⟩ 의 궤도마다 인자를 하나씩 곱하는 transfer_cycle_expansion 이 (2)에 해당한다. 이 항목은 왼쪽 잉여류를 쓰고, G 가 무한군이어도 H 의 지표가 유한하면 된다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이며, $H$가 $G$의 [[subgroup|부분군]]이고 그 [[lagrange-theorem|지표]]가 유한하다고 하자. 왼쪽 대표계 $T$와 대표 $\operatorname{rep}_T(g) \in T \cap gH$는 [[schreier-transversal|슈라이어 대표계]]의 것이고, $\langle \operatorname{Comm}(H) \rangle$는 $H$의 [[commutator-subgroup|교환자 부분군]]이다. [[quotient-group|몫군]] $H/\langle \operatorname{Comm}(H) \rangle$는 아벨군이고, $h \in H$의 잉여류를 $\bar{h}$로 쓴다. 이 아벨군의 원소의 유한집합 위의 곱 $\prod$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]을 곱셈 표기로 쓴 것이다.

**이행 준동형.** $T$가 $H$의 왼쪽 대표계일 때 $g \in G$와 $t \in T$에 대하여 $t_g = \operatorname{rep}_T(gt)$로 쓰면 $t_g^{-1}gt \in H$이다.
$$
V_H^G(g) = \prod_{t \in T} \overline{t_g^{-1}gt}
$$
로 정한 함수 $V_H^G : G \to H/\langle \operatorname{Comm}(H) \rangle$를 $G$에서 $H$로의 **이행 준동형**(transfer homomorphism)이라 한다. 아래 (1)에 의해 이것은 $T$에 상관없다. $H$가 아벨군이면 $\langle \operatorname{Comm}(H) \rangle = \{e\}$이므로 $\bar{h}$를 $h$로 읽어 $V_H^G : G \to H$로 본다.

다음이 성립한다.

1. (준동형) $V_H^G$는 $T$에 상관없고 군 준동형이다.
2. (궤도로 계산하기) $g \in G$라 하자. [[cyclic-subgroup|순환 부분군]] $\langle g \rangle$는 $G/H$에 [[group-action-examples|왼쪽 곱]]으로 작용한다. 그 [[orbit-of-an-action|궤도]]를 겹치지 않게 $O_1, \dots, O_r$이라 하고, $i$마다 $s_iH \in O_i$인 $s_i \in G$를 하나 잡고 $n_i = |O_i|$라 하자. 그러면 $s_i^{-1}g^{n_i}s_i \in H$이고
   $$
   \begin{gathered}
   \sum_{i=1}^{r} n_i = [G : H], \\
   V_H^G(g) = \prod_{i=1}^{r} \overline{s_i^{-1}g^{n_i}s_i}
   \end{gathered}
   $$
   이다.
3. (거듭제곱이 되는 경우) $g \in G$가, 모든 $s \in G$와 모든 자연수 $k$에서 $s^{-1}g^ks \in H$이면 $s^{-1}g^ks = g^k$라는 조건을 만족한다고 하자. 그러면 $g^{[G : H]} \in H$이고 $V_H^G(g) = \overline{g^{[G : H]}}$이다. 특히 $H$가 $G$의 중심 $Z(G)$에 포함되면 모든 $g \in G$에서 $V_H^G(g) = g^{[G : H]}$이고, 따라서 $g$를 $g^{[G : H]}$로 보내는 함수는 준동형 $G \to H$이다.
4. (여제한 사상과의 관계) $A$가 자명한 [[g-module|G-가군]]이고 $\psi : H \to A$가 준동형이라 하자. $\bar{\psi}(\bar{h}) = \psi(h)$인 준동형 $\bar{\psi} : H/\langle \operatorname{Comm}(H) \rangle \to A$가 정확히 하나 있고, $H^1(G, A)$에서
   $$
   \operatorname{cor}_H^G[\psi] = [\bar{\psi} \circ V_H^G]
   $$
   이다. $\operatorname{cor}_H^G$는 [[corestriction|여제한 사상]]이다.
:::

:::english
Let $G$ be a group with identity $e$ and $H$ a subgroup of $G$ of finite index. Left transversals $T$ and representatives $\operatorname{rep}_T(g) \in T \cap gH$ are those of the entry on Schreier transversals, and $\langle \operatorname{Comm}(H) \rangle$ is the commutator subgroup of $H$. The quotient group $H/\langle \operatorname{Comm}(H) \rangle$ is abelian, and we write $\bar{h}$ for the coset of $h \in H$. Products $\prod$ over a finite set in this abelian group are the sums of the entry on sums over a finite set in an abelian group, written multiplicatively.

**The transfer homomorphism.** Let $T$ be a left transversal of $H$. For $g \in G$ and $t \in T$ write $t_g = \operatorname{rep}_T(gt)$; then $t_g^{-1}gt \in H$. The function $V_H^G : G \to H/\langle \operatorname{Comm}(H) \rangle$ defined by
$$
V_H^G(g) = \prod_{t \in T} \overline{t_g^{-1}gt}
$$
is called the **transfer homomorphism** from $G$ to $H$. By (1) below it does not depend on $T$. If $H$ is abelian, then $\langle \operatorname{Comm}(H) \rangle = \{e\}$, and reading $\bar{h}$ as $h$ we regard it as $V_H^G : G \to H$.

The following hold.

1. (Homomorphism) $V_H^G$ does not depend on $T$, and it is a group homomorphism.
2. (Computation by orbits) Let $g \in G$. The cyclic subgroup $\langle g \rangle$ acts on $G/H$ by left multiplication. Let $O_1, \dots, O_r$ be its orbits, listed without repetition, choose for each $i$ an $s_i \in G$ with $s_iH \in O_i$, and put $n_i = |O_i|$. Then $s_i^{-1}g^{n_i}s_i \in H$ and
   $$
   \begin{gathered}
   \sum_{i=1}^{r} n_i = [G : H], \\
   V_H^G(g) = \prod_{i=1}^{r} \overline{s_i^{-1}g^{n_i}s_i}.
   \end{gathered}
   $$
3. (When the transfer is a power) Suppose that $g \in G$ satisfies the following condition: for all $s \in G$ and all natural numbers $k$, if $s^{-1}g^ks \in H$ then $s^{-1}g^ks = g^k$. Then $g^{[G : H]} \in H$ and $V_H^G(g) = \overline{g^{[G : H]}}$. In particular, if $H$ is contained in the center $Z(G)$ of $G$, then $V_H^G(g) = g^{[G : H]}$ for all $g \in G$, and hence the function sending $g$ to $g^{[G : H]}$ is a homomorphism $G \to H$.
4. (Relation to corestriction) Let $A$ be a trivial $G$-module and $\psi : H \to A$ a homomorphism. There is exactly one homomorphism $\bar{\psi} : H/\langle \operatorname{Comm}(H) \rangle \to A$ with $\bar{\psi}(\bar{h}) = \psi(h)$, and in $H^1(G, A)$
   $$
   \operatorname{cor}_H^G[\psi] = [\bar{\psi} \circ V_H^G],
   $$
   where $\operatorname{cor}_H^G$ is the corestriction map.
:::

## 직관

$H$의 왼쪽 잉여류마다 대표 $t$를 하나씩 세워 두고 $g$를 왼쪽에 곱하면, $gt$는 어떤 잉여류에 들어가지만 그 잉여류의 대표와 같다는 보장은 없습니다. 어긋난 만큼이 $H$의 원소 $t_g^{-1}gt$입니다. 이행 준동형은 이 어긋남을 모든 대표에 대해 곱한 것입니다. 곱하는 순서를 정해 줄 방법이 없으므로 $H$를 교환자 부분군으로 나눈 아벨군에서 곱합니다.

대표를 바꾸면 어긋남 하나하나는 바뀌지만, 한 곳에서 늘어난 만큼이 다른 곳에서 줄어들어 전체의 곱은 그대로입니다.

(2)는 $g$를 되풀이해 곱하면 잉여류들이 고리를 이루며 돈다는 것을 씁니다. 고리를 도는 동안에는 대표를 $s, gs, g^2s, \dots$로 잡아 어긋남이 없게 하고, 한 바퀴를 돌아 처음으로 올 때 한꺼번에 어긋남 $s^{-1}g^ns$를 적습니다.

[[complements-of-an-abelian-normal-subgroup|아벨군인 정규부분군의 여부분군]]에서 두 대표계의 차이 $d(S, T)$를 만들 때도 같은 잉여류의 두 원소를 견주었습니다. 거기서는 $s_Ct_C^{-1}$을, 여기서는 $t_g^{-1}(gt)$처럼 대표의 역원을 왼쪽에 둔 것을 곱합니다. $H$가 정규부분군이 아니면 앞의 꼴은 $H$의 원소가 아닐 수 있습니다.

## 증명

:::idea
대표를 바꾸거나 $g$를 합성할 때 생기는 인자가 전단사인 자리바꿈 $t \to t_g$에 의해 지워지거나 묶인다. (4)는 여제한 사상의 $1$차의 식에 자명한 작용을 넣은 것이다.
:::

:::hint
다른 대표계의 원소는 $th_t$($h_t \in H$)로 적힌다. $gth_t$의 대표는 $t_gh_{t_g}$이다.
:::

:::hint
(2)에서는 궤도마다 $s, gs, \dots, g^{n-1}s$를 대표로 잡는다.
:::

:::proof
$g \in G$라 하자. $t$를 $t_g$로 보내는 함수 $T \to T$는 전단사이다. $t_g = t'_g$이면 $gtH = gt'H$이고 $tH = t'H$이므로 $t = t'$이고, $T$는 유한집합이다. 슈라이어 대표계의 (1)의 (i)에 의해 $t_g^{-1}gt \in H$이다.

**(1)** $T'$도 $H$의 왼쪽 대표계라 하자. $t \in T$마다 $\operatorname{rep}_{T'}(t) = th_t$인 $h_t \in H$가 하나 있고, $t$를 $th_t$로 보내는 함수 $T \to T'$은 전단사이다. $gth_tH = gtH = t_gH$이므로 $gth_t$의 $T'$에서의 대표는 $t_gh_{t_g}$이다. $T'$으로 만든 곱의 인자는
$$
\begin{aligned}
&(t_gh_{t_g})^{-1}\,g\,(th_t) \\
&\quad = h_{t_g}^{-1}\,(t_g^{-1}gt)\,h_t
\end{aligned}
$$
이다. $H/\langle \operatorname{Comm}(H) \rangle$는 아벨군이므로 합의 (4)에 의해 $T'$으로 만든 곱은 $\bigl(\prod_t \overline{h_{t_g}}\bigr)^{-1} \prod_t \overline{t_g^{-1}gt} \prod_t \overline{h_t}$이고, $t \to t_g$가 전단사이므로 합의 (3)에 의해 양 끝은 서로 지워진다.

$g, k \in G$라 하자. $t \in T$에 대하여 $t' = t_k$로 두면 슈라이어 대표계의 (1)의 (iii)에 의해 $gkt$의 대표는 $gt'$의 대표 $t'_g$이다.
$$
\begin{aligned}
&(t'_g)^{-1}gkt \\
&\quad = \bigl((t'_g)^{-1}gt'\bigr)\bigl(t'^{-1}kt\bigr)
\end{aligned}
$$
를 $t \in T$에 대해 곱하고, $t$를 $t' = t_k$로 보내는 함수가 전단사라는 것을 쓰면 $V_H^G(gk) = V_H^G(g)\,V_H^G(k)$이다.

**(2)** 궤도 $O_i$를 보고 $s = s_i$로 쓰자. $j \ge 0$인 정수마다 $g^jsH \in O_i$이고 $O_i \subseteq G/H$는 유한집합이므로, $g^jsH = g^lsH$이고 $0 \le j < l$인 $j$, $l$이 있다. 그러면 $g^{l-j}sH = sH$이다. $g^nsH = sH$인 자연수 $n$ 가운데 가장 작은 것을 $n$이라 하자. $sH, gsH, \dots, g^{n-1}sH$는 서로 다르다. 그 가운데 둘이 같으면 $n$보다 작은 자연수 $n'$에서 $g^{n'}sH = sH$이기 때문이다. 정수 $j$를 $j = qn + j'$, $0 \le j' < n$으로 적으면 $g^jsH = g^{j'}sH$이다. 따라서 $O_i = \{g^jsH : 0 \le j \le n - 1\}$이고 $n = n_i$이다. $g^{n_i}sH = sH$이므로 $s^{-1}g^{n_i}s \in H$이다.

궤도들은 $G/H$의 분할이므로 $\sum_i n_i = |G/H| = [G : H]$이고
$$
\begin{aligned}
T = \{&g^js_i : 1 \le i \le r, \\
&0 \le j \le n_i - 1\}
\end{aligned}
$$
은 $H$의 왼쪽 대표계이며 여기에 적은 원소는 서로 다른 잉여류에 있다. (1)에 의해 이 $T$로 $V_H^G(g)$를 계산해도 된다. $j < n_i - 1$이면 $t = g^js_i$에서 $gt = g^{j+1}s_i \in T$이므로 $t_g = gt$이고 인자는 $\bar{e}$이다. $j = n_i - 1$이면 $gt = g^{n_i}s_i \in s_iH$이므로 $t_g = s_i$이고 인자는 $\overline{s_i^{-1}g^{n_i}s_i}$이다. 합의 (8)로 $i$마다 묶으면 주어진 식이 된다.

**(3)** (2)에서 $s_i^{-1}g^{n_i}s_i \in H$이므로 조건에 의해 $s_i^{-1}g^{n_i}s_i = g^{n_i}$이고 $g^{n_i} \in H$이다. 따라서 $g^{[G : H]} = \prod_i g^{n_i} \in H$이고 $V_H^G(g) = \prod_i \overline{g^{n_i}} = \overline{g^{[G : H]}}$이다.

$H \subseteq Z(G)$라 하자. $s^{-1}g^ks = z \in H$이면 $g^k = szs^{-1} = z$이므로 모든 $g$가 조건을 만족한다. $H$는 아벨군이므로 $\bar{h}$를 $h$로 읽고, (1)에서 끝 문장이 나온다.

**(4)** $A$가 아벨군이므로 교환자 부분군의 (5)에 의해 $\langle \operatorname{Comm}(H) \rangle \subseteq \operatorname{Ker} \psi$이고, [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (1)에 의해 $\bar{\psi}$가 정확히 하나 있다. [[low-degree-cocycles|낮은 차수의 코사이클]]의 (4)에 의해 $\psi \in Z^1(H, A)$이다. 여제한 사상의 (3)의 (ii)에서 작용이 자명하므로, $\operatorname{cor}_H^G[\psi]$는 $g$에서의 값이
$$
\sum_{t \in T} \psi(t_g^{-1}gt)
$$
인 함수의 류이다. 합의 (5)의 (i)을 $\bar{\psi}$에 쓰면 이 값은 $\bar{\psi}(V_H^G(g))$이다.
:::

## 예시와 반례

:::example[대칭군 S₃ 의 두 부분군]
$\sigma = (1\ 2\ 3)$, $\tau = (1\ 2)$라 합시다. $H = \{e, \tau\}$이면 지표가 $3$입니다. $\langle \sigma \rangle$는 세 잉여류를 한 궤도로 돌므로 $V(\sigma) = \sigma^3 = e$입니다. $\tau H = H$이므로 $\langle \tau \rangle$의 궤도는 크기가 $1$인 $\{H\}$와 크기가 $2$인 것 하나이고, $V(\tau) = \tau \cdot s^{-1}\tau^2s = \tau$입니다. 곧 $V_H^{S_3}$은 짝치환을 $e$로, 홀치환을 $\tau$로 보냅니다. $H = \{e, \sigma, \sigma^2\}$이면 지표가 $2$이고, $\sigma$는 두 잉여류를 모두 제자리에 두므로 $V(\sigma) = \sigma \cdot \tau^{-1}\sigma\tau = \sigma\sigma^{-1} = e$이며, $V(\tau) = \tau^2 = e$입니다. 이때 $V_H^{S_3}$은 자명한 준동형입니다.
:::

:::example[소수를 법으로 하는 곱셈군과 부호]
$p$가 홀수인 소수이고 $G = U(p)$가 [[group-of-units-modulo-n|법 n의 단원군]], $H = \{[1], [-1]\}$이라 합시다. $G$는 아벨군이므로 (3)에 의해 $V_H^G(x) = x^{(p-1)/2}$입니다. 대표계를 $T = \{[1], [2], \dots, [\tfrac{p-1}{2}]\}$로 잡으면 $t \in T$에 대한 인자는 $xt \in T$이면 $[1]$, 아니면 $[-1]$입니다. 따라서 $x^{(p-1)/2}$은 $xt \notin T$인 $t$의 개수만큼 $[-1]$을 곱한 것입니다. 이차 잉여를 다루는 가우스 보조정리의 계산이 이것입니다.
:::

:::counterexample[지표를 거듭제곱하는 함수는 준동형이 아닐 수 있다]
$H$가 중심에 포함되지 않으면 (3)의 끝 문장은 성립하지 않을 수 있습니다. $S_3$에서 $H = \{e, \tau\}$의 지표는 $3$이고, $g$를 $g^3$으로 보내는 함수는 $\tau$를 $\tau$로, $(1\ 3)$을 $(1\ 3)$으로, 두 호환의 곱인 길이 $3$인 순환치환을 $e$로 보냅니다. $\tau \cdot (1\ 3) \ne e$이므로 준동형이 아닙니다.
:::

## 확인 질문

:::check[$H = G$이면 $V_G^G$는 어떤 준동형인가?]
$T = \{e\}$로 잡으면 $e_g = e$이고 $V_G^G(g) = \bar{g}$입니다. 곧 $G$에서 $G/\langle \operatorname{Comm}(G) \rangle$로의 표준 준동형입니다.
:::

:::check[$G = (\mathbb{Z}, +)$이고 $H = m\mathbb{Z}$이면 $V_H^G$는 어떤 함수인가?]
$G$가 아벨군이므로 (3)에 의해 각 정수 $g$를 $m \cdot g$로 보냅니다. $m\mathbb{Z}$로의 동형사상입니다.
:::
