---
title: 극소 조건과 근기
title_en: The Minimal Condition and the Radical
aliases: [왼쪽 극소 조건을 갖는 환, 근기의 멱영성, 멱영 아이디얼, 아르틴 환의 근기, 왼쪽 아르틴 환, nilpotent ideal, nilpotency of the radical, left Artinian ring]
kind: theorem
field: ring-theory
msc: ["16P20", "16N20"]
level: undergrad
summary: 환이 왼쪽 가군으로 극소 조건을 가지면 제이컵슨 근기는 멱영 아이디얼이고 근기로 나눈 몫환은 반단순환이다. 따라서 그런 환이 반단순환인 것은 정확히 근기가 0일 때이다. 단순가군이 유한 종류이고 근기가 극대 왼쪽 아이디얼의 교집합이라는 것도 따라 나온다.
requires: [ring, jacobson-radical, radical-of-quotients-and-matrix-rings, radical-and-simple-modules, left-module, homomorphism-of-left-modules, direct-sum-of-left-modules, composition-series-of-a-left-module, simple-left-module, semisimple-module, semisimple-ring, tensor-algebra, quotient-ring, artin-wedderburn-theorem]
proof: full
sources:
  - ref: mathlib4-noncommutative-algebra
    loc: "Mathlib/RingTheory/Artinian/Module.lean:641, :644; Mathlib/RingTheory/Jacobson/Semiprimary.lean:56"
    checked: original
    note: "왼쪽 극소 조건을 갖는 환에서 근기가 멱영이라는 것, 반단순환인 것과 근기가 0 인 것이 같다는 것, 근기로 나눈 몫환이 반단순환이라는 것이다. (1), (2), (3)에 해당한다. (1)의 (i)에서 출처는 근기를 곱해도 그대로인 0 이 아닌 왼쪽 아이디얼 가운데 극소인 것을 잡고, 이 항목은 IL ≠ 0 인 왼쪽 아이디얼 L 가운데 극소인 것을 잡는다. 극소인 것을 근기의 거듭제곱에 원소 하나를 곱한 꼴로 적는 점은 같다. (2)의 증명은 다르다. 이 항목은 반단순 왼쪽 아이디얼의 여가군 가운데 극소인 것을 잡아 원소를 차례로 고르는 일이 없게 했다."
  - ref: bresar-wedderburn-artin
    loc: "2.5절, Lemma 2.12, Example 2.13, p.5"
    checked: original
    note: "제곱이 0 이 아닌 극소 왼쪽 아이디얼이 멱등원으로 생성된다는 보조정리와 그 증명이다. (2)의 증명에서 쓴다. 반례 '극소 조건이 없으면 (3)이 성립하지 않는다'의 정수환과 2mZ 를 드는 까닭은 Example 2.13 과 같다."
  - ref: etingof-introduction-to-representation-theory
    loc: "2.5절, Definition 2.9, Proposition 2.11, p.26"
    checked: original
    note: "출처는 유한차원 대수에서 근기가 멱영이고 가장 큰 멱영 양쪽 아이디얼이라는 것을 정칙 표현의 조성열로 증명한다. (1)은 이것을 왼쪽 극소 조건을 갖는 환에서 말하고 한쪽 아이디얼까지 다룬다. 출처의 근기의 정의는 (4)의 (iii)의 셋째 조건이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원 $1 \ne 0$을 갖는 [[ring|환]]이고 $J = \operatorname{Jac}(R)$이 [[jacobson-radical|제이컵슨 근기]]라 하자. [[left-module|왼쪽 가군]]의 유한생성과 왼쪽 아이디얼의 거듭제곱 $L^n$, [[homomorphism-of-left-modules|왼쪽 가군의 준동형]], [[quotient-ring|몫환]]을 쓴다. 극소 조건, 단순가군, 유한 길이는 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 것이고, 극대 왼쪽 아이디얼은 [[simple-left-module|단순가군]]의 것이다. $J^0 = R$로 쓴다.

**멱영 아이디얼.** $L$이 $R$의 왼쪽 아이디얼이거나 오른쪽 아이디얼이라 하자. $L$이 **멱영**(nilpotent)인 것은 정확히 자연수 $n$이 있어 모든 $a_1, \dots, a_n \in L$에서 [[tensor-algebra|유한 곱]] $a_1a_2 \cdots a_n$이 $0$일 때이다. $L$이 왼쪽 아이디얼이면 이것은 $L^n = \{0\}$인 자연수 $n$이 있다는 것과 같다.

왼쪽 $R$-가군 $R$이 극소 조건을 가진다고 하자. 다음이 성립한다.

1. (근기는 멱영이다)
   - (i) $J^n = \{0\}$인 자연수 $n$이 있다.
   - (ii) $L$이 $R$의 왼쪽 아이디얼이거나 오른쪽 아이디얼이라 하자. $L \subseteq J$인 것, $L$이 멱영인 것, $L$의 모든 원소가 [[jacobson-radical|멱영]]인 것은 서로 동치이다.
2. (몫은 반단순환이다) $R/J$는 [[semisimple-ring|반단순환]]이다.
3. (반단순환의 판정) $R$이 반단순환인 것은 정확히 $J = \{0\}$일 때이다.
4. (단순가군과 극대 왼쪽 아이디얼)
   - (i) 자연수 $r$과, 어느 둘도 동형이 아닌 단순 왼쪽 $R$-가군 $S_1, \dots, S_r$이 있어 모든 단순 왼쪽 $R$-가군은 이 가운데 정확히 하나와 동형이다. $S_1, \dots, S_r$은 왼쪽 $R/J$-가군으로 보면 단순 왼쪽 $R/J$-가군의 종류를 하나씩 모두 담는다.
   - (ii) $J = P_1 \cap \cdots \cap P_n$인 자연수 $n$과 극대 왼쪽 아이디얼 $P_1, \dots, P_n$이 있다.
   - (iii) $x \in R$에 대하여 다음 셋은 서로 동치이다. $x \in J$이다. 모든 극대 왼쪽 아이디얼 $L$에서 $x \in L$이다. 모든 단순 왼쪽 $R$-가군 $S$와 $s \in S$에서 $xs = 0$이다.
5. (유한 길이) 왼쪽 $R$-가군 $R$이 유한 길이인 것은 정확히 $0$ 이상인 모든 정수 $i$에서 왼쪽 $R$-가군 $J^i/J^{i+1}$이 유한생성일 때이다.
:::

:::english
Let $R$ be a ring with identity $1 \ne 0$ and let $J = \operatorname{Jac}(R)$ be its Jacobson radical. We use finite generation for left modules, the powers $L^n$ of a left ideal, homomorphisms of left modules, and quotient rings. The minimal condition, simple modules and finite length are those of the entry on composition series of a left module, and maximal left ideals are those of the entry on simple modules. We write $J^0 = R$.

**Nilpotent ideals.** Let $L$ be a left ideal or a right ideal of $R$. $L$ is **nilpotent** exactly when there is a natural number $n$ such that the finite product $a_1a_2 \cdots a_n$ is $0$ for all $a_1, \dots, a_n \in L$. If $L$ is a left ideal, this is the same as the existence of a natural number $n$ with $L^n = \{0\}$.

Suppose that the left $R$-module $R$ satisfies the minimal condition. The following hold.

1. (The radical is nilpotent)
   - (i) There is a natural number $n$ with $J^n = \{0\}$.
   - (ii) Let $L$ be a left ideal or a right ideal of $R$. The conditions that $L \subseteq J$, that $L$ is nilpotent, and that every element of $L$ is nilpotent are equivalent.
2. (The quotient is semisimple) $R/J$ is a semisimple ring.
3. (Criterion for semisimplicity) $R$ is a semisimple ring exactly when $J = \{0\}$.
4. (Simple modules and maximal left ideals)
   - (i) There are a natural number $r$ and simple left $R$-modules $S_1, \dots, S_r$, no two of them isomorphic, such that every simple left $R$-module is isomorphic to exactly one of them. Regarded as left $R/J$-modules, $S_1, \dots, S_r$ contain each type of simple left $R/J$-module exactly once.
   - (ii) There are a natural number $n$ and maximal left ideals $P_1, \dots, P_n$ with $J = P_1 \cap \cdots \cap P_n$.
   - (iii) For $x \in R$ the following three are equivalent: $x \in J$; $x \in L$ for every maximal left ideal $L$; $xs = 0$ for every simple left $R$-module $S$ and every $s \in S$.
5. (Finite length) The left $R$-module $R$ has finite length exactly when the left $R$-module $J^i/J^{i+1}$ is finitely generated for every integer $i \ge 0$.
:::

## 직관

$\mathbb{Z}$는 근기가 $\{0\}$인데도 반단순환이 아닙니다. 근기만으로는 반단순환인지 알 수 없습니다. 무엇이 모자랄까요? $\mathbb{Z}$에서는 $\{0\}$이 아닌 아이디얼 $m\mathbb{Z}$마다 더 작은 $2m\mathbb{Z}$가 있어 극소 왼쪽 아이디얼이 하나도 없습니다. 극소 조건은 이런 일을 막습니다. 이 조건이 있으면 근기가 유일한 장애물이 됩니다.

증명은 극소인 것을 잡는 일을 거듭합니다. (2)에서는 $R/J$에서 반단순인 부분을 떼어 내고 남은 것 $K$를 되도록 작게 잡습니다. $K$가 $\{0\}$이 아니면 그 안에 극소 왼쪽 아이디얼이 있고, 근기가 $\{0\}$이므로 이것은 멱등원 $e$로 생성됩니다. 멱등원은 $K$를 다시 둘로 나누므로 $K$를 더 작게 할 수 있습니다.

(5)는 극소 조건을 가진 환에서 유한 길이가 되려면 무엇을 더 확인하면 되는지 적은 것입니다. 몫 $J^i/J^{i+1}$은 반단순환 $R/J$ 위의 가군이므로, 유한생성이면 곧바로 유한 길이입니다.

## 증명

:::idea
(1)에서는 $J, J^2, J^3, \dots$ 가운데 극소인 $I$를 잡는다. $I^2 = I$이다. $I \ne \{0\}$이면 $IL \ne \{0\}$인 극소 왼쪽 아이디얼 $L$에서 $x = ax$, $a \in I$인 $x \ne 0$이 나온다. (2)에서는 반단순인 부분의 여가군 가운데 극소인 것을 잡는다.
:::

:::hint
$x = ax$이고 $a \in J$이면 $(1 - a)x = 0$이다. $1 - a$는 어떤 원소인가?
:::

:::hint
$L$이 극소 왼쪽 아이디얼이고 $a \in L$에서 $La \ne \{0\}$이면 $La = L$이다. $a = ea$인 $e \in L$이 멱등원인지 보라.
:::

:::proof
왼쪽 아이디얼의 거듭제곱에 관한 정의의 마지막 문장은 [[left-module|왼쪽 가군]]의 (9)의 (iv)이다.

**1의 증명.** (i) 왼쪽 아이디얼의 집합 $\{J^i : i \ge 1\}$의 극소 원소를 $I = J^n$이라 하자. $I^2 = J^{2n} \subseteq I$이므로 $I^2 = I$이다. $I \ne \{0\}$이라 가정하자. $II = I \ne \{0\}$이므로 $IL \ne \{0\}$인 왼쪽 아이디얼 $L$ 전체의 집합은 공집합이 아니다. 그 극소 원소를 $L$이라 하면 $Ix \ne \{0\}$인 $x \in L$이 있다. $Ix$는 $L$에 포함되는 왼쪽 아이디얼이고 $I(Ix) = I^2x = Ix \ne \{0\}$이므로 $Ix = L$이다. 따라서 $x = ax$인 $a \in I \subseteq J$가 있고 $(1 - a)x = 0$이다. [[jacobson-radical|제이컵슨 근기]]의 (2)의 (i)에 의해 $1 - a$는 가역원이므로 $x = 0$이다. 이것은 $Ix \ne \{0\}$과 모순이다. 따라서 $J^n = \{0\}$이다.

(ii) $J^n = \{0\}$이라 하자. $L \subseteq J$이면 $L$의 원소 $n$개의 곱은 모두 $0$이므로 $L$은 멱영이다. $L$이 멱영이면 $a \in L$에서 $a^n = 0$인 자연수 $n$이 있다. $L$의 모든 원소가 멱영이면 제이컵슨 근기의 (4)에 의해 $L \subseteq J$이다.

**2의 증명.** $T = R/J$라 하자. [[radical-of-quotients-and-matrix-rings|몫환, 직곱, 행렬환의 근기]]의 (1)의 (ii)에 의해 $\operatorname{Jac}(T) = \{0\}$이다. [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 (4)의 (ii)와 (1)의 (iii)에 의해 왼쪽 $T$-가군 $T$도 극소 조건을 갖는다.

왼쪽 $T$-가군 $T$가 $F$, $K$의 [[direct-sum-of-left-modules|내부 직합]]이고 $F$가 [[semisimple-module|반단순가군]]인 왼쪽 아이디얼 $F$가 있는, 그런 왼쪽 아이디얼 $K$ 전체의 집합을 $\mathcal{K}$라 하자. $F = \{0\}$으로 $T \in \mathcal{K}$이다. $\mathcal{K}$의 극소 원소 $K$와 그 $F$를 잡고 $K \ne \{0\}$이라 가정하자.

$K$도 극소 조건을 가지므로 조성열 항목의 (4)의 (iv)에 의해 단순 부분가군 $L \subseteq K$가 있다. 모든 $a \in L$에서 $La = \{0\}$이면 $L$의 모든 원소의 제곱이 $0$이므로 제이컵슨 근기의 (4)에 의해 $L \subseteq \operatorname{Jac}(T) = \{0\}$이 되어 모순이다. 따라서 $La \ne \{0\}$인 $a \in L$이 있다. $La$는 $L$의 부분가군이므로 $La = L$이고, $a = ea$인 $e \in L$이 있다. $\{x \in L : xa = 0\}$은 $L$의 부분가군이고 $L$과 다르므로 $\{0\}$이다. $e^2 - e \in L$이고 $(e^2 - e)a = 0$이므로 $e^2 = e$이다. $a \ne 0$이므로 $e \ne 0$이고, $Te$는 $\{0\}$이 아닌 $L$의 부분가군이므로 $L = Te$이다.

$K' = \{x \in K : xe = 0\}$은 왼쪽 아이디얼이다. $x \in K$이면 $x = xe + (x - xe)$이고 $xe \in L \subseteq K$, $x - xe \in K'$이므로 $K = L + K'$이다. $x \in L = Te$이면 $xe = x$이므로 $L \cap K' = \{0\}$이다. 이제 $T = F + K = (F + L) + K'$이다. $f + l = x$이고 $f \in F$, $l \in L$, $x \in K'$이면 $f = x - l \in F \cap K = \{0\}$이고 $x = l \in L \cap K' = \{0\}$이다. 따라서 왼쪽 가군의 유한 직합의 (2)의 (ii)에 의해 $T$는 $F + L$, $K'$의 내부 직합이다. 반단순가군의 (3)의 (ii)에 의해 $F + L$은 반단순가군이므로 $K' \in \mathcal{K}$이다. $L \ne \{0\}$이므로 $K' \subseteq K$, $K' \ne K$이고, 이것은 $K$가 극소라는 것과 모순이다. 따라서 $K = \{0\}$이고 $T = F$는 반단순환이다.

**3의 증명.** $R$이 반단순환이면 [[radical-and-simple-modules|근기와 단순가군, 나카야마 보조정리]]의 (5)의 (iii)에 의해 $J = \{0\}$이다. $J = \{0\}$이면 $R \cong R/J$이므로 (2)와 [[semisimple-ring|반단순환]]의 (3)의 (i)에 의해 $R$은 반단순환이다.

**4의 증명.** (i) 근기와 단순가군 항목의 (1)에 의해 모든 단순 왼쪽 $R$-가군 $S$에서 $J \subseteq \operatorname{Ann}_R(S)$이다. [[simple-left-module|단순가군]]의 (5)에 의해 단순 왼쪽 $R$-가군과 단순 왼쪽 $R/J$-가군은 같은 것이고 동형인지도 같다. (2)와 반단순환의 (2)의 (ii)를 $R/J$에 쓰면 된다.

(ii) 반단순가군의 (2)와 $R/J \ne \{0\}$에 의해 왼쪽 $R$-가군 $R/J$는 단순 부분가군 $L_1, \dots, L_n$($n \ge 1$)의 내부 직합이다. $x \in R$을 $x + J$의 $L_i$-성분으로 보내는 함수 $\varphi_i : R \to L_i$는 전사인 $R$-준동형이다. $P_i = \operatorname{Ker} \varphi_i$라 하면 $R/P_i \cong L_i$는 단순가군이므로 $P_i$는 극대 왼쪽 아이디얼이다. $x$가 모든 $P_i$에 속하는 것은 $x + J$의 모든 성분이 $0$이라는 것이므로 $P_1 \cap \cdots \cap P_n = J$이다.

(iii) $x \in J$이면 근기와 단순가군 항목의 (1)에 의해 셋째 조건이 성립한다. 셋째 조건이 성립하면 극대 왼쪽 아이디얼 $L$에서 $x + L = x(1 + L) = 0$이므로 둘째 조건이 성립한다. 둘째 조건이 성립하면 (ii)에 의해 $x \in J$이다.

**5의 증명.** $R$이 유한 길이라 하자. 조성열 항목의 (4)의 (i)과 (iii)에 의해 왼쪽 아이디얼 $J^i$는 유한생성이고 그 몫가군 $J^i/J^{i+1}$도 유한생성이다. 거꾸로 모든 $J^i/J^{i+1}$이 유한생성이라 하자. $J$는 $J^i/J^{i+1}$을 소멸시키므로 이것은 유한생성 왼쪽 $R/J$-가군이다. (2)와 반단순환의 (4)에 의해 이것은 왼쪽 $R/J$-가군으로 유한 길이이고, 조성열 항목의 (1)의 (iii)에 의해 왼쪽 $R$-가군으로도 그렇다. $J^n = \{0\}$인 $n$에서 시작하여 조성열 항목의 (3)의 (i)을 $J^{i+1} \subseteq J^i$에 차례로 쓰면 $J^{n-1}, \dots, J^1, J^0 = R$이 모두 유한 길이이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_8$에서 확인하기]
$\mathbb{Z}_8$은 유한집합이므로 극소 조건을 가집니다. $J = \{[0], [2], [4], [6]\}$, $J^2 = \{[0], [4]\}$, $J^3 = \{[0]\}$입니다. $\mathbb{Z}_8/J \cong \mathbb{Z}_2$는 체이므로 반단순환이고, $J^0/J^1$, $J^1/J^2$, $J^2/J^3$은 원소가 둘씩입니다. 따라서 $\mathbb{Z}_8$은 길이 $3$입니다. 극대 아이디얼은 $J$ 하나뿐입니다.
:::

:::counterexample[극소 조건이 없으면 (1)이 성립하지 않는다]
분모를 홀수로 쓸 수 있는 유리수 전체의 환 $S$에서 $2 \in \operatorname{Jac}(S)$이지만 $2^n \ne 0$이므로 $\operatorname{Jac}(S)$는 멱영이 아닙니다. $S \supseteq 2S \supseteq 4S \supseteq \cdots$에는 극소인 것이 없습니다. $2^nS = 2^{n+1}S$이면 $1 \in 2S$가 되어 $1$의 분모를 홀수, 분자를 짝수로 쓰게 되기 때문입니다.
:::

:::counterexample[극소 조건이 없으면 (3)이 성립하지 않는다]
$\operatorname{Jac}(\mathbb{Z}) = \{0\}$이지만 $\mathbb{Z}$는 반단순환이 아닙니다. $\mathbb{Z}$의 $\{0\}$이 아닌 아이디얼 $m\mathbb{Z}$는 더 작은 $2m\mathbb{Z} \ne \{0\}$을 포함하므로 극소 아이디얼이 하나도 없습니다.
:::

## 확인 질문

:::check[왼쪽 극소 조건을 갖는 정역은 무엇인가?]
체입니다. 정역에서 멱영인 원소는 $0$뿐이므로 (1)에 의해 $J = \{0\}$이고, (3)에 의해 반단순환입니다. [[artin-wedderburn-theorem|아르틴–웨더번 정리]]의 (4)에 의해 가환환인 반단순환은 체의 직곱인데 인자가 둘 이상이면 $(1, 0)(0, 1) = 0$이므로 정역이 아닙니다. 따라서 인자는 하나이고 체입니다.
:::

:::check[$J^n = \{0\}$이고 $J^{n-1} \ne \{0\}$이면 $n$개보다 적은 원소의 곱은 어떻게 되는가?]
$n \ge 2$이면 $J$의 원소 $n - 1$개의 곱 가운데 $0$이 아닌 것이 있습니다. $J^{n-1}$은 그런 곱들의 합 전체이므로, 모든 곱이 $0$이면 $J^{n-1} = \{0\}$이 되기 때문입니다.
:::
