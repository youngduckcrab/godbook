---
title: p진 정수환의 콤팩트성
title_en: Compactness of the Ring of p-adic Integers
aliases: [p진 정수환은 콤팩트하다, p진수의 공은 콤팩트하다, compactness of the p-adic integers]
kind: theorem
field: topology
msc: ["54D30", "11S99"]
level: undergrad
summary: p진 정수환은 p진수체의 콤팩트 부분집합이고, p진수체의 공은 모두 콤팩트하다. 열린집합 유한 개로 덮이지 않는다고 하면 덮이지 않는 조각을 자릿수 하나씩 좁혀 갈 수 있고, 그 끝에 있는 점에서 모순이 나온다.
requires: [prime-number, well-ordering-principle, recursion-theorem, mathematical-induction, family-of-sets, open-ball, compact-space, continuous-image-of-compact, completeness-of-p-adic-numbers, p-adic-numbers, p-adic-integers, topology-of-p-adic-numbers]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "15.1절 Finite Residue Field Case, Theorem 15.1.4 와 증명 (p.159)"
    checked: original
    note: "(1)의 증명은 출처의 길을 따른다. 출처는 유한 개로 덮이지 않는 잉여류를 단계마다 하나 잡는데, 그런 것이 적어도 하나 있다고만 말한다. 이 항목은 그 가운데 자릿수가 가장 작은 것을 쓰고 재귀 정리로 수열을 정한다. 출처의 증명은 공이 위상의 기저를 이룬다는 것으로 마지막 모순을 얻는데, 이 항목에서는 같은 것을 p진수체의 위상 항목의 (3)의 (i)로 쓴다. 출처의 정리는 잉여류체가 유한체이고 절댓값의 값이 띄엄띄엄 있는 완비 체 전체에 관한 것이다."
  - ref: semmes-p-adic-numbers
    loc: "p.7, 식 (44) 뒤의 둘째 문단"
    checked: original
    note: "출처는 모든 cell(p진수체의 닫힌 공)이 콤팩트하다는 것을 실수의 유계인 닫힌구간과 거의 같은 방법으로 보일 수 있다고만 적는다. (1)과 (2)의 내용이다."
  - ref: caruso-p-adic-computations
    loc: "1.1.3절 Valuation and norm 의 끝에서 둘째 문단 (p.7); 1.1.5절 Tree representation (p.8)"
    checked: original
    note: "출처는 p진 정수환이 p진수체에서 열려 있고 콤팩트하다고 증명 없이 적는다. 1.1.5절(p.8)은 p진 정수환 안의 공이 모두 열려 있으면서 콤팩트하다고 적는다."
  - ref: chen-napkin
    loc: "Bonus: A hint of p-adic numbers 장, Problems 절의 문제 [ℤ_p is compact], tex/calculus/p-adic.tex:674–678"
    checked: original
    note: "p진수체는 콤팩트하지 않지만 p진 정수의 공간은 콤팩트함을 보이라는 문제이다. 뒤의 것이 (1)이고, 출처는 'sequential continuity' 를 쓰라고 권한다. 이 항목은 열린 덮개의 정의로 직접 증명한다."
  - ref: mathlib4-p-adic-numbers
    loc: "NumberTheory/Padics/ProperSpace.lean:48 (totallyBounded_univ), :58 (compactSpace), :67 (ProperSpace)"
    checked: original
    note: "출처는 p진 정수환이 완전유계이고 완비라는 것에서 콤팩트성을 얻는다. 셋째 것은 p진수체의 닫힌 공이 모두 콤팩트하다는 것으로 (2)의 닫힌 공의 경우이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이다. $p$진수체 $\mathbb{Q}_p$에는 $p$진 절댓값이 정하는 거리위상을 주고([[p-adic-numbers|p진수체]]의 (2)), $p$진 정수환 $\widehat{\mathbb{Z}}_p$와 $a + p^n\widehat{\mathbb{Z}}_p$는 [[p-adic-integers|p진 정수환]]의 것이다. 콤팩트 부분집합은 [[compact-space|열린 덮개와 콤팩트 공간]]의 것이고, 열린 공과 닫힌 공은 [[open-ball|열린 공]]의 것이다.

1. ($p$진 정수환) $\widehat{\mathbb{Z}}_p$는 $\mathbb{Q}_p$의 콤팩트 부분집합이다. 곧 $\widehat{\mathbb{Z}}_p \subseteq \bigcup \mathcal{U}$이고 원소가 모두 $\mathbb{Q}_p$의 열린집합인 집합족 $\mathcal{U}$마다, $\widehat{\mathbb{Z}}_p \subseteq \bigcup \mathcal{F}$인 유한 부분족 $\mathcal{F} \subseteq \mathcal{U}$가 있다.
2. (공) 모든 $a \in \mathbb{Q}_p$와 정수 $n$에 대하여 $a + p^n\widehat{\mathbb{Z}}_p$는 $\mathbb{Q}_p$의 콤팩트 부분집합이다. 따라서 $\mathbb{Q}_p$의 열린 공과 닫힌 공은 모두 콤팩트 부분집합이다.
:::

:::english
Let $p$ be a prime. The field $\mathbb{Q}_p$ carries the metric topology given by the $p$-adic absolute value, and the ring $\widehat{\mathbb{Z}}_p$ of $p$-adic integers and the sets $a + p^n\widehat{\mathbb{Z}}_p$ are as before. Compact subsets, open balls and closed balls have their usual meaning.

1. (The ring of $p$-adic integers) $\widehat{\mathbb{Z}}_p$ is a compact subset of $\mathbb{Q}_p$. That is, for every family $\mathcal{U}$ of open subsets of $\mathbb{Q}_p$ with $\widehat{\mathbb{Z}}_p \subseteq \bigcup \mathcal{U}$ there is a finite subfamily $\mathcal{F} \subseteq \mathcal{U}$ with $\widehat{\mathbb{Z}}_p \subseteq \bigcup \mathcal{F}$.
2. (Balls) For every $a \in \mathbb{Q}_p$ and every integer $n$, the set $a + p^n\widehat{\mathbb{Z}}_p$ is a compact subset of $\mathbb{Q}_p$. Hence all open balls and all closed balls of $\mathbb{Q}_p$ are compact subsets.
:::

## 직관

닫힌구간이 콤팩트하다는 것을 보일 때 구간을 반으로 잘라 가는 증명이 있습니다. 여기서는 자르는 일이 더 쉽습니다. $\widehat{\mathbb{Z}}_p$는 처음부터 $p$개의 조각으로 겹치지 않게 나뉘어 있고, 조각마다 다시 $p$개로 나뉘어 있기 때문입니다.

열린집합들이 $\widehat{\mathbb{Z}}_p$를 덮는데 유한 개로는 모자란다고 해 봅시다. 조각이 $p$개뿐이므로 어느 조각 하나는 여전히 유한 개로 덮이지 않습니다. 조각이 모두 유한 개로 덮인다면 그 유한 개들을 합쳐 전체를 덮을 수 있을 테니까요. 그 조각 안에서 같은 말을 되풀이하면 유한 개로 덮이지 않으면서 점점 작아지는 조각의 줄이 생깁니다. 이 줄은 자릿수를 하나씩 정해 가는 것과 같으므로 그 끝에 $p$진 정수가 하나 있습니다. 그런데 그 점도 어느 열린집합 하나에 들어 있고, 열린집합은 그 점 가까이의 작은 조각을 통째로 품습니다. 유한 개로 덮이지 않는다던 작은 조각이 열린집합 하나로 덮여 버립니다.

이 이야기에는 재료가 둘 들어갑니다. 조각이 단계마다 유한 개라는 것과, 줄의 끝에 점이 정말로 있다는 것입니다. 뒤의 것은 $p$진수체의 완비성입니다.

## 증명

:::idea
유한 부분족으로 덮이지 않는 조각을 하나씩 좁혀 갑니다. 단계마다 여러 후보가 있을 수 있으므로 자릿수가 가장 작은 후보로 정해 두면 수열이 재귀 정리로 정해집니다.
:::

:::hint
$c + p^{n-1}\widehat{\mathbb{Z}}_p$가 유한 부분족으로 덮이지 않으면, 이것을 이루는 $p$개의 $c + sp^{n-1} + p^n\widehat{\mathbb{Z}}_p$ 가운데 덮이지 않는 것이 있습니다.
:::

:::hint
이렇게 얻은 정수의 수열은 맞물린 수열입니다. 그것이 정하는 $p$진 정수는 덮개의 어느 원소에 들까요?
:::

:::proof
**(1).** $\mathcal{U}$가 $\mathbb{Q}_p$의 열린집합들의 집합족이고 $\widehat{\mathbb{Z}}_p \subseteq \bigcup \mathcal{U}$라 하자. $\mathcal{U}$의 유한 부분족으로 덮이는 집합 전체의 집합족 $\mathcal{K}_{\mathcal{U}}$는 [[compact-space|열린 덮개와 콤팩트 공간]]의 것이다. 그 항목의 (3)에 의해 $\widehat{\mathbb{Z}}_p \in \mathcal{K}_{\mathcal{U}}$임을 보이면 된다. $\widehat{\mathbb{Z}}_p \notin \mathcal{K}_{\mathcal{U}}$라 가정하자.

자연수 $n$과 정수 $c$에 대하여 정수 $g(n, c)$를 다음과 같이 정한다. $0 \le s < p$이고
$$
c + sp^{n-1} + p^n\widehat{\mathbb{Z}}_p \notin \mathcal{K}_{\mathcal{U}}
$$
인 정수 $s$가 있으면 그 가운데 가장 작은 것을 $s$라 하고([[well-ordering-principle|정렬 원리]]의 (3)), 그런 정수가 없으면 $s = 0$이라 하여
$$
g(n, c) = c + sp^{n-1}
$$
으로 둔다. $g(n, c)$는 $n$과 $c$로 하나로 정해지므로 $g : \mathbb{N} \times \mathbb{Z} \to \mathbb{Z}$는 함수이다([[recursion-theorem|재귀 정리]]의 (1)). 재귀 정리에 의해 $c_1 = 0$이고 모든 자연수 $n$에서 $c_{n+1} = g(n, c_n)$인 정수의 수열 $(c_n)$이 있다.

모든 자연수 $n$에서 $c_n + p^{n-1}\widehat{\mathbb{Z}}_p \notin \mathcal{K}_{\mathcal{U}}$임을 귀납으로 보인다. $n = 1$이면 이 집합은 $\widehat{\mathbb{Z}}_p$이므로 가정이다. $n$에서 성립한다고 하자. [[topology-of-p-adic-numbers|p진수체의 위상]]의 (2)를 $m = 1$에 쓰면 $c_n + p^{n-1}\widehat{\mathbb{Z}}_p$는 $0 \le s < p$인 정수 $s$에 대한 $p$개의 집합 $c_n + sp^{n-1} + p^n\widehat{\mathbb{Z}}_p$의 합집합이다. 이것들이 모두 $\mathcal{K}_{\mathcal{U}}$에 속하면 [[compact-space|열린 덮개와 콤팩트 공간]]의 (2)의 (i), (ii)와 (1)의 (i)에 의해 $c_n + p^{n-1}\widehat{\mathbb{Z}}_p \in \mathcal{K}_{\mathcal{U}}$가 되어 귀납 가정과 어긋난다. 따라서 $\mathcal{K}_{\mathcal{U}}$에 속하지 않는 것이 있고, $g$의 정의에 의해 $c_{n+1} + p^n\widehat{\mathbb{Z}}_p \notin \mathcal{K}_{\mathcal{U}}$이다.

자연수 $n$에 대하여 $x_n = c_{n+1}$로 두자. $x_{n+1} - x_n = c_{n+2} - c_{n+1}$은 $p^n$의 배수이므로 $x_{n+1} \equiv x_n \pmod{p^n}$이다. [[p-adic-integers|p진 정수환]]의 (4)의 (iv)에 의해 모든 자연수 $n$에서 $x \equiv x_n \pmod{p^n}$인 $x \in \widehat{\mathbb{Z}}_p$가 있다. $\widehat{\mathbb{Z}}_p \subseteq \bigcup \mathcal{U}$이므로 $x \in U$인 $U \in \mathcal{U}$가 있고, [[topology-of-p-adic-numbers|p진수체의 위상]]의 (3)의 (i)에 의해 $x + p^n\widehat{\mathbb{Z}}_p \subseteq U$인 자연수 $n$이 있다. $x - x_n \in p^n\widehat{\mathbb{Z}}_p$이므로 같은 항목의 (1)의 (iii)에 의해
$$
\begin{aligned}
c_{n+1} + p^n\widehat{\mathbb{Z}}_p &= x_n + p^n\widehat{\mathbb{Z}}_p \\
&= x + p^n\widehat{\mathbb{Z}}_p \subseteq U
\end{aligned}
$$
이다. 그러면 [[compact-space|열린 덮개와 콤팩트 공간]]의 (2)의 (iv)에 의해 $c_{n+1} + p^n\widehat{\mathbb{Z}}_p \in \mathcal{K}_{\mathcal{U}}$이다. 이것은 앞에서 보인 것과 모순이다.

**(2).** $x$에서의 값이 $a + p^n x$인 함수 $\mathbb{Q}_p \to \mathbb{Q}_p$는 연속이고 $\widehat{\mathbb{Z}}_p$의 상이 $a + p^n\widehat{\mathbb{Z}}_p$이다([[topology-of-p-adic-numbers|p진수체의 위상]]의 (7)). (1)과 [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)에 의해 이 상은 콤팩트 부분집합이다. 모든 공은 [[topology-of-p-adic-numbers|p진수체의 위상]]의 (1)에 의해 이 꼴이다.
:::

## 예시와 반례

:::example[p의 지수로 나눈 껍질들]
정수 $k \ge 0$에 대하여 $T_k = \{x \in \mathbb{Q}_p : |x|_p = p^{-k}\}$라 합시다. $T_k$는 열린집합이고 어느 둘도 만나지 않으며, 합치면 $\widehat{\mathbb{Z}}_p$에서 $0$만 빠진 집합이 됩니다. 이 껍질들로 $\widehat{\mathbb{Z}}_p$를 덮으려면 $0$을 품는 열린집합 $U$를 하나 더해야 합니다. 그런데 $U$는 어떤 $p^m\widehat{\mathbb{Z}}_p$를 품고, 그 안에 $k \ge m$인 껍질이 모두 들어 있습니다. 그래서 $U$와 $T_0, \dots, T_{m-1}$만으로 충분합니다. $0$을 덮는 순간 껍질 거의 전부가 한꺼번에 필요 없어집니다.
:::

:::counterexample[0 을 뺀 p진 정수환]
$A = \widehat{\mathbb{Z}}_p - \{0\}$은 유계이지만 콤팩트하지 않습니다. 위의 껍질 $T_k$($k \ge 0$)는 $A$를 덮지만, 유한 개만 남기면 그 가운데 가장 큰 $k$보다 지수가 큰 $p^{k+1}$이 빠집니다. 증명을 $A$에 그대로 써 보면 덮이지 않는 조각의 줄은 $0$으로 좁혀지고, 그 끝점이 $A$에 없습니다.
:::

:::counterexample[유리수인 p진 정수만 모은 집합]
$R = \{x \in \widehat{\mathbb{Z}}_p : x \text{는 유리수이다}\}$도 단계마다 $p$개의 조각으로 나뉘지만 콤팩트하지 않습니다. [[completeness-of-p-adic-numbers|p진수체는 유리수체의 완비화이다]]의 (4)의 극한 $z$는 정수의 수열의 극한이므로 $\widehat{\mathbb{Z}}_p$에 속하고, 유리수가 아닙니다. 집합 $\{x \in \mathbb{Q}_p : |x - z|_p = p^{-k}\}$($k \ge 0$)들은 열린집합이고 $R$를 덮습니다. 그러나 $z$에 얼마든지 가까운 정수가 있으므로 유한 개로는 덮지 못합니다. 조각이 유한 개라는 것만으로는 모자라고 줄의 끝에 점이 있어야 합니다.
:::

## 확인 질문

:::check[증명에서 $p$ 개의 조각이 모두 유한 개로 덮이면 전체도 그렇다는 말에는 무엇이 쓰였나?]
조각의 개수가 유한하다는 것입니다. 조각마다 유한 부분족이 하나씩 있고, 그것이 $p$개이므로 합쳐도 유한 부분족입니다. 조각이 끝없이 많았다면 합친 것이 유한하다고 말할 수 없습니다. $\mathbb{Q}_p$ 전체가 그런 경우입니다. $\mathbb{Q}_p$는 $\widehat{\mathbb{Z}}_p$만 한 조각 유한 개로 나뉘지 않습니다.
:::

:::check[$\mathbb{Q}_2$ 에서 열린 공 $B(0, 5)$ 는 콤팩트한가?]
그렇습니다. $2^{-n} < 5$인 가장 작은 정수는 $n = -2$이므로 $B(0, 5) = 2^{-2}\widehat{\mathbb{Z}}_2$이고 (2)를 쓰면 됩니다. 실수의 열린구간 $(-5, 5)$가 콤팩트하지 않은 것과 다릅니다. $\mathbb{Q}_2$의 열린 공은 닫힌 공이기도 합니다.
:::
