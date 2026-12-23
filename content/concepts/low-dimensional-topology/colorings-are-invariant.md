---
title: 색칠의 수는 불변량이다
title_en: The Number of Colorings Is an Invariant
aliases: [색칠의 맞대응, 퀀들 색칠의 수, 폭스 색칠의 수의 불변성, 3-색칠의 불변성, invariance of colorings, natural correspondence of colorings]
kind: theorem
field: low-dimensional-topology
msc: ["57K12", "57K10"]
level: undergrad
summary: 동치인 두 다이어그램의 색칠은 모든 퀀들에서 하나씩 짝지을 수 있고, 그 짝짓기는 퀀들 준동형과 맞는다. 따라서 유한한 퀀들로 칠하는 방법의 수와 폭스 n-색칠의 수는 불변량이다. 세 번째 움직임에서는 자기 분배의 등식이 그대로 쓰인다.
requires: [set, subset, function, function-composition, injective-surjective-bijective, inverse-function, finite-set, number-of-elements-is-unique, mathematical-induction, integers-modulo-n, group, group-homomorphism, group-isomorphism, module, module-homomorphism, direct-sum-of-modules, modules-vector-spaces-and-abelian-groups, orbits-of-a-permutation, first-return-permutation, link-diagram, deleting-passes, reidemeister-moves, equivalence-of-link-diagrams, reducing-the-third-move, invariant-of-diagrams, fox-coloring, quandle, quandle-coloring]
proof: full
sources:
  - ref: przytycki-trieste-look
    loc: "Proposition 1.5와 Fig. 1.8–1.9, pp. 9–10; 각주 8, p. 16; Definition 2.1 뒤의 문단과 Fig. 2.2, p. 21; 3절의 (2)와 Fig. 2.14, p. 34"
    checked: original
    note: "출처는 3-색칠의 수가 세 움직임에서 변하지 않는다는 것을 그림으로 보이고, k-색칠에서는 움직임 앞뒤의 색을 Figure 2.2 에 적고 확인을 독자에게 맡긴다. 3절은 세 번째 움직임이 자기 분배의 등식 하나로 귀착된다는 것을 Figure 2.14 로 보인다. 이 항목의 R3 계산이 그 그림의 등식이다. 출처의 그림에는 방향이 없고, 이 항목은 방향과 부호가 있는 자료에서 꼴 하나만 확인한다. 각주 8 은 폭스 색칠이 가상 연환에서도 통하고, 금지된 두 움직임 가운데 한쪽에서도 폭스 색칠과 퀀들 색칠이 유지된다고 적는다."
  - ref: przytycki-3-coloring
    loc: "Lemma 1.2와 Fig. 1.2–1.3, pp. 3–4; Lemma 2.2 (a), p. 11"
    checked: original
    note: "출처는 3-색칠의 수가 움직임에서 유지된다는 것을 그림으로 보이고, n-색칠의 수에 관한 Lemma 2.2 (a)는 3-색칠과 비슷한 방법으로 보일 수 있다고 적는다. (3)이 같은 내용이다."
  - ref: goussarov-polyak-viro-virtual-knots
    loc: "1.4, p. 5"
    checked: original
    note: "출처는 가우스 다이어그램에서 정한 군이 Figure 6 의 움직임에서 변하지 않는다는 것을 쉽게 확인할 수 있다고 하고, 퀀들도 같은 방법으로 넓혀진다고 적는다. 평면에 그릴 수 없는 자료에서도 움직임마다 확인하면 된다는 점이 이 항목과 같다. (1)의 준동형과 맞는 짝짓기라는 꼴은 이 사이트가 적은 것이다."
  - ref: carter-quandle-ideas
    loc: "2절, p. 10"
    checked: original
    note: "출처는 두 다이어그램이 라이데마이스터 움직임 하나만큼 다르고 한쪽에 퀀들 색칠이 있으면, 퀀들의 조건에 의해 다른 쪽을 한 가지로 칠할 수 있다고 적는다('the quandle axioms allow us to color the second diagram in a unique fashion'). (1)에서 움직임 앞뒤의 색칠이 하나씩 짝지어지는 것과 같은 말이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
다이어그램과 변의 집합 $E_D$는 [[link-diagram|연환 다이어그램]], 동치 $\sim$은 [[equivalence-of-link-diagrams|다이어그램의 동치]], 불변량은 [[invariant-of-diagrams|불변량과 판정 방법]]의 것이다. 퀀들과 퀀들 준동형, $\operatorname{Di}(A)$, $\operatorname{Alex}_t(M)$은 [[quandle|퀀들]], $\operatorname{QC}_Q(D)$와 상수 색칠은 [[quandle-coloring|퀀들 색칠]], $\operatorname{Fox}_n(D)$는 [[fox-coloring|폭스 n-색칠]]의 것이다.

**색칠의 맞대응.** $D$, $E$가 다이어그램이고, $\Phi$가 퀀들 $Q$마다 [[injective-surjective-bijective|전단사]] $\Phi_Q : \operatorname{QC}_Q(D) \to \operatorname{QC}_Q(E)$를 하나씩 정하는 규칙이라 하자. 모든 퀀들 준동형 $h : Q \to Q'$과 모든 $\lambda \in \operatorname{QC}_Q(D)$에서
$$
\Phi_{Q'}(h \circ \lambda) = h \circ \Phi_Q(\lambda)
$$
이면 $\Phi$를 $D$에서 $E$로의 **색칠의 맞대응**이라 한다. 곧 색을 준동형으로 바꾼 다음 옮기는 것과 옮긴 다음 바꾸는 것이 같다는 뜻이다.

다음이 성립한다.

1. (맞대응이 있다) $D \sim E$이면 $D$에서 $E$로의 색칠의 맞대응이 있다.
2. (퀀들 색칠의 수) $Q$가 유한집합인 퀀들이면 $D$에 $|\operatorname{QC}_Q(D)|$를 정하는 규칙은 불변량이다.
3. (폭스 색칠의 수) $n$이 자연수이면 $D$에 $|\operatorname{Fox}_n(D)|$를 정하는 규칙은 불변량이다. 따라서 $D \sim E$이면, $D$에 자명하지 않은 $n$-색칠이 있는 것과 $E$에 자명하지 않은 $n$-색칠이 있는 것은 같은 조건이다.
4. (상수 색칠) $\Phi$가 $D$에서 $E$로의 색칠의 맞대응이고 $q \in Q$이면 $\Phi_Q$는 색 $q$의 상수 색칠을 색 $q$의 상수 색칠로 보낸다. 따라서 $D \sim E$이면, 상수 색칠이 아닌 $Q$-색칠이 $D$에 있는 것과 $E$에 있는 것은 같은 조건이다.
5. (더하기와 스칼라배) $R$가 단위원을 갖는 가환환, $t \in R$가 가역원, $M$이 $R$-[[module|가군]]이고 $Q = \operatorname{Alex}_t(M)$이라 하자. $\operatorname{QC}_Q(D)$는 값끼리 더하고 값마다 스칼라배하는 연산으로 $R$-가군이다. $\Phi$가 $D$에서 $E$로의 색칠의 맞대응이면 $\Phi_Q$는 $R$-가군의 [[module-homomorphism|동형사상]]이다. 특히 $A$가 덧셈 표기로 쓰는 아벨군이면 $\operatorname{Di}(A)$-색칠 전체는 값끼리 더하는 연산으로 아벨군이고, $\Phi_{\operatorname{Di}(A)}$는 군의 [[group-isomorphism|동형사상]]이다.
:::

:::english
Diagrams and the set of edges $E_D$ are as in the entry on link diagrams, $\sim$ is equivalence of diagrams, and invariants are as in the entry on invariants. Quandles, quandle homomorphisms, $\operatorname{Di}(A)$ and $\operatorname{Alex}_t(M)$ are as in the entry on quandles, $\operatorname{QC}_Q(D)$ and constant colorings as in the entry on quandle colorings, and $\operatorname{Fox}_n(D)$ as in the entry on Fox $n$-colorings.

**Correspondences of colorings.** Let $D$ and $E$ be diagrams, and let $\Phi$ be a rule that assigns to each quandle $Q$ a bijection $\Phi_Q : \operatorname{QC}_Q(D) \to \operatorname{QC}_Q(E)$. If
$$
\Phi_{Q'}(h \circ \lambda) = h \circ \Phi_Q(\lambda)
$$
for every quandle homomorphism $h : Q \to Q'$ and every $\lambda \in \operatorname{QC}_Q(D)$, then $\Phi$ is called a **correspondence of colorings** from $D$ to $E$. That is, changing colors by a homomorphism and then carrying over is the same as carrying over and then changing colors.

The following hold.

1. (A correspondence exists) If $D \sim E$, there is a correspondence of colorings from $D$ to $E$.
2. (Number of quandle colorings) If $Q$ is a quandle that is a finite set, the rule assigning $|\operatorname{QC}_Q(D)|$ to $D$ is an invariant.
3. (Number of Fox colorings) For a natural number $n$, the rule assigning $|\operatorname{Fox}_n(D)|$ to $D$ is an invariant. Hence if $D \sim E$, then $D$ has a nontrivial $n$-coloring if and only if $E$ has one.
4. (Constant colorings) If $\Phi$ is a correspondence of colorings from $D$ to $E$ and $q \in Q$, then $\Phi_Q$ sends the constant coloring of color $q$ to the constant coloring of color $q$. Hence if $D \sim E$, then $D$ has a $Q$-coloring that is not constant if and only if $E$ has one.
5. (Addition and scalar multiplication) Let $R$ be a commutative ring with identity, $t \in R$ a unit, $M$ an $R$-module and $Q = \operatorname{Alex}_t(M)$. Then $\operatorname{QC}_Q(D)$ is an $R$-module under addition and scalar multiplication of values. If $\Phi$ is a correspondence of colorings from $D$ to $E$, then $\Phi_Q$ is an isomorphism of $R$-modules. In particular, if $A$ is an abelian group written additively, the $\operatorname{Di}(A)$-colorings form an abelian group under addition of values, and $\Phi_{\operatorname{Di}(A)}$ is an isomorphism of groups.
:::

## 직관

칠해진 끈을 움직여 봅시다. 고리 하나를 펴거나 겹친 두 가닥을 떼면 짧은 토막 몇 개가 사라지고 나머지 끈의 색은 그대로입니다. 색칠이 하나 주어졌을 때 사라진 토막의 색을 다시 알아낼 수 있다면, 움직임 앞의 색칠과 뒤의 색칠은 하나씩 짝지어집니다. 겹친 두 가닥을 뗀 뒤에도 토막의 색은 $a \triangleleft b$로 되살릴 수 있습니다. 세모를 미는 움직임에서는 사라지는 토막은 없고 짧은 토막들의 색만 바뀝니다. 맨 아래 가닥은 세모를 지나며 색이 두 번 바뀌는데, 한 번은 가운데 가닥의 밑에서, 한 번은 맨 위 가닥의 밑에서 바뀝니다. 차례를 바꾸어도 나온 뒤의 색이 같다는 것이 자기 분배입니다.

개수만 원한다면 (2)로 충분합니다. (1)은 그보다 센 말입니다. 짝짓기가 모든 퀀들에서 한꺼번에 정해지고 준동형과도 맞기 때문에, 색칠을 더하는 일이나 가군의 구조까지 함께 옮겨 갑니다. (5)가 그 보기입니다. 증명은 덧셈을 하나의 준동형으로 보고 (1)의 등식에 넣는 것이 전부입니다.

## 증명

:::idea
움직임마다 맞대응을 하나씩 만든다. R1과 R2에서는 지워지는 통과를 짧은 낱말로 묶고, 낱말의 안쪽 변의 색이 바깥 변의 색으로 정해진다는 것을 본다. R3에서는 세 쌍의 안쪽 변의 색만 바꾼다. 안쪽 변의 색을 정하는 식이 $\triangleleft$와 $\triangleleft^{-}$로만 되어 있으므로 준동형과 맞는다.
:::

:::hint
낱말로 들어오는 변의 색과 낱말의 마지막 통과에서 나가는 변의 색이 같으면, 그 낱말을 지워도 앞뒤의 색이 이어집니다.
:::

:::hint
R3에서는 맨 위, 가운데, 맨 아래 가닥으로 들어오는 변의 색을 $t$, $m$, $b$로 놓고 움직임 앞뒤에서 여섯 변의 색을 모두 적어 보세요.
:::

:::hint
(5)에서는 $M \oplus M$에서 $M$으로 가는 두 사영과 덧셈이 모두 준동형이라는 것을 씁니다.
:::

:::proof
**준비 1. 맞대응의 역과 합성.** $\Phi$가 $D$에서 $E$로의 맞대응이면 $\Phi_Q$의 역함수들은 $E$에서 $D$로의 맞대응이다. $\mu \in \operatorname{QC}_Q(E)$이고 $\lambda = \Phi_Q^{-1}(\mu)$이면 $\Phi_{Q'}(h \circ \lambda) = h \circ \mu$이므로 $\Phi_{Q'}^{-1}(h \circ \mu) = h \circ \Phi_Q^{-1}(\mu)$이기 때문이다. $\Phi$가 $D$에서 $E$로의, $\Psi$가 $E$에서 $F$로의 맞대응이면 $\Psi_Q \circ \Phi_Q$는 $D$에서 $F$로의 맞대응이다.

**준비 2. 낱말을 지우기.** $D = (C, \varepsilon, \nu, k)$이고 $S \subseteq C$라 하자. $P_S = S \times \{o, u\}$의 통과가 [[deleting-passes|이어지는 낱말]] $U_1, \dots, U_n$ 전체에서 꼭 한 번씩 나오고, 이 낱말들에 다른 통과는 나오지 않는다고 하자. $U_i$의 첫 통과를 $x_i$, 마지막 통과를 $y_i$라 하고, 낱말의 마지막이 아닌 통과를 **안쪽** 통과라 하며 안쪽 통과 전체를 $J$라 하자. $q$가 안쪽 통과이면 $\nu(q)$는 같은 낱말의 다음 통과이다. 따라서 다음 두 가지가 성립한다.

- $q \in P_{C - S}$이면 $\nu^{-1}(q) \notin J$이다.
- 모든 $i$에서 $\nu^{-1}(x_i) \notin J$이다. 통과가 낱말들에 한 번씩만 나오므로 $x_i$는 어느 낱말의 둘째나 그 뒤의 통과가 아니기 때문이다.

$D$의 $Q$-색칠 $\lambda$가 모든 $i$에서
$$
\lambda(\nu^{-1}(x_i)) = \lambda(y_i)
$$
를 만족한다고 하자. 이 등식을 (이음)이라 하자. $D - S = (C - S, \varepsilon|_{C - S}, \nu', k + m_S)$에서 $\nu'$은 처음 돌아오는 치환 $\nu_{\downarrow P_{C - S}}$이고, 새로 생긴 원은 $P_S$에 통째로 든 $\nu$의 궤도 $m_S$개에 대응한다. 그 궤도들에 $k + 1, \dots, k + m_S$의 번호를 하나씩 붙이는 방법을 하나 정해 둔다. $D - S$의 변의 색을 다음으로 정한 함수를 $\lambda^S$라 하자.

- $q \in P_{C - S}$이면 $\lambda^S(q) = \lambda(q)$이고, $1 \le i \le k$이면 $\lambda^S(i, w) = \lambda(i, w)$이다.
- $P_S$에 통째로 든 궤도 $O$의 번호가 $j$이면, $\lambda^S(j, w)$는 $O$에 든 낱말의 마지막 통과에서의 $\lambda$의 값이다.

$O$는 낱말 몇 개로 이루어지고, $\nu(y_i) = x_j$이면 (이음)에 의해 $\lambda(y_j) = \lambda(\nu^{-1}(x_j)) = \lambda(y_i)$이므로 $O$의 어느 낱말로 보아도 값이 같다.

$\lambda^S$가 $D - S$의 $Q$-색칠임을 보이자. $q \in P_{C - S}$이고 $p = \nu'^{-1}(q)$라 하면, $\nu$로 $p$에서 $q$까지 가는 동안 지나는 통과는 모두 $P_S$의 것이고 낱말 몇 개를 차례로 이은 것이다($0$개일 수 있다). 첫 낱말로 들어오는 변은 $p$이다. (이음)을 낱말마다 쓰면
$$
\lambda(p) = \lambda(\nu^{-1}(q))
$$
이다. 곧 $q$로 들어오는 변의 색은 $D$에서와 $D - S$에서 같다. 나가는 변의 색도 같으므로, $c \in C - S$에서 $\lambda$의 두 조건과 $\lambda^S$의 두 조건은 같은 등식이다.

거꾸로 $D - S$의 $Q$-색칠 $\mu$가 주어졌다고 하자. $D$의 변 가운데 $J$에 들지 않는 것의 색을 다음으로 정한다. $P_{C - S}$의 통과와 처음부터 있던 원에서는 $\mu$의 값이다. 낱말의 마지막 통과 $y_i$에서는, $x_i$에서 $\nu^{-1}$로 거슬러 가며 처음 만나는 $P_{C - S}$의 통과를 $p$라 할 때 $\mu(p)$이고, 그런 통과가 없으면 $y_i$가 든 궤도의 번호 $j$에서의 $\mu(j, w)$이다. 이렇게 하면 (이음)이 성립하고, (이음)을 만족하면서 $\lambda^S = \mu$가 되려면 이렇게 정할 수밖에 없다. 위에서 본 대로 $C - S$의 교차점의 조건은 모두 성립한다. 따라서 다음을 얻는다.

(가) 다음 두 가지를 가정하자. 첫째, $D$의 모든 $Q$-색칠이 (이음)을 만족한다. 둘째, $J$ 밖의 변에 (이음)을 만족하도록 색을 붙이면, $S$의 교차점의 조건이 모두 성립하도록 $J$의 변에 색을 붙이는 방법이 꼭 하나 있다. 그러면 $\lambda$를 $\lambda^S$로 보내는 함수는 $\operatorname{QC}_Q(D)$에서 $\operatorname{QC}_Q(D - S)$로의 전단사이다.

$h : Q \to Q'$이 준동형이면 $(h \circ \lambda)^S = h \circ \lambda^S$이다. $\lambda^S$의 값이 모두 $\lambda$의 값으로 정해지기 때문이다. 그러므로 (가)의 가정이 모든 퀀들에서 성립하면 $\lambda$를 $\lambda^S$로 보내는 함수들은 $D$에서 $D - S$로의 맞대응이다.

**(1)** 먼저 [[invariant-of-diagrams|불변량과 판정 방법]]의 1에 나오는 네 가지 경우에 맞대응을 만든다.

*동형.* $h_0 : C \to C'$이 $D$에서 $D'$으로의 동형이라 하자. $\hat h_0$은 $P_C$에서 $P_{C'}$으로의 전단사이고 $k = k'$이다. $\lambda \in \operatorname{QC}_Q(D)$에, 통과 $\hat h_0(p)$에서 값이 $\lambda(p)$이고 $(i, w)$에서 값이 $\lambda(i, w)$인 함수를 대응시킨다. $\nu'^{-1}(\hat h_0(q)) = \hat h_0(\nu^{-1}(q))$이고 부호가 같으므로 색칠의 조건이 그대로 옮겨 간다. 역은 $h_0^{-1}$로 만든 것이고, 준동형과 맞는다.

*R1.* $S = \{c\}$라 하고 $\nu(c_o) = c_u$이면 $U_1 = c_o c_u$, 그렇지 않으면 $U_1 = c_u c_o$로 둔다. $U_1 = xy$로 쓰고 $r = \lambda(\nu^{-1}(x))$, $s = \lambda(x)$, $s' = \lambda(y)$라 하자. $J = \{x\}$이다.

$x = c_o$이면 (위 가닥)은 $r = s$이다. 위 가닥의 색이 $s$이고 $s \triangleleft s = s$이므로, $\varepsilon_c = 1$이면 (아래 가닥)은 $s' = s \triangleleft s = s$이다. $\varepsilon_c = -1$이면 (아래 가닥)은 $s = s' \triangleleft s$이고, $s \triangleleft s = s$이므로 (되돌림)에 의해 $s' = s$이다. $x = c_u$이면 (위 가닥)은 $s = s'$이고 위 가닥의 색은 $s' = s$이다. $\varepsilon_c = 1$이면 (아래 가닥)은 $s = r \triangleleft s$이므로 (되돌림)에 의해 $r = s$이고, $\varepsilon_c = -1$이면 $r = s \triangleleft s = s$이다.

어느 경우에나 조건은 $r = s = s'$과 같다. 따라서 (이음)이 성립하고, $r = s'$이 주어지면 안쪽의 색 $s$가 꼭 하나 정해진다. (가)에 의해 맞대응을 얻는다.

*R2.* $S = \{a, b\}$라 하고 $U_1 = a_o b_o$로 둔다. $\nu(a_u) = b_u$이면 $U_2 = a_u b_u$, 그렇지 않으면 $U_2 = b_u a_u$로 둔다. $U_2 = p_u q_u$로 쓰면 $\{p, q\} = \{a, b\}$이고 $\varepsilon_q = -\varepsilon_p$이다. $J = \{a_o, p_u\}$이다. $U_1$로 들어오는 변의 색을 $t$라 하면 (위 가닥)의 두 조건은 $\lambda(a_o) = t$, $\lambda(b_o) = t$이다. $U_2$로 들어오는 변의 색을 $r$, $\lambda(p_u) = s$, $\lambda(q_u) = r'$이라 하자. $p$와 $q$의 위 가닥의 색은 모두 $t$이다. $\varepsilon_p = 1$이면 (아래 가닥)의 두 조건은 $s = r \triangleleft t$와 $s = r' \triangleleft t$이다. $\varepsilon_p = -1$이면 $r = s \triangleleft t$와 $r' = s \triangleleft t$이다. 어느 경우에나 (되돌림)에 의해, 두 조건은 $r = r'$이고 $s$가 $r \triangleleft t$ 또는 $r \triangleleft^{-} t$라는 것과 같다. 따라서 (이음)이 성립하고 $J$의 색은 $J$ 밖의 색으로 꼭 하나 정해진다. (가)에 의해 맞대응을 얻는다.

*꼴이 $(1, 1, 1; 1, 1, 1)$인 R3.* [[reidemeister-moves|라이데마이스터 움직임]]의 표기로 $\nu(1_o) = 2_o$, $\nu(1_u) = 3_o$, $\nu(2_u) = 3_u$이고 $\varepsilon_1 = \varepsilon_2 = \varepsilon_3 = 1$이다. $f = (1_o\ 2_o)(1_u\ 3_o)(2_u\ 3_u)$이고 $D'$의 다음 통과는 $\nu' = f\nu f$이다. $D$에서 세 낱말 $1_o 2_o$, $1_u 3_o$, $2_u 3_u$의 안쪽 통과는 $J = \{1_o, 1_u, 2_u\}$이고, $D'$에서 이어지는 세 낱말은 $2_o 1_o$, $3_o 1_u$, $3_u 2_u$이며 안쪽 통과는 $f(J) = \{2_o, 3_o, 3_u\}$이다.

$\lambda \in \operatorname{QC}_Q(D)$라 하고, 세 낱말로 들어오는 변의 색을 차례로 $t$, $m$, $b$라 하자. $D$의 세 교차점의 조건은 다음과 같다.
$$
\begin{aligned}
\lambda(1_o) &= t, \quad \lambda(2_o) = t, \\
\lambda(1_u) &= m \triangleleft t, \\
\lambda(3_o) &= m \triangleleft t, \\
\lambda(2_u) &= b \triangleleft t, \\
\lambda(3_u) &= (b \triangleleft t) \triangleleft (m \triangleleft t)
\end{aligned}
$$
같은 방법으로, $D'$의 색칠 $\mu$에서 낱말 $2_o 1_o$, $3_o 1_u$, $3_u 2_u$로 들어오는 변의 색을 $t$, $m$, $b$라 하면 $D'$의 세 교차점의 조건은 다음과 같다.
$$
\begin{aligned}
\mu(2_o) &= t, \quad \mu(1_o) = t, \\
\mu(3_o) &= m, \\
\mu(1_u) &= m \triangleleft t, \\
\mu(3_u) &= b \triangleleft m, \\
\mu(2_u) &= (b \triangleleft m) \triangleleft t
\end{aligned}
$$

$f$를 교차점 없는 원에서는 아무것도 바꾸지 않는 것으로 하여 변의 집합 $E_D = E_{D'}$의 치환으로 본다. $\lambda$에 대하여 $e \notin J$인 변에서는 $\mu(f(e)) = \lambda(e)$로 두고, $f(J)$에서는 $\mu(2_o) = t$, $\mu(3_o) = m$, $\mu(3_u) = b \triangleleft m$으로 둔다. $\mu$가 $D'$의 색칠임을 보이자. $q$가 여섯 통과가 아니면 $f(q) = q$이고 $\nu'^{-1}(q) = f(\nu^{-1}(q))$이며 $\nu^{-1}(q) \notin J$이므로, $q$로 들어오는 변과 나가는 변의 색이 $D$에서와 같다. 그러므로 다른 교차점의 조건은 그대로 성립한다. $D'$의 낱말의 첫 통과는 $D$의 낱말의 첫 통과 $x$를 $f$로 옮긴 것이고 $\nu'^{-1}(f(x)) = f(\nu^{-1}(x))$이다. 준비 2에서 본 대로 $\nu^{-1}(x) \notin J$이므로 이 변의 색은 $\lambda(\nu^{-1}(x))$이다. 곧 들어오는 색은 $D'$에서도 $t$, $m$, $b$이다. 낱말의 마지막 통과에서는
$$
\begin{aligned}
\mu(1_o) &= \lambda(2_o) = t, \\
\mu(1_u) &= \lambda(3_o) = m \triangleleft t, \\
\mu(2_u) &= \lambda(3_u) \\
&= (b \triangleleft t) \triangleleft (m \triangleleft t) \\
&= (b \triangleleft m) \triangleleft t
\end{aligned}
$$
이고, 마지막 등호가 (자기 분배)이다. 이 값들은 위의 $D'$의 조건과 맞으므로 $\mu$는 $D'$의 $Q$-색칠이다.

거꾸로 $D'$의 색칠 $\mu$에 대하여 $e \notin J$에서 $\lambda(e) = \mu(f(e))$, $\lambda(1_o) = t$, $\lambda(1_u) = m \triangleleft t$, $\lambda(2_u) = b \triangleleft t$로 두면, 같은 까닭으로 $D$의 색칠이다. 두 대응은 $J$ 밖의 색을 $f$로 주고받고, $J$와 $f(J)$의 색은 두 다이어그램에서 모두 조건에 의해 $t$, $m$, $b$로 정해지므로 서로 역이다. $\mu$의 값은 $\lambda$의 값과 $\triangleleft$로 만들었으므로 준동형과 맞는다. 따라서 맞대응이다.

이제 $D \sim E$라 하자. [[reducing-the-third-move|세 번째 움직임은 하나로 충분하다]]의 2에 의해 $D_0 = D$, $D_n = E$이고 이웃한 두 다이어그램이 동형이거나 한쪽에서 R1, R2, R3⁺ 가운데 하나로 다른 쪽을 얻는 열이 있다. R3⁺의 두 꼴 가운데 $(-1, -1, -1; 1, 1, 1)$은 라이데마이스터 움직임의 2에 의해 꼴이 $(1, 1, 1; 1, 1, 1)$인 R3의 역이다. 그러므로 위의 네 경우와 준비 1의 역에 의해, 이웃한 두 다이어그램 사이에는 언제나 $D_{i-1}$에서 $D_i$로의 맞대응이 있다. [[mathematical-induction|귀납법]]과 준비 1의 합성에 의해 $D$에서 $E$로의 맞대응이 있다($n = 0$이면 항등함수들이다).

**(2)** $D \sim E$이면 (1)의 $\Phi_Q$가 두 유한집합 사이의 전단사이므로 원소의 개수가 같다.

**(3)** 퀀들 색칠의 4에 의해 $\operatorname{Fox}_n(D) = \operatorname{QC}_{\operatorname{Di}(\mathbb{Z}_n)}(D)$이므로 (2)의 경우이다. [[fox-coloring|폭스 n-색칠]]의 2에 의해 자명하지 않은 $n$-색칠이 있는 것은 $|\operatorname{Fox}_n(D)| > n$인 것과 같으므로 둘째 문장이 나온다.

**(4)** 원소가 하나인 퀀들 $\{z\}$에서 $Q$로 가는, 값이 $q$인 함수를 $h$라 하자. [[quandle|퀀들]]의 7의 (ii)에 의해 $h$는 준동형이다. $D$와 $E$의 $\{z\}$-색칠은 각각 하나뿐이므로 $\Phi_{\{z\}}$는 그 둘을 짝짓는다. 색 $q$의 상수 색칠은 이 색칠에 $h$를 합성한 것이므로, 맞대응의 등식에 의해 색 $q$의 상수 색칠로 간다. $\Phi_Q$는 전단사이므로 상수 색칠이 아닌 것은 상수 색칠이 아닌 것으로 간다. (1)에 의해 둘째 문장이 나온다.

**(5)** $\lambda, \mu \in \operatorname{QC}_Q(D)$, $r \in R$라 하자. [[quandle-coloring|퀀들 색칠]]의 7에 의해 색칠의 조건은 값에 관한 일차식의 등식이므로 $\lambda + \mu$와 $r\lambda$도 조건을 만족하고, 값이 모두 $0_M$인 함수도 그렇다. 가군의 계산 법칙은 변마다 성립하므로 $\operatorname{QC}_Q(D)$는 $R$-가군이다.

$M \oplus M$은 [[direct-sum-of-modules|가군의 유한 직합]]이고, $\operatorname{pr}_1$, $\operatorname{pr}_2 : M \oplus M \to M$은 두 사영이며, $\sigma : M \oplus M \to M$은 $\sigma(x) = x_1 + x_2$인 함수이다. 셋 모두 $R$-준동형이므로 퀀들의 7의 (iv)에 의해 $Q_2 = \operatorname{Alex}_t(M \oplus M)$에서 $Q$로의 퀀들 준동형이다. 변 $e$에서 두 성분이 $\lambda(e)$, $\mu(e)$인 함수를 $\eta : E_D \to M \oplus M$이라 하면, 성분마다 조건이 성립하므로 $\eta \in \operatorname{QC}_{Q_2}(D)$이다. $\operatorname{pr}_1 \circ \Phi_{Q_2}(\eta) = \Phi_Q(\operatorname{pr}_1 \circ \eta) = \Phi_Q(\lambda)$이고 마찬가지로 $\operatorname{pr}_2 \circ \Phi_{Q_2}(\eta) = \Phi_Q(\mu)$이다. 따라서
$$
\begin{aligned}
&\Phi_Q(\lambda + \mu) = \Phi_Q(\sigma \circ \eta) \\
&\quad = \sigma \circ \Phi_{Q_2}(\eta) \\
&\quad = \Phi_Q(\lambda) + \Phi_Q(\mu)
\end{aligned}
$$
이다. 또 $x$를 $rx$로 보내는 함수 $M \to M$은 $R$가 가환환이므로 $R$-준동형이고, 맞대응의 등식에 의해 $\Phi_Q(r\lambda) = r\Phi_Q(\lambda)$이다. $\Phi_Q$는 전단사이므로 동형사상이다. 아벨군 $A$에서는 퀀들의 5에 의해 $\operatorname{Di}(A) = \operatorname{Alex}_{-1}(A)$($R = \mathbb{Z}$)이고, $\mathbb{Z}$-가군의 동형사상은 군의 동형사상이다.
:::

## 예시와 반례

:::example[고리 하나를 펼 때]
코드 (O1+ U1+ O2+)(U2+)에서 R1로 1을 지우면 (O2+)(U2+)입니다. 앞의 다이어그램의 $Q$-색칠에서 변 $2_o$, $1_o$, $1_u$의 색은 모두 같습니다. $1_o$를 지날 때는 바뀌지 않고, $1_u$를 지날 때는 자기 자신과 셈하기 때문입니다. 이 색을 $a$, 변 $2_u$의 색을 $b$라 하면 남는 조건은 $b = b \triangleleft a$ 하나이고, 뒤의 다이어그램의 조건도 그것입니다. 맞대응은 $(a, b)$를 $(a, b)$로 보냅니다.
:::

:::example[세모를 밀 때 바뀌는 색]
$\operatorname{Di}(\mathbb{Z}_7)$에서 세 가닥으로 들어오는 색이 $t = [0]$, $m = [1]$, $b = [3]$이라 합시다. $x \triangleleft y = 2y - x$입니다. 움직이기 전에 맨 아래 가닥은 맨 위 가닥의 밑을 먼저 지나 $[-3] = [4]$가 되고, 가운데 가닥은 그때 이미 $[-1] = [6]$이므로 그 밑을 지나 $[12 - 4] = [1]$이 됩니다. 민 다음에는 색이 아직 $[1]$인 가운데 가닥의 밑을 먼저 지나 $[2 - 3] = [6]$이 되고, 맨 위 가닥의 밑을 지나 $[-6] = [1]$이 됩니다. 도중의 색은 $[4]$와 $[6]$으로 다르지만 나온 색은 $[1]$로 같습니다.
:::

:::counterexample[자기 분배가 깨지는 연산에서 세모를 밀기]
$\mathbb{Z}_3$에서 $[0]$으로는 아무것도 바꾸지 않고, $[1]$로는 $[0]$과 $[2]$를 맞바꾸고, $[2]$로는 $[0]$과 $[1]$을 맞바꾸는 연산은 (제자리)와 (되돌림)을 만족하지만 (자기 분배)는 만족하지 않습니다(퀀들 항목의 반례 '자기 분배가 깨지는 규칙'). $t = [2]$, $m = [0]$, $b = [1]$이면 움직이기 전의 나오는 색은 $(b \triangleleft t) \triangleleft (m \triangleleft t) = [0] \triangleleft [1] = [2]$이고, 민 다음은 $(b \triangleleft m) \triangleleft t = [1] \triangleleft [2] = [0]$입니다. 세 가닥으로 들어오는 색과 나가는 색을 모두 그대로 두는 짝짓기는 이 연산에서는 할 수 없습니다.
:::

:::counterexample[맞대응이 있어도 동치인지 알 수 없는 두 다이어그램]
가상 세잎매듭 O1+ O2+ U1+ U2+의 $Q$-색칠은 모든 퀀들 $Q$에서 상수 색칠뿐입니다(퀀들 색칠 항목의 예시 '가상 세잎매듭은 어떤 퀀들로도 한 색뿐이다'). $\bigcirc$의 색칠도 상수 색칠뿐이므로, 색 $q$의 상수 색칠끼리 짝지으면 색칠의 맞대응이 됩니다. 그렇지만 이것에서 두 다이어그램이 동치라는 결론은 나오지 않습니다. (1)은 한쪽 방향의 말입니다.
:::

## 확인 질문

:::check[어느 조건이 어느 움직임에서 쓰였나]
퀀들의 세 조건을 (1)의 증명에서 쓴 곳을 찾아보세요. R2에서 (제자리)를 쓰나요?

**답.** R1에서는 (제자리)와 (되돌림)을, R2에서는 (되돌림)만, R3에서는 (자기 분배)만 썼습니다. R2의 두 교차점은 위 가닥의 색이 모두 $t$이므로, 셈한 것을 되돌리기만 하면 됩니다.
:::

:::check[짝짓기의 결과를 미리 알기]
$\Phi$가 $D$에서 $E$로의 색칠의 맞대응이고, $D$의 $\operatorname{Di}(\mathbb{Z}_5)$-색칠 $\lambda$가 $E$의 색칠 $\mu$로 갑니다. 모든 변의 색을 $x$에서 $2x + [1]$로 바꾼 $D$의 색칠은 무엇으로 가나요?

**답.** $\mu$의 색을 같은 방법으로 바꾼 것으로 갑니다. $h(x) = 2x + [1]$은 $h(2b - a) = 4b - 2a + [1] = 2h(b) - h(a)$이므로 $\operatorname{Di}(\mathbb{Z}_5)$에서 자기 자신으로의 퀀들 준동형입니다. 맞대응의 등식에 $h$를 넣으면 됩니다.
:::

:::check[색칠의 수로 할 수 있는 말]
두 다이어그램 $D$, $E$의 $3$-색칠이 각각 $9$개, $27$개입니다. 무엇을 알 수 있나요? 둘 다 $9$개라면요?

**답.** $9 \ne 27$이면 (3)에 의해 두 다이어그램은 동치가 아닙니다. 둘 다 $9$개이면 $3$-색칠의 수로는 아무 결론도 얻지 못합니다. 다른 $n$이나 다른 퀀들로 세어 볼 수 있습니다.
:::
