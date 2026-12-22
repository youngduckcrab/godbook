---
title: 준동형의 핵, 유일성, 전사
title_en: Kernels, Uniqueness and Surjectivity of Homomorphisms
aliases: [핵의 리 대수, 준동형의 유일성, 이산 정규부분군, kernel of a continuous homomorphism, discrete normal subgroup, discrete kernel]
kind: theorem
field: lie-groups
msc: ["22E15", "22A05"]
level: undergrad
summary: 행렬군의 연속 준동형 φ 에서 핵의 리 대수는 Lie(φ) 의 핵이고, 연결인 군에서 나가는 준동형은 Lie(φ) 로 정해지며, 도착하는 군이 연결이고 Lie(φ) 가 전사이면 φ 도 전사이다. 핵이 이산일 조건, 동형인 군의 차원이 같다는 것, 연결인 군의 이산 정규부분군이 중심에 든다는 것을 보인다.
proof: full
requires: [closed-matrix-group, continuous-homomorphism-of-matrix-groups, derivative-of-a-continuous-homomorphism, lie-algebra-of-a-matrix-group, dimension-of-a-matrix-group, identity-component-and-exponentials, closed-subgroup-theorem, neighborhood-generates-connected-matrix-group, connected-space, continuous-image-of-connected, homomorphism-kernel-and-image, group-homomorphism, normal-subgroup, subgroup-examples, isomorphic-iff-equal-dimension, injective-iff-surjective-equal-dimension, rank-nullity-theorem, linear-maps-over-a-field, complex-matrix-exponential-laws, matrix-space-metric, topology-examples, matrix-exponential, subspace-and-continuity, rotation-group, special-unitary-group, lie-algebras-of-classical-groups, conjugation-by-unit-quaternions, su2-to-so3, rotation-group-is-path-connected, unitary-groups-are-path-connected]
sources:
  - ref: hall-groups-and-representations
    loc: "3장 Lie Algebras and the Exponential Mapping, 6절 Properties of the Lie Algebra, Theorem 3.18 다음의 두 번째 문단, p.41; 7절 The Exponential Mapping, Corollary 3.26, p.45; 5장 Basic Representation Theory, 8절 Group Versus Lie Algebra Representations, Lemma 5.32, p.90, Theorem 5.33 의 1, p.91 과 증명의 Step 1, p.92; 9절 Covering Groups, Proposition 5.38, p.95; 10절 Exercises, 연습문제 18, p.99"
    checked: original
    note: "p.41 의 문장은 G 가 연결이고 단일연결이면 리 대수 준동형마다 연속 준동형이 하나씩 있다는 것이다. 이 항목의 (2)는 그 가운데 하나뿐이라는 쪽이고, 단일연결이라는 가정을 쓰지 않는다. Corollary 3.26 은 (2)의 증명이 쓰는, 연결인 군의 원소가 지수의 유한 곱이라는 사실이다. Theorem 5.33 의 1 은 (2)와 같은 진술이고, 출처도 Corollary 3.26 으로 지수의 곱에서의 값을 비교하여 증명한다. Proposition 5.38 과 연습문제 18 은 단위원 근처에서 위상동형인 준동형이 주는 리 대수 준동형이 동형이라는 것으로 (3), (4)와 관련된다. 연습문제 18 의 힌트는 단사를 보일 때 단위원으로 수렴하는 핵의 원소들을 쓴다. Lemma 5.32 의 준동형은 예시 '단위 사원수에서 회전으로' 의 것과 같은 대상이다."
  - ref: alexandrino-bettiol-lie-groups
    loc: "1.2절 Lie subgroups and Lie homomorphisms, Proposition 1.26 과 증명, p.11–12; Lemma 1.27 과 증명, p.12; 1.4절 Closed subgroups, Lemma 1.51 과 증명, p.21–22; 3.1절 Proper actions and fiber bundles, Exercise 3.26, 3.27, p.51"
    checked: original
    note: "Lemma 1.27 은 (2)와 같은 진술이다. 출처는 준동형의 그래프를 곱 G₁ × G₂ 의 부분군으로 보아 증명하고, 이 항목은 지수의 곱에서의 값을 비교한다. Proposition 1.26 은 연결인 두 리 군 사이의 준동형이 피복 사상인 것이 단위원에서의 미분이 동형일 때라는 것이고, 그 증명의 앞부분이 (4)의 전사, 뒷부분이 (3)의 이산인 핵이다. 이 항목은 피복 사상을 말하지 않는다. Lemma 1.51 의 (iii)은 핵의 접공간이 미분의 핵이라는 것으로 (1)과 같다. Exercise 3.26 의 (i)은 보편 피복의 핵이 닫힌 이산 정규부분군이고 모든 원소와 교환한다는 것이며, (6)의 한 경우이다. Exercise 3.27 은 SU(2) 가 SO(3) 의 보편 피복임을 단위 사원수의 켤레로 보이라는 것으로, 예시 '단위 사원수에서 회전으로' 와 같은 대상이다."
  - ref: etingof-lie-groups
    loc: "3.2절 Coverings of Lie groups, Proposition 3.5 의 (ii), Exercise 3.9 의 (ii), p.24; 3.4절 Generation of connected Lie groups by a neighborhood of the identity, Proposition 3.15 의 (ii), p.25; 7.1절 The exponential map, Proposition 7.6 과 증명, p.42–43; 9.1절 Proofs of Theorem 3.13, Proposition 4.12, Proposition 4.7, Corollary 9.5, p.50"
    checked: original
    note: "Proposition 3.15 의 (ii)는 K 가 연결이고 단위원에서의 미분이 전사이면 준동형이 전사라는 것으로 (4)와 같다. Proposition 7.6 은 G 가 연결이면 준동형이 그 미분으로 정해진다는 것으로 (2)와 같고, 출처도 단위원 근처의 원소가 지수라는 것과 근방이 군을 생성한다는 것을 쓴다. Corollary 9.5 는 핵의 리 대수가 미분의 핵이라는 것을 포함한다((1)). Proposition 3.5 의 (ii)는 보편 피복의 핵이 중심에 드는 부분군이라는 것으로 (6)의 한 경우이고, Exercise 3.9 의 (ii)는 SU(2) 에서 SO(3) 로 가는 준동형이 전사이고 핵이 ±1 임을 묻는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$와 $F'$은 각각 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$, $m$은 자연수이다. $G$는 $F$ 위의 $n \times n$ [[closed-matrix-group|닫힌 행렬군]], $H$는 $F'$ 위의 $m \times m$ 닫힌 행렬군이고, $\varphi, \psi : G \to H$는 [[continuous-homomorphism-of-matrix-groups|행렬군의 연속 준동형]]이다. $\operatorname{Lie}(G)$는 [[lie-algebra-of-a-matrix-group|행렬군의 리 대수]], $\operatorname{Lie}(\varphi)$는 [[derivative-of-a-continuous-homomorphism|연속 준동형이 주는 리 대수 준동형]], 차원 $\dim G$와 이산은 [[dimension-of-a-matrix-group|행렬군의 차원과 이산 부분군]], 연결은 [[connected-space|연결공간]], 중심 $Z(G)$는 [[subgroup-examples|부분군의 예와 교집합]]의 (5)의 것이다. 실벡터공간 사이의 선형사상 $\operatorname{Lie}(\varphi)$의 핵과 상을 $\operatorname{Ker} \operatorname{Lie}(\varphi)$, $\operatorname{Ran} \operatorname{Lie}(\varphi)$로 쓴다.

1. (핵의 리 대수) $\operatorname{Lie}(\operatorname{Ker} \varphi) = \operatorname{Ker} \operatorname{Lie}(\varphi)$이고
   $$
   \begin{aligned}
   &\dim G = \dim \operatorname{Ker} \varphi \\
   &\quad + \dim \operatorname{Ran} \operatorname{Lie}(\varphi)
   \end{aligned}
   $$
   이다.
2. (유일성) $G$가 연결이고 $\operatorname{Lie}(\varphi) = \operatorname{Lie}(\psi)$이면 $\varphi = \psi$이다.
3. (이산인 핵) $\operatorname{Lie}(\varphi)$가 단사인 것은 정확히 $\operatorname{Ker} \varphi$가 이산일 때이다. 특히 $\varphi$가 단사이면 $\operatorname{Lie}(\varphi)$도 단사이고 $\dim G \le \dim H$이다.
4. (전사) $H$가 연결이고 $\operatorname{Lie}(\varphi) : \operatorname{Lie}(G) \to \operatorname{Lie}(H)$가 전사이면 $\varphi : G \to H$는 전사이다. 특히 $H$가 연결이고 $\dim G = \dim H$이며 $\operatorname{Ker} \varphi$가 이산이면, $\operatorname{Lie}(\varphi)$는 리 대수의 동형사상이고 $\varphi$는 전사이다.
5. (동형과 차원) $G$와 $H$가 행렬군으로서 동형이면 $\dim G = \dim H$이다.
6. (이산인 정규부분군) $G$가 연결이고 $N \subseteq G$가 $F$ 위의 닫힌 행렬군이면서 이산이고 $G$의 [[normal-subgroup|정규부분군]]이면 $N \subseteq Z(G)$이다. 특히 $G$가 연결이고 $\operatorname{Ker} \varphi$가 이산이면 $\operatorname{Ker} \varphi \subseteq Z(G)$이다.
:::

:::english
Let each of $F$ and $F'$ be $\mathbb{R}$ or $\mathbb{C}$ and let $n$, $m$ be natural numbers. Let $G$ be an $n \times n$ closed matrix group over $F$, let $H$ be an $m \times m$ closed matrix group over $F'$, and let $\varphi, \psi : G \to H$ be continuous homomorphisms of matrix groups. For the linear map $\operatorname{Lie}(\varphi)$ between real vector spaces, $\operatorname{Ker} \operatorname{Lie}(\varphi)$ and $\operatorname{Ran} \operatorname{Lie}(\varphi)$ denote its kernel and range, and $Z(G)$ is the center of $G$.

1. (Lie algebra of the kernel) $\operatorname{Lie}(\operatorname{Ker} \varphi) = \operatorname{Ker} \operatorname{Lie}(\varphi)$, and
   $$
   \begin{aligned}
   &\dim G = \dim \operatorname{Ker} \varphi \\
   &\quad + \dim \operatorname{Ran} \operatorname{Lie}(\varphi).
   \end{aligned}
   $$
2. (Uniqueness) If $G$ is connected and $\operatorname{Lie}(\varphi) = \operatorname{Lie}(\psi)$, then $\varphi = \psi$.
3. (Discrete kernel) $\operatorname{Lie}(\varphi)$ is injective if and only if $\operatorname{Ker} \varphi$ is discrete. In particular, if $\varphi$ is injective, then $\operatorname{Lie}(\varphi)$ is injective and $\dim G \le \dim H$.
4. (Surjectivity) If $H$ is connected and $\operatorname{Lie}(\varphi) : \operatorname{Lie}(G) \to \operatorname{Lie}(H)$ is surjective, then $\varphi : G \to H$ is surjective. In particular, if $H$ is connected, $\dim G = \dim H$ and $\operatorname{Ker} \varphi$ is discrete, then $\operatorname{Lie}(\varphi)$ is an isomorphism of Lie algebras and $\varphi$ is surjective.
5. (Isomorphism and dimension) If $G$ and $H$ are isomorphic as matrix groups, then $\dim G = \dim H$.
6. (Discrete normal subgroups) If $G$ is connected and $N \subseteq G$ is a closed matrix group over $F$ which is discrete and is a normal subgroup of $G$, then $N \subseteq Z(G)$. In particular, if $G$ is connected and $\operatorname{Ker} \varphi$ is discrete, then $\operatorname{Ker} \varphi \subseteq Z(G)$.
:::

## 직관

낯선 도시에서 모든 갈림길의 방향만 적힌 안내장을 받았다고 합시다. 길이 모두 이어져 있으면 출발점에서 어디로 가든 그 안내장만으로 다음 걸음을 정할 수 있습니다. $\operatorname{Lie}(\varphi)$가 이런 안내장입니다. 연결인 군의 원소는 작은 걸음 $\exp(X)$를 유한 번 이은 것이고, $\varphi$가 걸음마다 무엇을 하는지는 $\operatorname{Lie}(\varphi)X$가 정합니다. 강 건너의 섬처럼 이어지지 않은 곳에서 $\varphi$가 무엇을 하는지는 안내장에 없습니다. (2)에 연결이라는 가정이 있는 까닭입니다.

핵은 $\varphi$가 뭉개는 부분입니다. 단위행렬 근처에서 한 방향을 통째로 뭉개면 $\operatorname{Lie}(\varphi)$의 핵에 그 방향이 나타나고, 서로 떨어진 점들만 뭉개면 $\operatorname{Lie}(\varphi)$는 단사여서 아무것도 눈치채지 못합니다. (3)이 이 말입니다.

(6)은 움직일 자리가 없으면 움직이지 못한다는 것입니다. $N$의 원소 $B$를 $G$의 원소 $A$로 켤레하면서 $A$를 단위행렬에서부터 끊김 없이 바꾸면, $ABA^{-1}$도 끊김 없이 바뀌면서 $N$ 안에 남아 있어야 합니다. $N$의 점은 서로 떨어져 있으므로 $B$는 제자리에 있습니다.

## 증명

:::idea
모든 진술이 $\varphi(\exp(tX)) = \exp(t\operatorname{Lie}(\varphi)X)$ 하나에서 나온다. 연결인 군의 원소는 지수의 유한 곱이고, 단위행렬 근처의 원소는 지수이다.
:::

:::hint
$X \in \operatorname{Lie}(\operatorname{Ker} \varphi)$라는 것을 $\varphi(\exp(tX))$로 적어 본다.
:::

:::hint
(4)에서 $H$의 단위행렬 근처의 원소는 $\exp(Y)$ 꼴이다. $Y = \operatorname{Lie}(\varphi)X$이면 $\exp(Y)$는 $\varphi$의 값인가?
:::

:::hint
(6)에서 $B \in N$을 고정하고 $A \in G$에서의 값이 $ABA^{-1}$인 함수를 본다. 연결공간에서 이산공간으로 가는 연속함수는 어떤 함수인가?
:::

:::proof
**(1)의 증명.** [[continuous-homomorphism-of-matrix-groups|행렬군의 연속 준동형]]의 (2)에 의해 $\operatorname{Ker} \varphi$는 닫힌 행렬군이다. $X \in \operatorname{Lie}(\operatorname{Ker} \varphi)$이면 $X \in \operatorname{Lie}(G)$이고([[lie-algebra-of-a-matrix-group|행렬군의 리 대수]]의 (5)의 (i)), 모든 실수 $t$에서 $\exp(t\operatorname{Lie}(\varphi)X) = \varphi(\exp(tX)) = I_m = \exp(tO)$이므로 [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (7)에 의해 $\operatorname{Lie}(\varphi)X = O$이다. 거꾸로 $X \in \operatorname{Lie}(G)$이고 $\operatorname{Lie}(\varphi)X = O$이면 모든 실수 $t$에서 $\exp(tX) \in G$이고 $\varphi(\exp(tX)) = \exp(O) = I_m$이므로 $X \in \operatorname{Lie}(\operatorname{Ker} \varphi)$이다. 차원의 식은 $\dim \operatorname{Ker} \varphi = \dim \operatorname{Lie}(\operatorname{Ker} \varphi)$와 [[rank-nullity-theorem|계수 정리]]에서 나온다.

**(2)의 증명.** $A \in G$라 하자. $G$가 연결이므로 [[identity-component-and-exponentials|단위행렬의 경로 성분과 지수의 곱]]의 (5)에 의해 $A = \exp(X_1) \cdots \exp(X_k)$인 자연수 $k$와 $X_1, \dots, X_k \in \operatorname{Lie}(G)$가 있다. 따라서
$$
\begin{aligned}
\varphi(A) &= \exp(\operatorname{Lie}(\varphi)X_1) \\
&\qquad \cdots \exp(\operatorname{Lie}(\varphi)X_k) \\
&= \exp(\operatorname{Lie}(\psi)X_1) \\
&\qquad \cdots \exp(\operatorname{Lie}(\psi)X_k) \\
&= \psi(A)
\end{aligned}
$$
이다.

**(3)의 증명.** 선형사상 $\operatorname{Lie}(\varphi)$가 단사인 것은 정확히 그 핵이 $\{O\}$일 때이고([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2)), (1)에 의해 이것은 $\operatorname{Lie}(\operatorname{Ker} \varphi) = \{O\}$라는 것과 같다. [[dimension-of-a-matrix-group|행렬군의 차원과 이산 부분군]]의 (1)에 의해 이것은 $\operatorname{Ker} \varphi$가 이산이라는 것과 같다. $\varphi$가 단사이면 $\operatorname{Ker} \varphi = \{I_n\}$이고([[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (3)) 이것은 이산이다. 이때 (1)에 의해 $\dim G = \dim \operatorname{Ran} \operatorname{Lie}(\varphi) \le \dim H$이다.

**(4)의 증명.** [[closed-subgroup-theorem|닫힌 부분군 정리]]의 (4)를 $H$에 쓰면, 실수 $\varepsilon > 0$이 있어 $\lVert B - I_m \rVert_F < \varepsilon$인 모든 $B \in H$가 $Y \in \operatorname{Lie}(H)$에 대하여 $\exp(Y)$ 꼴이다. $\operatorname{Lie}(\varphi)$가 전사이므로 $Y = \operatorname{Lie}(\varphi)X$인 $X \in \operatorname{Lie}(G)$가 있고 $B = \exp(\operatorname{Lie}(\varphi)X) = \varphi(\exp(X)) \in \varphi(G)$이다. $\varphi(G)$는 $H$의 부분군이고(준동형의 핵과 상의 (4)) $\lVert B - I_m \rVert_F < \varepsilon$인 $B \in H$를 모두 품는다. $H$가 연결이므로 [[neighborhood-generates-connected-matrix-group|연결 행렬군은 단위행렬의 근방으로 생성된다]]의 (2)에 의해 $\varphi(G) = H$이다.

$\dim G = \dim H$이고 $\operatorname{Ker} \varphi$가 이산이면 (3)에 의해 $\operatorname{Lie}(\varphi)$는 차원이 같은 두 공간 사이의 단사인 선형사상이므로 전단사이다([[injective-iff-surjective-equal-dimension|차원이 같은 공간 사이의 선형사상]]). 따라서 리 대수의 동형사상이고, 앞의 결론을 쓴다.

**(5)의 증명.** $\varphi$가 행렬군의 동형사상이면 $\operatorname{Lie}(\varphi)$는 전단사인 선형사상이다([[derivative-of-a-continuous-homomorphism|연속 준동형이 주는 리 대수 준동형]]의 (5)의 (iii)). 동형인 두 유한차원 벡터공간의 차원은 같다([[isomorphic-iff-equal-dimension|동형과 차원]]).

**(6)의 증명.** $B \in N$이라 하자. $N$이 정규부분군이므로 $A$에서의 값이 $ABA^{-1}$인 함수 $f : G \to N$이 정해진다. 곱과 역행렬이 연속이므로([[matrix-space-metric|행렬 공간의 노름과 거리]]의 (4)의 (i), (iv)) $f$는 연속이다. 공역을 $N$으로 줄여도 연속이다([[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)). $N$이 이산이므로 그 부분공간 위상은 [[topology-examples|이산위상]]이다(행렬군의 차원과 이산 부분군의 (1)). $G$가 연결이므로 $f$는 상수이고([[continuous-image-of-connected|연결공간의 연속 상]]의 (3)의 (i)), 모든 $A \in G$에서 $ABA^{-1} = f(I_n) = B$이다. 따라서 $AB = BA$이고 $B \in Z(G)$이다. $\operatorname{Ker} \varphi$는 닫힌 행렬군이고 정규부분군이므로 마지막 문장도 성립한다.
:::

## 예시와 반례

:::example[단위 사원수에서 회전으로]
$\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$의 핵 $\{I_2, -I_2\}$는 유한이므로 이산이고, 두 군의 차원은 모두 $3$입니다. $\operatorname{SO}(3)$이 연결이므로 (4)에 의해 $\operatorname{Lie}(\Phi_{\mathrm{rot}})$는 리 대수의 동형사상이고 $\Phi_{\mathrm{rot}}$는 전사입니다. 회전의 축과 각을 구하지 않고도 전사라는 것을 얻습니다. $\operatorname{SU}(2)$가 연결이므로 (6)도 핵이 $\operatorname{SU}(2)$의 중심에 든다고 말해 줍니다.
:::

:::example[행렬식의 핵]
$\varphi(A) = (\det A)$인 $\varphi : \operatorname{U}(n) \to \operatorname{U}(1)$에서 $\operatorname{Lie}(\varphi)X = (\operatorname{tr} X)$이고 핵은 $\operatorname{SU}(n)$입니다. (1)의 차원의 식은 $n^2 = (n^2 - 1) + 1$입니다. $n = 1$이면 핵은 $\{(1)\}$이고 차원은 $0$입니다.
:::

:::counterexample[연결이 아닌 군에서 나가는 두 준동형]
$Q$에서의 값이 $(\det Q)$인 함수와 자명한 준동형은 모두 $\operatorname{O}(2)$에서 $\operatorname{O}(1)$로 가는 연속 준동형입니다. $\operatorname{Lie}(\operatorname{O}(1)) = \{O\}$이므로 둘의 $\operatorname{Lie}$는 같지만, 행렬식이 $-1$인 $Q$에서 값이 다릅니다. $\operatorname{O}(2)$는 연결이 아닙니다.
:::

:::counterexample[중심에 들지 않는 이산 정규부분군]
$N = \{Q \in \operatorname{SO}(2) : Q^3 = I_2\}$는 원소가 $3$개인 $\operatorname{O}(2)$의 정규부분군이고 이산입니다. $Q^3 = I_2$이면 $(AQA^{-1})^3 = I_2$이고 $\det AQA^{-1} = 1$이기 때문입니다. $S = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} \in \operatorname{O}(2)$로 켤레하면 각이 $2\pi/3$인 회전이 각이 $-2\pi/3$인 회전이 되므로 $N$은 $\operatorname{O}(2)$의 중심에 포함되지 않습니다. (6)에서 $G$가 연결이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[차원이 같은 두 연결 닫힌 행렬군은 행렬군으로서 동형인가?]
그렇지 않을 수 있습니다. $\operatorname{SO}(2)$와 $P = \{(x) : x \in \mathbb{R},\ x > 0\}$은 모두 연결이고 차원이 $1$이지만, $\operatorname{SO}(2)$에는 $Q \ne I_2$이고 $Q^2 = I_2$인 $Q = -I_2$가 있고 $P$에는 그런 원소가 없습니다. (5)의 역은 성립하지 않습니다.
:::

:::check[$\varphi$가 전단사이고 $H$가 연결이면 $\operatorname{Lie}(\varphi)$가 단사라는 것은 어디에서 나오는가?]
(3)에서 나옵니다. $\varphi$가 단사이면 핵이 $\{I_n\}$이고 이것은 이산입니다. $H$가 연결이라는 것은 여기에 쓰이지 않습니다. $G$가 콤팩트이기도 하면 $\varphi$는 행렬군의 동형사상이므로 $\operatorname{Lie}(\varphi)$는 전사이기도 합니다.
:::
