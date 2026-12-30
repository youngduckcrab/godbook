---
title: 0차와 −1차의 테이트 코호몰로지 군
title_en: Tate Cohomology Groups in Degrees 0 and −1
aliases: [테이트 코호몰로지 군, 0차 테이트 코호몰로지, -1차 테이트 코호몰로지, 불변원을 노름으로 나눈 몫, 노름의 핵, Tate cohomology, Tate cohomology group]
kind: theorem
field: group-theory
msc: ["20J06"]
level: undergrad
summary: 유한군 G 의 가군 A 에서 불변원의 군을 노름 전체로 나눈 몫과, 노름이 0인 원소의 군을 ga − a 꼴의 원소가 생성하는 부분군으로 나눈 몫을 정의한다. 짧은 완전열에서 두 군은 뱀 준동형으로 이어지고 다시 1차 코호몰로지로 이어진다. 순환군이면 뒤의 군은 1차 코호몰로지 군과 같은데, 그 동형은 생성원을 골라야 정해진다.
requires: [g-module, invariants-and-norm-map, cohomology-groups-of-a-group, coinduced-module-of-functions, low-degree-exact-sequence, long-exact-sequence-in-group-cohomology, exact-sequence-of-modules, snake-lemma, first-cohomology-of-a-cyclic-group, cyclic-subgroup, induced-maps-in-group-cohomology, homomorphism-through-a-quotient, subgroups-of-a-quotient-group, subgroup-generated-by-a-subset, sum-over-a-finite-set-in-an-abelian-group, group-basic-properties, finitely-generated-abelian-group, subgroups-of-finitely-generated-abelian-groups, fundamental-theorem-of-finitely-generated-abelian-groups, first-cohomology-examples]
proof: full
sources:
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2.1절, Definition 2.2 와 그 뒤의 그림과 완전열 pp.15–16; 2.4절, Proposition 2.14 p.21"
    checked: original
    note: "출처는 모든 정수 차수의 테이트 코호몰로지 군을 정의하고 0차와 −1차를 이 항목의 두 몫으로 적는다. 뱀 보조정리를 노름이 주는 사상에 써서 −1차에서 0차로 가는 사상을 얻고, 0차에서 1차로 가는 사상이 잘 정의되는 것을 그림에서 확인하는 것도 출처와 같다. 출처는 노름을 G-여불변 몫 위의 사상으로 적고 군 호몰로지까지 이어진 완전열을 만든다. 이 항목은 군 호몰로지를 쓰지 않고, 아홉 군의 완전열만 원소로 증명한다. 자명한 작용에서 정수의 0차가 ℤ/|G|ℤ 이고 유리수의 군이 0 이라는 것은 출처의 Proposition 2.14 에도 있다. 예시와 확인 질문에서 계산하는 값이다."
  - ref: class-field-theory-lean
    loc: "TateCohomology.lean:128 (zeroIso), 163 (negOneIso), 184 (zeroIsoOfIsTrivial), 200 (negOneIsoOfIsTrivial), 212 (zeroTrivialInt); FiniteCyclic/ExplicitTate.lean:100 (tateHNeg1LinearEquivH1)"
    checked: original
    note: "출처는 테이트 복합체의 0차와 −1차 코호몰로지가 이 항목의 두 몫과 동형임을 보이고, 자명한 가군에서의 꼴 (3)의 (ii)도 적는다. 유한 순환군에서 −1차와 1차가 동형이라는 것은 출처에서는 주기성의 한 경우이고, 이 항목의 (4)는 교차 준동형의 생성원에서의 값으로 적는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 유한군이고 $e$가 그 항등원이며 $A$가 [[g-module|G-가군]]이라 하자. 불변원의 군 $A^G$, 부분군 $I_GA$, 노름 사상 $\operatorname{Nm}_G$는 [[invariants-and-norm-map|불변원과 노름 사상]]의 것이고, 그 (3)에 의해 $\operatorname{Nm}_G(A) \subseteq A^G$, $I_GA \subseteq \operatorname{Ker} \operatorname{Nm}_G$이다. $H^n(G, A)$와 $[f]$는 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것이다. $G$-가군의 짧은 완전열은 [[long-exact-sequence-in-group-cohomology|군 코호몰로지의 긴 완전열]]의 것이고, 완전하다는 것은 아벨군을 $\mathbb{Z}$-가군으로 본 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것이다.

**두 몫군.**
$$
\begin{aligned}
\hat{H}^0(G, A) &= A^G / \operatorname{Nm}_G(A), \\
\hat{H}^{-1}(G, A) &= \operatorname{Ker} \operatorname{Nm}_G / I_GA
\end{aligned}
$$
로 정하고, 차례로 $G$의 $A$ 계수 **$0$차 테이트 코호몰로지 군**(Tate cohomology group in degree $0$), **$-1$차 테이트 코호몰로지 군**(in degree $-1$)이라 한다. 모자 $\hat{\ }$가 없는 $H^0(G, A) \cong A^G$, $H^{-1}(G, A) = \{0\}$과는 다른 군이다.

다음이 성립한다.

1. (위수배와 유한성)
   - (i) $\xi$가 $\hat{H}^0(G, A)$나 $\hat{H}^{-1}(G, A)$의 원소이면 $|G| \cdot \xi = 0$이다.
   - (ii) $A$가 [[finitely-generated-abelian-group|유한생성 아벨군]]이면 $\hat{H}^0(G, A)$와 $\hat{H}^{-1}(G, A)$는 유한군이다. 특히 $A$가 유한집합이면 그렇다.
2. (유도 사상) $A'$이 $G$-가군이고 $u : A \to A'$이 $G$-준동형이라 하자. $a + \operatorname{Nm}_G(A)$를 $u(a) + \operatorname{Nm}_G(A')$으로 보내는 $\hat{H}^0(G, A) \to \hat{H}^0(G, A')$과, $a + I_GA$를 $u(a) + I_GA'$으로 보내는 $\hat{H}^{-1}(G, A) \to \hat{H}^{-1}(G, A')$은 군 준동형이다. 둘을 모두 $u_*$로 쓴다. $(i_A)_*$는 항등함수이고, $w : A' \to A''$도 $G$-준동형이면 $(w \circ u)_* = w_* \circ u_*$이다. 따라서 $u$가 $G$-동형사상이면 두 $u_*$는 동형사상이다.
3. (특별한 가군)
   - (i) $G = \{e\}$이면 $\hat{H}^0(G, A) = \{0\}$이고 $\hat{H}^{-1}(G, A) = \{0\}$이다.
   - (ii) $A$가 자명한 $G$-가군이고 $m = |G|$이면 $\hat{H}^0(G, A) = A/mA$이고, $a$를 $a + \{0\}$으로 보내는 함수는 $\{a \in A : m \cdot a = 0\}$에서 $\hat{H}^{-1}(G, A)$로의 동형사상이다. 여기서 $mA = \{m \cdot a : a \in A\}$이다.
   - (iii) $D$가 덧셈 표기로 쓰는 아벨군이고 $M_G(D)$가 [[coinduced-module-of-functions|함수로 만든 쌍대유도 가군]]이면 $\hat{H}^0(G, M_G(D)) = \{0\}$이고 $\hat{H}^{-1}(G, M_G(D)) = \{0\}$이다.
4. (순환군) $G$가 [[cyclic-subgroup|순환군]]이고 $\sigma$가 그 생성원이라 하자. $[f]$를 $f(\sigma) + I_GA$로 보내는 함수
   $$
   \bar{\varepsilon}_\sigma : H^1(G, A) \to \hat{H}^{-1}(G, A)
   $$
   는 군의 동형사상이다. (2)의 $u$에 대하여 $\bar{\varepsilon}_\sigma \circ u_* = u_* \circ \bar{\varepsilon}_\sigma$이다. $k \ge 0$이 정수이고 $\sigma^k$도 $G$의 생성원이면, 모든 $\xi \in H^1(G, A)$에서 $\bar{\varepsilon}_{\sigma^k}(\xi) = k \cdot \bar{\varepsilon}_\sigma(\xi)$이다.

(5)–(7)에서 $0 \to A \xrightarrow{u} B \xrightarrow{v} C \to 0$은 $G$-가군의 짧은 완전열이다.

5. (차수를 올리는 두 준동형)
   - (i) $c \in \operatorname{Ker} \operatorname{Nm}_G \subseteq C$이고 $b \in B$가 $v(b) = c$를 만족하면, $u(a) = \operatorname{Nm}_G(b)$인 $a \in A$가 정확히 하나 있고 $a \in A^G$이다. 군 준동형 $\hat{\delta}^{-1} : \hat{H}^{-1}(G, C) \to \hat{H}^0(G, A)$로서, 이런 $c$, $b$, $a$마다 $\hat{\delta}^{-1}(c + I_GC) = a + \operatorname{Nm}_G(A)$인 것이 정확히 하나 있다.
   - (ii) $\delta^0 : C^G \to H^1(G, A)$가 [[low-degree-exact-sequence|불변원과 1차 코호몰로지의 완전열]]의 (1)의 함수이면 $\delta^0(\operatorname{Nm}_G(C)) = \{0\}$이다. 따라서 모든 $c \in C^G$에서 $\hat{\delta}^0(c + \operatorname{Nm}_G(C)) = \delta^0(c)$인 군 준동형 $\hat{\delta}^0 : \hat{H}^0(G, C) \to H^1(G, A)$가 정확히 하나 있다.
6. (아홉 군의 완전열) 다음은 완전열이다.
   $$
   \begin{aligned}
   &\hat{H}^{-1}(G, A) \xrightarrow{u_*} \hat{H}^{-1}(G, B) \\
   &\ \xrightarrow{v_*} \hat{H}^{-1}(G, C) \xrightarrow{\hat{\delta}^{-1}} \hat{H}^0(G, A) \\
   &\ \xrightarrow{u_*} \hat{H}^0(G, B) \xrightarrow{v_*} \hat{H}^0(G, C) \\
   &\ \xrightarrow{\hat{\delta}^0} H^1(G, A) \xrightarrow{u_*} H^1(G, B) \\
   &\ \xrightarrow{v_*} H^1(G, C)
   \end{aligned}
   $$
7. (자연성) $0 \to A' \xrightarrow{u'} B' \xrightarrow{v'} C' \to 0$도 $G$-가군의 짧은 완전열이고 그것에 대한 (5)의 준동형을 $\hat{\delta}'^{-1}$, $\hat{\delta}'^0$이라 하자. $\alpha : A \to A'$, $\beta : B \to B'$, $\gamma : C \to C'$이 $G$-준동형이고 $\beta \circ u = u' \circ \alpha$, $\gamma \circ v = v' \circ \beta$이면 $\alpha_* \circ \hat{\delta}^{-1} = \hat{\delta}'^{-1} \circ \gamma_*$이고 $\alpha_* \circ \hat{\delta}^0 = \hat{\delta}'^0 \circ \gamma_*$이다.
:::

:::english
Let $G$ be a finite group with identity $e$ and let $A$ be a $G$-module. The group of invariants $A^G$, the subgroup $I_GA$ and the norm map $\operatorname{Nm}_G$ are those of the entry on invariants and the norm map, and by its part (3) we have $\operatorname{Nm}_G(A) \subseteq A^G$ and $I_GA \subseteq \operatorname{Ker} \operatorname{Nm}_G$. The groups $H^n(G, A)$ and the classes $[f]$ are those of the entry on cohomology groups. Short exact sequences of $G$-modules are those of the entry on the long exact sequence, and exactness is that of modules, with abelian groups regarded as $\mathbb{Z}$-modules.

**Two quotient groups.** Put
$$
\begin{aligned}
\hat{H}^0(G, A) &= A^G / \operatorname{Nm}_G(A), \\
\hat{H}^{-1}(G, A) &= \operatorname{Ker} \operatorname{Nm}_G / I_GA.
\end{aligned}
$$
These are called the **Tate cohomology group in degree $0$** and the **Tate cohomology group in degree $-1$** of $G$ with coefficients in $A$. They are different from the groups without a hat, $H^0(G, A) \cong A^G$ and $H^{-1}(G, A) = \{0\}$.

The following hold.

1. (Multiplication by the order, and finiteness)
   - (i) If $\xi$ is an element of $\hat{H}^0(G, A)$ or of $\hat{H}^{-1}(G, A)$, then $|G| \cdot \xi = 0$.
   - (ii) If $A$ is a finitely generated abelian group, then $\hat{H}^0(G, A)$ and $\hat{H}^{-1}(G, A)$ are finite. In particular this holds if $A$ is a finite set.
2. (Induced maps) Let $A'$ be a $G$-module and $u : A \to A'$ a $G$-homomorphism. The map $\hat{H}^0(G, A) \to \hat{H}^0(G, A')$ sending $a + \operatorname{Nm}_G(A)$ to $u(a) + \operatorname{Nm}_G(A')$ and the map $\hat{H}^{-1}(G, A) \to \hat{H}^{-1}(G, A')$ sending $a + I_GA$ to $u(a) + I_GA'$ are group homomorphisms. Both are written $u_*$. The map $(i_A)_*$ is the identity, and if $w : A' \to A''$ is also a $G$-homomorphism, then $(w \circ u)_* = w_* \circ u_*$. Hence if $u$ is a $G$-isomorphism, both maps $u_*$ are isomorphisms.
3. (Special modules)
   - (i) If $G = \{e\}$, then $\hat{H}^0(G, A) = \{0\}$ and $\hat{H}^{-1}(G, A) = \{0\}$.
   - (ii) If $A$ is a trivial $G$-module and $m = |G|$, then $\hat{H}^0(G, A) = A/mA$, and the function sending $a$ to $a + \{0\}$ is an isomorphism from $\{a \in A : m \cdot a = 0\}$ to $\hat{H}^{-1}(G, A)$. Here $mA = \{m \cdot a : a \in A\}$.
   - (iii) If $D$ is an additively written abelian group and $M_G(D)$ is the coinduced module of functions, then $\hat{H}^0(G, M_G(D)) = \{0\}$ and $\hat{H}^{-1}(G, M_G(D)) = \{0\}$.
4. (Cyclic groups) Let $G$ be cyclic with generator $\sigma$. The function
   $$
   \bar{\varepsilon}_\sigma : H^1(G, A) \to \hat{H}^{-1}(G, A)
   $$
   sending $[f]$ to $f(\sigma) + I_GA$ is an isomorphism of groups. For $u$ as in (2), $\bar{\varepsilon}_\sigma \circ u_* = u_* \circ \bar{\varepsilon}_\sigma$. If $k \ge 0$ is an integer and $\sigma^k$ is also a generator of $G$, then $\bar{\varepsilon}_{\sigma^k}(\xi) = k \cdot \bar{\varepsilon}_\sigma(\xi)$ for all $\xi \in H^1(G, A)$.

In (5)–(7), $0 \to A \xrightarrow{u} B \xrightarrow{v} C \to 0$ is a short exact sequence of $G$-modules.

5. (Two degree-raising homomorphisms)
   - (i) If $c \in \operatorname{Ker} \operatorname{Nm}_G \subseteq C$ and $b \in B$ satisfies $v(b) = c$, then there is exactly one $a \in A$ with $u(a) = \operatorname{Nm}_G(b)$, and $a \in A^G$. There is exactly one group homomorphism $\hat{\delta}^{-1} : \hat{H}^{-1}(G, C) \to \hat{H}^0(G, A)$ such that $\hat{\delta}^{-1}(c + I_GC) = a + \operatorname{Nm}_G(A)$ for all such $c$, $b$, $a$.
   - (ii) If $\delta^0 : C^G \to H^1(G, A)$ is the function in part (1) of the entry on the exact sequence of invariants and first cohomology, then $\delta^0(\operatorname{Nm}_G(C)) = \{0\}$. Hence there is exactly one group homomorphism $\hat{\delta}^0 : \hat{H}^0(G, C) \to H^1(G, A)$ with $\hat{\delta}^0(c + \operatorname{Nm}_G(C)) = \delta^0(c)$ for all $c \in C^G$.
6. (An exact sequence of nine groups) The following sequence is exact.
   $$
   \begin{aligned}
   &\hat{H}^{-1}(G, A) \xrightarrow{u_*} \hat{H}^{-1}(G, B) \\
   &\ \xrightarrow{v_*} \hat{H}^{-1}(G, C) \xrightarrow{\hat{\delta}^{-1}} \hat{H}^0(G, A) \\
   &\ \xrightarrow{u_*} \hat{H}^0(G, B) \xrightarrow{v_*} \hat{H}^0(G, C) \\
   &\ \xrightarrow{\hat{\delta}^0} H^1(G, A) \xrightarrow{u_*} H^1(G, B) \\
   &\ \xrightarrow{v_*} H^1(G, C)
   \end{aligned}
   $$
7. (Naturality) Let $0 \to A' \xrightarrow{u'} B' \xrightarrow{v'} C' \to 0$ also be a short exact sequence of $G$-modules, with homomorphisms $\hat{\delta}'^{-1}$ and $\hat{\delta}'^0$ as in (5). If $\alpha : A \to A'$, $\beta : B \to B'$, $\gamma : C \to C'$ are $G$-homomorphisms with $\beta \circ u = u' \circ \alpha$ and $\gamma \circ v = v' \circ \beta$, then $\alpha_* \circ \hat{\delta}^{-1} = \hat{\delta}'^{-1} \circ \gamma_*$ and $\alpha_* \circ \hat{\delta}^0 = \hat{\delta}'^0 \circ \gamma_*$.
:::

## 직관

유한군에서는 불변원을 만드는 쉬운 방법이 있습니다. 아무 원소 $a$나 잡고 $G$의 원소로 옮긴 것을 모두 더하면 됩니다. 그렇게 얻은 것이 노름입니다. 그런데 불변원이 모두 이렇게 나올까요? $G$가 $\mathbb{Z}$에 자명하게 작용하면 모든 정수가 불변원이지만 노름은 $|G|$의 배수뿐입니다. $\hat{H}^0(G, A)$는 노름으로 만들 수 없는 불변원이 얼마나 있는지를 잽니다.

반대쪽 물음도 있습니다. $ga - a$는 노름이 $0$입니다. 노름이 $0$인 원소가 모두 이런 원소의 합일까요? 그 어긋남을 재는 것이 $\hat{H}^{-1}(G, A)$입니다.

두 물음은 서로 이어져 있습니다. $C$에서 노름이 $0$인 원소를 $B$로 들어올려 노름을 취하면, 그 값은 $0$이 아닐 수 있지만 $A$에서 온 불변원입니다. 이것이 $\hat{\delta}^{-1}$입니다. 그래서 짧은 완전열 하나에서 두 종류의 군이 한 줄로 이어지고, 오른쪽 끝은 다시 $1$차 코호몰로지로 넘어갑니다.

순환군에서는 $1$차 코호몰로지 군도 "노름이 $0$인 원소를 $\sigma a - a$로 나눈 몫"이었습니다. 그러므로 $\hat{H}^{-1}$과 $H^1$은 동형입니다. 다만 (4)의 동형사상은 생성원에서의 값을 읽는 것이므로, 다른 생성원을 고르면 정수배만큼 달라집니다. 두 군의 정의에는 생성원이 나오지 않지만, 둘을 잇는 데에는 생성원이 필요합니다.

## 증명

:::idea
노름 사상은 몫 $A/I_GA$에서 $A^G$로 가는 준동형을 정하고, 그 핵이 $\hat{H}^{-1}(G, A)$, 여핵이 $\hat{H}^0(G, A)$이다. $A$, $B$, $C$의 것을 나란히 놓으면 뱀 그림이 된다. 오른쪽 끝은 불변원과 1차 코호몰로지의 완전열을 노름으로 나누어 잇는다.
:::

:::hint
$b \in B$이고 $v(b) \in I_GC$이면 $b \in u(A) + I_GB$임을 먼저 보인다. $v(I_GB)$는 무엇인가?
:::

:::hint
$C$의 노름은 언제나 $B$의 불변원의 상이다. 그러면 $\delta^0$은 노름에서 어떤 값을 갖는가?
:::

:::proof
**(1)** (i) $a \in A^G$이면 불변원과 노름 사상의 (3)의 (iii)에 의해 $|G| \cdot a = \operatorname{Nm}_G(a) \in \operatorname{Nm}_G(A)$이다. $a \in \operatorname{Ker} \operatorname{Nm}_G$이면 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (4)에 의해
$$
\begin{aligned}
|G| \cdot a &= |G| \cdot a - \operatorname{Nm}_G(a) \\
&= -\sum_{g \in G} (ga - a) \in I_GA
\end{aligned}
$$
이다. 몫군에서 정수배는 대표의 정수배의 류이므로 (i)이 나온다.

(ii) [[subgroups-of-finitely-generated-abelian-groups|유한생성 아벨군의 부분군]]의 (1)에 의해 $A^G$와 $\operatorname{Ker} \operatorname{Nm}_G$는 유한생성 아벨군이고, 유한생성 아벨군의 (4)에 의해 그 몫군도 유한생성 아벨군이다. (i)에 의해 두 몫군의 모든 원소의 위수가 유한하므로, [[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]의 (5)에 의해 둘은 유한군이다. 유한 아벨군은 유한생성 아벨군의 (3)의 (i)에 의해 유한생성 아벨군이다.

**(2)** 불변원과 노름 사상의 (1)의 (ii), (2)의 (iii), (3)의 (iv)에 의해 $u(A^G) \subseteq A'^G$, $u(I_GA) \subseteq I_GA'$이고 $u(\operatorname{Nm}_G(a)) = \operatorname{Nm}_G(u(a))$이다. 따라서 $u(\operatorname{Nm}_G(A)) \subseteq \operatorname{Nm}_G(A')$이고 $u(\operatorname{Ker} \operatorname{Nm}_G) \subseteq \operatorname{Ker} \operatorname{Nm}_G$이다. [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (4)를 $u$의 제한에 쓰면 두 준동형이 정해진다. 항등함수와 합성에 관한 등식은 대표의 값을 견주면 나온다. $u$가 $G$-동형사상이면 $u^{-1}$도 $G$-동형사상이고(G-가군의 (4)) $(u^{-1})_*$가 $u_*$의 역함수이다.

**(3)** (i) $\operatorname{Nm}_G$가 항등함수이므로 $\operatorname{Nm}_G(A) = A = A^G$이고 $\operatorname{Ker} \operatorname{Nm}_G = \{0\}$이다.

(ii) $A^G = A$이고 $\operatorname{Nm}_G(a) = m \cdot a$이며, 모든 $ga - a$가 $0$이므로 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (4)에 의해 $I_GA = \{0\}$이다. 따라서 두 몫은 $A/mA$와 $\{a \in A : m \cdot a = 0\}/\{0\}$이다.

(iii) $M = M_G(D)$라 하고, $d \in D$에 대하여 $e$에서의 값이 $d$이고 다른 곳에서의 값이 $0$인 함수를 $\epsilon(d) \in M$이라 하자. $\epsilon : D \to M$은 군 준동형이다. $f \in M$, $x \in G$이면 $y = xg$로 바꾸어 더할 때([[group-basic-properties|군의 기본 성질]]의 (10)과 아벨군 값의 유한집합 위의 합의 (3))
$$
\operatorname{Nm}_G(f)(x) = \sum_{g \in G} f(xg) = \sum_{y \in G} f(y)
$$
이다. 곧 $\operatorname{Nm}_G(f)$는 값이 $\sum_{y \in G} f(y)$뿐인 함수이다. 함수로 만든 쌍대유도 가군의 (2)에 의해 $M^G$의 원소는 상수함수이고, 값이 $d$뿐인 함수는 $\operatorname{Nm}_G(\epsilon(d))$이므로 $\operatorname{Nm}_G(M) = M^G$이다.

$\operatorname{Nm}_G(f) = 0$, 곧 $\sum_{y \in G} f(y) = 0$이라 하자. $y \in G$, $d \in D$이면 $(y^{-1}\epsilon(d))(x) = \epsilon(d)(xy^{-1})$이므로 $y^{-1}\epsilon(d)$는 $y$에서의 값이 $d$이고 다른 곳에서의 값이 $0$인 함수이다. 따라서 $f = \sum_{y \in G} y^{-1}\epsilon(f(y))$이다. 또 $\sum_{y \in G} \epsilon(f(y)) = \epsilon\bigl(\sum_{y \in G} f(y)\bigr) = 0$이므로
$$
f = \sum_{y \in G} \bigl(y^{-1}\epsilon(f(y)) - \epsilon(f(y))\bigr)
$$
이고, $f \in I_GM$이다.

**(4)** [[first-cohomology-of-a-cyclic-group|순환군의 1차 코호몰로지]]의 (1)이 첫 문장이고, (3)이 둘째 문장이다. $f \in Z^1(G, A)$라 하고 $a = f(\sigma)$라 하자. 그 (4)에 의해 $f(\sigma^k) = \sum_{j=0}^{k-1} \sigma^ja$이고, $\sigma^ja - a \in I_GA$이므로 $f(\sigma^k) + I_GA = k \cdot (a + I_GA)$이다.

**(5)와 (6)의 앞부분** $\operatorname{Nm}_G(I_GA) = \{0\}$이므로, 몫군을 거치는 준동형의 (1)과 (2)에 의해 $a + I_GA$를 $\operatorname{Nm}_G(a)$로 보내는 준동형 $\nu_A : A/I_GA \to A^G$가 있고, 그 핵은 $\{a + I_GA : a \in \operatorname{Ker} \operatorname{Nm}_G\}$, 상은 $\operatorname{Nm}_G(A)$이다. [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (1)에 의해 핵은 $\hat{H}^{-1}(G, A)$와 같은 군이고, 여핵은 $\hat{H}^0(G, A)$이다. $B$와 $C$에서도 같다. 두 행
$$
\begin{gathered}
A/I_GA \to B/I_GB \to C/I_GC \to 0, \\
0 \to A^G \to B^G \to C^G
\end{gathered}
$$
을 위아래에 놓고 세로 사상을 차례로 $\nu_A$, $\nu_B$, $\nu_C$로 둔 것이 [[snake-lemma|뱀 보조정리]]의 뱀 그림임을 보인다. 위 행의 두 준동형은 $u$와 $v$가 몫에 정하는 것이고 $\bar{u}$, $\bar{v}$로 쓴다. 아래 행의 두 준동형은 $u$와 $v$를 제한한 것이다. 아벨군은 $\mathbb{Z}$-가군으로 본다.

아래 행은 불변원과 노름 사상의 (5)에 의해 완전하다. 두 네모는 $u(\operatorname{Nm}_G(a)) = \operatorname{Nm}_G(u(a))$와 $v$에 대한 같은 등식이다. 위 행에서 $v$가 전사이므로 $\bar{v}$는 전사이고, $v \circ u = 0$이므로 $\bar{v} \circ \bar{u} = 0$이다. $\bar{v}(b + I_GB) = 0$, 곧 $v(b) \in I_GC$라 하자. $v$가 전사인 $G$-준동형이므로 $v$는 $\{gb' - b' : g \in G,\ b' \in B\}$를 $\{gc' - c' : g \in G,\ c' \in C\}$ 위로 보낸다. 부분집합으로 생성한 부분군의 (6)에 의해 $v(I_GB) = I_GC$이다. 따라서 $v(b) = v(b_1)$인 $b_1 \in I_GB$가 있고, $b - b_1 \in \operatorname{Ker} v = u(A)$이므로 $b + I_GB = b - b_1 + I_GB$는 $\bar{u}$의 상에 속한다. 곧 위 행은 완전하다.

(5)의 (i)을 보자. $c$와 $b$가 주어진 것이면 $v(\operatorname{Nm}_G(b)) = \operatorname{Nm}_G(c) = 0$이므로 $\operatorname{Nm}_G(b) = u(a)$인 $a \in A$가 있고, $u$가 단사이므로 하나뿐이다. $g \in G$이면 $u(ga) = g\operatorname{Nm}_G(b) = \operatorname{Nm}_G(b) = u(a)$이므로 $a \in A^G$이다. $(b + I_GB, a)$는 $c + I_GC$의 $\delta$-쌍이다. 따라서 뱀 보조정리의 (3)의 뱀 준동형이 조건을 만족한다. $c$마다 $v(b) = c$인 $b$가 있으므로 조건을 만족하는 것은 하나뿐이다. 이것이 $\hat{\delta}^{-1}$이다. 뱀 보조정리의 (4)는 (6)의 열의 처음 여섯 군, 곧 $\hat{H}^{-1}(G, A)$부터 $\hat{H}^0(G, C)$까지가 완전열이라는 것이다.

**(5)의 (ii)와 (6)의 나머지** $c' \in C$이고 $v(b') = c'$이라 하자. $\operatorname{Nm}_G(b') \in B^G$이고 $v(\operatorname{Nm}_G(b')) = \operatorname{Nm}_G(c')$이므로 불변원과 1차 코호몰로지의 완전열의 (3)에 의해 $\delta^0(\operatorname{Nm}_G(c')) = 0$이다. 몫군을 거치는 준동형의 (1)에 의해 $\hat{\delta}^0$이 하나로 정해진다.

$c \in C^G$에 대하여 $\hat{\delta}^0(c + \operatorname{Nm}_G(C)) = 0$인 것은 $\delta^0(c) = 0$인 것이고, 불변원과 1차 코호몰로지의 완전열의 (3)에 의해 $c = v(b)$인 $b \in B^G$가 있다는 것이다. 그런 $c$에 대한 $c + \operatorname{Nm}_G(C)$ 전체는 $v_* : \hat{H}^0(G, B) \to \hat{H}^0(G, C)$의 상이다. 따라서 $\hat{H}^0(G, C)$에서 완전하다. $\hat{\delta}^0$과 $\delta^0$은 상이 같으므로 $H^1(G, A)$에서의 완전성과 $H^1(G, B)$에서의 완전성은 불변원과 1차 코호몰로지의 완전열의 (2)이다.

**(7)** $c$, $b$, $a$가 (5)의 (i)과 같으면 $v'(\beta(b)) = \gamma(c)$이고 $u'(\alpha(a)) = \beta(\operatorname{Nm}_G(b)) = \operatorname{Nm}_G(\beta(b))$이다. 따라서 $\hat{\delta}'^{-1}(\gamma(c) + I_GC') = \alpha(a) + \operatorname{Nm}_G(A')$이고, 이것이 첫 등식이다. 불변원과 1차 코호몰로지의 완전열의 (4)를 $\varphi = i_G$에 쓰면 $c \in C^G$에서 $\delta'^0(\gamma(c)) = \alpha_*(\delta^0(c))$이고([[induced-maps-in-group-cohomology|군 코호몰로지의 유도 사상]]의 (5)의 기호), 이것이 둘째 등식이다.
:::

## 예시와 반례

:::example[원소가 둘인 군이 정수에 작용할 때]
$G = \{e, \sigma\}$라 합시다. 자명한 작용이면 $\operatorname{Nm}_G(a) = 2a$이고 불변원은 $\mathbb{Z}$ 전체이므로 $\hat{H}^0(G, \mathbb{Z}) = \mathbb{Z}/2\mathbb{Z}$, $\hat{H}^{-1}(G, \mathbb{Z}) = \{0\}$입니다.

$\sigma a = -a$이면 $\operatorname{Nm}_G(a) = a - a = 0$이고 불변원은 $0$뿐입니다. $\sigma a - a = -2a$이므로 $\hat{H}^0(G, \mathbb{Z}) = \{0\}$, $\hat{H}^{-1}(G, \mathbb{Z}) = \mathbb{Z}/2\mathbb{Z}$입니다. 두 가군에서 두 군의 역할이 바뀌었습니다.
:::

:::example[두 연결 준동형의 계산]
$G = \{e, \sigma\}$가 자명하게 작용하는 $0 \to \mathbb{Z} \xrightarrow{2} \mathbb{Z} \to \mathbb{Z}/2\mathbb{Z} \to 0$을 봅시다. $C = \mathbb{Z}/2\mathbb{Z}$에서 $\operatorname{Nm}_G(c) = 2 \cdot c = 0$이므로 $\hat{H}^{-1}(G, C) = C/\{0\}$은 원소가 둘입니다. $c = 1 + 2\mathbb{Z}$에 $b = 1$을 잡으면 $\operatorname{Nm}_G(b) = 2 = u(1)$이므로 $\hat{\delta}^{-1}(c + \{0\}) = 1 + 2\mathbb{Z} \ne 0$입니다.

$\hat{H}^0(G, C) = C/\{0\}$도 원소가 둘이지만 $c = 1 + 2\mathbb{Z}$는 불변원 $b = 1$의 상이므로 $\hat{\delta}^0(c + \{0\}) = 0$입니다. $H^1(G, \mathbb{Z}) = \{0\}$이라는 것과 맞습니다.
:::

:::counterexample[생성원을 바꾸면 달라지는 동형]
$G = \{e, \sigma, \sigma^2\}$이 $\mathbb{Z}_3$에 자명하게 작용한다고 합시다. $f(\sigma^i) = [i]$인 준동형 $f$에 대하여 $\bar{\varepsilon}_\sigma([f])$는 $[1]$의 류이고 $\bar{\varepsilon}_{\sigma^2}([f])$는 $[2]$의 류입니다. $I_G\mathbb{Z}_3 = \{[0]\}$이므로 둘은 다릅니다. 두 군 $H^1(G, \mathbb{Z}_3)$과 $\hat{H}^{-1}(G, \mathbb{Z}_3)$은 생성원 없이 정해지지만, (4)의 동형사상은 어느 생성원을 골랐는지에 따라 다릅니다.
:::

:::counterexample[순환군이 아닌 군의 −1차와 1차]
$G = \mathbb{Z}_2 \times \mathbb{Z}_2$가 $\mathbb{Z}_2$에 자명하게 작용하면 (3)의 (ii)에 의해 $\hat{H}^{-1}(G, \mathbb{Z}_2)$는 $4 \cdot a = 0$인 $a \in \mathbb{Z}_2$의 군과 동형이고 원소가 $2$개입니다. [[first-cohomology-examples|1차 코호몰로지의 계산]]의 (4)에 의해 $H^1(G, \mathbb{Z}_2)$는 준동형 $G \to \mathbb{Z}_2$의 군과 동형이고 원소가 $4$개입니다. 이 군에서는 (4)와 같은 동형이 없습니다.
:::

## 확인 질문

:::check[$G$가 원소가 $m$개인 군이고 $\mathbb{Q}$에 자명하게 작용하면 두 군은 무엇인가?]
둘 다 $\{0\}$입니다. 유리수에서는 $m\mathbb{Q} = \mathbb{Q}$이고 $m \cdot a = 0$이면 $a = 0$이므로 (3)의 (ii)에서 나옵니다.
:::

:::check[짧은 완전열에서 $\hat{H}^0(G, B) = \{0\}$이고 $H^1(G, B) = \{0\}$이면 무엇을 알 수 있는가?]
(6)의 완전열에서 $\hat{\delta}^0 : \hat{H}^0(G, C) \to H^1(G, A)$의 양옆이 원소가 하나인 군이므로 $\hat{\delta}^0$은 동형사상입니다. $B = M_G(D)$ 꼴이면 (3)의 (iii)과 [[coinduced-module-of-functions|함수로 만든 쌍대유도 가군]]의 (3)에 의해 이 조건이 성립합니다.
:::
