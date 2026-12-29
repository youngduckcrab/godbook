---
title: 소 아이디얼로 만든 부분가군의 열
title_en: Prime Filtrations of a Module
aliases: [유한생성 가군의 연관 소 아이디얼은 유한 개, prime filtration, prime cyclic filtration]
kind: theorem
field: ring-theory
msc: ["13E05", "13C05"]
level: undergrad
summary: "극대 조건을 갖는 환 위의 유한생성 가군에는 이웃한 것의 몫이 소 아이디얼로 나눈 몫환과 동형인 부분가군의 유한 열이 있다. 따라서 연관 소 아이디얼은 유한 개이고, 소멸 아이디얼 위의 극소 소 아이디얼은 모두 연관 소 아이디얼이다."
requires: [set, mathematical-induction, ring, ideal, maximal-and-prime-ideals, module, submodule, sum-and-intersection-of-submodules, generated-submodule, quotient-module, module-homomorphism, first-isomorphism-theorem-for-modules, cyclic-module-and-annihilator, modules-vector-spaces-and-abelian-groups, integers-modulo-n, rational-numbers-field, maximal-condition-on-submodules, permanence-of-the-maximal-condition, module-of-fractions, ring-of-fractions, ideals-of-a-ring-of-fractions, minimal-prime-ideals, associated-prime-ideal]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Support and dimension of modules 절, lemma-filter-Noetherian-module(태그 00L0), algebra.tex:14922–14965; Associated primes 절, lemma-ass-filter(태그 00LB), 15159–15180; lemma-finite-ass(태그 00LC), 15182–15192; lemma-ass-minimal-prime-support(태그 05BV), 15266–15282; proposition-minimal-primes-associated-primes(태그 02CE), 15194–15238"
    checked: original
    note: "(1)은 lemma-filter-Noetherian-module 이다. 출처의 첫 증명은 M = R/I 인 경우로 줄인 뒤 결론이 성립하지 않는 아이디얼 가운데 극대인 것을 잡아 모순을 얻고, 둘째 증명은 그런 아이디얼이 소 아이디얼이라는 것을 proposition-oka 에서 얻는다. 이 항목은 그런 열을 갖는 부분가군 가운데 극대인 것을 잡고 연관 소 아이디얼 하나로 열을 잇는다. (2)는 lemma-ass-filter 와 lemma-finite-ass 이다. (3)은 lemma-ass-minimal-prime-support 를 유한생성 가군에서 소멸 아이디얼로 말한 것이고(02CE 는 받침, 연관 소 아이디얼, (1)과 같은 열의 소 아이디얼의 세 집합이 같은 극소 원소를 갖는다고 한다), 증명은 분수가군으로 옮기는 것으로 바꾸었다."
  - ref: mathlib4-commutative-algebra
    loc: "Mathlib/RingTheory/Ideal/AssociatedPrime/Finiteness.lean:87 (IsNoetherianRing.exists_relSeries_isQuotientEquivQuotientPrime), 153 (associatedPrimes.finite)"
    checked: original
    note: "차례로 (1)과 (2)의 유한성이다. 앞 정리의 증명은 이 항목과 같이 열을 갖는 부분가군 N 에서 M/N 의 연관 소 아이디얼 하나로 열을 잇는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 소 아이디얼을 피하는 논법과 준소 분해의 진술, 예와 반례의 계산을 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 극대 조건을 갖고 단위원을 갖는 [[ring|가환환]]이고 $M$이 유한생성 $R$-[[module|가군]]이라 하자. 극대 조건은 [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 것, 유한생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이다. 소 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 것, $\operatorname{Ass}_R$은 [[associated-prime-ideal|연관 소 아이디얼]]의 것, 소멸 아이디얼 $\operatorname{Ann}_R(M)$은 [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 것이고, 아이디얼 위의 극소 소 아이디얼은 [[minimal-prime-ideals|극소 소 아이디얼]]의 것이다.

1. (소 아이디얼로 만든 열) $0$ 이상인 정수 $n$과, $M$의 부분가군 $M_0, M_1, \dots, M_n$과, $R$의 소 아이디얼 $P_1, \dots, P_n$이 있어
   $$
   \begin{aligned}
   \{0_M\} = M_0 &\subseteq M_1 \subseteq \cdots \\
   &\subseteq M_n = M
   \end{aligned}
   $$
   이고, $1 \le i \le n$인 모든 $i$에서 $M_i/M_{i-1} \cong R/P_i$이다.
2. (연관 소 아이디얼은 유한 개) (1)과 같은 열이 주어지면 $\operatorname{Ass}_R(M) \subseteq \{P_1, \dots, P_n\}$이다. 따라서 $\operatorname{Ass}_R(M)$은 유한집합이다.
3. (극소이면 연관) $M \ne \{0_M\}$이면 $\operatorname{Ann}_R(M)$은 진[[ideal|아이디얼]]이고, $\operatorname{Ann}_R(M)$ 위의 극소 소 아이디얼은 모두 $\operatorname{Ass}_R(M)$에 속한다. 특히 $I$가 $R$의 진아이디얼이면 $I$ 위의 극소 소 아이디얼은 모두 $\operatorname{Ass}_R(R/I)$에 속한다.
:::

:::english
Let $R$ be a commutative ring with identity having the maximal condition, and let $M$ be a finitely generated $R$-module.

1. (Prime filtration) There are an integer $n \ge 0$, submodules $M_0, M_1, \dots, M_n$ of $M$ and prime ideals $P_1, \dots, P_n$ of $R$ with $\{0_M\} = M_0 \subseteq M_1 \subseteq \cdots \subseteq M_n = M$ and $M_i/M_{i-1} \cong R/P_i$ for all $1 \le i \le n$.
2. (Finitely many associated primes) Given such a chain, $\operatorname{Ass}_R(M) \subseteq \{P_1, \dots, P_n\}$. Hence $\operatorname{Ass}_R(M)$ is a finite set.
3. (Minimal implies associated) If $M \ne \{0_M\}$, then $\operatorname{Ann}_R(M)$ is a proper ideal and every minimal prime ideal over $\operatorname{Ann}_R(M)$ belongs to $\operatorname{Ass}_R(M)$. In particular, if $I$ is a proper ideal of $R$, every minimal prime ideal over $I$ belongs to $\operatorname{Ass}_R(R/I)$.
:::

## 직관

벽돌을 한 장씩 쌓아 벽 $M$을 세우는 일을 생각해 봅시다. 벽돌은 $R/P$ 꼴이고, 여기서 $P$는 소 아이디얼입니다. $R/P$는 정역이므로 속이 고른 벽돌입니다. (1)은 유한생성 가군이면 언제나 벽돌 유한 장으로 세울 수 있다고 말합니다. 지금까지 쌓은 부분이 $N$이면 남은 부분 $M/N$에 연관 소 아이디얼 $P$가 있고, 그것이 다음에 놓을 벽돌 $R/P$를 알려 줍니다.

이것이 끝나는 까닭은 $M$이 극대 조건을 갖기 때문입니다. 증명에서는 쌓는 과정을 하나하나 따라가지 않고, 벽돌로 쌓은 부분가군 가운데 더 넓힐 수 없는 것을 바로 잡습니다. 그것이 $M$이 아니라면 벽돌 하나를 더 놓을 수 있으므로 모순입니다.

벽돌의 목록 $P_1, \dots, P_n$은 쌓는 방법에 따라 달라지고, 목록에 있는 것이 모두 연관 소 아이디얼인 것도 아닙니다. 그러나 연관 소 아이디얼은 어떻게 쌓아도 목록에 나옵니다. 또 $M$의 소멸 아이디얼 위의 극소 소 아이디얼은 언제나 연관 소 아이디얼입니다. (3)의 증명은 극소 소 아이디얼 $P$의 바깥을 모두 분모로 허락해 $P$보다 작은 것과 $P$만 남기고, 거기서 연관 소 아이디얼을 하나 찾으면 $P$일 수밖에 없다는 것입니다.

## 증명

:::idea
(1)은 이런 열을 갖는 부분가군 가운데 극대인 $N$을 잡고, $N \ne M$이면 $M/N$의 연관 소 아이디얼로 열을 하나 늘린다. (3)은 $M_P$의 연관 소 아이디얼을 하나 잡는다.
:::

:::hint
$x + N \in M/N$의 소멸 아이디얼이 $P$이면 $(N + Rx)/N$은 무엇과 동형인가?
:::

:::hint
$P$가 $\operatorname{Ann}_R(M)$을 포함하면 $M_P$가 영가군일 수 있는가?
:::

:::proof
**1.** [[permanence-of-the-maximal-condition|극대 조건의 유전]]의 (3)의 (ii)에 의해 $M$은 극대 조건을 갖는다. $M$의 부분가군 $N$ 가운데, $M$ 대신 $N$에 대하여 (1)과 같은 열이 있는 것 전체의 집합을 $\mathcal{S}$라 하자. $n = 0$으로 두면 $\{0_M\} \in \mathcal{S}$이므로 $\mathcal{S}$는 극대 원소 $N$을 갖는다. $N$의 열을 $M_0, \dots, M_n = N$이라 하자.

$N \ne M$이라 하자. $M/N$은 영가군이 아니므로 [[associated-prime-ideal|연관 소 아이디얼]]의 (3)의 (ii)에 의해 $P = \operatorname{Ann}_R(x + N)$인 소 아이디얼 $P$와 $x \in M$이 있다. $x + N \ne N$이므로 $x \notin N$이다. $M_{n+1} = N + Rx$로 두자. [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (5)의 (i)에 의해 $M_{n+1}/N = \pi_N(N + Rx) = R(x + N)$이고, [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 (3)에 의해 이것은 $R/P$와 동형이다. 따라서 $M_0, \dots, M_n, M_{n+1}$은 $M_{n+1}$에 대한 (1)의 열이고 $M_{n+1} \in \mathcal{S}$이다. $N \subseteq M_{n+1}$이고 $x \in M_{n+1}$, $x \notin N$이므로 이것은 $N$이 극대라는 것에 어긋난다. 따라서 $N = M$이다.

**2.** $i$에 관한 [[mathematical-induction|귀납법]]으로 $0 \le i \le n$에서 $\operatorname{Ass}_R(M_i) \subseteq \{P_1, \dots, P_i\}$임을 보인다. $i = 0$이면 $M_0$은 영가군이므로 왼쪽은 공집합이다. $i \ge 1$이면 연관 소 아이디얼의 (2)의 (ii), (i)과 (1)의 (i)에 의해
$$
\begin{aligned}
&\operatorname{Ass}_R(M_i) \\
&\quad \subseteq \operatorname{Ass}_R(M_{i-1}) \\
&\qquad \cup \operatorname{Ass}_R(M_i/M_{i-1}) \\
&\quad = \operatorname{Ass}_R(M_{i-1}) \cup \{P_i\}
\end{aligned}
$$
이므로 귀납법의 가정에서 나온다.

**3.** $x \ne 0_M$이면 $1x \ne 0_M$이므로 $1 \notin \operatorname{Ann}_R(M)$이고 $\operatorname{Ann}_R(M)$은 진아이디얼이다. $P$가 $\operatorname{Ann}_R(M)$ 위의 극소 소 아이디얼이라 하고 $S = R - P$로 두자. $sM = \{0_M\}$인 $s \in S$가 있다면 $s \in \operatorname{Ann}_R(M) \subseteq P$가 되어 어긋난다. $M$이 유한생성이므로 [[module-of-fractions|분수가군]]의 (4)의 (ii)에 의해 $M_P \ne \{0\}$이다. [[ideals-of-a-ring-of-fractions|분수환의 아이디얼과 소 아이디얼]]의 (7)의 (i)에 의해 $R_P$는 극대 조건을 가지므로, 연관 소 아이디얼의 (3)의 (ii)에 의해 $\operatorname{Ass}_{R_P}(M_P) \ne \emptyset$이다. 연관 소 아이디얼의 (5)에 의해 $Q \in \operatorname{Ass}_R(M)$이고 $Q \cap S = \emptyset$, 곧 $Q \subseteq P$인 $Q$가 있다. $Q = \operatorname{Ann}_R(x)$인 $x \in M$이 있으므로 순환 가군과 소멸 아이디얼의 (1)에 의해 $\operatorname{Ann}_R(M) \subseteq Q \subseteq P$이고, $P$가 극소이므로 $Q = P$이다. 따라서 $P \in \operatorname{Ass}_R(M)$이다.

$I$가 진아이디얼이면 $R/I$는 $1 + I$로 생성되는 영가군이 아닌 가군이고, 순환 가군과 소멸 아이디얼의 (5)에 의해 $\operatorname{Ann}_R(R/I) = I$이므로 마지막 문장이 나온다.
:::

## 예시와 반례

:::example[ℤ₁₂ 를 벽돌 셋으로 쌓기]
$\mathbb{Z}$-가군 $M = \mathbb{Z}_{12}$에서 $M_0 = \{[0]\}$, $M_1 = \mathbb{Z}[6]$, $M_2 = \mathbb{Z}[3]$, $M_3 = M$으로 두면 원소의 개수가 차례로 $1$, $2$, $4$, $12$이고 몫은 $\mathbb{Z}/2\mathbb{Z}$, $\mathbb{Z}/2\mathbb{Z}$, $\mathbb{Z}/3\mathbb{Z}$와 동형입니다. $M_1 = \mathbb{Z}[4]$, $M_2 = \mathbb{Z}[2]$로 바꾸면 원소의 개수가 $1$, $3$, $6$, $12$이고 몫의 순서가 $\mathbb{Z}/3\mathbb{Z}$, $\mathbb{Z}/2\mathbb{Z}$, $\mathbb{Z}/2\mathbb{Z}$로 달라집니다. 어느 쪽이든 목록에 나오는 소 아이디얼은 $2\mathbb{Z}$와 $3\mathbb{Z}$이고, 둘 다 연관 소 아이디얼입니다.
:::

:::counterexample[벽돌의 목록에는 연관이 아닌 것도 나온다]
$\mathbb{Z}$-가군 $\mathbb{Z}$에서 $\{0\} \subseteq 2\mathbb{Z} \subseteq \mathbb{Z}$의 몫은 $\mathbb{Z}/\{0\}$, $\mathbb{Z}/2\mathbb{Z}$와 동형이므로 $P_1 = \{0\}$, $P_2 = 2\mathbb{Z}$입니다. 그러나 $\operatorname{Ass}(\mathbb{Z}) = \{\{0\}\}$이므로 $2\mathbb{Z}$는 연관 소 아이디얼이 아닙니다. (2)의 포함은 등호가 아닐 수 있습니다. 한 단계로 $\{0\} \subseteq \mathbb{Z}$를 쓰면 목록이 $\{0\}$뿐이므로, 열도 그 길이도 하나로 정해지지 않습니다.
:::

:::counterexample[유한생성이 아니면 연관 소 아이디얼이 무한히 많을 수 있다]
$\mathbb{Z}$-가군 $\mathbb{Q}/\mathbb{Z}$에서 소수 $p$마다 $\frac{1}{p} + \mathbb{Z}$의 소멸 아이디얼은 $p\mathbb{Z}$입니다. 따라서 모든 소수 $p$에 대한 $p\mathbb{Z}$가 연관 소 아이디얼이고, 이 가군은 (1)과 같은 유한 열을 갖지 않습니다.
:::

## 확인 질문

:::check[연관 소 아이디얼은 모두 소멸 아이디얼 위의 극소 소 아이디얼인가?]
아닙니다. (3)의 거꾸로는 거짓일 수 있습니다. $\mathbb{Z}$-가군 $M = \mathbb{Z} \oplus \mathbb{Z}_2$는 유한생성이고 [[associated-prime-ideal|연관 소 아이디얼]]의 (2)의 (iii)에 의해 $\operatorname{Ass}(M) = \{\{0\}, 2\mathbb{Z}\}$입니다. $\operatorname{Ann}(M) = \{0\}$ 위의 극소 소 아이디얼은 $\{0\}$ 하나이므로 $2\mathbb{Z}$는 연관이지만 극소가 아닙니다.
:::

:::check[(1)에서 n = 0 인 것은 언제인가?]
정확히 $M$이 영가군일 때입니다. $n \ge 1$이면 $M_n/M_{n-1} \cong R/P_n$이 영가군이 아니므로 $M$도 영가군이 아닙니다.
:::
