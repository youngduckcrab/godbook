---
title: 순환군의 1차 코호몰로지
title_en: First Cohomology of a Cyclic Group
aliases: [순환군의 1차 코호몰로지, 순환군의 H¹, 순환군의 교차 준동형, first cohomology of a cyclic group, H^1 of a cyclic group]
kind: theorem
field: group-theory
msc: ["20J06"]
level: undergrad
summary: 순환군의 교차 준동형은 생성원에서의 값으로 정해진다. 유한 순환군이면 그 값은 노름 사상의 핵의 원소이고 무한 순환군이면 아무 원소이며, 1차 코호몰로지 군은 그것을 σa − a 꼴의 원소의 부분군으로 나눈 몫이다.
requires: [cyclic-subgroup, g-module, invariants-and-norm-map, crossed-homomorphism, cohomology-groups-of-a-group, subgroup-generated-by-a-subset, first-isomorphism-theorem, finite-sums-in-a-ring, order-of-cyclic-subgroup, crossed-homomorphisms-and-complements, induced-maps-in-group-cohomology]
sources:
  - ref: mathlib4-group-cohomology
    loc: "RepresentationTheory/Homological/GroupCohomology/FiniteCyclic.lean:108–117 (groupCohomologyIsoOdd)"
    checked: original
    note: "출처는 g 로 생성되는 유한 순환군에서 홀수 i 마다 Hⁱ(G, A) 가 짧은 복합체 A → A → A(앞은 ρ(g) − 1, 뒤는 노름)의 호몰로지와 동형임을 주기적인 사영 분해로 보인다. i = 1 인 경우가 (1)이다. 이 항목은 교차 준동형의 생성원에서의 값으로 바로 증명한다."
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2.1절, Definition 2.2 p.15; 2.4절, Proposition 2.15 p.22"
    checked: original
    note: "출처는 유한군의 −1차 테이트 코호몰로지를 노름 사상의 핵을 I_G M 으로 나눈 것으로 정하고, 유한 순환군의 테이트 코호몰로지가 차수를 2 만큼 옮겨도 같다는 것을 보인다. 둘을 −1차와 1차에 쓰면 (1)의 동형을 얻는다. 이 항목은 테이트 코호몰로지를 쓰지 않는다."
proof: full
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 [[cyclic-subgroup|순환군]]이고 $\sigma$가 그 생성원이며 $A$가 [[g-module|G-가군]]이라 하자. 각 $a \in A$를 $\sigma a - a$로 보내는 군 준동형 $\sigma - 1 : A \to A$, $I_GA$, 그리고 $G$가 유한군일 때의 노름 사상 $\operatorname{Nm}_G$는 [[invariants-and-norm-map|불변원과 노름 사상]]의 것이다. 교차 준동형은 [[crossed-homomorphism|교차 준동형]]의 것이고, $Z^1(G, A)$, $B^1(G, A)$, $H^1(G, A)$, $[f]$는 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것이다.

$f$를 $f(\sigma)$로 보내는 함수를 $\varepsilon : Z^1(G, A) \to A$라 하자. $\varepsilon$은 단사인 군 준동형이고 $\varepsilon(B^1(G, A)) = (\sigma - 1)(A)$이다. 또 다음이 성립한다.

1. (유한 순환군) $G$가 유한군이고 $n = |G|$이면 $\varepsilon$의 상은 $\operatorname{Ker} \operatorname{Nm}_G$이다. $a \in \operatorname{Ker} \operatorname{Nm}_G$에 대하여 $\varepsilon(f) = a$인 교차 준동형 $f$는 $i \ge 0$인 모든 정수 $i$에서 $f(\sigma^i) = \sum_{j=0}^{i-1} \sigma^j a$인 것이다. $[f]$를 $f(\sigma) + (\sigma - 1)(A)$로 보내는 함수는 군의 동형사상
   $$
   \begin{aligned}
   &H^1(G, A) \\
   &\quad \to \operatorname{Ker} \operatorname{Nm}_G / (\sigma - 1)(A)
   \end{aligned}
   $$
   이고, $(\sigma - 1)(A) = I_GA$이다.
2. (무한 순환군) $G$가 무한군이면 $\varepsilon$은 동형사상 $Z^1(G, A) \to A$이다. $[f]$를 $f(\sigma) + (\sigma - 1)(A)$로 보내는 함수는 군의 동형사상
   $$
   H^1(G, A) \to A / (\sigma - 1)(A)
   $$
   이고, $(\sigma - 1)(A) = I_GA$이다.
3. (자연성) $A'$이 $G$-가군이고 $u : A \to A'$이 $G$-준동형이면, $f \in Z^1(G, A)$에서 $\varepsilon(u \circ f) = u(\varepsilon(f))$이다. 곧 (1)이나 (2)의 동형사상으로 옮기면 $u_* : H^1(G, A) \to H^1(G, A')$은 $a + (\sigma - 1)(A)$를 $u(a) + (\sigma - 1)(A')$으로 보낸다.
4. (생성원을 바꾸기) $k \ge 0$이 정수이고 $\sigma^k$도 $G$의 생성원이면, $f \in Z^1(G, A)$에서 $f(\sigma^k) = \sum_{j=0}^{k-1} \sigma^j f(\sigma)$이다.
:::

:::english
Let $G$ be a cyclic group with generator $\sigma$ and let $A$ be a $G$-module. The homomorphism $\sigma - 1 : A \to A$ sending each $a \in A$ to $\sigma a - a$, the subgroup $I_GA$ and, when $G$ is finite, the norm map $\operatorname{Nm}_G$ are those of the entry on invariants and the norm map. Crossed homomorphisms are those of their own entry, and $Z^1(G, A)$, $B^1(G, A)$, $H^1(G, A)$, $[f]$ are those of the entry on cohomology groups.

Let $\varepsilon : Z^1(G, A) \to A$ be the function sending $f$ to $f(\sigma)$. It is an injective group homomorphism, and $\varepsilon(B^1(G, A)) = (\sigma - 1)(A)$. Moreover the following hold.

1. (Finite cyclic groups) If $G$ is finite and $n = |G|$, then the image of $\varepsilon$ is $\operatorname{Ker} \operatorname{Nm}_G$. For $a \in \operatorname{Ker} \operatorname{Nm}_G$ the crossed homomorphism $f$ with $\varepsilon(f) = a$ is the one with $f(\sigma^i) = \sum_{j=0}^{i-1} \sigma^j a$ for all integers $i \ge 0$. The function sending $[f]$ to $f(\sigma) + (\sigma - 1)(A)$ is an isomorphism of groups
   $$
   \begin{aligned}
   &H^1(G, A) \\
   &\quad \to \operatorname{Ker} \operatorname{Nm}_G / (\sigma - 1)(A),
   \end{aligned}
   $$
   and $(\sigma - 1)(A) = I_GA$.
2. (Infinite cyclic groups) If $G$ is infinite, then $\varepsilon$ is an isomorphism $Z^1(G, A) \to A$. The function sending $[f]$ to $f(\sigma) + (\sigma - 1)(A)$ is an isomorphism of groups
   $$
   H^1(G, A) \to A / (\sigma - 1)(A),
   $$
   and $(\sigma - 1)(A) = I_GA$.
3. (Naturality) If $A'$ is a $G$-module and $u : A \to A'$ is a $G$-homomorphism, then $\varepsilon(u \circ f) = u(\varepsilon(f))$ for $f \in Z^1(G, A)$. That is, under the isomorphisms of (1) or (2), $u_* : H^1(G, A) \to H^1(G, A')$ sends $a + (\sigma - 1)(A)$ to $u(a) + (\sigma - 1)(A')$.
4. (Changing the generator) If $k \ge 0$ is an integer and $\sigma^k$ is also a generator of $G$, then $f(\sigma^k) = \sum_{j=0}^{k-1} \sigma^j f(\sigma)$ for $f \in Z^1(G, A)$.
:::

## 직관

순환군의 원소는 모두 $\sigma^i$이므로, 교차 준동형은 $f(\sigma) = a$ 하나로 모든 값이 정해집니다. $f(\sigma^2) = a + \sigma a$, $f(\sigma^3) = a + \sigma a + \sigma^2 a$로 이어집니다. 그러면 $a$로 아무 원소나 잡아도 될까요?

무한 순환군에서는 됩니다. $\sigma$의 거듭제곱이 되돌아오지 않으므로 지킬 조건이 없습니다. 원소가 $n$개인 순환군에서는 $\sigma^n = e$로 되돌아오므로 $a + \sigma a + \cdots + \sigma^{n-1}a = f(e) = 0$이어야 합니다. 왼쪽이 $a$의 노름입니다. 이 조건 하나면 충분하다는 것이 (1)입니다.

주 교차 준동형의 $\sigma$에서의 값은 $\sigma b - b$입니다. 그래서 1차 코호몰로지는 "가능한 $a$ 전체"를 "$\sigma b - b$ 꼴의 원소"로 나눈 것입니다.

## 증명

:::idea
$\varepsilon$이 단사라는 것은 생성원에서의 값이 교차 준동형을 정한다는 것이다. 상을 구할 때, 유한한 경우에는 부분합 $a + \sigma a + \cdots + \sigma^{i-1}a$가 $i$를 $n$으로 나눈 나머지에만 달린다는 것을 보이고, 무한한 경우에는 반직곱에서 $(a, \sigma)$의 거듭제곱을 쓴다.
:::

:::hint
$F(i) = \sum_{j=0}^{i-1} \sigma^j a$라 하면 $F(i + l) = F(i) + \sigma^iF(l)$이다.
:::

:::proof
$\varepsilon(f + f') = f(\sigma) + f'(\sigma)$이므로 $\varepsilon$은 군 준동형이다. [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (3)에 의해 $\{\sigma\}$는 $G$를 생성하므로 교차 준동형의 (3)에 의해 $\varepsilon$은 단사이다. $\varepsilon(d^0b) = \sigma b - b$이므로 $\varepsilon(B^1(G, A)) = (\sigma - 1)(A)$이다. 불변원과 노름 사상의 (4)에 의해 $(\sigma - 1)(A) = I_GA$이다.

$P = \varepsilon(Z^1(G, A))$라 하자. $f$를 $f(\sigma) + (\sigma - 1)(A)$로 보내는 $Z^1(G, A) \to P/(\sigma - 1)(A)$는 전사인 준동형이고, $\varepsilon$이 단사이므로 그 핵은 $B^1(G, A)$이다. [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 $[f]$를 $f(\sigma) + (\sigma - 1)(A)$로 보내는 함수는 동형사상 $H^1(G, A) \to P/(\sigma - 1)(A)$이다. 그러므로 (1)과 (2)에서는 $P$를 구하면 된다.

**(1)** $\sigma^n = e$이다. $f \in Z^1(G, A)$이면 교차 준동형의 (1)과 불변원과 노름 사상의 (4)에 의해
$$
\begin{aligned}
0 = f(\sigma^n) &= \sum_{j=0}^{n-1} \sigma^jf(\sigma) \\
&= \operatorname{Nm}_G(f(\sigma))
\end{aligned}
$$
이다. 거꾸로 $a \in \operatorname{Ker} \operatorname{Nm}_G$라 하고, $i \ge 0$인 정수 $i$에 대하여 $F(i) = \sum_{j=0}^{i-1} \sigma^ja$라 하자. [[finite-sums-in-a-ring|환의 유한 합]]의 (4), (5), (7)에 의해
$$
\begin{aligned}
F(i + l) &= F(i) + \sum_{j=i}^{i+l-1} \sigma^ja \\
&= F(i) + \sigma^iF(l)
\end{aligned}
$$
이다. $F(n) = \operatorname{Nm}_G(a) = 0$이므로 $F(i + n) = F(i) + \sigma^iF(n) = F(i)$이고, $F(i)$는 $i$를 $n$으로 나눈 나머지에만 달린다. [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (1), (4)에 의해 $G$의 원소는 $0 \le i \le n - 1$인 $i$ 하나에 대한 $\sigma^i$이고 $\sigma^i$는 $i$를 $n$으로 나눈 나머지로 정해지므로, $i \ge 0$인 모든 $i$에서 $f(\sigma^i) = F(i)$인 함수 $f : G \to A$가 있다. 위의 등식은 $f(\sigma^i\sigma^l) = f(\sigma^i) + \sigma^if(\sigma^l)$이라는 것이므로 $f$는 교차 준동형이고, $f(\sigma) = F(1) = a$이다. 따라서 $P = \operatorname{Ker} \operatorname{Nm}_G$이다.

**(2)** $a \in A$라 하자. $E = A \rtimes_\alpha G$를 [[crossed-homomorphisms-and-complements|교차 준동형과 여부분군]]의 $H = G$인 반직곱이라 하고 $w = (a, \sigma) \in E$라 하자. 순환 부분군의 크기의 (5)에 의해 $G$의 원소는 정수 $k$ 하나에 대한 $\sigma^k$이므로, $s(\sigma^k) = w^k$인 함수 $s : G \to E$가 있고 $w^kw^l = w^{k+l}$이므로 $s$는 준동형이다. $w^k$의 둘째 성분은 $\sigma^k$이므로 $s(g) = (f(g), g)$인 함수 $f : G \to A$가 있다. 교차 준동형과 여부분군의 (1)에 의해 $f$는 교차 준동형이고, $s(\sigma) = w$이므로 $f(\sigma) = a$이다. 따라서 $P = A$이다.

**(3)** $(u \circ f)(\sigma) = u(f(\sigma))$이고, [[induced-maps-in-group-cohomology|군 코호몰로지의 유도 사상]]의 (5)에 의해 $u_*[f] = [u \circ f]$이다.

**(4)** 교차 준동형의 (1)이다.
:::

## 예시와 반례

:::example[원소가 넷인 순환군]
$G = \{e, \sigma, \sigma^2, \sigma^3\}$이 순환군이고 $\mathbb{Z}_8$에 $\sigma[a] = [3a]$로 작용한다고 합시다. $3^2 = 9 \equiv 1 \pmod 8$이므로 이런 작용이 있습니다. $\operatorname{Nm}_G([a]) = [a + 3a + a + 3a] = [8a] = [0]$이므로 핵은 $\mathbb{Z}_8$ 전체이고, $(\sigma - 1)([a]) = [2a]$입니다. 따라서 $H^1(G, \mathbb{Z}_8) \cong \mathbb{Z}_8/2\mathbb{Z}_8$은 원소가 $2$개입니다.
:::

:::example[무한 순환군이 부호로 작용할 때]
$G = (\mathbb{Z}, +)$의 생성원 $1$이 $\mathbb{Z}$에 부호를 바꾸어 작용하면 $(\sigma - 1)(a) = -2a$이므로 $H^1(\mathbb{Z}, \mathbb{Z}) \cong \mathbb{Z}/2\mathbb{Z}$입니다. 작용이 자명하면 $(\sigma - 1)(A) = \{0\}$이고 $H^1(\mathbb{Z}, \mathbb{Z}) \cong \mathbb{Z}$입니다.
:::

:::counterexample[노름이 0 이 아닌 값]
유한 순환군에서는 $f(\sigma)$로 아무 원소나 잡을 수 없습니다. $G = \{e, \sigma\}$가 $\mathbb{Z}$에 자명하게 작용할 때 $f(\sigma) = 1$인 교차 준동형이 있다면 $0 = f(\sigma^2) = 1 + 1$이어야 합니다. $\operatorname{Nm}_G(1) = 2 \ne 0$이므로 그런 $f$는 없습니다.
:::

:::counterexample[순환군이 아니면 값 하나로 부족하다]
$G = \mathbb{Z}_2 \times \mathbb{Z}_2$가 $\mathbb{Z}_2$에 자명하게 작용하면 교차 준동형은 준동형 $G \to \mathbb{Z}_2$이고 넷입니다. 한 원소에서의 값은 $[0]$과 $[1]$ 둘뿐이므로, 어떤 $\sigma \in G$를 잡아도 $f$를 $f(\sigma)$로 보내는 함수는 단사가 아닙니다. $H^1(G, \mathbb{Z}_2)$는 원소가 $4$개이고 $\mathbb{Z}_2$의 부분군의 몫군은 원소가 $2$개 이하이므로, (1)과 같은 꼴로 적을 수 없습니다.
:::

## 확인 질문

:::check[$G = \{e\}$를 생성원이 $e$인 순환군으로 보면 (1)은 무엇을 말하는가?]
$\operatorname{Nm}_G$는 항등함수이므로 핵이 $\{0\}$이고 $H^1(G, A) = \{0\}$입니다. [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 (3)과 맞습니다.
:::

:::check[원소가 $n$개인 순환군이 $A$에 자명하게 작용하면 $H^1(G, A)$는?]
$\operatorname{Nm}_G(a) = n \cdot a$이고 $(\sigma - 1)(A) = \{0\}$이므로 $n \cdot a = 0$인 $a \in A$ 전체의 군과 동형입니다. 예를 들어 $A = \mathbb{Z}_m$이면 원소가 $\gcd(n, m)$개입니다.
:::
