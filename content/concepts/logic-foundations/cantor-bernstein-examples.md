---
title: 칸토어–베른슈타인 정리의 예
title_en: Examples of the Cantor–Bernstein Theorem
aliases: [칸토어-베른슈타인 정리의 응용, 닫힌구간과 실수 전체의 크기, 자연수열 전체의 크기, Cantor-Bernstein examples]
kind: proposition
field: logic-foundations
msc: ["03E10"]
level: intro
summary: 전단사를 직접 만들기 어려운 세 쌍의 집합, 곧 닫힌구간 [0, 1] 과 실수 전체, 자연수에서 자연수로의 함수 전체와 자연수의 멱집합, 자연수의 무한 부분집합 전체와 자연수의 멱집합이 서로 같은 크기라는 것을, 양쪽으로 단사를 하나씩 만들어 칸토어–베른슈타인 정리로 보인다.
requires: [set, subset, set-operations, power-set, cartesian-product, function, injective-surjective-bijective, image-and-preimage, finite-set, subset-of-finite-set, natural-numbers-are-infinite, countably-infinite-set, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, pairing-of-natural-numbers, number-of-functions, equal-cardinality, equal-cardinality-is-an-equivalence, comparing-cardinalities, properties-of-cardinality-comparison, cantor-bernstein-theorem, consequences-of-cantor-bernstein, cardinality-of-products-and-function-sets]
proof: full
sources:
  - ref: hammack-book-of-proof
    loc: "14.4절 The Cantor-Bernstein-Schröder Theorem, Example 14.6, p.288; 14.1절 Example 14.4, p.273; 14.1절 Example 14.3, p.273; 14.3절 Exercises 8, p.283; 14.1절 Exercises 1, 3, 11, p.274; 14.4절 Exercises 3, 6, p.290"
    checked: original
    note: "Example 14.6 은 [0, 1) 과 (0, 1) 의 크기가 같음을, (0, 1) 로의 단사 f(x) = 1/4 + x/2 와 포함 함수 둘로 칸토어–베른슈타인–슈뢰더 정리를 써서 보인다. 이 항목의 (1)은 같은 방법(한쪽은 포함, 다른 쪽은 식으로 쓴 단사)을 [0, 1] 과 ℝ 에 쓴 것이다. Example 14.4 는 ℝ 과 (0, 1) 의 크기가 같음을 전단사로 보이고, 14.1절 연습문제 1, 3, 11 은 ℝ 과 (0, ∞), ℝ 과 (0, 1), [0, 1] 과 (0, 1) 의 크기가 같음을 보이라고 한다. 14.4절 연습문제 6 은 |𝒫(ℕ × ℕ)| = |𝒫(ℕ)| 이고 이 항목의 (2)의 증명이 그것을 쓴다. 14.4절 연습문제 3 은 ℕ 에서 {0, 1} 로의 함수 전체의 집합의 크기를 묻고, 이 항목의 (2)의 둘째 단사는 그 집합의 함수를 값이 1, 2 인 함수로 바꾼 것이다. 출처 Example 14.3(p.273)의 전단사 f(x) = x/(x + 1) : (0, ∞) → (0, 1) 은 이 항목의 (1)의 t 를 x > 0 에 제한한 것과 같은 식이다. 14.3절 연습문제 8(p.283)은 정수의 무한열 전체의 집합이 가산인지 묻는데, (2)의 ℕ^ℕ 와 같은 종류의 집합이다."
  - ref: open-logic-project-text
    loc: "Reduction, 연습문제(prob) sfr:siz:red:prob:nat-nat, content/sets-functions-relations/size-of-sets/reduction.tex:108–112, 114–117; Non-enumerability 절, content/sets-functions-relations/size-of-sets/non-enumerability-alt.tex:155"
    checked: original
    note: "출처의 이 연습문제는 ℕ 에서 ℕ 으로의 함수 전체의 집합 X 가 enumerable 이 아님을, X 에서 {0, 1} 의 무한열 전체로의 전사를 주어 보이라고 한다. 이 항목의 (2)는 같은 집합 X 의 크기가 𝒫(ℕ) 의 크기와 같다는 것이고, 그 증명의 첫째 단사는 {0, 1} 의 열을 X 안에 넣는 방향이다. 바로 뒤의 연습문제(reduction.tex:114–117)는 자연수의 무한열 전체의 집합 ℕ^ω 가 nonenumerable 임을 보이라고 하고, non-enumerability-alt.tex:155 는 ℕ 에서 ℕ 으로의 함수 전체의 집합이 nonenumerable 이라고 적는다. 둘 다 (2)의 집합과 같은 집합이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
크기의 표기는 [[comparing-cardinalities|크기의 비교]]와 [[equal-cardinality|크기가 같다는 정의]]의 것이고, 구간은 [[interval]], 절댓값은 [[absolute-value]], 함수 전체의 집합 $B^A$는 [[number-of-functions|함수의 개수]]의 것이다. $\mathbb{N} = \{1, 2, 3, \dots\}$이다. 다음이 성립한다.

1. (닫힌구간과 실수 전체) 실수 $x$에 대하여 $1 + |x| > 0$이므로
   $$
   \begin{gathered}
   t(x) = \frac{x}{1 + |x|}, \\
   \varphi(x) = \frac{1 + t(x)}{2}
   \end{gathered}
   $$
   가 정해진다. $\varphi : \mathbb{R} \to [0, 1]$은 단사이고 그 값은 모두 $(0, 1)$에 든다. 따라서 $|[0, 1]| = |\mathbb{R}|$이고 $|(0, 1)| = |\mathbb{R}|$이다.
2. (자연수열 전체와 자연수의 멱집합) $S \in \mathscr{P}(\mathbb{N})$에 대하여 $n \in S$이면 값이 $2$이고 $n \in \mathbb{N} - S$이면 값이 $1$인 함수를 $h_S : \mathbb{N} \to \mathbb{N}$이라 하면, $S$에 $h_S$를 대응시키는 함수 $\mathscr{P}(\mathbb{N}) \to \mathbb{N}^{\mathbb{N}}$은 단사이다. 또 $\mathbb{N}^{\mathbb{N}} \subseteq \mathscr{P}(\mathbb{N} \times \mathbb{N})$이고 $|\mathscr{P}(\mathbb{N} \times \mathbb{N})| = |\mathscr{P}(\mathbb{N})|$이다. 따라서 $|\mathbb{N}^{\mathbb{N}}| = |\mathscr{P}(\mathbb{N})|$이다.
3. (무한 부분집합 전체) $\mathbb{N}$의 부분집합 가운데 무한집합인 것 전체의 집합을 $\mathscr{U}$라 하자(이 항목에서만 쓰는 이름). $O$를 홀수인 자연수 전체의 집합이라 하고, $S \in \mathscr{P}(\mathbb{N})$에 대하여
   $$
   e(S) = \{2n : n \in S\} \cup O
   $$
   라 하자. 그러면 $e(S) \in \mathscr{U}$이고, 자연수 $n$이 $S$에 드는 것은 정확히 $2n \in e(S)$일 때이며, $e : \mathscr{P}(\mathbb{N}) \to \mathscr{U}$는 단사이다. 따라서 $|\mathscr{U}| = |\mathscr{P}(\mathbb{N})|$이다.
:::

:::english
1. With $t(x) = x/(1 + |x|)$ and $\varphi(x) = (1 + t(x))/2$, the map $\varphi : \mathbb{R} \to [0, 1]$ is injective with values in $(0, 1)$. Hence $|[0, 1]| = |\mathbb{R}| = |(0, 1)|$.
2. Sending $S \subseteq \mathbb{N}$ to the function $h_S$ with value $2$ on $S$ and $1$ off $S$ is an injection $\mathscr{P}(\mathbb{N}) \to \mathbb{N}^{\mathbb{N}}$; also $\mathbb{N}^{\mathbb{N}} \subseteq \mathscr{P}(\mathbb{N} \times \mathbb{N})$ and $|\mathscr{P}(\mathbb{N} \times \mathbb{N})| = |\mathscr{P}(\mathbb{N})|$. Hence $|\mathbb{N}^{\mathbb{N}}| = |\mathscr{P}(\mathbb{N})|$.
3. Let $\mathscr{U}$ be the set of infinite subsets of $\mathbb{N}$, $O$ the set of odd natural numbers, and $e(S) = \{2n : n \in S\} \cup O$. Then $e(S) \in \mathscr{U}$, $n \in S$ exactly when $2n \in e(S)$, and $e$ is an injection $\mathscr{P}(\mathbb{N}) \to \mathscr{U}$. Hence $|\mathscr{U}| = |\mathscr{P}(\mathbb{N})|$.
:::

## 직관

세 쌍 모두 한쪽 방향의 단사는 거의 공짜입니다. $[0, 1] \subseteq \mathbb{R}$, $\mathscr{U} \subseteq \mathscr{P}(\mathbb{N})$이므로 (1)과 (3)에서는 포함 함수이고, (2)에서는 $\mathbb{N}$에서 $\mathbb{N}$으로의 함수가 $\mathbb{N} \times \mathbb{N}$의 부분집합이라는 것과 짝짓기 함수로 얻습니다. 다른 방향의 단사도 식 하나로 적힙니다. 그런데 두 집합 사이의 전단사를 식 하나로 적으려면, 예컨대 $[0, 1]$에서는 끝점 $0$과 $1$을 어디로 보낼지 따로 궁리해야 합니다. [[cantor-bernstein-theorem|칸토어–베른슈타인 정리]]는 그 궁리를 대신 해 줍니다.

(1)의 $t$는 실수 전체를 열린구간 $(-1, 1)$ 안으로 접어 넣습니다. $x$가 커질수록 $t(x)$는 $1$에 다가가지만 닿지 않습니다. (3)의 $e$는 $S$를 짝수 자리에 적어 두고 홀수를 모두 덧붙여서, $S$가 유한집합이어도 결과가 무한집합이 되게 합니다. 짝수 자리만 보면 $S$를 되읽을 수 있으므로 단사입니다.

## 증명

:::idea
각 쌍에서 두 방향의 단사를 만들고 [[consequences-of-cantor-bernstein|칸토어–베른슈타인 정리의 따름 결과]]의 (1)을 씁니다. (1)은 $t$가 단사라는 것을 부호와 절댓값으로 나눠 보이고, (2)는 함수 집합이 곱집합의 멱집합의 부분집합이라는 것과 [[pairing-of-natural-numbers|짝짓기 함수]]를 쓰며, (3)은 짝수와 홀수가 겹치지 않는다는 것을 씁니다.
:::

:::hint
(1)에서 $t(x) = t(y)$이면 $t(x)$의 부호가 $x$의 부호와 같으므로 $x$와 $y$의 부호가 같고, $|t(x)| = |x|/(1 + |x|)$에서 $|x| = |y|$를 끌어냅니다.
:::

:::hint
(3)에서 $e(S)$가 무한집합이라는 것은, $e(S)$가 유한집합이면 그 부분집합 $O$도 유한집합이 된다는 것으로 보입니다.
:::

:::proof
아래에서 실수의 계산과 순서는 [[real-number-arithmetic]], [[real-order-axioms]], [[order-properties-of-reals]]로 하고, 절댓값의 성질은 [[absolute-value]]의 번호로 인용한다.

**(1)** *값의 범위.* $|x| < 1 + |x|$이고 $1 + |x| > 0$이므로 $|x|/(1 + |x|) < 1$이다. 절댓값의 (4), (9)와 (1)에 의해 $|t(x)| = |x|/(1 + |x|)$이므로 $|t(x)| < 1$이고, 절댓값의 (7)에 의해 $-1 < t(x) < 1$이다. 따라서 $0 < 1 + t(x) < 2$이고 $0 < \varphi(x) < 1$, 곧 $\varphi(x) \in (0, 1) \subseteq [0, 1]$이다.

*부호.* $1 + |x| > 0$이므로 $x \ge 0$이면 $t(x) \ge 0$이고 $x < 0$이면 $t(x) < 0$이다.

*단사.* $\varphi(x) = \varphi(y)$이면 $t(x) = t(y)$이다. 부호에 관한 위의 사실에서 $x$와 $y$는 둘 다 $0$ 이상이거나 둘 다 음수이다. $p = |x|$, $q = |y|$라 하면 $|t(x)| = |t(y)|$에서 $p/(1 + p) = q/(1 + q)$이고, 양변에 $(1 + p)(1 + q)$를 곱하면 $p + pq = q + pq$, 곧 $p = q$이다. 둘 다 $0$ 이상이면 $x = p = q = y$이고, 둘 다 음수이면 $x = -p = -q = y$이다.

*크기.* $\varphi$는 $\mathbb{R}$에서 $[0, 1]$로의 단사이고 $\mathbb{R}$에서 $(0, 1)$로의 단사이기도 하다. $[0, 1] \subseteq \mathbb{R}$, $(0, 1) \subseteq \mathbb{R}$이므로 [[properties-of-cardinality-comparison|크기 비교의 성질]]의 (4)와 칸토어–베른슈타인 정리의 따름 결과의 (1)에 의해 $|[0, 1]| = |\mathbb{R}|$, $|(0, 1)| = |\mathbb{R}|$이다.

**(2)** *첫째 단사.* $h_S = \{(n, 2) : n \in S\} \cup \{(n, 1) : n \in \mathbb{N} - S\}$는 $\mathbb{N}$의 각 원소에 순서쌍 하나를 주므로 $\mathbb{N}$에서 $\mathbb{N}$으로의 함수이다. $h_S = h_T$이면 $n \in S$인 것은 정확히 $h_S(n) = 2$일 때, 곧 $h_T(n) = 2$일 때, 곧 $n \in T$일 때이므로 $S = T$이다.

*둘째 단사.* [[number-of-functions|함수의 개수]]의 진술에서 $\mathbb{N}^{\mathbb{N}}$은 $\mathscr{P}(\mathbb{N} \times \mathbb{N})$의 원소 가운데 함수인 것 전체이므로 $\mathbb{N}^{\mathbb{N}} \subseteq \mathscr{P}(\mathbb{N} \times \mathbb{N})$이고, 크기 비교의 성질의 (4)에 의해 $|\mathbb{N}^{\mathbb{N}}| \le |\mathscr{P}(\mathbb{N} \times \mathbb{N})|$이다. [[pairing-of-natural-numbers|짝짓기 함수]]의 (1)에 의해 $\pi : \mathbb{N} \times \mathbb{N} \to \mathbb{N}$은 전단사이므로 [[cardinality-of-products-and-function-sets|곱집합·함수 집합·멱집합의 크기]]의 (7)(iii)에 의해 $|\mathscr{P}(\mathbb{N} \times \mathbb{N})| = |\mathscr{P}(\mathbb{N})|$이다. 크기 비교의 성질의 (7)(i)에 의해 $|\mathbb{N}^{\mathbb{N}}| \le |\mathscr{P}(\mathbb{N})|$이다.

*결론.* 첫째 단사에서 $|\mathscr{P}(\mathbb{N})| \le |\mathbb{N}^{\mathbb{N}}|$이므로 칸토어–베른슈타인 정리의 따름 결과의 (1)에 의해 $|\mathbb{N}^{\mathbb{N}}| = |\mathscr{P}(\mathbb{N})|$이다.

**(3)** [[even-and-odd]]에서 받아들인 사실에 의해 모든 정수는 짝수이거나 홀수이고 둘 다인 정수는 없다.

*$O$는 무한집합이다.* 자연수 $n$에 대하여 $2n - 1 = 2(n - 1) + 1$은 홀수인 자연수이다. $n$에 $2n - 1$을 대응시키는 함수 $\mathbb{N} \to O$는 단사이고($2n - 1 = 2m - 1$이면 $n = m$), 홀수인 자연수 $m = 2a + 1$($a$는 정수)은 $m \ge 1$에서 $a \ge 0$이므로 $n = a + 1 \in \mathbb{N}$의 값이다. 따라서 이 함수는 전단사이고 $O$는 가산 무한이며, [[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]의 (3)에 의해 무한집합이다.

*$e(S) \in \mathscr{U}$.* $n \in S$이면 $2n \in \mathbb{N}$이므로 $e(S) \subseteq \mathbb{N}$이다. $e(S)$가 유한집합이면 $O \subseteq e(S)$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $O$가 유한집합이 되어 위와 어긋난다. 따라서 $e(S)$는 무한집합이다.

*$S$를 되읽기.* $n \in S$이면 $2n \in e(S)$이다. 거꾸로 $2n \in e(S)$이면 $2n$은 짝수이므로 $O$에 들지 않고, $2n = 2m$인 $m \in S$가 있어 $n = m \in S$이다.

*단사와 결론.* $e(S) = e(T)$이면 모든 자연수 $n$에서 $n \in S$인 것은 정확히 $2n \in e(S) = e(T)$일 때, 곧 $n \in T$일 때이므로 $S = T$이다. 따라서 $|\mathscr{P}(\mathbb{N})| \le |\mathscr{U}|$이다. $\mathscr{U} \subseteq \mathscr{P}(\mathbb{N})$이므로 크기 비교의 성질의 (4)에 의해 $|\mathscr{U}| \le |\mathscr{P}(\mathbb{N})|$이고, 칸토어–베른슈타인 정리의 따름 결과의 (1)에 의해 $|\mathscr{U}| = |\mathscr{P}(\mathbb{N})|$이다.
:::

## 예시와 반례

:::example[접어 넣는 함수의 몇 값]
(1)의 $\varphi$를 몇 점에서 계산하면
$$
\begin{gathered}
\varphi(-3) = \tfrac{1}{8},\ \varphi(-1) = \tfrac{1}{4},\ \varphi(0) = \tfrac{1}{2}, \\
\varphi(1) = \tfrac{3}{4},\ \varphi(3) = \tfrac{7}{8}
\end{gathered}
$$
입니다. 예컨대 $t(3) = 3/4$이고 $\varphi(3) = (1 + 3/4)/2 = 7/8$입니다. $\varphi(x) = 0$이나 $\varphi(x) = 1$인 $x$는 없으므로 $\varphi$는 $[0, 1]$로의 전사가 아닙니다. 칸토어–베른슈타인 정리는 $\varphi$와 포함 함수에서 새로운 전단사를 만듭니다.
:::

:::example[유한집합을 무한집합으로 바꾸기]
$S = \{1, 3\}$이면 $e(S) = \{2, 6\} \cup O = \{1, 2, 3, 5, 6, 7, 9, 11, \dots\}$입니다. $e(\emptyset) = O$이고, $e(\mathbb{N})$은 홀수 전체와 짝수 전체의 합집합, 곧 $\mathbb{N}$입니다. $e(S)$에서 짝수 $2$와 $6$을 반으로 나누면 $S$가 돌아옵니다.
:::

:::counterexample[실수 전체에서 닫힌구간으로는 포함 함수가 없다]
$[0, 1]$에서 $\mathbb{R}$로는 포함 함수가 단사이지만, $\mathbb{R}$은 $[0, 1]$의 부분집합이 아니므로 $\mathbb{R}$에서 $[0, 1]$로의 포함 함수는 없습니다. 실제로 $2 \in \mathbb{R}$이고 $2 \notin [0, 1]$입니다. 그래서 (1)에서는 $\varphi$처럼 식으로 쓴 단사가 하나 더 있어야 합니다.
:::

## 확인 질문

:::check[(1)의 $\varphi$는 순증가인가?]
그렇습니다. $x < y$이면 $t(x) < t(y)$임을 보이면 됩니다. 둘 다 $0$ 이상이면 $x(1 + y) < y(1 + x)$, 곧 $x < y$에서 나오고, 둘 다 음수이면 $x(1 - y) < y(1 - x)$, 곧 $x < y$에서 나오며, $x < 0 \le y$이면 $t(x) < 0 \le t(y)$입니다. 이 항목의 증명은 단사만 쓰므로 이 성질을 쓰지 않습니다.
:::

:::check[(3)의 $e$는 $\mathscr{U}$로의 전사인가?]
아닙니다. $e(S)$는 늘 $O$를 포함하므로, 짝수 전체의 집합처럼 홀수가 하나도 없는 무한집합은 $e$의 값이 아닙니다. 그래도 $\mathscr{U}$에서 $\mathscr{P}(\mathbb{N})$으로의 포함 함수와 함께 쓰면 칸토어–베른슈타인 정리가 전단사를 줍니다.
:::

:::check[(2)에서 $h_S$ 대신 $S$의 특성함수 $c_S$를 쓰면 안 되는 까닭은?]
$c_S$는 $\mathbb{N} - S$에서 값이 $0$인데 이 사이트의 $\mathbb{N}$은 $1$부터 시작하므로 $0 \notin \mathbb{N}$이고, $S \ne \mathbb{N}$이면 $c_S$는 $\mathbb{N}^{\mathbb{N}}$의 원소가 아닙니다. 그래서 값을 $1$과 $2$로 옮긴 $h_S$를 씁니다.
:::
