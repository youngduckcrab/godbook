---
title: 전사와 제2종 스털링 수
title_en: Surjections and Stirling Numbers of the Second Kind
aliases: [전사의 개수와 스털링 수, 제2종 스털링 수의 명시식, 제2종 스털링 수의 합 공식, explicit formula for Stirling numbers of the second kind, counting surjections by kernel partitions]
kind: theorem
field: combinatorics
msc: ["05A18", "11B73", "05A15"]
level: undergrad
summary: 원소가 n 개인 집합에서 원소가 k 개인 집합으로의 전사는 k!·S(n, k)개이다. 여기에 전사의 개수의 포함배제 식을 맞추어 k!·S(n, k) = Σ (−1)^j C(k, j)(k − j)^n (j 는 0 부터 k 까지)을 얻고, 모든 함수를 치역에 따라 나누어 k^n = Σ C(k, j)·j!·S(n, j)를 얻는다.
requires: [set, subset, power-set, function, injective-surjective-bijective, image-and-preimage, finite-set, number-of-elements-is-unique, subset-of-finite-set, partition, real-number-arithmetic, number-groups, finite-sums-in-a-ring, binomial-coefficient, prime-power-divisors, factorial-from-zero, sum-over-a-finite-set, counting-by-fibres, number-of-functions, number-of-injections, number-of-subsets-of-given-size, combinations-and-permutations, number-of-surjections, stirling-number-of-the-second-kind]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "2.1 The Inclusion-Exclusion Formula, Exercises 2.1 의 4번, p.48; 1.8 Stirling numbers, Exercises 1.8 의 6번, p.42"
    checked: original
    note: "Exercises 2.1 의 4번은 n ≥ k ≥ 0 에서 S(n, k)가 (1/k!) Σ_{i=0}^{k} (−1)^{k−i} i^n C(k, i)라는 것을 포함배제로 증명하라고 하고, n = 0 을 따로 다루며 0^0 = 1 을 약속으로 써도 된다고 한다. 이 항목의 (2)에서 첨자를 i = k − j 로 바꾸고 이항계수의 대칭을 쓴 꼴이다. 이 항목은 n < k 인 경우도 함께 다루고, 전사를 거쳐 얻는다. (3)은 Exercises 1.8 의 6번(n ≥ 1)의 등식에 0 이상인 정수를 넣은 것과 같은 등식이고, 이 항목은 함수를 치역에 따라 나누어 세어 얻는다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Enumerating Surjections, source/s_inclusion-exclusion_surjections.ptx:3–47; 그 장의 Exercises, source/s_inclusion-exclusion_exercises.ptx:189"
    checked: original
    note: "출처는 [n]에서 [m]으로의 전사의 수를 S(n, m)으로 쓰고 포함배제로 식을 얻는다. 이 항목의 (2)의 오른쪽과 같은 식이며, 출처의 S(n, m)은 이 항목의 m! · S(n, m)에 해당하므로 기호의 뜻이 다르다. 예시 '공 다섯 개와 상자 셋'의 계산 243 − 96 + 3 − 0 = 150 은 출처가 n = 5, m = 3 에서 드는 계산과 같다. 189행의 연습문제는 일 아홉 가지를 다섯 사람에게 빠짐없이 나누어 맡기는 방법의 수를 묻는다. 직원을 부서에 배치하는 확인 질문과 같은 발상이다."
  - ref: mathlib4-relations-boolean-algebras-stirling
    loc: "Mathlib/Combinatorics/Enumerative/Stirling.lean:174–193 (pow_eq_sum_stirlingSecond_mul_descFactorial)"
    checked: original
    note: "0 이상인 정수의 거듭제곱을 제2종 스털링 수와 내림 곱 수의 곱의 합으로 적는 정리이다. (3)의 둘째 등식과 같은 등식이고, 출처는 지수에 대한 귀납법으로 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
집합, 부분집합, 멱집합, 함수, 전사와 전단사, 상과 역상은 [[set|집합]], [[subset|부분집합]], [[power-set|멱집합]], [[function|함수]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[image-and-preimage|상과 역상]]의 것이다. 유한집합은 [[finite-set|유한집합]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 것이다. 제2종 스털링 수 $S(n, k)$와 조각이 $k$개인 분할 전체의 집합 $\mathcal{S}_k(A)$는 [[stirling-number-of-the-second-kind|제2종 스털링 수]]의 것이고, $A$에서 $B$로의 전사 전체의 집합 $\operatorname{Surj}(A, B)$는 [[number-of-surjections|전사의 개수]]의 것이다. 이항계수 $C(k, j)$는 [[binomial-coefficient|이항계수]], 순열의 수 $P(k, j)$는 [[number-of-injections|단사의 개수와 순열의 수]], $0$ 이상인 지수의 정수의 거듭제곱은 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이고 $0^0 = 1$이다. $0$ 이상인 정수 $k$의 계승 $k!$은 [[factorial-from-zero|0부터의 계승]]의 것이며, 그 항목의 (3)에 의해 자연수이다. 합의 기호 $\sum_{j=0}^{k}$는 덧셈군 $(\mathbb{Z}, +)$([[number-groups|수로 이루어진 군]]의 (1))에서의 [[finite-sums-in-a-ring|환의 유한 합]]이다.

다음이 성립한다. 아래에서 $n$, $k$는 $0$ 이상인 정수이고, $A$는 원소를 $n$개, $B$는 원소를 $k$개 갖는 집합이다.

1. (전사의 개수) $|\operatorname{Surj}(A, B)| = k! \cdot S(n, k)$이다.
2. (명시식)
   $$
   \begin{aligned}
   &k! \cdot S(n, k) \\
   &\quad = \sum_{j=0}^{k} (-1)^j\, C(k, j)\, (k - j)^n
   \end{aligned}
   $$
   이다.
3. (거듭제곱의 전개)
   $$
   \begin{aligned}
   k^n &= \sum_{j=0}^{k} C(k, j) \cdot j! \cdot S(n, j) \\
   &= \sum_{j=0}^{k} P(k, j) \cdot S(n, j)
   \end{aligned}
   $$
   이다.

[[real-number-arithmetic|실수의 계산 법칙]]의 (K7)에 의해 정수는 실수이므로 원소의 개수와 그 곱을 실수로도 본다.
:::

:::english
Sets, subsets, power sets, functions, surjections and bijections, images and preimages are as in the entries on sets, subsets, power sets, functions, injections, surjections and bijections, and images and preimages. Finite sets are as in the entry on finite sets, and the number of elements $|A|$ is as in the entry on the uniqueness of the number of elements. Stirling numbers of the second kind $S(n, k)$ and the set $\mathcal{S}_k(A)$ of all partitions with $k$ blocks are as in the entry on Stirling numbers of the second kind, and the set $\operatorname{Surj}(A, B)$ of all surjections from $A$ to $B$ is as in the entry on the number of surjections. Binomial coefficients $C(k, j)$, numbers of permutations $P(k, j)$ and integer powers with exponents at least $0$ are as in the entries on binomial coefficients, on the number of injections, and on prime-power divisors, and $0^0 = 1$. The factorial $k!$ of an integer $k \ge 0$ is as in the entry on factorials from zero, and it is a natural number by (3) of that entry. The symbol $\sum_{j=0}^{k}$ is the finite sum in a ring taken in the additive group $(\mathbb{Z}, +)$ (by (1) of the entry on groups of numbers).

The following hold. Below, $n$ and $k$ are integers at least $0$, $A$ is a set with $n$ elements and $B$ is a set with $k$ elements.

1. (Number of surjections) $|\operatorname{Surj}(A, B)| = k! \cdot S(n, k)$.
2. (Explicit formula)
   $$
   \begin{aligned}
   &k! \cdot S(n, k) \\
   &\quad = \sum_{j=0}^{k} (-1)^j\, C(k, j)\, (k - j)^n.
   \end{aligned}
   $$
3. (Expansion of a power)
   $$
   \begin{aligned}
   k^n &= \sum_{j=0}^{k} C(k, j) \cdot j! \cdot S(n, j) \\
   &= \sum_{j=0}^{k} P(k, j) \cdot S(n, j).
   \end{aligned}
   $$

By (K7) of the entry on real-number arithmetic integers are real numbers, so numbers of elements and their products are also regarded as real numbers.
:::

## 직관

서로 다른 공 다섯 개를 상자 셋에 빈 상자 없이 담으려 합니다. 상자에 이름이 없으면 담은 결과는 공을 세 무더기로 나눈 분할이므로 $S(5, 3) = 25$가지입니다. 상자에 빨강, 노랑, 파랑이라는 이름을 붙이면, 무더기 셋에 이름 셋을 하나씩 붙이는 방법이 $3! = 6$가지이므로 $6 \cdot 25 = 150$가지입니다. 공에 그 공이 든 상자를 대응시키는 함수가 전사이고, 이것이 (1)입니다.

함수의 말로 하면 전사 $f$는 정의역을 "값이 같은 것끼리" 묶은 분할과, 그 묶음마다 어느 값을 주는지를 함께 정한 것입니다. 앞의 정보가 $S(n, k)$가지, 뒤의 정보가 $k!$가지입니다.

(2)는 같은 전사를 [[number-of-surjections|전사의 개수]]의 포함배제로 센 것을 (1)과 나란히 놓은 것입니다. 그 항목은 정의역의 원소를 $k$개, 공역의 원소를 $n$개로 두었으므로 이 항목과 글자의 자리가 반대입니다. (3)은 전사가 아닌 함수까지 모두 셉니다. 함수는 먼저 실제로 쓰이는 값의 집합을 고르고, 그 집합으로의 전사를 하나 고른 것이기 때문입니다.

## 증명

:::idea
(1)은 전사를 섬유들의 분할로 보내고, 한 분할 위의 섬유가 조각에 이름을 붙이는 전단사 전체와 짝지어진다는 것을 보인다. (3)은 함수를 그 치역으로 보내는 함수의 섬유로 나누어 센다.
:::

:::hint
전사 $f : A \to B$에서 $b$에 $f^{-1}(\{b\})$를 대응시키면 $B$에서 분할로의 전단사가 됩니다. 거꾸로 $B$에서 분할로의 전단사를 알면 $f$를 되살릴 수 있습니까?
:::

:::hint
(3)에서 치역이 $T \subseteq B$인 함수는 $A$에서 $T$로의 전사와 같은 순서쌍의 집합입니다. $T$의 원소의 개수로 다시 묶으세요.
:::

:::proof
**(1)의 증명.** $f \in \operatorname{Surj}(A, B)$에 대하여 $\kappa(f) = \{f^{-1}(\{b\}) : b \in B\}$로 둔다. $f$가 전사이므로 섬유 $f^{-1}(\{b\})$는 공집합이 아니고, [[counting-by-fibres|섬유로 나누어 세기]]의 (1)의 (i), (ii)에 의해 $b \ne b'$이면 $b$ 위의 섬유와 $b'$ 위의 섬유는 만나지 않으며 $A$의 원소는 모두 어떤 섬유에 든다. 따라서 $\kappa(f)$는 $A$의 [[partition|분할]]이다. 공집합이 아니고 서로 만나지 않는 두 집합은 다르므로 $b$에 $f^{-1}(\{b\})$를 대응시키는 함수 $B \to \kappa(f)$는 전단사이고, [[finite-set|유한집합]]의 (F4)에 의해 $|\kappa(f)| = k$이다. 그래서 함수 $\kappa : \operatorname{Surj}(A, B) \to \mathcal{S}_k(A)$를 얻는다.

$\pi \in \mathcal{S}_k(A)$라 하고 $B$에서 $\pi$로의 전단사 전체의 집합을 $G$라 하자. $f \in \kappa^{-1}(\{\pi\})$에 전단사 $g_f : B \to \pi$, $g_f(b) = f^{-1}(\{b\})$를 대응시킨다. 이 대응 $\kappa^{-1}(\{\pi\}) \to G$가 전단사임을 보이자. $g_f = g_{f'}$이고 $x \in A$이면 $x \in f^{-1}(\{f(x)\}) = f'^{-1}(\{f(x)\})$이므로 $f'(x) = f(x)$이다. 따라서 $f = f'$이고 대응은 단사이다. 이제 $g \in G$라 하자. $x \in A$가 드는 $\pi$의 조각은 정확히 하나이고 $g$가 전단사이므로 $x \in g(b)$인 $b \in B$가 정확히 하나 있다. 이 $b$를 $f(x)$로 정한 함수 $f : A \to B$는 모든 $b \in B$에서 $f^{-1}(\{b\}) = g(b)$를 만족한다. $g(b) \ne \emptyset$이므로 $f$는 전사이고, $\kappa(f) = \{g(b) : b \in B\} = \pi$이며 $g_f = g$이다. 따라서 대응은 전사이다.

$B$와 $\pi$는 둘 다 원소를 $k$개 가지므로 [[number-of-injections|단사의 개수와 순열의 수]]의 (8)과 (5)의 (i)에 의해 $|G| = P(k, k) = k!$이다. 그러므로 $\kappa$의 모든 섬유가 원소를 $k!$개 갖고, 섬유로 나누어 세기의 (3)과 $|\mathcal{S}_k(A)| = S(n, k)$([[stirling-number-of-the-second-kind|제2종 스털링 수]]의 (1)의 (ii))에 의해 $|\operatorname{Surj}(A, B)| = S(n, k) \cdot k!$이다.

**(2)의 증명.** [[number-of-surjections|전사의 개수]]의 (1)은 정의역의 원소의 개수를 $k$, 공역의 원소의 개수를 $n$으로 적는다. 그 식에서 두 글자를 서로 바꾸면 이 항목의 $A$, $B$에 대하여
$$
\begin{aligned}
&|\operatorname{Surj}(A, B)| \\
&\quad = \sum_{j=0}^{k} (-1)^j\, C(k, j)\, (k - j)^n
\end{aligned}
$$
이다. (1)에 의해 왼쪽은 $k! \cdot S(n, k)$이다.

**(3)의 증명.** $A$에서 $B$로의 함수 전체의 집합 $B^A$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 원소를 $k^n$개 갖는다. $f$에 상 $f(A)$를 대응시키는 함수 $B^A \to \mathscr{P}(B)$를 생각한다. 그 항목의 (5)의 (ii)에 의해 $\mathscr{P}(B)$는 유한집합이다. $T \subseteq B$이면 $f(A) = T$인 $f \in B^A$는 $A$에서 $T$로의 전사와 같은 순서쌍의 집합이므로, $T$ 위의 섬유는 $\operatorname{Surj}(A, T)$이다. $T$는 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이고, (1)을 $T$에 쓰면 이 섬유의 원소의 개수는 $|T|! \cdot S(n, |T|)$이다. 섬유로 나누어 세기의 (2)에 의해
$$
k^n = \sum_{T \in \mathscr{P}(B)} |T|! \cdot S(n, |T|)
$$
이다.

$T$에 $|T| \in \{0, \dots, k\}$를 대응시키는 함수에 [[sum-over-a-finite-set|유한집합 위의 합]]의 (6)을 쓴다. $|T| = j$인 $T$ 전체의 집합은 $\mathscr{P}_j(B)$이고 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 원소가 $C(k, j)$개이며, 그 위에서 항은 모두 $j! \cdot S(n, j)$이다. 유한집합 위의 합의 (4)의 (iv)에 의해
$$
k^n = \sum_{j \in \{0, \dots, k\}} C(k, j) \cdot j! \cdot S(n, j)
$$
이고, 원소의 개수가 정해진 부분집합의 개수의 (4)에 의해 이 합은 $(\mathbb{Z}, +)$에서의 $\sum_{j=0}^{k} C(k, j) \cdot j! \cdot S(n, j)$와 같다.

마지막으로 $j! = P(j, j)$이고 [[combinations-and-permutations|조합의 수와 순열의 수]]의 (1)의 (ii)에 의해 $C(k, j) \cdot P(j, j) = P(k, j)$이므로 둘째 등식이 성립한다.
:::

## 예시와 반례

:::example[공 다섯 개와 상자 셋]
$n = 5$, $k = 3$에서 (1)의 왼쪽과 (2)의 오른쪽을 따로 계산해 봅니다. [[stirling-number-of-the-second-kind|제2종 스털링 수]]의 (3)과 (4)로 $S(5, 3) = S(4, 2) + 3 \cdot S(4, 3) = 7 + 18 = 25$이므로 전사는 $3! \cdot 25 = 150$개입니다. 한편
$$
\begin{aligned}
&3^5 - 3 \cdot 2^5 + 3 \cdot 1^5 - 0^5 \\
&\quad = 243 - 96 + 3 - 0 = 150
\end{aligned}
$$
입니다.
:::

:::example[함수 81개를 치역으로 나누기]
원소가 넷인 집합에서 원소가 셋인 집합으로의 함수는 $3^4 = 81$개입니다. 치역의 원소가 $j$개인 것을 (3)의 항으로 세면
$$
\begin{aligned}
j = 0 &: \ 1 \cdot 1 \cdot 0 = 0, \\
j = 1 &: \ 3 \cdot 1 \cdot 1 = 3, \\
j = 2 &: \ 3 \cdot 2 \cdot 7 = 42, \\
j = 3 &: \ 1 \cdot 6 \cdot 6 = 36
\end{aligned}
$$
이고 $0 + 3 + 42 + 36 = 81$입니다. $j = 1$인 셋은 값이 하나뿐인 함수이고, $j = 3$인 $36$개가 전사입니다.
:::

:::counterexample[계승을 곱하지 않은 셈]
전사의 개수가 $S(n, k)$ 자체라고 하면 틀릴 수 있습니다. $A = \{1, 2, 3\}$, $B = \{1, 2\}$이면 분할은 $S(3, 2) = 3$개이지만 전사는 $2^3 - 2 = 6$개입니다. 분할 $\{\{1\}, \{2, 3\}\}$ 하나에서 $1$만 값 $1$을 갖는 함수와 $1$만 값 $2$를 갖는 함수, 두 전사가 나옵니다.
:::

## 확인 질문

:::check[n = 2, k = 3 일 때 (2)의 오른쪽을 계산하고 그 값이 나오는 까닭을 말하라.]
$3^2 - 3 \cdot 2^2 + 3 \cdot 1^2 - 0^2 = 9 - 12 + 3 - 0 = 0$입니다. 원소 둘을 비어 있지 않은 조각 셋으로 나눌 수 없으므로 $S(2, 3) = 0$이고, 원소 둘에서 원소 셋으로의 전사도 없습니다.
:::

:::check[직원 다섯 명을 서로 다른 네 부서에 배치하는데 부서마다 적어도 한 명이 있어야 한다. 방법은 몇 가지인가? 부서가 아니라 이름 없는 네 조로 나누면 몇 가지인가?]
제2종 스털링 수의 (4)에 의해 $S(5, 4) = C(5, 2) = 10$입니다. 직원에 부서를 대응시키는 함수가 전사여야 하므로 (1)에 의해 $4! \cdot S(5, 4) = 24 \cdot 10 = 240$가지입니다. 이름 없는 조로 나누는 것은 조각이 넷인 분할이므로 $10$가지입니다.
:::
