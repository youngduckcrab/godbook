---
title: 교대군의 단순성
title_en: Simplicity of the Alternating Group
aliases: [교대군은 단순군이다, A_n의 단순성, A_5는 단순군이다, simplicity of A_n, A_n is simple]
kind: theorem
field: group-theory
msc: ["20B30", "20D05"]
level: undergrad
summary: "원소가 다섯 이상인 유한집합 X 위의 교대군 A_X 는 단순군이다. 원소가 넷이면 A_X 에는 원소가 넷인 부분군 V 를 옮긴 정규부분군이 있어 단순군이 아니고, 유한집합 X 에서 A_X 가 단순군인 것은 정확히 X 의 원소가 셋이거나 다섯 이상일 때이다."
requires: [set, subset, function, injective-surjective-bijective, inverse-function, function-composition, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, division-theorem, divisibility, integer-cancellation, factorial, congruence-modulo-n, group, subgroup, group-homomorphism, group-isomorphism, normal-subgroup, simple-group, symmetric-group, order-of-symmetric-group, cycle-permutation, parity-of-a-permutation, alternating-group, solvable-group-examples, cycle-type-of-a-permutation, products-of-three-cycles, three-cycles-are-conjugate-in-alternating-group, normal-subgroups-of-alternating-group-contain-three-cycles, sylow-subgroup, third-sylow-theorem]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "10.2절 The Simplicity of the Alternating Group, 첫 문단 (p.127), Theorem 10.11 과 그 증명 (p.129), Historical Note (p.130); 13.2절 Solvable Groups, Example 13.16 (p.163–164), Example 13.19 (p.165); 15.2절 Examples and Applications, Example 15.9 (p.184); 10.4절 Exercises, 연습문제 10 (p.131); 6.4절 Reading Questions, 3 (p.78); 6.5절 Exercises, 연습문제 18 (p.79); 13.2절 Example 13.12 (p.162)"
    checked: original
    note: "출처 Theorem 10.11(p.129)은 n ≥ 5 에서 A_n 이 단순군이라 진술하고, 증명은 Lemma 10.10 과 Lemma 10.9 를 잇는다. 이것이 (1)이다. 출처의 증명 첫 문장은 'Let N be a normal subgroup of A_n' 이고, Lemma 10.10 을 쓰는 데 필요한 N 이 자명하지 않다는 가정은 적혀 있지 않다. 출처 10.2절 첫 문단(p.127)은 자명하지 않은 정규부분군이 없는 군을 단순군이라 하고 Z_p 를 그 예로 든 뒤 A_n (n ≥ 5) 의 단순성을 예고한다. (3)의 |X| = 3 인 경우는 원소의 개수가 소수라는 같은 까닭이다. (2)의 V 는 출처 Example 13.19(p.165)가 S₄ ⊃ A₄ ⊃ {(1), (1 2)(3 4), (1 3)(2 4), (1 4)(2 3)} ⊃ {(1)} 에 두는 부분군이고, (2)는 그것을 순환형의 옮기기로 원소가 넷인 임의의 집합 위로 옮긴다. 출처 Example 13.16(p.163–164)은 n ≥ 5 에서 S_n ⊃ A_n ⊃ {(1)} 이 S_n 의 조성열이라 하면서 A_n 의 단순성을 쓴다. 예시 '$A_5$의 실로우 $5$-부분군의 개수' 는 출처 Example 15.9(p.184)와 같은 내용이고, 출처는 개수가 1 또는 6 인 데서 'Since A5 has no normal subgroups' 로 6 을 고른다. 이 예시는 같은 결론을 단순군의 (5)와 (1)로 얻는다. 반례 '단순군 $A_5$를 정규부분군으로 갖는 $S_5$' 는 출처 연습문제 10.4.10(p.131)이 지표가 2 인 부분군이 정규부분군임을 보여 n ≥ 3 에서 S_n 이 단순군이 아님을 결론짓게 하는 것의 n = 5 인 경우이고, 출처 연습문제 6.5.18(p.79, [G : H] = 2 이면 gH = Hg)도 같은 발상이다. 확인 질문 '$X = \\{p, q, r, s\\}$이고 $h(p) = 1$, $h(q) = 2$, $h(r) = 3$, $h(s) = 4$일 때 (2)의 $\\Phi_h(V)$의 원소를 모두 적어라.' 의 V 는 출처 6.4절 Reading Questions 의 3(p.78)이 S₄ 의 부분군으로 드는 {(), (1 2)(3 4), (1 3)(2 4), (1 4)(2 3)} 과 같고, 같은 부분군이 출처 Example 13.12(p.162)의 D₄ 의 부분정규열에도 나온다. 역사와 맥락의 문장은 출처 10.2절 끝의 Historical Note(p.130)에서 읽은 것이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(출처 13.4.20 대조, |X| ≤ 3 경계). 자기 검토에서 단원 글의 거짓 일반 문장 2건과 직관의 문장 1건을 고쳤다."
added: 2026-12-02
---

:::statement
$X$가 [[finite-set|유한집합]]이라 하자. $S_X$와 항등치환 $i_X$는 [[symmetric-group|대칭군]], 교대군 $A_X$와 $A_n$, $A_4$의 부분군 $V$는 [[alternating-group|교대군]]의 것과 그 (6)의 것이고, 단순군은 [[simple-group|단순군]]의 것이다. 원소의 개수 $|X|$는 [[number-of-elements-is-unique|원소의 개수]]의 것이다.

1. (원소가 다섯 이상) $|X| \ge 5$이면 $A_X$는 단순군이다. 특히 $n \ge 5$인 자연수 $n$에 대하여 $A_n$은 단순군이다.
2. (원소가 넷) $|X| = 4$이고 $h : X \to \{1, 2, 3, 4\}$가 [[injective-surjective-bijective|전단사]]라 하자. $\Phi_h : S_4 \to S_X$를 [[cycle-type-of-a-permutation|치환의 순환형]]의 (3)의 옮기기, 곧 각 $f \in S_4$에 $h^{-1} \circ f \circ h$를 대응시키는 함수라 하면, $\Phi_h(V)$는 $A_X$의 [[normal-subgroup|정규부분군]]이고 $\Phi_h(V) \ne \{i_X\}$, $\Phi_h(V) \ne A_X$이다. 따라서 $A_X$는 단순군이 아니다.
3. (판정) $A_X$가 단순군인 것은 정확히 $|X| = 3$이거나 $|X| \ge 5$일 때이다.
:::

:::english
Let $X$ be a finite set. The group $S_X$ and the identity permutation $i_X$ are as in the entry on the symmetric group, the alternating groups $A_X$ and $A_n$ and the subgroup $V$ of $A_4$ are as in the entry on the alternating group and its item (6), and simple groups are as in the entry on simple groups. The number of elements $|X|$ is as in the entry on the number of elements.

1. (At least five elements) If $|X| \ge 5$, then $A_X$ is simple. In particular, $A_n$ is simple for every natural number $n \ge 5$.
2. (Four elements) Let $|X| = 4$ and let $h : X \to \{1, 2, 3, 4\}$ be a bijection. If $\Phi_h : S_4 \to S_X$ is the transfer of (3) in the entry on the cycle type of a permutation, that is, the function sending each $f \in S_4$ to $h^{-1} \circ f \circ h$, then $\Phi_h(V)$ is a normal subgroup of $A_X$ with $\Phi_h(V) \ne \{i_X\}$ and $\Phi_h(V) \ne A_X$. Hence $A_X$ is not simple.
3. (Criterion) $A_X$ is simple exactly when $|X| = 3$ or $|X| \ge 5$.
:::

## 직관

원소가 다섯 이상인 집합 위의 교대군의 정규부분군 $N$이 항등치환만으로 되어 있지 않으면, [[normal-subgroups-of-alternating-group-contain-three-cycles|교대군의 정규부분군과 길이 3인 순환치환]]에 의해 $N$은 길이 $3$인 순환치환을 품고, [[three-cycles-are-conjugate-in-alternating-group|교대군에서 길이 3인 순환치환의 켤레]]에 의해 $N$은 교대군 전체가 됩니다. 앞의 항목은 $N$의 아무 원소에서 길이 $3$인 순환치환 하나를 뽑아내고, 뒤의 항목은 그 하나에서 교대군 전체를 얻습니다. 비유하자면, 한 사람이라도 들어오면 그 사람을 통해 모든 사람이 들어오게 되는 모임이라 중간 크기의 모임이 생기지 않습니다. 모임이 정규부분군이고, 들어온 한 사람이 항등치환이 아닌 원소이며, 그 원소가 길이 $3$인 순환치환 하나를, 그것이 다시 교대군 전체를 끌어들입니다.

이 증명에서 $|X| \ge 5$라는 가정은 앞의 항목의 한 경우, 원소가 둘인 궤도만 있는 치환에서 다섯째 점을 쓰는 데에만 쓰입니다. 원소가 넷이면 실제로 서로소인 두 호환의 곱 세 개와 항등치환이 이루는, 원소가 넷인 정규부분군이 있습니다((2)와 둘째 확인 질문). 원소가 셋 이하인 집합에서는 교대군이 아주 작습니다. 원소가 둘 이하이면 항등치환 하나뿐이라 단순군의 정의에서 빠지고, 원소가 셋이면 원소의 개수가 소수 $3$이라 단순군입니다((3)).

## 증명

:::idea
(1)은 두 앞 항목을 이어 쓴다. (2)는 $\{1, 2, 3, 4\}$ 위의 $V$를 전단사 $h$로 $X$ 위로 옮긴다. (3)은 원소의 개수로 경우를 나눈다.
:::

:::hint
(2)에서 $\Phi_h(V) \ne A_X$를 보이려면 $V$에 들지 않는 $A_4$의 원소 하나를 $\Phi_h$로 옮기고, $\Phi_h$가 단사라는 것을 쓰세요.
:::

:::proof
**(1)** $|X| \ge 5$라 하자. 전단사 $g : \{1, \dots, |X|\} \to X$를 잡으면([[finite-set|유한집합]]의 정의) $g(1)$, $g(2)$, $g(3)$은 서로 다르고, $\rho = (g(1)\ g(2)\ g(3))$은 길이 $3$인 순환치환이다. [[parity-of-a-permutation|치환의 홀짝]]의 (3)에 의해 $\rho$는 짝치환이므로 $\rho \in A_X$이고, [[cycle-permutation|순환치환]]의 (2)에 의해 $\rho \ne i_X$이다. 따라서 $A_X \ne \{i_X\}$이다.

$N$이 $A_X$의 정규부분군이고 $N \ne \{i_X\}$라 하자. [[normal-subgroups-of-alternating-group-contain-three-cycles|교대군의 정규부분군과 길이 3인 순환치환]]의 (5)에 의해 $N$은 길이 $3$인 순환치환을 원소로 갖고, [[three-cycles-are-conjugate-in-alternating-group|교대군에서 길이 3인 순환치환의 켤레]]의 (3)에 의해 $N = A_X$이다. 따라서 $A_X$의 모든 정규부분군은 $\{i_X\}$이거나 $A_X$이고, [[simple-group|단순군]]의 정의에 의해 $A_X$는 단순군이다. $n \ge 5$이면 [[finite-set|유한집합]]의 (F2)에 의해 $\{1, \dots, n\}$은 원소를 $n$개 가지므로 $A_n$은 단순군이다.

**(2)** [[alternating-group|교대군]]의 (1)과 (6)에 의해 $V$는 $A_4$의 부분군이고 $A_4$는 $S_4$의 부분군이므로, [[subgroup|부분군]]의 (6)에 의해 $V$는 $S_4$의 부분군이다. [[solvable-group-examples|가해군의 예]]의 (3)에 의해 $V$는 $S_4$의 정규부분군이므로, [[normal-subgroup|정규부분군]]의 (6)에 의해 $A_4 \cap V = V$는 군 $A_4$의 정규부분군이다.

[[cycle-type-of-a-permutation|치환의 순환형]]의 (3)을 $\{1, 2, 3, 4\}$와 그 위의 $S_4$, 전단사 $h : X \to \{1, 2, 3, 4\}$에 쓴다. (3)의 (v)를 $H = A_4$, $K = V$에 쓰면 $\Phi_h(V)$는 군 $\Phi_h(A_4)$의 정규부분군이고, (3)의 (iv)에 의해 $\Phi_h(A_4) = A_X$이다. 따라서 $\Phi_h(V)$는 $A_X$의 정규부분군이다.

(3)의 (i)에 의해 $\Phi_h$는 [[group-isomorphism|동형사상]]이므로 단사이다. $i$를 $\{1, 2, 3, 4\}$의 항등치환이라 하면 $\Phi_h(i) = h^{-1} \circ i \circ h = h^{-1} \circ h = i_X$이다([[inverse-function|역함수]]). 교대군의 (5)에 의해 $(1\ 2)(3\ 4) \in D \subseteq V$이고 $(1\ 2)(3\ 4) \ne i$이므로, 단사에 의해 $\Phi_h((1\ 2)(3\ 4)) \ne \Phi_h(i) = i_X$이다. 따라서 $\Phi_h(V) \ne \{i_X\}$이다.

교대군의 (5)에 의해 $(1\ 2\ 3) \in C \subseteq A_4$이고, 거기 적은 열두 치환은 서로 다르므로 $(1\ 2\ 3) \notin \{i\} \cup D = V$이다. $\Phi_h((1\ 2\ 3)) \in \Phi_h(A_4) = A_X$이다. 만일 $\Phi_h((1\ 2\ 3)) \in \Phi_h(V)$이면 $\Phi_h((1\ 2\ 3)) = \Phi_h(v)$인 $v \in V$가 있고, 단사에 의해 $(1\ 2\ 3) = v \in V$가 되어 어긋난다. 따라서 $\Phi_h(V) \ne A_X$이다. $A_X$의 정규부분군 $\Phi_h(V)$가 $\{i_X\}$도 $A_X$도 아니므로 단순군의 (1)에 의해 $A_X$는 단순군이 아니다. (단순군의 (1)이 요구하는 $A_X \ne \{i_X\}$는 $\Phi_h(V) \ne \{i_X\}$이고 $\Phi_h(V) \subseteq A_X$인 데서 나온다.)

**(3)** $|X|$는 $0$ 이상인 정수이므로 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 (Z5)에 의해 $|X| \le 2$, $|X| = 3$, $|X| = 4$, $|X| \ge 5$ 가운데 정확히 하나이다.

- $|X| \le 2$이면 [[products-of-three-cycles|길이 3인 순환치환의 곱]]의 (3)에 의해 $A_X = \{i_X\}$이므로, 단순군의 정의에 의해 $A_X$는 단순군이 아니다.
- $|X| = 3$이면 $X$에 서로 다른 두 원소가 있으므로 교대군의 (2)에 의해 $|S_X| = 2 \cdot |A_X|$이고, [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (3)과 [[factorial|계승]]에 의해 $|S_X| = 3! = 6$이다. $2 \cdot |A_X| = 2 \cdot 3$이므로 [[integer-cancellation|정수의 소거법칙]]의 (2)에 의해 $|A_X| = 3$이다. $3$의 양의 약수는 $1$ 이상 $3$ 이하이고(소수의 진술), $3 = 2 \cdot 1 + 1$이므로 [[division-theorem|나눗셈 정리]]의 나머지의 유일성에 의해 $2 \nmid 3$이다. 따라서 $3$의 양의 약수는 $1$과 $3$뿐이고 $3$은 소수이다. 단순군의 (2)에 의해 $A_X$는 단순군이다.
- $|X| = 4$이면 [[finite-set|유한집합]]의 (F2), (F5)에 의해 전단사 $h : X \to \{1, 2, 3, 4\}$가 있으므로 (2)에 의해 $A_X$는 단순군이 아니다.
- $|X| \ge 5$이면 (1)에 의해 $A_X$는 단순군이다.

따라서 $A_X$가 단순군인 것은 정확히 $|X| = 3$이거나 $|X| \ge 5$일 때이다.
:::

## 예시와 반례

:::example[$A_5$의 실로우 $5$-부분군의 개수]
$G = A_5$의 실로우 $5$-부분군은 정확히 여섯 개입니다.

[[order-of-symmetric-group|대칭군의 원소의 개수]]의 (6)에 의해 $|S_5| = 120$이고, [[alternating-group|교대군]]의 (2)에 의해 $2 \cdot |A_5| = 120 = 2 \cdot 60$이므로 [[integer-cancellation|정수의 소거법칙]]의 (2)에 의해 $|A_5| = 60$입니다. $60 = 5^1 \cdot 12$이고 $12 = 5 \cdot 2 + 2$이므로 [[division-theorem|나눗셈 정리]]의 나머지의 유일성에 의해 $5 \nmid 12$입니다. 따라서 [[sylow-subgroup|실로우 p-부분군]]의 쌍은 $p = 5$에서 $(r, m) = (1, 12)$입니다.

[[third-sylow-theorem|실로우 제3 정리]]의 (1)에 의해 $n_5 \equiv 1 \pmod 5$이므로 [[congruence-modulo-n|합동]]의 정의에 의해 $n_5 = 1 + 5t$인 정수 $t$가 있습니다. $n_5$는 공집합이 아닌 유한집합 $\operatorname{Syl}_5(G)$의 원소의 개수이므로 자연수이고, 실로우 제3 정리의 (2)에 의해 $12$의 양의 약수이므로 [[prime-number|소수]]의 진술에 의해 $1 \le n_5 \le 12$입니다. $t \le -1$이면 $n_5 \le -4$이고 $t \ge 3$이면 $n_5 \ge 16$이므로, 소수의 (Z1), (Z3)과 [[well-ordering-principle|정렬 원리]]의 (Z5)에 의해 $t \in \{0, 1, 2\}$, 곧 $n_5 \in \{1, 6, 11\}$입니다. $12 = 11 \cdot 1 + 1$이므로 나머지의 유일성에 의해 $11 \nmid 12$이고, $n_5 \in \{1, 6\}$입니다.

$n_5 = 1$이면 $r = 1 \ge 1$, $m = 12 \ge 2$이므로 [[simple-group|단순군]]의 (5)에 의해 $A_5$는 단순군이 아닙니다. 이것은 (1)에 어긋나므로 $n_5 = 6$입니다.
:::

:::counterexample[단순군 $A_5$를 정규부분군으로 갖는 $S_5$]
$A_5$는 (1)에 의해 단순군이지만, $A_5$를 정규부분군으로 갖는 $S_5$는 단순군이 아닙니다. [[alternating-group|교대군]]의 (1)에 의해 $A_5$는 $S_5$의 정규부분군입니다. $(1\ 2\ 3)$은 짝치환이고 항등치환이 아니므로 $A_5 \ne \{i\}$이고, $(1\ 2)$는 홀치환이므로([[parity-of-a-permutation|치환의 홀짝]]의 (3)) $(1\ 2) \notin A_5$, 곧 $A_5 \ne S_5$입니다. 따라서 [[simple-group|단순군]]의 (1)에 의해 $S_5$는 단순군이 아닙니다.
:::

## 역사와 맥락

Judson 은 10.2절 끝의 역사 노트에서, 처음 발견된 아벨군이 아닌 단순군이 교대군이었고 $A_5$가 단순군임을 처음 증명한 사람이 갈루아였다고 적고 있습니다.

## 확인 질문

:::check[$X = \{1, \dots, 6\}$이고 $N$이 $A_6$의 정규부분군이며 $(1\ 2)(3\ 4) \in N$이면 $(1\ 2\ 3\ 4\ 5) \in N$인가?]
그렇습니다. $(1\ 2)(3\ 4)$는 $1$을 $2$로 보내므로 항등치환이 아니고, 따라서 $N \ne \{i\}$입니다. (1)에 의해 $A_6$은 단순군이므로 $N = A_6$입니다. $(1\ 2\ 3\ 4\ 5)$는 길이가 홀수 $5$인 순환치환이므로 [[parity-of-a-permutation|치환의 홀짝]]의 (3)에 의해 짝치환이고, $A_6 = N$의 원소입니다.
:::

:::check[$X = \{p, q, r, s\}$이고 $h(p) = 1$, $h(q) = 2$, $h(r) = 3$, $h(s) = 4$일 때 (2)의 $\Phi_h(V)$의 원소를 모두 적어라.]
$\Phi_h$는 [[group-homomorphism|준동형]]이므로 $\Phi_h((1\ 2)(3\ 4)) = \Phi_h((1\ 2))\,\Phi_h((3\ 4))$이고, [[cycle-type-of-a-permutation|치환의 순환형]]의 (3)의 (iii)에 의해 $\Phi_h((1\ 2)) = (h^{-1}(1)\ h^{-1}(2)) = (p\ q)$, $\Phi_h((3\ 4)) = (r\ s)$입니다. 같은 방법으로
$$\begin{aligned} \Phi_h(V) = \{&i_X,\ (p\ q)(r\ s), \\ &(p\ r)(q\ s),\ (p\ s)(q\ r)\} \end{aligned}$$
입니다. (2)의 증명에서 본 것처럼 $\Phi_h(i) = i_X$입니다.
:::
