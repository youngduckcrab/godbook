---
title: 판 카펜 정리의 따름정리
title_en: Consequences of the van Kampen Theorem
aliases: [판 카펜 정리의 특수한 경우, 단일연결인 두 열린집합의 합집합, 교집합이 단일연결인 경우, 한쪽이 단일연결인 경우, union of simply connected open sets, special cases of van Kampen's theorem]
kind: corollary
field: algebraic-topology
msc: ["57M05", "55Q05"]
level: undergrad
summary: 판 카펜 정리의 상황에서 교집합이 단일연결이면 전체의 기본군은 두 조각의 기본군의 자유곱이다. 한 조각이 단일연결이면 전체의 기본군은 다른 조각의 기본군에서 교집합의 닫힌 연속 경로를 모두 항등원으로 만든 것이다. 두 조각이 모두 단일연결이면 전체도 단일연결이고, 여기서 2차원 이상의 구면이 단일연결이라는 것이 다시 나온다.
requires: [set, subset, set-operations, function, image-and-preimage, function-composition, finite-set, injective-surjective-bijective, real-number-arithmetic, order-properties-of-reals, topological-space, hausdorff-space, metric-space-is-hausdorff, subspace-topology, subspace-and-continuity, composition-of-continuous-maps, homeomorphism, continuous-path, path-connected-space, union-of-path-connected-sets, fundamental-group, induced-homomorphism, simply-connected-space, deformation-retraction, complex-number, complex-field, modulus-of-complex-number, complex-plane-as-metric-space, continuity-of-complex-operations, unit-circle-parametrization, fundamental-group-of-circle, real-function-space, standard-basis, norm-in-inner-product-space, continuity-of-maps-into-rn, unit-sphere-in-rn, sphere-is-simply-connected, group, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, subgroup-generated-by-a-subset, order-of-an-element, normal-closure, homomorphism-through-a-quotient, first-isomorphism-theorem, free-group, universal-property-of-free-groups, free-basis-of-a-group, group-presentation, free-product-of-groups, amalgamated-product, van-kampen-theorem]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "4절 The van Kampen theorem, Corollary 4.7 과 그 뒤 문단, Corollary 4.8 과 증명, Corollary 4.11 의 증명, p. 13; Corollary 4.6 의 증명과 그 뒤 문장, p. 12"
    checked: original
    note: "(5)는 Corollary 4.7 뒤의 문단이 'As a very special case' 로 드는 것이다. 출처는 이어서 이것이 n > 1 일 때 Sⁿ 이 단일연결임을 다시 보여 준다고 적는다. 예시 '2차원 이상의 구면'이 그 계산이고, 출처는 두 열린집합을 적지 않는다. (1)의 교집합이 축약가능한 경우는 출처가 Corollary 4.6 의 증명에서 쓴다. (2)의 (i)은 출처가 세포를 붙인 공간의 기본군을 구하는 Corollary 4.8 의 증명(p. 13)에서, B 가 축약가능하므로 π₁(Y) 는 π₁(A ∩ B) 의 상을 품는 가장 작은 정규부분군으로 π₁(A) 를 나눈 몫이라고 말하는 단계와 같다. (3)은 같은 증명의 n > 2 인 경우와, 차원이 3 이상인 다양체에서 점 하나를 빼는 Corollary 4.11 의 증명이 쓰는 것이다. Corollary 4.8 의 n = 2 인 경우는 세포를 붙인 경로의 류들이 생성하는 정규부분군으로 나눈 몫이다. 예시 '구멍 하나를 메우기'와 같은 발상이다. Corollary 4.6 의 뒤 문장은 콤팩트 곡면에서 점을 뺀 공간의 기본군이 자유군이라고 적는다. 예시 '두 점을 뺀 평면'과 같은 발상이다. 이 항목은 이것들을 융합곱의 성질에서 따로 떼어 증명한다."
  - ref: chen-napkin
    loc: "Fundamental groups 장, 문제 절의 문제 Special case of Seifert-van Kampen, topology/fundamental-group.tex:692–699"
    checked: original
    note: "(5)의 기본군 부분이 이 문제이다. 출처는 X 가 연결인 열린집합 U, V 의 합집합이고 교집합이 공집합이 아니며 경로연결일 때 두 기본군이 자명하면 X 의 기본군도 자명함을 보이라고 한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
[[van-kampen-theorem|판 카펜 정리]]의 가정과 기호를 그대로 쓴다. 곧 $X$는 위상공간이고 $U$, $V$는 $X = U \cup V$인 열린집합이며, $U$, $V$, $U \cap V$는 경로연결이고 $x_0 \in U \cap V$이다. $i_U$, $i_V$, $j_U$, $j_V$는 그 항목의 포함함수이고
$$
\begin{aligned}
P &= \pi_1(U, x_0), \\
Q &= \pi_1(V, x_0), \\
C &= \pi_1(U \cap V, x_0)
\end{aligned}
$$
이다. 단일연결 공간은 [[simply-connected-space|단일연결 공간]], $\operatorname{Ncl}$은 [[normal-closure|정규닫힘]], 자유곱 $P \amalg Q$와 합친 준동형은 [[free-product-of-groups|자유곱]], 표시는 [[group-presentation|생성원과 관계로 정한 군]]의 것이다. 모든 값이 항등원인 준동형을 자명하다고 한다. $C_0$은 $C$를 생성하는 $C$의 부분집합이다.

1. (자유곱이 되는 경우) $(i_U)_*$와 $(i_V)_*$가 둘 다 자명하면, $(j_U)_*$와 $(j_V)_*$를 합친 준동형
   $$
   P \amalg Q \to \pi_1(X, x_0)
   $$
   은 동형사상이다. 특히 $U \cap V$가 단일연결이면 그렇다.
2. ($V$가 단일연결인 경우) $V$가 단일연결이라 하자.
   - (i) $(j_U)_* : P \to \pi_1(X, x_0)$은 전사이고 그 핵은 $\operatorname{Ncl}_P((i_U)_*(C_0))$이다. 따라서
     $$
     \begin{aligned}
     &\pi_1(X, x_0) \\
     &\quad \cong P/\operatorname{Ncl}_P((i_U)_*(C_0))
     \end{aligned}
     $$
     이다.
   - (ii) $P$가 $\varphi : S \to P$로 표시 $\langle S \mid R \rangle$을 갖고, 함수 $\mu : C_0 \to F(S)$가 모든 $c \in C_0$에서 $\widehat{\varphi}(\mu(c)) = (i_U)_*(c)$를 만족하면, $\pi_1(X, x_0)$은 $(j_U)_* \circ \varphi$로 표시 $\langle S \mid R \cup \mu(C_0) \rangle$을 갖는다.
3. ($V$가 단일연결이고 $(i_U)_*$가 자명한 경우) $V$가 단일연결이고 $(i_U)_*$가 자명하면 $(j_U)_* : P \to \pi_1(X, x_0)$은 동형사상이다. 특히 $V$와 $U \cap V$가 모두 단일연결이면 그렇다.
4. ($V$가 새로 더하는 것이 없는 경우) $(i_V)_* : C \to Q$가 동형사상이면 $(j_U)_* : P \to \pi_1(X, x_0)$은 동형사상이다.
5. (둘 다 단일연결인 경우) $U$와 $V$가 모두 단일연결이면 $X$는 단일연결 공간이다. $U \cap V$는 경로연결이면 되고 단일연결이 아니어도 된다.
6. (맞바꾸기) (2)–(4)에서 $U$와 $V$를, $P$와 $Q$를, $i_U$와 $i_V$를, $j_U$와 $j_V$를 각각 맞바꾼 것도 성립한다.
:::

:::english
We keep the assumptions and notation of the van Kampen theorem. That is, $X$ is a topological space, $U$ and $V$ are open sets with $X = U \cup V$, the sets $U$, $V$ and $U \cap V$ are path-connected, and $x_0 \in U \cap V$. The maps $i_U$, $i_V$, $j_U$, $j_V$ are the inclusion maps of that entry, and $P = \pi_1(U, x_0)$, $Q = \pi_1(V, x_0)$, $C = \pi_1(U \cap V, x_0)$. Simply connected spaces, $\operatorname{Ncl}$, the free product $P \amalg Q$, combined homomorphisms and presentations are as in the corresponding entries. A homomorphism is called trivial if all its values are the identity. $C_0$ is a subset of $C$ that generates $C$.

1. (When the result is a free product) If $(i_U)_*$ and $(i_V)_*$ are both trivial, then the homomorphism $P \amalg Q \to \pi_1(X, x_0)$ combining $(j_U)_*$ and $(j_V)_*$ is an isomorphism. This holds in particular if $U \cap V$ is simply connected.
2. (When $V$ is simply connected) Let $V$ be simply connected.
   - (i) $(j_U)_* : P \to \pi_1(X, x_0)$ is surjective with kernel $\operatorname{Ncl}_P((i_U)_*(C_0))$. Hence $\pi_1(X, x_0) \cong P/\operatorname{Ncl}_P((i_U)_*(C_0))$.
   - (ii) If $P$ has the presentation $\langle S \mid R \rangle$ via $\varphi : S \to P$, and a function $\mu : C_0 \to F(S)$ satisfies $\widehat{\varphi}(\mu(c)) = (i_U)_*(c)$ for all $c \in C_0$, then $\pi_1(X, x_0)$ has the presentation $\langle S \mid R \cup \mu(C_0) \rangle$ via $(j_U)_* \circ \varphi$.
3. (When $V$ is simply connected and $(i_U)_*$ is trivial) If $V$ is simply connected and $(i_U)_*$ is trivial, then $(j_U)_* : P \to \pi_1(X, x_0)$ is an isomorphism. This holds in particular if $V$ and $U \cap V$ are both simply connected.
4. (When $V$ adds nothing new) If $(i_V)_* : C \to Q$ is an isomorphism, then $(j_U)_* : P \to \pi_1(X, x_0)$ is an isomorphism.
5. (When both are simply connected) If $U$ and $V$ are both simply connected, then $X$ is simply connected. Here $U \cap V$ only has to be path-connected; it need not be simply connected.
6. (Interchanging) Statements 2–4 also hold with $U$ and $V$, $P$ and $Q$, $i_U$ and $i_V$, and $j_U$ and $j_V$ interchanged.
:::

## 직관

두 회사를 합칠 때 공통으로 가진 자산이 얼마나 되는지에 따라 정리할 일이 달라집니다. 겹치는 것이 없으면 두 장부를 그냥 나란히 놓으면 됩니다. 이것이 (1)의 자유곱입니다. 한쪽 회사의 장부가 비어 있으면, 겹치는 자산은 빈 장부에 0으로 적혀 있는 셈이므로 다른 쪽 장부에서도 0으로 지워야 합니다. 이것이 (2)입니다.

(2)를 그림으로 보면 구멍 난 곳에 판을 대는 일입니다. $U$에 구멍이 있고 $V$가 그 구멍을 덮는 판이라면, $U \cap V$는 구멍 둘레의 띠입니다. 띠를 따라 도는 닫힌 연속 경로는 판 위로 미끄러뜨려 한 점으로 줄일 수 있으므로 전체의 기본군에서는 항등원입니다. 그 결과로 항등원이 되는 것은 띠를 도는 경로만이 아니라, 다른 길로 갔다가 띠를 돌고 되돌아오는 켤레까지입니다. 그래서 핵은 생성한 부분군이 아니라 정규닫힘입니다.

(5)에서 $U \cap V$에 줄어들지 않는 경로가 있어도 괜찮은 까닭도 같습니다. 그 경로는 $U$ 안에서도 $V$ 안에서도 줄어듭니다. 필요한 것은 두 조각 사이를 오갈 때 $x_0$에 들를 수 있다는 것, 곧 $U \cap V$의 경로연결뿐입니다.

## 증명

:::idea
판 카펜 정리의 동형사상 $P \amalg_C Q \to \pi_1(X, x_0)$에 [[amalgamated-product|융합곱]]의 (6)과 (7)을 쓴다. 융합곱에 딸린 준동형 $P \to P \amalg_C Q$는 이 동형사상을 거치면 $(j_U)_*$가 된다.
:::

:::hint
융합곱에서 $Q$가 자명군이면 $P$의 어떤 원소들이 항등원이 되는가?
:::

:::hint
(5)에서 $X$가 단일연결이려면 기본군이 자명한 것 말고 무엇을 더 확인해야 하는가?
:::

:::proof
$\Phi : P \amalg_C Q \to \pi_1(X, x_0)$을 판 카펜 정리의 (3)의 동형사상이라 하고, $q_P$, $q_Q$를 융합곱에 딸린 준동형이라 하자. $\Phi$는 $(j_U)_*$와 $(j_V)_*$를 합친 준동형이므로
$$
\begin{aligned}
\Phi \circ q_P &= (j_U)_*, \\
\Phi \circ q_Q &= (j_V)_*
\end{aligned}
$$
이다. $\Phi$가 동형사상이므로 $(j_U)_*$가 전사인 것은 $q_P$가 전사인 것과 같고, 두 준동형의 핵은 같다.

**(1)의 증명.** 융합곱의 (6)에 의해, $x$를 그 류로 보내는 준동형 $q : P \amalg Q \to P \amalg_C Q$는 동형사상이다. $\Phi \circ q$는 동형사상이고, 자유곱에 딸린 준동형 $P \to P \amalg Q$, $Q \to P \amalg Q$와 합성하면 $(j_U)_*$, $(j_V)_*$가 되므로 자유곱의 (2)의 유일성에 의해 둘을 합친 준동형이다. $U \cap V$가 단일연결이면 $C$의 원소는 하나뿐이므로 $(i_U)_*$와 $(i_V)_*$는 자명하다.

**(2)의 증명.** (i) $V$가 단일연결이므로 $Q$의 원소는 하나뿐이다. 융합곱의 (7)의 (i)에 의해 $q_P$는 전사이고 핵은 $\operatorname{Ncl}_P((i_U)_*(C))$이다. $(i_U)_*$와 자명한 준동형 $C \to P$에 정규닫힘의 (7)을 쓰면 이 핵은 $\operatorname{Ncl}_P((i_U)_*(C_0))$이다. $(j_U)_*$도 전사이고 같은 핵을 갖는다. 끝의 동형은 [[first-isomorphism-theorem|제1 동형 정리]]이다.

(ii) $Q$는 자명군이므로 공집합에서 $Q$로 가는 함수로 표시 $\langle \emptyset \mid \emptyset \rangle$을 갖는다(생성원과 관계로 정한 군의 (7)). 판 카펜 정리의 (5)를 $S_1 = S$, $R_1 = R$, $S_2 = R_2 = \emptyset$으로 쓰고, $\nu(c)$를 $F(\emptyset)$의 항등원으로 둔다. $(i_V)_*(c)$는 $Q$의 항등원이므로 조건이 성립하고, $\mu(c)\nu(c)^{-1} = \mu(c)$이다. 따라서 $\pi_1(X, x_0)$은 $s$에서 $(j_U)_*(\varphi(s))$를 값으로 하는 함수로 표시 $\langle S \mid R \cup \mu(C_0) \rangle$을 갖는다.

**(3)의 증명.** (2)의 (i)에서 $C_0 = C$로 두면 핵은 $\operatorname{Ncl}_P(\{e_P\})$이고, 이것은 정규닫힘의 (8)에 의해 $\{e_P\}$이다. 여기서 $e_P$는 $P$의 항등원이다. 따라서 $(j_U)_*$는 단사이고([[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (3)) 전사이다. $U \cap V$가 단일연결이면 $(i_U)_*$는 자명하다.

**(4)의 증명.** 융합곱의 (7)의 (ii)에 의해 $q_P$는 동형사상이다. 따라서 $(j_U)_* = \Phi \circ q_P$도 동형사상이다.

**(5)의 증명.** $U$와 $V$는 $X$의 경로연결 부분집합이고 $x_0 \in U \cap V$이므로 [[union-of-path-connected-sets|경로연결 집합의 합집합]]의 (2)에 의해 $X = U \cup V$는 경로연결 공간이다. (2)의 (i)에 의해 $(j_U)_* : P \to \pi_1(X, x_0)$은 전사이고 $P$의 원소는 하나뿐이므로 $\pi_1(X, x_0)$의 원소도 하나뿐이다. 단일연결 공간의 (1)에 의해 $X$는 단일연결이다.

**(6)의 증명.** 판 카펜 정리의 가정은 $U$와 $V$를 맞바꾸어도 그대로이다. 따라서 (2)–(4)를 $V$, $U$의 순서로 쓸 수 있다.
:::

## 예시와 반례

:::example[2차원 이상의 구면]
$n \ge 2$라 하고 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 기호로 $U = \mathbb{S}^n - \{e_{n+1}\}$, $V = \mathbb{S}^n - \{-e_{n+1}\}$이라 합시다. 한 점 집합은 $\mathbb{S}^n$의 닫힌집합이므로 둘은 열린집합이고, $e_{n+1} \ne -e_{n+1}$이므로 $U \cup V = \mathbb{S}^n$입니다. [[sphere-is-simply-connected|구면 𝕊ⁿ (n ≥ 2) 은 단일연결이다]]의 (2)에 의해 $U$와 $V$는 단일연결입니다.

$U \cap V$가 경로연결임을 봅시다. $x \in U \cap V$이면 $x_1, \dots, x_n$이 모두 $0$이지는 않습니다. 모두 $0$이면 $|x_{n+1}| = 1$이 되어 $x$가 뺀 두 점 가운데 하나이기 때문입니다. 그래서 $t \in [0, 1]$에서의 값이
$$
\rho(x - t x_{n+1} e_{n+1})
$$
인 함수가 정해지고, 이것은 $x$에서 적도 $\{y \in \mathbb{S}^n : y_{n+1} = 0\}$의 점으로 가는 $U \cap V$의 연속 경로입니다. 적도는 $u \in \mathbb{S}^{n-1}$에 마지막 좌표 $0$을 붙인 점 전체이고, $n - 1 \ge 1$이므로 같은 항목의 (1)에 의해 $\mathbb{S}^{n-1}$은 경로연결입니다. 따라서 적도의 두 점도 적도 안에서 이을 수 있습니다.

(5)에 의해 $\mathbb{S}^n$은 단일연결입니다. 같은 항목의 (4)와 같은 결론입니다. $n = 1$이면 적도가 두 점이라 $U \cap V$가 경로연결이 아니고, 원은 단일연결이 아닙니다.
:::

:::example[두 점을 뺀 평면]
$X = \mathbb{C} - \{1, -1\}$, $x_0 = 0$이라 하고
$$
\begin{aligned}
U &= \{z \in X : \operatorname{Re} z > -\tfrac{1}{2}\}, \\
V &= \{z \in X : \operatorname{Re} z < \tfrac{1}{2}\}
\end{aligned}
$$
라 합시다. $U$와 $V$는 $X$의 열린집합이고 합집합은 $X$입니다. $U \cap V$는 $-\tfrac{1}{2} < \operatorname{Re} z < \tfrac{1}{2}$인 띠 전체이므로 그 두 점을 잇는 선분을 품고, 따라서 단일연결입니다([[simply-connected-space|단일연결 공간]]의 (4)의 (ii)).

$U$는 반평면에서 $1$을 뺀 것입니다. $z$를 $1 + \dfrac{z - 1}{|z - 1|}$로 선분을 따라 옮기는 함수
$$
\begin{aligned}
H(z, t) = 1 &+ (1 - t)(z - 1) \\
&+ t\,\frac{z - 1}{|z - 1|}
\end{aligned}
$$
은 $U$에서 원 $|z - 1| = 1$로의 변형 수축입니다. 두 끝점의 실수부가 $-\tfrac{1}{2}$보다 크므로 선분이 $U$를 벗어나지 않고, $z - 1$에 양의 실수를 곱한 것만 나오므로 $1$을 지나지 않습니다. $w \in \mathbb{T}$를 $1 - w$로 보내는 함수는 $\mathbb{T}$에서 이 원으로의 위상동형사상이고 $1$을 $0$으로 보냅니다. 그래서 $P$는 $s$에서의 값이 $1 - e(s)$인 닫힌 연속 경로의 경로류 하나로 생성되는 무한 순환군입니다. $z$를 $-z$로 보내는 위상동형사상으로 옮기면 $Q$는 값이 $-1 + e(s)$인 것의 경로류로 생성되는 무한 순환군입니다.

(1)과 [[free-product-of-groups|자유곱]]의 (8)의 (i)에 의해 $\pi_1(X, 0)$은 이 두 경로류를 자유 기저로 갖는 자유군입니다. 오른쪽 구멍을 돈 뒤 왼쪽 구멍을 도는 것과 그 반대 순서로 도는 것은 서로 다른 경로류입니다.
:::

:::example[구멍 하나를 메우기]
앞의 예의 $X$를 이번에는 $U$로 두고 구멍 $1$을 메웁시다. $X' = \mathbb{C} - \{-1\}$, $U = \mathbb{C} - \{1, -1\}$이고 $V$는 $1$을 중심으로 하고 반지름이 $\tfrac{3}{2}$인 열린 공입니다. $-1$은 $1$에서 거리가 $2$이므로 $V \subseteq X'$입니다. $V$는 단일연결이고, $U \cap V$는 $V$에서 $1$을 뺀 것이며 앞의 $H$와 같은 식으로 원 $|z - 1| = 1$로 변형 수축됩니다. 따라서 $C$는 값이 $1 - e(s)$인 닫힌 연속 경로의 경로류로 생성됩니다.

$P$의 두 생성원을 앞의 예의 순서대로 $a$, $b$라 하면 (2)에 의해 $\pi_1(X', 0)$은 $P$를 $\operatorname{Ncl}_P(\{a\})$로 나눈 몫이고 표시 $\langle a, b \mid a \rangle$를 가지므로 $\mathbb{Z}$와 동형입니다. 점 하나를 뺀 평면의 기본군과 맞습니다.

이때 핵은 $a$가 생성하는 부분군보다 큽니다. $bab^{-1}$은 핵에 속하지만, $\{a, b\}$가 자유 기저이므로 $a$의 거듭제곱이 아닙니다. 왼쪽 구멍을 돌고 와서 메운 곳을 돌고 되돌아가는 경로도 이제 줄일 수 있다는 뜻입니다.
:::

:::counterexample[(1)에서 한쪽만 자명한 경우]
$X = \mathbb{C}$, $x_0 = 1$이고 $U = \mathbb{C} - \{0\}$, $V$가 $0$을 중심으로 하고 반지름이 $2$인 열린 공이면 $(i_V)_*$는 자명하지만 $(i_U)_*$는 자명하지 않습니다. $P$는 무한 순환군, $Q$는 자명군이므로 $P \amalg Q \cong \mathbb{Z}$이지만 $\pi_1(\mathbb{C}, 1)$은 자명군입니다. (1)에서 두 준동형이 모두 자명하다는 가정을 하나로 줄일 수 없습니다.
:::

## 확인 질문

:::check[$V$가 단일연결이고 $P$가 $\{a, b\}$를 자유 기저로 가지며 $C$가 한 원소 $c$로 생성되고 $(i_U)_*(c) = a^3b^{-1}$이면 $\pi_1(X, x_0)$은 어떤 군인가?]
(2)의 (ii)에 의해 표시 $\langle a, b \mid a^3b^{-1} \rangle$을 갖습니다. 관계는 $b = a^3$이라는 뜻이므로 $b$는 $a$로 적히고, 남는 관계가 없습니다. 이 군은 $a$로 생성되는 무한 순환군입니다. $a$를 $1$로, $b$를 $3$으로 보내는 함수가 관계를 지키므로 $\mathbb{Z}$로 가는 준동형이 있고, 그래서 $a$의 위수는 무한합니다.
:::

:::check[(5)의 상황에서 $C$가 자명군이 아닌 예가 있는가?]
있습니다. $\mathbb{S}^2$에서 $U = \mathbb{S}^2 - \{e_3\}$, $V = \mathbb{S}^2 - \{-e_3\}$이면 두 집합은 단일연결이지만 $U \cap V$는 적도 원으로 변형 수축되고 $C$는 $\mathbb{Z}$와 동형입니다. $C$의 원소는 $U$에서도 $V$에서도 항등원이 되므로 $\pi_1(\mathbb{S}^2, x_0)$에는 아무것도 남기지 않습니다.
:::
