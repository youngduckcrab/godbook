---
title: 교대군의 정규부분군과 길이 3인 순환치환
title_en: Normal Subgroups of the Alternating Group Contain a 3-Cycle
aliases: [교대군의 정규부분군은 3-순환치환을 품는다, 정규부분군의 원소로 3-순환치환 만들기, every nontrivial normal subgroup of A_n contains a 3-cycle]
kind: theorem
field: group-theory
msc: ["20B30"]
level: undergrad
summary: "원소가 다섯 이상인 유한집합 X 에서 교대군 A_X 의 정규부분군 N 이 항등치환만으로 되어 있지 않으면 N 은 길이 3인 순환치환을 원소로 갖는다. N 의 항등치환이 아닌 원소 σ 의 궤도의 크기로 경우를 나누고, 길이 3인 순환치환 ρ 로 만든 σ⁻¹ρσρ⁻¹ 이나 σ² 를 계산한다."
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, disjoint-union-count, prime-number, well-ordering-principle, group, group-basic-properties, power-in-a-group, laws-of-exponents, finite-product-in-a-group, subgroup, normal-subgroup, symmetric-group, support-of-a-permutation, orbits-of-a-permutation, cycle-permutation, conjugate-of-a-cycle, parity-of-a-permutation, alternating-group, cycle-type-of-a-permutation, solvable-group-examples]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "10.2절 The Simplicity of the Alternating Group, Lemma 10.10 과 그 증명 (p.128–129); 5.4절 Exercises, 연습문제 23 (p.72)과 부록 B 의 힌트 5.4.11 (p.322); 13.2절 Solvable Groups, Example 13.12 (p.162), Example 13.19 (p.165); 6.4절 Reading Questions, 3 (p.78)"
    checked: original
    note: "출처 Lemma 10.10(p.128)은 n ≥ 5 에서 A_n 의 자명하지 않은 정규부분군 N 이 3-순환치환을 품는다고 진술한다. 이것이 (5)이다. 출처의 증명(p.128–129)은 N 의 원소 σ 의 순환 구조(cycle structures)를 다섯 가지 — σ 가 3-순환치환, σ = τ(a₁, a₂, …, a_r) (r > 3), σ = τ(a₁, a₂, a₃)(a₄, a₅, a₆), σ = τ(a₁, a₂, a₃) 이고 τ 는 서로소인 호환의 곱, σ = τ(a₁, a₂)(a₃, a₄) 이고 τ 는 짝수 개의 서로소인 호환의 곱 — 로 나누고, 차례로 σ⁻¹(a₁, a₂, a₃)σ(a₁, a₂, a₃)⁻¹ = (a₁, a₃, a_r), σ⁻¹(a₁, a₂, a₄)σ(a₁, a₂, a₄)⁻¹ = (a₁, a₄, a₂, a₆, a₃), σ² = (a₁, a₃, a₂), σ⁻¹(a₁, a₂, a₃)σ(a₁, a₂, a₃)⁻¹ = (a₁, a₃)(a₂, a₄) 와 μ = (a₁, a₃, b) 로 만든 μ⁻¹(a₁, a₃)(a₂, a₄)μ(a₁, a₃)(a₂, a₄) = (a₁ a₃ b) 를 계산한다. (1)–(4)의 식은 이 계산들과 같다. 이 항목은 경우를 순환 분해 대신 σ 의 궤도의 크기로 나누고, 식을 궤도의 원소 x, σ(x), σ²(x), … 로 적는다. 출처의 증명은 σ 가 항등치환이 아니라는 가정(첫 문장은 'Let σ be an arbitrary element in a normal subgroup N'), 다섯 경우가 항등치환이 아닌 모든 짝치환을 덮는다는 것, 마지막 경우의 τ 가 짝수 개의 호환의 곱이라는 것의 근거를 적지 않는다. 이 항목은 (5)의 증명에서 경우가 모두를 덮는다는 것을 보이고, (4)에서는 원소가 둘인 궤도가 하나뿐이면 σ 가 호환이라 홀치환이라는 것으로 그런 궤도가 둘 이상임을 얻는다. 출처의 마지막 식의 '(a1, ba3)' 은 PDF p.129 에서도 쉼표 하나가 빠진 꼴이고 (a₁, b, a₃) = μ⁻¹ 을 뜻한다. 출처의 증명은 n ≥ 5 를 마지막 경우에서 b 를 찾는 데('Since n ≥ 5, we can find b')에만 쓰고, 이 항목의 (1)–(3)은 |X| ≥ 5 를 가정하지 않으며 (3)은 σ 가 N 에 든다는 것도 쓰지 않는다. 출처 연습문제 5.4.23(p.72)은 홀수 길이의 순환치환의 제곱이 순환치환임을 보이라 하고, (3)은 원소가 셋인 궤도 위에서 같은 계산을 한다. 예시 '$A_6$의 원소 $(1\\ 2\\ 3)(4\\ 5\\ 6)$에서 길이 $3$인 순환치환 얻기' 는 출처 증명의 셋째 경우에 a_i = i 를 넣은 뒤 둘째 경우를 이어 쓴 것이고, 예시 '$A_5$의 원소 $(1\\ 2)(3\\ 4)$에서 길이 $3$인 순환치환 얻기' 는 마지막 경우에 a_i = i, b = 5 를 넣은 것이다. 출처 연습문제 5.4.11 의 힌트(p.322)는 A₅ 의 원소의 꼴로 (a₁, a₂)(a₃, a₄) 를 든다. 반례 '원소가 넷인 집합의 $V$' 의 V 는 출처 Example 13.19(p.165)의 A₄ ⊃ {(1), (1 2)(3 4), (1 3)(2 4), (1 4)(2 3)} ⊃ {(1)} 에 나오고, 같은 부분군이 Example 13.12(p.162)의 D₄ 의 부분정규열과 6.4절 Reading Questions 3(p.78)에도 나온다. 확인 질문 '$X = \\{1, \\dots, 6\\}$에서 $\\sigma = (1\\ 2\\ 3\\ 4)(5\\ 6)$이 $A_6$의 정규부분군 $N$의 원소이면, (1)이 주는 $N$의 길이 $3$인 순환치환은 무엇인가?' 는 출처 증명의 둘째 경우에 r = 4 와 a_i = i 를 넣은 것이고, 확인 질문 '$X = \\{1, \\dots, 7\\}$에서 $\\sigma = (1\\ 2\\ 3)(4\\ 5)(6\\ 7)$은 어느 경우에 들고, $N$의 어떤 길이 $3$인 순환치환을 주는가?' 는 넷째 경우에 값을 넣은 것이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(출처 13.4.20 대조, |X| ≤ 3 경계). 자기 검토에서 단원 글의 거짓 일반 문장 2건과 직관의 문장 1건을 고쳤다."
added: 2026-12-02
---

:::statement
$X$가 [[finite-set|유한집합]]이고 $N$이 교대군 $A_X$의 [[normal-subgroup|정규부분군]]이라 하자. $S_X$와 그 곱(합성), 항등치환 $i_X$는 [[symmetric-group|대칭군]], 거듭제곱 $\sigma^n$은 [[power-in-a-group|군의 거듭제곱]], 궤도 $O_\sigma(x)$는 [[orbits-of-a-permutation|치환의 궤도]], 순환치환과 그 길이는 [[cycle-permutation|순환치환]], 교대군 $A_X$는 [[alternating-group|교대군]], 원소가 $k$개인 궤도 전체의 집합 $\operatorname{Orb}_k(\sigma)$는 [[cycle-type-of-a-permutation|치환의 순환형]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수]]의 것이다.

1. (원소가 넷 이상인 궤도) $\sigma \in N$이고 $x \in X$이며 $k = |O_\sigma(x)| \ge 4$라 하자. 그러면 $x$, $\sigma(x)$, $\sigma^2(x)$, $\sigma^{k-1}(x)$는 서로 다르고, $\rho = (x\ \ \sigma(x)\ \ \sigma^2(x))$에 대하여
   $$\begin{aligned} &\sigma^{-1}\rho\sigma\rho^{-1} \\ &\quad = (x\ \ \sigma^2(x)\ \ \sigma^{k-1}(x)) \end{aligned}$$
   은 $N$의 원소이다. 따라서 $N$은 길이 $3$인 순환치환을 원소로 갖는다.
2. (원소가 셋인 궤도가 둘 이상) $\sigma \in N$이고 $|\operatorname{Orb}_3(\sigma)| \ge 2$이면 $N$은 길이 $3$인 순환치환을 원소로 갖는다. 더 자세히, $x$와 $y$가 원소가 $3$개인 서로 다른 두 궤도의 원소이면 $x$, $\sigma(x)$, $\sigma^2(x)$, $y$, $\sigma^2(y)$는 서로 다르고, $\rho = (x\ \ \sigma(x)\ \ y)$에 대하여
   $$\begin{aligned} &\sigma^{-1}\rho\sigma\rho^{-1} \\ &\quad = (x\ \ y\ \ \sigma(x)\ \ \sigma^2(y)\ \ \sigma^2(x)) \end{aligned}$$
   은 길이 $5$인 순환치환이고 $N$의 원소이다.
3. (원소가 셋인 궤도가 하나) $\sigma \in S_X$이고 $|\operatorname{Orb}_3(\sigma)| = 1$이며 원소가 $4$개 이상인 $\sigma$의 궤도가 없다고 하자. $x$가 원소가 $3$개인 그 궤도의 원소이면
   $$\sigma^2 = (x\ \ \sigma^2(x)\ \ \sigma(x))$$
   이고, 이것은 길이 $3$인 순환치환이다. 따라서 $\sigma \in N$이면 $N$은 길이 $3$인 순환치환 $\sigma^2$을 원소로 갖는다.
4. (원소가 둘 이하인 궤도뿐) $|X| \ge 5$이고 $\sigma \in N$, $\sigma \ne i_X$이며 $\sigma$의 궤도가 모두 원소를 $2$개 이하로 가지면 $N$은 길이 $3$인 순환치환을 원소로 갖는다.
5. (교대군의 정규부분군) $|X| \ge 5$이고 $N \ne \{i_X\}$이면 $N$은 길이 $3$인 순환치환을 원소로 갖는다.
:::

:::english
Let $X$ be a finite set and let $N$ be a normal subgroup of the alternating group $A_X$. The group $S_X$ with its product (composition) and the identity permutation $i_X$ are as in the entry on the symmetric group, powers $\sigma^n$ are as in the entry on powers in a group, orbits $O_\sigma(x)$ are as in the entry on orbits of a permutation, cycles and their lengths are as in the entry on cycles, $A_X$ is as in the entry on the alternating group, and the set $\operatorname{Orb}_k(\sigma)$ of orbits with $k$ elements is as in the entry on the cycle type of a permutation. The number of elements $|A|$ is as in the entry on the number of elements.

1. (An orbit with at least four elements) Let $\sigma \in N$, $x \in X$ and $k = |O_\sigma(x)| \ge 4$. Then $x$, $\sigma(x)$, $\sigma^2(x)$, $\sigma^{k-1}(x)$ are distinct, and for $\rho = (x\ \ \sigma(x)\ \ \sigma^2(x))$ the element
   $$\begin{aligned} &\sigma^{-1}\rho\sigma\rho^{-1} \\ &\quad = (x\ \ \sigma^2(x)\ \ \sigma^{k-1}(x)) \end{aligned}$$
   belongs to $N$. Hence $N$ contains a $3$-cycle.
2. (At least two orbits with three elements) If $\sigma \in N$ and $|\operatorname{Orb}_3(\sigma)| \ge 2$, then $N$ contains a $3$-cycle. More precisely, if $x$ and $y$ lie in two different orbits with $3$ elements each, then $x$, $\sigma(x)$, $\sigma^2(x)$, $y$, $\sigma^2(y)$ are distinct, and for $\rho = (x\ \ \sigma(x)\ \ y)$ the element
   $$\begin{aligned} &\sigma^{-1}\rho\sigma\rho^{-1} \\ &\quad = (x\ \ y\ \ \sigma(x)\ \ \sigma^2(y)\ \ \sigma^2(x)) \end{aligned}$$
   is a cycle of length $5$ and belongs to $N$.
3. (Exactly one orbit with three elements) Let $\sigma \in S_X$ with $|\operatorname{Orb}_3(\sigma)| = 1$, and suppose $\sigma$ has no orbit with $4$ or more elements. If $x$ lies in the orbit with $3$ elements, then
   $$\sigma^2 = (x\ \ \sigma^2(x)\ \ \sigma(x)),$$
   which is a $3$-cycle. Hence if $\sigma \in N$, then $N$ contains the $3$-cycle $\sigma^2$.
4. (Only orbits with at most two elements) If $|X| \ge 5$, $\sigma \in N$, $\sigma \ne i_X$, and every orbit of $\sigma$ has at most $2$ elements, then $N$ contains a $3$-cycle.
5. (Normal subgroups of the alternating group) If $|X| \ge 5$ and $N \ne \{i_X\}$, then $N$ contains a $3$-cycle.
:::

## 직관

정규부분군 $N$의 원소 $\sigma$와 짝치환 $\rho$가 있으면 $\rho\sigma\rho^{-1}$도 $N$에 있고, 따라서 $\sigma^{-1}(\rho\sigma\rho^{-1})$도 $N$에 있습니다. 이 원소는 $\sigma^{-1}\rho\sigma$와 $\rho^{-1}$의 곱입니다. $\sigma^{-1}\rho\sigma$는 $\rho$의 점들의 이름을 $\sigma^{-1}$로 바꾼 것이므로, $\rho$를 길이 $3$인 순환치환으로 고르면 두 순환치환이 움직이는 점은 모두 합쳐 여섯 개 이하입니다. 큰 치환 $\sigma$에서 몇 개의 점만 움직이는 작은 치환을 뽑아내는 셈이고, $\rho$의 점을 잘 고르면 그것이 길이 $3$인 순환치환이 되거나, 같은 일을 한 번 더 할 수 있는 치환이 됩니다.

어떻게 고를지는 $\sigma$의 궤도의 크기로 정합니다. 원소가 넷 이상인 궤도가 있으면 (1), 원소가 셋인 궤도가 둘 이상이면 (2)가 길이 $5$인 순환치환을 만들어 (1)로 넘기고, 원소가 셋인 궤도가 하나뿐이면 (3)처럼 $\sigma$를 두 번 곱하는 것으로 됩니다. 항등치환이 아닌 $\sigma$에서 남는 것은 모든 궤도의 원소가 둘 이하인 경우이고, 이때 원소가 둘인 궤도가 하나뿐이면 $\sigma$는 호환이라 짝치환이 아니므로 그런 궤도가 둘 이상입니다. 이 경우 (4)는 $\sigma$의 네 점 말고 다섯째 점을 하나 더 씁니다.

그래서 $|X| \ge 5$라는 가정은 (1)–(3)에는 없고, (4)와 그것을 쓰는 (5)에만 있습니다. 원소가 넷인 집합에서는 실제로 (5)가 성립하지 않습니다(반례 '원소가 넷인 집합의 $V$'). (2)의 경우는 서로 다른 점이 여섯 개 필요하므로 $|X| = 5$에서는 생기지 않습니다.

## 증명

:::idea
$\rho$가 길이 $3$인 순환치환이면 $\sigma^{-1}\rho\sigma\rho^{-1} \in N$이고, [[conjugate-of-a-cycle|순환치환의 켤레]]의 (1)로 $\sigma^{-1}\rho\sigma$를 길이 $3$인 순환치환으로 쓴 뒤 두 순환치환의 곱을 점마다 계산한다. 경우는 $\sigma$의 궤도의 크기로 나눈다.
:::

:::hint
$\sigma^{-1}\rho\sigma = \sigma^{-1}\rho(\sigma^{-1})^{-1}$이므로 순환치환의 켤레의 (1)을 $\sigma^{-1}$에 쓰면 $\sigma^{-1}(a\ b\ c)\sigma = (\sigma^{-1}(a)\ \sigma^{-1}(b)\ \sigma^{-1}(c))$입니다. 궤도 $O_\sigma(x)$의 원소가 $k$개이면 $\sigma^{-1}(x) = \sigma^{k-1}(x)$입니다.
:::

:::hint
모든 궤도의 원소가 둘 이하일 때, 원소가 둘인 궤도가 하나뿐이면 $\sigma$가 무엇인지 [[cycle-permutation|순환치환]]의 (8)로 생각해 보세요.
:::

:::proof
**준비.** $S_X$의 곱은 합성이고, 넷 이상의 원소의 곱은 [[finite-product-in-a-group|군의 유한 곱]]의 (3)에 의해 괄호 없이 쓰며, 그 곱의 값은 군의 유한 곱의 (10)에 의해 오른쪽 인수부터 차례로 적용해 얻는다. [[alternating-group|교대군]]의 (1)에 의해 $A_X$는 $S_X$의 부분군이고, [[subgroup|부분군]]의 (1)–(3)에 의해 군 $A_X$와 그 부분군 $N$ 안의 곱, 항등원, 역원은 $S_X$의 것과 같다. 길이 $3$인 순환치환은 [[parity-of-a-permutation|치환의 홀짝]]의 (3)에 의해 짝치환이므로 $A_X$의 원소이다.

다음 사실 (가)를 쓴다. *$\sigma \in N$이고 $\rho \in A_X$이면 $\sigma^{-1}\rho\sigma\rho^{-1} \in N$이다.* $N$은 $A_X$의 정규부분군이므로 [[normal-subgroup|정규부분군]]의 정의에 의해 $\rho\sigma\rho^{-1} \in N$이고, 부분군의 (2)에 의해 $\sigma^{-1} \in N$이며, $N$은 곱에 대해 닫혀 있으므로 $\sigma^{-1}(\rho\sigma\rho^{-1}) \in N$이다. 일반 결합법칙에 의해 이것은 $\sigma^{-1}\rho\sigma\rho^{-1}$이다.

또 사실 (나)를 쓴다. *$a$, $b$, $c$가 서로 다르면 $\sigma^{-1}(a\ b\ c)\sigma = (\sigma^{-1}(a)\ \sigma^{-1}(b)\ \sigma^{-1}(c))$이다.* [[group-basic-properties|군의 기본 성질]]의 (5)에 의해 $\sigma = (\sigma^{-1})^{-1}$이므로 [[conjugate-of-a-cycle|순환치환의 켤레]]의 (1)을 $\sigma^{-1}$에 쓰면 된다. 그리고 [[cycle-permutation|순환치환]]의 (1)에 의해 $(a\ b\ c)^{-1} = (c\ b\ a)$이다.

궤도에 관해서는 [[orbits-of-a-permutation|치환의 궤도]]의 (6)을 쓴다. $O = O_\sigma(x)$의 원소가 $k$개이면 $x, \sigma(x), \dots, \sigma^{k-1}(x)$는 서로 다르고((6)의 (ii)), $\sigma(\sigma^{k-1}(x)) = x$이므로((6)의 (iii)) $\sigma^{-1}(x) = \sigma^{k-1}(x)$이다. $1 \le i \le k - 1$이면 $\sigma(\sigma^{i-1}(x)) = \sigma^i(x)$이므로 $\sigma^{-1}(\sigma^i(x)) = \sigma^{i-1}(x)$이다. 서로 다른 두 궤도는 치환의 궤도의 (2)에 의해 공통인 원소가 없다.

**(1)** $a_1 = x$, $a_2 = \sigma(x)$, $a_3 = \sigma^2(x)$, $a_4 = \sigma^{k-1}(x)$로 둔다. $k \ge 4$이므로 지수 $0$, $1$, $2$, $k - 1$은 $0$ 이상 $k - 1$ 이하의 서로 다른 정수이고, 따라서 $a_1$, $a_2$, $a_3$, $a_4$는 서로 다르다. 준비에 의해 $\sigma^{-1}(a_1) = a_4$, $\sigma^{-1}(a_2) = a_1$, $\sigma^{-1}(a_3) = a_2$이다.

$\rho = (a_1\ a_2\ a_3) \in A_X$이므로 (가)에 의해 $\sigma^{-1}\rho\sigma\rho^{-1} \in N$이고, (나)에 의해 이것은 $(a_4\ a_1\ a_2)(a_3\ a_2\ a_1)$이다. 이 곱을 점마다 계산하면, 오른쪽 인수를 먼저 적용하여
$$\begin{aligned} a_1 &\to a_3 \to a_3, & a_3 &\to a_2 \to a_4, \\ a_4 &\to a_4 \to a_1, & a_2 &\to a_1 \to a_2 \end{aligned}$$
이고, $\{a_1, a_2, a_3, a_4\}$ 밖의 점은 두 인수가 모두 고정한다. 따라서 이 곱은 $a_1$을 $a_3$으로, $a_3$을 $a_4$로, $a_4$를 $a_1$로 보내고 나머지를 고정하므로, 순환치환의 표기의 정의에 의해 $(a_1\ a_3\ a_4) = (x\ \ \sigma^2(x)\ \ \sigma^{k-1}(x))$이다.

**(2)** $\operatorname{Orb}_3(\sigma)$의 서로 다른 두 원소 $O$, $O'$을 잡고 $x \in O$, $y \in O'$이라 하자. 치환의 궤도의 (2)에 의해 $O = O_\sigma(x)$, $O' = O_\sigma(y)$이다. $a_1 = x$, $a_2 = \sigma(x)$, $a_3 = \sigma^2(x)$, $a_4 = y$, $a_5 = \sigma(y)$, $a_6 = \sigma^2(y)$로 두면, $a_1$, $a_2$, $a_3$은 $O$의 서로 다른 원소이고 $a_4$, $a_5$, $a_6$은 $O'$의 서로 다른 원소이며 $O \cap O' = \emptyset$이므로, 여섯은 서로 다르다. $k = 3$이므로 준비에 의해 $\sigma^{-1}(a_1) = a_3$, $\sigma^{-1}(a_2) = a_1$, $\sigma^{-1}(a_4) = a_6$이다.

$\rho = (a_1\ a_2\ a_4)$로 두면 (가)에 의해 $\tau = \sigma^{-1}\rho\sigma\rho^{-1} \in N$이고, (나)에 의해 $\tau = (a_3\ a_1\ a_6)(a_4\ a_2\ a_1)$이다. 점마다 계산하면
$$\begin{aligned} a_1 &\to a_4 \to a_4, & a_4 &\to a_2 \to a_2, \\ a_2 &\to a_1 \to a_6, & a_6 &\to a_6 \to a_3, \\ a_3 &\to a_3 \to a_1 \end{aligned}$$
이고, $\{a_1, a_2, a_3, a_4, a_6\}$ 밖의 점($a_5$ 포함)은 두 인수가 모두 고정한다. 따라서 $\tau = (a_1\ a_4\ a_2\ a_6\ a_3)$이고 이것은 길이 $5$인 순환치환이다. 순환치환의 (4)에 의해 $O_\tau(a_1) = \{a_1, a_4, a_2, a_6, a_3\}$은 원소를 $5$개 가지므로, $\tau \in N$에 (1)을 쓰면 $N$은 길이 $3$인 순환치환을 원소로 갖는다.

**(3)** $O = O_\sigma(x)$가 원소가 $3$개인 하나뿐인 궤도라 하고 $\gamma = (x\ \ \sigma^2(x)\ \ \sigma(x))$로 둔다. 치환의 궤도의 (6)의 (ii)에 의해 $x$, $\sigma(x)$, $\sigma^2(x)$는 서로 다르므로 $\gamma$는 길이 $3$인 순환치환이고, $O = \{x, \sigma(x), \sigma^2(x)\}$이다. 모든 $y \in X$에서 $\sigma^2(y) = \gamma(y)$임을 보인다. 여기서 $\sigma^2(y) = \sigma(\sigma(y))$이고([[power-in-a-group|군의 거듭제곱]]), 치환의 궤도의 (6)의 (i)에 의해 $\sigma^3(x) = x$이다.

- $\sigma^2$을 $x$에 적용한 값은 $\sigma^2(x)$이고 $\gamma(x) = \sigma^2(x)$이다.
- [[laws-of-exponents|지수법칙]]에 의해 $\sigma^2(\sigma^2(x)) = \sigma^4(x) = \sigma(\sigma^3(x)) = \sigma(x)$이고 $\gamma(\sigma^2(x)) = \sigma(x)$이다.
- $\sigma^2(\sigma(x)) = \sigma^3(x) = x$이고 $\gamma(\sigma(x)) = x$이다.
- $y \notin O$이면 $\gamma(y) = y$이다. 또 치환의 궤도의 (2)에 의해 $O_\sigma(y) \ne O$이므로, $O_\sigma(y)$의 원소의 개수 $m$은 $3$이 아니고($O$가 원소가 셋인 하나뿐인 궤도) $4$ 이상도 아니므로, [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 (Z5)에 의해 $m = 1$이거나 $m = 2$이다. $m = 1$이면 치환의 궤도의 (4)에 의해 $\sigma(y) = y$이므로 $\sigma^2(y) = \sigma(y) = y$이고, $m = 2$이면 치환의 궤도의 (6)의 (iv)에 의해 $\sigma^2(y) = y$이다.

따라서 $\sigma^2 = \gamma$이다. $\sigma \in N$이면 $N$은 곱에 대해 닫혀 있으므로 $\sigma^2 = \sigma\sigma \in N$이다.

**(4)** $\sigma \ne i_X$이므로 $\sigma(x) \ne x$인 $x \in X$가 있고, 치환의 궤도의 (4)에 의해 $O_\sigma(x)$는 서로 다른 두 원소를 갖는다. 서로 다른 두 원소를 갖는 $\sigma$의 궤도가 하나뿐이라고 해 보자. 그 궤도는 유한집합이므로(치환의 궤도의 (5)) 순환치환의 (8)에 의해 $\sigma$는 순환치환이고 그 길이는 그 궤도의 원소의 개수, 곧 $2$이다. 그러면 $\sigma$는 호환이므로 치환의 홀짝의 (3)에 의해 홀치환이고, 치환의 홀짝의 (2)에 의해 짝치환이 아니다. 이것은 $\sigma \in N \subseteq A_X$에 어긋난다. 따라서 서로 다른 두 원소를 갖는 서로 다른 궤도 $O$, $O'$이 있다. 가정에 의해 둘 다 원소가 $2$개 이하이므로 원소가 정확히 $2$개이다.

$a_1 \in O$, $a_3 \in O'$을 잡고 $a_2 = \sigma(a_1)$, $a_4 = \sigma(a_3)$으로 둔다. 치환의 궤도의 (2)와 (6)에 의해 $O = \{a_1, a_2\}$, $O' = \{a_3, a_4\}$이고 $a_1, a_2, a_3, a_4$는 서로 다르며, $k = 2$이므로 준비에 의해 $\sigma^{-1}(a_1) = a_2$, $\sigma^{-1}(a_2) = a_1$, $\sigma^{-1}(a_3) = a_4$이다.

$\rho = (a_1\ a_2\ a_3)$으로 두면 (가)에 의해 $\pi = \sigma^{-1}\rho\sigma\rho^{-1} \in N$이고, (나)에 의해 $\pi = (a_2\ a_1\ a_4)(a_3\ a_2\ a_1)$이다. 점마다 계산하면
$$\begin{aligned} a_1 &\to a_3 \to a_3, & a_3 &\to a_2 \to a_1, \\ a_2 &\to a_1 \to a_4, & a_4 &\to a_4 \to a_2 \end{aligned}$$
이고 $\{a_1, a_2, a_3, a_4\}$ 밖의 점은 고정된다. 곧 $\pi$는 $a_1$과 $a_3$을, $a_2$와 $a_4$를 맞바꾸고 나머지를 고정한다.

$B = \{a_1, a_2, a_3, a_4\}$로 두면 각 $i \in \{1, 2, 3, 4\}$에 $a_i$를 대응시키는 함수는 $\{1, 2, 3, 4\}$에서 $B$로의 전단사이므로 $|B| = 4$이고([[finite-set|유한집합]]의 정의), [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $|X - B| = |X| - 4 \ge 1$이다. 따라서 $X - B$의 원소 $b$가 있다. $\mu = (a_1\ a_3\ b)$로 두면 $\mu \in A_X$이므로 부분군의 (2)에 의해 $\mu^{-1} \in A_X$이고, 정규부분군의 정의에 의해 $\mu^{-1}\pi(\mu^{-1})^{-1} = \mu^{-1}\pi\mu \in N$이다. $\pi \in N$이므로 $f = \mu^{-1}\pi\mu\pi \in N$이다. 순환치환의 (1)에 의해 $\mu^{-1} = (b\ a_3\ a_1)$이다. $f$를 점마다 계산하면, $\pi$, $\mu$, $\pi$, $\mu^{-1}$의 차례로 적용하여
$$\begin{aligned} a_1 &\to a_3 \to b \to b \to a_3, \\ a_3 &\to a_1 \to a_3 \to a_1 \to b, \\ b &\to b \to a_1 \to a_3 \to a_1, \\ a_2 &\to a_4 \to a_4 \to a_2 \to a_2, \\ a_4 &\to a_2 \to a_2 \to a_4 \to a_4 \end{aligned}$$
이고, $B \cup \{b\}$ 밖의 점은 네 인수가 모두 고정한다. 따라서 $f = (a_1\ a_3\ b)$이고, $N$은 길이 $3$인 순환치환을 원소로 갖는다.

**(5)** $N$은 부분군이므로 $i_X \in N$이고, $N \ne \{i_X\}$이므로 $\sigma \ne i_X$인 $\sigma \in N$이 있다. 원소가 $4$개 이상인 $\sigma$의 궤도가 있으면 (1)을 쓴다. 그런 궤도가 없으면 $\sigma$의 모든 궤도는 원소가 $3$개 이하이다((Z1), (Z5)). 이때 $|\operatorname{Orb}_3(\sigma)|$는 $0$ 이상인 정수이므로 (Z1), (Z5)에 의해 $2$ 이상이거나, $1$이거나, $0$이다. $2$ 이상이면 (2)를, $1$이면 (3)을 쓴다. $0$이면 모든 궤도의 원소가 $2$개 이하이므로 (4)를 쓴다. 어느 경우든 $N$은 길이 $3$인 순환치환을 원소로 갖는다.
:::

## 예시와 반례

:::example[$A_6$의 원소 $(1\ 2\ 3)(4\ 5\ 6)$에서 길이 $3$인 순환치환 얻기]
$X = \{1, \dots, 6\}$이고 $N$이 $A_6$의 정규부분군이며 $\sigma = (1\ 2\ 3)(4\ 5\ 6) \in N$이라 합시다. $\sigma$의 궤도는 $\{1, 2, 3\}$과 $\{4, 5, 6\}$이고 $6 - 2 = 4$가 짝수이므로 [[parity-of-a-permutation|치환의 홀짝]]의 (2)에 의해 $\sigma \in A_6$입니다. 원소가 셋인 궤도가 둘이므로 (2)를 $x = 1$, $y = 4$로 씁니다. $\sigma(1) = 2$, $\sigma^2(1) = 3$, $\sigma^2(4) = 6$이므로 $\rho = (1\ 2\ 4)$이고 $\tau = \sigma^{-1}\rho\sigma\rho^{-1} = (1\ 4\ 2\ 6\ 3) \in N$입니다.

이제 $\tau$에 (1)을 $x = 1$, $k = 5$로 씁니다. $\tau(1) = 4$, $\tau^2(1) = 2$, $\tau^4(1) = 3$이므로 $\rho' = (1\ 4\ 2)$이고, $\tau^{-1}\rho'\tau\rho'^{-1} = (1\ 2\ 3) \in N$입니다. 처음의 $\sigma$의 한 궤도 위의 순환치환이 그대로 나온 것은 이 예의 값에서 생긴 일입니다.
:::

:::example[$A_5$의 원소 $(1\ 2)(3\ 4)$에서 길이 $3$인 순환치환 얻기]
$X = \{1, \dots, 5\}$이고 $N$이 $A_5$의 정규부분군이며 $\sigma = (1\ 2)(3\ 4) \in N$이라 합시다. 궤도는 $\{1, 2\}$, $\{3, 4\}$, $\{5\}$이고 $5 - 3 = 2$가 짝수이므로 $\sigma \in A_5$이며, (4)의 경우입니다. 증명을 $a_1 = 1$, $a_2 = 2$, $a_3 = 3$, $a_4 = 4$로 따라가면 $\pi = (1\ 3)(2\ 4) \in N$이고, 남은 점 $b = 5$로 $\mu = (1\ 3\ 5)$를 만들면 $\mu^{-1}\pi\mu\pi = (1\ 3\ 5) \in N$입니다.
:::

:::counterexample[원소가 넷인 집합의 $V$]
$X = \{1, 2, 3, 4\}$이면 (5)는 성립하지 않습니다. [[alternating-group|교대군]]의 (5), (6)의 $V = \{i\} \cup D$는 $A_4$의 부분군이고, [[solvable-group-examples|가해군의 예]]의 (3)에 의해 $S_4$의 정규부분군이므로, [[normal-subgroup|정규부분군]]의 (6)에 의해 $A_4 \cap V = V$는 $A_4$의 정규부분군입니다. $V \ne \{i\}$이지만, 교대군의 (5)의 열두 치환은 서로 다르고 (8)에 의해 $S_4$의 길이 $3$인 순환치환 전체는 $C$이므로, $V = \{i\} \cup D$에는 길이 $3$인 순환치환이 없습니다.

증명에서 막히는 곳은 (4)입니다. $\sigma = (1\ 2)(3\ 4)$에서 $\pi = (1\ 3)(2\ 4)$까지는 그대로 얻지만, 이것은 $V$의 원소이고, 다섯째 점 $b$가 없어 $\mu$를 만들 수 없습니다.
:::

## 확인 질문

:::check[$X = \{1, \dots, 6\}$에서 $\sigma = (1\ 2\ 3\ 4)(5\ 6)$이 $A_6$의 정규부분군 $N$의 원소이면, (1)이 주는 $N$의 길이 $3$인 순환치환은 무엇인가?]
$\sigma$의 궤도는 $\{1, 2, 3, 4\}$와 $\{5, 6\}$이고 $6 - 2 = 4$가 짝수이므로 [[parity-of-a-permutation|치환의 홀짝]]의 (2)에 의해 $\sigma \in A_6$입니다. $x = 1$이면 $k = 4$이고 $\sigma^2(1) = 3$, $\sigma^3(1) = 4$이므로 $(1\ 3\ 4)$입니다. 실제로 $\rho = (1\ 2\ 3)$에서 $\sigma^{-1}\rho\sigma = (4\ 1\ 2)$이고, $(4\ 1\ 2)(3\ 2\ 1)$은 $1 \to 3$, $3 \to 4$, $4 \to 1$로 보내고 $2$를 고정합니다.
:::

:::check[$X = \{1, \dots, 7\}$에서 $\sigma = (1\ 2\ 3)(4\ 5)(6\ 7)$은 어느 경우에 들고, $N$의 어떤 길이 $3$인 순환치환을 주는가?]
궤도는 $\{1, 2, 3\}$, $\{4, 5\}$, $\{6, 7\}$이고 $7 - 3 = 4$가 짝수이므로 $\sigma \in A_7$입니다. 원소가 셋인 궤도가 하나뿐이고 원소가 넷 이상인 궤도가 없으므로 (3)의 경우이고, $x = 1$이면 $\sigma^2 = (1\ 3\ 2)$입니다. $\sigma^2$은 $4$, $5$, $6$, $7$을 고정합니다. $\sigma$를 두 번 적용하면 원소가 둘인 궤도 위에서는 제자리로 돌아오기 때문입니다.
:::
