---
title: 유한 길이의 판정
title_en: Criteria for Finite Length
aliases: [극소 조건, 유한 길이와 극대·극소 조건, minimal condition, descending chain condition, finite length criterion]
kind: theorem
field: ring-theory
msc: ["13C13", "13E10"]
level: undergrad
summary: 가군이 유한 길이인 것은 부분가군의 집합마다 극대 원소도 있고 극소 원소도 있는 것과 같다. 극대 조건을 갖는 환 위의 유한생성 가군은 그 소멸 아이디얼을 포함하는 소 아이디얼이 모두 극대이면 유한 길이이다.
requires: [ring, field, module, submodule, generated-submodule, quotient-module, bounds-in-a-partially-ordered-set, maximal-and-prime-ideals, correspondence-theorem-for-modules, cyclic-module-and-annihilator, dimension-over-a-field, maximal-condition-on-submodules, prime-filtration-of-a-module, composition-series-of-a-module, length-of-a-module]
proof: full
sources:
  - ref: mathlib4-commutative-algebra
    loc: "exists_compositionSeries_of_isNoetherian_isArtinian, Mathlib/RingTheory/FiniteLength.lean:50–53; isFiniteLength_iff_isNoetherian_isArtinian, Mathlib/RingTheory/FiniteLength.lean:73–80"
    checked: original
    note: "(1)에 해당한다. 출처는 두 조건이 있을 때 한 걸음씩 올라가는 열을 만드는 순서집합의 정리를 부른다. 이 항목은 유한 길이인 부분가군 가운데 극대인 것을 잡는다."
  - ref: stacks-project-algebra
    loc: "절 Artinian rings, Definition 00J5, algebra.tex:12714–12718; 절 Length, Lemma 00IY, algebra.tex:12466–12481; Lemma 00J0, algebra.tex:12496–12513; 절 Support and dimension of modules, Lemma 00L5, algebra.tex:14980–15001"
    checked: original
    note: "출처는 아이디얼의 내림 사슬이 멈추는 환을 아르틴 환이라 정한다. 이 항목은 이 이름을 쓰지 않고, 부분가군의 집합마다 극소 원소가 있다는 조건을 가군에 대하여 정한다. (2)는 Lemma 00J0(유한생성 극대 아이디얼 𝔪 의 거듭제곱이 유한생성 가군 M 을 0 으로 만들면 M 의 길이가 유한하다)과, 뇌터 국소환에서 0 이 아닌 유한생성 가군의 지지집합이 {𝔪} 인 것과 길이가 유한한 것이 같다는 Lemma 00L5 의 한쪽 방향과 겹친다. 이 항목은 국소환이라는 가정을 두지 않고, 지지집합 대신 소멸 아이디얼을 포함하는 소 아이디얼로 적었다. (3)의 끝 식은 Lemma 00IY 에서 환이 체인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 차원을 말하던 설명을 높이의 말로 고치고 반례를 보완. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|가환환]]이고 $M$이 $R$-[[module|가군]]이라 하자. 유한 길이와 $\operatorname{len}_R$은 [[length-of-a-module|가군의 길이]]의 것이고, 극대 조건은 [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 것이다. 극소 원소는 포함관계에 관한 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이다.

**극소 조건.** $M$이 **극소 조건**(minimal condition)을 갖는 것은 정확히 $M$의 [[submodule|부분가군]]으로 이루어진 공집합이 아닌 모든 집합이 극소 원소를 가질 때이다.

다음이 성립한다.

1. (두 조건) $M$이 유한 길이인 것은 정확히 $M$이 극대 조건과 극소 조건을 모두 가질 때이다.
2. (극대인 소 아이디얼뿐일 때) $R$이 극대 조건을 갖고 $M$이 [[generated-submodule|유한생성]]이라 하자. $\operatorname{Ann}_R(M) \subseteq P$인 $R$의 [[maximal-and-prime-ideals|소 아이디얼]] $P$가 모두 극대 아이디얼이면 $M$은 유한 길이이다. $\operatorname{Ann}_R$은 [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 것이다.
3. (체) $R = F$가 [[field|체]]이면 다음은 서로 같다: $M$이 유한 길이이다, $M$이 $F$ 위에서 [[dimension-over-a-field|유한차원]]이다, $M$이 유한생성이다, $M$이 극대 조건을 갖는다. 이때 $\operatorname{len}_F M = \dim_F M$이다.
:::

:::english
Let $R$ be a commutative ring with identity and let $M$ be an $R$-module. Finite length and $\operatorname{len}_R$ are those of the length of a module, and the maximal condition is that of modules and rings with the maximal condition. Minimal elements are taken with respect to inclusion.

**Minimal condition.** $M$ satisfies the **minimal condition** exactly when every nonempty set of submodules of $M$ has a minimal element.

The following hold.

1. (Two conditions) $M$ has finite length exactly when $M$ satisfies both the maximal condition and the minimal condition.
2. (Only maximal primes) Let $R$ satisfy the maximal condition and let $M$ be finitely generated. If every prime ideal $P$ of $R$ with $\operatorname{Ann}_R(M) \subseteq P$ is a maximal ideal, then $M$ has finite length.
3. (Fields) If $R = F$ is a field, the following are equivalent: $M$ has finite length; $M$ is finite-dimensional over $F$; $M$ is finitely generated; $M$ satisfies the maximal condition. In that case $\operatorname{len}_F M = \dim_F M$.
:::

## 직관

조성열이 있으면 줄이 위로도 아래로도 끝없이 갈 수 없습니다. (1)은 거꾸로 위아래로 멈춘다는 것만 알면 조성열을 만들 수 있다고 말합니다. 아래에서부터 단순한 걸음을 하나씩 쌓는 것이 생각입니다. 극소 조건은 다음 걸음을 가장 작게 내딛게 해 주고, 극대 조건은 쌓는 일이 언젠가 끝나게 해 줍니다.

(2)는 실제로 쓰는 판정입니다. 극대 조건을 갖는 환 위의 유한생성 가군은 $R/P_i$를 쌓은 것이고, 나오는 $P_i$는 모두 소멸 아이디얼을 포함합니다. 그런 소 아이디얼이 모두 극대이면 쌓은 조각이 모두 단순 가군입니다.

극대 조건 없이 극소 조건만 가정하고 $R$ 자신이 유한 길이인지를 묻는 문제는 이 항목에서 다루지 않습니다.

## 증명

:::idea
(1)의 한쪽은 길이가 가장 큰 것과 가장 작은 것을 고른다. 다른 쪽은 유한 길이인 부분가군 가운데 극대인 것을 잡고, 그것이 전체가 아니면 바로 위의 걸음을 극소 조건으로 찾아 모순을 얻는다.
:::

:::hint
(1) $N$이 유한 길이이고 $N'/N$이 단순 가군이면 $N'$은 유한 길이인가요?
:::

:::hint
(2) [[prime-filtration-of-a-module|소 아이디얼로 만든 부분가군의 열]]의 (1)에서 $M_i/M_{i-1} \cong R/P_i$입니다. $\operatorname{Ann}_R(M)$의 원소는 이 몫을 소멸시키나요?
:::

:::proof
**1.** $M$이 유한 길이이고 $\mathcal{S}$가 부분가군으로 이루어진 공집합이 아닌 집합이라 하자. 가군의 길이의 (4)에 의해 $\mathcal{S}$의 원소는 모두 유한 길이이고 길이가 $\operatorname{len}_R M$ 이하이다. 길이가 가장 큰 $N \in \mathcal{S}$를 잡으면, $N \subseteq L$인 $L \in \mathcal{S}$에서 $\operatorname{len}_R L = \operatorname{len}_R N$이므로 같은 (4)에 의해 $L = N$이다. 곧 $N$은 극대 원소이다. 길이가 가장 작은 것은 같은 까닭으로 극소 원소이다.

거꾸로 $M$이 두 조건을 모두 갖는다고 하자. $M$의 부분가군 가운데 유한 길이인 것 전체의 집합 $\mathcal{S}$는 $\{0_M\}$을 원소로 가지므로 극대 원소 $N$을 갖는다. $N \ne M$이라고 하자. $N \subseteq L$, $L \ne N$인 부분가군 $L$ 전체의 집합은 $M$을 원소로 가지므로 극소 원소 $N'$을 갖는다. $N \subseteq L \subseteq N'$인 부분가군 $L$은 $N$과 $N'$뿐이므로, [[correspondence-theorem-for-modules|가군의 대응 정리]]의 (1)에 의해 [[quotient-module|몫가군]] $N'/N$은 단순 가군이고 길이가 $1$이다. 가군의 길이의 (3)에 의해 $N'$은 유한 길이이다. 이것은 $N$이 $\mathcal{S}$의 극대 원소라는 데 어긋난다. 따라서 $N = M$이다.

**2.** 소 아이디얼로 만든 부분가군의 열의 (1)에 의해 부분가군 $\{0_M\} = M_0 \subseteq \cdots \subseteq M_n = M$과 소 아이디얼 $P_1, \dots, P_n$이 있어 $M_i/M_{i-1} \cong R/P_i$이다. $M_i$는 $M$의 부분가군이고 $M_i/M_{i-1}$은 $M_i$의 몫가군이므로, 순환 가군과 소멸 아이디얼의 (7), (6)의 (iii), (5)에 의해
$$
\begin{aligned}
\operatorname{Ann}_R(M) &\subseteq \operatorname{Ann}_R(M_i/M_{i-1}) \\
&= \operatorname{Ann}_R(R/P_i) = P_i
\end{aligned}
$$
이다. 가정에 의해 $P_i$는 극대 아이디얼이고, [[composition-series-of-a-module|단순 가군과 가군의 조성열]]의 (1)에 의해 $M_i/M_{i-1}$은 단순 가군이다. 따라서 $M_0, \dots, M_n$은 조성열이다. $n = 0$이면 $M$은 영가군이고 길이가 $0$이다.

**3.** 앞의 두 조건이 같고 길이가 차원인 것은 단순 가군과 가군의 조성열의 (4)이다. 유한차원과 유한생성은 생성한 부분가군과 유한생성 가군의 (5)의 (ii)에 의해 같다. 유한 길이이면 (1)에 의해 극대 조건을 갖고, 극대 조건을 가지면 극대 조건을 갖는 가군과 환의 (1)에 의해 유한생성이다.
:::

## 예시와 반례

:::example[ℤ-가군 ℤ/nℤ]
$n \ge 1$이면 $\operatorname{Ann}_{\mathbb{Z}}(\mathbb{Z}/n\mathbb{Z}) = n\mathbb{Z}$이고, 이것을 포함하는 소 아이디얼은 $n$을 나누는 소수 $p$에 대한 $p\mathbb{Z}$뿐이어서 모두 극대입니다. (2)에 의해 유한 길이입니다. $n = 0$이면 $\{0\}$이 $\operatorname{Ann}_{\mathbb{Z}}(\mathbb{Z}) = \{0\}$을 포함하는 극대가 아닌 소 아이디얼이고, 실제로 $\mathbb{Z}$는 유한 길이가 아닙니다.
:::

:::example[k[X, Y]/(X², Y)]
$k$가 체이고 $M = k[X, Y]/(X^2, Y)$라 합시다. 소멸 아이디얼 $(X^2, Y)$를 포함하는 소 아이디얼은 $X$와 $Y$를 품으므로 극대 아이디얼 $(X, Y)$뿐입니다. (2)에 의해 유한 길이이고, $\{0\}, xM, M$이 조성열이어서 길이는 $2$입니다. $x$는 $X$의 잉여류입니다.
:::

:::counterexample[극대 조건만 있는 가군]
$\mathbb{Z}$-가군 $\mathbb{Z}$는 극대 조건을 갖지만, $\{2^j\mathbb{Z} : j \ge 1\}$에 극소 원소가 없습니다. 유한 길이가 아닙니다.
:::

:::counterexample[극소 조건만 있는 가군]
$p$가 소수이고, $\mathbb{Q}/\mathbb{Z}$에서 어떤 $n \ge 0$에 대하여 $p^n$을 곱하면 $0$이 되는 원소 전체를 $M$이라 합시다. $M_n$을 $\frac{1}{p^n}$의 잉여류로 생성한 부분가군이라 하면 $M_0 \subseteq M_1 \subseteq \cdots$이고 $M$은 이것들의 합집합입니다. $p \nmid a$이면 $\frac{a}{p^n}$의 잉여류도 $M_n$을 생성하므로, $M$의 부분가군은 $M_n$들과 $M$뿐입니다. 이 줄에는 아래로 끝없이 내려가는 길이 없어서 $M$은 극소 조건을 갖습니다. 그러나 $\{M_n : n \ge 0\}$에 극대 원소가 없으므로 유한 길이가 아닙니다.
:::

## 확인 질문

:::check[원소가 유한 개인 가군은 왜 유한 길이인가?]
부분가군이 유한 개뿐이므로, 공집합이 아닌 부분가군의 집합마다 원소의 개수가 가장 많은 것과 가장 적은 것이 있습니다. 앞의 것은 극대 원소이고 뒤의 것은 극소 원소이므로 (1)에 의해 유한 길이입니다.
:::

:::check[(2)에서 M 이 유한생성이라는 가정을 빼면 어떤 가군에서 깨지는가?]
$R = k$가 체이고 $M$이 무한차원 벡터공간이면 깨집니다. $k$의 소 아이디얼은 $\{0\}$ 하나이고 극대 아이디얼이지만, (3)에 의해 $M$은 유한 길이가 아닙니다.
:::
