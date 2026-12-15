---
title: 단사와 전사로 크기 비교하기
title_en: Comparing Sizes by Injections and Surjections
aliases: [단사와 전사, 한쪽 역함수, 왼쪽 역과 오른쪽 역, injections and surjections, one-sided inverse]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: intro
summary: 공집합이 아닌 집합 A 에서 B 로의 단사가 있으면 B 에서 A 로의 전사가 있고, 한쪽 역을 갖는 함수는 단사이며, 자연수의 부분집합에서 오는 전사는 가장 작은 번호로 되돌려 단사를 얻는다. 그 결과로 가산이라는 것을 크기 비교와 자연수에서 오는 전사로 말할 수 있다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, function-composition, image-and-preimage, inverse-function, well-ordering-principle, natural-numbers-are-infinite, finite-set, countably-infinite-set, operations-on-countable-sets, rationals-are-countable, number-of-functions, equal-cardinality, comparing-cardinalities, properties-of-cardinality-comparison]
proof: full
sources:
  - ref: hammack-book-of-proof
    loc: "14.3절 Exercises 1, p.283; 14.4절 Exercises 7, p.290"
    checked: original
    note: "14.3절 연습문제 1 은 B 가 비가산이고 A 에서 B 로의 전사 f 가 있을 때 A 의 크기에 대해 무엇을 말할 수 있는지 묻는다. 이 항목의 (6)이 그 답의 한 꼴(A 도 비가산)이다. 14.4절 연습문제 7 은 A 에서 B 로의 단사와 A 에서 B 로의 전사가 있으면 A 에서 B 로의 전단사가 있는지 증명하거나 반증하라고 한다. A 가 ℕ 의 부분집합이면 이 항목의 (4)가 전사에서 B 에서 A 로의 단사를 주므로 칸토어–베른슈타인 정리로 전단사가 있다."
  - ref: open-logic-project-text
    loc: "Enumerations and Enumerable Sets, 연습문제(prob), content/sets-functions-relations/size-of-sets/enumerability-alt.tex:77–81; Enumerations and Enumerable Sets, 연습문제(prob), content/sets-functions-relations/size-of-sets/enumerability.tex:268–277; Reduction 절, content/sets-functions-relations/size-of-sets/reduction.tex:33–39"
    checked: original
    note: "enumerability-alt.tex:77–81 의 연습문제는 집합 A 가 enumerable 인 것이 A = ∅ 이거나 ℕ 에서 A 로의 전사가 있는 것과 같고, ℕ 으로의 단사가 있는 것과도 같다는 것을 보이라고 한다(이 판은 ℕ 이 0 을 포함한다). enumerability.tex:268–277 의 연습문제는 양의 정수의 집합으로 같은 것을 묻는다. 이 항목의 (5)가 이 세 조건의 동치를 이 사이트의 '가산'으로 진술한 것이다. reduction.tex:33–39 는 A 에서 B 로의 전사가 있으면 A 의 열거를 B 의 열거로 바꿀 수 있다는 것으로 B 가 nonenumerable 이면 A 도 그렇다는 것을 보인다. 이 항목의 (6)과 같은 결론이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
아래에서 $A$, $B$는 [[set|집합]]이고, 단사·전사·전단사는 [[injective-surjective-bijective|단사, 전사, 전단사]], 합성은 [[function-composition|합성]], 항등함수 $i_A$와 역관계는 [[inverse-function|역관계와 역함수]], 상과 역상은 [[image-and-preimage|상과 역상]], 크기의 표기는 [[comparing-cardinalities|크기의 비교]]와 [[equal-cardinality|크기가 같다는 정의]], 가산·가산 무한·비가산은 [[countably-infinite-set|가산 무한 집합]]의 것이다. 다음이 성립한다.

1. (단사에서 전사로) $A \ne \emptyset$이고 $f : A \to B$가 단사라 하자. $a_0 \in A$에 대하여
   $$
   \begin{aligned}
   r = {}&\{(f(a), a) : a \in A\} \\
   &\cup \{(b, a_0) : b \in B - f(A)\}
   \end{aligned}
   $$
   는 $B$에서 $A$로의 전사이고 $r \circ f = i_A$이다. 따라서 $A \ne \emptyset$이고 $|A| \le |B|$이면 $B$에서 $A$로의 전사가 있다.
2. (공집합인 경우) 모든 집합 $B$에서 $|\emptyset| \le |B|$이지만, $B \ne \emptyset$이면 $B$에서 $\emptyset$으로의 함수가 없으므로 $B$에서 $\emptyset$으로의 전사도 없다. 곧 (1)에서 $A \ne \emptyset$은 빼면 안 되는 조건이다.
3. (한쪽 역) $s : A \to B$와 $g : B \to A$가 함수이고 $g \circ s = i_A$이면 $s$는 단사이고 $g$는 전사이다. 따라서 $|A| \le |B|$이다.
4. (자연수의 부분집합에서 오는 전사) $N \subseteq \mathbb{N}$이고 $g : N \to A$가 전사라 하자. $a \in A$마다 역상 $g^{-1}(\{a\})$는 $\mathbb{N}$의 공집합이 아닌 부분집합이므로 최소 원소를 갖는다([[well-ordering-principle]]의 (2)). 그 최소 원소를 $s(a)$라 하면 $s : A \to N$은 함수이고 $g \circ s = i_A$이며, $s$는 단사이다. 따라서 $|A| \le |N|$이고 $|A| \le |\mathbb{N}|$이다.
5. (가산의 세 가지 말) 다음 셋은 서로 같다.
   - (a) $A$는 가산이다.
   - (b) $|A| \le |\mathbb{N}|$이다.
   - (c) $A = \emptyset$이거나 $\mathbb{N}$에서 $A$로의 전사가 있다.
6. (비가산 집합 위로의 전사) $g : A \to B$가 전사이고 $B$가 비가산이면 $A$도 비가산이다.
:::

:::english
Let $A$ and $B$ be sets.

1. If $A \ne \emptyset$, $f : A \to B$ is injective and $a_0 \in A$, then the function $r : B \to A$ sending $f(a)$ to $a$ and every $b \in B - f(A)$ to $a_0$ is a surjection with $r \circ f = i_A$. Hence if $A \ne \emptyset$ and $|A| \le |B|$, there is a surjection $B \to A$.
2. $|\emptyset| \le |B|$ for every $B$, but if $B \ne \emptyset$ there is no function, hence no surjection, from $B$ to $\emptyset$.
3. If $s : A \to B$ and $g : B \to A$ satisfy $g \circ s = i_A$, then $s$ is injective and $g$ is surjective; so $|A| \le |B|$.
4. If $N \subseteq \mathbb{N}$ and $g : N \to A$ is surjective, let $s(a)$ be the least element of $g^{-1}(\{a\})$. Then $s : A \to N$ satisfies $g \circ s = i_A$ and is injective, so $|A| \le |N| \le |\mathbb{N}|$.
5. The following are equivalent: (a) $A$ is countable; (b) $|A| \le |\mathbb{N}|$; (c) $A = \emptyset$ or there is a surjection $\mathbb{N} \to A$.
6. If $g : A \to B$ is surjective and $B$ is uncountable, then $A$ is uncountable.
:::

## 직관

단사 $f : A \to B$는 $A$의 사본 $f(A)$를 $B$ 안에 놓습니다. 이것을 거꾸로 따라가면 $f(A)$의 원소는 $A$의 원소 하나로 돌아가고, $f(A)$ 밖의 원소는 아무 데나 보내면 되므로 미리 정한 원소 $a_0$ 하나로 모두 보냅니다. 그래서 $B$에서 $A$로의 전사가 생깁니다. 이 만들기에는 $a_0$이 있어야 하므로 $A$가 공집합이 아니어야 합니다.

거꾸로 전사 $g : B \to A$에서 단사를 얻으려면 $A$의 원소 $a$마다 $g(b) = a$인 $b$ 하나를 정해야 합니다. 그런 $b$는 있지만 여럿일 수 있으므로, 모든 $a$에서 한꺼번에 하나씩 정하려면 어느 것을 쓸지 조건 하나로 적을 수 있어야 합니다. $B$가 자연수의 부분집합이면 "가장 작은 것"이라는 조건이 있어서 (4)가 됩니다. 일반적인 $B$에서 전사가 단사를 주는가는 이 항목에서 다루지 않습니다.

(4)의 $s$를 만들 때 $a$마다 집합 $g^{-1}(\{a\})$의 최소 원소는 하나로 정해지므로, "$n$이 $g^{-1}(\{a\})$의 최소 원소"인 순서쌍 $(a, n)$ 전체라는 조건 하나로 $s$가 정해집니다. 아무것도 고르지 않습니다.

## 증명

:::idea
(1)은 $r$이 함수라는 것을 확인하고 $f(a)$에서의 값을 읽습니다. (3)은 $g \circ s = i_A$에서 $s$의 두 값이 같으면 $g$를 씌워 원소가 같음을, $A$의 원소 $a$는 $g(s(a))$이므로 $g$의 값임을 읽습니다. (4)는 $s$가 함수이고 $g(s(a)) = a$라는 것만 보이면 (3)이 나머지를 줍니다. (5)와 (6)은 이미 있는 가산집합의 성질을 (4)와 엮습니다.
:::

:::hint
(5)에서 (c)이면 (b)는, $A = \emptyset$이면 [[properties-of-cardinality-comparison|크기 비교의 성질]]의 (4)를, 아니면 (4)를 $N = \mathbb{N}$으로 씁니다.
:::

:::proof
**(1)** $f$가 단사이므로 [[properties-of-cardinality-comparison|크기 비교의 성질]]의 (5)에 의해 $b \in f(A)$마다 $f(a) = b$인 $a \in A$가 정확히 하나 있다. 따라서 $r$의 순서쌍 가운데 첫 성분이 $b$인 것은, $b \in f(A)$이면 첫째 집합의 $(b, a)$ 하나뿐이고(둘째 집합에는 $b \notin B - f(A)$이므로 없다), $b \in B - f(A)$이면 $(b, a_0)$ 하나뿐이다. 곧 $r \subseteq B \times A$는 $B$에서 $A$로의 함수이다. $a \in A$이면 $(f(a), a) \in r$이므로 $r(f(a)) = a$, 곧 $r \circ f = i_A$이다. 그러면 $A$의 원소 $a$는 $r$의 값 $r(f(a))$이므로 $r$은 전사이다. 마지막 문장: $|A| \le |B|$이면 단사 $f : A \to B$가 있고, $A \ne \emptyset$이면 $a_0 \in A$인 원소가 있으므로 위의 $r$이 전사이다.

**(2)** $|\emptyset| \le |B|$는 [[properties-of-cardinality-comparison|크기 비교의 성질]]의 (4)이다. $B \ne \emptyset$이면 [[number-of-functions|함수의 개수]]의 (1)에 의해 $\emptyset^B = \emptyset$, 곧 $B$에서 $\emptyset$으로의 함수가 없다.

**(3)** $s(x) = s(y)$이면 $x = g(s(x)) = g(s(y)) = y$이므로 $s$는 단사이다. $a \in A$이면 $a = g(s(a))$이고 $s(a) \in B$이므로 $a$는 $g$의 값이다. 곧 $g$는 전사이다. $s$가 단사이므로 $|A| \le |B|$이다.

**(4)** $a \in A$이면 $g$가 전사이므로 $g(n) = a$인 $n \in N$이 있어 $g^{-1}(\{a\}) = \{n \in N : g(n) = a\}$는 공집합이 아니고, $N \subseteq \mathbb{N}$이므로 [[well-ordering-principle]]의 (2)에 의해 최소 원소를 갖는다. 최소 원소는 하나뿐이다(같은 항목의 (1)). 그래서
$$
\begin{aligned}
s = \{&(a, n) \in A \times N : n \text{은} \\
&g^{-1}(\{a\}) \text{의 최소 원소}\}
\end{aligned}
$$
는 $A$의 각 원소 $a$에 순서쌍 $(a, n)$이 정확히 하나 있는 관계, 곧 함수 $s : A \to N$이다. $s(a) \in g^{-1}(\{a\})$이므로 $g(s(a)) = a$, 곧 $g \circ s = i_A$이다. (3)에 의해 $s$는 단사이고 $|A| \le |N|$이다. $N \subseteq \mathbb{N}$이므로 크기 비교의 성질의 (4), (3)에 의해 $|A| \le |\mathbb{N}|$이다.

**(5)** *(a)이면 (c).* $A = \emptyset$이면 (c)이다. $A \ne \emptyset$이면 [[rationals-are-countable|유리수는 가산이다]]의 (2)에 의해 $\mathbb{N}$에서 $A$로의 전사가 있다.

*(c)이면 (b).* $A = \emptyset$이면 크기 비교의 성질의 (4)에 의해 $|A| \le |\mathbb{N}|$이다. $\mathbb{N}$에서 $A$로의 전사가 있으면 (4)를 $N = \mathbb{N}$으로 쓴다.

*(b)이면 (a).* 단사 $h : A \to \mathbb{N}$이 있다. $\mathbb{N}$은 가산이므로([[operations-on-countable-sets|가산집합의 연산]]의 (6)) 같은 항목의 (2)(ii)에 의해 $A$는 가산이다.

**(6)** $A$가 가산이라 하자. 그러면 [[operations-on-countable-sets|가산집합의 연산]]의 (2)(i)에 의해 $g(A) = B$는 가산이다. 이것은 $B$가 비가산, 곧 [[countably-infinite-set|가산 무한 집합]]의 정의대로 무한집합이고 가산 무한이 아니라는 것, 따라서 가산이 아니라는 것에 어긋난다. 따라서 $A$는 가산이 아니다. 곧 $A$는 유한집합도 아니고 가산 무한도 아니므로, 무한집합이고 가산 무한이 아니어서 비가산이다.
:::

## 예시와 반례

:::example[자연수를 정수에 넣는 단사로 만든 전사]
$f : \mathbb{N} \to \mathbb{Z}$를 $f(n) = n$, $a_0 = 1$이라 합시다. (1)의 $r : \mathbb{Z} \to \mathbb{N}$은 $m \ge 1$이면 $r(m) = m$이고, $m \le 0$이면 $r(m) = 1$입니다. $r(f(n)) = n$이지만 $f(r(0)) = 1 \ne 0$이므로 $f \circ r$은 $\mathbb{Z}$ 위의 항등함수가 아닙니다. $r$은 한쪽에서만 $f$를 되돌립니다.
:::

:::example[둘씩 같은 값을 갖는 전사에서 단사를 되찾기]
$g : \mathbb{N} \to \mathbb{N}$을 홀수 $n = 2k - 1$과 짝수 $n = 2k$에서 모두 $g(n) = k$인 함수라 합시다($k \in \mathbb{N}$). $g$는 전사이고 $g^{-1}(\{k\}) = \{2k - 1, 2k\}$이므로 (4)의 $s$는 $s(k) = 2k - 1$입니다. $g(s(k)) = k$이고 $s$는 단사이지만, $s$의 값은 홀수뿐이므로 $s$는 전사가 아닙니다.
:::

:::counterexample[한쪽 역이 있는 두 함수가 모두 전단사가 아닌 경우]
$s : \mathbb{N} \to \mathbb{N}$을 $s(n) = n + 1$, $g : \mathbb{N} \to \mathbb{N}$을 $g(1) = 1$이고 $n \ge 2$이면 $g(n) = n - 1$인 함수라 합시다. 모든 $n$에서 $g(s(n)) = n$이므로 $g \circ s = i_{\mathbb{N}}$이고, (3)대로 $s$는 단사, $g$는 전사입니다. 그러나 $1$이 $s$의 값이 아니므로 $s$는 전사가 아니고, $g(1) = g(2) = 1$이므로 $g$는 단사가 아닙니다. (3)은 이 이상을 말하지 않습니다.
:::

## 확인 질문

:::check[(1)에서 $f$가 전단사이면 $r$은 무엇인가?]
$f(A) = B$이므로 $B - f(A) = \emptyset$이고 $a_0$은 쓰이지 않습니다. $r = \{(f(a), a) : a \in A\}$는 $f$의 [[inverse-function|역관계]] $f^{-1}$이고, $f$의 역함수입니다.
:::

:::check[(4)에서 $N = \mathbb{N}$이고 $g$가 전단사이면 $s$는 무엇인가?]
$g^{-1}(\{a\})$는 원소가 하나뿐이므로 그 최소 원소는 그 원소 자신입니다. 따라서 $s(a)$는 $g(n) = a$인 하나뿐인 $n$이고, $s$는 $g$의 역함수입니다.
:::

:::check[(6)에서 "$B$가 비가산"을 "$B$가 가산 무한이 아니다"로 바꾸면 결론이 성립하는가?]
성립하지 않습니다. $A = B = \{1\}$이고 $g$가 항등함수이면 $g$는 전사이고 $B$는 가산 무한이 아니지만(유한집합입니다), $A$는 유한집합이어서 비가산이 아닙니다. 비가산은 무한집합이라는 조건을 포함합니다.
:::
