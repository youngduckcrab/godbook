---
title: 극대 조건에 대한 힐베르트 기저 정리
title_en: Hilbert's Basis Theorem for the Maximal Condition
aliases: [다항식환의 극대 조건, Hilbert basis theorem for the maximal condition]
kind: theorem
field: ring-theory
msc: ["13E05", "13F20"]
level: undergrad
summary: "환이 극대 조건을 가지면 그 위의 다항식환도 부정원의 개수에 상관없이 극대 조건을 갖는다. 특히 체나 정수의 환 위의 다항식환과 그 영이 아닌 몫환이 그렇다. 최고차계수 아이디얼을 유한 번 극대로 만들어 증명한다."
requires: [set, function, mathematical-induction, well-ordering-principle, proof-by-contradiction, ring, ring-homomorphism, field, ideal, quotient-ring, polynomial-ring, degree-of-a-polynomial, hilbert-basis-theorem, ascending-chains-in-noetherian-rings, polynomial-ring-in-several-variables, separating-one-indeterminate, noetherian-ring, non-noetherian-ring-example, maximal-condition-on-submodules, permanence-of-the-maximal-condition]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Noetherian rings 절, lemma-Noetherian-permanence(태그 00FN), algebra.tex:5997–6032; lemma-obvious-Noetherian(태그 00FO), algebra.tex:6081–6092"
    checked: original
    note: "출처의 정리는 뇌터 환(모든 아이디얼이 유한생성) 위의 유한생성 환이 뇌터 환이라는 것이다. 증명은 R[X] 의 아이디얼의 오름차순 열 J_1 ⊂ J_2 ⊂ … 에서 J_i 의 d차 다항식의 최고차계수의 아이디얼 I_{i,d} 가 유한 개뿐임을 보이고, 모든 I_{i,d} 가 같아진 뒤로는 J_i 도 같다고 한다. 이 항목의 증명의 첫째 단계(포함관계에 있고 최고차계수 아이디얼이 모두 같으면 같다)는 이 마지막 논법이다. 열 대신 아이디얼의 집합에서 극대 원소를 찾는 둘째부터 넷째 단계는 출처의 증명과 다르다. (3)과 (4)는 lemma-obvious-Noetherian(체 위와 ℤ 위의 유한생성 대수는 뇌터 환이다)을 극대 조건으로 말한 것이고, 출처도 체와 ℤ 가 뇌터 환이라는 것에 앞 보조정리를 써서 얻는다."
  - ref: mathlib4-commutative-algebra
    loc: "Mathlib/RingTheory/Noetherian/Defs.lean:38–39 (머리말); Mathlib/RingTheory/Polynomial/Basic.lean:752–823 (Polynomial.isNoetherianRing), 927–934 (isNoetherianRing)"
    checked: original
    note: "머리말은 환 R 이 Noetherian 이면 R[X] 도 Noetherian 이라는 힐베르트 기저 정리가 다른 파일에서 증명된다고 알리고, 그 증명이 Polynomial/Basic.lean 에 있다. Polynomial.isNoetherianRing 이 (1)에, 유한 개의 부정원에 대한 isNoetherianRing 이 (2)의 첫 문장에 해당한다. 출처는 아이디얼 I 하나를 잡아 최고차계수 아이디얼의 열에서 극대인 것 M 을 고르고, M 이 나오는 차수 N 이하의 다항식으로 I 가 생성됨을 보인다. 이 항목은 아이디얼의 집합에서 극대 원소를 찾는다. 출처에서 Noetherian 은 극대 조건과 동치이다(Defs.lean 149–153줄)."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 계산과 출처 위치를 다시 확인하고 빠진 단계를 보완했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|가환환]]이라 하자. **극대 조건**은 [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 뜻이고, $R[X]$는 [[polynomial-ring|다항식환]], $R[X_1, \dots, X_n]$은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 것이다.

1. $R$이 극대 조건을 가지면 $R[X]$도 극대 조건을 갖는다.
2. $R$이 극대 조건을 갖고 $n$이 $0$ 이상인 정수이면, $R[X_1, \dots, X_n]$은 극대 조건을 갖는다. $I$가 $R[X_1, \dots, X_n]$의 진[[ideal|아이디얼]]이면 [[quotient-ring|몫환]] $R[X_1, \dots, X_n]/I$도 극대 조건을 갖는다.
3. (체 위의 다항식환) $k$가 [[field|체]]이고 $n$이 $0$ 이상인 정수이면, $k[X_1, \dots, X_n]$과, 그 진아이디얼 $I$에 대한 몫환 $k[X_1, \dots, X_n]/I$는 극대 조건을 갖는다.
4. (정수 계수의 다항식환) $n$이 $0$ 이상인 정수이면, $\mathbb{Z}[X_1, \dots, X_n]$과, 그 진아이디얼 $I$에 대한 몫환 $\mathbb{Z}[X_1, \dots, X_n]/I$는 극대 조건을 갖는다.
:::

:::english
Let $R$ be a commutative ring with identity. The **maximal condition** is that of the entry on modules and rings with the maximal condition; $R[X]$ is the polynomial ring and $R[X_1, \dots, X_n]$ the polynomial ring in several variables.

1. If $R$ has the maximal condition, then so does $R[X]$.
2. If $R$ has the maximal condition and $n \ge 0$ is an integer, then $R[X_1, \dots, X_n]$ has the maximal condition. If $I$ is a proper ideal of $R[X_1, \dots, X_n]$, then the quotient ring $R[X_1, \dots, X_n]/I$ also has the maximal condition.
3. (Polynomial rings over a field) If $k$ is a field and $n \ge 0$ is an integer, then $k[X_1, \dots, X_n]$ and the quotient rings $k[X_1, \dots, X_n]/I$ by proper ideals $I$ have the maximal condition.
4. (Polynomial rings with integer coefficients) If $n \ge 0$ is an integer, then $\mathbb{Z}[X_1, \dots, X_n]$ and the quotient rings $\mathbb{Z}[X_1, \dots, X_n]/I$ by proper ideals $I$ have the maximal condition.
:::

## 직관

다항식환의 아이디얼 $I$를 차수마다 한 층씩 살펴봅시다. $n$번째 층에는 $I$에 든 $n$차 다항식의 최고차계수를 모은 $R$의 아이디얼 $L_n(I)$가 있습니다. $X$를 곱하면 차수가 하나 오르고 최고차계수는 그대로이므로 층은 위로 갈수록 넓어지고, 어느 층부터는 넓이가 변하지 않습니다. 증명의 첫째 단계는 한 아이디얼이 다른 아이디얼에 포함되어 있을 때 모든 층이 같으면 두 아이디얼이 같다고 말합니다. 그러니 아이디얼을 비교하는 일이 층을 비교하는 일로 바뀝니다. 층은 모두 $R$의 아이디얼이고 $R$은 극대 조건을 갖습니다.

문제는 층이 무한히 많다는 것입니다. 층마다 극대인 것을 고르려면 고르는 일을 무한히 해야 할 것처럼 보입니다. 그래서 먼저 맨 위, 곧 층들의 합집합 $U(I)$를 극대로 만듭니다. 이 값이 $J$로 정해지고 나면 어떤 층 번호 $N$에서 이미 $J$에 이르는 아이디얼들만 남길 수 있고, 그때 $N$번 이상의 층은 저절로 모두 $J$입니다. 남은 것은 $N - 1$번부터 $0$번까지 유한 개의 층이고, 하나씩 내려오며 극대로 만들면 됩니다.

환론 2 강의의 [[hilbert-basis-theorem|힐베르트 기저 정리]]는 같은 층을 써서 아이디얼 하나의 생성원을 찾는 정리였습니다. 여기서는 아이디얼 여럿이 모인 집합에서 극대 원소를 찾습니다. 두 증명 모두 단항식의 순서나 $R$의 나눗셈을 쓰지 않으므로 $k$는 아무 체여도 됩니다.

## 증명

:::idea
아이디얼 $I$마다 최고차계수 아이디얼 $L_n(I)$와 그 합집합 $U(I)$를 본다. $U(I)$가 극대인 것만 남기고, 합집합에 이르는 번호 $N$을 가장 작게 잡은 다음, $N - 1, \dots, 0$의 차례로 $L_i(I)$가 극대인 것만 남긴다. 마지막에 남은 아이디얼은 처음 집합의 극대 원소이다.
:::

:::hint
$I \subseteq I'$이고 모든 $n$에서 $L_n(I) = L_n(I')$인데 $I \ne I'$이라면, $I'$에는 있고 $I$에는 없는 다항식 가운데 차수가 가장 작은 것을 보라.
:::

:::hint
집합 $\mathcal{T}$를 줄여 갈 때마다 "$\mathcal{T}$의 원소를 포함하는 처음 집합의 원소는 다시 $\mathcal{T}$에 든다"가 유지되는지 확인해 보라.
:::

:::proof
**1.** $R$이 극대 조건을 갖는다고 하자. $R[X]$의 아이디얼 $I$와 $0$ 이상인 정수 $n$에 대하여 $L_n(I)$를 [[hilbert-basis-theorem|힐베르트 기저 정리]]의 (1)의 $n$차 최고차계수 아이디얼이라 하자. 그 (1)에 의해 $L_n(I)$는 $R$의 아이디얼이고 $L_n(I) \subseteq L_{n+1}(I)$이다. 정의에서 바로, $I \subseteq I'$이면 모든 $n$에서 $L_n(I) \subseteq L_n(I')$이다. $n \ge 0$인 모든 $n$에 걸친 $L_n(I)$의 합집합을 $U(I)$로 쓰면 [[ascending-chains-in-noetherian-rings|뇌터 환의 아이디얼의 오름차순 열]]의 (2)에 의해 $U(I)$는 $R$의 아이디얼이고, $I \subseteq I'$이면 $U(I) \subseteq U(I')$이다. 또 [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 (1)에 의해 $R$은 뇌터 환이므로, 같은 항목의 (3)에 의해 $L_n(I) = U(I)$인 $n \ge 0$이 있다.

*첫째 단계.* $I$, $I'$이 $R[X]$의 아이디얼이고 $I \subseteq I'$이며 모든 $n \ge 0$에서 $L_n(I) = L_n(I')$이면 $I = I'$이다. 그렇지 않다고 하자. $0 \in I$이므로 $I'$에 속하고 $I$에 속하지 않는 다항식은 $0$이 아니고, [[well-ordering-principle|정렬 원리]]에 의해 그 가운데 차수가 가장 작은 $f$를 잡을 수 있다. $n = \deg f$라 하고 최고차계수를 $c$라 하자. $c \in L_n(I') = L_n(I)$이고 $c \ne 0$이므로 힐베르트 기저 정리의 (1)의 (iii)에 의해 차수가 $n$이고 최고차계수가 $c$인 $g \in I$가 있다. $f - g \in I'$이고, $f - g$는 $n$차 계수가 $c - c = 0$이므로 [[degree-of-a-polynomial|다항식의 차수]]의 (1)과 (3)에 의해 $0$이거나 차수가 $n$보다 작다. $f$를 고른 방법에 의해 $f - g \in I$이고, $f = (f - g) + g \in I$이다. 이것은 모순이다.

*둘째 단계.* $\mathcal{S}$가 $R[X]$의 아이디얼로 이루어진 공집합이 아닌 집합이라 하자. $\mathcal{S}$의 부분집합 $\mathcal{T}$에 대한 다음 조건을 $(*)$라 하자.

> $I \in \mathcal{T}$이고 $I \subseteq I' \in \mathcal{S}$이면 $I' \in \mathcal{T}$이다.

$R$이 극대 조건을 가지므로 $R$의 아이디얼로 이루어진 집합 $\{U(I) : I \in \mathcal{S}\}$는 극대 원소 $J$를 갖는다. $U(I) = J$인 $I \in \mathcal{S}$가 있고, 그런 $I$마다 $L_n(I) = J$인 $n \ge 0$이 있으므로, "$U(I) = J$이고 $L_n(I) = J$인 $I \in \mathcal{S}$가 있다"를 만족하는 정수 $n \ge 0$ 전체의 집합은 공집합이 아니다. 그 최소 원소를 $N$이라 하고
$$
\begin{aligned}
&\mathcal{T}_N = \{I \in \mathcal{S} : \\
&\qquad U(I) = J,\ L_N(I) = J\}
\end{aligned}
$$
로 두면 $\mathcal{T}_N \ne \emptyset$이다. $I \in \mathcal{T}_N$이고 $n \ge N$이면 $J = L_N(I) \subseteq L_n(I) \subseteq U(I) = J$이므로 $L_n(I) = J$이다. $\mathcal{T}_N$은 $(*)$를 만족한다. $I \in \mathcal{T}_N$, $I \subseteq I' \in \mathcal{S}$이면 $J = U(I) \subseteq U(I')$이고 $J$가 극대이므로 $U(I') = J$이며, $J = L_N(I) \subseteq L_N(I') \subseteq U(I') = J$이므로 $L_N(I') = J$이기 때문이다.

*셋째 단계.* $0 \le k \le N$인 정수 $k$에 대한 다음 명제를 $k = 0$에서 시작하는 [[mathematical-induction|귀납법]]으로 보인다.

> $C(k)$: $\mathcal{S}$의 공집합이 아닌 부분집합 $\mathcal{T}$로서 $(*)$를 만족하고, 모든 $I, I' \in \mathcal{T}$와 모든 정수 $n \ge N - k$에서 $L_n(I) = L_n(I')$인 것이 있다.

$C(0)$은 둘째 단계의 $\mathcal{T}_N$이 보여 준다. $k + 1 \le N$이고 $\mathcal{T}$가 $C(k)$의 것이라 하자. $i = N - k - 1$로 두면 $i \ge 0$이다. $\{L_i(I) : I \in \mathcal{T}\}$는 $R$의 아이디얼로 이루어진 공집합이 아닌 집합이므로 극대 원소 $J'$을 갖는다. $\mathcal{T}' = \{I \in \mathcal{T} : L_i(I) = J'\}$은 공집합이 아니고, $n \ge i$이면 $\mathcal{T}'$의 모든 원소에서 $L_n$이 같다. $I \in \mathcal{T}'$이고 $I \subseteq I' \in \mathcal{S}$라 하자. $\mathcal{T}$가 $(*)$를 만족하므로 $I' \in \mathcal{T}$이고, $J' = L_i(I) \subseteq L_i(I')$에서 $J'$이 극대이므로 $L_i(I') = J'$이다. 따라서 $I' \in \mathcal{T}'$이고 $\mathcal{T}'$은 $(*)$를 만족한다. 이것이 $C(k + 1)$이다.

*넷째 단계.* $\mathcal{T}$가 $C(N)$의 것이라 하고 $I \in \mathcal{T}$를 하나 잡는다. $I \subseteq I' \in \mathcal{S}$라 하자. $(*)$에 의해 $I' \in \mathcal{T}$이고, 따라서 모든 $n \ge 0$에서 $L_n(I) = L_n(I')$이다. 첫째 단계에 의해 $I = I'$이다. 그러므로 $I$는 $\mathcal{S}$의 극대 원소이고, $R[X]$는 극대 조건을 갖는다.

**2.** 첫 문장을 $n$에 관한 귀납법으로 보인다. $n = 0$이면 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (3)에 의해 상수 다항식을 대응시키는 $\kappa$가 $R$에서 부정원 $0$개의 다항식환으로의 환 동형사상이므로, 극대 조건을 갖는 가군과 환의 (7)의 (ii)에 의해 성립한다. $n \ge 1$이고 $B = R[X_1, \dots, X_{n-1}]$이 극대 조건을 갖는다고 하자. (1)에 의해 $B[X]$가 극대 조건을 갖고, [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (3)에 의해 $R[X_1, \dots, X_n]$은 $B[X]$와 동형인 환이므로, 같은 (7)의 (ii)에 의해 극대 조건을 갖는다. 둘째 문장은 [[permanence-of-the-maximal-condition|극대 조건의 유전]]의 (4)이다.

**3, 4.** 극대 조건을 갖는 가군과 환의 (3)의 (ii)에 의해 체 $k$와 환 $\mathbb{Z}$는 극대 조건을 갖는다. (2)를 $R = k$와 $R = \mathbb{Z}$에 쓴다.
:::

## 예시와 반례

:::example[정수 계수 다항식환에서 층을 견주기]
$\mathbb{Z}[X]$의 아이디얼 $I = 4\mathbb{Z}[X] + X\mathbb{Z}[X]$와 $I' = 2\mathbb{Z}[X] + X\mathbb{Z}[X]$를 봅시다. $I$는 상수항이 $4$의 배수인 다항식 전체이고 $I'$은 상수항이 짝수인 다항식 전체입니다. 따라서 $L_0(I) = 4\mathbb{Z}$, $L_0(I') = 2\mathbb{Z}$이고, $n \ge 1$이면 $X^n$이 두 아이디얼에 모두 들므로 $L_n(I) = L_n(I') = \mathbb{Z}$입니다.

$\mathcal{S} = \{I, I'\}$에 증명을 따라가 봅시다. $U(I) = U(I') = \mathbb{Z}$이므로 $J = \mathbb{Z}$입니다. 번호 $0$에서는 어느 쪽도 $\mathbb{Z}$에 이르지 못하고 번호 $1$에서 이르므로 $N = 1$이고 $\mathcal{T}_1 = \mathcal{S}$입니다. 다음으로 $L_0$이 극대인 것만 남기면 $4\mathbb{Z} \subseteq 2\mathbb{Z}$이므로 $I'$만 남고, 실제로 $I \subseteq I'$이라 $I'$이 극대 원소입니다.
:::

:::example[내려갈 층이 없는 경우]
$R$이 극대 조건을 갖고 $\mathcal{S} = \{\{0\}\}$이면 모든 $n$에서 $L_n(\{0\}) = \{0\}$이고 $J = \{0\}$, $N = 0$입니다. 셋째 단계는 $C(0)$에서 끝나고, $\{0\}$이 극대 원소입니다. $\mathcal{S}$가 $R[X]$ 자신만을 원소로 가질 때도 모든 층이 $R$이므로 $N = 0$입니다.
:::

:::counterexample[포함관계가 없으면 층이 같아도 다른 아이디얼이다]
$\mathbb{Q}[X]$에서 $I = X\mathbb{Q}[X]$와 $I' = (X - 1)\mathbb{Q}[X]$를 봅시다. 두 아이디얼 모두 $0$이 아닌 상수를 품지 않으므로 $L_0(I) = L_0(I') = \{0\}$이고, $n \ge 1$이면 각각 $X^n$과 $(X - 1)X^{n-1}$을 품으므로 $L_n(I) = L_n(I') = \mathbb{Q}$입니다. 모든 층이 같지만 $X \in I$이고 $X \notin I'$이므로 $I \ne I'$입니다. 첫째 단계의 가정 $I \subseteq I'$은 뺄 수 없습니다.
:::

:::counterexample[다항식환의 부분환]
$\mathbb{Q}[X]$는 (1)에 의해 극대 조건을 갖지만, 상수항이 정수인 다항식으로 이루어진 부분환은 [[non-noetherian-ring-example|뇌터 환이 아닌 환]]의 (2)에 의해 뇌터 환이 아니고, 따라서 [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 (1)에 의해 극대 조건을 갖지 않습니다. 이 정리는 다항식환과 그 몫환에 대한 것이고, 그 안의 아무 부분환에 대한 것이 아닙니다.
:::

## 확인 질문

:::check[셋째 단계의 귀납법은 왜 N번에서 끝나는가?]
$N$번 이상의 층은 둘째 단계에서 이미 모두 $J$로 같아졌기 때문입니다. 남은 층은 $N - 1, \dots, 0$의 $N$개이고, 한 번에 한 층씩 같게 만듭니다. $N$은 $\mathcal{S}$에서 하나로 정해진 수이므로 극대 원소를 잡는 일은 유한 번입니다.
:::

:::check[N을 가장 작게 잡아야만 하는가?]
아닙니다. $U(I) = J$이고 $L_n(I) = J$인 $I \in \mathcal{S}$가 있는 번호 $n$이면 어느 것이어도 증명이 그대로 통합니다. 최소 원소를 잡으면 내려갈 층의 수가 가장 적습니다.
:::
