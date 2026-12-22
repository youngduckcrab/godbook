---
title: p진 정수환의 크기
title_en: The Cardinality of the p-adic Integers
aliases: [p진 정수환은 비가산이다, p진수체는 비가산이다, p진수체와 실수 전체의 크기, uncountability of the p-adic integers]
kind: theorem
field: number-theory
msc: ["11S99", "03E10"]
level: undergrad
summary: p진 정수환과 p진수체, p진수체의 모든 공은 실수 전체와 크기가 같고 비가산이다. 자연수의 부분집합마다 자릿수가 0 과 1 뿐인 p진 정수를 하나씩 줄 수 있고, 거꾸로 p진 정수의 자릿수를 자연수의 부분집합에 적어 둘 수 있기 때문이다. 유리수는 가산이므로 모든 공에 유리수가 아닌 p진수가 있다.
requires: [prime-number, division-theorem, power-set, function, function-composition, composition-preserves-injectivity-and-surjectivity, injective-surjective-bijective, finite-set, equal-cardinality, equal-cardinality-is-an-equivalence, comparing-cardinalities, countably-infinite-set, properties-of-cardinality-comparison, cantor-bernstein-theorem, reals-and-power-set-of-naturals, rationals-are-countable, p-adic-numbers, p-adic-integers, p-adic-expansion, topology-of-p-adic-numbers]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "15.1절 Finite Residue Field Case, Example 15.1.3 (p.158); 20장 Exercises 의 둘째 묶음, 연습문제 4 (p.209)"
    checked: original
    note: "Example 15.1.3 은 자리마다 자릿수를 p 가지로 정할 수 있으므로 p진 정수환이 비가산이라고 한 문장으로 말한다. 연습문제 4 는 p진수체가 비가산임을 보이라는 문제이다. 둘 다 (3)의 내용이다. (2)의 실수 전체와의 비교는 이 두 곳에 나오지 않는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이다. $p$진 정수환 $\widehat{\mathbb{Z}}_p$와 $a + p^n\widehat{\mathbb{Z}}_p$는 [[p-adic-integers|p진 정수환]], $p$진수체 $\mathbb{Q}_p$는 [[p-adic-numbers|p진수체]], $p$진 전개와 자릿수는 [[p-adic-expansion|p진 전개]]의 것이다. 크기의 표기 $|A| = |B|$와 $|A| \le |B|$는 [[equal-cardinality|크기가 같은 집합]]과 [[comparing-cardinalities|크기의 비교]]의 것이고, 비가산은 [[countably-infinite-set|가산 무한 집합]]의 것이다. $\mathbb{N} = \{1, 2, 3, \dots\}$이고 $\mathscr{P}(\mathbb{N})$은 그 [[power-set|멱집합]]이다. 아래에서 $a \in \mathbb{Q}_p$이고 $n$은 정수이다.

1. (자연수의 부분집합과 $p$진 정수)
   - (i) $S \subseteq \mathbb{N}$에 대하여, $k + 1 \in S$이면 $p^k$의 자리의 자릿수가 $1$이고 $k + 1 \notin S$이면 $0$인 $p$진 정수를 $x_S$라 하자($k = 0, 1, 2, \dots$). $S$에 $x_S$를 대응시키는 함수 $\mathscr{P}(\mathbb{N}) \to \widehat{\mathbb{Z}}_p$는 단사이다.
   - (ii) $x \in \widehat{\mathbb{Z}}_p$의 $p$진 전개가 $(d_k)_{k \ge 0}$일 때
     $$
     \{kp + d_k + 1 : k \ge 0\}
     $$
     을 $x$에 대응시키는 함수 $\widehat{\mathbb{Z}}_p \to \mathscr{P}(\mathbb{N})$은 단사이다. 여기서 $k$는 $0$ 이상인 정수 전체에서 움직인다.
2. (크기) $|\widehat{\mathbb{Z}}_p| = |\mathbb{Q}_p| = |\mathbb{R}| = |\mathscr{P}(\mathbb{N})|$이고 $|a + p^n\widehat{\mathbb{Z}}_p| = |\widehat{\mathbb{Z}}_p|$이다.
3. (비가산) $\widehat{\mathbb{Z}}_p$, $\mathbb{Q}_p$, $a + p^n\widehat{\mathbb{Z}}_p$는 모두 비가산이고, 이 가운데 어느 것에서도 $\mathbb{N}$으로의 단사가 없다.
4. (유리수가 아닌 원소) $a + p^n\widehat{\mathbb{Z}}_p$에는 유리수가 아닌 $p$진수가 있다. 따라서 유리수가 아닌 $p$진 정수가 있다.
:::

:::english
Let $p$ be a prime. The ring $\widehat{\mathbb{Z}}_p$ of $p$-adic integers, the sets $a + p^n\widehat{\mathbb{Z}}_p$, the field $\mathbb{Q}_p$ of $p$-adic numbers, and $p$-adic expansions and digits are as before. The notations $|A| = |B|$ and $|A| \le |B|$ for cardinalities and the word "uncountable" have their usual meaning. Here $\mathbb{N} = \{1, 2, 3, \dots\}$ and $\mathscr{P}(\mathbb{N})$ is its power set. Below $a \in \mathbb{Q}_p$ and $n$ is an integer.

1. (Subsets of $\mathbb{N}$ and $p$-adic integers)
   - (i) For $S \subseteq \mathbb{N}$ let $x_S$ be the $p$-adic integer whose digit at the place $p^k$ is $1$ if $k + 1 \in S$ and $0$ if $k + 1 \notin S$ ($k = 0, 1, 2, \dots$). The function $\mathscr{P}(\mathbb{N}) \to \widehat{\mathbb{Z}}_p$ sending $S$ to $x_S$ is injective.
   - (ii) The function $\widehat{\mathbb{Z}}_p \to \mathscr{P}(\mathbb{N})$ sending $x$ with $p$-adic expansion $(d_k)_{k \ge 0}$ to the set of all $kp + d_k + 1$, where $k \ge 0$ is an integer, is injective.
2. (Cardinality) $|\widehat{\mathbb{Z}}_p| = |\mathbb{Q}_p| = |\mathbb{R}| = |\mathscr{P}(\mathbb{N})|$ and $|a + p^n\widehat{\mathbb{Z}}_p| = |\widehat{\mathbb{Z}}_p|$.
3. (Uncountability) The sets $\widehat{\mathbb{Z}}_p$, $\mathbb{Q}_p$ and $a + p^n\widehat{\mathbb{Z}}_p$ are all uncountable, and none of them admits an injection into $\mathbb{N}$.
4. (Elements that are not rational) The set $a + p^n\widehat{\mathbb{Z}}_p$ contains a $p$-adic number that is not rational. Hence there is a $p$-adic integer that is not rational.
:::

## 직관

$p$진 정수 하나를 적는 것은 자릿수를 끝없이 정하는 것입니다. 자리마다 $0$을 쓸지 $1$을 쓸지만 정해도 이미 자연수의 부분집합 하나를 고르는 것과 같습니다. $k$번째 자리에서 "넣는다, 넣지 않는다"를 답하는 셈입니다. 자연수의 부분집합은 자연수로 번호를 매길 수 없을 만큼 많으므로 $p$진 정수도 그렇습니다.

거꾸로 $p$진 정수가 그보다 많지도 않습니다. 자연수를 $p$개씩 묶어 놓고 $k$번째 묶음에서 자릿수 $d_k$에 해당하는 수 하나에 표시를 하면, 표시된 수의 집합만 보고 자릿수를 모두 되찾을 수 있습니다.

소수 전개로 적는 실수에도 같은 이야기가 있습니다. 실수에서는 $0.4999\dots$와 $0.5000\dots$처럼 한 수가 두 가지로 적히는 일을 피해 가야 하지만, $p$진 전개는 꼭 한 가지뿐이어서 그런 손질이 필요 없습니다.

(4)는 이 셈의 쓸모를 보여 줍니다. 유리수는 번호를 매길 수 있을 만큼만 있으므로, 아무리 작은 공이라도 유리수만으로는 채우지 못합니다.

## 증명

:::idea
전개가 하나뿐이라는 것과 모든 자릿수열이 전개로 나온다는 것으로 양쪽 방향의 단사를 만들고, 칸토어–베른슈타인 정리로 크기가 같음을 얻습니다.
:::

:::hint
$\mathbb{Q}_p$를 $\widehat{\mathbb{Z}}_p$ 안에 넣어 봅시다. $p$진 정수가 아닌 $x$의 역원은 $p\widehat{\mathbb{Z}}_p$에 듭니다. $p$진 정수인 $x$는 어디로 보내면 이것과 겹치지 않을까요?
:::

:::hint
(4)에서는 공의 원소가 모두 유리수라고 하고, 공에서 $\mathbb{N}$으로의 단사를 만들어 봅시다.
:::

:::proof
**(1).** (i) [[p-adic-expansion|p진 전개]]의 (2)에 의해 모든 자릿수열은 정확히 한 $p$진 정수의 전개이므로 $x_S$가 정해진다. $p \ge 2$이므로 $1$은 자릿수이다. $x_S = x_T$이면 전개가 하나뿐이므로 모든 정수 $k \ge 0$에서 $k + 1 \in S$인 것과 $k + 1 \in T$인 것이 같은 말이고, $S = T$이다.

(ii) $x$의 전개는 하나뿐이므로 함수가 정해진다. $x$, $y$의 전개가 $(d_k)_{k \ge 0}$, $(e_k)_{k \ge 0}$이고 두 집합이 같다고 하자. $k \ge 0$이면 $kp + d_k + 1 = lp + e_l + 1$인 정수 $l \ge 0$이 있다. $0 \le d_k, e_l < p$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $k = l$이고 $d_k = e_k$이다. 따라서 두 전개가 같고 $x = y$이다.

**(2).** (1)에 의해 $|\mathscr{P}(\mathbb{N})| \le |\widehat{\mathbb{Z}}_p|$이고 $|\widehat{\mathbb{Z}}_p| \le |\mathscr{P}(\mathbb{N})|$이다. [[cantor-bernstein-theorem|칸토어–베른슈타인 정리]]에 의해 $|\widehat{\mathbb{Z}}_p| = |\mathscr{P}(\mathbb{N})|$이다. $|\mathbb{R}| = |\mathscr{P}(\mathbb{N})|$은 [[reals-and-power-set-of-naturals|실수 전체와 자연수의 멱집합의 크기]]의 (3)이다.

$\widehat{\mathbb{Z}}_p \subseteq \mathbb{Q}_p$이므로 $|\widehat{\mathbb{Z}}_p| \le |\mathbb{Q}_p|$이다([[properties-of-cardinality-comparison|크기 비교의 성질]]의 (4)). 거꾸로 $x \in \mathbb{Q}_p$에 대하여
$$
h(x) =
\begin{cases}
1 + px & (x \in \widehat{\mathbb{Z}}_p) \\
x^{-1} & (x \notin \widehat{\mathbb{Z}}_p)
\end{cases}
$$
로 정하자. $x \in \widehat{\mathbb{Z}}_p$이면 $h(x) \in 1 + p\widehat{\mathbb{Z}}_p$이고, $x \notin \widehat{\mathbb{Z}}_p$이면 [[p-adic-integers|p진 정수환]]의 (2)의 (iii)에 의해 $h(x) \in p\widehat{\mathbb{Z}}_p$이다. $1 \notin p\widehat{\mathbb{Z}}_p$이므로 두 집합은 만나지 않는다. 각각의 경우에서 $h(x)$로부터 $x$를 되찾을 수 있으므로 $h : \mathbb{Q}_p \to \widehat{\mathbb{Z}}_p$는 단사이다. 따라서 $|\mathbb{Q}_p| \le |\widehat{\mathbb{Z}}_p|$이고, 칸토어–베른슈타인 정리에 의해 두 크기는 같다.

$x$에 $a + p^n x$를 대응시키는 함수는 $\mathbb{Q}_p$에서 $\mathbb{Q}_p$로의 전단사이고 $\widehat{\mathbb{Z}}_p$를 $a + p^n\widehat{\mathbb{Z}}_p$로 옮긴다([[topology-of-p-adic-numbers|p진수체의 위상]]의 (7)). 따라서 $|\widehat{\mathbb{Z}}_p| = |a + p^n\widehat{\mathbb{Z}}_p|$이다.

**(3).** $X$를 이 집합 가운데 하나라 하자. (2)와 [[equal-cardinality-is-an-equivalence|크기가 같다는 관계는 반사적, 대칭적, 추이적이다]]에 의해 전단사 $\mathbb{R} \to X$가 있다. $X$에서 $\mathbb{N}$으로의 단사가 있으면 그것과 합성하여 $\mathbb{R}$에서 $\mathbb{N}$으로의 단사를 얻는데([[composition-preserves-injectivity-and-surjectivity|합성은 단사와 전사를 보존한다]]), 이것은 [[reals-and-power-set-of-naturals|실수 전체와 자연수의 멱집합의 크기]]의 (4)에 어긋난다. $X$가 유한집합([[finite-set|유한집합과 원소의 개수]])이거나 가산 무한이면 어떤 $\{1, \dots, m\} \subseteq \mathbb{N}$이나 $\mathbb{N}$에서 $X$로의 전단사가 있고, 그 역함수가 $X$에서 $\mathbb{N}$으로의 단사를 준다. 그런 단사가 없으므로 $X$는 유한집합도 가산 무한도 아니다. 곧 비가산이다.

**(4).** $X = a + p^n\widehat{\mathbb{Z}}_p$의 모든 원소가 유리수, 곧 $j_p(\mathbb{Q})$의 원소라 하자. $j_p$는 단사이므로 $y \in X$마다 $j_p(r) = y$인 유리수 $r$이 정확히 하나 있고, $y$에 $r$을 대응시키는 함수 $X \to \mathbb{Q}$는 단사이다. $\mathbb{Q}$는 가산 무한이므로([[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]의 (5)) $\mathbb{Q}$에서 $\mathbb{N}$으로의 전단사가 있고, 합성하면 $X$에서 $\mathbb{N}$으로의 단사가 된다. 이것은 (3)에 어긋난다. $a = 0$, $n = 0$으로 두면 마지막 문장이다.
:::

## 예시와 반례

:::example[p가 2 일 때의 두 함수]
$p = 2$이면 자릿수가 $0$과 $1$뿐이므로 (1)의 (i)의 함수는 전단사입니다. $S = \{1, 3\}$이면 $x_S = 1 + 2^2 = 5$이고, $S = \mathbb{N}$이면 자릿수가 모두 $1$이므로 $x_S = -1$입니다. $S = \emptyset$이면 $x_S = 0$입니다. $p = 3$이면 자릿수가 $2$인 자리를 가진 수, 예컨대 $2$는 $x_S$ 꼴이 아니므로 이 함수는 전사가 아닙니다.
:::

:::example[자릿수를 자연수의 묶음에 적기]
$p = 3$이고 $x = 5 = 2 + 1 \cdot 3$이면 자릿수는 $2, 1, 0, 0, \dots$입니다. 자연수를 $\{1, 2, 3\}$, $\{4, 5, 6\}$, $\{7, 8, 9\}$, $\dots$로 묶고 (1)의 (ii)를 쓰면 대응하는 집합은 $\{3, 5, 7, 10, 13, \dots\}$입니다. 첫 묶음에서는 셋째 수, 둘째 묶음에서는 둘째 수, 그 뒤로는 늘 첫째 수에 표시한 것입니다.
:::

:::counterexample[0 이상인 정수의 자릿수열]
자릿수를 끝없이 정할 수 있어도 $0$이 아닌 자릿수를 유한 개만 허락하면 사정이 달라집니다. 그런 자릿수열을 전개로 갖는 $p$진 정수는 [[p-adic-expansion|p진 전개]]의 (5)에 의해 정확히 $0$ 이상인 정수이고, 그 전체는 가산 무한입니다. 비가산이 되는 까닭은 자릿수를 정하는 일이 끝나지 않아도 된다는 데 있습니다.
:::

## 확인 질문

:::check[$p$ 와 $q$ 가 서로 다른 소수이면 $\mathbb{Q}_p$ 에서 $\mathbb{Q}_q$ 로의 전단사가 있을까?]
있습니다. (2)에 의해 둘 다 $\mathbb{R}$과 크기가 같습니다. 크기가 같다는 것은 원소의 짝을 맞출 수 있다는 말일 뿐이고, 그 전단사가 덧셈과 곱셈이나 거리를 지킨다는 말은 아닙니다.
:::

:::check[$\widehat{\mathbb{Z}}_p$ 의 원소를 자연수로 번호 매긴 목록이 주어지면, 목록에 없는 $p$진 정수를 (2)를 거치지 않고 찾을 수 있을까?]
찾을 수 있습니다. 목록의 $k$번째 수에서 $p^{k-1}$의 자리의 자릿수를 보고, 그것이 $0$이면 $1$, $0$이 아니면 $0$을 $p^{k-1}$의 자리에 적습니다. 이렇게 만든 자릿수열을 전개로 갖는 $p$진 정수는 $k$번째 수와 그 자리의 자릿수가 다르므로 목록의 어느 수와도 같지 않습니다. 이 방법이 통하는 것은 $p$진 전개가 하나뿐이기 때문입니다.
:::
